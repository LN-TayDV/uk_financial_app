#!/usr/bin/env python3
"""Regression: L3/L4/L5 + 18 live inputs + reactivity smoke (close-gate)."""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RUNTIME = ROOT / ".claude/docs/excel-analysis/runtime"
SCRIPTS = RUNTIME / "scripts"
OUT = ROOT / "docs/cbm-research"


def run(script: str) -> None:
    r = subprocess.run(
        [sys.executable, str(SCRIPTS / script)],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if r.returncode != 0:
        print(r.stdout)
        print(r.stderr)
        raise SystemExit(f"FAIL {script} exit={r.returncode}")
    print(f"OK {script}")


def main() -> int:
    run("check_parity_wave0.py")
    run("smoke_pilot_engine.py")
    run("smoke_charts_wave10.py")

    val = json.loads((OUT / "validation_l3_l5.json").read_text(encoding="utf-8"))
    assert val.get("gatePass") is True, val
    assert val["l3"]["summary"]["fail"] == 0
    assert val["l4"]["summary"]["fail"] == 0
    assert val["l5"]["summary"]["fail"] == 0
    assert val["l5"]["summary"]["pass"] >= 19

    pilot = json.loads((RUNTIME / "pilot.bundle.json").read_text(encoding="utf-8"))
    assert pilot["schemaVersion"] == "cbm-pilot-bundle-11"
    assert len(pilot["editableInputs"]) == 18
    false = {
        "inp_opex_rent_m12",
        "inp_ap_delta_m12",
        "inp_ar_delta_m12",
        "inp_inv_delta_m12",
        "inp_capex_m1",
        "inp_staff_tech_m12",
    }
    assert not false.intersection({i["id"] for i in pilot["editableInputs"]})

    charts = json.loads((RUNTIME / "charts.wave10.json").read_text(encoding="utf-8"))
    assert charts["counts"]["charts"] == 19

    print(json.dumps({"ok": True, "gatePass": True, "charts": 19, "liveInputs": 18}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
