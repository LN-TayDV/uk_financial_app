#!/usr/bin/env python3
"""
Label-Aware Formula Extraction v2 — FIXED

For each .xlsx file in damodaran/converted/:
  1. Build ROW LABEL MAP: col A = row labels
  2. Build COLUMN LABEL MAP: row 1 = column labels
  3. For each formula: resolve cell references → [RowLabel × ColLabel]
  4. Output JSON with full label maps + semantic formulas

Usage:
    python extract_formulas_v2.py
"""

import os, re, json, sys
from pathlib import Path

try:
    import openpyxl
except ImportError:
    print("ERROR: openpyxl not installed. Run: pip install openpyxl")
    sys.exit(1)

ROOT = Path(__file__).parent.parent.parent / ".claude" / "archive" / "docs" / "excel"
CONVERTED = ROOT / "damodaran" / "converted"
OUTPUT_DIR = ROOT / "extracted_v2"
OUTPUT_DIR.mkdir(exist_ok=True)


# ── Column helpers ─────────────────────────────────────────────────────────────

def col_to_num(col: str) -> int:
    n = 0
    for ch in col.upper():
        n = n * 26 + ord(ch) - ord('A') + 1
    return n

def num_to_col(n: int) -> str:
    s = ""
    while n:
        n, r = divmod(n - 1, 26)
        s = chr(65 + r) + s
    return s


# ── Build label map for one sheet ──────────────────────────────────────────────

def build_label_map(ws) -> dict:
    """Extract row labels (col A) and column labels (row 1)."""
    max_row = ws.max_row or 1
    max_col = ws.max_column or 1

    # Row labels: non-empty values in column A
    row_labels = {}
    for r in range(1, max_row + 1):
        v = ws.cell(row=r, column=1).value
        if v is not None and str(v).strip():
            row_labels[r] = str(v).strip()

    # Column labels: non-empty values in row 1
    col_labels = {}
    for c in range(1, max_col + 1):
        v = ws.cell(row=1, column=c).value
        if v is not None and str(v).strip():
            col_labels[c] = str(v).strip()

    return {
        "row_labels": row_labels,
        "col_labels": col_labels,
        "max_row": max_row,
        "max_col": max_col,
    }


# ── Resolve one cell reference to a label ───────────────────────────────────

def resolve_ref(ref: str, sheet: str, label_maps: dict) -> str:
    """Resolve B37 → 'Revenue × Net Income' or just 'Revenue'."""
    ref = ref.strip()
    if not ref:
        return ref

    # Remove dollar signs
    ref = ref.replace('$', '')

    # Parse: 'Sheet'!B37 or Sheet!B37 or B37
    sheet_name = None
    cell = ref

    if '!' in ref:
        sheet_part, cell = ref.rsplit('!', 1)
        sheet_name = sheet_part.strip("'")

    # Parse cell: B37
    m = re.match(r"([A-Z]+)(\d+)", cell.upper())
    if not m:
        return ref
    col_str = m.group(1)
    row_num = int(m.group(2))
    col_num = col_to_num(col_str)

    # Determine which sheet's label map
    if sheet_name:
        lm = label_maps.get(sheet_name, {})
    else:
        lm = label_maps.get(sheet, {})

    row_labels = lm.get("row_labels", {})
    col_labels = lm.get("col_labels", {})

    # Resolve column header
    col_label = col_labels.get(col_num)
    # Resolve row label
    row_label = row_labels.get(row_num)

    parts = []
    if col_label:
        parts.append(col_label)
    if row_label:
        parts.append(row_label)
    if sheet_name and sheet_name != sheet:
        parts.append(f"@{sheet_name}")

    if parts:
        return " × ".join(parts)
    return ref


# ── Resolve full formula text ────────────────────────────────────────────────

def resolve_formula(formula: str, sheet: str, label_maps: dict) -> str:
    """Resolve all cell references in a formula to labels using index scanning."""
    if not formula or not isinstance(formula, str) or not formula.startswith('='):
        return formula

    expr = formula[1:]  # strip '='
    result = []
    i = 0

    while i < len(expr):
        ch = expr[i]

        # Cross-sheet reference: 'SheetName'!ColRow or SheetName!ColRow
        if ch == "'":
            # Find closing quote
            j = i + 1
            while j < len(expr) and expr[j] != "'":
                j += 1
            if j < len(expr) - 1 and expr[j + 1] == '!':
                # Quoted sheet name
                sheet_name = expr[i + 1:j]
                k = j + 2  # skip '!'
                # Parse cell ref: optional $ then col letters then optional $ then row digits
                if k < len(expr):
                    ref_start = k
                    col_m = re.match(r"(\$?[A-Z]+)(\$?\d+)", expr[k:])
                    if col_m:
                        col_str = col_m.group(1).replace('$', '')
                        row_str = col_m.group(2).replace('$', '')
                        full_ref = f"'{sheet_name}'!{col_m.group(1)}{col_m.group(2)}"
                        label = _resolve_cross_quoted(full_ref, sheet, label_maps)
                        result.append(f"[{label}]" if label != full_ref else full_ref)
                        i = k + col_m.end()
                        continue
            # No match as cross-sheet, treat as literal
            result.append(ch)
            i += 1
            continue

        # Unquoted cross-sheet: Name!ColRow (starts with letter/underscore, contains !)
        if ch.isalpha() or ch == '_':
            # Check if this is a cross-sheet ref: read until !
            j = i
            while j < len(expr) and (expr[j].isalnum() or expr[j] in '_ .'):
                j += 1
            if j < len(expr) and expr[j] == '!':
                sheet_name = expr[i:j]
                k = j + 1
                col_m = re.match(r"(\$?[A-Z]+)(\$?\d+)", expr[k:])
                if col_m:
                    col_str = col_m.group(1).replace('$', '')
                    row_str = col_m.group(2).replace('$', '')
                    full_ref = f"{sheet_name}!{col_m.group(1)}{col_m.group(2)}"
                    label = _resolve_cross_unquoted(full_ref, sheet, label_maps)
                    result.append(f"[{label}]" if label != full_ref else full_ref)
                    i = k + col_m.end()
                    continue
            # No ! found, fall through to bare ref
            # fall through

        # Bare cell reference: $Col$Row or ColRow (starts with letter)
        if ch.isalpha():
            # Check for absolute $Col$Row
            has_dollar = False
            col_start = i
            if ch == '$':
                has_dollar = True
                col_start += 1
            # Read column letters
            j = col_start
            while j < len(expr) and expr[j].isalpha():
                j += 1
            col_str = expr[col_start:j]
            # Read optional absolute row
            row_start = j
            if j < len(expr) and expr[j] == '$':
                row_start = j + 1
                has_dollar = True
                j += 1
            # Read row digits
            k = row_start
            while k < len(expr) and expr[k].isdigit():
                k += 1
            row_str = expr[row_start:k]
            full_ref = expr[i:k]
            if col_str and row_str and col_str.isalpha() and col_str.isupper():
                label = _resolve_bare(full_ref, sheet, label_maps)
                result.append(f"[{label}]" if label != full_ref else full_ref)
                i = k
                continue
            # Not a valid cell ref, treat as identifier
            result.append(ch)
            i += 1
            continue

        # Skip dollar sign that wasn't part of a ref
        if ch == '$':
            # Check if followed by a valid col+row
            j = i + 1
            while j < len(expr) and expr[j].isalpha():
                j += 1
            k = j
            if k < len(expr) and expr[k] == '$':
                k += 1
            while k < len(expr) and expr[k].isdigit():
                k += 1
            if k > j and k > i + 1:
                # This was a $Col$Row pattern starting with $
                full_ref = expr[i:k]
                label = _resolve_bare(full_ref, sheet, label_maps)
                result.append(f"[{label}]" if label != full_ref else full_ref)
                i = k
                continue
            result.append(ch)
            i += 1
            continue

        # Everything else: copy literally
        result.append(ch)
        i += 1

    return "=" + "".join(result)


def _resolve_cross_quoted(ref: str, sheet: str, label_maps: dict) -> str:
    """Handle 'Sheet'!ColRow"""
    ref = ref.replace('$', '')
    m = re.match(r"'([^']+)'!([A-Z]+)(\d+)", ref)
    if not m:
        return ref
    sname = m.group(1)
    col_str = m.group(2)
    row_num = int(m.group(3))
    col_num = col_to_num(col_str)

    lm = label_maps.get(sname, {})
    row_labels = lm.get("row_labels", {})
    col_labels = lm.get("col_labels", {})

    parts = []
    cl = col_labels.get(col_num)
    rl = row_labels.get(row_num)
    if cl:
        parts.append(cl)
    if rl:
        parts.append(rl)
    if parts:
        parts.append(f"@{sname}")
        return " × ".join(parts)
    return ref


def _resolve_cross_unquoted(ref: str, sheet: str, label_maps: dict) -> str:
    """Handle SheetName!ColRow (unquoted, no spaces)"""
    ref = ref.replace('$', '')
    m = re.match(r"([A-Za-z_][A-Za-z0-9_ .]*)!([A-Z]+)(\d+)", ref)
    if not m:
        return ref
    sname = m.group(1).strip()
    col_str = m.group(2)
    row_num = int(m.group(3))
    col_num = col_to_num(col_str)

    lm = label_maps.get(sname, {})
    row_labels = lm.get("row_labels", {})
    col_labels = lm.get("col_labels", {})

    parts = []
    cl = col_labels.get(col_num)
    rl = row_labels.get(row_num)
    if cl:
        parts.append(cl)
    if rl:
        parts.append(rl)
    if parts:
        parts.append(f"@{sname}")
        return " × ".join(parts)
    return ref


def _resolve_bare(ref: str, sheet: str, label_maps: dict) -> str:
    """Handle ColRow (bare reference)"""
    ref = ref.replace('$', '')
    m = re.match(r"([A-Z]+)(\d+)", ref)
    if not m:
        return ref
    col_str = m.group(1)
    row_num = int(m.group(2))
    col_num = col_to_num(col_str)

    lm = label_maps.get(sheet, {})
    row_labels = lm.get("row_labels", {})
    col_labels = lm.get("col_labels", {})

    parts = []
    cl = col_labels.get(col_num)
    rl = row_labels.get(row_num)
    if cl:
        parts.append(cl)
    if rl:
        parts.append(rl)
    if parts:
        return " × ".join(parts)
    return ref


# ── Extract one workbook ──────────────────────────────────────────────────────

def extract_workbook(path: Path) -> dict:
    name = path.stem

    try:
        wb = openpyxl.load_workbook(path, data_only=False)
    except Exception as e:
        return dict(file=name, type="xlsx", error=str(e),
                    sheets=[], total_formulas=0, total_semantic=0)

    # Pass 1: build label maps for all sheets
    label_maps = {}
    for ws_name in wb.sheetnames:
        label_maps[ws_name] = build_label_map(wb[ws_name])

    # Pass 2: extract formulas
    sheets_data = []
    for ws_name in wb.sheetnames:
        ws = wb[ws_name]
        lm = label_maps[ws_name]

        formulas = []
        semantic_list = []

        for row in ws.iter_rows():
            for cell in row:
                val = cell.value
                if val is None:
                    continue

                addr = cell.coordinate

                if isinstance(val, str) and val.startswith('='):
                    sem = resolve_formula(val, ws_name, label_maps)
                    formulas.append({"cell": addr, "formula": val, "semantic": sem})
                    if sem != val:
                        semantic_list.append({"cell": addr, "semantic": sem})

        sheets_data.append({
            "sheet": ws_name,
            "label_map": {
                "row_label_col": 1,
                "header_row": 1,
                "row_labels": lm["row_labels"],
                "col_labels": lm["col_labels"],
                "row_label_count": len(lm["row_labels"]),
                "col_label_count": len(lm["col_labels"]),
            },
            "formulas": formulas,
            "semantic_formulas": semantic_list,
            "formula_count": len(formulas),
            "semantic_count": len(semantic_list),
        })

    wb.close()
    return dict(
        file=name, type="xlsx",
        sheets=sheets_data,
        total_formulas=sum(s["formula_count"] for s in sheets_data),
        total_semantic=sum(s["semantic_count"] for s in sheets_data),
    )


# ── Main ──────────────────────────────────────────────────────────────────────

def main():
    sys.stdout.reconfigure(encoding="utf-8")
    files = sorted(CONVERTED.glob("*.xlsx"))
    print(f"Found {len(files)} .xlsx files")
    print()

    results = []
    totals = {"files": 0, "sheets": 0, "formulas": 0, "semantic": 0}

    for p in files:
        sys.stdout.write(f"  {p.stem:30s} ... ")
        sys.stdout.flush()
        r = extract_workbook(p)
        out = OUTPUT_DIR / f"{r['file']}.json"
        with open(out, "w", encoding="utf-8") as f:
            json.dump(r, f, ensure_ascii=False, indent=2)
        n_sheets = len(r["sheets"])
        n_form = r["total_formulas"]
        n_sem = r["total_semantic"]
        sys.stdout.write(f"sheets={n_sheets} formulas={n_form} semantic={n_sem}\n")
        sys.stdout.flush()
        results.append({
            "file": r["file"], "sheets": n_sheets,
            "formulas": n_form, "semantic": n_sem,
            "error": r.get("error"),
        })
        totals["files"] += 1
        totals["sheets"] += n_sheets
        totals["formulas"] += n_form
        totals["semantic"] += n_sem

    # Summary
    summary = dict(**totals, output_dir=str(OUTPUT_DIR))
    with open(OUTPUT_DIR / "_summary_v2.json", "w", encoding="utf-8") as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)

    print()
    print(f"Files:       {totals['files']}")
    print(f"Sheets:      {totals['sheets']}")
    print(f"Formulas:    {totals['formulas']}")
    print(f"Semantic:    {totals['semantic']}")
    print(f"Output:      {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
