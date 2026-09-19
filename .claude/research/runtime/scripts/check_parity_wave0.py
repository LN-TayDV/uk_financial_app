#!/usr/bin/env python3
"""Verify model.wave1 seriesCached matches parity.sample.json (extract integrity)."""
from __future__ import annotations

import json
import sys
from pathlib import Path

RUNTIME = Path(__file__).resolve().parents[1]
TOL = 1e-4


def main() -> int:
    model = json.loads((RUNTIME / "model.wave1.json").read_text(encoding="utf-8"))
    sample = json.loads((RUNTIME / "parity.sample.json").read_text(encoding="utf-8"))
    by_id = {t["id"]: t for t in model["formulaTemplates"]}
    failures = []
    checked = 0
    for m in sample["metrics"]:
        t = by_id.get(m["metricId"])
        if not t:
            failures.append({"metricId": m["metricId"], "error": "missing template"})
            continue
        series = {(p.get("a1"), p.get("periodLabel")): p.get("value") for p in t["seriesCached"]}
        for p in m["periods"]:
            checked += 1
            actual = series.get((p["a1"], p["periodLabel"]))
            if actual is None:
                # try a1 only
                actual = next((v for (a1, _), v in series.items() if a1 == p["a1"]), None)
            if actual is None or not isinstance(actual, (int, float)):
                failures.append({"metricId": m["metricId"], "a1": p["a1"], "error": "missing value"})
                continue
            if abs(actual - p["value"]) > TOL:
                failures.append(
                    {
                        "metricId": m["metricId"],
                        "a1": p["a1"],
                        "expected": p["value"],
                        "actual": actual,
                    }
                )
    report = {"ok": len(failures) == 0, "checked": checked, "failureCount": len(failures), "failures": failures[:15]}
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
