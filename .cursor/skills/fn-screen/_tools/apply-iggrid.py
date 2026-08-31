# -*- coding: utf-8 -*-
"""Wrap every data table in .fd-ig-grid shell. Edits src/FIN*/section.html only."""
from __future__ import annotations

import os
import re
import sys

from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
ALLOWED = {"data", "dd-position", "dd-impact"}


def ensure_table_class(table: Tag) -> None:
    classes = list(table.get("class") or [])
    if not (set(classes) & ALLOWED):
        classes.append("data")
        table["class"] = classes


def is_inside_ig(el: Tag) -> bool:
    for p in el.parents:
        if isinstance(p, Tag) and "fd-ig-grid" in (p.get("class") or []):
            return True
    return False


def clean_caption(s: str) -> str:
    s = re.sub(r"\s+", " ", (s or "").strip())
    return s[:140] if s else "Bảng dữ liệu"


def extract_tools_from_card_h(card_h: Tag) -> tuple[str, list[Tag]]:
    tools: list[Tag] = []
    for btn in list(card_h.find_all(["button", "a"])):
        classes = btn.get("class") or []
        if btn.name == "button" or "btn" in classes:
            tools.append(btn.extract())
    # clone text without badges for cleaner caption
    tmp = BeautifulSoup(str(card_h), "html.parser")
    root = tmp.find(True)
    if root:
        for badge in list(root.find_all(class_=lambda c: c and "badge" in c)):
            badge.decompose()
        caption = clean_caption(root.get_text(" ", strip=True))
    else:
        caption = clean_caption(card_h.get_text(" ", strip=True))
    return caption, tools


def build_grid(soup: BeautifulSoup, caption: str, tools: list[Tag], wrap: Tag) -> Tag:
    # normalize wrap class → only table-wrap (+ keep other non-card classes)
    cls = [c for c in (wrap.get("class") or []) if c not in ("card-b", "card-h", "card")]
    if "table-wrap" not in cls:
        cls.insert(0, "table-wrap")
    wrap["class"] = cls

    grid = soup.new_tag("div", attrs={"class": ["fd-ig-grid"]})
    cap = soup.new_tag("div", attrs={"class": ["fd-ig-grid__caption"]})
    span = soup.new_tag("span")
    span.string = caption
    cap.append(span)
    tools_el = soup.new_tag("div", attrs={"class": ["fd-ig-grid__tools"]})
    for t in tools:
        tools_el.append(t)
    cap.append(tools_el)
    body = soup.new_tag("div", attrs={"class": ["fd-ig-grid__body"]})
    body.append(wrap)
    grid.append(cap)
    grid.append(body)
    return grid


def nearest_card(table: Tag) -> tuple[Tag | None, Tag | None, Tag | None]:
    """Return (card, card_b, card_h) if table lives under a .card data block."""
    card_b = None
    for p in table.parents:
        if not isinstance(p, Tag):
            continue
        classes = p.get("class") or []
        if "card-b" in classes:
            card_b = p
            break
    if card_b is None:
        return None, None, None
    card = card_b.parent if isinstance(card_b.parent, Tag) else None
    if card is None or "card" not in (card.get("class") or []):
        return None, None, None
    card_h = None
    for ch in card.children:
        if isinstance(ch, Tag) and "card-h" in (ch.get("class") or []):
            card_h = ch
            break
    return card, card_b, card_h


def process_file(path: str) -> int:
    raw = open(path, encoding="utf-8").read()
    soup = BeautifulSoup(raw, "html.parser")
    wrapped = 0

    for table in list(soup.find_all("table")):
        if not isinstance(table, Tag) or is_inside_ig(table):
            continue
        ensure_table_class(table)

        card, card_b, card_h = nearest_card(table)

        caption = "Bảng dữ liệu"
        tools: list[Tag] = []
        after: list = []

        if card is not None and card_b is not None:
            if card_h is not None:
                caption, tools = extract_tools_from_card_h(card_h)

            # Collect ALL tables in this card-b into one wrap (rare multi-table)
            tables_in_b = [t for t in card_b.find_all("table", recursive=True) if not is_inside_ig(t)]
            # Build clean wrap
            wrap = soup.new_tag("div", attrs={"class": ["table-wrap"]})
            for attr, val in list(card_b.attrs.items()):
                if str(attr).startswith("data-"):
                    wrap[attr] = val
            if card.get("data-fd-prov"):
                wrap["data-fd-prov"] = card["data-fd-prov"]
            if card.get("data-fd-feature"):
                wrap["data-fd-feature"] = card["data-fd-feature"]

            # Peel non-table content from card-b as "after"
            for child in list(card_b.children):
                if isinstance(child, NavigableString) and not str(child).strip():
                    continue
                if isinstance(child, Tag) and child.name == "table":
                    continue
                if isinstance(child, Tag) and child.find("table"):
                    # nested wrap containing table — extract tables, peel rest
                    for t in list(child.find_all("table")):
                        ensure_table_class(t)
                        wrap.append(t.extract())
                    for rest in list(child.children):
                        if isinstance(rest, NavigableString) and not str(rest).strip():
                            continue
                        if isinstance(rest, Tag) and rest.name == "table":
                            continue
                        after.append(rest.extract())
                    child.decompose()
                    continue
                after.append(child.extract())

            for t in tables_in_b:
                if t.parent is not None:
                    ensure_table_class(t)
                    wrap.append(t.extract())

            bookmark = soup.new_tag("span", attrs={"data-ig-bk": "1"})
            card.insert_before(bookmark)
            grid = build_grid(soup, caption, tools, wrap)
            bookmark.insert_before(grid)
            parent = grid.parent
            if parent is not None and after:
                idx = parent.index(grid)
                for i, node in enumerate(after):
                    parent.insert(idx + 1 + i, node)
            card.decompose()
            bookmark.decompose()
            wrapped += len(tables_in_b) or 1
            continue

        # Non-card: find or create table-wrap
        wrap = None
        for p in table.parents:
            if isinstance(p, Tag) and "table-wrap" in (p.get("class") or []):
                wrap = p
                break

        if wrap is not None:
            aria = wrap.get("aria-label")
            if aria:
                caption = clean_caption(aria)
            # peel non-tables
            for child in list(wrap.children):
                if isinstance(child, Tag) and child.name == "table":
                    continue
                if isinstance(child, NavigableString) and not str(child).strip():
                    continue
                after.append(child.extract())
            bookmark = soup.new_tag("span", attrs={"data-ig-bk": "1"})
            wrap.insert_before(bookmark)
            grid = build_grid(soup, caption, tools, wrap)
            bookmark.insert_before(grid)
            bookmark.decompose()
            parent = grid.parent
            if parent is not None and after:
                idx = parent.index(grid)
                for i, node in enumerate(after):
                    parent.insert(idx + 1 + i, node)
            wrapped += 1
            continue

        # Bare table
        bookmark = soup.new_tag("span", attrs={"data-ig-bk": "1"})
        table.insert_before(bookmark)
        wrap = soup.new_tag("div", attrs={"class": ["table-wrap"]})
        wrap.append(table.extract())
        grid = build_grid(soup, caption, tools, wrap)
        bookmark.insert_before(grid)
        bookmark.decompose()
        wrapped += 1

    for table in soup.find_all("table"):
        if table.has_attr("style"):
            del table["style"]

    section = soup.find("section")
    if section is not None and soup.body:
        out = "".join(str(c) for c in soup.body.children)
    elif section is not None:
        out = str(section)
    else:
        out = str(soup)

    open(path, "w", encoding="utf-8", newline="\n").write(out)
    return wrapped


def main() -> None:
    targets = sys.argv[1:] if len(sys.argv) > 1 else None
    total = 0
    files = 0
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        if targets and name not in targets:
            continue
        path = os.path.join(ROOT, name, "section.html")
        if not os.path.isfile(path):
            continue
        n = process_file(path)
        files += 1
        total += n
        print(f"{name}: wrapped {n}")
    print(f"TOTAL wrapped={total} files={files}")


if __name__ == "__main__":
    main()
