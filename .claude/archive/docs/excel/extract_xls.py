import xlrd
import sys

sys.stdout.reconfigure(encoding='utf-8')

base = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\damodaran"
output_path = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\PART4.txt"

files = [
    "expand.xls",
    "delay.xls",
    "abandon.xls",
    "flexval.xls",
    "equity.xls",
    "natres.xls",
    "project.xls",
    "capbudg.xls",
    "capstruo.xls",
]

with open(output_path, "w", encoding="utf-8") as out:
    for fname in files:
        fpath = f"{base}\\{fname}"
        out.write(f"\n{'='*60}\n")
        out.write(f"=== FILE: {fname} ===\n")
        try:
            wb = xlrd.open_workbook(fpath)
            out.write(f"SHEETS: {wb.sheet_names()}\n")
            for sheet_name in wb.sheet_names():
                ws = wb.sheet_by_name(sheet_name)
                out.write(f"\n--- SHEET: {sheet_name} ({ws.nrows}r x {ws.ncols}c) ---\n")
                for r in range(ws.nrows):
                    row_data = []
                    for c in range(ws.ncols):
                        v = ws.cell_value(r, c)
                        if v != "":
                            row_data.append(f"C{c}:{str(v)[:120]}")
                    if row_data:
                        out.write(f"R{r}: {' | '.join(row_data)}\n")
        except Exception as e:
            out.write(f"ERROR: {e}\n")

print(f"Done. Output written to {output_path}")
