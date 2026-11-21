import xlrd
import sys
import os

BASE = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\damodaran"
OUT = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\PART3.txt"

files = [
    ("21. evavaln.xls", "evavaln.xls"),
    ("22. fcffeva.xls", "fcffeva.xls"),
    ("23. eqmult.xls", "eqmult.xls"),
    ("24. firmmult.xls", "firmmult.xls"),
    ("25. lboval.xls", "lboval.xls"),
    ("26. synergyvaluation.xls", "synergyvaluation.xls"),
    ("27. optst.xls", "optst.xls"),
    ("28. optlt.xls", "optlt.xls"),
    ("29. warrant.xls", "warrant.xls"),
]

with open(OUT, "w", encoding="utf-8") as out:
    sys.stdout = out
    sys.stdout.reconfigure(encoding='utf-8')

    for label, filename in files:
        filepath = os.path.join(BASE, filename)
        print(f"\n{'='*80}")
        print(f"=== FILE: {filename} ===")
        print(f"{'='*80}")

        wb = xlrd.open_workbook(filepath)
        print(f"SHEETS: {wb.sheet_names()}")

        for sheet_name in wb.sheet_names():
            ws = wb.sheet_by_name(sheet_name)
            print(f"\n--- SHEET: {sheet_name} ({ws.nrows}r x {ws.ncols}c) ---")
            for r in range(ws.nrows):
                row_data = []
                for c in range(ws.ncols):
                    v = ws.cell_value(r, c)
                    if v != "":
                        row_data.append(f"C{c}:{str(v)[:80]}")
                if row_data:
                    print(f"R{r}: {' | '.join(row_data)}")
            print(f"--- END SHEET: {sheet_name} ---")

        print(f"=== END FILE: {filename} ===\n")

    sys.stdout = sys.__stdout__
    print(f"Done. Output written to {OUT}")
