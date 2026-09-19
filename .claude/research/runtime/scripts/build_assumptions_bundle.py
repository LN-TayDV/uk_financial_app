#!/usr/bin/env python3
"""
Wave 9  EBuild assumptions.bundle.json from 02-input-registry.md + Excel cells.

Tags each input live|frozen|excluded; maps live ↁEpilot.bundle editableInputs.
"""
from __future__ import annotations

import json
import re
from datetime import datetime, timezone
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[4]
REGISTRY = ROOT / "docs/excel-analysis/02-input-registry.md"
XLSX = ROOT / "docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"
PILOT = Path(__file__).resolve().parents[1] / "pilot.bundle.json"
OUT_DIR = Path(__file__).resolve().parents[1]
VIEW_OUT = (
    ROOT / "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cbm/101/a/assumptions.bundle.json"
)

ROW_RE = re.compile(
    r"^\|\s*(INP-\d+)\s*\|\s*([^|]+?)\s*\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|"
)
SECTION_RE = re.compile(r"^##\s+(.+?)\s*\((\d+)\s+inputs?\)\s*$", re.I)

DOMAIN_MAP = {
    "human capital": "staff",
    "payroll": "staff",
    "technical operations": "dev",
    "sales & marketing": "cosm",
    "travel & expense": "trip",
    "valuation (discount": "valuation",
    "valuation & cap table": "valuation",
    "pricing & margin": "pricing",
    "revenue": "forecast",
    "demand/sales": "forecast",
    "operating expense": "opex",
    "cash flow": "cf",
    "balance sheet": "bs",
    "teaching appendix": "excluded",
}


def domain_from_section(title: str) -> str:
    t = title.lower()
    for key, dom in DOMAIN_MAP.items():
        if key in t:
            return dom
    return "other"


def parse_sample(raw: str) -> float | None:
    s = raw.strip().replace(",", "")
    try:
        return float(s)
    except ValueError:
        return None


def parse_registry(md: str) -> list[dict]:
    section = "other"
    domain = "other"
    out: list[dict] = []
    for line in md.splitlines():
        sm = SECTION_RE.match(line.strip())
        if sm:
            section = sm.group(1).strip()
            domain = domain_from_section(section)
            continue
        m = ROW_RE.match(line.strip())
        if not m:
            continue
        out.append(
            {
                "registryId": m.group(1).strip(),
                "sheet": m.group(2).strip(),
                "row": int(m.group(3)),
                "name": m.group(4).strip(),
                "sample": parse_sample(m.group(5)),
                "cellCount": int(m.group(6)),
                "aggregateRoot": m.group(7).strip(),
                "section": section,
                "group": domain,
            }
        )
    return out


def resolve_sheet(wb, name: str):
    if name in wb.sheetnames:
        return wb[name]
    alt = next((n for n in wb.sheetnames if n.strip() == name.strip()), None)
    return wb[alt] if alt else None


def col_index(letter: str) -> int:
    n = 0
    for ch in letter.upper():
        n = n * 26 + (ord(ch) - 64)
    return n


def find_a1(ws, wsv, row: int, prefer_a1: str | None = None) -> tuple[str, float] | None:
    """First hardcoded numeric on row; prefer a specific A1 if on same row."""
    if prefer_a1:
        m = re.match(r"^([A-Z]+)(\d+)$", prefer_a1, re.I)
        if m and int(m.group(2)) == row:
            col = col_index(m.group(1))
            f = ws.cell(row, col).value
            v = wsv.cell(row, col).value
            if not (isinstance(f, str) and f.startswith("=")) and isinstance(
                v, (int, float)
            ) and not isinstance(v, bool):
                return f"{m.group(1).upper()}{row}", float(v)

    max_c = min(ws.max_column or 20, 80)
    for c in range(1, max_c + 1):
        f = ws.cell(row, c).value
        if isinstance(f, str) and f.startswith("="):
            continue
        v = wsv.cell(row, c).value
        if isinstance(v, (int, float)) and not isinstance(v, bool):
            return f"{get_column_letter(c)}{row}", float(v)
    return None


def guess_unit(name: str, value: float) -> str:
    n = name.lower()
    if "%" in name or "rate" in n or "fica" in n or "medicare" in n or "burden" in n or "premium" in n:
        return "fraction"
    if abs(value) <= 1 and ("risk" in n or "accepting" in n or "smart" in n or "target" in n and value < 1):
        return "fraction"
    if "trip" in n and value < 20 and value == int(value):
        return "count"
    if "share" in n:
        return "shares"
    return "USD" if abs(value) >= 1 else "fraction"


def main() -> int:
    md = REGISTRY.read_text(encoding="utf-8")
    rows = parse_registry(md)
    pilot = json.loads(PILOT.read_text(encoding="utf-8"))
    live_by_key = {
        f"{i['sheet']}!{i['a1']}": i for i in pilot["editableInputs"]
    }
    # also index by sheet+row for fuzzy live match
    live_by_sheet_row: dict[tuple[str, int], list] = {}
    for i in pilot["editableInputs"]:
        m = re.match(r"^([A-Z]+)(\d+)$", i["a1"], re.I)
        if not m:
            continue
        r = int(m.group(2))
        live_by_sheet_row.setdefault((i["sheet"].strip(), r), []).append(i)

    wb = load_workbook(XLSX, data_only=False)
    wbv = load_workbook(XLSX, data_only=True)

    assumptions: list[dict] = []
    matched_live: set[str] = set()

    for r in rows:
        sheet_name = r["sheet"]
        status = "excluded" if r["group"] == "excluded" else "frozen"
        live_id = None
        a1 = None
        value = r["sample"]

        ws = resolve_sheet(wb, sheet_name)
        wsv = resolve_sheet(wbv, sheet_name) if ws is not None else None
        resolved_sheet = ws.title if ws is not None else sheet_name

        prefer = None
        for li in live_by_sheet_row.get((sheet_name.strip(), r["row"]), []):
            prefer = li["a1"]
            break
        # also try exact sheet name variants
        if prefer is None:
            for (sh, row), lis in live_by_sheet_row.items():
                if row == r["row"] and sh.strip() == sheet_name.strip():
                    prefer = lis[0]["a1"]
                    break

        if ws is not None and wsv is not None and status != "excluded":
            found = find_a1(ws, wsv, r["row"], prefer)
            if found:
                a1, value = found

        if a1 and status != "excluded":
            key = f"{resolved_sheet}!{a1}"
            # try strip match
            li = live_by_key.get(key)
            if li is None:
                for k, v in live_by_key.items():
                    if k.replace(" ", "") == key.replace(" ", "") or (
                        k.rsplit("!", 1)[-1] == a1
                        and k.split("!")[0].strip() == resolved_sheet.strip()
                    ):
                        li = v
                        key = k
                        break
            if li:
                status = "live"
                live_id = li["id"]
                matched_live.add(li["id"])
                value = float(li["value"])
                a1 = li["a1"]
                resolved_sheet = li["sheet"]

        if value is None:
            value = 0.0
        if a1 is None:
            a1 = f"B{r['row']}"  # placeholder

        assumptions.append(
            {
                "id": r["registryId"],
                "registryId": r["registryId"],
                "sheet": resolved_sheet,
                "a1": a1,
                "row": r["row"],
                "name": r["name"],
                "value": value,
                "unit": guess_unit(r["name"], value),
                "cellCount": r["cellCount"],
                "group": r["group"] if r["group"] != "excluded" else "excluded",
                "section": r["section"],
                "aggregateRoot": r["aggregateRoot"],
                "status": status,
                "liveInputId": live_id,
                "affects": (live_by_key.get(f"{resolved_sheet}!{a1}") or {}).get("affects", []),
            }
        )

    # Supplemental live pilot inputs not covered by registry rows
    for li in pilot["editableInputs"]:
        if li["id"] in matched_live:
            continue
        assumptions.append(
            {
                "id": li["id"],
                "registryId": None,
                "sheet": li["sheet"],
                "a1": li["a1"],
                "row": int(re.sub(r"\D", "", li["a1"]) or 0),
                "name": li.get("name") or li["id"],
                "value": float(li["value"]),
                "unit": li.get("unit") or "USD",
                "cellCount": 1,
                "group": li.get("group")
                or (
                    "forecast"
                    if "fcast" in li["id"] or "mix" in li["id"]
                    else "opex"
                    if "opex" in li["id"]
                    else "wc"
                    if any(x in li["id"] for x in ("ar_", "inv_", "ap_"))
                    else "capex"
                    if "capex" in li["id"]
                    else "staff"
                    if "staff" in li["id"]
                    else "trip"
                    if "trip" in li["id"]
                    else "valuation"
                    if any(x in li["id"] for x in ("rf", "prem", "founder"))
                    else "other"
                ),
                "section": "Pilot live (not in 02-registry row map)",
                "aggregateRoot": "Pilot",
                "status": "live",
                "liveInputId": li["id"],
                "affects": li.get("affects") or [],
                "note": "Supplemental from pilot.bundle editableInputs",
            }
        )
        matched_live.add(li["id"])

    # stable sort: group then id
    group_order = [
        "forecast",
        "pricing",
        "opex",
        "wc",
        "capex",
        "staff",
        "dev",
        "cosm",
        "trip",
        "valuation",
        "cf",
        "bs",
        "other",
        "excluded",
    ]
    go = {g: i for i, g in enumerate(group_order)}
    assumptions.sort(key=lambda a: (go.get(a["group"], 50), a["id"]))

    live_n = sum(1 for a in assumptions if a["status"] == "live")
    frozen_n = sum(1 for a in assumptions if a["status"] == "frozen")
    excl_n = sum(1 for a in assumptions if a["status"] == "excluded")

    bundle = {
        "schemaVersion": "cbm-assumptions-1",
        "source": XLSX.name,
        "registry": REGISTRY.name,
        "pilotSchema": pilot.get("schemaVersion"),
        "extractedAt": datetime.now(timezone.utc).isoformat(),
        "wave": "9-set-assumptions",
        "counts": {
            "total": len(assumptions),
            "live": live_n,
            "frozen": frozen_n,
            "excluded": excl_n,
            "registryRows": len(rows),
            "pilotLiveMatched": len(matched_live),
        },
        "groupOrder": group_order,
        "groupLabels": {
            "forecast": "Doanh thu / Forecast",
            "pricing": "Giá & Margin",
            "opex": "OPEX G&A",
            "wc": "Vốn lưu động",
            "capex": "CAPEX",
            "staff": "Nhân sự / Payroll",
            "dev": "Tech Ops (DEV)",
            "cosm": "Sales & Marketing (COSM)",
            "trip": "Công tác (Trip)",
            "valuation": "Định giá",
            "cf": "Cash Flow",
            "bs": "Balance Sheet",
            "other": "Khác",
            "excluded": "Excluded (teaching)",
        },
        "assumptions": assumptions,
    }

    text = json.dumps(bundle, ensure_ascii=False, indent=2)
    (OUT_DIR / "assumptions.bundle.json").write_text(text, encoding="utf-8")
    VIEW_OUT.parent.mkdir(parents=True, exist_ok=True)
    VIEW_OUT.write_text(text, encoding="utf-8")

    print(
        json.dumps(
            {
                "schema": bundle["schemaVersion"],
                "counts": bundle["counts"],
                "liveIds": sorted(matched_live),
                "bytes": len(text),
            },
            indent=2,
        )
    )
    wb.close()
    wbv.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
