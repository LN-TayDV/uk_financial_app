# -*- coding: utf-8 -*-
"""R4 inventory: orphan viz pieces + true vertical stacks (not already in pair/grid-2)."""
from __future__ import annotations

import json
import os
import re

from bs4 import BeautifulSoup

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
OUT = os.path.join(os.path.dirname(__file__), "r4-inventory.json")


def in_pair(el) -> bool:
    return bool(
        el.find_parent(class_="fd-viz-pair")
        or el.find_parent(class_="fd-table-chart")
        or el.find_parent(attrs={"data-fd-pair": True})
    )


def main() -> None:
    fails = []
    for name in sorted(os.listdir(ROOT)):
        if not re.match(r"FIN\d+", name):
            continue
        hp = os.path.join(ROOT, name, "section.html")
        if not os.path.isfile(hp):
            continue
        soup = BeautifulSoup(open(hp, encoding="utf-8").read(), "html.parser")
        sec = soup.find(attrs={"data-fin": True}) or soup.find("section")
        spa = sec.get("id") if sec and sec.get("id") else name

        for orphan in soup.select(".fd-viz-pair__chart"):
            if in_pair(orphan):
                continue
            host = orphan.select_one(".chart-host, [id^=ech-]")
            fails.append(
                {
                    "fin": name,
                    "spa": spa,
                    "chart": host.get("id") if host else "—",
                    "reason": "orphan_viz_chart",
                }
            )
        for orphan in soup.select(".fd-viz-pair__table"):
            if in_pair(orphan):
                continue
            if not orphan.select_one("table") and not orphan.get_text(strip=True):
                fails.append(
                    {
                        "fin": name,
                        "spa": spa,
                        "chart": "—",
                        "reason": "orphan_viz_table",
                    }
                )

        # Stack: ig-grid with table then chart-box sibling (not in pair / not grid-2)
        for grid in soup.select(".fd-ig-grid"):
            if in_pair(grid):
                continue
            table = grid.select_one("table.data, table.dd-position, table.dd-impact")
            if not table:
                continue
            # next meaningful sibling chart?
            sib = grid.next_sibling
            chart = None
            steps = 0
            while sib and steps < 6:
                steps += 1
                if getattr(sib, "name", None):
                    if "fd-viz-pair" in (sib.get("class") or []) or "fd-table-chart" in (
                        sib.get("class") or []
                    ):
                        break
                    if "grid-2" in (sib.get("class") or []):
                        break
                    ch = None
                    if "chart-box" in (sib.get("class") or []) or sib.select_one(
                        ".chart-host, .chart-box"
                    ):
                        ch = sib.select_one(".chart-host") or sib
                    if ch and (ch.get("id") or "").startswith("ech"):
                        chart = ch
                        break
                    # caption then chart
                    if sib.name in ("p",) and "caption" in " ".join(sib.get("class") or []):
                        sib = sib.next_sibling
                        continue
                sib = sib.next_sibling
            if chart and not in_pair(chart):
                fails.append(
                    {
                        "fin": name,
                        "spa": spa,
                        "chart": chart.get("id") or "chart",
                        "table": table.get("id") or "table",
                        "reason": "stack_no_pair",
                    }
                )

    seen = set()
    uniq = []
    for f in fails:
        k = (f["fin"], f["reason"], f.get("chart"), f.get("table"))
        if k in seen:
            continue
        seen.add(k)
        uniq.append(f)

    json.dump(
        {"n": len(uniq), "r4_fail": uniq},
        open(OUT, "w", encoding="utf-8"),
        ensure_ascii=False,
        indent=2,
    )
    print("r4_fail", len(uniq))
    for f in uniq:
        print(f"  {f['fin']} {f['spa']} {f['reason']} chart={f.get('chart')} table={f.get('table')}")
    print("report", OUT)


if __name__ == "__main__":
    main()
