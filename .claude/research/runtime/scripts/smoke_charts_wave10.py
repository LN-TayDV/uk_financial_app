#!/usr/bin/env python3
"""Smoke Wave 11: charts.wave10.json holds 19 product CHARTDAT packs (wave11 schema)."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
# runtime/scripts → runtime → excel-analysis → docs(.cursor) → .cursor → financial-app
APP = Path(__file__).resolve().parents[5]
CHARTS = ROOT / "charts.wave10.json"
VIEW = APP / "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cbm/charts.wave10.json"

EXPECTED_SCREENS = {
    "cbm/001/a",
    "cbm/002/a",
    "cbm/003/a",
    "cbm/004/a",
    "cbm/006/a",
}
EXPECTED_IDS = {
    "fin_cash_curve",
    "fin_no_invest",
    "fin_invest_scenario",
    "fin_units_rev",
    "dev_opex",
    "dev_techops_cost",
    "dev_hc_deptcost",
    "cosm_units_hc",
    "cosm_sal_wages",
    "cosm_revperhead",
    "cogs_inventory",
    "cogs_margin",
    "rev_month_spread",
    "rev_seasonal",
    "rev_streams",
    "opex_summary",
    "capex_dep",
    "staff_fte_cost",
    "staff_hc_dept",
}


def validate(path: Path) -> dict:
    d = json.loads(path.read_text(encoding="utf-8"))
    assert d["schemaVersion"] in ("cbm-charts-wave10", "cbm-charts-wave11"), d["schemaVersion"]
    assert d["counts"]["charts"] == 19, d["counts"]
    assert d["counts"]["screens"] == 5, d["counts"]
    assert set(d["screenIndex"]) == EXPECTED_SCREENS, set(d["screenIndex"])
    ids = {c["id"] for c in d["charts"]}
    assert ids == EXPECTED_IDS, (EXPECTED_IDS - ids, ids - EXPECTED_IDS)

    indexed = {cid for ids_ in d["screenIndex"].values() for cid in ids_}
    assert indexed == ids

    for c in d["charts"]:
        assert c["screen"] in EXPECTED_SCREENS
        assert len(c["categories"]) == 12
        assert c["chartType"] in ("line", "combo", "bar")
        assert c["series"], c["id"]
        for s in c["series"]:
            assert len(s["values"]) == 12, (c["id"], s["name"])
            assert any(v is not None and isinstance(v, (int, float)) for v in s["values"]), c["id"]

    excl = d.get("excluded") or []
    assert any("duplicate" in str(e.get("kind", "")).lower() or e.get("kind") == "chartsheet" for e in excl), excl

    combo = next(c for c in d["charts"] if c["id"] == "capex_dep")
    roles = {s.get("role") for s in combo["series"]}
    assert "bar" in roles and "line" in roles, roles

    return {"path": str(path), "ok": True, "counts": d["counts"]}


def main() -> int:
    r1 = validate(CHARTS)
    assert VIEW.is_file(), VIEW
    r2 = validate(VIEW)
    a = json.loads(CHARTS.read_text(encoding="utf-8"))
    b = json.loads(VIEW.read_text(encoding="utf-8"))
    assert {c["id"] for c in a["charts"]} == {c["id"] for c in b["charts"]}
    assert a["counts"] == b["counts"]
    print(json.dumps({"ok": True, "runtime": r1, "view": r2}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
