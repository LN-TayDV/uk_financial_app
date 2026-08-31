# -*- coding: utf-8 -*-
"""Remove L1 N1–N6 pipeline igGrid from Setting screens (B2)."""
from __future__ import annotations

import os
import re

from bs4 import BeautifulSoup, Tag

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")


def main() -> None:
    n = 0
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        path = os.path.join(ROOT, name, "section.html")
        if not os.path.isfile(path):
            continue
        html = open(path, encoding="utf-8").read()
        soup = BeautifulSoup(html, "html.parser")
        section = soup.find("section")
        if not section or section.get("data-dd-role") != "setting":
            continue
        removed = 0
        for grid in list(soup.select(".fd-ig-grid")):
            cap = grid.select_one(".fd-ig-grid__caption span")
            text = (cap.get_text(" ", strip=True) if cap else "") + " " + grid.get_text(" ", strip=True)[:80]
            if re.search(r"Chuỗi xử lý nuôi N1|N1\s*Nguồn", text):
                grid.decompose()
                removed += 1
        # also bare table-wrap pipeline leftover
        for wrap in list(soup.select('[aria-label*="N1"], [data-fd-pipeline="N1-N6"]')):
            if isinstance(wrap, Tag) and wrap.name == "div" and "table-wrap" in (wrap.get("class") or []):
                # if orphaned outside ig-grid
                parent = wrap.parent
                if parent and "fd-ig-grid__body" not in (parent.get("class") or []):
                    if wrap.find(string=re.compile(r"N1\s*Nguồn")):
                        wrap.decompose()
                        removed += 1
        if removed:
            # strip API path toolbar notes on L1
            for note in list(soup.select(".toolbar-note")):
                t = note.get_text(" ", strip=True)
                if re.search(r"GET\s+/api/|PUT\s+/api/", t) and "fd-chi-tiet" not in str(note.get("class") or []):
                    # keep if short chi-tiet cell
                    if "fd-chi-tiet-cell" not in (note.get("class") or []):
                        note.decompose()
                        removed += 1
            out = str(section) if section.parent is None else "".join(str(c) for c in (soup.body.children if soup.body else [section]))
            if soup.body:
                out = "".join(str(c) for c in soup.body.children)
            else:
                out = str(section)
            open(path, "w", encoding="utf-8", newline="\n").write(out)
            n += 1
            print(f"{name}: removed {removed} N1-N6 blocks")
    print("files", n)


if __name__ == "__main__":
    main()
