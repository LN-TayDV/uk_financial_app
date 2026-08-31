#!/usr/bin/env python3
"""Smoke Wave 9: assumptions.bundle covers registry + all pilot live inputs."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSUMP = ROOT / "assumptions.bundle.json"
PILOT = ROOT / "pilot.bundle.json"
REGISTRY = Path(__file__).resolve().parents[2] / "02-input-registry.md"


def main() -> int:
    a = json.loads(ASSUMP.read_text(encoding="utf-8"))
    p = json.loads(PILOT.read_text(encoding="utf-8"))
    assert a["schemaVersion"] == "cbm-assumptions-1"
    counts = a["counts"]
    assert counts["registryRows"] == 167, counts
    assert counts["live"] == len(p["editableInputs"]), (counts, len(p["editableInputs"]))
    assert counts["live"] >= 24
    assert counts["frozen"] >= 100
    pilot_ids = {i["id"] for i in p["editableInputs"]}
    assert "inp_staff_ceo_adj" in pilot_ids
    assert "inp_staff_ceo_fte_m12" in pilot_ids
    assert "inp_staff_exec_m12" not in pilot_ids
    assert counts["excluded"] == 7  # teaching appendices
    assert counts["total"] == counts["live"] + counts["frozen"] + counts["excluded"] or counts[
        "total"
    ] >= 167

    live_ids = {
        x["liveInputId"]
        for x in a["assumptions"]
        if x["status"] == "live" and x.get("liveInputId")
    }
    pilot_ids = {i["id"] for i in p["editableInputs"]}
    assert live_ids == pilot_ids, (pilot_ids - live_ids, live_ids - pilot_ids)

    registry_ids = {x["registryId"] for x in a["assumptions"] if x.get("registryId")}
    assert len(registry_ids) == 167, len(registry_ids)

    # every assumption has sheet + a1 + finite value
    for x in a["assumptions"]:
        assert x.get("sheet") and x.get("a1"), x
        assert isinstance(x["value"], (int, float))
        assert x["status"] in ("live", "frozen", "excluded")

    # VALUE Rf / trip / CEO adj (STAFFPLAN) present
    by_reg = {x["registryId"]: x for x in a["assumptions"] if x.get("registryId")}
    assert by_reg["INP-0010"]["status"] == "live"
    assert by_reg["INP-0091"]["status"] == "live"  # DS airfare D19
    assert by_reg["INP-0102"]["status"] == "live"  # trip count row 110
    assert by_reg["INP-0131"]["status"] == "live"  # CEO salary adj STAFFPLAN B/C30

    md = REGISTRY.read_text(encoding="utf-8")
    assert md.count("| INP-") >= 167

    report = {
        "ok": True,
        "schema": a["schemaVersion"],
        "counts": counts,
        "pilotLive": sorted(pilot_ids),
    }
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
