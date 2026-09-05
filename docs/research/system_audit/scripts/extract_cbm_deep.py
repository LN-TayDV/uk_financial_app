#!/usr/bin/env python3
"""
T-033 Phase A0 — deep re-read of the CBM Excel source, keeping BOTH the formula layer
(data_only=False) and the cached-value layer (data_only=True), unlike the old crawler
(extract_cbm_catalog.py) which threw formulas away entirely.

Strategy given scale (~33 target sheets, some 500+ rows x 100+ cols = tens of thousands
of cells): a financial model sheet is organized as ROW=line item, COLUMN=time period.
So instead of listing every single cell (hundreds of thousands, mostly the SAME formula
repeated across 12/60 period columns), this script collapses each row to ONE entry per
DISTINCT cell-type pattern found in that row, using a representative cell + the count of
columns sharing that same (normalized) pattern. This still traces every claim to a real
cell (no guessing), it just doesn't repeat the same formula-shape 60 times in the output.

Reference copy from the T-033 Phase A audit (docs/research/system_audit/T033_PHASE_A_CBM_EXCEL_MODEL.md).
Not run in CI. Re-run manually with a fresh OUT_DIR when the next CBM domain (staff/pricing) is audited —
the source workbook doesn't change between audit passes, so this script is reusable as-is.

Output: one JSON file per sheet + one combined summary JSON, written to OUT_DIR.
"""
import json
import io
import os
import re
import sys
from datetime import datetime, date
import openpyxl
from openpyxl.utils import get_column_letter

XLSX = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\docs\excel\Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"
OUT_DIR = r"C:\Users\PC\Documents\AI_project\uk_financial_app\docs\research\system_audit\scripts\_cbm_excel_audit_out"

os.makedirs(OUT_DIR, exist_ok=True)

SHEETS_BY_SCREEN = {
    "cbm/001/a": ["FIN-BALANCE_CWS", "FIN-CASHFLOW_CWS", "FIN-P&L_CWS", "FIN_CHARTDAT"],
    "cbm/002/a": ["COGS-PRICE-MARGIN_CWS", "COGS_DB", "REV-COGS_CHARTDAT", "REV-REC-MAINT_CWS",
                  "REV-REVCALC_CWS", "REV-SALES-FCAST_CWS", "REV_DB"],
    "cbm/003/a": ["COSM-BONUS_CWS", "COSM_CHARTDAT", "COSM_CWS", "COSM_DB", "DEV_CHARTDAT",
                  "DEV_CWS", "DEV_DB", "OPEX _CWS ", "OPEX-CAPEX_CHARTDAT ", "OPEX-M_CWS",
                  "OPEX-Y_DB ", "STAFFPLAN_CWS", "STAFF_CHARTDAT", "STAFF_DB"],
    "cbm/004/a": ["CAPEX _CWS ", "CAPEX-DEP_CWS ", "CAPEX-FA_CWS ", "CAPEX-FA_DB ",
                  "COGS-INVENTORY_CWS", "REV-AR_CWS"],
    "cbm/005/a": ["FIN-M-SCHEDULE_DB", "FIN-STMT-ANALYSIS_DB", "FIN-VALUE_CWS", "FIN-VALUE_DB"],
    "cbm/006/a": ["COSM-TRIPCALC_CWS", "COSM-TRIPPLAN_CWS", "STAFF_CWS"],
}

ALL_SHEETS = []
for _screen, _sheets in SHEETS_BY_SCREEN.items():
    for s in _sheets:
        if s not in ALL_SHEETS:
            ALL_SHEETS.append(s)

SHEET_TO_SCREENS = {}
for _screen, _sheets in SHEETS_BY_SCREEN.items():
    for s in _sheets:
        SHEET_TO_SCREENS.setdefault(s, []).append(_screen)


def normalize_formula(formula: str, cur_col_idx: int) -> str:
    """Replace column letters that are 'close' to the current column (i.e. likely a
    relative same-row reference walked across periods) with a placeholder, so that the
    SAME formula shape repeated across e.g. 60 monthly columns collapses to one pattern.
    This is intentionally conservative: only touches A1-style refs, keeps sheet-qualified
    refs and $ absolute refs untouched (those are much more likely genuinely distinct).
    Known limitation (see the Phase A doc §0): cross-sheet refs (SHEET!C5) are NOT
    normalized, so sheets dominated by cross-sheet pulls under-collapse — this is a
    methodology caveat documented in the report, not a silent gap."""
    def repl(m):
        row = m.group(2)
        return f"<COL>{row}"
    # relative refs like C12, AB45 (not preceded by $ and not sheet-qualified with !)
    return re.sub(r'(?<![A-Za-z$!])([A-Z]{1,3})(\d{1,5})', repl, formula)


def jsonify(v):
    if isinstance(v, (datetime, date)):
        return v.isoformat()
    return v


def scan_sheet(name, wb_f, wb_v):
    ws_f = wb_f[name]
    ws_v = wb_v[name]
    max_row = ws_f.max_row
    max_col = ws_f.max_column

    # Try to find a header row with period labels (dates or Q/M labels) in the first 6 rows.
    header_candidates = []
    for r in range(1, min(7, max_row + 1)):
        row_vals = []
        for c in range(1, max_col + 1):
            v = ws_v.cell(row=r, column=c).value
            if v is not None:
                row_vals.append((c, v))
        if row_vals:
            header_candidates.append((r, row_vals))

    rows_out = []
    for r in range(1, max_row + 1):
        # label = first non-empty cell among columns 1..3 (typical row-label columns)
        label = None
        label_col = None
        for c in range(1, min(4, max_col + 1)):
            v = ws_v.cell(row=r, column=c).value
            if v not in (None, ''):
                label = v
                label_col = c
                break
        # scan data columns (after label) for this row
        patterns = {}
        any_data = False
        for c in range(1, max_col + 1):
            if c == label_col:
                continue
            fval = ws_f.cell(row=r, column=c).value
            vval = ws_v.cell(row=r, column=c).value
            if fval is None and vval is None:
                continue
            any_data = True
            addr = f"{get_column_letter(c)}{r}"
            if isinstance(fval, str) and fval.startswith('='):
                key = ('FORMULA', normalize_formula(fval, c))
            else:
                key = ('VALUE', type(vval).__name__)
            if key not in patterns:
                patterns[key] = {
                    'count': 0,
                    'example_addr': addr,
                    'example_col': c,
                    'example_formula': fval if isinstance(fval, str) and fval.startswith('=') else None,
                    'example_value': jsonify(vval),
                }
            patterns[key]['count'] += 1
        if not any_data and label is None:
            continue
        rows_out.append({
            'row': r,
            'label': label,
            'label_addr': f"{get_column_letter(label_col)}{r}" if label_col else None,
            'patterns': [
                {'kind': k[0], 'shape': k[1], **v} for k, v in patterns.items()
            ],
        })

    return {
        'sheet': name,
        'screens': SHEET_TO_SCREENS.get(name, []),
        'max_row': max_row,
        'max_col': max_col,
        'header_candidates': [
            {'row': r, 'cells': [{'col': c, 'addr': f"{get_column_letter(c)}{r}", 'value': jsonify(v)} for c, v in vals]}
            for r, vals in header_candidates
        ],
        'rows': rows_out,
    }


def main():
    wb_f = openpyxl.load_workbook(XLSX, data_only=False)
    wb_v = openpyxl.load_workbook(XLSX, data_only=True)

    summary = []
    for name in ALL_SHEETS:
        if name not in wb_f.sheetnames:
            summary.append({'sheet': name, 'error': 'NOT FOUND in workbook.sheetnames'})
            continue
        try:
            data = scan_sheet(name, wb_f, wb_v)
        except Exception as e:
            summary.append({'sheet': name, 'error': f'{type(e).__name__}: {e}'})
            continue
        out_path = os.path.join(OUT_DIR, name.strip().replace('/', '_').replace(' ', '_') + '.json')
        with io.open(out_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
        n_formula_patterns = sum(1 for row in data['rows'] for p in row['patterns'] if p['kind'] == 'FORMULA')
        n_value_patterns = sum(1 for row in data['rows'] for p in row['patterns'] if p['kind'] == 'VALUE')
        n_formula_cells = sum(p['count'] for row in data['rows'] for p in row['patterns'] if p['kind'] == 'FORMULA')
        n_value_cells = sum(p['count'] for row in data['rows'] for p in row['patterns'] if p['kind'] == 'VALUE')
        summary.append({
            'sheet': name,
            'screens': data['screens'],
            'max_row': data['max_row'],
            'max_col': data['max_col'],
            'n_rows_with_data': len(data['rows']),
            'n_formula_cells': n_formula_cells,
            'n_value_cells': n_value_cells,
            'n_distinct_formula_patterns': n_formula_patterns,
            'n_distinct_value_patterns': n_value_patterns,
            'out_file': out_path,
        })
        print(f"OK {name!r}: rows_with_data={len(data['rows'])} formula_cells={n_formula_cells} value_cells={n_value_cells}", file=sys.stderr)

    with io.open(os.path.join(OUT_DIR, '_summary.json'), 'w', encoding='utf-8') as f:
        json.dump(summary, f, ensure_ascii=False, indent=1)
    print("DONE", file=sys.stderr)


if __name__ == '__main__':
    main()
