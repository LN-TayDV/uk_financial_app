#!/usr/bin/env python3
"""
Label-Aware Excel Extraction v3 — Dynamic label-column detection
==============================================================
Trước mỗi sheet: scan rows 1-15 để tìm cột chứa labels (text ending with '=').
Không hardcode col A. Tự detect.

Usage:
  python re_extract.py [file.xlsx] [file2.xlsx] ...
  python re_extract.py --all    # re-extract all files
  python re_extract.py --check  # audit quality only (no write)
"""

import os, sys, json, re
import openpyxl
from pathlib import Path

# Fix Windows Unicode output
import io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

# Absolute path: extracted_v2 and damodaran/converted are siblings under excel/
OUT_DIR = Path(__file__).resolve().parent
_base = OUT_DIR  # extracted_v2/
# _base is extracted_v2/. Go up to excel/, then down to damodaran/converted
_dam_base = _base.parent / 'damodaran' / 'converted'  # excel/damodaran/converted

# Files that need re-extraction
REDO_FILES = [
    "ddmst", "ddm2st", "ddm3st",
    "fcfe2st", "fcfe3st",
    "fcffst", "fcff2st", "fcffneg",
    "fcffgen",
]

# All 37 files in priority order
ALL_FILES = sorted([
    "wacccalc", "macrodur", "capstruo",
    "fcffginzulambda", "fcffgen", "fcffeva",
    "fcff2st", "fcff3st", "fcffst",
    "fcfe2st", "fcfe3st",
    "ddmst", "ddm2st", "ddm3st",
    "fcffneg",
    "dividends", "ratings", "lboval",
    "flexval", "evavaln", "capbudg",
    "synergyvaluation", "risk",
    "levbeta", "optlt", "optst",
    "eqmult", "firmmult", "natres",
    "implprem", "project", "delay",
    "expand", "warrant", "equity", "abandon",
])


def find_label_columns(ws, max_scan=80):
    """
    Tìm cột chứa labels trong sheet.
    Heuristic: scan rows 1-80 để tìm cell text ending with '=' (VD: "Revenue =").
    Label column = column có ≥2 cells ending with '='.
    """
    label_col = None
    for col in range(1, min(ws.max_column + 1, 6)):
        count = 0
        label_rows = []
        for row in range(1, max_scan + 1):
            v = ws.cell(row=row, column=col).value
            if v and isinstance(v, str):
                stripped = v.strip()
                # Label: ends with '='
                # Reject if: looks like a number, formula, or parenthetical note
                if stripped.endswith('=') and len(stripped) > 3:
                    # Reject: parenthetical notes like "(in currency)" or "(Yes or No)"
                    if stripped.startswith('(') and stripped.endswith(')'):
                        continue
                    count += 1
                    label_rows.append(row)
        if count >= 2:
            label_col = col
            break

    if label_col is None:
        # Fallback: col A (Damodaran default)
        label_col = 1

    return label_col


def extract_row_labels(ws, label_col):
    """Extract row labels from the detected label column."""
    labels = {}
    for row in range(1, ws.max_row + 1):
        v = ws.cell(row=row, column=label_col).value
        if v and isinstance(v, str) and v.strip():
            labels[str(row)] = v.strip()
    return labels


def extract_formulas(ws, label_col, row_labels):
    """
    Extract all formula cells and resolve to semantic formulas.
    Traces each cell reference back to its row label.
    """
    formulas = []
    formula_pattern = re.compile(r'^=')

    for row in range(1, ws.max_row + 1):
        for col in range(1, ws.max_column + 1):
            cell = ws.cell(row=row, column=col)
            v = cell.value
            if v is None:
                continue
            if not isinstance(v, str) or not formula_pattern.match(v):
                continue

            formula = v
            semantic = resolve_formula(formula, ws, label_col, row_labels)
            formulas.append({
                "cell": cell.coordinate,
                "formula": formula,
                "semantic": semantic
            })

    return formulas


def resolve_formula(formula, ws, label_col, row_labels):
    """
    Resolve all cell references in a formula to their labels.
    VD: =D39*(1+D42)/(D41-D42)
      → =[Current Dividends per share =]*(1+[Expected Growth rate =])/([Cost of Equity =]-[Expected Growth rate =])
    """
    # Find all cell references (A1, B2, AA123, etc.)
    # Handle both relative and absolute refs
    cell_refs = re.findall(r'\$?([A-Z]+)\$?(\d+)', formula)

    semantic = formula
    for col_letter, row_num in cell_refs:
        cell_ref = f"{col_letter}{row_num}"
        label = row_labels.get(str(row_num), None)
        if label:
            # Replace the cell reference with [label]
            # Use word boundary to avoid partial matches
            pattern = r'(?<![A-Z\$])' + re.escape(cell_ref) + r'(?!\d|[A-Z])'
            replacement = f"[{label}]"
            semantic = re.sub(pattern, replacement, semantic)
        else:
            # Try to find label in same row, different column
            label_in_row = row_labels.get(str(row_num))
            if label_in_row:
                pattern = r'(?<![A-Z\$])' + re.escape(cell_ref) + r'(?!\d|[A-Z])'
                semantic = re.sub(pattern, f"[Row{row_num}]", semantic)

    return semantic


def extract_sheet(ws, label_col=None):
    """Extract labels and formulas from a single sheet."""
    if label_col is None:
        label_col = find_label_columns(ws)

    row_labels = extract_row_labels(ws, label_col)
    formulas = extract_formulas(ws, label_col, row_labels)

    return {
        "sheet": ws.title,
        "label_map": {
            "row_label_col": label_col,
            "row_labels": row_labels,
            "row_label_count": len(row_labels)
        },
        "formulas": formulas
    }


def extract_file(filepath, out_path=None):
    """Extract all sheets from an Excel file."""
    fname = os.path.basename(filepath)
    base = os.path.splitext(fname)[0]

    try:
        wb = openpyxl.load_workbook(filepath, data_only=False)
    except Exception as e:
        return {"file": base, "error": str(e), "sheets": []}

    sheets_data = []
    for ws in wb.worksheets:
        sheet_data = extract_sheet(ws)
        sheets_data.append(sheet_data)

    result = {
        "file": base,
        "type": "xlsx" if fname.endswith('.xlsx') else "xls",
        "sheets": sheets_data,
        "total_formulas": sum(len(s['formulas']) for s in sheets_data),
        "total_labels": sum(s['label_map']['row_label_count'] for s in sheets_data)
    }

    if out_path:
        with open(out_path, 'w', encoding='utf-8') as f:
            json.dump(result, f, ensure_ascii=False, indent=2)

    return result


def audit_file(filepath):
    """Audit a single file without writing."""
    base = os.path.basename(filepath).replace('.xlsx','').replace('.xls','')
    out_path = OUT_DIR / f"{base}.json"

    if not out_path.exists():
        return (base, 'NOT_FOUND', 0, 0, 0, 0)

    with open(out_path) as f:
        d = json.load(f)

    total_f = sum(len(s['formulas']) for s in d['sheets'])
    total_l = sum(s['label_map']['row_label_count'] for s in d['sheets'])
    ratio = (total_l / total_f * 100) if total_f > 0 else 0

    # Count labeled formulas
    labeled_f = 0
    for sheet in d['sheets']:
        for f_item in sheet['formulas']:
            sem = f_item.get('semantic', '')
            if '[' in sem:
                labeled_f += 1

    return (base, 'OK' if ratio >= 10 else 'LOW', total_f, total_l, labeled_f, ratio)


def main():
    # extracted_v2/ and damodaran/ are siblings under excel/
    base_dir = _dam_base

    if '--check' in sys.argv:
        print("=== AUDIT: Label Resolution Quality ===")
        print(f"{'FILE':22s} {'STATUS':8s} {'FORMULAS':8s} {'LABELS':6s} {'LABELED':8s} {'LABEL%':7s}")
        print("-" * 70)
        for fname in sorted(ALL_FILES):
            fp = base_dir / f"{fname}.xlsx"
            if not fp.exists():
                fp = base_dir / f"{fname}.xls"
            base, status, formulas, labels, labeled, ratio = audit_file(str(fp))
            flag = ' [LOW]' if status == 'LOW' else ''
            print(f"{base:22s} {status:8s} {formulas:8d} {labels:6d} {labeled:8d} {ratio:6.1f}%{flag}")
        return

    targets = []
    if '--all' in sys.argv:
        targets = [base_dir / f"{f}.xlsx" for f in ALL_FILES]
    elif len(sys.argv) > 1:
        targets = []
        for p in sys.argv[1:]:
            fp = base_dir / p
            if not fp.exists():
                fp = base_dir / f"{p}.xlsx"
            targets.append(fp)
    else:
        targets = [base_dir / f"{f}.xlsx" for f in REDO_FILES]

    print(f"Extracting {len(targets)} file(s)...")
    for fp in targets:
        if not fp.exists():
            # Try .xls
            alt = fp.with_suffix('.xls')
            if alt.exists():
                fp = alt
        if not fp.exists():
            print(f"  SKIP {fp.name}: not found")
            continue

        print(f"  Extracting {fp.name}...")
        base = fp.stem.replace('.xlsx', '').replace('.xls', '')
        out_path = OUT_DIR / f"{base}.json"
        result = extract_file(str(fp), str(out_path))

        if result.get('error'):
            print(f"    ERROR: {result['error']}")
        else:
            n_f = result['total_formulas']
            n_l = result['total_labels']
            ratio = (n_l / n_f * 100) if n_f > 0 else 0
            print(f"    -> {n_f} formulas, {n_l} labels, {ratio:.1f}%")

            update_summary()


def update_summary():
    """Update the _all.json summary."""
    files_data = []
    all_labels = set()
    for fname in sorted(ALL_FILES):
        fp = OUT_DIR / f"{fname}.json"
        if not fp.exists():
            continue
        with open(fp) as f:
            d = json.load(f)
        n_f = sum(len(s['formulas']) for s in d['sheets'])
        n_l = sum(s['label_map']['row_label_count'] for s in d['sheets'])
        for sheet in d['sheets']:
            for lbl in sheet['label_map']['row_labels'].values():
                all_labels.add(lbl)
        files_data.append({
            "file": fname,
            "sheets": len(d['sheets']),
            "formulas": n_f,
            "semantic": n_l,
            "error": d.get('error')
        })

    total_f = sum(x['formulas'] for x in files_data)
    total_l = sum(x['semantic'] for x in files_data)

    summary = {
        "files": len(files_data),
        "sheets": sum(x['sheets'] for x in files_data),
        "formulas": total_f,
        "semantic": total_l,
        "unique_labels": len(all_labels),
        "output_dir": str(OUT_DIR),
        "files": files_data
    }

    with open(OUT_DIR / "_all.json", 'w', encoding='utf-8') as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)


if __name__ == '__main__':
    main()
