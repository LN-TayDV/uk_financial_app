# -*- coding: utf-8 -*-
"""Deeper blank probe: empty tbody, park support, panel missing, chart-host zero-content risk."""
from __future__ import annotations

import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
SPA = os.path.join(os.path.dirname(__file__), "..", "spa", "spa.html")

ISSUES = []


def check_fin(fin: str) -> None:
    sec = os.path.join(ROOT, fin, "section.html")
    js = os.path.join(ROOT, fin, "screen.js")
    if not os.path.exists(sec):
        return
    html = open(sec, encoding="utf-8").read()
    j = open(js, encoding="utf-8").read() if os.path.exists(js) else ""
    spa_m = re.search(r'id="([A-Z0-9-]+)"', html)
    spa = spa_m.group(1) if spa_m else fin

    if 'data-fd-park="support"' in html and "hidden" not in html[html.find('data-fd-park="support"') - 80 : html.find('data-fd-park="support"') + 40]:
        # flag park on visible boards
        for m in re.finditer(r'data-fd-park="support"', html):
            ctx = html[max(0, m.start() - 120) : m.start() + 80]
            if "hidden" not in ctx and "fd-l1-board" in ctx or "dd-section" in ctx:
                ISSUES.append((spa, "PARK_SUPPORT", ctx[:100].replace("\n", " ")))

    # empty tbody
    for m in re.finditer(r"<tbody([^>]*)>(.*?)</tbody>", html, re.I | re.S):
        inner = re.sub(r"<!--.*?-->", "", m.group(2), flags=re.S).strip()
        if not inner:
            ISSUES.append((spa, "EMPTY_TBODY", m.group(0)[:80]))

    # tabs without panel
    for m in re.finditer(r'data-tab="([^"]+)"', html):
        tid = m.group(1)
        if not re.search(rf'id="panel-(?:[\w-]+-)?{re.escape(tid)}"', html):
            ISSUES.append((spa, "TAB_NO_PANEL", tid))

    # chart host custom without paint
    for m in re.finditer(r'id="(ech-[^"]+)"', html):
        cid = m.group(1)
        if re.match(r"ech-chart-\d+$", cid):
            continue
        if cid not in j and "echarts" not in j.lower():
            ISSUES.append((spa, "CHART_NO_JS", cid))

    # titled section with almost no viz
    for m in re.finditer(
        r'<h2 class="dd-section__title">([^<]+)</h2>\s*(.*?)(?=<h2 class="dd-section__title"|<section|$)',
        html,
        re.I | re.S,
    ):
        title, body = m.group(1).strip(), m.group(2)[:2500]
        text = re.sub(r"<[^>]+>", " ", body)
        text = re.sub(r"\s+", " ", text).strip()
        has_viz = "<table" in body or "chart-host" in body or 'class="kpi"' in body
        if len(text) < 60 and not has_viz:
            ISSUES.append((spa, "TITLE_THEN_EMPTY", title))


def main() -> None:
    for name in sorted(os.listdir(ROOT)):
        if name.startswith("FIN") and os.path.isdir(os.path.join(ROOT, name)):
            if re.match(r"FIN\d{3}[A-Z]$", name):
                continue
            check_fin(name)

    # spa build consistency for APAR trend
    if os.path.exists(SPA):
        spa = open(SPA, encoding="utf-8").read()
        if 'id="MAIN-APAR-01"' in spa:
            i = spa.find('id="MAIN-APAR-01"')
            chunk = spa[i : i + 25000]
            if "Tiền về chậm" in chunk:
                if 'data-fd-park="support"' in chunk[
                    chunk.find("Tiền về chậm") - 200 : chunk.find("Tiền về chậm") + 50
                ]:
                    ISSUES.append(("MAIN-APAR-01", "SPA_STILL_PARKED", "trend title still park in spa.html"))
                if "ech-chart-24" not in chunk:
                    ISSUES.append(("MAIN-APAR-01", "SPA_NO_CHART24", "missing"))
            if 'id="panel-apar01-aging"' not in chunk and 'id="panel-aging"' not in chunk:
                ISSUES.append(("MAIN-APAR-01", "SPA_NO_PANEL_AGING", "missing"))

    print("ISSUES", len(ISSUES))
    for x in ISSUES[:40]:
        print(x[0], x[1], x[2] if len(x) > 2 else "")


if __name__ == "__main__":
    main()
