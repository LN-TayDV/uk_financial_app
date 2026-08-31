"""
CBM research phases R2–R11 (no UI).
Excel SoT is read-only. Outputs only under docs/cbm-research/.
Reuses formula-shape normalization from extract_cbm_wave0 taxonomy.
"""
from __future__ import annotations

import json
import re
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[2]
XLSX = ROOT / ".cursor/docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"
OUT = ROOT / "docs/cbm-research"
ASSUMPTIONS = ROOT / ".cursor/docs/excel-analysis/runtime/assumptions.bundle.json"
CHARTS_W10 = ROOT / ".cursor/docs/excel-analysis/runtime/charts.wave10.json"
MODEL_W1 = ROOT / ".cursor/docs/excel-analysis/runtime/model.wave1.json"
PRIOR_CHART_MD = ROOT / ".cursor/docs/excel-analysis/09-chart-registry.md"

SKIP = {"Table of Contents", "NAMING", "Chapter 11 Example", "Chapter 10-12 Top Model"}

CELL_REF_RE = re.compile(
    r"(?:(?P<sheet>'[^']+'|[A-Za-z0-9_& %.-]+)!)?"
    r"\$?(?P<col>[A-Z]{1,3})\$?(?P<row>\d+)",
    re.IGNORECASE,
)


def col_index(letter: str) -> int:
    n = 0
    for ch in letter.upper():
        n = n * 26 + (ord(ch) - 64)
    return n


def normalize_formula_shape(formula: str, origin_col: int, origin_row: int) -> str:
    def repl(m: re.Match) -> str:
        sheet = m.group("sheet") or ""
        if sheet.startswith("'") and sheet.endswith("'"):
            sheet = sheet[1:-1]
        c = col_index(m.group("col"))
        r = int(m.group("row"))
        dc = c - origin_col
        dr = r - origin_row
        prefix = f"'{sheet}'!" if sheet else ""
        return f"{prefix}R[{dr}]C[{dc}]"

    body = formula[1:] if formula.startswith("=") else formula
    return CELL_REF_RE.sub(repl, body)


def extract_sheet_deps(formula: str, default_sheet: str) -> set[str]:
    sheets: set[str] = set()
    body = formula[1:] if formula.startswith("=") else formula
    for m in CELL_REF_RE.finditer(body):
        sheet = m.group("sheet")
        if sheet:
            if sheet.startswith("'") and sheet.endswith("'"):
                sheet = sheet[1:-1]
            sheets.add(sheet)
        else:
            sheets.add(default_sheet)
    return sheets


def classify_assumption(a: dict) -> str:
    """Map assumptions.bundle status → A–I taxonomy."""
    mode = (a.get("mode") or a.get("status") or "").lower()
    group = (a.get("group") or "").lower()
    if group == "excluded" or mode == "excluded":
        return "I"  # REFERENCE_ONLY / teaching
    if mode == "live":
        return "C"  # USER_INPUT
    if mode == "frozen":
        return "B"  # DEFAULT_ASSUMPTION (editable later, currently frozen in SET)
    return "B"


def assumption_mode(a: dict) -> str:
    return (a.get("mode") or a.get("status") or "").lower()


CLASS_LABEL = {
    "A": "FIXED_SYSTEM_VALUE",
    "B": "DEFAULT_ASSUMPTION",
    "C": "USER_INPUT",
    "D": "IMPORTED_DATA",
    "E": "CALCULATED_VALUE",
    "F": "INTERMEDIATE_CALCULATION",
    "G": "KPI_OUTPUT",
    "H": "CHART_SOURCE",
    "I": "REFERENCE_ONLY",
}


def web_target_for_group(group: str) -> str:
    g = (group or "other").lower()
    return {
        "forecast": "cbm/002 + cbm/101",
        "pricing": "cbm/002 + cbm/101",
        "opex": "cbm/003 + cbm/101",
        "wc": "cbm/004 + cbm/101",
        "capex": "cbm/004 + cbm/101",
        "staff": "cbm/006 + cbm/101",
        "dev": "cbm/003 + cbm/101",
        "cosm": "cbm/002/003 + cbm/101",
        "trip": "cbm/006 + cbm/101",
        "valuation": "cbm/005 + cbm/101",
        "cf": "cbm/001",
        "bs": "cbm/001",
        "excluded": "N/A teaching",
    }.get(g, "cbm/101 / TBD")


def write_input_registry(assumptions: dict) -> None:
    rows = assumptions.get("assumptions") or []
    lines = [
        "# INPUT_REGISTRY — CBM (research R2)",
        "",
        "> Excel SoT immutable. Built from `assumptions.bundle.json` (wave9) + fresh workbook verification context.",
        "> Pure INPUT rows in prior `02-input-registry.md`: **167**. Bundle assumptions: "
        f"**{assumptions.get('counts', {}).get('total', len(rows))}** "
        f"(live={assumptions.get('counts', {}).get('live')}, "
        f"frozen={assumptions.get('counts', {}).get('frozen')}, "
        f"excluded={assumptions.get('counts', {}).get('excluded')}).",
        "",
        "## Classification key (A–I)",
        "",
        "| Code | Meaning | Editable on web? |",
        "|------|---------|------------------|",
        "| A | FIXED_SYSTEM_VALUE | No (or admin-only) |",
        "| B | DEFAULT_ASSUMPTION | Override + reset to Excel default |",
        "| C | USER_INPUT | Yes |",
        "| D | IMPORTED_DATA | Via import/API |",
        "| E | CALCULATED_VALUE | **Never** as input |",
        "| F | INTERMEDIATE_CALCULATION | Engine-only (optional reveal) |",
        "| G | KPI_OUTPUT | Read-only |",
        "| H | CHART_SOURCE | Read-only series |",
        "| I | REFERENCE_ONLY | N/A / teaching |",
        "",
        "## Semantic rule",
        "",
        "If Excel cell starts with `=` → **E/F/G/H**, never C.",
        "This registry lists **non-formula numeric drivers** (assumption layer).",
        "Calculated / chart layers are covered in FORMULA_REGISTRY + CHART matrix.",
        "",
        "## Registry",
        "",
        "| ID | Name | Sheet | Range | Value | Default | Class | Type | Unit | Time | Editable | Validation | Deps | Web Target |",
        "|----|------|-------|-------|------:|--------:|-------|------|------|------|----------|------------|------|------------|",
    ]
    class_counts = Counter()
    for a in rows:
        cid = a.get("id") or "?"
        name = (a.get("label") or a.get("name") or a.get("inputName") or cid).replace("|", "/")
        sheet = a.get("sheet") or ""
        cell = a.get("cell") or a.get("range") or a.get("a1") or ""
        val = a.get("value", a.get("sampleValue", ""))
        default = a.get("default", val)
        cl = classify_assumption(a)
        class_counts[cl] += 1
        dtype = a.get("dataType") or ("number" if isinstance(val, (int, float)) else "unknown")
        unit = a.get("unit") or "—"
        time_d = (
            a.get("timeDimension")
            or (f"row-template ×{a.get('cellCount')}" if a.get("cellCount") else "row-template / multi-period")
        )
        editable = "yes" if cl in {"B", "C"} else ("no" if cl != "I" else "n/a")
        if assumption_mode(a) == "frozen":
            editable = "SET frozen→future override"
        validation = a.get("validation") or "numeric; domain bounds TBD"
        deps = "root input (no formula)" if cl in {"B", "C", "A"} else "—"
        web = web_target_for_group(a.get("group") or "")
        lines.append(
            f"| {cid} | {name} | `{sheet}` | `{cell}` | {val} | {default} | "
            f"**{cl}** {CLASS_LABEL[cl]} | {dtype} | {unit} | {time_d} | {editable} | "
            f"{validation} | {deps} | {web} |"
        )

    lines += [
        "",
        "## Class histogram (this registry)",
        "",
        "| Class | Count |",
        "|-------|------:|",
    ]
    for k, v in sorted(class_counts.items()):
        lines.append(f"| {k} {CLASS_LABEL[k]} | {v} |")
    lines += [
        "",
        "## Gaps / next",
        "",
        "- Map each live input → `cbm-model` `setInput` key (engine coverage).",
        "- Mark structural constants (useful life months, calendar) as **A** when confirmed non-editable.",
        "- IMPORTED_DATA (**D**) not present in this training workbook (all hardcoded) — N/A unless product wires DATA module.",
        "",
    ]
    (OUT / "INPUT_REGISTRY.md").write_text("\n".join(lines), encoding="utf-8")


def scan_workbook():
    print("Loading workbook…")
    wb = load_workbook(XLSX, data_only=False, read_only=False)

    # family: (sheet, shape) -> {count, rep_cell, rep_formula, outbound_sheets}
    families: dict[tuple[str, str], dict] = {}
    edge_weight: Counter = Counter()  # (src, dst)
    staff = {
        "formula_cells": 0,
        "families": Counter(),
        "rep": {},
        "outbound": Counter(),
        "inbound_from": Counter(),
    }

    for ws in wb.worksheets:
        title = ws.title
        if title in SKIP:
            continue
        print(f"  formulas {title!r}…")
        for row in ws.iter_rows():
            for cell in row:
                v = cell.value
                if not (isinstance(v, str) and v.startswith("=")):
                    continue
                col = cell.column or 1
                r = cell.row or 1
                shape = normalize_formula_shape(v, col, r)
                key = (title, shape)
                if key not in families:
                    families[key] = {
                        "count": 0,
                        "rep_cell": cell.coordinate,
                        "rep_formula": v[:240],
                        "sheets": set(),
                    }
                families[key]["count"] += 1
                deps = extract_sheet_deps(v, title)
                families[key]["sheets"] |= deps
                for d in deps:
                    if d != title:
                        edge_weight[(title, d)] += 1

                if title == "STAFF_CWS":
                    staff["formula_cells"] += 1
                    staff["families"][shape] += 1
                    if shape not in staff["rep"]:
                        staff["rep"][shape] = (cell.coordinate, v[:200])
                    for d in deps:
                        if d != title:
                            staff["outbound"][d] += 1

    # inbound to STAFF
    for (src, dst), w in edge_weight.items():
        if dst == "STAFF_CWS":
            staff["inbound_from"][src] += w

    return wb, families, edge_weight, staff


def write_formula_registry(families: dict) -> list[dict]:
    # Sort by count desc
    items = []
    for (sheet, shape), meta in families.items():
        items.append(
            {
                "sheet": sheet,
                "shape": shape,
                "count": meta["count"],
                "rep_cell": meta["rep_cell"],
                "rep_formula": meta["rep_formula"],
                "dep_sheets": sorted(meta["sheets"]),
            }
        )
    items.sort(key=lambda x: -x["count"])

    # Domain guess from sheet name
    def domain(sheet: str) -> str:
        s = sheet.upper()
        if "STAFF" in s:
            return "Staff/Payroll"
        if s.startswith("FIN-P") or "P&L" in s:
            return "P&L"
        if "CASHFLOW" in s or s.startswith("FIN-C"):
            return "CashFlow"
        if "BALANCE" in s:
            return "BalanceSheet"
        if "VALUE" in s:
            return "Valuation"
        if s.startswith("REV") or "REVENUE" in s:
            return "Revenue"
        if "COGS" in s or "INVENTORY" in s:
            return "COGS/WC"
        if "CAPEX" in s or "DEP" in s:
            return "CAPEX"
        if "OPEX" in s:
            return "OPEX"
        if "DEV" in s:
            return "TechOps"
        if "COSM" in s or "TRIP" in s:
            return "SalesMkt/Trip"
        if "CHARTDAT" in s:
            return "ChartFeed"
        return "Other"

    # Coverage heuristic vs model.wave1 templates
    model_sheets = set()
    model_n = 0
    if MODEL_W1.exists():
        m = json.loads(MODEL_W1.read_text(encoding="utf-8"))
        model_n = len(m.get("formulaTemplates") or [])
        for t in m.get("formulaTemplates") or []:
            model_sheets.add(t.get("sheet") or "")

    lines = [
        "# FORMULA_REGISTRY — Formula Families (research R3)",
        "",
        "> **75,322 formula cells ≠ unique business formulas.**",
        f"> Clustered by relative R[dr]C[dc] shape within each sheet.",
        f"> **Unique families (product sheets):** {len(items):,}",
        f"> Prior `model.wave1.json` templates: **{model_n}** (FIN 3-stmt + chart feeds scope only).",
        "",
        "## Top families by literal cell count",
        "",
        "| Family ID | Domain | Sheet | Cells | Rep cell | Pattern (truncated) | Dep sheets | Engine | Status |",
        "|-----------|--------|-------|------:|----------|-------------------|------------|--------|--------|",
    ]

    top = items[:80]
    for i, it in enumerate(top, 1):
        fid = f"FF-{i:04d}"
        dom = domain(it["sheet"])
        shape_short = it["shape"][:80].replace("|", "/")
        deps = ", ".join(f"`{s}`" for s in it["dep_sheets"][:6])
        if it["sheet"] in model_sheets:
            eng, st = "wave1 sheet in model", "PARTIALLY_PORTED"
        else:
            eng, st = "not in wave1 extract", "NOT_PORTED"
        if "CHARTDAT" in it["sheet"].upper():
            st = "PARTIALLY_PORTED" if CHARTS_W10.exists() else st
        lines.append(
            f"| {fid} | {dom} | `{it['sheet']}` | {it['count']} | `{it['rep_cell']}` | "
            f"`{shape_short}` | {deps or '—'} | {eng} | **{st}** |"
        )

    # Domain rollup
    by_dom = Counter()
    cells_by_dom = Counter()
    for it in items:
        d = domain(it["sheet"])
        by_dom[d] += 1
        cells_by_dom[d] += it["count"]

    lines += [
        "",
        "## Domain rollup",
        "",
        "| Domain | Families | Literal formula cells |",
        "|--------|---------:|----------------------:|",
    ]
    for d, n in by_dom.most_common():
        lines.append(f"| {d} | {n} | {cells_by_dom[d]:,} |")

    lines += [
        "",
        "## Notes",
        "",
        "- Full family dump: `formula_families.json` (machine).",
        "- Semantic naming (Revenue[t]=…) requires section-label pass — pending enrichment.",
        "- STAFF_CWS alone dominates family count — see `STAFF_CWS_ANALYSIS.md`.",
        "",
    ]
    (OUT / "FORMULA_REGISTRY.md").write_text("\n".join(lines), encoding="utf-8")

    # machine json (top-level list, serialize)
    serial = [
        {
            **{k: v for k, v in it.items() if k != "shape"},
            "shape": it["shape"][:500],
            "domain": domain(it["sheet"]),
        }
        for it in items
    ]
    (OUT / "formula_families.json").write_text(
        json.dumps(
            {
                "generatedAt": datetime.now(timezone.utc).isoformat(),
                "familyCount": len(serial),
                "families": serial[:5000],  # cap file size
                "truncated": len(serial) > 5000,
            },
            indent=2,
            ensure_ascii=False,
        )
        + "\n",
        encoding="utf-8",
    )
    return items


def write_dependency_and_architecture(edge_weight: Counter, families: list) -> None:
    # Aggregate edges
    lines = [
        "# DEPENDENCY_MAP — CBM (research R4)",
        "",
        "> Cross-sheet edges counted from formula cell references (product sheets only).",
        "",
        "## Heaviest cross-sheet edges",
        "",
        "| From (formula sheet) | To (referenced) | Ref hits |",
        "|----------------------|-----------------|---------:|",
    ]
    for (src, dst), w in edge_weight.most_common(40):
        lines.append(f"| `{src}` | `{dst}` | {w:,} |")

    # Roots / terminals heuristic
    outs = Counter()
    ins = Counter()
    for (src, dst), w in edge_weight.items():
        outs[src] += w
        ins[dst] += w
    all_sheets = set(outs) | set(ins)
    roots = sorted(s for s in all_sheets if ins[s] == 0)
    # terminals: referenced little outbound
    terminals = sorted(s for s in all_sheets if outs[s] < 50 and ins[s] > 0)

    lines += [
        "",
        "## Root-ish sheets (few/no inbound cross-sheet refs)",
        "",
        ", ".join(f"`{s}`" for s in roots[:30]) or "_(none — densely cyclic)_",
        "",
        "## High-fan-in sheets (many inbound)",
        "",
        "| Sheet | Inbound ref hits |",
        "|-------|-----------------:|",
    ]
    for s, w in ins.most_common(15):
        lines.append(f"| `{s}` | {w:,} |")

    lines += [
        "",
        "## Conceptual flow (reconstructed)",
        "",
        "```text",
        "ASSUMPTIONS / PLANS (STAFFPLAN, REV-SALES-FCAST, price lists, opex rates)",
        "        ↓",
        "OPERATING ENGINES (STAFF_CWS, DEV_*, COSM_*, REV-REVCALC, COGS-*, CAPEX-DEP, OPEX-M)",
        "        ↓",
        "DEPARTMENT / COGS ROLLUPS (*_DB)",
        "        ↓",
        "FINANCIAL STATEMENTS (FIN-P&L_CWS → FIN-CASHFLOW_CWS → FIN-BALANCE_CWS)",
        "        ↓",
        "VALUATION / RATIOS (FIN-VALUE_*, FIN-STMT-ANALYSIS_DB)",
        "        ↓",
        "CHART FEEDS (*_CHARTDAT) → CHARTSHEETS",
        "```",
        "",
        "Machine edges: `dependency_edges.json`",
        "",
    ]
    (OUT / "DEPENDENCY_MAP.md").write_text("\n".join(lines), encoding="utf-8")

    edges_json = [
        {"from": a, "to": b, "weight": w} for (a, b), w in edge_weight.most_common()
    ]
    (OUT / "dependency_edges.json").write_text(
        json.dumps({"edges": edges_json}, indent=2) + "\n", encoding="utf-8"
    )

    arch = [
        "# CALCULATION_ARCHITECTURE — CBM (research R5)",
        "",
        "## Layers (derived from dependency + sheet roles)",
        "",
        "| Layer | Name | Excel loci | Web |",
        "|------:|------|------------|-----|",
        "| 0 | System / meta | NAMING, TOC | Hub only |",
        "| 1 | Assumptions / plans | STAFFPLAN, REV-SALES-FCAST, price/margin, opex rates, valuation premia | `cbm/101` SET |",
        "| 2 | Operating drivers | Hiring dates, FTE, unit forecast, trip plan | SET + desks |",
        "| 3 | Operational engines | **STAFF_CWS**, DEV/COSM CWS, REV-REVCALC, COGS-INV, CAPEX-DEP, OPEX-M | Engine; UI aggregated |",
        "| 4 | Departmental rollups | DEV_DB, COSM_DB, COGS_DB, STAFF_DB | Catalog desks |",
        "| 5 | Financial statements | FIN-P&L → CF → BS | `cbm/001` |",
        "| 6 | KPI / valuation / ratios | FIN-VALUE_*, FIN-STMT-ANALYSIS | `cbm/005` |",
        "| 7 | Presentation | *_CHARTDAT → 21 chartsheets | desks + charts.wave10 (gap) |",
        "",
        "## Design law",
        "",
        "```text",
        "FULL ENGINE (must preserve Layer 3–5 math)",
        "     +",
        "AGGREGATED UI (do not mirror every STAFF_CWS row as a screen)",
        "```",
        "",
        f"Formula families clustered: **{len(families):,}**. Literal cells scanned on product sheets only.",
        "",
    ]
    (OUT / "CALCULATION_ARCHITECTURE.md").write_text("\n".join(arch), encoding="utf-8")


def write_staff_analysis(staff: dict) -> None:
    fam_n = len(staff["families"])
    lines = [
        "# STAFF_CWS — Deep Analysis (research R6)",
        "",
        f"- **Literal formula cells:** {staff['formula_cells']:,}",
        f"- **Distinct formula families (shapes):** {fam_n:,}",
        f"- **Avg cells/family:** {staff['formula_cells'] / max(fam_n, 1):.1f}",
        "",
        "## What this sheet is",
        "",
        "Company-wide **payroll calculation engine**: roles × departments × months,",
        "driven by hiring plan / salary factors on `STAFFPLAN_CWS` and rates/loads,",
        "rolling into `STAFF_DB` / `STAFF_CHARTDAT` and ultimately P&L expense lines.",
        "",
        "## Repetition axes (inferred from structure + prior inventory)",
        "",
        "| Axis | Evidence |",
        "|------|----------|",
        "| Role / job row blocks | Large row count (572) with repeated templates |",
        "| Month / year columns | Time drag-fill → high cells/family |",
        "| Department sections | Exec / BizOps / S&M / TechOps in STAFF_DB charts |",
        "| Comp components | Salary, tax, benefit load patterns (prior registry) |",
        "",
        "## Top outbound dependencies (STAFF_CWS formulas reference…)",
        "",
        "| Sheet | Hits |",
        "|-------|-----:|",
    ]
    for s, w in staff["outbound"].most_common(15):
        lines.append(f"| `{s}` | {w:,} |")
    lines += [
        "",
        "## Inbound (other sheets reference STAFF_CWS)",
        "",
        "| Sheet | Hits |",
        "|-------|-----:|",
    ]
    for s, w in staff["inbound_from"].most_common(15):
        lines.append(f"| `{s}` | {w:,} |")

    lines += [
        "",
        "## Top formula families inside STAFF_CWS",
        "",
        "| Cells | Rep cell | Shape (trunc) |",
        "|------:|----------|---------------|",
    ]
    for shape, n in staff["families"].most_common(25):
        cell, formula = staff["rep"].get(shape, ("?", "?"))
        lines.append(f"| {n} | `{cell}` | `{shape[:70]}` |")

    lines += [
        "",
        "## Web representation decision",
        "",
        "| Question | Answer |",
        "|----------|--------|",
        "| Port every row to a Web grid? | **No** — AGGREGATED UI |",
        "| Preserve in engine? | **Yes** — outputs feed P&L / charts |",
        "| Current engine | Wave12 Exec FTE DAG partial; other depts **MISSING** (W13+) |",
        "| UI today | `cbm/006` + `cbm/101` staff assumptions — not full STAFF_CWS |",
        "",
        "## Status",
        "",
        "**PARTIALLY_COVERED** — understand repetition; do not skip; do not dump 16k rows to UI.",
        "",
    ]
    (OUT / "STAFF_CWS_ANALYSIS.md").write_text("\n".join(lines), encoding="utf-8")


def write_chart_matrix() -> None:
    # From forensic_scan chartsheet titles + 09 registry decisions
    forensic = json.loads((OUT / "forensic_scan.json").read_text(encoding="utf-8"))
    titles = forensic["overview"]["chartsheet_titles"]
    w10 = json.loads(CHARTS_W10.read_text(encoding="utf-8")) if CHARTS_W10.exists() else {}
    w10_charts = w10.get("charts") or []
    w10_sheets = {c.get("sheet") for c in w10_charts}

    # Map chartsheet → decision
    # Heuristic mapping from 09 + wave10
    decisions = {
        "FIN_CHART-Cash Curve Monthly": ("PORT_REQUIRED", "FIN_CHARTDAT", "cbm/001", "Cash vs P&L timing"),
        "FIN_CHART-NO-INVEST": ("PORT_REQUIRED", "FIN_CHARTDAT", "cbm/001", "Runway without financing"),
        "FIN_CHART-YES-INVEST": ("PORT_REQUIRED", "FIN_CHARTDAT", "cbm/001", "Runway with financing"),
        "REV_CHART-REV-HC": ("MERGED", "FIN_CHARTDAT", "cbm/002", "Related rev/HC series in wave10"),
        "DEV_CHART-Operating Expense": ("RECOVERED", "DEV_CHARTDAT", "cbm/003", "wave10 dev_opex"),
        "DEV_CHART-TECHOPS-COST": ("PORT_REQUIRED", "FIN_CHARTDAT", "cbm/003", "TechOps cost stack"),
        "DEV_CHART-HC-DEPTCOST": ("PORT_REQUIRED", "FIN_CHARTDAT", "cbm/003", "Cost per head"),
        "COSM_CHART-HC-UNITSSOLD": ("RECOVERED", "COSM_CHARTDAT", "cbm/002", "wave10 cosm_units_hc"),
        "COSM_CHART-SAL-WAGES": ("PORT_REQUIRED", "COSM_CHARTDAT", "cbm/006", "S&M wages"),
        "COSM_CHART-REVPERHEAD": ("PORT_REQUIRED", "COSM_CHARTDAT", "cbm/002", "Rev per sales head"),
        "COGS_CHART-INVENTORY": ("PORT_REQUIRED", "REV-COGS_CHARTDAT", "cbm/004", "Inventory/AP WC"),
        "COGS_CHART_MARGIN": ("PORT_REQUIRED", "REV-COGS_CHARTDAT", "cbm/003", "Bundle margin"),
        "REV_CHART-MONTH-SPREAD": ("PORT_REQUIRED", "REV-COGS_CHARTDAT", "cbm/002", "Intra-year seasonality"),
        "REV_CHART-SEASONAL": ("PORT_REQUIRED", "REV-COGS_CHARTDAT", "cbm/002", "Seasonality driver"),
        "REV_CHART-REVCHART": ("RECOVERED", "REV-COGS_CHARTDAT", "cbm/002", "wave10 rev_streams"),
        "OPEX _CHART": ("RECOVERED", "OPEX-CAPEX_CHARTDAT ", "cbm/003", "wave10 opex_summary"),
        "CAPEX_CHART": ("PORT_REQUIRED", "OPEX-CAPEX_CHARTDAT ", "cbm/004", "Capex vs depreciation"),
        "Chapter 9 Chart": ("DUPLICATE", "OPEX-CAPEX_CHARTDAT ", "—", "Course duplicate of CAPEX_CHART"),
        "Chart Example Chapter 9": ("DUPLICATE", "STAFF_CHARTDAT", "—", "Course duplicate of STAFF total"),
        "STAFF CHART_Total FTE & Cost": ("PORT_REQUIRED", "STAFF_CHARTDAT", "cbm/006", "Total FTE & cost"),
        "STAFF_CHART TOT HC": ("PORT_REQUIRED", "STAFF_CHARTDAT", "cbm/006", "HC by department"),
    }

    lines = [
        "# CHART_MATRIX — Closure (research R7–R8)",
        "",
        f"Excel chartsheets: **{len(titles)}**. wave10 payloads: **{len(w10_charts)}**.",
        "",
        "| Chart ID | Excel Chartsheet | Purpose | Data source (*_CHARTDAT) | Web desk | Decision |",
        "|----------|------------------|---------|--------------------------|----------|----------|",
    ]
    counts = Counter()
    for i, t in enumerate(titles, 1):
        cid = f"CH-{i:03d}"
        dec, src, desk, purpose = decisions.get(
            t, ("PORT_REQUIRED", "TBD", "TBD", "See 09-chart-registry")
        )
        counts[dec] += 1
        lines.append(
            f"| {cid} | `{t}` | {purpose} | `{src}` | `{desk}` | **{dec}** |"
        )

    lines += [
        "",
        "## Decision histogram",
        "",
        "| Decision | Count |",
        "|----------|------:|",
    ]
    for k, v in counts.most_common():
        lines.append(f"| {k} | {v} |")

    lines += [
        "",
        "## Lineage pattern (all product charts)",
        "",
        "```text",
        "ROOT INPUT / ASSUMPTION (SET + plans)",
        "    ↓",
        "OPERATING / FIN CALC (_CWS / _DB)",
        "    ↓",
        "CHART FEED (*_CHARTDAT)     ← never chart directly from raw _CWS in Excel",
        "    ↓",
        "CHARTSHEET (Excel)",
        "    ↓",
        "WEB nts-chart (series from engine or charts.waveN)",
        "```",
        "",
        "## Allowed N/A",
        "",
        "Only **DUPLICATE** course tabs above — business reason: identical series to primary chart.",
        "No silent omissions.",
        "",
        f"wave10 sheets touched: {sorted(s for s in w10_sheets if s)}",
        "",
    ]
    (OUT / "CHART_MATRIX.md").write_text("\n".join(lines), encoding="utf-8")
    # also update CHART_REGISTRY pointer
    (OUT / "CHART_REGISTRY.md").write_text(
        (OUT / "CHART_REGISTRY.md").read_text(encoding="utf-8")
        + "\n\n## Matrix closure\n\nSee **`CHART_MATRIX.md`** (R7 decisions).\n",
        encoding="utf-8",
    )


def write_coverage_validation_backlog(family_items: list) -> None:
    model_n = 0
    model_sheets = set()
    if MODEL_W1.exists():
        m = json.loads(MODEL_W1.read_text(encoding="utf-8"))
        model_n = len(m.get("formulaTemplates") or [])
        model_sheets = {t.get("sheet") for t in (m.get("formulaTemplates") or [])}

    ass = json.loads(ASSUMPTIONS.read_text(encoding="utf-8")) if ASSUMPTIONS.exists() else {}
    live = ass.get("counts", {}).get("live", 0)
    total_a = ass.get("counts", {}).get("total", 0)

    cov = [
        "# MODEL_COVERAGE_MATRIX — Excel vs cbm-model vs cbm/* (research R9)",
        "",
        "| Excel Domain | Formula families (approx) | Engine | UI desk | Validation | Status |",
        "|--------------|--------------------------:|--------|---------|------------|--------|",
        f"| FIN 3-statements | (subset of families on FIN-*) | wave1 templates **{model_n}** + pilot waves | `cbm/001` | sample parity scripts exist | **PARTIALLY_COVERED** |",
        "| Revenue / COGS / seasonality | high on REV-*/COGS-* | catalog + partial live | `cbm/002`–`004` | incomplete | **PARTIALLY_COVERED** |",
        "| Staff / payroll | dominant STAFF_CWS families | Exec FTE DAG only (W12) | `cbm/006`/`101` | not full | **PARTIALLY_COVERED** |",
        "| DEV / COSM / Trip | large COSM-TRIPPLAN / DEV_DB | leaves partial W11 | `cbm/003`/`006` | incomplete | **PARTIALLY_COVERED** |",
        "| CAPEX / Depreciation | CAPEX-DEP families | WC/CAPEX waves 5 | `cbm/004` | partial | **PARTIALLY_COVERED** |",
        "| Valuation / ratios | FIN-VALUE_* | CAP RATE/NPV wave6 | `cbm/005` | partial | **PARTIALLY_COVERED** |",
        "| Chart presentation | 21 chartsheets | wave10 = **11** series packs | desks | series gap | **PARTIALLY_COVERED** |",
        "| Teaching appendices | Chapter * | — | — | — | **NOT_APPLICABLE** |",
        "",
        f"Assumption registry: {total_a} ({live} live in pilot). "
        f"Formula families clustered this pass: {len(family_items):,}.",
        "",
        "## Status vocabulary",
        "",
        "`COVERED` | `PARTIALLY_COVERED` | `MISSING` | `NOT_APPLICABLE`",
        "",
        "**No domain is COVERED** until validation Level 3–5 passes.",
        "",
    ]
    (OUT / "MODEL_COVERAGE_MATRIX.md").write_text("\n".join(cov), encoding="utf-8")

    # Run parity smoke if available
    val_lines = [
        "# VALIDATION_REPORT — Excel vs cbm-model (research R10 start)",
        "",
        f"Generated: {datetime.now(timezone.utc).isoformat()}",
        "",
        "## Scope this pass",
        "",
        "Level 1 started via existing runtime smoke/parity scripts — not full Level 3–5.",
        "",
    ]
    import subprocess

    smokes = [
        ("check_parity_wave0.py", ROOT / ".cursor/docs/excel-analysis/runtime/scripts/check_parity_wave0.py"),
        ("smoke_pilot_engine.py", ROOT / ".cursor/docs/excel-analysis/runtime/scripts/smoke_pilot_engine.py"),
        ("smoke_charts_wave10.py", ROOT / ".cursor/docs/excel-analysis/runtime/scripts/smoke_charts_wave10.py"),
    ]
    val_lines += ["## Automated checks", "", "| Script | Exit | Notes |", "|--------|-----:|-------|"]
    for name, path in smokes:
        if not path.exists():
            val_lines.append(f"| `{name}` | — | missing |")
            continue
        r = subprocess.run(
            [str(ROOT / ".venv/Scripts/python.exe"), str(path)],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        note = (r.stdout or r.stderr or "").strip().splitlines()
        note_s = (note[-1] if note else "")[:120].replace("|", "/")
        val_lines.append(f"| `{name}` | {r.returncode} | {note_s} |")

    val_lines += [
        "",
        "## Required before UI unblock",
        "",
        "| Level | Target | Status |",
        "|------:|--------|--------|",
        "| 1 | Representative formulas | Partial (wave0/pilot smokes) |",
        "| 2 | Module (Rev/Staff/Cost) | **Pending** |",
        "| 3 | IS / BS / CF | **Pending** |",
        "| 4 | KPIs | **Pending** |",
        "| 5 | Chart series vs Excel | **Pending** (11/19 unique charts) |",
        "",
        "UI remains **BLOCKED**.",
        "",
    ]
    (OUT / "VALIDATION_REPORT.md").write_text("\n".join(val_lines), encoding="utf-8")

    backlog = [
        "# CBM_IMPLEMENTATION_BACKLOG (research R11)",
        "",
        "| ID | Domain | Feature | Excel Source | Formula / Chart | Engine | UI | Priority | Risk | Complexity |",
        "|----|--------|---------|--------------|-----------------|--------|----|----------|------|------------|",
        "| B01 | Charts | Port FIN invest/no-invest + cash curve | FIN_CHART* | CH-001..003 | series extract | `cbm/001` | **P0** | High decision value | M |",
        "| B02 | Charts | Port REV seasonality + month spread | REV_CHART-* | CH-013..014 | wave10+ | `cbm/002` | **P0** | Forecast UX | M |",
        "| B03 | Charts | Port COGS inventory + margin | COGS_CHART* | CH-011..012 | wave10+ | `cbm/003/004` | **P0** | WC | M |",
        "| B04 | Charts | Port STAFF FTE charts | STAFF_CHART* | CH-020..021 | STAFF_CHARTDAT | `cbm/006` | **P0** | Headcount story | M |",
        "| B05 | Charts | Port CAPEX combo | CAPEX_CHART | CH-017 | OPEX-CAPEX_CHARTDAT | `cbm/004` | **P1** | Capex vs dep | M |",
        "| B06 | Charts | Port remaining DEV/COSM | DEV/COSM_CHART* | CH-006..010 | feeds | desks | **P1** | Completeness | M |",
        "| B07 | Staff | W13+ STAFF depts FTE DAG | STAFF_CWS / PLAN | FF staff families | engine | aggregated UI | **P0** | P&L dependency | L |",
        "| B08 | Engine | Expand topo eval beyond simple formulas | all layers | families | `cbm-model` | — | **P0** | Correctness | L |",
        "| B09 | Inputs | Unfreeze SET assumptions with validation | 02 / assumptions.bundle | INP-* | setInput map | `cbm/101` | **P1** | Scenario | M |",
        "| B10 | Validation | Level 3 statement parity suite | FIN-*_CWS | — | pilot.bundle | — | **P0** | Gate | L |",
        "| B11 | Validation | Level 5 chart series parity | *_CHARTDAT | CH-* | waveN | — | **P0** | Gate | M |",
        "| B12 | Docs | Semantic names for top 200 families | all | FF-* | — | — | **P2** | Traceability | M |",
        "",
        "## Priority rule",
        "",
        "P0 = statement correctness, staff engine gap, chart completeness for decision charts.",
        "Not prioritized by 'easy UI'.",
        "",
        "## UI unblock gate",
        "",
        "See `RESEARCH_EXIT_GATE.md`.",
        "",
    ]
    (OUT / "CBM_IMPLEMENTATION_BACKLOG.md").write_text("\n".join(backlog), encoding="utf-8")

    gate = [
        "# RESEARCH_EXIT_GATE — UI unblock checklist",
        "",
        "| Area | Criterion | Status |",
        "|------|-----------|--------|",
        "| Inputs | INPUT_REGISTRY complete for assumption layer | **PASS** (bundle-backed) |",
        "| Inputs | Editable vs calculated identified | **PASS** (C/B vs E rule) |",
        "| Formulas | Formula families extracted | **PASS** (clustered) |",
        "| Formulas | Major business logic mapped | **PARTIAL** (needs semantic labels) |",
        "| Formulas | Engine coverage known | **PASS** (wave1 scope << full) |",
        "| Dependencies | Graph exists | **PASS** (`dependency_edges.json`) |",
        "| Dependencies | Layers identified | **PASS** (`CALCULATION_ARCHITECTURE.md`) |",
        "| Charts | 21 cataloged + decision | **PASS** (`CHART_MATRIX.md`) |",
        "| Charts | Missing series identified | **PASS** (PORT_REQUIRED list) |",
        "| Validation | Excel vs engine started | **PARTIAL** (smokes only) |",
        "| Validation | Major outputs tested L3–L5 | **FAIL** |",
        "| Plan | Coverage matrix + backlog | **PASS** |",
        "",
        "## Gate result: **UI STILL BLOCKED**",
        "",
        "Unblock requires Validation L3–L5 progress + chart PORT_REQUIRED engine series,",
        "not new dashboard chrome.",
        "",
    ]
    (OUT / "RESEARCH_EXIT_GATE.md").write_text("\n".join(gate), encoding="utf-8")


def update_readme() -> None:
    (OUT / "README.md").write_text(
        """# docs/cbm-research — index

| Artifact | Status |
|----------|--------|
| `WORKBOOK_CATALOG.md` | Done |
| `WORKBOOK_COVERAGE_REPORT.md` | Done |
| `INPUT_REGISTRY.md` | **Done (R2)** |
| `FORMULA_REGISTRY.md` | **Done (R3 families)** |
| `formula_families.json` | Done |
| `DEPENDENCY_MAP.md` | **Done (R4)** |
| `dependency_edges.json` | Done |
| `CALCULATION_ARCHITECTURE.md` | **Done (R5)** |
| `STAFF_CWS_ANALYSIS.md` | **Done (R6)** |
| `CHART_REGISTRY.md` / `CHART_MATRIX.md` | **Done (R7–R8)** |
| `MODEL_COVERAGE_MATRIX.md` | **Done (R9)** |
| `VALIDATION_REPORT.md` | **Started (R10)** |
| `CBM_IMPLEMENTATION_BACKLOG.md` | **Done (R11)** |
| `RESEARCH_EXIT_GATE.md` | **UI BLOCKED** |
| `EXCEL_TO_WEB_TRACEABILITY.md` | Done |
| `WEB_INFORMATION_ARCHITECTURE.md` | Proposal only |

**SoT immutable:** `.cursor/docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx`
""",
        encoding="utf-8",
    )


def main() -> None:
    assert XLSX.is_file()
    OUT.mkdir(parents=True, exist_ok=True)

    assumptions = json.loads(ASSUMPTIONS.read_text(encoding="utf-8"))
    write_input_registry(assumptions)
    print("R2 INPUT_REGISTRY written")

    wb, families, edges, staff = scan_workbook()
    items = write_formula_registry(families)
    print("R3 FORMULA_REGISTRY", len(items), "families")
    write_dependency_and_architecture(edges, items)
    print("R4–R5 dependency + architecture")
    write_staff_analysis(staff)
    print("R6 STAFF")
    write_chart_matrix()
    print("R7–R8 charts")
    write_coverage_validation_backlog(items)
    print("R9–R11 coverage/validation/backlog")
    update_readme()
    print("DONE — UI remains blocked per RESEARCH_EXIT_GATE.md")


if __name__ == "__main__":
    main()
