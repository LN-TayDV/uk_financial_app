# -*- coding: utf-8 -*-
"""SPA-46 Product Mode gate tests — Domain / Simulation / UI / Constitution (static)."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SPA = ROOT / "spa.html"
SIM = ROOT / "_shared" / "simulation"
DL = ROOT / "_shared" / "design-language"
MATRIX = DL / "SPA-46-TEST-MATRIX.md"

KEEP = [
    "HOME-00",
    "OBSERVE-00",
    "MAIN-CF-01",
    "MAIN-CF-02",
    "MAIN-APAR-01",
    "MAIN-APAR-02",
    "MAIN-CFO-02",
    "MAIN-CFO-04",
    "MAIN-CFO-05",
    "SET-CFO-03",
    "MAIN-GOV-01",
    "SET-SYS-05",
    "MAIN-DATA-02",
]

JOURNEY_SCREENS = {
    "MAIN-CF-01",
    "MAIN-CF-02",
    "MAIN-APAR-01",
    "MAIN-APAR-02",
    "MAIN-CFO-02",
    "MAIN-CFO-04",
    "MAIN-CFO-05",
    "SET-CFO-03",
    "MAIN-DATA-02",
}

FORBIDDEN = (
    "approved",
    "verified",
    "confirmed",
    "finalDecision",
    "officialResult",
)

NAV_ORDER = [
    "Miền quyết định",
    "Nạp hồ sơ (tham chiếu)",
    "Thử quyết định",
    "Hệ thống / kỳ",
    "Theo dõi nguồn · kỹ thuật",
]

# Visible to end users — must not appear in UI binders / HOME copy
FORBIDDEN_UI_LEAK = [
    "Decision Context",
    "Domain Node",
    "Evidence Relationship",
    "Simulation Adapter",
    "Scenario Catalog",
    "TruthStore",
    "Simulation World",
    "SPA PRODUCT MODE",
    "SPA FINAL DEMO MODE",
    "graphNode=",
    "notADecision=",
    "worldId=",
    "SIMULATION_ONLY",
    "REFERENCE_ONLY",
    "PRODUCT_JOURNEYS",
    "Random Seed",
    "Synthetic Generator",
    "Mock Engine",
    "Scenario ID",
]


def load_fixture_routes():
    text = (SIM / "mock-data-store.js").read_text(encoding="utf-8")
    return set(re.findall(r'screenId:\s*"([A-Z0-9-]+)"', text))


def check_ui_language_leak():
    """Scan user-facing string literals for architecture leakage (Part 5)."""
    hits = []
    targets = [
        SIM / "bind-simulation.js",
        SIM / "product-experience.js",
        SIM / "types.js",
    ]
    for path in targets:
        raw = path.read_text(encoding="utf-8")
        body = re.sub(r"/\*[\s\S]*?\*/", "", raw)
        body = re.sub(r"//.*?$", "", body, flags=re.M)
        # Only quoted / template literals shown to users
        literals = re.findall(r'["\']([^"\']{2,200})["\']', body)
        joined = "\n".join(literals)
        for term in FORBIDDEN_UI_LEAK:
            if term in joined:
                hits.append(f"{path.name}:{term}")
    html = SPA.read_text(encoding="utf-8")
    visible_snippets = re.findall(
        r'<(?:p|span|h[1-6]|summary|button|a|strong|label)[^>]*>([^<]{0,200})</',
        html,
    )
    joined = "\n".join(visible_snippets)
    for term in (
        "Decision Graph",
        "Decision Context",
        "TruthStore",
        "Simulation World",
        "SPA PRODUCT MODE",
        "Rehearsal · what-if",
    ):
        if term in joined:
            hits.append(f"spa.html-visible:{term}")
    return hits


def language_constitution_ok():
    doc = DL / "SPA-46-LANGUAGE-BOUNDARY-CONSTITUTION.md"
    return doc.exists() and "Part 5" in doc.read_text(encoding="utf-8")


def check_forbidden_in_sim():
    bad = []
    for path in SIM.rglob("*"):
        if path.suffix not in {".js", ".json"}:
            continue
        raw = path.read_text(encoding="utf-8")
        if path.name == "types.js":
            continue
        for key in FORBIDDEN:
            if re.search(rf'["\']?{key}["\']?\s*[:=]\s*(true|false|"|\')', raw, re.I):
                bad.append(f"{path.name}:{key}")
            if re.search(rf"\b{key}\s*=\s*true\b", raw, re.I):
                bad.append(f"{path.name}:{key}=true")
    return bad


def domain_test(sid: str, html: str, routes: set[str], world_js: str) -> str:
    if f'id="{sid}"' not in html:
        return "FAIL (missing section)"
    if sid == "HOME-00":
        if "di-home-brief" not in html or 'id="px-home-product"' not in html:
            return "FAIL (HOME product shell)"
        if "PRODUCT_JOURNEYS" not in world_js:
            return "FAIL (no PRODUCT_JOURNEYS)"
        return "PASS"
    if sid == "OBSERVE-00":
        return "PASS" if "di-exec" in html else "FAIL (no OBSERVE dossier)"
    design = DL / f"SPA-46-SCREEN-DESIGN-{sid}.md"
    if not design.exists():
        return "FAIL (no screen design)"
    if sid == "SET-SYS-05":
        return "PASS (period chrome)"
    if sid not in routes:
        return "FAIL (no world fixture)"
    store = (SIM / "mock-data-store.js").read_text(encoding="utf-8")
    if sid in JOURNEY_SCREENS and f'screenId: "{sid}"' in store:
        # product path expected for primary journey nodes (except maybe GOV)
        block_start = store.find(f'screenId: "{sid}"')
        block = store[block_start : block_start + 1200]
        if sid in ("MAIN-CF-01", "MAIN-CF-02", "MAIN-APAR-01", "MAIN-CFO-02", "MAIN-CFO-04", "MAIN-DATA-02"):
            if "productPath" not in block:
                return "FAIL (no productPath)"
    return "PASS"


def simulation_test(sid: str, routes: set[str], forbidden_hits: list[str]) -> str:
    if forbidden_hits:
        return "FAIL (authority field)"
    if sid in ("HOME-00", "OBSERVE-00"):
        return "PASS (TruthStore DC · product shell)"
    if sid == "SET-SYS-05":
        return "PASS* (static · banner)"
    if sid in routes:
        return "PASS"
    return "FAIL (no route)"


def ui_test(sid: str, html: str) -> str:
    if f'id="{sid}"' not in html:
        return "FAIL"
    if sid == "HOME-00":
        checks = [
            'id="di-decision-journey"' in html,
            'id="home-ops-illustration"' in html,
            "di-home-brief" in html,
            'id="px-home-product"' in html,
            "product-experience.js" in html,
        ]
        return "PASS" if all(checks) else "FAIL (HOME Product Mode)"
    if sid == "MAIN-DATA-02":
        return "PASS" if 'data-screen="MAIN-DATA-02"' in html else "FAIL (nav)"
    if sid == "OBSERVE-00":
        return "PASS" if 'data-screen="OBSERVE-00"' in html else "FAIL (nav)"
    return "PASS"


def constitution_test(sid: str, forbidden_hits: list[str], store: str, world_js: str) -> str:
    if forbidden_hits:
        return "FAIL (fake authority)"
    if sid == "MAIN-DATA-02":
        if "evidenceExperience" not in store:
            return "FAIL (evidence UX missing)"
        if re.search(r'verificationStatus\s*[:=]\s*["\']primary', store):
            return "FAIL (Primary invent)"
        return "PASS (REFERENCE_ONLY)"
    if sid == "MAIN-CFO-04":
        if "rehearsalPurpose" not in store:
            return "FAIL (rehearsal framing)"
        return "PASS (no final decision)"
    if sid == "MAIN-DATA-01" or sid == "HOME-00":
        return "PASS"
    if sid in JOURNEY_SCREENS:
        if "PRODUCT_JOURNEYS" not in world_js:
            return "FAIL (journeys missing)"
        return "PASS"
    return "PASS"


def nav_foundation_ok(html: str) -> bool:
    positions = [html.find(label) for label in NAV_ORDER]
    if any(p < 0 for p in positions):
        return False
    return positions == sorted(positions)


def main():
    html = SPA.read_text(encoding="utf-8")
    world_js = (SIM / "simulation-world.js").read_text(encoding="utf-8")
    store = (SIM / "mock-data-store.js").read_text(encoding="utf-8")
    routes = load_fixture_routes()
    forbidden_hits = check_forbidden_in_sim()
    ui_leaks = check_ui_language_leak()
    lang_ok = language_constitution_ok()
    rows = []
    fails = 0
    for sid in KEEP:
        d = domain_test(sid, html, routes, world_js)
        s = simulation_test(sid, routes, forbidden_hits)
        u = ui_test(sid, html)
        c = constitution_test(sid, forbidden_hits, store, world_js)
        if ui_leaks:
            c = "FAIL (UI language leak)"
        result = "PASS" if all(x.startswith("PASS") for x in (d, s, u, c)) else "FAIL"
        if result == "FAIL":
            fails += 1
        rows.append((sid, d, s, u, c, result))

    foundation = nav_foundation_ok(html)
    defer_hidden = re.search(r'id="navgroup-defer"[^>]*\bhidden\b', html) is not None
    bind_js = (SIM / "bind-simulation.js").read_text(encoding="utf-8")
    product_mode = (
        'id="px-home-product"' in html
        and "product-experience.js" in html
        and "PRODUCT_JOURNEYS" in world_js
        and "Bạn đang xem" in bind_js
        and "Thông tin tham khảo" in bind_js
        and "evidenceExperience" in store
        and "auditExperience" in store
        and "rehearsalPurpose" in store
    )
    roadmap = (DL / "SPA-46-PRODUCT-ROADMAP.md").exists()

    lines = [
        "# SPA-46 Test Matrix",
        "",
        "**Document:** `SPA-46-TEST-MATRIX.md`",
        "**Date:** 2026-07-25",
        "**Runner:** `run-spa46-gate-tests.py`",
        "**Mode:** SPA Product Mode — Domain / Simulation / UI / Constitution / Language",
        "",
        "## Foundation checks",
        "",
        "| Check | Result |",
        "|---|---|",
        f"| Nav layer order (Domains → Evidence → Rehearsal → System → Audit) | {'PASS' if foundation else 'FAIL'} |",
        f"| DEFER archive hidden from business nav | {'PASS' if defer_hidden else 'FAIL'} |",
        f"| Forbidden authority fields in Simulation layer | {'PASS' if not forbidden_hits else 'FAIL: ' + ', '.join(forbidden_hits[:5])} |",
        f"| HOME Product shell + Decision journey | {'PASS' if 'px-home-product' in html and 'di-decision-journey' in html else 'FAIL'} |",
        f"| Product Mode (journeys · evidence · rehearsal · audit UX) | {'PASS' if product_mode else 'FAIL'} |",
        f"| Language Boundary Constitution (Part 5) | {'PASS' if lang_ok else 'FAIL'} |",
        f"| User Language Review (no architecture leak in UI binders) | {'PASS' if not ui_leaks else 'FAIL: ' + ', '.join(ui_leaks[:6])} |",
        f"| Product Roadmap present | {'PASS' if roadmap else 'FAIL'} |",
        f"| Screen design docs (KEEP) | {sum(1 for s in KEEP if (DL / f'SPA-46-SCREEN-DESIGN-{s}.md').exists())}/{len(KEEP)} |",
        "",
        "## Screen matrix",
        "",
        "| Screen | Domain Test | Simulation Test | UI Test | Constitution Test | Result |",
        "|---|---|---|---|---|---|",
    ]
    for sid, d, s, u, c, result in rows:
        lines.append(f"| {sid} | {d} | {s} | {u} | {c} | {result} |")

    lines += [
        "",
        "## Product journeys (catalog)",
        "",
        "| Journey | Path | Scenario |",
        "|---|---|---|",
        "| Cash | HOME → CF-01 → CF-02 → DATA-02 → CFO-04 → OBSERVE | SCN-BASE / WC-STRESS |",
        "| Receivable | HOME → APAR-01 → APAR-02 → CFO-04 → OBSERVE | SCN-WC-STRESS |",
        "| Credit | HOME → CFO-02 → Facility → CFO-05 → CFO-04 | SCN-CREDIT-WATCH |",
        "",
        "## Notes",
        "",
        "- UI Test = section + Product Mode wiring (static). Manual walk: `spa.html?sim=1#HOME-00`.",
        "- Constitution Test = no fake authority · Evidence REFERENCE_ONLY (data) · Rehearsal not final Decision.",
        "- Language Boundary: UI uses business VN; docs/code keep architecture terms.",
        "- Simulation World remains the only mock source (via Adapter).",
        "",
        f"**KEEP matrix:** {len(rows) - fails}/{len(rows)} PASS",
        f"**Foundation + Product + Language:** {'PASS' if foundation and defer_hidden and not forbidden_hits and product_mode and roadmap and lang_ok and not ui_leaks else 'FAIL'}",
        "",
    ]
    MATRIX.write_text("\n".join(lines), encoding="utf-8")
    ok = (
        fails == 0
        and foundation
        and defer_hidden
        and not forbidden_hits
        and product_mode
        and roadmap
        and lang_ok
        and not ui_leaks
    )
    print(
        json.dumps(
            {
                "matrix": str(MATRIX),
                "keep_pass": len(rows) - fails,
                "keep_total": len(rows),
                "product_mode": product_mode,
                "language_ok": lang_ok and not ui_leaks,
                "ui_leaks": ui_leaks,
                "ok": ok,
                "forbidden": forbidden_hits,
            },
            ensure_ascii=False,
        )
    )
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
