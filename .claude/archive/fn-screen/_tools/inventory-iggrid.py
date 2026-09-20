# -*- coding: utf-8 -*-
"""Wave 0 inventory via BeautifulSoup: plain / wrong / missing_caption / css_override."""
from __future__ import annotations

import json
import os
import re

from bs4 import BeautifulSoup, Tag

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
OUT = os.path.join(os.path.dirname(__file__), "iggrid-inventory.json")
ALLOWED = {"data", "dd-position", "dd-impact"}


def is_inside_ig(el: Tag) -> bool:
    for p in el.parents:
        if isinstance(p, Tag) and "fd-ig-grid" in (p.get("class") or []):
            return True
    return False


def has_caption(table: Tag) -> bool:
    for p in table.parents:
        if isinstance(p, Tag) and "fd-ig-grid" in (p.get("class") or []):
            return p.find("div", class_=lambda c: c and "fd-ig-grid__caption" in c) is not None
    return False


def main() -> None:
    plain, wrong, missing_cap, css_ov = [], [], [], []
    per_fin = {}

    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        d = os.path.join(ROOT, name)
        html_p = os.path.join(d, "section.html")
        css_p = os.path.join(d, "screen.css")
        if not os.path.isfile(html_p):
            continue
        html = open(html_p, encoding="utf-8").read()
        soup = BeautifulSoup(html, "html.parser")
        section = soup.find("section")
        spa = section.get("id") if section else "?"
        n_plain = n_wrong = n_miss = 0
        tables = soup.find_all("table")
        for table in tables:
            classes = set(table.get("class") or [])
            if not is_inside_ig(table):
                n_plain += 1
                plain.append({"fin": name, "spa": spa})
            if not (classes & ALLOWED):
                n_wrong += 1
                wrong.append({"fin": name, "spa": spa, "classes": sorted(classes)})
            if is_inside_ig(table) and not has_caption(table):
                n_miss += 1
                missing_cap.append({"fin": name, "spa": spa})

        if os.path.isfile(css_p):
            css = open(css_p, encoding="utf-8").read()
            css_nc = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
            if re.search(
                r"(thead|tbody|(?<!\w)th(?!\w)|(?<!\w)td(?!\w)|table\.data|\.data\s+(th|td)|^\s*table\s*\{)",
                css_nc,
                re.I | re.M,
            ):
                css_ov.append({"fin": name, "spa": spa, "bytes": len(css)})

        per_fin[name] = {
            "spa": spa,
            "plain": n_plain,
            "wrong": n_wrong,
            "missing_caption": n_miss,
            "tables": len(tables),
        }

    top = sorted(per_fin.items(), key=lambda kv: (-kv[1]["plain"], kv[0]))
    out = {
        "n_plain": len(plain),
        "n_wrong": len(wrong),
        "n_missing_caption": len(missing_cap),
        "n_css_override": len(css_ov),
        "top_plain": [{"fin": k, **v} for k, v in top if v["plain"] > 0][:50],
        "css_override": css_ov,
        "per_fin": per_fin,
    }
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("plain_table", len(plain))
    print("wrong_class", len(wrong))
    print("missing_caption", len(missing_cap))
    print("css_override", len(css_ov))
    print("TOP plain:")
    for k, v in top[:20]:
        if v["plain"] == 0:
            break
        print(f"  {k} {v['spa']} plain={v['plain']} tables={v['tables']}")
    print("report", OUT)


if __name__ == "__main__":
    main()
