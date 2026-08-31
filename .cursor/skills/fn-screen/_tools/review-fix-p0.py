# -*- coding: utf-8 -*-
"""Quick P0 checks: R4 pair structure, stub size, HEX in FIN html."""
from __future__ import annotations

import json
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "src"
OUT = Path(__file__).resolve().parent / "review-fix-p0.json"

HEX = re.compile(
    r"""(?:background|color|border(?:-color)?)\s*:\s*#[0-9a-fA-F]{3,8}|style=["'][^"']*#[0-9a-fA-F]{3,8}""",
    re.I,
)


def check_pair(fin: str, table_id: str, chart_id: str) -> list[str]:
    hp = ROOT / fin / "section.html"
    if not hp.is_file():
        return ["missing_html"]
    html = hp.read_text(encoding="utf-8")
    fails = []
    if table_id not in html:
        fails.append("no_table")
    if chart_id not in html:
        fails.append("no_chart")
    # table and chart should appear inside same fd-viz-pair block roughly
    ti = html.find(table_id)
    ci = html.find(chart_id)
    if ti < 0 or ci < 0:
        return fails
    # find enclosing pair before table
    before = html[:ti]
    last_pair = before.rfind("fd-viz-pair")
    last_close = before.rfind("</div>")
    if last_pair < 0:
        fails.append("table_not_near_pair")
    # chart should be after table and before next section end of pair
    chunk = html[min(ti, ci) : max(ti, ci) + 80]
    if "fd-viz-pair__table" not in html[max(0, ti - 400) : ti + 50]:
        fails.append("no_pair_table_wrap")
    if "fd-viz-pair__chart" not in html[max(0, ci - 400) : ci + 50]:
        fails.append("no_pair_chart_wrap")
    return fails


def main() -> None:
    report = {"r4": {}, "stubs": [], "hex": []}
    checks = [
        ("FIN012", "cfo05-order-table", "ech-chart-cfo05-room"),
        ("FIN012", "cfo05-tctd-snap", "ech-chart-cfo05-snap"),
        ("FIN005", "cf04-fx-table", "ech-chart-23"),
        ("FIN013", "fd-viz-pair__table", "ech-chart-9"),
        ("FIN010", "fd-viz-pair__table", "ech-chart-4"),
    ]
    for fin, tid, cid in checks:
        report["r4"][f"{fin}:{tid}"] = check_pair(fin, tid, cid)

    stub_fins = []
    for d in sorted(ROOT.iterdir()):
        if not re.match(r"FIN\d+[A-D]?$", d.name):
            continue
        jp = d / "screen.js"
        if jp.is_file() and jp.stat().st_size < 800:
            stub_fins.append({"fin": d.name, "bytes": jp.stat().st_size})
    report["stubs"] = stub_fins

    for name in [
        "FIN011",
        "FIN003",
        "FIN015",
        "FIN009",
        "FIN007",
        "FIN024",
        "FIN006",
        "FIN010",
        "FIN008",
        "FIN002",
        "FIN004",
        "FIN005",
        "FIN014",
        "FIN012",
    ]:
        hp = ROOT / name / "section.html"
        if not hp.is_file():
            continue
        hits = HEX.findall(hp.read_text(encoding="utf-8"))
        if hits:
            report["hex"].append({"fin": name, "n": len(hits), "sample": hits[:3]})

    report["r4_fail_n"] = sum(1 for v in report["r4"].values() if v)
    report["stub_n"] = len(stub_fins)
    report["hex_n"] = len(report["hex"])
    OUT.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print("r4_fail", report["r4_fail_n"], report["r4"])
    print("stubs", report["stub_n"])
    for s in stub_fins[:20]:
        print(" ", s)
    print("hex", report["hex_n"], report["hex"])
    print("report", OUT)


if __name__ == "__main__":
    main()
