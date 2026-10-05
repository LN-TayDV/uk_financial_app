#!/usr/bin/env python3
"""Check formula counts in ORIGINAL .xlsx files (not converted)"""
import openpyxl, os, re

DAMO_DIR = 'C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/archive/docs/excel/damodaran'

def get_functions(formula):
    if not formula or not isinstance(formula, str):
        return []
    funcs = re.findall(r'\b([A-Z][A-Z0-9_]+)\s*\(', formula)
    seen = set()
    result = []
    for f in funcs:
        if f not in seen:
            seen.add(f)
            result.append(f)
    return result

files = [
    'capstru.xlsx',
    'fcffginzu.xlsx',
    'fcffsimpleginzu.xlsx',
    # also check the converted ones for comparison
]

all_funcs = set()
total_orig = 0
total_converted = 0

print('=== ORIGINAL .xlsx files (no data_only) ===')
for fname in files:
    fpath = os.path.join(DAMO_DIR, fname)
    if not os.path.exists(fpath):
        print(f'{fname}: NOT FOUND')
        continue
    try:
        wb = openpyxl.load_workbook(fpath, data_only=False)
    except Exception as e:
        print(f'{fname}: ERROR {e}')
        continue
    wb_funcs = set()
    wb_formulas = 0
    for sh_name in wb.sheetnames:
        sh = wb[sh_name]
        try:
            for row in sh.iter_rows():
                for cell in row:
                    if cell.value and isinstance(cell.value, str) and cell.value.startswith('='):
                        wb_formulas += 1
                        for f in get_functions(cell.value):
                            wb_funcs.add(f)
                            all_funcs.add(f)
        except Exception as e:
            pass
    total_orig += wb_formulas
    print(f'{fname}: {wb_formulas} formulas, funcs: {sorted(wb_funcs)}')
    wb.close()

print()
print('=== CONVERTED .xlsx files (no data_only) ===')
CONV_DIR = os.path.join(DAMO_DIR, 'converted')
for fname in sorted(os.listdir(CONV_DIR)):
    if not fname.endswith('.xlsx'):
        continue
    fpath = os.path.join(CONV_DIR, fname)
    try:
        wb = openpyxl.load_workbook(fpath, data_only=False)
    except Exception as e:
        print(f'{fname}: ERROR {e}')
        continue
    wb_funcs = set()
    wb_formulas = 0
    for sh_name in wb.sheetnames:
        sh = wb[sh_name]
        try:
            for row in sh.iter_rows():
                for cell in row:
                    if cell.value and isinstance(cell.value, str) and cell.value.startswith('='):
                        wb_formulas += 1
                        for f in get_functions(cell.value):
                            wb_funcs.add(f)
                            all_funcs.add(f)
        except Exception as e:
            pass
    total_converted += wb_formulas
    if wb_formulas > 0:
        print(f'{fname}: {wb_formulas} formulas, funcs: {sorted(wb_funcs)}')
    wb.close()

print()
print(f'Original .xlsx total: {total_orig}')
print(f'Converted .xlsx total: {total_converted}')
print(f'Grand total: {total_orig + total_converted}')
print(f'All unique functions: {sorted(all_funcs)}')
