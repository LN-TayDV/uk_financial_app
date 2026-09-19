#!/usr/bin/env python3
"""
CBM Wave 0  Emachine-readable extract from Company Business Model xlsx.

Outputs under docs/excel-analysis/runtime/:
  - model.wave1.json   inputs + formula templates + periods + deps (FIN 3-stmt + CHARTDAT)
  - parity.sample.json cached Excel values for sample metrics ÁEperiods
  - extract.meta.json  run metadata

Does NOT evaluate formulas  Ethat is Wave 1 engine.
Reuses taxonomy from docs/excel-analysis/01 E3 (input vs formula; row-template collapse).
"""
from __future__ import annotations

import json
import re
import sys
from collections import defaultdict
from dataclasses import dataclass, asdict
from datetime import datetime, timezone
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[4]  # financial-app/
XLSX = ROOT / "docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"
OUT_DIR = Path(__file__).resolve().parents[1]

# Wave 1 scope  E3 statements + chart feeds that surface them
WAVE1_SHEETS = [
    "FIN-P&L_CWS",
    "FIN-CASHFLOW_CWS",
    "FIN-BALANCE_CWS",
    "FIN_CHARTDAT",
    "REV-COGS_CHARTDAT",
]

# Teaching / meta excluded (see 01-workbook-inventory)
SKIP_SHEETS = {"Table of Contents", "NAMING", "Chapter 11 Example", "Chapter 10-12 Top Model"}

CELL_REF_RE = re.compile(
    r"(?:(?P<sheet>'[^']+'|[A-Za-z0-9_& %.-]+)!)?"
    r"\$?(?P<col>[A-Z]{1,3})\$?(?P<row>\d+)",
    re.IGNORECASE,
)


def col_index(letter: str) -> int:
    n = 0
    for ch in letter.upper():
        n = n * 26 + (ord(ch) - 64)
    return n


def normalize_formula_shape(formula: str, origin_col: int, origin_row: int) -> str:
    """Collapse absolute/relative refs to R[dr]C[dc] relative to origin cell."""

    def repl(m: re.Match) -> str:
        sheet = m.group("sheet") or ""
        if sheet.startswith("'") and sheet.endswith("'"):
            sheet = sheet[1:-1]
        c = col_index(m.group("col"))
        r = int(m.group("row"))
        dc = c - origin_col
        dr = r - origin_row
        prefix = f"'{sheet}'!" if sheet else ""
        return f"{prefix}R[{dr}]C[{dc}]"

    # strip leading =
    body = formula[1:] if formula.startswith("=") else formula
    return CELL_REF_RE.sub(repl, body)


def extract_deps(formula: str, default_sheet: str) -> list[dict]:
    deps = []
    seen = set()
    body = formula[1:] if formula.startswith("=") else formula
    for m in CELL_REF_RE.finditer(body):
        sheet = m.group("sheet") or default_sheet
        if sheet.startswith("'") and sheet.endswith("'"):
            sheet = sheet[1:-1]
        key = (sheet, m.group("col").upper(), int(m.group("row")))
        if key in seen:
            continue
        seen.add(key)
        deps.append({"sheet": sheet, "col": key[1], "row": key[2], "a1": f"{key[1]}{key[2]}"})
    return deps


def detect_period_columns(ws) -> list[dict]:
    """
    Scan rows 1 E2 for year/month-like headers across columns.
    Returns list of {col, letter, label, kind}.
    """
    periods: list[dict] = []
    # Prefer a row that has many YR / month labels
    best_row = None
    best_hits: list[tuple[int, object]] = []
    for r in range(1, 13):
        hits = []
        for c in range(1, min(ws.max_column or 80, 90) + 1):
            v = ws.cell(r, c).value
            if v is None:
                continue
            s = str(v).strip()
            if re.match(r"^(YR|Y)\s*\d+", s, re.I) or re.match(r"^\d{4}$", s):
                hits.append((c, v))
            elif isinstance(v, datetime) or re.match(r"^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)", s, re.I):
                hits.append((c, v))
            elif re.match(r"^M\d+", s, re.I) or re.match(r"^\d{1,2}/\d{1,2}/\d{2,4}", s):
                hits.append((c, v))
        if len(hits) > len(best_hits):
            best_hits = hits
            best_row = r
    for c, v in best_hits:
        s = str(v)
        kind = "year" if re.search(r"YR|^\d{4}$", s, re.I) else "month"
        periods.append(
            {
                "col": c,
                "letter": get_column_letter(c),
                "label": s if not isinstance(v, datetime) else v.isoformat()[:10],
                "kind": kind,
                "headerRow": best_row,
            }
        )
    return periods


def row_label(ws, row: int, max_label_col: int = 4) -> str:
    for c in range(1, max_label_col + 1):
        v = ws.cell(row, c).value
        if isinstance(v, str) and v.strip() and not v.startswith("="):
            return v.strip()
    return f"ROW_{row}"


@dataclass
class InputCell:
    id: str
    sheet: str
    row: int
    col: int
    a1: str
    name: str
    value: float | int | None
    periodLabel: str | None


def main() -> int:
    if not XLSX.exists():
        print(f"ERROR: xlsx not found: {XLSX}", file=sys.stderr)
        return 1

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    print(f"Loading formulas: {XLSX.name}")
    wb_f = load_workbook(XLSX, data_only=False, read_only=False)
    print("Loading cached values…")
    wb_v = load_workbook(XLSX, data_only=True, read_only=False)

    sheets_out = []
    all_inputs: list[dict] = []
    all_templates: list[dict] = []
    parity_metrics: list[dict] = []
    inp_seq = 0
    frm_seq = 0

    for sheet_name in WAVE1_SHEETS:
        if sheet_name not in wb_f.sheetnames:
            # tolerate trailing spaces in CAPEX-style names
            match = next((n for n in wb_f.sheetnames if n.strip() == sheet_name.strip()), None)
            if not match:
                print(f"WARN: missing sheet {sheet_name!r}")
                continue
            sheet_name = match

        ws = wb_f[sheet_name]
        ws_v = wb_v[sheet_name]
        periods = detect_period_columns(ws)
        period_cols = {p["col"] for p in periods}
        if not period_cols:
            # fallback: numeric cols from 5..max
            period_cols = set(range(5, min((ws.max_column or 20), 70) + 1))
            periods = [
                {"col": c, "letter": get_column_letter(c), "label": get_column_letter(c), "kind": "col", "headerRow": None}
                for c in sorted(period_cols)
            ]

        # group formula shapes by (row, shape)
        shape_map: dict[tuple[int, str], list[dict]] = defaultdict(list)
        input_rows: dict[int, list[dict]] = defaultdict(list)

        max_r = min(ws.max_row or 1, 250)
        max_c = min(ws.max_column or 1, 90)

        for r in range(1, max_r + 1):
            label = row_label(ws, r)
            for c in range(1, max_c + 1):
                cell = ws.cell(r, c)
                v = cell.value
                if v is None:
                    continue
                a1 = f"{get_column_letter(c)}{r}"
                if isinstance(v, str) and v.startswith("="):
                    shape = normalize_formula_shape(v, c, r)
                    shape_map[(r, shape)].append(
                        {
                            "a1": a1,
                            "col": c,
                            "formula": v,
                            "deps": extract_deps(v, sheet_name),
                            "cached": ws_v.cell(r, c).value,
                            "periodLabel": next((p["label"] for p in periods if p["col"] == c), None),
                        }
                    )
                elif isinstance(v, (int, float)) and c in period_cols:
                    input_rows[r].append(
                        {
                            "a1": a1,
                            "col": c,
                            "value": v,
                            "periodLabel": next((p["label"] for p in periods if p["col"] == c), None),
                            "name": label,
                        }
                    )

        sheet_templates = []
        for (r, shape), cells in sorted(shape_map.items(), key=lambda x: (x[0][0], x[0][1])):
            if not cells:
                continue
            frm_seq += 1
            rep = cells[0]
            tid = f"FRM-W1-{frm_seq:04d}"
            metric = row_label(ws, r)
            entry = {
                "id": tid,
                "sheet": sheet_name,
                "row": r,
                "metric": metric,
                "shape": shape,
                "representative": {
                    "a1": rep["a1"],
                    "formula": rep["formula"],
                    "col": rep["col"],
                },
                "deps": rep["deps"],
                "cellCount": len(cells),
                "colRange": [
                    min(x["col"] for x in cells),
                    max(x["col"] for x in cells),
                ],
                "seriesCached": [
                    {"periodLabel": x["periodLabel"], "col": x["col"], "a1": x["a1"], "value": x["cached"]}
                    for x in cells
                    if x["periodLabel"] is not None or x["col"] in period_cols
                ][:72],
            }
            sheet_templates.append(entry)
            all_templates.append(entry)

        sheet_inputs = []
        for r, cells in sorted(input_rows.items()):
            # only rows that are pure input across period cols (no formula in those cols)
            if not cells:
                continue
            # skip if row also has formulas in period cols (mixed)
            has_formula = any((r, s) for (rr, s) in shape_map if rr == r)
            # still record hardcodes
            for cell in cells:
                inp_seq += 1
                iid = f"INP-W1-{inp_seq:04d}"
                entry = {
                    "id": iid,
                    "sheet": sheet_name,
                    "row": r,
                    "col": cell["col"],
                    "a1": cell["a1"],
                    "name": cell["name"],
                    "value": cell["value"],
                    "periodLabel": cell["periodLabel"],
                    "rowHasFormulas": bool(has_formula),
                }
                sheet_inputs.append(entry)
                all_inputs.append(entry)

        sheets_out.append(
            {
                "name": sheet_name,
                "periods": periods,
                "inputCount": len(sheet_inputs),
                "templateCount": len(sheet_templates),
                "maxRowScanned": max_r,
                "maxColScanned": max_c,
            }
        )

        # Parity sample: pick up to 8 templates with numeric series
        picked = 0
        for t in sheet_templates:
            series = [p for p in t["seriesCached"] if isinstance(p.get("value"), (int, float))]
            if len(series) < 3:
                continue
            parity_metrics.append(
                {
                    "metricId": t["id"],
                    "sheet": sheet_name,
                    "metric": t["metric"],
                    "representativeFormula": t["representative"]["formula"],
                    "periods": series[:12],
                }
            )
            picked += 1
            if picked >= 7:
                break

    model = {
        "schemaVersion": "cbm-wave0-1",
        "source": XLSX.name,
        "wave": 1,
        "scopeSheets": WAVE1_SHEETS,
        "extractedAt": datetime.now(timezone.utc).isoformat(),
        "sheets": sheets_out,
        "inputs": all_inputs,
        "formulaTemplates": all_templates,
        "stats": {
            "inputCells": len(all_inputs),
            "formulaTemplates": len(all_templates),
            "parityMetrics": len(parity_metrics),
        },
    }

    parity = {
        "schemaVersion": "cbm-parity-sample-1",
        "note": "Cached Excel values (data_only). Wave 1 engine must match within tolerance.",
        "metrics": parity_metrics[:20],
        "metricCount": min(20, len(parity_metrics)),
    }

    meta = {
        "xlsx": str(XLSX),
        "xlsxBytes": XLSX.stat().st_size,
        "openpyxl": True,
        "wave1SheetsFound": [s["name"] for s in sheets_out],
        "stats": model["stats"],
    }

    (OUT_DIR / "model.wave1.json").write_text(json.dumps(model, ensure_ascii=False, indent=2), encoding="utf-8")
    (OUT_DIR / "parity.sample.json").write_text(json.dumps(parity, ensure_ascii=False, indent=2), encoding="utf-8")
    (OUT_DIR / "extract.meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")

    print(json.dumps(meta, indent=2))
    print(f"Wrote {OUT_DIR / 'model.wave1.json'}")
    print(f"Wrote {OUT_DIR / 'parity.sample.json'} ({parity['metricCount']} metrics)")
    wb_f.close()
    wb_v.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
