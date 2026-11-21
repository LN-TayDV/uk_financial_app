#!/usr/bin/env python3
"""
WP3 Damodaran inventory reader.

Reads every Damodaran workbook under the project archive
(.claude/archive/docs/excel/damodaran), canonicalising the `converted/`
folder (duplicate xlsx exports of root .xls files) so each model is
counted ONCE. Emits damodaran-inventory.json.

- Root .xls  -> xlrd (values cached at last save)
- Root .xlsx -> openpyxl data_only=True (cached values; 0 if never
                computed in Excel; UNVERIFIED note attached)
- converted/ -> recorded only, not re-parsed (dupes of root .xls)

All findings are structural descriptions only (NO new financial
numbers created). dataKind / entities / time-range are heuristics and
are marked UNVERIFIED in INVENTORY.md.
"""
import json
import re
import warnings
from pathlib import Path

import openpyxl
import xlrd

# The workbook archive is stored in the base repo's shared .claude/archive
# (read-only for this worktree session). Outputs go next to this script,
# in the worktree's own .claude/work/bookresearch/damodaran/ directory.
ARCHIVE = Path(
    "C:/Users/PC/Documents/AI_project/uk_financial_app/"
    ".claude/archive/docs/excel/damodaran"
)
OUT_DIR = Path(__file__).resolve().parent

ROW_CAP, COL_CAP = 400, 200          # structural-scan bounds per sheet
HEADER_ROWS, SAMPLE_ROWS = 5, 3     # rows to preview / sample
CELL_CAP = 120
YEAR_LO, YEAR_HI = 1900, 2100

GENERIC = {
    "the", "and", "estimation", "worksheet", "model", "inputs", "input",
    "output", "assumptions", "assumption", "value", "valuation", "calculation",
    "calculator", "summary", "sheet", "page", "read", "me", "first", "readme",
    "objectives", "objective", "description", "note", "notes", "data", "period",
    "periods", "year", "years", "index", "price", "prices", "stock", "stocks",
    "split", "factor", "factors", "periodic", "riskfree", "rate", "risk",
    "free", "number", "of", "during", "this", "spreadsheet", "calculates",
    "underlying", "firm", "equity", "shares", "share", "what", "trying",
    "function", "changes", "how", "we", "are", "its", "from", "as", "with",
    "not", "has", "when", "which", "only", "many", "some", "more", "less",
    "than", "into", "where", "after", "before", "then", "also", "both",
    "each", "all", "you", "your", "can", "will", "should", "may", "might",
    "must", "could", "would", "does", "did", "been", "being", "here",
    "below", "above", "etc", "us", "uk", "trillion", "billion", "million",
    "thousand", "percent", "per", "cent", "cents", "basis", "points",
    "point", "present", "values", "future", "terminal", "growth", "forecast",
    "forecasts", "history", "historical", "average", "averages", "mean",
    "median", "industry", "industries", "country", "countries", "tax",
    "taxes", "rates", "premium", "spreads", "spread", "coupon", "duration",
    "beta", "alphas", "alpha", "return", "returns", "expected", "actual",
    "real", "nominal", "annual", "quarterly", "monthly", "daily", "quarter",
    "month", "months", "day", "days", "total", "totals", "net", "gross",
    "cash", "flows", "flow", "cashflows", "dividends", "dividend",
    "depreciation", "capex", "investment", "investments", "acquisitions",
    "disposals", "working", "capital", "interest", "income", "earnings",
    "operating", "leverage", "lease", "leases", "rating", "ratings",
    "synthetic", "default", "repurchase", "repurchases", "charts", "chart",
    "table", "tables", "faq", "faqs", "choices", "choice", "converter",
    "bottom", "up", "estimator", "estimators", "top", "down", "calculation",
    "calculations", "worksheets", "analysis", "past", "forecasted", "fcfe",
    "tbills", "tbill", "stock", "fcff", "ddm", "warrant", "warrants", "lbo",
    "buys", "buyout", "buyouts", "synergy", "synergies", "valuations",
    "implied", "multiple", "multiples", "implied-multiples", "firms",
    "in", "on", "at", "by", "to", "is", "are", "it's", "our", "their",
    "there", "these", "those", "that",
}

# Known company / country names for entity detection (first pass)
ENTITY_RE = re.compile(
    r"\b(United States|United Kingdom|Germany|France|Japan|China|India|"
    r"Indonesia|Thailand|Vietnam|Singapore|Malaysia|Brazil|Mexico|"
    r"Australia|Canada|Netherlands|Spain|Italy|Korea|Taiwan|Poland|"
    r"Turkey|Egypt|Nigeria|South Africa|Norway|Sweden|Finland|Denmark|"
    r"Ireland|Belgium|Switzerland|Austria|Portugal|Greece|Israel|"
    r"United Arab Emirates|Saudi Arabia|Argentina|Chile|Peru|Colombia|"
    r"Facebook|Google|Apple|Microsoft|Amazon|Netflix|Uber|Lyft|Airbnb|"
    r"Alibaba|Tesla|Pfizer|Merck|Coca-Cola|Pepsi|PepsiCo|Starbucks|"
    r"Walmart|Costco|Target|Home Depot|3M|Intel|General Electric|Cisco|"
    r"Boeing|Lockheed|Exxon|Chevron|Shell|Berkshire|Kraft|Colgate|"
    r"Kimberly|Clorox|Danone|Nestle|Heineken|Diageo|Reckitt|Unilever|"
    r"L'Oreal|Estee|Lauder|LVMH|Hermes|Lindt|Ferrero|Hershey|Mars|"
    r"Mondelez|Campbell|General Mills|Kellogg|Whirlpool|Electrolux|"
    r"Bosch|Siemens|Beko|Dell|HP|Lenovo|Toshiba|Sony|Sharp|Panasonic|"
    r"Samsung|LG|Haier|Hisense|Midea|TCL|Gree|AMD|Nvidia|Qualcomm|"
    r"Broadcom|Marvell|Oracle|Salesforce|Adobe|Intuit|Verizon|Comcast|"
    r"Disney|Walt|Universal|Columbia|Paramount|HBO|Showtime|ESPN|"
    r"Nike|Adidas|Puma|Gap|Levi|Coach|Tapestry|Tory|Ralph Lauren|"
    r"Abercrombie|Under Armour|Lululemon|Boohoo|Asos|Zalando|Farfetch|"
    r"Danone|JAB|Keurig|Oreo|Quaker|Post|Mars|J&J|Johnson)", re.IGNORECASE)

CURRENCY_HINT_RE = re.compile(
    r"(\$|USD|INR|EUR|GBP|JPY|CHF|AUD|CAD|SGD|MYR|THB|VND|BRL|MXN|"
    r"trillion|billion|million|thousand|per cent|percent|basis points|bps|"
    r"annualised|annualized|ratio|ratios|multiple|multiples|per year|annual|"
    r"index)", re.IGNORECASE)


def _clean_str(v):
    if v is None:
        return None
    s = str(v).strip()
    return s if s else None


def _fmt_val(v):
    if v is None:
        return None
    if isinstance(v, float):
        return round(v, 6)
    s = str(v)
    return s if len(s) <= CELL_CAP else s[: CELL_CAP - 3] + "..."


def _is_year(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return YEAR_LO <= v <= YEAR_HI
    if isinstance(v, float) and v == int(v) and YEAR_LO <= int(v) <= YEAR_HI:
        return True
    return False


def collect_sheet_data(fmt, sheet):
    """Return (rows, ncols, nrows). rows is a list of lists of raw values."""
    if fmt == "xls":
        rows = []
        for r in range(min(sheet.nrows, ROW_CAP)):
            rows.append([sheet.cell_value(r, c) for c in range(min(sheet.ncols, COL_CAP))])
        return rows, sheet.ncols, sheet.nrows
    rows = []
    for row in sheet.iter_rows(min_row=1, max_row=min(sheet.max_row or 1, ROW_CAP),
                               min_col=1, max_col=min(sheet.max_column or 1, COL_CAP)):
        rows.append([c.value for c in row])
    return rows, sheet.max_column, sheet.max_row


def detect_time_range(rows):
    """
    Heuristic year detection:
    - col range: scan first 3 rows for 4-digit years (time-on-columns)
    - row range: scan column 0/1 for 4-digit years (time-on-rows)
    UNVERIFIED — a run of year-looking numbers is not proof of a series.
    """
    if not rows:
        return None
    row_range, row_count = None, 0
    for c in (0, 1):
        years_in_col = []
        for r in range(min(len(rows), 300)):
            if c >= len(rows[r]):
                continue
            v = rows[r][c]
            if _is_year(v):
                years_in_col.append(int(v))
        if len(years_in_col) >= 3:
            if row_range is None or len(years_in_col) > row_count:
                row_range = [min(years_in_col), max(years_in_col)]
                row_count = len(years_in_col)

    col_range, col_count = None, 0
    for r in range(min(len(rows), 3)):
        years_in_row = []
        for c in range(min(len(rows[r]) if r < len(rows) else 0, COL_CAP)):
            if _is_year(rows[r][c]):
                years_in_row.append(int(rows[r][c]))
        if len(years_in_row) >= 3:
            if col_range is None or len(years_in_row) > col_count:
                col_range = [min(years_in_row), max(years_in_row)]
                col_count = len(years_in_row)

    if not row_range and not col_range:
        return None
    return {
        "rowRange": row_range,
        "colRange": col_range,
        "rowYearsCount": row_count,
        "colYearsCount": col_count,
        "note": "UNVERIFIED: detected by scanning for 4-digit year values; "
                "not confirmed as a complete time series",
    }


def collect_metrics(rows):
    """Candidate row/column labels: text in cols 0-1 from row 4 down."""
    seen, out = set(), []
    for r in range(4, min(len(rows), 300)):
        for c in (0, 1):
            if c >= len(rows[r]):
                continue
            v = rows[r][c]
            s = _clean_str(v)
            if s and 3 <= len(s) <= 60:
                low = s.lower().strip(".")
                if low not in GENERIC and s not in seen and not _is_year(v):
                    seen.add(s)
                    out.append(s)
    return out[:25]


def collect_entities(rows):
    found = []
    for r in range(min(len(rows), 40)):
        for c in range(min(len(rows[r]), COL_CAP)):
            v = rows[r][c]
            if not isinstance(v, str):
                continue
            s = v.strip()
            if 2 <= len(s) <= 80 and s.lower() not in GENERIC:
                for m in ENTITY_RE.finditer(s):
                    if m.group(1) not in found:
                        found.append(m.group(1))
    return found[:30]


def collect_currency_hints(rows):
    found = set()
    for r in range(min(len(rows), 50)):
        for c in range(min(len(rows[r]), COL_CAP)):
            v = rows[r][c]
            if isinstance(v, str):
                for m in CURRENCY_HINT_RE.finditer(v):
                    found.add(m.group(1))
    return sorted(found)[:20]


def classify_data_kind(rows, time_range, ncols):
    """Heuristic dataKind (always UNVERIFIED)."""
    has_col_time = bool(time_range and time_range.get("colRange"))
    has_row_time = bool(time_range and time_range.get("rowRange"))
    if has_col_time and has_row_time:
        return "matrix"
    if has_col_time or has_row_time:
        return "time-series"
    numeric = total = 0
    for r in range(min(len(rows), 100)):
        for c in range(min(len(rows[r]), COL_CAP)):
            v = rows[r][c]
            if v is not None and str(v).strip():
                total += 1
                if isinstance(v, (int, float)) and not isinstance(v, bool):
                    numeric += 1
    if ncols >= 10:
        return "cross-sectional" if total > 30 else "parameters"
    if total > 50 and numeric > total * 0.3:
        return "mixed"
    return "parameters"


def process_sheet(fmt, sheet, sheet_name):
    rows, ncols, nrows = collect_sheet_data(fmt, sheet)
    time_range = detect_time_range(rows)
    data_kind = classify_data_kind(rows, time_range, ncols)
    headers = []
    for r in range(min(len(rows), HEADER_ROWS)):
        row_text = [s for s in (_clean_str(v) for v in rows[r]) if s]
        if row_text:
            headers.append(row_text[:20])
    sample_rows, data_row_count = [], 0
    for r in range(min(len(rows), ROW_CAP)):
        non_empty = [v for v in rows[r] if v is not None and str(v).strip()]
        if non_empty:
            data_row_count += 1
        if len(sample_rows) < SAMPLE_ROWS and r >= 1 and non_empty:
            sample_rows.append([_fmt_val(v) for v in rows[r][:COL_CAP]][:30])
    return {
        "name": sheet_name,
        "rows": nrows,
        "cols": ncols,
        "dataRows": data_row_count,
        "headerPreview": headers,
        "sampleRows": sample_rows,
        "timeRange": time_range,
        "metrics": collect_metrics(rows),
        "entities": collect_entities(rows),
        "currencyHints": collect_currency_hints(rows),
        "dataKind": data_kind,
        "dataKindNote": "UNVERIFIED: heuristic classification from cell structure only",
    }


def process_file(path, rel_path):
    ext = path.suffix.lower()
    result = {
        "file": rel_path,
        "format": ext,
        "status": "READ",
        "sheets": [],
        "notes": [],
    }
    try:
        if ext == ".xls":
            book = xlrd.open_workbook(str(path))
            for idx in range(book.nsheets):
                sheet = book.sheet_by_index(idx)
                try:
                    result["sheets"].append(process_sheet("xls", sheet, sheet.name))
                except Exception as e:
                    result["sheets"].append({"name": sheet.name,
                                             "status": "UNREADABLE", "error": str(e)[:300]})
                    result["notes"].append(f"Sheet '{sheet.name}': {str(e)[:200]}")
        elif ext == ".xlsx":
            wb = openpyxl.load_workbook(str(path), data_only=True)
            wb_f = openpyxl.load_workbook(str(path), data_only=False)
            has_formulas = False
            for sheet in wb.worksheets:
                try:
                    info = process_sheet("xlsx", sheet, sheet.title)
                    ws_f = wb_f[sheet.title]
                    f_count = 0
                    for row in ws_f.iter_rows(max_row=min(ws_f.max_row or 1, 100)):
                        for c in row:
                            if isinstance(c.value, str) and c.value.startswith("="):
                                f_count += 1
                    if f_count > 0:
                        info["formulaCellsInTop100"] = f_count
                        info["note"] = ("Formulas present; cached values used for structure. "
                                        "0 = last save did not compute.")
                        has_formulas = True
                    result["sheets"].append(info)
                except Exception as e:
                    result["sheets"].append({"name": sheet.title,
                                             "status": "UNREADABLE", "error": str(e)[:300]})
                    result["notes"].append(f"Sheet '{sheet.title}': {str(e)[:200]}")
            if has_formulas:
                result["notes"].append(
                    "File contains formulas; cached values used. "
                    "0 = not computed at last save, not a data gap.")
    except Exception as e:
        result["status"] = "UNREADABLE"
        result["error"] = str(e)[:300]
        result["notes"].append(f"File unreadable: {str(e)[:300]}")
    return result


def find_files():
    root_xls = sorted(ARCHIVE.glob("*.xls"))
    root_xlsx = sorted(ARCHIVE.glob("*.xlsx"))
    converted = sorted(ARCHIVE.glob("converted/*.xlsx"))
    converted_names = {p.stem for p in converted}
    canonical = []
    for p in root_xls:
        twin = ARCHIVE / "converted" / f"{p.stem}.xlsx"
        canonical.append({
            "file": p,
            "rel": str(p.relative_to(ARCHIVE)),
            "twin": str(twin.relative_to(ARCHIVE)) if (p.stem in converted_names and twin.exists()) else None,
        })
    for p in root_xlsx:
        if p.stem not in converted_names:
            canonical.append({"file": p, "rel": str(p.relative_to(ARCHIVE)), "twin": None})
    return canonical, converted


def main():
    warnings.filterwarnings("ignore")
    canonical, converted = find_files()
    print(f"ARCHIVE: {ARCHIVE}")
    print(f"Canonical files to process: {len(canonical)}")
    print(f"Converted twins recorded (skipped): {len(converted)}")

    results, errors, total_sheets = [], 0, 0
    for item in canonical:
        rel = item["rel"]
        print(f"  processing {rel}...", end=" ", flush=True)
        try:
            res = process_file(item["file"], rel)
            res["convertedTwin"] = item.get("twin")
            unreadable = [s for s in res["sheets"] if s.get("status") == "UNREADABLE"]
            total_sheets += len(res["sheets"])
            if unreadable:
                errors += 1
                print(f"OK ({len(res['sheets'])} sheets, {len(unreadable)} unreadable)")
            else:
                print(f"OK ({len(res['sheets'])} sheets)")
            results.append(res)
        except Exception as e:
            errors += 1
            print(f"ERROR: {str(e)[:120]}")
            results.append({"file": rel, "status": "UNREADABLE",
                           "error": str(e)[:300], "sheets": []})

    out = {
        "archiveRoot": str(ARCHIVE),
        "generatedNote": ("WP3 structural inventory. dataKind/entities/timeRange "
                          "are UNVERIFIED heuristics from cell structure only. "
                          "No new financial numbers created."),
        "summary": {
            "canonicalFiles": len(results),
            "convertedTwinsSkipped": len(converted),
            "totalSheets": total_sheets,
            "filesWithErrors": errors,
        },
        "convertedFolderNote": ("converted/*.xlsx are duplicate xlsx exports of root "
                                ".xls files; not re-parsed to avoid double-counting. "
                                "Each entry records its twin in `convertedTwin`."),
        "files": results,
    }
    out_path = OUT_DIR / "damodaran-inventory.json"
    out_path.write_text(json.dumps(out, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nWrote: {out_path}")
    print(f"Total sheets: {total_sheets}, files with errors: {errors}")


if __name__ == "__main__":
    main()
