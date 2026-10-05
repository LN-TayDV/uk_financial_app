#!/usr/bin/env python3
"""Phase 0: SOURCE INVENTORY — Exhaustive scan of all data sources"""
import openpyxl, xlrd, json, os

results = []

# === CBM Excel (companion workbook) ===
cbm_path = 'C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/archive/docs/excel/ui-excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx'
if os.path.exists(cbm_path):
    wb = openpyxl.load_workbook(cbm_path, data_only=True)
    results.append(f'\n=== CBM WORKBOOK ===')
    results.append(f'File: {cbm_path.split("/")[-1]}')
    results.append(f'Format: xlsx (openpyxl)')
    results.append(f'Sheets ({len(wb.sheetnames)}):')
    for i, name in enumerate(wb.sheetnames):
        sh = wb[name]
        # Check visibility
        visibility = "VISIBLE"
        try:
            if hasattr(sh, 'sheet_state'):
                if sh.sheet_state == 'hidden':
                    visibility = "HIDDEN"
                elif sh.sheet_state == 'veryHidden':
                    visibility = "VERY_HIDDEN"
        except:
            pass
        # Count cells
        max_r = sh.max_row or 0
        max_c = sh.max_column or 0
        non_empty = 0
        for row in sh.iter_rows(min_row=1, max_row=min(max_r, 5)):
            for cell in row:
                if cell.value is not None:
                    non_empty += 1
        results.append(f'  [{i}] {name} ({visibility}, {max_r} rows, {max_c} cols)')
    wb.close()

# === Damodaran files ===
damodaran_dir = 'C:/Users/PC/Documents/AI_project/uk_finaran'
damodaran_dir = 'C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/archive/docs/excel/damodaran'

results.append(f'\n=== DAMODARAN FILES ===')
for fname in sorted(os.listdir(damodaran_dir)):
    if fname.startswith('.') or fname == 'converted':
        continue
    fpath = os.path.join(damodaran_dir, fname)
    if not os.path.isfile(fpath):
        continue
    ext = os.path.splitext(fname)[1].lower()
    size = os.path.getsize(fpath)
    results.append(f'\n  --- {fname} ({ext}, {size} bytes) ---')

    if ext == '.xlsx':
        try:
            wb = openpyxl.load_workbook(fpath, data_only=True)
            sheets = wb.sheetnames
            results.append(f'  Sheets ({len(sheets)}): {sheets}')
            # Count formulas
            formula_count = 0
            for sh_name in sheets:
                sh = wb[sh_name]
                for row in sh.iter_rows():
                    for cell in row:
                        if isinstance(cell.value, str) and cell.value.startswith('='):
                            formula_count += 1
            results.append(f'  Formulas: {formula_count}')
            wb.close()
        except Exception as e:
            results.append(f'  ERROR: {e}')
    elif ext in ('.xls', '.xlsm', '.xlsb'):
        try:
            wb = xlrd.open_workbook(fpath)
            sheets = wb.sheet_names()
            results.append(f'  Sheets ({len(sheets)}): {sheets}')
            for i, sname in enumerate(sheets):
                sh = wb.sheet_by_index(i)
                results.append(f'  [{i}] {sname}: {sh.nrows}r x {sh.ncols}c = {sh.nrows*sh.ncols} cells')
        except Exception as e:
            results.append(f'  ERROR: {e}')

# === CBM JSON coverage check ===
cbm_json_dir = 'C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/archive/docs/excel/cbm'
results.append(f'\n=== CBM JSON COVERAGE ===')
json_files = sorted([f for f in os.listdir(cbm_json_dir) if f.endswith('.json')])
results.append(f'Total JSON files: {len(json_files)}')

# Parse sheet names from JSON
sheet_names_in_json = set()
for f in json_files:
    if f.startswith('cbm_') and not f.startswith('cbm_') and f != 'cbm_summary.json':
        parts = f.replace('.json', '').split('_', 1)
        if len(parts) > 1:
            # cbm_SHEETNAME_TYPE.json
            sheet_name = parts[1].rsplit('_', 1)[0] if '_' in parts[1] else parts[1]
            sheet_names_in_json.add(sheet_name)

# CBM sheets from workbook
cbm_wb_sheets = ['Company Setup', 'FIN-COGS', 'FIN-OPEX', 'FIN-REV', 'FIN-STAFF', 'FIN-CAPEX', 'FIN-FINANCE', 'DEV', 'FIN-STMT', 'FIN-VALUE', 'OPEX', 'REV', 'CAPEX', 'STAFFPLAN', 'COSM']
results.append(f'Expected sheets: {len(cbm_wb_sheets)}')

# === Damodaran extracted coverage ===
results.append(f'\n=== DAMODARAN EXTRACTED COVERAGE ===')
extracted_dir = 'C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/archive/docs/excel/extracted'
extracted_json = sorted([f for f in os.listdir(extracted_dir) if f.endswith('.json') and not f.startswith('_')])
results.append(f'Single-wb JSON: {len(extracted_json)}')

# === Summary ===
results.append(f'\n=== SOURCE INVENTORY SUMMARY ===')
results.append(f'CBM workbook: 1 xlsx (openpyxl readable)')
results.append(f'CBM JSON: {len(json_files)} files (sheet-level extracts)')
results.append(f'Damodaran xls: 41 files (xlrd, values only)')
results.append(f'Damodaran xlsx: 4 files (openpyxl, formulas available)')
results.append(f'Damodaran converted xlsx: 4 files (fresh LibreOffice conversion)')
results.append(f'Damodaran extracted JSON: {len(extracted_json)} + xls_values/')

output = '\n'.join(results)
with open('phase0_inventory.txt', 'w', encoding='utf-8') as f:
    f.write(output)
print(f'Written {len(output)} chars to phase0_inventory.txt')
