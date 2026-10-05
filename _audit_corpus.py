"""§1 CORPUS VERIFICATION — Scan all Excel workbooks, count formulas + values."""
import os, json, openpyxl, xlrd

BASE = ".claude/archive/docs/excel/damodaran"
CONV = ".claude/archive/docs/excel/damodaran/converted"

results = []

# --- .xlsx via openpyxl (both original + converted) ---
for path, label in [
    (BASE, "original"),
    (CONV, "converted"),
]:
    if not os.path.exists(path):
        continue
    for fn in sorted(os.listdir(path)):
        if not fn.endswith(('.xlsx', '.xls')):
            continue
        fp = os.path.join(path, fn)
        try:
            wb = openpyxl.load_workbook(fp, data_only=False, read_only=True)
            sheets = len(wb.sheetnames)
            formulas = 0
            for sn in wb.sheetnames:
                ws = wb[sn]
                formulas += sum(
                    1 for row in ws.iter_rows()
                    for cell in row
                    if cell.value and isinstance(cell.value, str) and cell.value.startswith('=')
                )
            # Also get values
            wb2 = openpyxl.load_workbook(fp, data_only=True, read_only=True)
            values = 0
            for sn in wb2.sheetnames:
                ws2 = wb2[sn]
                values += sum(
                    1 for row in ws2.iter_rows()
                    for cell in row
                    if cell.value is not None
                )
            results.append({
                "file": fn, "path": fp, "label": label,
                "sheets": sheets, "formulas": formulas, "values": values,
                "format": fn[-4:]
            })
            wb.close()
        except Exception as e:
            results.append({
                "file": fn, "path": fp, "label": label,
                "sheets": 0, "formulas": 0, "values": 0,
                "format": fn[-4:], "error": str(e)
            })

# --- .xls via xlrd ---
xls_files = {}
for fn in os.listdir(BASE):
    if fn.endswith('.xls') and not fn.endswith('x'):
        xls_files[fn] = os.path.join(BASE, fn)

for fn, fp in sorted(xls_files.items()):
    # skip if we have converted version already
    if any(r['file'] == fn + 'x' for r in results):
        continue
    try:
        wb = xlrd.open_workbook(fp)
        sheets = wb.nsheets
        values = sum(wb.sheet_by_index(i).nrows * wb.sheet_by_index(i).ncols
                    for i in range(sheets))
        results.append({
            "file": fn, "path": fp, "label": "original_xls",
            "sheets": sheets, "formulas": 0, "values": values,
            "format": ".xls", "method": "xlrd (formulas unavailable)"
        })
    except Exception as e:
        results.append({
            "file": fn, "path": fp, "label": "original_xls",
            "sheets": 0, "formulas": 0, "values": 0,
            "format": ".xls", "error": str(e)
        })

# Sort by file
results.sort(key=lambda x: x['file'])

# Summary
total_wb = len(results)
total_sheets = sum(r['sheets'] for r in results)
total_formulas = sum(r['formulas'] for r in results)
total_values = sum(r['values'] for r in results)

print(f"=== CORPUS SUMMARY ===")
print(f"Total workbooks: {total_wb}")
print(f"Total sheets: {total_sheets}")
print(f"Total formula cells: {total_formulas}")
print(f"Total value cells: {total_values}")
print()

# Breakdown
xlsx_count = sum(1 for r in results if r['format'] == '.xlsx')
xls_count = sum(1 for r in results if r['format'] == '.xls')
original = sum(1 for r in results if r['label'] == 'original_xls')
converted = sum(1 for r in results if r['label'] == 'converted')

print(f".xlsx: {xlsx_count}")
print(f".xls (original, no conversion): {original}")
print(f"Converted: {converted}")
print()

# Table
print(f"{'File':<35} {'Format':<6} {'Sheets':>6} {'Formulas':>8} {'Values':>8} {'Label':<15} {'Status'}")
print("-" * 100)
for r in results:
    status = r.get('error', 'OK')
    if len(status) > 30:
        status = status[:30] + "..."
    print(f"{r['file']:<35} {r['format']:<6} {r['sheets']:>6} {r['formulas']:>8} {r['values']:>8} {r['label']:<15} {status}")

# Save JSON
with open("_audit_corpus.json", "w", encoding="utf-8") as f:
    json.dump({
        "summary": {
            "total_workbooks": total_wb,
            "total_sheets": total_sheets,
            "total_formulas": total_formulas,
            "total_values": total_values,
        },
        "workbooks": results
    }, f, indent=2, ensure_ascii=False)
print(f"\nSaved: _audit_corpus.json")
