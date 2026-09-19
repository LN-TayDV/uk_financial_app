#!/usr/bin/env python3
"""
Build pilot.bundle.json  EWave 12: STAFF Exec FTE DAG ↁEP&L payroll live.

Extends Wave 11 COSM/DEV/OPEX with:
  STAFFPLAN salary adj ÁEFTE ÁEmonthly rate ↁEExec tax basis ↁEP&L 150
  Named range TESTOFRANGE ↁESTAFF!$B$10 rewritten at extract
  Other depts (BizOps/Mkt/Tech) salary leaves remain frozen constants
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
VIEW_OUT = (
    ROOT
    / "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cbm/001/a/pilot.bundle.json"
)

PNL = "FIN-P&L_CWS"
REV = "REV-REVCALC_CWS"
PRICE = "COGS-PRICE-MARGIN_CWS"
FCAST = "REV-SALES-FCAST_CWS"
CF = "FIN-CASHFLOW_CWS"
BS = "FIN-BALANCE_CWS"
OPEX = "OPEX-M_CWS"
AR = "REV-AR_CWS"
INV = "COGS-INVENTORY_CWS"
CAPEX = "CAPEX _CWS "
FA = "CAPEX-FA_CWS "
CHART = "FIN_CHARTDAT"
VAL_DB = "FIN-VALUE_DB"
VAL = "FIN-VALUE_CWS"
RATIO = "FIN-STMT-ANALYSIS_DB"
STAFF = "STAFF_CWS"
STAFFPLAN = "STAFFPLAN_CWS"
COSM = "COSM_CWS"
TRIPPLAN = "COSM-TRIPPLAN_CWS"
TRIPCALC = "COSM-TRIPCALC_CWS"
DEV = "DEV_CWS"

# Workbook named ranges the topo engine cannot resolve  Erewrite at extract.
NAMED_RANGE_REWRITE = {
    "TESTOFRANGE": "STAFF_CWS!$B$10",
}
# CAPEX F..Q map to CF D..O (offset +2)
CAPEX_COLS = list(range(6, 18))  # F=6 .. Q=17

M_COLS = list(range(5, 17))  # E..P  (P&L / REV months)
YR_COLS = list(range(5, 10))  # E..I P&L annual
YR_LABELS = ["YR 1", "YR 2", "YR 3", "YR 4", "YR 5"]
FCAST_COLS = list(range(3, 15))  # C..N
CF_M_COLS = list(range(4, 16))  # D..O = YR1 months on CF
CF_YR_COLS = list(range(4, 9))  # D..H = YR1..YR5 on CF annual
BS_YR_COLS = list(range(5, 10))  # E..I = YR1..YR5


def col_idx(letter: str) -> int:
    n = 0
    for ch in letter.upper():
        n = n * 26 + (ord(ch) - 64)
    return n


def cell_key(sheet: str, col: int, row: int) -> str:
    return f"{sheet}!{get_column_letter(col)}{row}"


def normalize_formula(f: str) -> str:
    out = f
    for name, a1 in NAMED_RANGE_REWRITE.items():
        out = out.replace(name, a1)
    return out


def put_cell(ws, wsv, sheet: str, col: int, row: int, cells: dict, formulas: dict) -> None:
    f = ws.cell(row, col).value
    v = wsv.cell(row, col).value
    key = cell_key(sheet, col, row)
    if isinstance(f, str) and f.startswith("="):
        formulas[key] = normalize_formula(f)
    if isinstance(v, (int, float)) and not isinstance(v, bool):
        cells[key] = float(v)
    elif v is None and key not in cells:
        if not (isinstance(f, str) and f.startswith("=")):
            cells[key] = 0.0


def freeze(formulas: dict, sheet: str, col: int, row: int) -> None:
    formulas.pop(cell_key(sheet, col, row), None)


def series_for(ws, wsv, sheet: str, row: int, cols: list[int], labels: list[str], cells, formulas):
    out = []
    for col, lab in zip(cols, labels):
        put_cell(ws, wsv, sheet, col, row, cells, formulas)
        f = ws.cell(row, col).value
        v = wsv.cell(row, col).value
        out.append(
            {
                "periodLabel": lab,
                "a1": f"{get_column_letter(col)}{row}",
                "col": col,
                "formula": f if isinstance(f, str) else None,
                "cached": float(v) if isinstance(v, (int, float)) else (0.0 if v is None else None),
            }
        )
    return out


def main() -> int:
    wb = load_workbook(XLSX, data_only=False)
    wbv = load_workbook(XLSX, data_only=True)
    cells: dict[str, float] = {}
    formulas: dict[str, str] = {}

    ws_pnl, v_pnl = wb[PNL], wbv[PNL]
    ws_rev, v_rev = wb[REV], wbv[REV]
    ws_price, v_price = wb[PRICE], wbv[PRICE]
    ws_fc, v_fc = wb[FCAST], wbv[FCAST]
    ws_cf, v_cf = wb[CF], wbv[CF]
    ws_bs, v_bs = wb[BS], wbv[BS]
    ws_ox, v_ox = wb[OPEX], wbv[OPEX]
    ws_ar, v_ar = wb[AR], wbv[AR]
    ws_inv, v_inv = wb[INV], wbv[INV]
    ws_cx, v_cx = wb[CAPEX], wbv[CAPEX]
    ws_fa, v_fa = wb[FA], wbv[FA]
    ws_ch, v_ch = wb[CHART], wbv[CHART]
    ws_vdb, v_vdb = wb[VAL_DB], wbv[VAL_DB]
    ws_val, v_val = wb[VAL], wbv[VAL]
    ws_staff, v_staff = wb[STAFF], wbv[STAFF]
    ws_splan, v_splan = wb[STAFFPLAN], wbv[STAFFPLAN]
    ws_cosm, v_cosm = wb[COSM], wbv[COSM]
    ws_tp, v_tp = wb[TRIPPLAN], wbv[TRIPPLAN]
    ws_tc, v_tc = wb[TRIPCALC], wbv[TRIPCALC]
    ws_dev, v_dev = wb[DEV], wbv[DEV]
    ws_ratio, v_ratio = wb[RATIO], wbv[RATIO]

    for addr in ["C5", "D5", "F5", "F6", "F7", "F8"]:
        put_cell(ws_price, v_price, PRICE, col_idx(addr[0]), int(addr[1:]), cells, formulas)

    put_cell(ws_fc, v_fc, FCAST, col_idx("B"), 10, cells, formulas)
    put_cell(ws_fc, v_fc, FCAST, col_idx("C"), 25, cells, formulas)
    for col in FCAST_COLS:
        put_cell(ws_fc, v_fc, FCAST, col, 35, cells, formulas)
        put_cell(ws_fc, v_fc, FCAST, col, 36, cells, formulas)

    m_labels = [f"M{i}" for i in range(1, 13)]
    metrics = []

    rev_rows = {
        "units": (6, "Units"),
        "list_price": (7, "List Price"),
        "discount_pct": (8, "Discount %"),
        "sale_revenue": (10, "Sale Revenue"),
        "cogs_energy": (14, "Energy Monitor"),
        "cogs_pack": (15, "Packaging"),
        "cogs_doc": (16, "Documentation"),
        "cogs_media": (17, "Software/Media"),
        "total_cogs": (19, "Total COGS"),
        "gm_usd": (21, "Gross Margin $"),
        "gm_pct": (22, "Gross Margin %"),
    }
    for mid, (row, label) in rev_rows.items():
        metrics.append(
            {
                "id": f"rev_{mid}",
                "sheet": REV,
                "row": row,
                "label": label,
                "kind": "monthly-yr1",
                "series": series_for(ws_rev, v_rev, REV, row, M_COLS, m_labels, cells, formulas),
            }
        )

    pnl_m_rows = {
        "pnl_m_revenue": (114, "Product Revenue (tháng)"),
        "pnl_m_cogs": (115, "COGS (tháng)"),
        "pnl_m_gm_usd": (116, "Gross Margin $ (tháng)"),
        "pnl_m_gm_pct": (117, "Gross Margin % (tháng)"),
    }
    for mid, (row, label) in pnl_m_rows.items():
        metrics.append(
            {
                "id": mid,
                "sheet": PNL,
                "row": row,
                "label": label,
                "kind": "monthly-yr1",
                "series": series_for(ws_pnl, v_pnl, PNL, row, M_COLS, m_labels, cells, formulas),
            }
        )

    # --- P&L ↁENI bridge + OPEX-M (Wave 4) ---
    # Net revenue side
    for row in (120, 121, 122, 125, 126, 127, 129, 207):
        for col in M_COLS:
            put_cell(ws_pnl, v_pnl, PNL, col, row, cells, formulas)
    for row in (120, 121, 122, 125, 126, 127):
        for col in M_COLS:
            freeze(formulas, PNL, col, row)

    # --- Wave 11: COSM marketing / DS / CRM ↁEP&L 133 E38 live ---
    # P&L E..P (M1..M12) ↁECOSM D..O (offset ∁E)
    COSM_M_COLS = list(range(4, 16))  # D..O
    for row in range(6, 18):  # marketing leaves
        for col in COSM_M_COLS:
            put_cell(ws_cosm, v_cosm, COSM, col, row, cells, formulas)
            freeze(formulas, COSM, col, row)
    for row in range(23, 31):  # direct sales leaves
        for col in COSM_M_COLS:
            put_cell(ws_cosm, v_cosm, COSM, col, row, cells, formulas)
            freeze(formulas, COSM, col, row)
    for row in range(34, 38):  # CRM leaves
        for col in COSM_M_COLS:
            put_cell(ws_cosm, v_cosm, COSM, col, row, cells, formulas)
            freeze(formulas, COSM, col, row)
    for row in (19, 31, 38):  # COSM section totals (SUM live)
        for col in COSM_M_COLS:
            put_cell(ws_cosm, v_cosm, COSM, col, row, cells, formulas)

    # --- Wave 11: DEV Tech Ops ↁEP&L 141 E47 live ---
    # P&L E..P ↁEDEV E..P (same column)
    DEV_M_COLS = list(range(5, 17))  # E..P
    for row in list(range(6, 15)) + list(range(19, 30)) + list(range(34, 43)) + list(
        range(47, 57)
    ) + list(range(61, 71)):
        for col in DEV_M_COLS:
            put_cell(ws_dev, v_dev, DEV, col, row, cells, formulas)
            freeze(formulas, DEV, col, row)
    for row in (15, 30, 43, 57, 71):  # DEV dept totals live
        for col in DEV_M_COLS:
            put_cell(ws_dev, v_dev, DEV, col, row, cells, formulas)
    for col in DEV_M_COLS:  # tech trips  Efreeze leaf (TRIPPLAN DAG deferred)
        put_cell(ws_dev, v_dev, DEV, col, 73, cells, formulas)
        freeze(formulas, DEV, col, 73)

    # P&L COSM/DEV bridge rows (live formulas)
    for row in (133, 134, 135, 136, 138, 141, 142, 143, 144, 145, 146, 147):
        for col in M_COLS:
            put_cell(ws_pnl, v_pnl, PNL, col, row, cells, formulas)

    # --- Wave 12: STAFF Exec FTE DAG ↁEP&L 150 live ---
    # P&L E..P (M1..M12) ↁESTAFF H..S (offset +3)
    STAFF_M_COLS = list(range(8, 20))  # H..S
    # Annual salary (B) + monthly rate (C) for Exec roles
    for row in (10, 11, 13, 14, 16, 17, 19, 20, 22, 23):
        put_cell(ws_staff, v_staff, STAFF, 2, row, cells, formulas)  # B annual/hourly
        freeze(formulas, STAFF, 2, row)
        put_cell(ws_staff, v_staff, STAFF, 3, row, cells, formulas)  # C monthly
        # keep C live when formula is B/12 or B*160 (after named-range rewrite)
        f_c = ws_staff.cell(row, 3).value
        if not (isinstance(f_c, str) and f_c.startswith("=")):
            freeze(formulas, STAFF, 3, row)
        for col in STAFF_M_COLS:  # FTE headcount leaves
            put_cell(ws_staff, v_staff, STAFF, col, row, cells, formulas)
            freeze(formulas, STAFF, col, row)

    # STAFFPLAN salary adjustment factors (Exec)
    for addr in ("B30", "C30", "B34", "C34", "B38", "C38", "B42", "C42", "B46", "C46"):
        c = col_idx("".join(ch for ch in addr if ch.isalpha()))
        r = int("".join(ch for ch in addr if ch.isdigit()))
        put_cell(ws_splan, v_splan, STAFFPLAN, c, r, cells, formulas)
        freeze(formulas, STAFFPLAN, c, r)

    # Exec compensation chain  Elive formulas (bonus leaves frozen)
    exec_live_rows = (
        165,
        166,
        167,
        169,  # CEO
        171,  # CEO consultant
        174,
        175,
        176,
        178,  # COO
        180,
        183,
        184,
        185,
        187,  # VP Sales
        189,
        192,
        193,
        194,
        196,  # CIO
        198,
        201,
        202,
        203,
        205,  # Admin
        207,
        210,
        211,
        212,  # totals ↁEP&L 150
        214,  # consultant total
    )
    exec_bonus_rows = (168, 177, 186, 195, 204)
    for row in exec_live_rows:
        for col in STAFF_M_COLS:
            put_cell(ws_staff, v_staff, STAFF, col, row, cells, formulas)
    for row in exec_bonus_rows:
        for col in STAFF_M_COLS:
            put_cell(ws_staff, v_staff, STAFF, col, row, cells, formulas)
            freeze(formulas, STAFF, col, row)  # COSM-BONUS DAG deferred

    # Other depts: keep salary/consult/tax as frozen leaves (W12 scope = Exec)
    staff_frozen_bridge = (
        277,
        360,
        533,  # salaries ↁEP&L 151 E53
        279,
        362,
        535,  # consulting ↁEP&L 158 E60
        226,
        291,
        374,
        547,  # payroll tax
        229,
        294,
        377,
        550,  # health
        230,
        295,
        378,
        551,  # 401k
    )
    for row in staff_frozen_bridge:
        for col in STAFF_M_COLS:
            put_cell(ws_staff, v_staff, STAFF, col, row, cells, formulas)
            freeze(formulas, STAFF, col, row)

    for row in (150, 151, 152, 153, 154, 157, 158, 159, 160, 161, 164, 165, 166, 167, 169):
        for col in M_COLS:
            put_cell(ws_pnl, v_pnl, PNL, col, row, cells, formulas)

    # --- Wave 7: Trip unit cost ÁEcount ↁECOSM ↁEP&L trip ---
    # TRIPPLAN L (col 12) ↁECOSM K40 ↁEP&L L136 = monthly label M8
    for addr, keep_live in [
        ("D19", False),  # airfare DS (editable)
        ("C20", False),
        ("D18", False),
        ("C18", False),
        ("C21", False),
        ("C22", False),
        ("D20", True),
        ("D21", True),
        ("D22", True),
        ("D23", True),  # =SUM(D19:D22)
    ]:
        c = col_idx("".join(ch for ch in addr if ch.isalpha()))
        r = int("".join(ch for ch in addr if ch.isdigit()))
        put_cell(ws_tc, v_tc, TRIPCALC, c, r, cells, formulas)
        if not keep_live:
            freeze(formulas, TRIPCALC, c, r)

    # TRIPPLAN E..P totals ↁECOSM D..O row 40; L stays live (feeds P&L L136 = M8)
    for col in range(5, 17):  # E..P
        put_cell(ws_tp, v_tp, TRIPPLAN, col, 124, cells, formulas)
        if col != 12:  # L live via SUM
            freeze(formulas, TRIPPLAN, col, 124)
    put_cell(ws_tp, v_tp, TRIPPLAN, 12, 110, cells, formulas)  # L110 count (editable)
    freeze(formulas, TRIPPLAN, 12, 110)
    for row in (108, 109, 111, 112, 113, 118, 119, 121, 122, 123):
        put_cell(ws_tp, v_tp, TRIPPLAN, 12, row, cells, formulas)
        freeze(formulas, TRIPPLAN, 12, row)
    put_cell(ws_tp, v_tp, TRIPPLAN, 12, 120, cells, formulas)  # L120 = D23*L110 live
    put_cell(ws_tp, v_tp, TRIPPLAN, 12, 124, cells, formulas)  # L124 = SUM live

    for cosm_col in COSM_M_COLS:  # trip totals feed P&L 136
        put_cell(ws_cosm, v_cosm, COSM, cosm_col, 40, cells, formulas)

    # OPEX-linked P&L rows + Total Expense (live)
    opex_pnl_rows = (172, 178, 185, 191, 197, 199, 201, 203, 205)
    for row in opex_pnl_rows:
        for col in M_COLS:
            put_cell(ws_pnl, v_pnl, PNL, col, row, cells, formulas)

    # Seed OPEX-M cells referenced by P&L (P&L E→OPEX F … P&L P→OPEX Q)
    # + Wave 11 leaf rows (phone/admin/legal parts) so patent/legal cascade
    opex_rows = (6, 9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 23, 24, 25, 26, 29, 30, 31, 32, 34, 36, 38)
    for pnl_col in M_COLS:
        ox_col = pnl_col + 1
        for ox_row in opex_rows:
            put_cell(ws_ox, v_ox, OPEX, ox_col, ox_row, cells, formulas)
            freeze(formulas, OPEX, ox_col, ox_row)
    # Keep OPEX total rows as live SUM (phone/admin/acct/legal)
    for ox_row in (13, 20, 26, 32):
        for pnl_col in M_COLS:
            ox_col = pnl_col + 1
            put_cell(ws_ox, v_ox, OPEX, ox_col, ox_row, cells, formulas)
            # re-add formula if freeze removed it  Eput_cell already set formula;
            # only un-freeze:
            key = cell_key(OPEX, ox_col, ox_row)
            f = ws_ox.cell(ox_row, ox_col).value
            if isinstance(f, str) and f.startswith("="):
                formulas[key] = f

    metrics.append(
        {
            "id": "staff_exec_sal",
            "sheet": STAFF,
            "row": 212,
            "label": "STAFF Exec salary basis",
            "kind": "monthly-staff",
            "series": [
                {
                    "periodLabel": lab,
                    "a1": f"{get_column_letter(col)}212",
                    "col": col,
                    "formula": formulas.get(cell_key(STAFF, col, 212)),
                    "cached": cells.get(cell_key(STAFF, col, 212)),
                }
                for col, lab in zip(STAFF_M_COLS, m_labels)
            ],
        }
    )
    metrics.append(
        {
            "id": "pnl_m_payroll",
            "sheet": PNL,
            "row": 169,
            "label": "Total Sal/Wages/Benefits (tháng)",
            "kind": "monthly-yr1",
            "series": series_for(ws_pnl, v_pnl, PNL, 169, M_COLS, m_labels, cells, formulas),
        }
    )
    metrics.append(
        {
            "id": "pnl_m_trip",
            "sheet": PNL,
            "row": 136,
            "label": "Total Trip Costs (tháng)",
            "kind": "monthly-yr1",
            "series": series_for(ws_pnl, v_pnl, PNL, 136, M_COLS, m_labels, cells, formulas),
        }
    )
    metrics.append(
        {
            "id": "pnl_m_marketing",
            "sheet": PNL,
            "row": 138,
            "label": "Total Sales & Marketing (tháng)",
            "kind": "monthly-yr1",
            "series": series_for(ws_pnl, v_pnl, PNL, 138, M_COLS, m_labels, cells, formulas),
        }
    )
    metrics.append(
        {
            "id": "pnl_m_techops",
            "sheet": PNL,
            "row": 147,
            "label": "Total Tech Ops (tháng)",
            "kind": "monthly-yr1",
            "series": series_for(ws_pnl, v_pnl, PNL, 147, M_COLS, m_labels, cells, formulas),
        }
    )
    metrics.append(
        {
            "id": "pnl_m_total_expense",
            "sheet": PNL,
            "row": 205,
            "label": "Total Expense (tháng)",
            "kind": "monthly-yr1",
            "series": series_for(ws_pnl, v_pnl, PNL, 205, M_COLS, m_labels, cells, formulas),
        }
    )
    metrics.append(
        {
            "id": "pnl_m_net_income",
            "sheet": PNL,
            "row": 207,
            "label": "Net Income (tháng)",
            "kind": "monthly-yr1",
            "series": series_for(ws_pnl, v_pnl, PNL, 207, M_COLS, m_labels, cells, formulas),
        }
    )
    metrics.append(
        {
            "id": "opex_rent",
            "sheet": OPEX,
            "row": 6,
            "label": "Rent (OPEX-M)",
            "kind": "monthly-opex",
            "series": [
                {
                    "periodLabel": lab,
                    "a1": f"{get_column_letter(pnl_col + 1)}6",
                    "col": pnl_col + 1,
                    "formula": None,
                    "cached": cells.get(cell_key(OPEX, pnl_col + 1, 6)),
                }
                for pnl_col, lab in zip(M_COLS, m_labels)
            ],
        }
    )

    pnl_y_rows = {
        "product_revenue": (10, "Product Revenue"),
        "cogs": (11, "Cost of Goods Sold"),
        "gross_margin_usd": (12, "Gross Margin $"),
        "gross_margin_pct": (13, "Gross Margin %"),
    }
    for mid, (row, label) in pnl_y_rows.items():
        metrics.append(
            {
                "id": mid,
                "sheet": PNL,
                "row": row,
                "label": label,
                "kind": "annual",
                "series": series_for(ws_pnl, v_pnl, PNL, row, YR_COLS, YR_LABELS, cells, formulas),
            }
        )
    for row in (10, 11, 12, 13):
        for col in YR_COLS[1:]:
            freeze(formulas, PNL, col, row)

    metrics.append(
        {
            "id": "fcast_mix",
            "sheet": FCAST,
            "row": 35,
            "label": "Mix bán (forecast)",
            "kind": "forecast",
            "series": series_for(ws_fc, v_fc, FCAST, 35, FCAST_COLS, m_labels, cells, formulas),
        }
    )
    metrics.append(
        {
            "id": "fcast_units",
            "sheet": FCAST,
            "row": 36,
            "label": "Units (forecast ROUND)",
            "kind": "forecast",
            "series": series_for(ws_fc, v_fc, FCAST, 36, FCAST_COLS, m_labels, cells, formulas),
        }
    )

    # --- Wave 5: WC + CAPEX leaves (editable constants) ---
    for col in CF_M_COLS:  # D..O same letters on AR/INV
        put_cell(ws_ar, v_ar, AR, col, 19, cells, formulas)  # ending AR
        put_cell(ws_ar, v_ar, AR, col, 20, cells, formulas)  # ΔAR
        freeze(formulas, AR, col, 19)
        freeze(formulas, AR, col, 20)
        put_cell(ws_inv, v_inv, INV, col, 43, cells, formulas)  # ΁Einventory $
        put_cell(ws_inv, v_inv, INV, col, 48, cells, formulas)  # ending inventory
        put_cell(ws_inv, v_inv, INV, col, 69, cells, formulas)  # AP balance
        put_cell(ws_inv, v_inv, INV, col, 70, cells, formulas)  # ΔAP
        for r in (43, 48, 69, 70):
            freeze(formulas, INV, col, r)
    for col in CAPEX_COLS:
        put_cell(ws_cx, v_cx, CAPEX, col, 40, cells, formulas)  # total CAPEX month
        freeze(formulas, CAPEX, col, 40)
    for col in list(range(4, 16)):  # D..O FA
        put_cell(ws_fa, v_fa, FA, col, 19, cells, formulas)
        put_cell(ws_fa, v_fa, FA, col, 22, cells, formulas)
        freeze(formulas, FA, col, 19)
        freeze(formulas, FA, col, 22)

    metrics.append(
        {
            "id": "wc_ar_delta",
            "sheet": AR,
            "row": 20,
            "label": "΁EAR (tháng)",
            "kind": "monthly-wc",
            "series": series_for(ws_ar, v_ar, AR, 20, CF_M_COLS, m_labels, cells, formulas),
        }
    )
    # re-freeze after series_for re-added formulas
    for col in CF_M_COLS:
        freeze(formulas, AR, col, 20)

    metrics.append(
        {
            "id": "wc_inv_delta",
            "sheet": INV,
            "row": 43,
            "label": "΁EInventory $ (tháng)",
            "kind": "monthly-wc",
            "series": [
                {
                    "periodLabel": lab,
                    "a1": f"{get_column_letter(col)}43",
                    "col": col,
                    "formula": None,
                    "cached": cells.get(cell_key(INV, col, 43)),
                }
                for col, lab in zip(CF_M_COLS, m_labels)
            ],
        }
    )
    metrics.append(
        {
            "id": "wc_ap_delta",
            "sheet": INV,
            "row": 70,
            "label": "΁EAP (tháng)",
            "kind": "monthly-wc",
            "series": [
                {
                    "periodLabel": lab,
                    "a1": f"{get_column_letter(col)}70",
                    "col": col,
                    "formula": None,
                    "cached": cells.get(cell_key(INV, col, 70)),
                }
                for col, lab in zip(CF_M_COLS, m_labels)
            ],
        }
    )
    metrics.append(
        {
            "id": "capex_spend",
            "sheet": CAPEX,
            "row": 40,
            "label": "CAPEX spend (tháng)",
            "kind": "monthly-capex",
            "series": [
                {
                    "periodLabel": lab,
                    "a1": f"{get_column_letter(col)}40",
                    "col": col,
                    "formula": None,
                    "cached": cells.get(cell_key(CAPEX, col, 40)),
                }
                for col, lab in zip(CAPEX_COLS, m_labels)
            ],
        }
    )

    # --- Cash Flow YR1 monthly + annual (WC/CAPEX live) ---
    for col in CF_M_COLS:
        for row in (35, 38, 39, 40, 41, 42, 43, 45, 48, 49, 50, 53, 55, 57, 58):
            put_cell(ws_cf, v_cf, CF, col, row, cells, formulas)
    # freeze financing + monthly cash rollforward only
    for col in CF_M_COLS:
        for row in (42, 49, 53, 55, 57, 58):
            freeze(formulas, CF, col, row)
    # live: 35 NI, 38 Dep, 39 AR, 40 Inv, 41 AP, 43 adj, 45 ops, 48 CAPEX, 50 invest

    cf_annual_rows = {
        "cf_net_income": (5, "Net Income"),
        "cf_dep": (8, "Depreciation"),
        "cf_ar_adj": (9, "΁EAR (CF adj)"),
        "cf_inv_adj": (10, "΁EInventory (CF adj)"),
        "cf_ap_adj": (11, "΁EAP (CF adj)"),
        "cf_total_adj": (13, "Total Adjustments"),
        "cf_operating": (15, "Net Cash  EOperating"),
        "cf_capex": (18, "Purchase of Capital Assets"),
        "cf_investing": (20, "Net Cash  EInvesting"),
        "cf_financing": (23, "Stockholders Contribution"),
        "cf_net_change": (25, "Net increase/(decrease) in cash"),
        "cf_beg_cash": (27, "Cash  Ebeginning"),
        "cf_ending_cash": (28, "Cash  Eending"),
    }
    for row in (5, 8, 9, 10, 11, 12, 13, 15, 18, 20, 23, 25, 27, 28):
        for col in CF_YR_COLS:
            put_cell(ws_cf, v_cf, CF, col, row, cells, formulas)
    put_cell(ws_cf, v_cf, CF, col_idx("C"), 28, cells, formulas)

    for mid, (row, label) in cf_annual_rows.items():
        metrics.append(
            {
                "id": mid,
                "sheet": CF,
                "row": row,
                "label": label,
                "kind": "annual-cf",
                "series": [
                    {
                        "periodLabel": lab,
                        "a1": f"{get_column_letter(col)}{row}",
                        "col": col,
                        "formula": formulas.get(cell_key(CF, col, row)),
                        "cached": cells.get(cell_key(CF, col, row)),
                    }
                    for col, lab in zip(CF_YR_COLS, YR_LABELS)
                ],
            }
        )

    # Live YR1 only; freeze YR2–YR5 annual
    for row in (5, 8, 9, 10, 11, 12, 13, 15, 18, 20, 23, 25, 27, 28):
        for col in CF_YR_COLS[1:]:
            freeze(formulas, CF, col, row)
    # financing + beginning cash still frozen leaves
    for row in (12, 23, 27):
        freeze(formulas, CF, CF_YR_COLS[0], row)
    freeze(formulas, CF, col_idx("C"), 28)
    # D8–D11, D18 stay LIVE (SUM of monthly WC/CAPEX/Dep)

    # --- Balance sheet ---
    bs_rows = {
        "bs_cash": (7, "Cash"),
        "bs_total_assets": (17, "Total Assets"),
        "bs_total_liab": (31, "Total Liabilities"),
        "bs_total_equity": (37, "Total Equity"),
        "bs_total_l_and_e": (39, "Total Liabilities & Equity"),
    }
    for mid, (row, label) in bs_rows.items():
        ser = series_for(ws_bs, v_bs, BS, row, BS_YR_COLS, YR_LABELS, cells, formulas)
        for col in BS_YR_COLS:
            freeze(formulas, BS, col, row)
        metrics.append(
            {
                "id": mid,
                "sheet": BS,
                "row": row,
                "label": label,
                "kind": "annual-bs",
                "series": ser,
            }
        )

    def live_yr1(mid: str, sheet: str, a1: str, label: str) -> None:
        col = col_idx("".join(ch for ch in a1 if ch.isalpha()))
        row = int("".join(ch for ch in a1 if ch.isdigit()))
        metrics.append(
            {
                "id": mid,
                "sheet": sheet,
                "row": row,
                "label": label,
                "kind": "annual-bs-live",
                "series": [
                    {
                        "periodLabel": "YR 1",
                        "a1": a1,
                        "col": col,
                        "formula": formulas.get(f"{sheet}!{a1}"),
                        "cached": cells.get(f"{sheet}!{a1}"),
                    }
                ],
            }
        )

    live_yr1("bs_cash_from_cf_yr1", CF, "D28", "Cash YR1 (live từ CF)")
    live_yr1("bs_ar_end_yr1", AR, "O19", "AR cuối YR1 (live leaf)")
    live_yr1("bs_inv_end_yr1", INV, "O48", "Inventory cuối YR1 (live leaf)")
    live_yr1("bs_fa_end_yr1", FA, "O19", "Fixed Assets cuối YR1 (live leaf)")

    # --- Wave 6: Valuation CAP RATE + NPV + ownership ---
    # Risk premia inputs (First Round = col C)
    for col in (3, 4, 5):  # C D E rounds
        for row in range(12, 41):
            put_cell(ws_vdb, v_vdb, VAL_DB, col, row, cells, formulas)
            # keep premia as constants (editable subset below)
            if not (row == 41):
                freeze(formulas, VAL_DB, col, row)
        put_cell(ws_vdb, v_vdb, VAL_DB, col, 41, cells, formulas)  # CAP RATE = SUM  Elive

    # NPV cash-flow series I6:BK6 (frozen CF path)
    for col in range(9, 64):  # I..BK
        put_cell(ws_val, v_val, VAL, col, 6, cells, formulas)
        freeze(formulas, VAL, col, 6)

    # Round summary + NPV / ownership
    for addr in ["C34", "D34", "E34", "F34", "C35", "D35", "E35", "F35", "C36", "D36", "E36", "F36"]:
        c = col_idx("".join(ch for ch in addr if ch.isalpha()))
        r = int("".join(ch for ch in addr if ch.isdigit()))
        put_cell(ws_val, v_val, VAL, c, r, cells, formulas)
    # cash needed E34 = D28*-1  Eseed D28 on VALUE
    put_cell(ws_val, v_val, VAL, col_idx("D"), 28, cells, formulas)
    freeze(formulas, VAL, col_idx("D"), 28)
    put_cell(ws_val, v_val, VAL, col_idx("E"), 28, cells, formulas)
    freeze(formulas, VAL, col_idx("E"), 28)

    # Cap table arithmetic (founder shares hardcoded; deep H42/IRR chain frozen)
    for addr in [
        "C13",
        "D42",
        "D43",
        "E44",
        "D45",
        "D46",
        "D47",
        "D48",
        "F42",
        "F43",
        "D52",
        "E53",
        "G52",
        "D54",
        "D55",
        "D56",
        "C69",
        "D69",
        "C70",
        "D70",
        "E70",
        "F70",
    ]:
        c = col_idx("".join(ch for ch in addr if ch.isalpha()))
        r = int("".join(ch for ch in addr if ch.isdigit()))
        put_cell(ws_val, v_val, VAL, c, r, cells, formulas)
    for addr in ["C13", "D45", "D46", "C70", "D70", "E70", "F70"]:
        c = col_idx("".join(ch for ch in addr if ch.isalpha()))
        r = int("".join(ch for ch in addr if ch.isdigit()))
        freeze(formulas, VAL, c, r)

    def metric_scalar(mid: str, sheet: str, a1: str, label: str, kind: str) -> None:
        c = col_idx("".join(ch for ch in a1 if ch.isalpha()))
        r = int("".join(ch for ch in a1 if ch.isdigit()))
        metrics.append(
            {
                "id": mid,
                "sheet": sheet,
                "row": r,
                "label": label,
                "kind": kind,
                "series": [
                    {
                        "periodLabel": "Point",
                        "a1": a1,
                        "col": c,
                        "formula": formulas.get(f"{sheet}!{a1}"),
                        "cached": cells.get(f"{sheet}!{a1}"),
                    }
                ],
            }
        )

    metric_scalar("val_cap_rate_r1", VAL_DB, "C41", "CAP RATE (First Round)", "valuation")
    metric_scalar("val_npv_r1", VAL, "D34", "NPV First Round", "valuation")
    metric_scalar("val_cash_needed_r1", VAL, "E34", "Cash needed First Round", "valuation")
    metric_scalar("val_ownership_r1", VAL, "F34", "% Ownership Investor 1", "valuation")
    metric_scalar("val_shares_inv1", VAL, "D54", "Investor 1 shares issued", "valuation")
    metric_scalar("val_price_share_r1", VAL, "D56", "Value per share (post R1)", "valuation")

    # --- Ratios YR1 (col D)  Eseed BS/P&L leaves, live ratio formulas ---
    # P&L annual feeds used by ANALYSIS (software/service/NI)
    for row in (18, 23, 103):
        put_cell(ws_pnl, v_pnl, PNL, 5, row, cells, formulas)
        freeze(formulas, PNL, 5, row)
    for row, cols in [
        (5, [4, 5, 6, 7, 8]),
        (6, [4, 5, 6, 7, 8]),
        (14, [4, 5, 6, 7, 8]),
        (15, [4, 5, 6, 7, 8]),
        (20, [4, 5, 6, 7, 8]),
        (21, [4, 5, 6, 7, 8]),
        (22, [4, 5, 6, 7, 8]),
        (28, [4]),
        (33, [4]),
        (113, [4, 5, 6, 7, 8]),
        (150, [4]),
        (151, [4]),
        (152, [4]),
        (153, [4]),
        (166, [4]),
        (168, [4]),
        (180, [4]),
    ]:
        for col in cols:
            put_cell(ws_ratio, v_ratio, RATIO, col, row, cells, formulas)
    # freeze deep BS leaves; keep ratio formulas + P&L pulls live for YR1 (D)
    for row in (150, 151, 152, 153, 166, 168, 180):
        freeze(formulas, RATIO, 4, row)
    # YR2 E ratio formulas: freeze (denominators not fully seeded)
    for row in (5, 6, 14, 15, 20, 21, 22, 28, 33, 113):
        for col in (5, 6, 7, 8):
            freeze(formulas, RATIO, col, row)

    metrics.append(
        {
            "id": "ratio_current",
            "sheet": RATIO,
            "row": 5,
            "label": "Current Ratio",
            "kind": "annual-ratio",
            "series": [
                {
                    "periodLabel": lab,
                    "a1": f"{get_column_letter(col)}5",
                    "col": col,
                    "formula": formulas.get(cell_key(RATIO, col, 5)),
                    "cached": cells.get(cell_key(RATIO, col, 5)),
                }
                for col, lab in zip([4, 5, 6, 7, 8], ["YR 1", "YR 2", "YR 3", "YR 4", "YR 5"])
            ],
        }
    )
    metrics.append(
        {
            "id": "ratio_quick",
            "sheet": RATIO,
            "row": 6,
            "label": "Quick Ratio",
            "kind": "annual-ratio",
            "series": [
                {
                    "periodLabel": lab,
                    "a1": f"{get_column_letter(col)}6",
                    "col": col,
                    "formula": formulas.get(cell_key(RATIO, col, 6)),
                    "cached": cells.get(cell_key(RATIO, col, 6)),
                }
                for col, lab in zip([4, 5, 6, 7, 8], YR_LABELS)
            ],
        }
    )
    metrics.append(
        {
            "id": "ratio_profit_margin",
            "sheet": RATIO,
            "row": 14,
            "label": "Profit Margin",
            "kind": "annual-ratio",
            "series": [
                {
                    "periodLabel": lab,
                    "a1": f"{get_column_letter(col)}14",
                    "col": col,
                    "formula": formulas.get(cell_key(RATIO, col, 14)),
                    "cached": cells.get(cell_key(RATIO, col, 14)),
                }
                for col, lab in zip([4, 5, 6, 7, 8], YR_LABELS)
            ],
        }
    )
    metrics.append(
        {
            "id": "ratio_roe",
            "sheet": RATIO,
            "row": 15,
            "label": "Return on Equity",
            "kind": "annual-ratio",
            "series": [
                {
                    "periodLabel": lab,
                    "a1": f"{get_column_letter(col)}15",
                    "col": col,
                    "formula": formulas.get(cell_key(RATIO, col, 15)),
                    "cached": cells.get(cell_key(RATIO, col, 15)),
                }
                for col, lab in zip([4, 5, 6, 7, 8], YR_LABELS)
            ],
        }
    )

    # Live charts: Product Revenue + NI monthly (engine cells)
    chart_rev = []
    chart_ni = []
    for col, lab in zip(M_COLS, m_labels):
        chart_rev.append(
            {
                "periodLabel": lab,
                "a1": f"{get_column_letter(col)}114",
                "col": col,
                "formula": formulas.get(cell_key(PNL, col, 114)),
                "cached": cells.get(cell_key(PNL, col, 114)),
            }
        )
        chart_ni.append(
            {
                "periodLabel": lab,
                "a1": f"{get_column_letter(col)}207",
                "col": col,
                "formula": formulas.get(cell_key(PNL, col, 207)),
                "cached": cells.get(cell_key(PNL, col, 207)),
            }
        )
    # keep CHARTDAT snapshot row for reference (frozen)
    for col in range(3, 15):
        put_cell(ws_ch, v_ch, CHART, col, 22, cells, formulas)
        freeze(formulas, CHART, col, 22)

    editable = [
        {
            "id": "inp_fcast_capacity",
            "sheet": FCAST,
            "a1": "B10",
            "name": "Công suất bán (forecast)",
            "value": cells.get(f"{FCAST}!B10", 50.0),
            "unit": "units",
            "affects": ["fcast_units", "product_revenue", "cf_net_income", "cf_ending_cash"],
        },
        {
            "id": "inp_mix_m10",
            "sheet": FCAST,
            "a1": "L35",
            "name": "Mix M10",
            "value": cells.get(f"{FCAST}!L35", 0.25),
            "unit": "fraction",
            "affects": ["cf_ending_cash"],
        },
        {
            "id": "inp_mix_m11",
            "sheet": FCAST,
            "a1": "M35",
            "name": "Mix M11",
            "value": cells.get(f"{FCAST}!M35", 0.25),
            "unit": "fraction",
            "affects": ["cf_ending_cash"],
        },
        {
            "id": "inp_mix_m12",
            "sheet": FCAST,
            "a1": "N35",
            "name": "Mix M12",
            "value": cells.get(f"{FCAST}!N35", 0.5),
            "unit": "fraction",
            "affects": ["cf_ending_cash"],
        },
        {
            "id": "inp_opex_rent_m12",
            "sheet": OPEX,
            "a1": "Q6",
            "name": "Thuê văn phòng M12 (OPEX)",
            "value": cells.get(f"{OPEX}!Q6", 3400.0),
            "unit": "USD",
            "group": "opex",
            "affects": ["pnl_m_total_expense", "pnl_m_net_income", "cf_ending_cash"],
        },
        {
            "id": "inp_opex_patent_m1",
            "sheet": OPEX,
            "a1": "F31",
            "name": "Patent Protection M1 (OPEX)",
            "value": cells.get(f"{OPEX}!F31", 20000.0),
            "unit": "USD",
            "group": "opex",
            "affects": ["pnl_m_total_expense", "pnl_m_net_income", "cf_ending_cash"],
            "note": "OPEX!F31 ↁETotal Legal F32 ↁEP&L E197 ↁEExpense/NI/CF",
        },
        {
            "id": "inp_cosm_trade_m10",
            "sheet": COSM,
            "a1": "M14",
            "name": "Trade Shows M10 (COSM)",
            "value": cells.get(f"{COSM}!M14", 12500.0),
            "unit": "USD",
            "group": "cosm",
            "affects": ["pnl_m_marketing", "pnl_m_total_expense", "pnl_m_net_income", "cf_ending_cash"],
            "note": "COSM!M14 ↁEM19 ↁEP&L N133 ↁES&M ↁEExpense",
        },
        {
            "id": "inp_cosm_host_m1",
            "sheet": COSM,
            "a1": "D7",
            "name": "Web Site Hosting M1 (COSM)",
            "value": cells.get(f"{COSM}!D7", 250.0),
            "unit": "USD",
            "group": "cosm",
            "affects": ["pnl_m_marketing", "pnl_m_total_expense", "cf_ending_cash"],
        },
        {
            "id": "inp_dev_host_m12",
            "sheet": DEV,
            "a1": "P20",
            "name": "Hosting Services M12 (DEV)",
            "value": cells.get(f"{DEV}!P20", 2500.0),
            "unit": "USD",
            "group": "dev",
            "affects": ["pnl_m_techops", "pnl_m_total_expense", "pnl_m_net_income", "cf_ending_cash"],
            "note": "DEV!P20 ↁEP30 ↁEP&L P142 ↁETech Ops ↁEExpense",
        },
        {
            "id": "inp_dev_soft_m1",
            "sheet": DEV,
            "a1": "E34",
            "name": "Software & Licenses M1 (DEV SoftDev)",
            "value": cells.get(f"{DEV}!E34", 5500.0),
            "unit": "USD",
            "group": "dev",
            "affects": ["pnl_m_techops", "pnl_m_total_expense", "cf_ending_cash"],
        },
        {
            "id": "inp_ar_delta_m12",
            "sheet": AR,
            "a1": "O20",
            "name": "΁EAR M12",
            "value": cells.get(f"{AR}!O20", 25470.0),
            "unit": "USD",
            "affects": ["cf_ar_adj", "cf_operating", "cf_ending_cash"],
            "note": "AR!O20 ↁECF O39=-΁EↁESUM YR1",
        },
        {
            "id": "inp_inv_delta_m12",
            "sheet": INV,
            "a1": "O43",
            "name": "΁EInventory M12",
            "value": cells.get(f"{INV}!O43", 39750.0),
            "unit": "USD",
            "affects": ["cf_inv_adj", "cf_ending_cash"],
        },
        {
            "id": "inp_ap_delta_m12",
            "sheet": INV,
            "a1": "O70",
            "name": "΁EAP M12",
            "value": cells.get(f"{INV}!O70", 36750.0),
            "unit": "USD",
            "affects": ["cf_ap_adj", "cf_ending_cash"],
        },
        {
            "id": "inp_capex_m1",
            "sheet": CAPEX,
            "a1": "F40",
            "name": "CAPEX M1 (YR1)",
            "value": cells.get(f"{CAPEX}!F40", 53500.0),
            "unit": "USD",
            "affects": ["cf_capex", "cf_investing", "cf_ending_cash"],
            "note": "CAPEX!F40 ↁECF D48=-spend",
        },
        {
            "id": "inp_rf_r1",
            "sheet": VAL_DB,
            "a1": "C12",
            "name": "Rf (First Round)",
            "value": cells.get(f"{VAL_DB}!C12", 0.06),
            "unit": "fraction",
            "affects": ["val_cap_rate_r1", "val_npv_r1", "val_ownership_r1"],
        },
        {
            "id": "inp_size_prem_r1",
            "sheet": VAL_DB,
            "a1": "C13",
            "name": "Size risk premium (R1)",
            "value": cells.get(f"{VAL_DB}!C13", 0.10),
            "unit": "fraction",
            "affects": ["val_cap_rate_r1", "val_npv_r1"],
        },
        {
            "id": "inp_founder_risk_r1",
            "sheet": VAL_DB,
            "a1": "C16",
            "name": "Founder Risk (R1)",
            "value": cells.get(f"{VAL_DB}!C16", 0.02),
            "unit": "fraction",
            "affects": ["val_cap_rate_r1", "val_npv_r1"],
        },
        {
            "id": "inp_staff_ceo_annual",
            "sheet": STAFF,
            "a1": "B10",
            "name": "CEO annual salary",
            "value": cells.get(f"{STAFF}!B10", 175000.0),
            "unit": "USD",
            "group": "staff",
            "affects": ["pnl_m_payroll", "pnl_m_total_expense", "pnl_m_net_income", "cf_ending_cash"],
            "note": "STAFF!B10 ↁEC10=B10/12 ↁES165 ↁES212 ↁEP&L P150",
        },
        {
            "id": "inp_staff_ceo_fte_m12",
            "sheet": STAFF,
            "a1": "S10",
            "name": "CEO FTE M12",
            "value": cells.get(f"{STAFF}!S10", 1.0),
            "unit": "FTE",
            "group": "staff",
            "affects": ["pnl_m_payroll", "pnl_m_total_expense", "cf_ending_cash"],
            "note": "STAFF!S10 ÁEC10 ÁESTAFFPLAN!C30 ↁEExec payroll",
        },
        {
            "id": "inp_staff_ceo_adj",
            "sheet": STAFFPLAN,
            "a1": "C30",
            "name": "CEO salary adjustment factor",
            "value": cells.get(f"{STAFFPLAN}!C30", 0.6),
            "unit": "fraction",
            "group": "staff",
            "affects": ["pnl_m_payroll", "pnl_m_total_expense", "cf_ending_cash"],
            "note": "STAFFPLAN!C30 ↁESTAFF S166 ↁEadjusted comp ↁES212",
        },
        {
            "id": "inp_staff_cio_adj",
            "sheet": STAFFPLAN,
            "a1": "C42",
            "name": "CIO salary adjustment factor",
            "value": cells.get(f"{STAFFPLAN}!C42", 0.6),
            "unit": "fraction",
            "group": "staff",
            "affects": ["pnl_m_payroll", "pnl_m_total_expense", "cf_ending_cash"],
        },
        {
            "id": "inp_staff_tech_m12",
            "sheet": STAFF,
            "a1": "S533",
            "name": "STAFF TechOps salary M12",
            "value": cells.get(f"{STAFF}!S533", 0.0),
            "unit": "USD",
            "group": "staff",
            "affects": ["pnl_m_payroll", "cf_ending_cash"],
            "note": "Frozen Tech leaf  Efull Tech FTE DAG deferred",
        },
        {
            "id": "inp_trip_ds_airfare",
            "sheet": TRIPCALC,
            "a1": "D19",
            "name": "Trip airfare (Direct Sales)",
            "value": cells.get(f"{TRIPCALC}!D19", 650.0),
            "unit": "USD",
            "group": "trip",
            "affects": ["pnl_m_trip", "pnl_m_total_expense", "cf_ending_cash"],
            "note": "TRIPCALC!D19 ↁED23 ↁETRIPPLAN L120 ↁECOSM K40 ↁEP&L L136 (M8)",
        },
        {
            "id": "inp_trip_ds_count_m8",
            "sheet": TRIPPLAN,
            "a1": "L110",
            "name": "Direct Sales trips M8",
            "value": cells.get(f"{TRIPPLAN}!L110", 1.0),
            "unit": "count",
            "group": "trip",
            "affects": ["pnl_m_trip", "pnl_m_total_expense", "cf_ending_cash"],
        },
    ]

    bundle = {
        "schemaVersion": "cbm-pilot-bundle-10",
        "source": XLSX.name,
        "extractedAt": datetime.now(timezone.utc).isoformat(),
        "annualPeriodLabels": YR_LABELS,
        "monthlyPeriodLabels": m_labels,
        "cfPeriodLabels": YR_LABELS,
        "editableInputs": editable,
        "metrics": metrics,
        "chartMetrics": [
            {
                "id": "chart_revenue_m12",
                "sheet": PNL,
                "row": 114,
                "label": "Product Revenue (tháng, live)",
                "kind": "chart-monthly",
                "series": chart_rev,
            },
            {
                "id": "chart_ni_m12",
                "sheet": PNL,
                "row": 207,
                "label": "Net Income (tháng, live)",
                "kind": "chart-monthly",
                "series": chart_ni,
            },
        ],
        "cells": cells,
        "formulas": formulas,
        "recomputeMode": "topo",
        "wave": "12-staff-fte-exec",
    }

    parity: dict = {
        "schemaVersion": "cbm-parity-pilot-10",
        "ok": True,
        "annualGm": [],
        "cf": {},
        "bs": {},
        "valuation": {},
        "staff": {},
        "trip": {},
        "cosm": {},
        "dev": {},
        "opex": {},
    }
    for col, lab in zip(YR_COLS, YR_LABELS):
        rev = cells.get(cell_key(PNL, col, 10))
        gm = cells.get(cell_key(PNL, col, 12))
        pct = cells.get(cell_key(PNL, col, 13))
        calc = (gm / rev) if rev and gm is not None and rev else None
        ok = calc is not None and pct is not None and abs(calc - pct) < 1e-6
        parity["annualGm"].append({"period": lab, "ok": ok})
        parity["ok"] = parity["ok"] and ok

    # CF YR1: D15 == D5+D13 ; D28 == D27+D25
    d5, d13, d15 = cells.get(f"{CF}!D5"), cells.get(f"{CF}!D13"), cells.get(f"{CF}!D15")
    d25, d27, d28 = cells.get(f"{CF}!D25"), cells.get(f"{CF}!D27"), cells.get(f"{CF}!D28")
    if None not in (d5, d13, d15):
        ok = abs((d5 + d13) - d15) < 1e-4
        parity["cf"]["operating"] = {"ok": ok, "excel": d15, "calc": d5 + d13}
        parity["ok"] = parity["ok"] and ok
    if None not in (d25, d27, d28):
        ok = abs((d27 + d25) - d28) < 1e-4
        parity["cf"]["ending"] = {"ok": ok, "excel": d28, "calc": d27 + d25}
        parity["ok"] = parity["ok"] and ok

    # BS YR1 balance: assets ≁EL+E
    a = cells.get(f"{BS}!E17")
    le = cells.get(f"{BS}!E39")
    if a is not None and le is not None:
        ok = abs(a - le) < 1e-4
        parity["bs"]["balance"] = {"ok": ok, "assets": a, "lAndE": le}
        parity["ok"] = parity["ok"] and ok

    # CAP RATE = SUM(C12:C40)
    cap = cells.get(f"{VAL_DB}!C41")
    premia = sum(cells.get(f"{VAL_DB}!C{r}", 0.0) for r in range(12, 41))
    if cap is not None:
        ok = abs(cap - premia) < 1e-9
        parity["valuation"]["capRate"] = {"ok": ok, "excel": cap, "calc": premia}
        parity["ok"] = parity["ok"] and ok
    own = cells.get(f"{VAL}!F34")
    npv = cells.get(f"{VAL}!D34")
    cash = cells.get(f"{VAL}!E34")
    if None not in (own, npv, cash) and npv:
        ok = abs(own - cash / npv) < 1e-6
        parity["valuation"]["ownership"] = {"ok": ok, "excel": own, "calc": cash / npv}
        parity["ok"] = parity["ok"] and ok

    # Payroll M1: P&L F169 ≁EF154+F161+F167
    f154 = cells.get(f"{PNL}!F154")
    f161 = cells.get(f"{PNL}!F161")
    f167 = cells.get(f"{PNL}!F167")
    f169 = cells.get(f"{PNL}!F169")
    if None not in (f154, f161, f167, f169):
        ok = abs((f154 + f161 + f167) - f169) < 1e-4
        parity["staff"]["payrollM1"] = {"ok": ok, "excel": f169, "calc": f154 + f161 + f167}
        parity["ok"] = parity["ok"] and ok

    # Exec FTE M12: S165 = S10*C10 ; S167 = S165*C30 ; S212 ≁ES210+S211
    s10 = cells.get(f"{STAFF}!S10")
    c10 = cells.get(f"{STAFF}!C10")
    s165 = cells.get(f"{STAFF}!S165")
    c30 = cells.get(f"{STAFFPLAN}!C30")
    s167 = cells.get(f"{STAFF}!S167")
    s210 = cells.get(f"{STAFF}!S210")
    s211 = cells.get(f"{STAFF}!S211")
    s212 = cells.get(f"{STAFF}!S212")
    p150 = cells.get(f"{PNL}!P150")
    if None not in (s10, c10, s165):
        ok = abs(s10 * c10 - s165) < 1e-3
        parity["staff"]["ceoBaseM12"] = {"ok": ok, "excel": s165, "calc": s10 * c10}
        parity["ok"] = parity["ok"] and ok
    if None not in (s165, c30, s167):
        ok = abs(s165 * c30 - s167) < 1e-3
        parity["staff"]["ceoAdjM12"] = {"ok": ok, "excel": s167, "calc": s165 * c30}
        parity["ok"] = parity["ok"] and ok
    if None not in (s210, s211, s212, p150):
        ok = abs((s210 + s211) - s212) < 1e-3 and abs(s212 - p150) < 1e-3
        parity["staff"]["execToPnl"] = {
            "ok": ok,
            "s212": s212,
            "calc": s210 + s211,
            "pnl": p150,
        }
        parity["ok"] = parity["ok"] and ok

    # Trip M7: L120 = D23 * L110 ; L124 includes L120 ; P&L L136 = COSM K40
    d23 = cells.get(f"{TRIPCALC}!D23")
    l110 = cells.get(f"{TRIPPLAN}!L110")
    l120 = cells.get(f"{TRIPPLAN}!L120")
    l124 = cells.get(f"{TRIPPLAN}!L124")
    k40 = cells.get(f"{COSM}!K40")
    l136 = cells.get(f"{PNL}!L136")
    if None not in (d23, l110, l120):
        ok = abs(d23 * l110 - l120) < 1e-4
        parity["trip"]["unitTimesCount"] = {"ok": ok, "excel": l120, "calc": d23 * l110}
        parity["ok"] = parity["ok"] and ok
    if None not in (l124, k40, l136):
        ok = abs(l124 - k40) < 1e-4 and abs(k40 - l136) < 1e-4
        parity["trip"]["toPnl"] = {"ok": ok, "tripplan": l124, "cosm": k40, "pnl": l136}
        parity["ok"] = parity["ok"] and ok

    # COSM ↁEP&L M10: N133 == M19 ; marketing total N138
    m19, n133 = cells.get(f"{COSM}!M19"), cells.get(f"{PNL}!N133")
    if None not in (m19, n133):
        ok = abs(m19 - n133) < 1e-4
        parity["cosm"]["tradeToPnl"] = {"ok": ok, "cosm": m19, "pnl": n133}
        parity["ok"] = parity["ok"] and ok

    # DEV ↁEP&L M1: E147 == SUM(E141:E146)
    e_tech = [cells.get(f"{PNL}!E{r}") for r in (141, 142, 143, 144, 145, 146)]
    e147 = cells.get(f"{PNL}!E147")
    if None not in e_tech and e147 is not None:
        calc = sum(e_tech)
        ok = abs(calc - e147) < 1e-4
        parity["dev"]["techOpsM1"] = {"ok": ok, "excel": e147, "calc": calc}
        parity["ok"] = parity["ok"] and ok

    # OPEX patent leaf ↁETotal Legal
    f31, f32 = cells.get(f"{OPEX}!F31"), cells.get(f"{OPEX}!F32")
    f29, f30 = cells.get(f"{OPEX}!F29", 0.0), cells.get(f"{OPEX}!F30", 0.0)
    if f32 is not None:
        ok = abs((f29 + f30 + f31) - f32) < 1e-4
        parity["opex"]["legalM1"] = {"ok": ok, "excel": f32, "calc": f29 + f30 + f31}
        parity["ok"] = parity["ok"] and ok

    text = json.dumps(bundle, ensure_ascii=False, indent=2)
    (OUT_DIR / "pilot.bundle.json").write_text(text, encoding="utf-8")
    VIEW_OUT.parent.mkdir(parents=True, exist_ok=True)
    VIEW_OUT.write_text(text, encoding="utf-8")
    (OUT_DIR / "parity.pilot.json").write_text(
        json.dumps(parity, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    print(
        json.dumps(
            {
                "cells": len(cells),
                "formulas": len(formulas),
                "metrics": len(metrics),
                "parityOk": parity["ok"],
                "schema": bundle["schemaVersion"],
            },
            indent=2,
        )
    )
    wb.close()
    wbv.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
