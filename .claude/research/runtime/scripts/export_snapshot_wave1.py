#!/usr/bin/env python3
"""Export cached numeric cell snapshot for Wave 1 sheets (+ common upstream drivers)."""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[4]
XLSX = ROOT / "docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"
OUT = Path(__file__).resolve().parents[1] / "snapshot.wave1.json"

SHEETS = [
    "FIN-P&L_CWS",
    "FIN-CASHFLOW_CWS",
    "FIN-BALANCE_CWS",
    "FIN_CHARTDAT",
    "REV-COGS_CHARTDAT",
    # upstream drivers commonly referenced by FIN-*
    "REV-REVCALC_CWS",
    "REV_DB",
    "COGS_DB",
    "STAFF_DB",
    "STAFF_CWS",
    "CAPEX-DEP_CWS",
    "CAPEX-FA_CWS",
    "OPEX-M_CWS",
    "REV-AR_CWS",
    "COGS-INVENTORY_CWS",
]


def main() -> int:
    wb = load_workbook(XLSX, data_only=True, read_only=True)
    cells: dict[str, float | int] = {}
    per_sheet: dict[str, int] = {}
    for name in SHEETS:
        match = name if name in wb.sheetnames else next((n for n in wb.sheetnames if n.strip() == name.strip()), None)
        if not match:
            print(f"skip missing {name}")
            continue
        ws = wb[match]
        n = 0
        for row in ws.iter_rows(min_row=1, max_row=min(ws.max_row or 1, 600), max_col=min(ws.max_column or 1, 100)):
            for cell in row:
                v = cell.value
                if isinstance(v, (int, float)) and not isinstance(v, bool):
                    key = f"{match}!{get_column_letter(cell.column)}{cell.row}"
                    cells[key] = v
                    n += 1
        per_sheet[match] = n
        print(f"{match}: {n} numeric cells")
    out = {
        "schemaVersion": "cbm-snapshot-1",
        "source": XLSX.name,
        "extractedAt": datetime.now(timezone.utc).isoformat(),
        "sheetCounts": per_sheet,
        "cellCount": len(cells),
        "cells": cells,
    }
    OUT.write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {OUT} ({len(cells)} cells)")
    wb.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
