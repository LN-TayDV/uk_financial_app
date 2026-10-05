"""§3 WACC CHAIN DEEP AUDIT — Trace WACC chain from Excel."""
import openpyxl

def get_formula(ws, cell):
    """Get formula from cell."""
    c = ws[cell] if isinstance(cell, str) else cell
    if c.value and isinstance(c.value, str) and c.value.startswith('='):
        return c.value
    return None

def get_value(ws, cell):
    """Get cached value from cell."""
    return ws[cell].value

# === CAPSTRU.XLSX WACC CHAIN ===
print("=== CAPSTRU.XLSX WACC CHAIN ===")
fp = ".claude/archive/docs/excel/damodaran/capstru.xlsx"
wb = openpyxl.load_workbook(fp, data_only=False)

# Get cached values
wb_val = openpyxl.load_workbook(fp, data_only=True)

target_sheet = "Optimal CS Worksheet"
ws = wb[target_sheet]
ws_val = wb_val[target_sheet]

# Known WACC chain cells (from step1_gap_research)
# D7: ICR = EBIT/Interest
# D8: Rating
# D9: Spread
# D10: Kd
# D11: Kd_AT
# C19: WACC
# B50: Hamada beta
# C20: Equity Value

chain_cells = {
    'B46': 'D/E ratio',
    'B47': 'Tax rate',
    'B48': 'Beta levered (observed)',
    'B49': 'Beta unlevered',
    'B50': 'Hamada formula',
    'D7': 'ICR',
    'D8': 'Rating',
    'D9': 'Spread',
    'D10': 'Kd (pre-tax)',
    'D11': 'Kd_AT (after-tax)',
    'C19': 'WACC',
    'C20': 'Equity Value',
    'C15': 'MV Debt',
    'C16': 'MV Equity',
    'C17': 'MV Total',
    'C18': 'Debt%',
    'C22': 'Ke (CAPM)',
    'C23': 'ERP',
    'C24': 'Risk Free Rate',
    'C25': 'Country Risk Premium',
}

print(f"\nSheet: {target_sheet}")
print(f"{'Cell':<6} {'Label':<30} {'Formula':<40} {'Value'}")
print("-" * 100)
for cell, label in sorted(chain_cells.items()):
    formula = get_formula(ws, cell)
    value = get_value(ws_val, cell)
    fstr = formula if formula else "(value)"
    vstr = str(value) if value is not None else "None"
    if formula and len(formula) > 40:
        fstr = formula[:37] + "..."
    print(f"{cell:<6} {label:<30} {fstr:<40} {vstr}")

print()
wb.close()
wb_val.close()

# === WACCCALC.XLSX ===
print("\n=== WACCCALC.XLSX COST OF CAPITAL ===")
fp2 = ".claude/archive/docs/excel/damodaran/wacccalc.xlsx"
wb2 = openpyxl.load_workbook(fp2, data_only=False)
wb2_val = openpyxl.load_workbook(fp2, data_only=True)

sheets_to_check = ["Cost of Capital worksheet", "Synthetic rating"]
for sn in sheets_to_check:
    if sn not in wb2.sheetnames:
        continue
    ws2 = wb2[sn]
    ws2_val = wb2_val[sn]
    print(f"\nSheet: {sn}")
    print(f"{'Cell':<6} {'Formula':<50} {'Value'}")
    print("-" * 80)
    count = 0
    for row in ws2.iter_rows():
        for cell in row:
            if cell.value and isinstance(cell.value, str) and cell.value.startswith('='):
                fstr = cell.value[:50]
                cval = ws2_val[cell.coordinate].value
                vstr = str(cval) if cval is not None else ""
                if count < 60:  # limit output
                    print(f"{cell.coordinate:<6} {fstr:<50} {vstr}")
                count += 1
    print(f"(Total formulas in sheet: {count})")

wb2.close()
wb2_val.close()

# === FCFFGINZU.XLSX ===
print("\n=== FCFFGINZU.XLSX FCFF CHAIN ===")
fp3 = ".claude/archive/docs/excel/damodaran/fcffginzu.xlsx"
wb3 = openpyxl.load_workbook(fp3, data_only=False)
wb3_val = openpyxl.load_workbook(fp3, data_only=True)

# Check sheets for WACC/FCFF
for sn in wb3.sheetnames:
    ws3 = wb3[sn]
    ws3_val = wb3_val[sn]
    # count formulas
    formula_cells = []
    for row in ws3.iter_rows():
        for cell in row:
            if cell.value and isinstance(cell.value, str) and cell.value.startswith('='):
                formula_cells.append(cell.coordinate)
    if formula_cells:
        print(f"\nSheet: {sn} ({len(formula_cells)} formulas)")
        # Show first 10 formula cells
        for coord in formula_cells[:10]:
            f = ws3[coord].value
            v = ws3_val[coord].value
            fstr = f[:50] if f else ""
            print(f"  {coord}: {fstr} = {v}")

wb3.close()
wb3_val.close()

print("\nDone.")
