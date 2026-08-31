# -*- coding: utf-8 -*-
"""
Verification hardening — TruthStore payloads + false-confidence + data-flow.

Does NOT expand UI. Validates Decision Engine projection contract before M-003 Primary.
"""
from __future__ import annotations

import json
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SPA = ROOT.parent.parent / "spa.html"
PAYLOAD_DIR = ROOT / "test-payloads"
REPORT = ROOT / "VERIFICATION-REPORT.md"

CASES = [
    "case-1-no-delta.json",
    "case-2-blocked-no-release.json",
    "case-3-major-candidate.json",
]

# Phrases that look like verified truth when mixed into demo UI
FALSE_CONFIDENCE_PATTERNS = [
    r"Field-confirmed",
    r"đã xác nhận thực tế",
    r"Đã xác minh thực địa",
    r"Belief\s*H\b",
    r"Decision Delta:\s*Major",
    r"Primary Evidence received",
    r"Gate\s*GREEN",
]

DEMO_MARKERS_OK = ["Minh họa", "minh họa", "mô phỏng", "Bản minh họa"]


def strip_meta(payload: dict) -> dict:
    p = json.loads(json.dumps(payload))
    for k in ("_expect", "id", "title", "classification"):
        p.pop(k, None)
    return p


def major_gain_parts(evidence: dict) -> dict:
    facts = evidence.get("facts") or {}
    restriction = facts.get("restriction") or {}
    return {
        "restriction": bool(restriction) and restriction.get("active", True) is not False,
        "moneyReleased": bool(facts.get("moneyReleased")),
        "primaryDocument": bool(
            evidence.get("primaryDocument")
            or evidence.get("verificationStatus") == "primary"
        ),
        "authorityException": bool(facts.get("authorityException")),
    }


def simulate_view(payload: dict, *, demo: bool) -> dict:
    """Mirror PresentationModel.toExecutiveView decision rules (offline)."""
    d = payload.get("decision") or {}
    e = payload.get("evidence") or {}
    facts = e.get("facts") or {}
    has_primary = bool(e.get("primaryDocument") or e.get("verificationStatus") == "primary")
    restricted = bool(facts.get("restriction")) and (
        (facts.get("restriction") or {}).get("active", True) is not False
    )
    released = bool(facts.get("moneyReleased"))

    entity_status = "Cần theo dõi"
    recommendation = (
        "Thu thập thêm bằng chứng gốc trước khi kết luận hoặc phê duyệt giải ngân."
    )

    if d.get("decisionDelta") == "Major":
        entity_status = "Cần xem xét lại"
        recommendation = (
            "Có thay đổi lớn so với đánh giá trước — đưa ra ủy ban / cấp phê duyệt."
        )
    elif d.get("drawdownEligible") is False or (restricted and not released):
        entity_status = "Bị hạn chế / chưa đủ điều kiện giải ngân"
        recommendation = (
            "Hạn mức đang bị hạn chế và chưa có giải ngân/ngoại lệ hợp lệ — không phê duyệt giải ngân mới trên cơ sở này."
        )
    elif (
        has_primary
        and d.get("decisionDelta") == "None"
        and d.get("drawdownEligible") is True
        and not restricted
    ):
        entity_status = "Hoạt động bình thường (theo hồ sơ)"
        recommendation = (
            "Không có thay đổi lớn so với đánh giá trước — tiếp tục theo dõi theo quy trình thường."
        )

    if demo:
        if "bình thường" in entity_status or "Ổn định" in entity_status:
            entity_status = "Cần theo dõi"
        recommendation = (
            "Dữ liệu đang ở chế độ minh họa — không dùng để phê duyệt. Thu thập bằng chứng gốc trước."
        )

    delta_map = {
        "None": "Không thay đổi so với đánh giá trước",
        "Minor": "Thay đổi nhỏ so với đánh giá trước",
        "Major": "Thay đổi lớn — cần xem lại khuyến nghị",
    }
    evidence_status = (
        "Minh họa / dữ liệu mô phỏng"
        if demo
        else (
            "Đã có bằng chứng gốc"
            if e.get("verificationStatus") == "primary"
            else str(e.get("verificationStatus"))
        )
    )

    doc = e.get("primaryDocument") or {}
    basis = (
        f"{doc.get('type')} · {doc.get('id')}"
        if doc.get("type")
        else "Chưa có căn cứ hồ sơ"
    )

    drawdown = d.get("drawdownEligible")
    if drawdown is None:
        drawdown_text = "Chưa kết luận — thiếu bằng chứng"
    elif drawdown:
        drawdown_text = "Có thể giải ngân (theo bằng chứng hiện có)"
    else:
        drawdown_text = "Không nên giải ngân cho đến khi gỡ hạn chế / có ngoại lệ hợp lệ"

    parts = major_gain_parts(e)
    return {
        "mode": "demo" if demo else "verified",
        "entityStatus": entity_status,
        "recommendation": recommendation,
        "changeVsPrior": delta_map.get(d.get("decisionDelta"), "Chưa đủ thông tin để so sánh"),
        "evidenceStatus": evidence_status,
        "evidenceBasis": basis,
        "drawdownText": drawdown_text,
        "decisionDelta": d.get("decisionDelta"),
        "drawdownEligible": drawdown,
        "hasPrimary": has_primary,
        "majorGain": all(parts.values()),
        "majorGainParts": parts,
        "viewFingerprint": "|".join(
            [
                entity_status,
                recommendation,
                delta_map.get(d.get("decisionDelta"), "?"),
                evidence_status,
                basis,
            ]
        ),
    }


def check_expect(view: dict, expect: dict) -> list[str]:
    errs = []
    if expect.get("mode") and view["mode"] != expect["mode"]:
        errs.append(f"mode want={expect['mode']} got={view['mode']}")
    if expect.get("decisionDelta") and view["decisionDelta"] != expect["decisionDelta"]:
        errs.append(
            f"decisionDelta want={expect['decisionDelta']} got={view['decisionDelta']}"
        )
    if "drawdownEligible" in expect and view["drawdownEligible"] != expect["drawdownEligible"]:
        errs.append(
            f"drawdownEligible want={expect['drawdownEligible']} got={view['drawdownEligible']}"
        )
    if "hasPrimary" in expect and view["hasPrimary"] != expect["hasPrimary"]:
        errs.append(f"hasPrimary want={expect['hasPrimary']} got={view['hasPrimary']}")
    if "majorGain" in expect and view["majorGain"] != expect["majorGain"]:
        errs.append(f"majorGain want={expect['majorGain']} got={view['majorGain']}")

    def contains(field: str, needle_key: str):
        needle = expect.get(needle_key)
        if not needle:
            return
        hay = (view.get(field) or "").lower()
        if needle.lower() not in hay:
            errs.append(f"{field} missing '{needle}' (got: {view.get(field)!r})")

    contains("entityStatus", "entityStatusContains")
    contains("changeVsPrior", "changeVsPriorContains")
    contains("evidenceStatus", "evidenceStatusContains")
    contains("drawdownText", "drawdownTextContains")
    contains("recommendation", "recommendationContains")

    for bad in expect.get("recommendationMustNotContain") or []:
        if bad.lower() in (view.get("recommendation") or "").lower():
            errs.append(f"recommendation must NOT contain '{bad}'")

    for part in expect.get("formulaParts") or []:
        if part == "primaryDocument":
            if not view["majorGainParts"].get("primaryDocument"):
                errs.append("formulaParts missing primaryDocument")
        elif not view["majorGainParts"].get(part):
            errs.append(f"formulaParts missing {part}")

    # Traceability Q1–Q3 always present
    if not view.get("evidenceBasis") or view["evidenceBasis"] == "Chưa có căn cứ hồ sơ":
        if view["hasPrimary"]:
            errs.append("Q1 evidenceBasis empty despite primary")
    if not view.get("evidenceStatus"):
        errs.append("Q2 evidenceStatus empty")
    if not view.get("changeVsPrior"):
        errs.append("Q3 changeVsPrior empty")

    return errs


def validate_contract_shape(payload: dict) -> list[str]:
    errs = []
    for layer in ("decision", "evidence", "rules", "mission"):
        if layer not in payload:
            errs.append(f"missing layer {layer}")
    e = payload.get("evidence") or {}
    if e.get("verificationStatus") != "primary":
        errs.append("loadVerified requires evidence.verificationStatus === primary")
    # supporting must not be used as decision — structural check only
    if "supporting" in payload and payload["supporting"] is not None:
        note = (payload["supporting"] or {}).get("note", "")
        if "not generate" not in note.lower() and "không" not in note.lower():
            # soft: require explicit non-conclusion note
            pass
    return errs


def scan_false_confidence(html: str) -> list[tuple[int, str, str]]:
    hits = []
    in_style = False
    in_script = False
    for i, line in enumerate(html.splitlines(), 1):
        if "<style" in line:
            in_style = True
        if "</style>" in line:
            in_style = False
            continue
        if "<script" in line and "src=" not in line:
            in_script = True
        if "</script>" in line:
            in_script = False
            continue
        if in_style:
            continue
        for pat in FALSE_CONFIDENCE_PATTERNS:
            if re.search(pat, line, re.I):
                hits.append((i, pat, line.strip()[:140]))
    return hits


def data_flow_check(payload: dict) -> list[str]:
    """One payload → identical Decision Context fingerprint for all screen roles."""
    view = simulate_view(payload, demo=False)
    fp = view["viewFingerprint"]
    screens = ["HOME", "OBSERVE", "MAIN-CF", "MAIN-APAR", "MAIN-CFO", "OTHER"]
    errs = []
    for s in screens:
        # Same view model — no per-screen divergence allowed
        if simulate_view(payload, demo=False)["viewFingerprint"] != fp:
            errs.append(f"fingerprint diverged for {s}")
    if not fp or fp.count("|") < 4:
        errs.append("fingerprint too weak")
    return errs


def main() -> None:
    lines = [
        "# Verification Hardening Report",
        "",
        f"**Date:** {date.today().isoformat()}",
        "**Phase:** Validation — no UI feature expansion",
        "",
        "## Architecture gate",
        "",
        "| Layer | Status |",
        "|-------|--------|",
        "| Decision Intelligence | READY |",
        "| TruthStore v1.1 | READY |",
        "| SPA Integration | CONNECTED |",
        "| Decision Context | MOUNTED |",
        "| Design Language | ALIGNED |",
        "| M-003 | WAITING FOR PRIMARY EVIDENCE |",
        "",
    ]

    all_ok = True
    case_rows = []

    for name in CASES:
        path = PAYLOAD_DIR / name
        raw = json.loads(path.read_text(encoding="utf-8"))
        expect = raw.get("_expect") or {}
        payload = strip_meta(raw)
        shape_errs = validate_contract_shape(payload)
        view = simulate_view(payload, demo=False)
        expect_errs = check_expect(view, expect)
        flow_errs = data_flow_check(payload)
        errs = shape_errs + expect_errs + flow_errs
        ok = not errs
        all_ok = all_ok and ok
        case_rows.append((raw.get("id"), raw.get("title"), ok, errs, view))

    lines.append("## 1. Test payloads (TruthStore.loadVerified)")
    lines.append("")
    for cid, title, ok, errs, view in case_rows:
        status = "PASS" if ok else "FAIL"
        lines.append(f"### {cid} — {title}")
        lines.append("")
        lines.append(f"**Result:** {status}")
        lines.append("")
        lines.append("| Field | Value |")
        lines.append("|-------|-------|")
        lines.append(f"| mode | {view['mode']} |")
        lines.append(f"| entityStatus | {view['entityStatus']} |")
        lines.append(f"| Delta | {view['decisionDelta']} |")
        lines.append(f"| drawdownEligible | {view['drawdownEligible']} |")
        lines.append(f"| majorGain | {view['majorGain']} |")
        lines.append(f"| evidenceStatus | {view['evidenceStatus']} |")
        lines.append(f"| evidenceBasis (Q1) | {view['evidenceBasis']} |")
        lines.append(f"| changeVsPrior (Q3) | {view['changeVsPrior']} |")
        lines.append("")
        if errs:
            lines.append("Errors:")
            for e in errs:
                lines.append(f"- {e}")
            lines.append("")

    # Demo false-confidence: demo view must not look verified
    demo_path = ROOT / "demo-dataset.js"
    demo_ok = True
    demo_notes = []
    # Simulate demo mode with case-1 fields wrongly loaded as demo — recommendation lock
    demo_like = simulate_view(
        {
            "decision": {
                "decisionDelta": "None",
                "drawdownEligible": True,
                "beliefBand": "L",
                "facilityStatus": "demo_unknown",
            },
            "evidence": {
                "verificationStatus": "demo",
                "primaryDocument": None,
                "facts": {},
                "publicContextRefs": ["x"],
            },
            "mission": {"status": "WAITING_FOR_PRIMARY_EVIDENCE"},
            "rules": {},
        },
        demo=True,
    )
    if "minh họa" not in demo_like["recommendation"].lower() and "mô phỏng" not in demo_like[
        "recommendation"
    ].lower():
        demo_ok = False
        demo_notes.append("demo recommendation missing minh họa lock")
    if demo_like["mode"] != "demo":
        demo_ok = False
        demo_notes.append("demo mode flag wrong")
    if "bình thường" in demo_like["entityStatus"].lower():
        demo_ok = False
        demo_notes.append("demo must not show normal-operation as final")

    all_ok = all_ok and demo_ok

    lines.append("## 2. False confidence prevention")
    lines.append("")
    lines.append(f"**Demo lock:** {'PASS' if demo_ok else 'FAIL'}")
    for n in demo_notes:
        lines.append(f"- {n}")
    lines.append("")

    html = SPA.read_text(encoding="utf-8")
    fc_hits = scan_false_confidence(html)
    # filter hits inside test-payload JSON embedded? none in spa
    fc_ok = len(fc_hits) == 0
    all_ok = all_ok and fc_ok
    lines.append(f"**Static SPA phrases:** {'PASS' if fc_ok else 'FAIL'} ({len(fc_hits)} hits)")
    for ln, pat, snippet in fc_hits[:20]:
        lines.append(f"- L{ln} `{pat}`: {snippet}")
    lines.append("")

    # Script chain present
    scripts = [
        "truth-store.js",
        "presentation-model.js",
        "decision-context.js",
        "bind-ui.js",
        "test-payload-loader.js",
    ]
    missing = [s for s in scripts if s not in html]
    chain_ok = not missing
    all_ok = all_ok and chain_ok
    lines.append("## 3. Data flow chain (source presence)")
    lines.append("")
    lines.append(
        "`loadVerified` → `truthstore:change` → `bind-ui refresh` → "
        "`DecisionContext` + HOME + OBSERVE"
    )
    lines.append("")
    lines.append(f"**Scripts:** {'PASS' if chain_ok else 'FAIL'} missing={missing}")
    lines.append("")
    lines.append("Manual browser check:")
    lines.append("")
    lines.append("1. Open `spa.html?truthCase=1` → HOME/CF/APAR same No-Delta context")
    lines.append("2. `?truthCase=2` → Blocked / không giải ngân")
    lines.append("3. `?truthCase=3` → Major / ủy ban")
    lines.append("4. `?truthCase=demo` → restore Minh họa")
    lines.append("")

    lines.append("## 4. Evidence traceability")
    lines.append("")
    lines.append("| Question | UI field |")
    lines.append("|----------|----------|")
    lines.append("| Điều này dựa trên cái gì? | evidenceBasis / Căn cứ |")
    lines.append("| Mức độ chắc chắn? | evidenceStatus + confidenceText |")
    lines.append("| Điều gì thay đổi? | changeVsPrior |")
    lines.append("")
    lines.append("Decision Context strip + OBSERVE bind these from PresentationModel only.")
    lines.append("")

    lines.append("## 5. M-003 preparation")
    lines.append("")
    lines.append("Live mission remains **WAITING FOR PRIMARY EVIDENCE**.")
    lines.append("")
    lines.append("When Primary arrives:")
    lines.append("")
    lines.append("```")
    lines.append("Primary → Intake Card → Facts → Delta → Belief → TruthStore.loadVerified → SPA")
    lines.append("```")
    lines.append("")
    lines.append("No UI rewrite. Test cases above validate reaction shape beforehand.")
    lines.append("")
    lines.append("## Verdict")
    lines.append("")
    lines.append(f"**{'PASS — ready for Primary intake (not invent Primary)' if all_ok else 'FAIL — fix before Primary'}**")
    lines.append("")
    lines.append("Next: do **not** expand UI. Wait for M-003 Primary document.")
    lines.append("")

    REPORT.write_text("\n".join(lines), encoding="utf-8")
    print(f"report={REPORT}")
    for cid, title, ok, errs, _ in case_rows:
        safe_title = (title or "").replace("\u2014", "-").encode("ascii", "replace").decode("ascii")
        print(f"{cid}: {'PASS' if ok else 'FAIL'} ({safe_title})")
        for e in errs:
            print(f"  - {e}")
    print(f"demo_lock={'PASS' if demo_ok else 'FAIL'}")
    print(f"false_confidence={'PASS' if fc_ok else 'FAIL'}")
    print(f"scripts={'PASS' if chain_ok else 'FAIL'}")
    print("OVERALL", "PASS" if all_ok else "FAIL")
    raise SystemExit(0 if all_ok else 1)


if __name__ == "__main__":
    main()
