#!/usr/bin/env python3
"""
Wave 10  EExtract CHARTDAT series ↁEcharts.wave10.json for Vue nts-chart.

Chartsheets (21 Excel chart objects) stay INTENTIONALLY_EXCLUDED;
UI reads *_CHARTDAT grids only (same as Excel chart feeds).
"""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[4]
XLSX = ROOT / "docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"
OUT_DIR = Path(__file__).resolve().parents[1]
VIEW_OUT = ROOT / "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cbm/charts.wave10.json"

MONTH_LABELS = [f"M{i}" for i in range(1, 13)]

# EVIDENCED from 09-chart-registry.md  EYR1 months only (12 pts)
CHART_DEFS: list[dict] = [
    {
        "id": "rev_streams",
        "excelName": "REV_CHART-REVCHART",
        "screen": "cbm/002/a",
        "sheet": "REV-COGS_CHARTDAT",
        "title": "Doanh thu theo dòng (YR1)",
        "chartType": "line",
        "colStart": 3,
        "seriesRows": [7, 8, 9, 10, 11, 12],
    },
    {
        "id": "rev_pnl_cum",
        "excelName": "REV cumulative P&L (CHARTDAT)",
        "screen": "cbm/002/a",
        "sheet": "REV-COGS_CHARTDAT",
        "title": "P&L tháng  ERev / Expense / NI (YR1)",
        "chartType": "line",
        "colStart": 3,
        "seriesRows": [20, 21, 22],
    },
    {
        "id": "dev_opex",
        "excelName": "DEV_CHART-Operating Expense",
        "screen": "cbm/003/a",
        "sheet": "DEV_CHARTDAT",
        "title": "Tech Ops opex theo nhóm (YR1)",
        "chartType": "line",
        "colStart": 3,
        "seriesRows": [7, 8, 9, 10, 11, 12],
    },
    {
        "id": "opex_summary",
        "excelName": "OPEX _CHART",
        "screen": "cbm/003/a",
        "sheet": "OPEX-CAPEX_CHARTDAT ",
        "title": "OPEX G&A summary (YR1)",
        "chartType": "line",
        "colStart": 3,
        "seriesRows": [8, 9, 10, 11, 12, 15, 16],
    },
    {
        "id": "cosm_units_hc",
        "excelName": "COSM_CHART-HC-UNITSSOLD",
        "screen": "cbm/003/a",
        "sheet": "COSM_CHARTDAT",
        "title": "Units sold & Sales HC (YR1)",
        "chartType": "line",
        "colStart": 4,  # D = Jan on COSM
        "seriesRows": [15, 18],
    },
    {
        "id": "capex_dep",
        "excelName": "CAPEX_CHART",
        "screen": "cbm/004/a",
        "sheet": "OPEX-CAPEX_CHARTDAT ",
        "title": "CAPEX vs Depreciation (YR1)",
        "chartType": "combo",
        "colStart": 3,
        "seriesRows": [24, 27, 25],
        "barRows": [24],
        "lineRows": [27, 25],
    },
    {
        "id": "staff_fte_cost",
        "excelName": "STAFF CHART_Total FTE & Cost",
        "screen": "cbm/006/a",
        "sheet": "STAFF_CHARTDAT",
        "title": "Headcount & payroll cost (YR1)",
        "chartType": "line",
        "colStart": 3,
        "seriesRows": [8, 11],
    },
    {
        "id": "staff_hc_dept",
        "excelName": "STAFF_CHART TOT HC",
        "screen": "cbm/006/a",
        "sheet": "STAFF_CHARTDAT",
        "title": "Headcount theo phòng ban (YR1)",
        "chartType": "line",
        "colStart": 3,
        "seriesRows": [16, 17, 18, 19, 20],
    },
    {
        "id": "fin_cash_curve",
        "excelName": "FIN_CHART-Cash Curve Monthly",
        "screen": "cbm/001/a",
        "sheet": "FIN_CHARTDAT",
        "title": "P&L vs ΁ECash tháng (YR1)",
        "chartType": "line",
        "colStart": 3,
        "seriesRows": [49, 50],
    },
    {
        "id": "fin_invest_scenario",
        "excelName": "FIN_CHART-YES-INVEST",
        "screen": "cbm/001/a",
        "sheet": "FIN_CHARTDAT",
        "title": "Cash runway + investment (YR1)",
        "chartType": "line",
        "colStart": 3,
        "seriesRows": [55, 58, 59],
    },
    {
        "id": "fin_units_rev",
        "excelName": "REV_CHART-REV-HC",
        "screen": "cbm/002/a",
        "sheet": "FIN_CHARTDAT",
        "title": "Units & Revenue (YR1)",
        "chartType": "line",
        "colStart": 3,
        "seriesRows": [21, 22],
    },
]


def resolve_sheet(wb, name: str):
    if name in wb.sheetnames:
        return wb[name], name
    alt = next((n for n in wb.sheetnames if n.strip() == name.strip()), None)
    if alt:
        return wb[alt], alt
    return None, name


def row_label(ws, wsv, row: int) -> str:
    for c in (2, 1, 3):
        v = wsv.cell(row, c).value
        if isinstance(v, str) and v.strip() and not v.startswith("="):
            return v.strip()[:60]
        f = ws.cell(row, c).value
        if isinstance(f, str) and not f.startswith("=") and f.strip():
            return f.strip()[:60]
    return f"Row {row}"


def series_values(wsv, row: int, col_start: int, n: int = 12) -> list[float | None]:
    out: list[float | None] = []
    for i in range(n):
        v = wsv.cell(row, col_start + i).value
        if isinstance(v, (int, float)) and not isinstance(v, bool):
            out.append(float(v))
        else:
            out.append(None)
    return out


def main() -> int:
    wb = load_workbook(XLSX, data_only=False)
    wbv = load_workbook(XLSX, data_only=True)

    charts: list[dict] = []
    by_screen: dict[str, list[str]] = {}

    for defn in CHART_DEFS:
        ws, sheet_name = resolve_sheet(wb, defn["sheet"])
        wsv, _ = resolve_sheet(wbv, defn["sheet"])
        if ws is None or wsv is None:
            continue
        col0 = defn["colStart"]
        series = []
        for r in defn["seriesRows"]:
            series.append(
                {
                    "row": r,
                    "name": row_label(ws, wsv, r),
                    "values": series_values(wsv, r, col0, 12),
                    "role": (
                        "bar"
                        if r in (defn.get("barRows") or [])
                        else "line"
                        if defn["chartType"] == "combo"
                        else defn["chartType"]
                    ),
                }
            )
        # drop empty series
        series = [s for s in series if any(v is not None for v in s["values"])]
        if not series:
            continue
        chart = {
            "id": defn["id"],
            "excelName": defn["excelName"],
            "screen": defn["screen"],
            "sheet": sheet_name,
            "title": defn["title"],
            "chartType": defn["chartType"],
            "categories": MONTH_LABELS,
            "periodCols": [get_column_letter(col0 + i) for i in range(12)],
            "series": series,
        }
        charts.append(chart)
        by_screen.setdefault(defn["screen"], []).append(defn["id"])

    bundle = {
        "schemaVersion": "cbm-charts-wave10",
        "source": XLSX.name,
        "extractedAt": datetime.now(timezone.utc).isoformat(),
        "wave": "10-chartdat",
        "note": "Series from *_CHARTDAT (data_only). Excel Chartsheet tabs excluded.",
        "excluded": [
            {
                "kind": "chartsheet",
                "reason": "INTENTIONALLY_EXCLUDED  E21 Excel chart objects; UI uses CHARTDAT grids",
            }
        ],
        "screenIndex": by_screen,
        "charts": charts,
        "counts": {"charts": len(charts), "screens": len(by_screen)},
    }

    text = json.dumps(bundle, ensure_ascii=False, indent=2)
    (OUT_DIR / "charts.wave10.json").write_text(text, encoding="utf-8")
    VIEW_OUT.parent.mkdir(parents=True, exist_ok=True)
    VIEW_OUT.write_text(text, encoding="utf-8")

    print(json.dumps({"schema": bundle["schemaVersion"], **bundle["counts"], "byScreen": by_screen}, indent=2))
    wb.close()
    wbv.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
