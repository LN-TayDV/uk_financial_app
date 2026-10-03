import xlrd, sys, os

# Redirect stdout to file
out_file = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\PART1.txt"
sys.stdout.reconfigure(encoding='utf-8')

base_path = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\damodaran"

files = [
    "wacccalc.xls",
    "levbeta.xls",
    "ratings.xls",
    "risk.xls",
    "implprem.xls",
    "dividends.xls",
    "macrodur.xls",
    "fcffst.xls",
    "fcff2st.xls",
    "fcff3st.xls",
]

with open(out_file, "w", encoding="utf-8") as fout:
    original_stdout = sys.stdout
    sys.stdout = fout

    for fname in files:
        fpath = os.path.join(base_path, fname)
        print(f"\n{'='*80}")
        print(f"=== FILE: {fname} ===")
        print(f"{'='*80}")

        try:
            wb = xlrd.open_workbook(fpath, encoding_override="cp1252")
        except Exception as e1:
            try:
                wb = xlrd.open_workbook(fpath)
            except Exception as e2:
                print(f"ERROR opening {fname}: {e1} / {e2}")
                continue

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
                else:
                    # Print empty rows too for completeness
                    print(f"R{r}: (empty)")

    sys.stdout = original_stdout

print(f"Done. Output written to: {out_file}")
