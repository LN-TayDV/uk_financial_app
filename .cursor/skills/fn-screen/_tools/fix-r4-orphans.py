# -*- coding: utf-8 -*-
"""Wrap orphan fd-viz-pair__chart with preceding fd-ig-grid into split fd-viz-pair."""
from __future__ import annotations

import re
from pathlib import Path

from bs4 import BeautifulSoup, NavigableString

ROOT = Path(__file__).resolve().parents[1] / "src"


def wrap_orphans(html: str) -> tuple[str, int]:
    soup = BeautifulSoup(html, "html.parser")
    n = 0
    for chart_col in list(soup.select(".fd-viz-pair__chart")):
        if chart_col.find_parent(class_="fd-viz-pair") or chart_col.find_parent(
            class_="fd-table-chart"
        ):
            continue
        # find previous ig-grid sibling (skip empty orphan table slots)
        prev = chart_col.previous_sibling
        while prev and (
            isinstance(prev, NavigableString)
            and not str(prev).strip()
            or (getattr(prev, "name", None) and "fd-viz-pair__table" in (prev.get("class") or []) and not prev.select_one("table"))
        ):
            nxt = prev.previous_sibling
            if getattr(prev, "name", None) and "fd-viz-pair__table" in (prev.get("class") or []):
                prev.decompose()
            prev = nxt
        # also skip captions/notes
        while prev and isinstance(prev, NavigableString) and not str(prev).strip():
            prev = prev.previous_sibling
        grid = None
        node = prev
        while node:
            if getattr(node, "get", None) and "fd-ig-grid" in (node.get("class") or []):
                grid = node
                break
            if getattr(node, "select_one", None) and node.select_one(".fd-ig-grid"):
                # may be kpis wrapper — look for ig-grid before chart
                pass
            node = node.previous_sibling if hasattr(node, "previous_sibling") else None
            break
        # climb: previous element that is/contains ig-grid with table
        cand = chart_col.find_previous(class_="fd-ig-grid")
        if cand and not (
            cand.find_parent(class_="fd-viz-pair") or cand.find_parent(class_="fd-table-chart")
        ):
            # only if cand is near (same parent)
            if cand.parent == chart_col.parent or (
                cand.parent and chart_col.parent and cand.parent == chart_col.parent
            ):
                grid = cand
            elif cand.parent and chart_col in list(cand.parent.descendants):
                pass
            else:
                # same parent check via common
                if cand.parent is chart_col.parent:
                    grid = cand
        if not grid:
            # try immediate previous element siblings in parent
            parent = chart_col.parent
            if not parent:
                continue
            kids = [c for c in parent.children if getattr(c, "name", None)]
            try:
                ix = kids.index(chart_col)
            except ValueError:
                continue
            for j in range(ix - 1, -1, -1):
                el = kids[j]
                if "fd-viz-pair__table" in (el.get("class") or []) and not el.select_one("table"):
                    el.decompose()
                    continue
                if "fd-ig-grid" in (el.get("class") or []):
                    grid = el
                    break
                if el.select_one and el.select_one(".fd-ig-grid") and el.select_one("table"):
                    grid = el.select_one(".fd-ig-grid") or el
                    break
                if el.name in ("p", "div") and "kpis" in (el.get("class") or []):
                    continue
                break
        if not grid:
            continue
        pair = soup.new_tag("div", attrs={"class": "split fd-viz-pair", "data-fd-pair": "table-chart"})
        grid.insert_before(pair)
        pair.append(grid.extract())
        # remove empty orphan table between
        sib = pair.next_sibling
        while sib:
            nxt = sib.next_sibling
            if isinstance(sib, NavigableString) and not str(sib).strip():
                sib.extract()
            elif getattr(sib, "get", None) and "fd-viz-pair__table" in (sib.get("class") or []) and not sib.select_one("table"):
                sib.decompose()
            elif sib == chart_col or (getattr(sib, "get", None) and "fd-viz-pair__chart" in (sib.get("class") or [])):
                break
            else:
                break
            sib = nxt
        pair.append(chart_col.extract())
        n += 1
    return str(soup), n


def main() -> None:
    total = 0
    for d in sorted(ROOT.iterdir()):
        if not d.name.startswith("FIN"):
            continue
        hp = d / "section.html"
        if not hp.is_file():
            continue
        html = hp.read_text(encoding="utf-8")
        if "fd-viz-pair__chart" not in html:
            continue
        new, n = wrap_orphans(html)
        if n:
            hp.write_text(new, encoding="utf-8")
            print(d.name, n)
            total += n
    print("wrapped", total)


if __name__ == "__main__":
    main()
