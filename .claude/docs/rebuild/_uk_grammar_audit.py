#!/usr/bin/env python3
"""UK Design Grammar — Phase 1–4 audit (NO_CODE)."""
from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VIEW = ROOT / "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view"
MD = ROOT / "docs/screens"
AT = Path(
    r"C:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.at\at.web\nts.uk.at.web\src\main\webapp\view"
)
OUT_DIR = ROOT / "docs/rebuild"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def screen_id_from_path(p: Path) -> str:
    parts = p.relative_to(VIEW).parts
    mod, num, letter = parts[0], parts[1], parts[2]
    return f"{mod.upper()}{num}_{letter.upper()}"


def classify(text: str, screen_id: str) -> dict:
    flags = {
        "app_master_detail": "app-master-detail" in text,
        "app_page": "app-page-layout" in text,
        "app_form": "app-form-layout" in text,
        "app_workspace": "app-workspace" in text,
        "app_dashboard": "app-dashboard" in text,
        "app_pair": "app-pair-layout" in text,
        "app_inquiry": "app-inquiry" in text,
        "actions_slot": "#actions" in text,
        "fn_halves": "fn-actions--halves" in text,
        "nts_t_grid": "nts-t-grid" in text,
        "nts_grid_list": "nts-grid-list" in text,
        "nts_tab_panel": "nts-tab-panel" in text,
        "nts_chart": "nts-chart" in text,
        "html_table": "<table" in text.lower(),
        "button_chip_tab": bool(re.search(r"chip|tab-btn|button-tab", text, re.I)),
        "important_css": "!important" in text,
        "absolute_pos": "position: absolute" in text or "position:absolute" in text,
        "screen_dialog": "ScreenDialog" in text or "ntsModal" in text,
        "nts_form_label": "nts-form-label" in text,
        "cbm_desk": "cbm-desk" in text or "CbmFleetNav" in text,
    }
    pattern = "OTHER"
    mods: list[str] = []
    sid = screen_id.upper()

    # Domain overrides (IA-aware)
    if sid.startswith("HOME") or sid.startswith("SIIF") or sid == "CBM000_A":
        pattern = "F"
    elif sid.startswith("DEMO"):
        pattern = "OTHER"
        mods.append("DEMO_CATALOG")
    elif flags["app_workspace"]:
        pattern = "E"
    elif flags["app_dashboard"]:
        pattern = "F"
    elif flags["app_master_detail"]:
        # C = setting MD when sys/set naming
        if sid.startswith("SYS") or "SET" in sid or "setting" in text.lower():
            pattern = "C"
        else:
            pattern = "B"
    elif flags["app_pair"] and flags["nts_chart"]:
        pattern = "J"
    elif flags["app_form"] and not flags["nts_t_grid"]:
        pattern = "D"
    elif sid in {"SYS104_A"} or ("auth" in text.lower() and flags["html_table"]):
        pattern = "K"
    elif flags["nts_t_grid"] or flags["nts_grid_list"]:
        pattern = "A"
    elif flags["html_table"] and (
        "matrix" in text.lower() or "permission" in text.lower() or "readiness" in text.lower()
    ):
        pattern = "K"
    elif flags["app_page"] and (flags["html_table"] or "report" in text.lower()):
        pattern = "I"
    elif flags["app_page"] and flags["nts_form_label"]:
        pattern = "D"
    elif flags["app_page"] and flags["nts_chart"]:
        pattern = "J"
    elif flags["cbm_desk"]:
        pattern = "J" if flags["nts_chart"] else "I"
    elif flags["app_page"]:
        pattern = "OTHER"

    if flags["nts_tab_panel"]:
        mods.append("M1")
    if flags["button_chip_tab"]:
        mods.append("CHIP_TAB_VIOLATION")
    if flags["important_css"] or flags["absolute_pos"]:
        mods.append("CSS_HACK_RISK")
    if flags["actions_slot"] and not flags["fn_halves"]:
        mods.append("ACTIONS_NOT_HALVES")
    if not flags["actions_slot"] and pattern in {"A", "B", "C", "D", "I"}:
        mods.append("MISSING_ACTIONS")
    if pattern == "A" and flags["nts_chart"] and not flags["app_pair"]:
        mods.append("CHART_INLINE_REVIEW")  # may need Chart button→modal
    if flags["html_table"] and not flags["nts_t_grid"] and pattern in {"A", "B", "C"}:
        mods.append("HTML_TABLE_NOT_TGRID")

    return {"pattern": pattern, "mods": mods, "flags": flags}


def scan_at_ref(rel: str) -> dict:
    fp = AT / rel
    if not fp.exists():
        return {"exists": False, "path": rel}
    t = fp.read_text(encoding="utf-8", errors="replace")
    tmpl = re.search(r'template="([^"]+)"', t)
    return {
        "exists": True,
        "path": rel,
        "template": tmpl.group(1) if tmpl else None,
        "functions_area": "functions-area" in t,
        "functions_area_bottom": "functions-area-bottom" in t,
        "content_left": "content-left" in t or "screen-content-left" in t,
        "content_right": "content-right" in t or "screen-content-right" in t,
        "bg_green": "bg-green" in t,
        "ntsGridList": "ntsGridList" in t,
        "left_content": "left-content" in t,
        "right_content": "right-content" in t,
        "panel_frame": "panel-frame" in t,
        "panel_gray": "panel-gray" in t,
        "sidebar": "sidebar" in t.lower(),
        "ntsTabPanel": "ntsTabPanel" in t or "nts-tab-panel" in t,
        "searchBox": "ntsSearchBox" in t or "nts-search-box" in t,
    }


def main() -> None:
    rows = []
    for p in sorted(VIEW.rglob("index.vue")):
        sid = screen_id_from_path(p)
        text = p.read_text(encoding="utf-8", errors="replace")
        c = classify(text, sid)
        md = MD / sid / "uk-design.md"
        md_status = None
        md_arch = None
        if md.exists():
            mt = md.read_text(encoding="utf-8", errors="replace")
            m = re.search(r"^status:\s*(\S+)", mt, re.M)
            md_status = m.group(1) if m else "?"
            m2 = re.search(r"^archetype:\s*(\S+)", mt, re.M) or re.search(
                r"^pattern:\s*(\S+)", mt, re.M
            )
            md_arch = m2.group(1) if m2 else None
        rows.append(
            {
                "screenId": sid,
                "path": str(p.relative_to(VIEW)).replace("\\", "/"),
                "pattern": c["pattern"],
                "mods": c["mods"],
                "flags": c["flags"],
                "mdStatus": md_status,
                "mdArchetype": md_arch,
            }
        )

    at_refs = {
        "B_kmk003a": scan_at_ref("kmk/003/a/index.xhtml"),
        "D_kdw006c": scan_at_ref("kdw/006/c/index.xhtml"),
        "F_kmf001a": scan_at_ref("kmf/001/a/index.xhtml"),
        "E_ksm004a": scan_at_ref("ksm/004/a/index.xhtml"),
    }

    pc = Counter(r["pattern"] for r in rows)
    fc = Counter()
    for r in rows:
        for k, v in r["flags"].items():
            if v:
                fc[k] += 1
    modc = Counter()
    for r in rows:
        for m in r["mods"]:
            modc[m] += 1

    out = {
        "fnScreenCount": len(rows),
        "patternCounts": dict(sorted(pc.items())),
        "flagCounts": dict(sorted(fc.items())),
        "modCounts": dict(sorted(modc.items())),
        "atRefs": at_refs,
        "screens": rows,
    }
    (OUT_DIR / "_uk_grammar_audit.json").write_text(
        json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(
        json.dumps(
            {
                "fnScreenCount": len(rows),
                "patternCounts": out["patternCounts"],
                "flagCounts": out["flagCounts"],
                "modCounts": out["modCounts"],
                "atRefs": at_refs,
            },
            indent=2,
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
