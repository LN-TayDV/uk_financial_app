import json, sys

files = [
    "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\archive\\docs\\excel\\extracted\\xls_values\\damodaran\\macrodur_Read_me_first.json",
    "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\archive\\docs\\excel\\extracted\\xls_values\\damodaran\\macrodur_Inputs_for_top_down.json",
    "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\archive\\docs\\excel\\extracted\\xls_values\\damodaran\\macrodur_Annual_Data.json",
    "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\archive\\docs\\excel\\extracted\\xls_values\\damodaran\\macrodur_Quarterly_Data.json",
    "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\archive\\docs\\excel\\extracted\\xls_values\\damodaran\\macrodur_Duration_Calculator.json",
    "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\archive\\docs\\excel\\extracted\\xls_values\\damodaran\\macrodur_Bottom_up_Estimator.json",
    "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\archive\\docs\\excel\\extracted\\xls_values\\damodaran\\macrodur_Sector_Averages_by_SIC.json",
]

def col_num_to_letter(n):
    result = ""
    while n >= 0:
        result = chr(ord('A') + n % 26) + result
        n = n // 26 - 1
    return result

def classify(addr, value, vtype, sheet_name):
    # Simple heuristic: numeric values in specific sheets
    s = sheet_name.lower()
    v = str(value).strip() if value is not None else ""

    if vtype == "string":
        # Check for "INPUT" markers
        if any(kw in v.upper() for kw in ["INPUT", "ASSUMPTION", "PARAMETER", "USER", "ENTER", "SELECT"]):
            return "INPUT"
        return "REFERENCE_DATA"

    if vtype in ("number", "bool"):
        # Very rough heuristic based on sheet
        if "duration" in s or "calculator" in s:
            return "FINANCIAL_OUTPUT"
        if "sector" in s or "sic" in s:
            return "REFERENCE_DATA"
        if "quarterly" in s or "annual" in s:
            return "REFERENCE_DATA"
        return "INPUT"

    return "REFERENCE_DATA"

for fpath in files:
    try:
        with open(fpath, "r", encoding="utf-8") as f:
            data = json.load(f)
    except Exception as e:
        print(f"ERROR reading {fpath}: {e}")
        continue

    fname = fpath.split("\\")[-1]
    print(f"\n{'='*120}")
    print(f"FILE: {fname}")
    print(f"{'='*120}")

    # Basic metadata
    sheet = data.get("sheet", "UNKNOWN")
    nrows = data.get("nrows", 0)
    ncols = data.get("ncols", 0)
    cells_count = data.get("cells_count", 0)
    print(f"Sheet: {sheet}")
    print(f"Dimensions: {nrows} rows x {ncols} cols")
    print(f"Total cells: {cells_count}")
    print(f"Keys in JSON: {list(data.keys())}")

    # Print sample array - ALL cells
    sample = data.get("sample", [])
    print(f"\n--- ALL CELLS ({len(sample)} cells) ---")
    print(f"{'ADDR':<8} {'TYPE':<12} {'CLASSIFICATION':<20} {'VALUE'}")
    print("-" * 120)

    for cell in sample:
        # Each entry is [addr_str, {props_dict}]
        entry = cell
        addr = entry[0]
        props = entry[1] if len(entry) > 1 else {}
        value = props.get("v", None)
        vtype = props.get("t", "unknown")
        formula = props.get("f", None)

        cls = classify(addr, value, vtype, sheet)

        val_str = repr(value) if value is not None else "(None)"
        if formula and formula != val_str:
            print(f"{addr:<8} {vtype:<12} {cls:<20} {val_str}  [f={formula}]")
        else:
            print(f"{addr:<8} {vtype:<12} {cls:<20} {val_str}")

    # Classification summary
    counts = {"INPUT": 0, "REFERENCE_DATA": 0, "FINANCIAL_OUTPUT": 0, "unknown": 0}
    for cell in sample:
        entry = cell
        addr = entry[0]
        props = entry[1] if len(entry) > 1 else {}
        value = props.get("v", None)
        vtype = props.get("t", "unknown")
        cls = classify(addr, value, vtype, sheet)
        if cls in counts:
            counts[cls] += 1
        else:
            counts["unknown"] += 1

    print(f"\n--- Classification Summary ---")
    for k, v in counts.items():
        print(f"  {k}: {v}")

print(f"\n{'='*120}")
print("DONE - All 7 macrodur files processed")
