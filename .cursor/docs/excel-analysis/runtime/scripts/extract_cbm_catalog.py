#!/usr/bin/env python3
"""
Wave 8  ECatalog completeness: đúng kỳ, đủ sheet (kềEcả heavy section), empty tường minh.

Outputs:
  docs/excel-analysis/runtime/catalog.wave3.json  (filename kept; schema cbm-catalog-wave8)
  uk.fn/.../view/cbm/catalog.wave3.json
"""
from __future__ import annotations

import json
import re
from datetime import datetime, timezone
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.chartsheet import Chartsheet
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[4]
XLSX = ROOT / "docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"
OUT_DIR = Path(__file__).resolve().parents[1]
VIEW_OUT = ROOT / "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cbm/catalog.wave3.json"

SKIP_SHEETS = {
    "Table of Contents",
    "NAMING",
    "Chapter 11 Example",
    "Chapter 10-12 Top Model",
}

EXCLUDED_REASONS = {
    "Table of Contents": "meta-nav",
    "NAMING": "meta-changelog",
    "Chapter 11 Example": "teaching-appendix",
    "Chapter 10-12 Top Model": "teaching-appendix",
    "__CHARTSHEET__": "excel-chartsheet-object",
}

MONTH_NAMES = {
    "jan": "M1",
    "january": "M1",
    "feb": "M2",
    "february": "M2",
    "mar": "M3",
    "march": "M3",
    "apr": "M4",
    "april": "M4",
    "may": "M5",
    "jun": "M6",
    "june": "M6",
    "jul": "M7",
    "july": "M7",
    "aug": "M8",
    "august": "M8",
    "sep": "M9",
    "sept": "M9",
    "september": "M9",
    "oct": "M10",
    "october": "M10",
    "nov": "M11",
    "november": "M11",
    "dec": "M12",
    "december": "M12",
}

FLEET = [
    {
        "screen": "cbm/002/a",
        "code": "MAIN-CBM-02",
        "title": "Nhu cầu & Doanh thu",
        "titleEn": "Demand & Revenue",
        "sheets": [
            "REV-SALES-FCAST_CWS",
            "COGS-PRICE-MARGIN_CWS",
            "REV-REVCALC_CWS",
            "REV_DB",
            "COGS_DB",
            "REV-REC-MAINT_CWS",
            "REV-COGS_CHARTDAT",
        ],
    },
    {
        "screen": "cbm/003/a",
        "code": "MAIN-CBM-03",
        "title": "Chi phí hoạt động",
        "titleEn": "Cost structure",
        "sheets": [
            "OPEX-M_CWS",
            "OPEX _CWS ",
            "OPEX-Y_DB ",
            "STAFF_DB",
            "STAFFPLAN_CWS",
            "STAFF_CHARTDAT",
            "COSM_DB",
            "COSM_CWS",
            "COSM-BONUS_CWS",
            "DEV_DB",
            "DEV_CWS",
            "DEV_CHARTDAT",
            "COSM_CHARTDAT",
            "OPEX-CAPEX_CHARTDAT ",
        ],
    },
    {
        "screen": "cbm/006/a",
        "code": "MAIN-CBM-06",
        "title": "Nhân sự & Công tác",
        "titleEn": "Staff & Trip (heavy extract)",
        "note": "Wave 8: STAFF_CWS + COSM-TRIPPLAN section extract (không dump full grid).",
        "sheets": [
            "STAFF_CWS",
            "COSM-TRIPPLAN_CWS",
            "COSM-TRIPCALC_CWS",
        ],
    },
    {
        "screen": "cbm/004/a",
        "code": "MAIN-CBM-04",
        "title": "Vốn & Vốn lưu động",
        "titleEn": "Capital & Working capital",
        "sheets": [
            "CAPEX _CWS ",
            "CAPEX-FA_CWS ",
            "CAPEX-FA_DB ",
            "CAPEX-DEP_CWS ",
            "REV-AR_CWS",
            "COGS-INVENTORY_CWS",
        ],
    },
    {
        "screen": "cbm/005/a",
        "code": "MAIN-CBM-05",
        "title": "Định giá & Tỷ sềE,
        "titleEn": "Valuation & Ratios",
        "sheets": [
            "FIN-STMT-ANALYSIS_DB",
            "FIN-VALUE_DB",
            "FIN-VALUE_CWS",
            "FIN-M-SCHEDULE_DB",
        ],
    },
    {
        "screen": "cbm/001/a",
        "code": "MAIN-CBM-01",
        "title": "Báo cáo tài chính (live)",
        "titleEn": "Financial statements (live engine)",
        "sheets": [
            "FIN-P&L_CWS",
            "FIN-CASHFLOW_CWS",
            "FIN-BALANCE_CWS",
            "FIN_CHARTDAT",
        ],
        "note": "Live topo in pilot.bundle.json; catalog rows are Excel cache snapshot.",
    },
]

# Heavy sheets: section extract (keyword + totals), not full 572-row dump
HEAVY_EXTRACT: dict[str, dict] = {
    "STAFF_CWS": {
        "prefer": "months",
        "max_rows": 140,
        "scan_cap": 572,
        "label_re": re.compile(
            r"total|tax and burden|employee|contract|math check|payroll|fte|"
            r"ceo|president|vp |director|cio|controller|consultant|"
            r"adjusted compensation|bonus plans",
            re.I,
        ),
        "salary_col": 2,  # B = annual salary / hourly  Einclude role inputs
        "force_rows": (212, 214, 226, 277, 279, 291, 360, 362, 374, 533, 535, 547, 559, 560, 561, 566, 569, 571, 572),
    },
    "COSM-TRIPPLAN_CWS": {
        "prefer": "months",
        "max_rows": 100,
        "scan_cap": 199,
        "label_re": re.compile(
            r"total|trip cost|trip count|trips|direct sales|business/marketing|"
            r"technical/consulting|manufacturing|training|exec",
            re.I,
        ),
        "force_rows": (32, 42, 114, 120, 124, 110, 26, 28, 36, 38),
    },
}

MAX_ROWS_DEFAULT = 120
MAX_PERIOD_COLS = 12
SCAN_CAP_DEFAULT = 400

# Vertical assumption grids (no month headers)  Eextract fixed value columns
ASSUMPTION_SHEETS: dict[str, dict] = {
    "COSM-TRIPCALC_CWS": {
        "cols": [3, 4],  # C, D
        "labels": ["Days/rate", "Amount"],
        "max_rows": 40,
    },
}


def resolve_sheet_name(available: set[str], name: str) -> str | None:
    if name in available:
        return name
    return next((n for n in available if n.strip() == name.strip()), None)


def detect_period_cols(
    ws,
    wsv,
    prefer: str = "auto",
) -> tuple[list[int], list[str], str]:
    """
    Detect period columns. prefer: 'months' | 'years' | 'auto'.
    Returns (cols, labels, mode).
    """
    max_c = min(ws.max_column or 20, 80)

    month_hits: list[tuple[int, int, str]] = []  # (row, col, label)
    year_hits: list[tuple[int, int, str]] = []

    for r in range(1, 5):
        for c in range(1, max_c + 1):
            v = ws.cell(r, c).value
            if v is None:
                continue
            if isinstance(v, str):
                s = v.strip()
                key = s.lower().rstrip(".")
                if key in MONTH_NAMES:
                    month_hits.append((r, c, MONTH_NAMES[key]))
                    continue
                m = re.match(r"^YR\s*(\d+)$", s, re.I) or re.match(r"^Y(\d+)$", s, re.I)
                if m:
                    year_hits.append((r, c, f"YR {m.group(1)}"))
            elif isinstance(v, (int, float)) and not isinstance(v, bool) and r <= 2:
                # month index 1..12 as header
                iv = int(v)
                if 1 <= iv <= 12:
                    month_hits.append((r, c, f"M{iv}"))

    def pack_contiguous(hits: list[tuple[int, int, str]], limit: int) -> tuple[list[int], list[str]] | None:
        if len(hits) < 2:
            return None
        # group by header row
        by_row: dict[int, list[tuple[int, str]]] = {}
        for r, c, lab in hits:
            by_row.setdefault(r, []).append((c, lab))
        best: tuple[list[int], list[str]] | None = None
        for r, pairs in by_row.items():
            pairs = sorted(pairs, key=lambda x: x[0])
            # take longest run of increasing cols
            run_c = [pairs[0][0]]
            run_l = [pairs[0][1]]
            for c, lab in pairs[1:]:
                if c == run_c[-1] + 1:
                    run_c.append(c)
                    run_l.append(lab)
                else:
                    if len(run_c) >= 2 and (best is None or len(run_c) > len(best[0])):
                        best = (run_c[:], run_l[:])
                    run_c, run_l = [c], [lab]
            if len(run_c) >= 2 and (best is None or len(run_c) > len(best[0])):
                best = (run_c[:], run_l[:])
        if not best:
            return None
        cols, labels = best
        return cols[:limit], labels[:limit]

    months = pack_contiguous(month_hits, MAX_PERIOD_COLS)
    years = pack_contiguous(year_hits, MAX_PERIOD_COLS)

    if prefer == "months" and months:
        return months[0], months[1], "months"
    if prefer == "years" and years:
        return years[0], years[1], "years"
    if prefer == "auto":
        # Prefer years when we have ≥5 YR cols (statements); else months if ≥6
        if years and len(years[0]) >= 5:
            return years[0], years[1], "years"
        if months and len(months[0]) >= 6:
            return months[0], months[1], "months"
        if years and len(years[0]) >= 2:
            return years[0], years[1], "years"
        if months and len(months[0]) >= 2:
            return months[0], months[1], "months"

    # fallback: columns with most numeric density in first 40 rows
    for start in (5, 4, 3, 6):
        cols = list(range(start, start + 6))
        hits = 0
        for c in cols:
            for r in range(2, min(40, (ws.max_row or 40) + 1)):
                if isinstance(wsv.cell(r, c).value, (int, float)):
                    hits += 1
                    break
        if hits >= 3:
            return cols, [f"P{i+1}" for i in range(6)], "fallback"

    return [5, 6, 7, 8, 9], ["YR 1", "YR 2", "YR 3", "YR 4", "YR 5"], "default"


def row_label(ws, row: int) -> str | None:
    for c in (2, 1, 3, 4, 5):
        v = ws.cell(row, c).value
        if v is None:
            continue
        if isinstance(v, str) and v.startswith("="):
            continue
        s = str(v).strip()
        if s and s.lower() not in ("none",):
            return s[:100]
    return None


def row_score(lab: str | None, vals: list[float | None], label_re: re.Pattern[str] | None) -> int:
    s = 1 if any(v is not None for v in vals) else 0
    if not lab:
        return s
    if re.match(r"^YR\s*\d+", lab, re.I):
        return -1
    if label_re and label_re.search(lab):
        s += 12
    if re.search(r"^total\b", lab, re.I):
        s += 8
    if re.search(r"total|sum|check|payroll|revenue|expense|cash|npv|fte", lab, re.I):
        s += 4
    return s


def extract_rows(
    ws,
    wsv,
    cols: list[int],
    *,
    max_rows: int,
    scan_cap: int,
    label_re: re.Pattern[str] | None = None,
    force_rows: tuple[int, ...] = (),
    salary_col: int | None = None,
) -> list[dict]:
    max_r = min(ws.max_row or 1, scan_cap)
    candidates: list[tuple[int, int, dict]] = []  # (-score, row, payload)

    force = set(force_rows)
    for r in range(1, max_r + 1):
        lab = row_label(ws, r)
        vals: list[float | None] = []
        any_num = False
        for c in cols:
            v = wsv.cell(r, c).value
            if isinstance(v, (int, float)) and not isinstance(v, bool):
                vals.append(float(v))
                any_num = True
            else:
                vals.append(None)

        # role salary input (STAFF col B) even if period cols empty early
        salary_hit = False
        if salary_col is not None:
            sv = wsv.cell(r, salary_col).value
            if isinstance(sv, (int, float)) and not isinstance(sv, bool) and sv > 0:
                salary_hit = True
                base = lab or f"Role {r}"
                if f"${sv:g}" not in base:
                    lab = f"{base} (${sv:g})"

        if not any_num and r not in force and not salary_hit:
            continue

        score = row_score(lab, vals, label_re)
        if r in force:
            score += 20
        if salary_hit:
            score += 6
        if score < 0:
            continue

        candidates.append(
            (
                -score,
                r,
                {
                    "row": r,
                    "label": lab or f"Row {r}",
                    "values": vals,
                },
            )
        )

    candidates.sort()
    chosen: dict[int, dict] = {}
    # Pass 1: force rows
    by_row = {r: p for _, r, p in candidates}
    for r in force:
        if r in by_row:
            chosen[r] = by_row[r]
        elif r <= max_r:
            lab = row_label(ws, r)
            vals = [
                float(v) if isinstance(v := wsv.cell(r, c).value, (int, float)) and not isinstance(v, bool) else None
                for c in cols
            ]
            chosen[r] = {"row": r, "label": lab or f"Row {r}", "values": vals}
    # Pass 2: fill by score
    for _, r, payload in candidates:
        if r in chosen:
            continue
        if len(chosen) >= max_rows:
            break
        chosen[r] = payload

    return [chosen[r] for r in sorted(chosen.keys())]


def extract_sheet(ws, wsv, sheet_name: str) -> dict:
    key = sheet_name.strip()
    assumption = ASSUMPTION_SHEETS.get(key) or ASSUMPTION_SHEETS.get(sheet_name)
    if assumption:
        cols = list(assumption["cols"])
        labels = list(assumption["labels"])
        rows_out = extract_rows(
            ws,
            wsv,
            cols,
            max_rows=int(assumption.get("max_rows", 40)),
            scan_cap=min(ws.max_row or 40, 80),
        )
        return {
            "sheet": sheet_name,
            "periodLabels": labels,
            "periodCols": [get_column_letter(c) for c in cols],
            "periodMode": "assumption",
            "extractMode": "assumption",
            "rowCount": len(rows_out),
            "empty": len(rows_out) == 0,
            "rows": rows_out,
            "note": "Assumption grid (Wave 8)  Eparam columns, not time series",
        }

    heavy = HEAVY_EXTRACT.get(key) or HEAVY_EXTRACT.get(sheet_name)
    prefer = "auto"
    max_rows = MAX_ROWS_DEFAULT
    scan_cap = SCAN_CAP_DEFAULT
    label_re = None
    force_rows: tuple[int, ...] = ()
    salary_col = None
    mode_tag = "standard"

    if heavy:
        prefer = heavy.get("prefer", "months")
        max_rows = int(heavy.get("max_rows", 120))
        scan_cap = int(heavy.get("scan_cap", scan_cap))
        label_re = heavy.get("label_re")
        force_rows = tuple(heavy.get("force_rows") or ())
        salary_col = heavy.get("salary_col")
        mode_tag = "heavy-section"

    # Statement sheets: prefer years
    if sheet_name.startswith("FIN-P&L") or sheet_name.startswith("FIN-CASHFLOW") or sheet_name.startswith(
        "FIN-BALANCE"
    ):
        prefer = "years"

    cols, labels, period_mode = detect_period_cols(ws, wsv, prefer=prefer)
    rows_out = extract_rows(
        ws,
        wsv,
        cols,
        max_rows=max_rows,
        scan_cap=scan_cap,
        label_re=label_re,
        force_rows=force_rows,
        salary_col=salary_col,
    )

    empty = len(rows_out) == 0
    return {
        "sheet": sheet_name,
        "periodLabels": labels,
        "periodCols": [get_column_letter(c) for c in cols],
        "periodMode": period_mode,
        "extractMode": mode_tag,
        "rowCount": len(rows_out),
        "empty": empty,
        "rows": rows_out,
        "note": (
            "Section extract (Wave 8)  EKPI/totals/roles, not full grid"
            if mode_tag == "heavy-section"
            else ("Empty of numeric series (verified)" if empty else None)
        ),
    }


def main() -> int:
    wb = load_workbook(XLSX, data_only=False)
    wbv = load_workbook(XLSX, data_only=True)
    available = set(wb.sheetnames)

    screens = []
    sheet_payloads: dict[str, dict] = {}
    missing: list[str] = []
    excluded: list[dict] = []

    for name in SKIP_SHEETS:
        excluded.append({"sheet": name, "reason": EXCLUDED_REASONS.get(name, "skipped")})

    chartsheet_count = 0
    for name in wb.sheetnames:
        if isinstance(wb[name], Chartsheet):
            chartsheet_count += 1
    if chartsheet_count:
        excluded.append(
            {
                "sheet": f"*({chartsheet_count} chartsheets)",
                "reason": EXCLUDED_REASONS["__CHARTSHEET__"],
            }
        )

    for fleet in FLEET:
        blocks = []
        for sh in fleet["sheets"]:
            resolved = resolve_sheet_name(available, sh)
            if resolved is None:
                missing.append(sh)
                continue
            sh = resolved
            if sh in sheet_payloads:
                blocks.append({"sheet": sh, "ref": True})
                continue
            payload = extract_sheet(wb[sh], wbv[sh], sh)
            sheet_payloads[sh] = payload
            blocks.append(payload)
        screens.append(
            {
                "path": fleet["screen"],
                "code": fleet["code"],
                "title": fleet["title"],
                "titleEn": fleet["titleEn"],
                "note": fleet.get("note"),
                "blocks": blocks,
            }
        )

    assigned = {s.strip() for f in FLEET for s in f["sheets"]}
    orphans: list[str] = []
    for name in wb.sheetnames:
        if name in SKIP_SHEETS:
            continue
        if isinstance(wb[name], Chartsheet):
            continue
        if name.strip() in assigned:
            continue
        if name in sheet_payloads:
            continue
        ws = wb[name]
        if (ws.max_row or 0) < 2 or (ws.max_column or 0) < 2:
            continue
        payload = extract_sheet(ws, wbv[name], name)
        sheet_payloads[name] = payload
        if payload["empty"]:
            continue
        orphans.append(name)

    if orphans:
        screens.append(
            {
                "path": "cbm/000/a",
                "code": "MAIN-CBM-00-ORPHAN",
                "title": "Sheet khác (catalog)",
                "titleEn": "Other sheets",
                "note": "Auto-picked sheets not in primary fleet map",
                "blocks": [sheet_payloads[n] for n in orphans],
            }
        )

    empty_sheets = sorted(n for n, p in sheet_payloads.items() if p.get("empty"))

    catalog = {
        "schemaVersion": "cbm-catalog-wave8",
        "source": XLSX.name,
        "extractedAt": datetime.now(timezone.utc).isoformat(),
        "fleet": [
            {
                "path": "cbm/000/a",
                "code": "MAIN-CBM-00",
                "title": "CBM  EMục lục mô hình",
                "role": "hub",
            },
            *[
                {
                    "path": f["screen"],
                    "code": f["code"],
                    "title": f["title"],
                    "titleEn": f["titleEn"],
                    "role": "desk",
                }
                for f in FLEET
            ],
            {
                "path": "cbm/101/a",
                "code": "SET-CBM-01",
                "title": "Giả định mô hình (SET)",
                "titleEn": "Model assumptions",
                "role": "set",
            },
        ],
        "screens": screens,
        "sheetCount": len(sheet_payloads),
        "missingSheets": missing,
        "heavyDeferred": [],
        "emptySheets": empty_sheets,
        "excluded": excluded,
        "wavePlan": [
            "W3–W7: catalog + live pilot + SET (done)",
            "W8: catalog completeness  Eheavy sections, period detect, desk 006 (done)",
            "W9: SET full input registry ↁEassumptions.bundle + cbm/101 (done)",
            "W10: CHARTDAT ↁEcharts.wave10 + nts-chart desks (done)",
            "W11: COSM/DEV/OPEX ↁEP&L live (pilot.bundle v9) (done)",
            "W12: STAFF Exec FTE DAG (STAFFPLAN→salary→P&L) (done)",
            "W13: other STAFF depts FTE + COSM-BONUS; multi-year CF/BS (planned)",
        ],
    }

    text = json.dumps(catalog, ensure_ascii=False, indent=2)
    (OUT_DIR / "catalog.wave3.json").write_text(text, encoding="utf-8")
    VIEW_OUT.parent.mkdir(parents=True, exist_ok=True)
    VIEW_OUT.write_text(text, encoding="utf-8")

    staff = sheet_payloads.get("STAFF_CWS", {})
    trip = sheet_payloads.get("COSM-TRIPPLAN_CWS", {})
    print(
        json.dumps(
            {
                "schema": catalog["schemaVersion"],
                "sheets": len(sheet_payloads),
                "screens": len(screens),
                "missing": missing,
                "empty": empty_sheets,
                "heavyDeferred": [],
                "staffRows": staff.get("rowCount"),
                "staffPeriods": staff.get("periodLabels"),
                "tripRows": trip.get("rowCount"),
                "tripPeriods": trip.get("periodLabels"),
                "bytes": len(text),
            },
            indent=2,
        )
    )
    wb.close()
    wbv.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
