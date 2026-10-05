import xlrd, json, os, sys

xls_path = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\damodaran\macrodur.xls"

wb = xlrd.open_workbook(xls_path)
print(f"Workbook: macrodur.xls")
print(f"Sheets: {[s.name for s in wb.sheets()]}")
print()

for sheet in wb.sheets():
    print(f"\n{'='*120}")
    print(f"SHEET: {sheet.name}")
    print(f"Dimensions: {sheet.nrows} rows x {sheet.ncols} cols")
    print(f"{'='*120}")

    # Collect ALL non-empty cells
    cells = {}
    empty_count = 0
    for r in range(sheet.nrows):
        for c in range(sheet.ncols):
            val = sheet.cell_value(r, c)
            ctype = sheet.cell_type(r, c)
            addr = xlrd.colname(c) + str(r + 1)
            type_names = ['empty', 'text', 'number', 'date', 'bool', 'error', 'blank']
            type_name = type_names[ctype] if ctype < len(type_names) else 'unknown'
            if val != '' and val != 0.0:
                cells[addr] = {'v': val, 't': type_name}
            else:
                empty_count += 1

    print(f"Total cells: {sheet.nrows * sheet.ncols} | Non-empty: {len(cells)} | Empty/zero: {empty_count}")

    # Classify cells
    def classify(addr, value, vtype, sheet_name):
        s = sheet_name.lower()
        if vtype == 'text':
            upper = str(value).upper()
            if any(kw in upper for kw in ['INPUT', 'ENTER', 'ASSUMPTION', 'PARAMETER', 'USER', 'SELECT']):
                return 'INPUT'
            if any(kw in upper for kw in ['OUTPUT', 'DURATION', 'SLOPE', 'SENSITIVITY', 'CYCLICAL']):
                return 'FINANCIAL_OUTPUT'
            return 'REFERENCE_DATA'
        if vtype in ('number', 'date', 'bool'):
            # Check row/col position for heuristics
            col = ''.join(c for c in addr if c.isalpha())
            row = int(''.join(c for c in addr if c.isdigit()))
            if sheet_name == 'Inputs for top down':
                if col in ('E', 'B', 'C', 'D') and row >= 6:
                    return 'INPUT'
            if sheet_name == 'Duration Calculator':
                if col in ('C', 'D') and row <= 10:
                    return 'FINANCIAL_OUTPUT'
            if sheet_name == 'Bottom up Estimator':
                if col in ('D', 'E', 'F', 'G') and row >= 7:
                    return 'FINANCIAL_OUTPUT'
                if col in ('A', 'B', 'C') and row >= 7:
                    return 'INPUT'
            return 'REFERENCE_DATA'
        return 'REFERENCE_DATA'

    # Print header
    print(f"\n{'ADDR':<8} {'TYPE':<10} {'CLASSIFICATION':<20} {'VALUE'}")
    print("-" * 120)

    # Sort by row then column
    def sort_key(item):
        addr = item[0]
        col = ''.join(c for c in addr if c.isalpha())
        row = int(''.join(c for c in addr if c.isdigit()))
        col_num = 0
        for ch in col:
            col_num = col_num * 26 + (ord(ch) - ord('A') + 1)
        return (row, col_num)

    for addr, props in sorted(cells.items(), key=sort_key):
        value = props['v']
        vtype = props['t']
        cls = classify(addr, value, vtype, sheet.name)
        val_str = repr(value) if not isinstance(value, (int, float)) else str(value)
        print(f"{addr:<8} {vtype:<10} {cls:<20} {val_str[:100]}")

    # Summary
    counts = {'INPUT': 0, 'REFERENCE_DATA': 0, 'FINANCIAL_OUTPUT': 0}
    for addr, props in cells.items():
        cls = classify(addr, props['v'], props['t'], sheet.name)
        if cls in counts:
            counts[cls] += 1
    print(f"\n--- Classification Summary ---")
    for k, v in counts.items():
        print(f"  {k}: {v}")

wb.release_resources()
print(f"\n{'='*120}")
print("DONE")
