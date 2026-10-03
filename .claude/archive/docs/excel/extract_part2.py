import xlrd
import sys

sys.stdout.reconfigure(encoding='utf-8')

files = [
    "fcffgen.xls",
    "fcffginzulambda.xls",
    "fcffneg.xls",
    "fcfest.xls",
    "fcfe2st.xls",
    "fcfe3st.xls",
    "fcfeginzu.xls",
    "ddmst.xls",
    "ddm2st.xls",
    "ddm3st.xls",
]

base = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\damodaran"
output_path = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\PART2.txt"

out = open(output_path, "w", encoding="utf-8", buffering=1)

for fname in files:
    full_path = f"{base}\\{fname}"
    out.write(f"\n{'='*80}\n")
    out.write(f"=== FILE: {fname} ===\n")
    try:
        wb = xlrd.open_workbook(full_path)
        out.write(f"SHEETS: {wb.sheet_names()}\n")
        for sheet_name in wb.sheet_names():
            ws = wb.sheet_by_name(sheet_name)
            out.write(f"\n--- SHEET: {sheet_name} ({ws.nrows}r x {ws.ncols}c) ---\n")
            for r in range(ws.nrows):
                row_data = []
                for c in range(ws.ncols):
                    v = ws.cell_value(r, c)
                    if v != "":
                        row_data.append(f"C{c}:{str(v)[:80]}")
                if row_data:
                    out.write(f"R{r}: {' | '.join(row_data)}\n")
            out.write(f"--- END SHEET: {sheet_name} ---\n")
        wb.release()
    except Exception as e:
        out.write(f"ERROR: {e}\n")
    out.write(f"{'='*80}\n")

out.close()
print(f"Done. Output written to {output_path}")
