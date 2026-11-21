"""
Deep extraction: formula, value, data tables, named ranges from Damodaran Excel.
For .xlsx → openpyxl (formulas preserved)
For .xls  → xlrd + try to get cached formula from xls (limited)
Output: JSON per file for maximum fidelity
"""
from __future__ import annotations

import json, os, sys, glob
from pathlib import Path
from typing import Any

# ── .xlsx extraction ──────────────────────────────────────────────────────
def extract_xlsx(filepath: str) -> dict:
    """Full cell+formula+comment extraction from .xlsx using openpyxl."""
    import openpyxl
    from openpyxl.utils import get_column_letter

    result: dict[str, Any] = {
        "file": os.path.basename(filepath),
        "type": "xlsx",
        "sheets": [],
        "named_ranges": [],
        "defined_names": {},
        "tables": [],
    }

    wb = openpyxl.load_workbook(filepath, data_only=False, rich_text=True)

    # Named ranges / defined names
    for name, defn in wb.defined_names.items():
        try:
            result["defined_names"][name] = {
                "value": str(defn.value),
                "attr_text": defn.attr_text,
            }
        except Exception:
            result["defined_names"][name] = {"raw": str(defn)}

    for sheet_name in wb.sheetnames:
        ws = wb[sheet_name]

        sheet_data: dict[str, Any] = {
            "name": sheet_name,
            "max_row": ws.max_row,
            "max_col": ws.max_column,
            "cells": [],
            "tables": [],
            "merged_cells": [],
            "comments": [],
        }

        # Merged cells
        for mc in ws.merged_cells.ranges:
            sheet_data["merged_cells"].append(str(mc))

        # Tables
        for tbl in ws.tables.values():
            tbl_info: dict[str, Any] = {
                "name": tbl.name,
                "ref": str(tbl.ref),
                "display_name": tbl.displayName,
                "columns": [],
            }
            if tbl.tableColumns:
                for col in tbl.tableColumns:
                    tbl_info["columns"].append({
                        "name": col.name,
                        "totals_row_function": col.totalsRowFunction,
                    })
            sheet_data["tables"].append(tbl_info)
            result["tables"].append({"sheet": sheet_name, **tbl_info})

        # Cells with formulas
        for row in ws.iter_rows():
            for cell in row:
                if cell.value is None and not cell.has_style:
                    continue
                col_letter = get_column_letter(cell.column)
                cell_addr = f"{col_letter}{cell.row}"

                cell_info: dict[str, Any] = {
                    "addr": cell_addr,
                    "data_type": str(cell.data_type),
                }

                # Value (data_only=True workbook would give cached result)
                try:
                    cell_info["value"] = cell.value
                except Exception:
                    cell_info["value"] = None

                # Formula
                if cell.data_type == "f":
                    cell_info["formula"] = cell.value
                    # Try to get cached value
                    try:
                        wb2 = openpyxl.load_workbook(filepath, data_only=True)
                        ws2 = wb2[sheet_name]
                        cached = ws2[cell_addr].value
                        cell_info["cached_value"] = cached
                    except Exception:
                        pass

                # Comment
                if cell.comment and cell.comment.text:
                    cell_info["comment"] = cell.comment.text.strip()

                # Hyperlink
                if cell.hyperlink and cell.hyperlink.target:
                    cell_info["hyperlink"] = cell.hyperlink.target

                # Number format
                if cell.number_format and cell.number_format != "General":
                    cell_info["number_format"] = cell.number_format

                sheet_data["cells"].append(cell_info)

        result["sheets"].append(sheet_data)

    wb.close()
    return result


# ── .xls extraction ───────────────────────────────────────────────────────
def extract_xls(filepath: str) -> dict:
    """
    Extract from .xls using xlrd.
    Note: xlrd does NOT preserve formulas in .xls files (only values).
    For full formula extraction from .xls, a VBA parser or xlcalc needed.
    We extract what we can: values, cell types, and note formula absence.
    """
    import xlrd

    result: dict[str, Any] = {
        "file": os.path.basename(filepath),
        "type": "xls",
        "sheets": [],
        "note": "xlrd does not preserve formulas in .xls files. Only values extracted. For formulas, convert .xls to .xlsx.",
        "formula_note": "To get formulas, open .xls in Excel and Save As .xlsx, or use xlcalc/xlwindll.",
    }

    try:
        wb = xlrd.open_workbook(filepath, formatting_info=True)
    except Exception as e:
        result["error"] = str(e)
        return result

    for sheet_name in wb.sheet_names():
        ws = wb.sheet_by_name(sheet_name)
        sheet_data: dict[str, Any] = {
            "name": sheet_name,
            "max_row": ws.nrows,
            "max_col": ws.ncols,
            "cells": [],
        }

        # Try to extract formulas (xlrd >= 2.0 may have them)
        # xlrd 1.2+ can get formula via xlrd_book._all_sheets_detail
        # but most .xls files just have cached values

        for r in range(ws.nrows):
            for c in range(ws.ncols):
                v = ws.cell_value(r, c)
                t = ws.cell_type(r, c)
                if v == "" and t == 0:
                    continue
                col_letter = chr(ord("A") + c) if c < 26 else f"{chr(ord('A') + c//26 - 1)}{chr(ord('A') + c%26)}"
                cell_addr = f"{col_letter}{r+1}"

                cell_info: dict[str, Any] = {
                    "addr": cell_addr,
                    "type_code": int(t),
                    "type_name": ["EMPTY", "TEXT", "NUMBER", "BOOL", "ERROR", "DATE"][t] if t < 6 else "DATE",
                    "value": v,
                }

                # Try to get formula via xlrd formula_info (if available)
                try:
                    if hasattr(ws, "cell_formula"):
                        f = ws.cell_formula(r, c)
                        if f:
                            cell_info["formula"] = f
                except Exception:
                    pass

                sheet_data["cells"].append(cell_info)

        result["sheets"].append(sheet_data)

    return result


# ── Main ───────────────────────────────────────────────────────────────────
def main():
    base = Path(r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\damodaran")
    out_dir = Path(r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\archive\docs\excel\extracted")
    out_dir.mkdir(exist_ok=True)

    all_files = list(base.glob("*.xlsx")) + list(base.glob("*.xls"))
    all_files = [f for f in all_files if not f.name.startswith("~$")]

    print(f"Found {len(all_files)} files to extract")

    summary: dict[str, Any] = {"files": [], "total_formulas": 0, "total_tables": 0}

    for fp in sorted(all_files):
        print(f"  Extracting: {fp.name} ...", end=" ", flush=True)
        try:
            if fp.suffix.lower() == ".xlsx":
                data = extract_xlsx(str(fp))
            else:
                data = extract_xls(str(fp))

            # Save individual JSON
            out_path = out_dir / f"{fp.stem}.json"
            with open(out_path, "w", encoding="utf-8") as f:
                json.dump(data, f, indent=2, ensure_ascii=False, default=str)

            # Summary stats
            n_sheets = len(data.get("sheets", []))
            n_cells = sum(len(s.get("cells", [])) for s in data.get("sheets", []))
            n_formulas = sum(
                1 for s in data.get("sheets", [])
                for c in s.get("cells", []) if "formula" in c
            )
            n_tables = len(data.get("tables", []))

            print(f"{n_sheets}sheets, {n_cells}cells, {n_formulas}formulas, {n_tables}tables")

            summary["files"].append({
                "file": fp.name,
                "type": data["type"],
                "sheets": n_sheets,
                "cells": n_cells,
                "formulas": n_formulas,
                "tables": n_tables,
                "output": str(out_path),
            })
            summary["total_formulas"] += n_formulas
            summary["total_tables"] += n_tables

        except Exception as e:
            print(f"ERROR: {e}")
            import traceback
            traceback.print_exc()
            summary["files"].append({"file": fp.name, "error": str(e)})

    # Save summary
    summary_path = out_dir / "_summary.json"
    with open(summary_path, "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2, ensure_ascii=False)

    print(f"\nDone. {summary['total_formulas']} total formulas extracted.")
    print(f"Output directory: {out_dir}")
    print(f"Summary: {summary_path}")


if __name__ == "__main__":
    main()
