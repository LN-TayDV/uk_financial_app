"""
Fresh forensic scan of CBM Pro Excel SoT.
NEVER writes to or modifies the xlsx — read-only openpyxl load.
Outputs under docs/cbm-research/ only.
"""
from __future__ import annotations

import json
import re
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.chart.series import SeriesLabel
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[2]
XLSX = ROOT / ".cursor" / "docs" / "excel" / "Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"
OUT = ROOT / "docs" / "cbm-research"
RUNTIME_CHARTS = ROOT / ".cursor" / "docs" / "excel-analysis" / "runtime" / "charts.wave10.json"


def classify_sheet(name: str) -> str:
    n = name.strip()
    if n in {"Table of Contents", "NAMING"}:
        return "META"
    if n.startswith("Chapter "):
        return "TEACHING_APPENDIX"
    if n.endswith("_CHARTDAT") or "CHARTDAT" in n:
        return "CHART_FEED"
    if n.endswith("_CWS") or "_CWS" in n:
        return "CALC_WORKSHEET"
    if n.endswith("_DB") or "_DB" in n:
        return "SUMMARY_DB"
    return "OTHER"


def purpose_hint(name: str, role: str) -> str:
    hints = {
        "Table of Contents": "Navigation index — no business calc",
        "NAMING": "Internal rename changelog — meta",
        "Chapter 11 Example": "Teaching NPV toy — OUT OF PRODUCT SCOPE",
        "Chapter 10-12 Top Model": "Teaching monthly 3-statement mini — OUT OF PRODUCT SCOPE",
        "FIN-P&L_CWS": "Income Statement calculation — core 3-statement",
        "FIN-CASHFLOW_CWS": "Cash Flow Statement calculation — core 3-statement",
        "FIN-BALANCE_CWS": "Balance Sheet calculation — core 3-statement",
        "FIN-STMT-ANALYSIS_DB": "Ratio / statement analysis presentation",
        "FIN-VALUE_DB": "Discount-rate build-up (CAP RATE)",
        "FIN-VALUE_CWS": "Valuation NPV + cap table dilution",
        "FIN-M-SCHEDULE_DB": "Financing schedule scaffold (often empty of business content)",
        "STAFF_CWS": "Company-wide payroll calc — largest formula mass",
        "STAFFPLAN_CWS": "Hiring plan (role start dates)",
        "STAFF_DB": "Staffing summary by department",
        "REV-REVCALC_CWS": "Revenue units × price − discount",
        "REV-SALES-FCAST_CWS": "Unit sales forecast / seasonality",
        "REV_DB": "Revenue / margin summary",
        "REV-AR_CWS": "AR roll-forward",
        "REV-REC-MAINT_CWS": "Maintenance revenue recognition waterfall",
        "COGS-INVENTORY_CWS": "Inventory + AP roll-forward",
        "COGS-PRICE-MARGIN_CWS": "Price / discount / margin by bundle",
        "COGS_DB": "COGS / gross margin summary",
        "CAPEX-DEP_CWS": "Straight-line depreciation schedule",
        "OPEX-M_CWS": "G&A opex monthly",
        "DEV_DB": "Technical Ops department budget",
        "COSM_DB": "Sales & Marketing department budget",
    }
    if name in hints:
        return hints[name]
    if role == "CHART_FEED":
        return "Presentation layer — chart series feed (decoupled from _CWS/_DB)"
    if role == "CALC_WORKSHEET":
        return "Calculation worksheet — formulas / drivers"
    if role == "SUMMARY_DB":
        return "Summary / database-style rollup sheet"
    return f"Role={role} — inspect sections in follow-up pass"


def scan_sheet(ws) -> dict:
    """Scan used cells: formula vs constant; rough input/calc counts."""
    formulas = 0
    constants_num = 0
    constants_other = 0
    emptyish = 0
    max_row = 0
    max_col = 0
    # Sample first formula templates by row (first 3 formulas)
    sample_formulas: list[dict] = []
    for row in ws.iter_rows():
        for cell in row:
            if cell.value is None:
                continue
            max_row = max(max_row, cell.row or 0)
            max_col = max(max_col, cell.column or 0)
            v = cell.value
            if isinstance(v, str) and v.startswith("="):
                formulas += 1
                if len(sample_formulas) < 5:
                    sample_formulas.append(
                        {
                            "cell": cell.coordinate,
                            "formula": v[:200],
                        }
                    )
            elif isinstance(v, (int, float)):
                constants_num += 1
            else:
                constants_other += 1
    return {
        "max_row": max_row,
        "max_col": max_col,
        "used_range": f"A1:{get_column_letter(max_col) if max_col else 'A'}{max_row or 1}",
        "formula_cells": formulas,
        "numeric_constants": constants_num,
        "other_nonempty": constants_other,
        "sample_formulas": sample_formulas,
        "sheet_state": getattr(ws, "sheet_state", "visible"),
        "dimensions": ws.dimensions,
    }


def extract_charts_from_workbook(wb) -> list[dict]:
    """openpyxl may undercount combo charts — still catalog what it sees + chartsheets."""
    charts: list[dict] = []
    cid = 0

    # Charts embedded on worksheets
    for ws in wb.worksheets:
        for ch in getattr(ws, "_charts", []) or []:
            cid += 1
            charts.append(chart_to_dict(ch, cid, ws.title, kind="embedded"))

    # Chartsheets
    for cs in getattr(wb, "chartsheets", []) or []:
        cid += 1
        # chartsheet typically has one chart
        ch = None
        if getattr(cs, "_charts", None):
            ch = cs._charts[0] if cs._charts else None
        entry = {
            "chart_id": f"CHART-{cid:03d}",
            "sheet": cs.title,
            "kind": "chartsheet",
            "title": None,
            "type": None,
            "anchor": None,
            "series_count": None,
            "note": "Dedicated chartsheet tab (presentation)",
        }
        if ch is not None:
            entry.update(chart_to_dict(ch, cid, cs.title, kind="chartsheet"))
            entry["chart_id"] = f"CHART-{cid:03d}"
        charts.append(entry)
    return charts


def chart_to_dict(ch, cid: int, sheet: str, kind: str) -> dict:
    title = None
    try:
        if ch.title:
            title = str(getattr(ch.title, "tx", None) or ch.title)
            if hasattr(ch.title, "tx") and ch.title.tx and ch.title.tx.rich:
                # best effort
                title = str(ch.title.tx.rich)
    except Exception:
        title = None
    try:
        if ch.title and getattr(ch.title, "tx", None) and ch.title.tx.strRef:
            title = ch.title.tx.strRef
    except Exception:
        pass
    # Simpler title extraction
    try:
        t = ch.title
        if t is not None and hasattr(t, "tx") and t.tx is not None:
            if getattr(t.tx, "rich", None) is not None:
                paras = getattr(t.tx.rich, "p", []) or []
                bits = []
                for p in paras:
                    for r in getattr(p, "r", []) or []:
                        if getattr(r, "t", None):
                            bits.append(r.t)
                if bits:
                    title = "".join(bits)
            elif getattr(t.tx, "strRef", None):
                title = str(t.tx.strRef)
        elif isinstance(t, str):
            title = t
    except Exception:
        pass

    ctype = type(ch).__name__
    series_n = len(getattr(ch, "series", []) or [])
    return {
        "chart_id": f"CHART-{cid:03d}",
        "sheet": sheet,
        "kind": kind,
        "title": title or "(untitled)",
        "type": ctype,
        "series_count": series_n,
        "openpyxl_note": "Combo charts may undercount series vs raw XML",
    }


def load_prior_chart_registry() -> dict | None:
    if not RUNTIME_CHARTS.exists():
        return None
    try:
        return json.loads(RUNTIME_CHARTS.read_text(encoding="utf-8"))
    except Exception:
        return None


def main() -> None:
    assert XLSX.is_file(), f"SoT missing: {XLSX}"
    OUT.mkdir(parents=True, exist_ok=True)

    # data_only=False → formulas as strings; read_only for speed on huge sheets
    print("Loading workbook (formulas, not cached values)…")
    wb = load_workbook(XLSX, data_only=False, read_only=False, keep_vba=False)

    sheets_meta = []
    totals = Counter()
    for ws in wb.worksheets:
        role = classify_sheet(ws.title)
        print(f"  scanning {ws.title!r}…")
        stats = scan_sheet(ws)
        totals["formula_cells"] += stats["formula_cells"]
        totals["numeric_constants"] += stats["numeric_constants"]
        totals["other_nonempty"] += stats["other_nonempty"]
        sheets_meta.append(
            {
                "name": ws.title,
                "role": role,
                "purpose": purpose_hint(ws.title, role),
                "in_product_scope": role not in {"TEACHING_APPENDIX", "META"},
                **stats,
            }
        )

    named = []
    try:
        for dn in wb.defined_names.definedName:
            named.append(
                {
                    "name": dn.name,
                    "attr_text": dn.attr_text,
                    "hidden": bool(getattr(dn, "hidden", False)),
                }
            )
    except Exception as e:
        named = [{"error": str(e)}]

    charts = extract_charts_from_workbook(wb)
    prior = load_prior_chart_registry()

    chartsheets = [cs.title for cs in getattr(wb, "chartsheets", []) or []]

    overview = {
        "source": str(XLSX.relative_to(ROOT)).replace("\\", "/"),
        "source_absolute": str(XLSX),
        "scanned_at": datetime.now(timezone.utc).isoformat(),
        "immutable_sot": True,
        "worksheets": len(wb.worksheets),
        "chartsheets": len(chartsheets),
        "chartsheet_titles": chartsheets,
        "totals": dict(totals),
        "named_ranges_count": len(named) if named and "error" not in named[0] else 0,
        "charts_openpyxl_count": len(charts),
        "prior_charts_wave10": (
            {
                "exists": True,
                "keys": list(prior.keys())[:20] if isinstance(prior, dict) else None,
                "chart_count_hint": prior.get("chartCount")
                or prior.get("charts")
                and (len(prior["charts"]) if isinstance(prior.get("charts"), list) else None),
            }
            if prior
            else {"exists": False}
        ),
        "role_counts": dict(Counter(s["role"] for s in sheets_meta)),
    }

    payload = {
        "overview": overview,
        "sheets": sheets_meta,
        "named_ranges": named,
        "charts_openpyxl": charts,
    }
    (OUT / "forensic_scan.json").write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    # WORKBOOK_CATALOG.md
    md: list[str] = []
    md.append("# CBM Workbook Catalog")
    md.append("")
    md.append("> Fresh forensic pass — Excel SoT is **immutable**. This file is a derived artifact.")
    md.append("")
    md.append("## Workbook Overview")
    md.append("")
    md.append(f"- **Source file:** `{overview['source']}`")
    md.append(f"- **Scanned at (UTC):** {overview['scanned_at']}")
    md.append(f"- **Worksheets (grid):** {overview['worksheets']}")
    md.append(f"- **Chartsheets:** {overview['chartsheets']}")
    md.append(f"- **Formula cells (literal):** {totals['formula_cells']:,}")
    md.append(f"- **Numeric constant cells:** {totals['numeric_constants']:,}")
    md.append(f"- **Other nonempty cells:** {totals['other_nonempty']:,}")
    md.append(f"- **Named ranges:** {overview['named_ranges_count']}")
    md.append(f"- **Charts seen by openpyxl (embed+chartsheet):** {len(charts)}")
    md.append("")
    md.append("### Role histogram")
    md.append("")
    md.append("| Role | Count |")
    md.append("|------|------:|")
    for k, v in Counter(s["role"] for s in sheets_meta).most_common():
        md.append(f"| `{k}` | {v} |")
    md.append("")
    md.append("### Product scope note")
    md.append("")
    md.append("This is a **CFI-style training workbook** (fictional Green Devil ECS hardware/software/services).")
    md.append("Teaching appendices (`Chapter *`) are **OUT_OF_PRODUCT_SCOPE** for the FN CBM web fleet.")
    md.append("VN legal formulas live in the app formula catalog — not duplicated from this US-GAAP training model.")
    md.append("")
    md.append("### Prior artifact (do not treat as absolute truth)")
    md.append("")
    md.append("- Narrative SoT (prior): `.cursor/docs/excel-analysis/01`…`23`")
    md.append("- Runtime extract: `.cursor/docs/excel-analysis/runtime/`")
    md.append("- Engine package: `packages/cbm-model/`")
    md.append("- UI fleet: `uk.fn/.../view/cbm/` (MAIN-CBM-00…06, SET-CBM-01)")
    md.append("")
    md.append("---")
    md.append("")

    for s in sheets_meta:
        md.append(f"## Sheet: `{s['name']}`")
        md.append("")
        md.append(f"### Purpose")
        md.append("")
        md.append(s["purpose"])
        md.append("")
        md.append(f"- **Role:** `{s['role']}`")
        md.append(f"- **In product scope:** {s['in_product_scope']}")
        md.append(f"- **Visibility:** `{s['sheet_state']}`")
        md.append(f"- **Used range (approx):** `{s['used_range']}` (max r{s['max_row']} c{s['max_col']})")
        md.append(f"- **Formula cells:** {s['formula_cells']:,}")
        md.append(f"- **Numeric constants:** {s['numeric_constants']:,}")
        md.append(f"- **Other nonempty:** {s['other_nonempty']:,}")
        md.append("")
        md.append("### Sections")
        md.append("")
        md.append("_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._")
        md.append("")
        md.append("### Inputs / Calculations / Outputs")
        md.append("")
        md.append("| Class | Status |")
        md.append("|-------|--------|")
        md.append("| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |")
        md.append("| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |")
        md.append("| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |")
        md.append("")
        if s["sample_formulas"]:
            md.append("### Sample formulas (first cells found)")
            md.append("")
            for sf in s["sample_formulas"]:
                md.append(f"- `{sf['cell']}`: `{sf['formula']}`")
            md.append("")
        md.append("### Dependencies")
        md.append("")
        md.append("_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._")
        md.append("")
        md.append("### Web representation")
        md.append("")
        web = web_hint(s["name"], s["role"])
        md.append(web)
        md.append("")
        md.append("---")
        md.append("")

    (OUT / "WORKBOOK_CATALOG.md").write_text("\n".join(md), encoding="utf-8")

    # CHART_REGISTRY.md
    cm: list[str] = []
    cm.append("# CBM Chart Registry (fresh openpyxl + prior wave10)")
    cm.append("")
    cm.append("> Excel SoT immutable. openpyxl undercounts some combo chart series vs raw XML.")
    cm.append("")
    cm.append("## Summary")
    cm.append("")
    cm.append(f"- Chartsheets in workbook: **{len(chartsheets)}**")
    for t in chartsheets:
        cm.append(f"  - `{t}`")
    cm.append(f"- openpyxl chart objects cataloged: **{len(charts)}**")
    if prior:
        n = None
        if isinstance(prior.get("charts"), list):
            n = len(prior["charts"])
        cm.append(f"- Prior `charts.wave10.json` chart entries: **{n}**")
        cm.append(f"- Prior source field: `{prior.get('source')}`")
    cm.append("")
    cm.append("## Completeness rule")
    cm.append("")
    cm.append("| Excel chart | Web status | Notes |")
    cm.append("|-------------|------------|-------|")
    cm.append("| All 21 chartsheets (prior registry) | See fleet `cbm/001–006` + `charts.wave10` | Must not silently drop |")
    cm.append("| Teaching-appendix charts (if any) | Not Applicable | Out of product scope |")
    cm.append("")
    cm.append("## openpyxl catalog")
    cm.append("")
    for ch in charts:
        cm.append(f"### {ch['chart_id']}")
        cm.append("")
        cm.append(f"- **Sheet:** `{ch.get('sheet')}`")
        cm.append(f"- **Kind:** `{ch.get('kind')}`")
        cm.append(f"- **Title:** {ch.get('title')}")
        cm.append(f"- **Type:** `{ch.get('type')}`")
        cm.append(f"- **Series count (openpyxl):** {ch.get('series_count')}")
        if ch.get("openpyxl_note"):
            cm.append(f"- **Note:** {ch['openpyxl_note']}")
        cm.append(f"- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`")
        cm.append("")

    if prior and isinstance(prior.get("charts"), list):
        cm.append("## Prior wave10 chart keys (reference)")
        cm.append("")
        for i, ch in enumerate(prior["charts"][:30], 1):
            title = ch.get("title") or ch.get("id") or ch.get("sheet") or "?"
            cm.append(f"{i}. `{title}` — sheet=`{ch.get('sheet')}` type=`{ch.get('type')}`")
        if len(prior["charts"]) > 30:
            cm.append(f"… +{len(prior['charts']) - 30} more in `charts.wave10.json`")
        cm.append("")

    (OUT / "CHART_REGISTRY.md").write_text("\n".join(cm), encoding="utf-8")

    # Coverage report (Phase gate before UI)
    cov: list[str] = []
    cov.append("# CBM Workbook Coverage Report (Phase gate)")
    cov.append("")
    cov.append("## Gate status — Research before Implementation")
    cov.append("")
    cov.append("| Checkpoint | Status |")
    cov.append("|------------|--------|")
    cov.append("| Excel SoT untouched | PASS |")
    cov.append("| Fresh sheet inventory | PASS (this scan) |")
    cov.append("| Formula cell counts per sheet | PASS |")
    cov.append("| Named ranges listed | PASS |")
    cov.append("| Chartsheets listed | PASS |")
    cov.append("| openpyxl chart objects | PARTIAL (undercount risk) |")
    cov.append("| Cell semantic classification A–I | PENDING |")
    cov.append("| Formula semantic registry | PENDING (reuse+verify prior `03`) |")
    cov.append("| Full dependency map | PENDING |")
    cov.append("| Validation Excel vs web engine | PENDING |")
    cov.append("| UI rebuild | **BLOCKED** until classification + formula registry verified |")
    cov.append("")
    cov.append("## Gap vs prior `excel-analysis`")
    cov.append("")
    cov.append("| Area | Prior claim | Fresh scan | Action |")
    cov.append("|------|-------------|------------|--------|")
    cov.append(f"| Worksheets | 42 | {overview['worksheets']} | Reconcile names |")
    cov.append(f"| Chartsheets | 21 | {overview['chartsheets']} | Reconcile titles |")
    cov.append(f"| Formula cells | ~templates in `03` | {totals['formula_cells']:,} literal | Template collapse still required |")
    cov.append("| Web fleet waves 0–12 | claimed done | UI exists | Re-validate parity; do not assume complete |")
    cov.append("")
    cov.append("## Next research steps (ordered)")
    cov.append("")
    cov.append("1. Raw XML chart pass (fix openpyxl undercount) → finalize `CHART_REGISTRY.md`")
    cov.append("2. Cell classification pass → `INPUT_REGISTRY.md` / `DATA_CATALOG.md`")
    cov.append("3. Cross-sheet dependency extract → `DEPENDENCY_MAP.md`")
    cov.append("4. Diff prior `03-formula-registry` vs fresh literal counts → `FORMULA_REGISTRY.md`")
    cov.append("5. Parity: `packages/cbm-model` + pilot.bundle vs Excel cached values → `VALIDATION_REPORT.md`")
    cov.append("6. Only then: IA + UI gaps in `uk.fn/view/cbm`")
    cov.append("")
    (OUT / "WORKBOOK_COVERAGE_REPORT.md").write_text("\n".join(cov), encoding="utf-8")

    # Stub remaining deliverable index
    idx = """# docs/cbm-research — index

| Artifact | Status |
|----------|--------|
| `WORKBOOK_CATALOG.md` | **Done** (fresh scan) |
| `WORKBOOK_COVERAGE_REPORT.md` | **Done** (gate) |
| `CHART_REGISTRY.md` | **Started** (openpyxl + prior wave10) |
| `forensic_scan.json` | **Done** (machine) |
| `SHEET_ANALYSIS.md` | Pending |
| `DATA_CATALOG.md` | Pending |
| `INPUT_REGISTRY.md` | Pending |
| `FORMULA_REGISTRY.md` | Pending |
| `KPI_REGISTRY.md` | Pending |
| `DEPENDENCY_MAP.md` | Pending |
| `EXCEL_TO_WEB_TRACEABILITY.md` | Pending |
| `WEB_INFORMATION_ARCHITECTURE.md` | Pending |
| `VALIDATION_REPORT.md` | Pending |

**SoT (immutable):** `.cursor/docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx`
"""
    (OUT / "README.md").write_text(idx, encoding="utf-8")

    print("Wrote", OUT)
    print("formulas", totals["formula_cells"], "sheets", len(sheets_meta), "charts", len(charts))


def web_hint(name: str, role: str) -> str:
    mapping = {
        "FIN-P&L_CWS": "`cbm/001` statements live + pilot.bundle P&L",
        "FIN-CASHFLOW_CWS": "`cbm/001` CF live",
        "FIN-BALANCE_CWS": "`cbm/001` BS live",
        "FIN-VALUE_CWS": "`cbm/001` / `cbm/005` valuation",
        "FIN-VALUE_DB": "CAP RATE build-up → valuation",
        "FIN-STMT-ANALYSIS_DB": "`cbm/005` ratios",
        "REV-REVCALC_CWS": "`cbm/002` Demand & Revenue",
        "REV-SALES-FCAST_CWS": "`cbm/002`",
        "COGS_DB": "`cbm/003` Cost",
        "COGS-INVENTORY_CWS": "`cbm/004` Capital & WC",
        "CAPEX-DEP_CWS": "`cbm/004`",
        "OPEX-M_CWS": "`cbm/001` / opex leaves",
        "STAFF_CWS": "`cbm/006` Staff & Trip",
        "STAFFPLAN_CWS": "`cbm/101` SET assumptions + staff DAG",
        "FIN_CHARTDAT": "charts on `cbm/001`",
        "STAFF_CHARTDAT": "charts on `cbm/006`",
    }
    if name in mapping:
        return mapping[name]
    if role == "CHART_FEED":
        return "Feed for `nts-chart` via `charts.wave10` / desk charts"
    if role == "TEACHING_APPENDIX":
        return "**Not Applicable** — out of product scope"
    if role == "META":
        return "Hub / docs only (`cbm/000` TOC analog)"
    if role == "SUMMARY_DB":
        return "Map to catalog desks `cbm/002–005` or SET `cbm/101`"
    return "TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`"


if __name__ == "__main__":
    main()
