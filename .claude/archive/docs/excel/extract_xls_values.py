import xlrd, json, os
from pathlib import Path

base = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel"

# Re-extract batch 1: fcffgen, fcffneg, fcffst, fcff2st, fcff3st, fcfe2st, fcfe3st, fcfest, fcfeginzu
xls_files = [
    (f"{base}/damodaran/fcffgen.xls", "damodaran/fcffgen"),
    (f"{base}/damodaran/fcffneg.xls", "damodaran/fcffneg"),
    (f"{base}/damodaran/fcffst.xls", "damodaran/fcffst"),
    (f"{base}/damodaran/fcff2st.xls", "damodaran/fcff2st"),
    (f"{base}/damodaran/fcff3st.xls", "damodaran/fcff3st"),
    (f"{base}/damodaran/fcfe2st.xls", "damodaran/fcfe2st"),
    (f"{base}/damodaran/fcfe3st.xls", "damodaran/fcfe3st"),
    (f"{base}/damodaran/fcfest.xls", "damodaran/fcfest"),
    (f"{base}/damodaran/fcfeginzu.xls", "damodaran/fcfeginzu"),
]

out_base = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\extracted\xls_values"

total = 0
for xls_path, name in xls_files:
    if not os.path.exists(xls_path):
        print(f"SKIP (not found): {xls_path}")
        continue

    try:
        wb = xlrd.open_workbook(xls_path)
        sheets_out = []

        for sheet in wb.sheets():
            if sheet.nrows == 0 and sheet.ncols == 0:
                continue  # Skip empty sheets

            # Collect cell values
            cells = {}
            for r in range(sheet.nrows):
                for c in range(sheet.ncols):
                    val = sheet.cell_value(r, c)
                    ctype = sheet.cell_type(r, c)
                    if val != '' and val != 0.0:
                        addr = xlrd.colname(c) + str(r+1)
                        type_name = ['empty', 'text', 'number', 'date', 'bool', 'error', 'blank'][ctype]
                        cells[addr] = {'v': str(val)[:200], 't': type_name}

            sheets_out.append({
                'sheet': sheet.name,
                'nrows': sheet.nrows,
                'ncols': sheet.ncols,
                'cells_count': len(cells),
                'sample': list(cells.items()),  # no limit
            })

        wb.release_resources()

        # Save per-sheet JSON
        for s in sheets_out:
            sheet_name = s['sheet'].replace(' ', '_').replace('/', '_')
            out_path = f"{out_base}/{name}_{sheet_name}.json"
            Path(out_path).parent.mkdir(parents=True, exist_ok=True)
            with open(out_path, 'w', encoding='utf-8') as f:
                json.dump(s, f, ensure_ascii=False, indent=2)

        print(f"OK: {name} -> {len(sheets_out)} sheets, {sum(s['cells_count'] for s in sheets_out)} cells")
        total += 1

    except Exception as e:
        print(f"ERROR: {name}: {e}")

print(f"\nTOTAL: {total} workbooks processed")
