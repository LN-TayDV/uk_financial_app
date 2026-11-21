#!/usr/bin/env python3
"""Excel corpus inventory for Finora STEP-6 architecture correction.

Reads ONLY the Damodaran workbook corpus and writes a verifiable inventory
JSON + markdown. Original workbooks are never modified.
"""
import json, os, sys, glob
from collections import Counter, defaultdict

CORPUS = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\damodaran"
OUT_JSON = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\diagnostics\excel_corpus_inventory.json"
OUT_MD = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\diagnostics\excel_corpus_inventory.md"

try:
    import openpyxl
    HAS_OPENPYXL = True
except Exception:
    HAS_OPENPYXL = False

try:
    import xlrd
    HAS_XLRD = True
except Exception:
    HAS_XLRD = False


def inventory_xlsx(path):
    wb = openpyxl.load_workbook(path, data_only=False, read_only=True)
    sheets = wb.sheetnames
    hidden = [s for s in sheets if wb[s].sheet_state != "visible"]
    formula_cells = 0
    named_ranges = list(wb.defined_names.keys()) if hasattr(wb, "defined_names") else []
    total_cells = 0
    cross_sheet = 0
    for sname in sheets:
        ws = wb[sname]
        if ws.__class__.__name__ == "Chartsheet":
            continue
        for row in ws.iter_rows():
            for c in row:
                if c.value is None:
                    continue
                total_cells += 1
                v = str(c.value)
                if v.startswith("="):
                    formula_cells += 1
                    if any(tok in v for tok in ("!", "[", ",")):
                        cross_sheet += 1
    wb.close()
    return {
        "sheets": len(sheets), "sheet_names": sheets, "hidden_sheets": hidden,
        "named_ranges": len(named_ranges), "named_range_names": named_ranges[:20],
        "total_cells": total_cells, "formula_cells": formula_cells,
        "cross_sheet_refs": cross_sheet,
    }


def inventory_xls(path):
    wb = xlrd.open_workbook(path, on_demand=True)
    sheets = wb.sheet_names()
    hidden = []
    formula_cells = 0
    total_cells = 0
    cross_sheet = 0
    for sname in sheets:
        sh = wb.sheet_by_name(sname)
        for rx in range(sh.nrows):
            for cx in range(sh.ncols):
                ct = sh.cell_type(rx, cx)
                if ct == xlrd.XL_CELL_EMPTY:
                    continue
                total_cells += 1
                if ct == xlrd.FMLA_TYPE_CELL:
                    formula_cells += 1
    wb.release_tables()
    return {
        "sheets": len(sheets), "sheet_names": sheets, "hidden_sheets": hidden,
        "named_ranges": 0, "named_range_names": [],
        "total_cells": total_cells, "formula_cells": formula_cells,
        "cross_sheet_refs": cross_sheet,
    }


def main():
    files = sorted(glob.glob(os.path.join(CORPUS, "*")))
    files = [f for f in files if os.path.isfile(f) and not os.path.basename(f).startswith(".") and os.path.basename(f) != "README.md"]
    summary = {"corpus_dir": CORPUS, "total_files": len(files), "workbooks": []}
    totals = Counter()
    for f in files:
        base = os.path.basename(f)
        ext = os.path.splitext(base)[1].lower()
        size = os.path.getsize(f)
        rec = {"file": base, "ext": ext, "size_bytes": size}
        try:
            if ext == ".xlsx" and HAS_OPENPYXL:
                rec.update(inventory_xlsx(f))
            elif ext == ".xls" and HAS_XLRD:
                rec.update(inventory_xls(f))
            else:
                rec["error"] = "unsupported or missing library"
        except Exception as e:
            rec["error"] = repr(e)
        summary["workbooks"].append(rec)
        totals["files"] += 1
        totals["sheets"] += rec.get("sheets", 0)
        totals["hidden"] += len(rec.get("hidden_sheets", []))
        totals["named"] += rec.get("named_ranges", 0)
        totals["cells"] += rec.get("total_cells", 0)
        totals["formulas"] += rec.get("formula_cells", 0)
        totals["crosssheet"] += rec.get("cross_sheet_refs", 0)
    summary["totals"] = dict(totals)
    with open(OUT_JSON, "w", encoding="utf-8") as fh:
        json.dump(summary, fh, indent=2, ensure_ascii=False)

    lines = ["# Excel Corpus Inventory (Damodaran)", "",
             f"Generated: real scan of `{CORPUS}`", f"Libraries: openpyxl={HAS_OPENPYXL} xlrd={HAS_XLRD}", "",
             "## Totals", ""]
    for k in ("files", "sheets", "hidden", "named", "cells", "formulas", "crosssheet"):
        lines.append(f"- {k}: {totals[k]}")
    lines += ["", "## Per Workbook", "", "| Workbook | Ext | Size(B) | Sheets | Hidden | Named | Cells | Formulas | Cross-sheet | Error |", "|---|---|---|---|---|---|---|---|---|---|"]
    for r in summary["workbooks"]:
        lines.append(f"| {r['file']} | {r['ext']} | {r.get('size_bytes')} | {r.get('sheets')} | {len(r.get('hidden_sheets', []))} | {r.get('named_ranges')} | {r.get('total_cells')} | {r.get('formula_cells')} | {r.get('cross_sheet_refs')} | {r.get('error','')} |")
    with open(OUT_MD, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))
    print(json.dumps(summary["totals"], indent=2))
    print("wrote", OUT_JSON)
    print("wrote", OUT_MD)


if __name__ == "__main__":
    main()