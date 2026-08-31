#!/usr/bin/env python3
"""Smoke Wave 8 catalog: completeness, heavy sections, periods, no silent skip."""
from __future__ import annotations

import json
from pathlib import Path

CAT = Path(__file__).resolve().parents[1] / "catalog.wave3.json"


def main() -> int:
    c = json.loads(CAT.read_text(encoding="utf-8"))
    assert c["schemaVersion"] == "cbm-catalog-wave8", c["schemaVersion"]
    assert c["sheetCount"] >= 36, c["sheetCount"]
    assert c.get("heavyDeferred") in ([], None), c.get("heavyDeferred")
    assert c.get("missingSheets") == [], c.get("missingSheets")

    paths = {s["path"] for s in c["screens"]}
    for p in (
        "cbm/001/a",
        "cbm/002/a",
        "cbm/003/a",
        "cbm/004/a",
        "cbm/005/a",
        "cbm/006/a",
    ):
        assert p in paths, p

    by_sheet: dict[str, dict] = {}
    total_rows = 0
    for s in c["screens"]:
        for b in s["blocks"]:
            if b.get("ref"):
                continue
            by_sheet[b["sheet"]] = b
            total_rows += len(b.get("rows") or [])

    assert "STAFF_CWS" in by_sheet, "STAFF_CWS missing"
    assert "COSM-TRIPPLAN_CWS" in by_sheet, "TRIPPLAN missing"
    assert "COSM-TRIPCALC_CWS" in by_sheet, "TRIPCALC missing"

    staff = by_sheet["STAFF_CWS"]
    assert staff.get("extractMode") == "heavy-section"
    assert staff["rowCount"] >= 80, staff["rowCount"]
    assert len(staff.get("periodLabels") or []) >= 12, staff.get("periodLabels")
    assert staff["periodLabels"][0].startswith("M"), staff["periodLabels"]

    trip = by_sheet["COSM-TRIPPLAN_CWS"]
    assert trip.get("extractMode") == "heavy-section"
    assert trip["rowCount"] >= 40, trip["rowCount"]
    assert len(trip.get("periodLabels") or []) >= 12

    calc = by_sheet["COSM-TRIPCALC_CWS"]
    assert calc.get("extractMode") == "assumption"
    assert calc["rowCount"] >= 20, calc["rowCount"]
    assert not calc.get("empty")

    # Empty sheet must be explicit
    empty = set(c.get("emptySheets") or [])
    assert "FIN-M-SCHEDULE_DB" in empty
    sched = by_sheet.get("FIN-M-SCHEDULE_DB")
    assert sched and sched.get("empty") is True

    # Period quality: OPEX months or P&L years
    opex = by_sheet.get("OPEX-M_CWS")
    assert opex and len(opex.get("periodLabels") or []) >= 6, opex

    pnl = by_sheet.get("FIN-P&L_CWS")
    assert pnl and any(str(x).startswith("YR") for x in (pnl.get("periodLabels") or [])), pnl

    assert total_rows >= 400, total_rows

    fleet_codes = {f["code"] for f in c["fleet"]}
    assert "MAIN-CBM-06" in fleet_codes
    assert "SET-CBM-01" in fleet_codes

    report = {
        "ok": True,
        "schema": c["schemaVersion"],
        "sheets": c["sheetCount"],
        "screens": len(c["screens"]),
        "rows": total_rows,
        "emptySheets": sorted(empty),
        "staffRows": staff["rowCount"],
        "tripRows": trip["rowCount"],
        "tripCalcRows": calc["rowCount"],
        "heavyDeferred": c.get("heavyDeferred"),
    }
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
