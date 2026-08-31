# -*- coding: utf-8 -*-
"""Convert legacy modalMask → fd-panel-host; patch openMask → ProductModals.openHost."""
from __future__ import annotations

import os
import re

from bs4 import BeautifulSoup

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")


def convert_html() -> int:
    n = 0
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        hp = os.path.join(ROOT, name, "section.html")
        if not os.path.isfile(hp):
            continue
        html = open(hp, encoding="utf-8").read()
        if "modalMask" not in html:
            continue
        soup = BeautifulSoup(html, "html.parser")
        for mask in soup.select(".modalMask"):
            box = mask.select_one(".modalBox") or mask
            title_el = box.find(["h2", "h3"]) or mask.find(["h2", "h3"])
            title = (title_el.get_text(" ", strip=True) if title_el else "") or "Chi tiết"
            size = "lg" if box and "modalBox-wide" in (box.get("class") or []) else "md"
            for x in list(mask.select(".modal-close")):
                x.decompose()
            if title_el:
                title_el.decompose()
            for b in mask.find_all("button"):
                t = b.get_text(" ", strip=True) or ""
                if re.match(r"^(Đóng|Hủy|Cancel)$", t, re.I):
                    b["data-fd-stay"] = "1"
            mask["class"] = ["fd-panel-host"]
            mask["data-fd-title"] = title
            mask["data-fd-size"] = size
            mask["hidden"] = ""
            if mask.has_attr("style"):
                del mask["style"]
            if box is not mask and getattr(box, "name", None):
                classes = box.get("class") or []
                box["class"] = ["fd-panel-body"] + [
                    c for c in classes if c not in ("modalBox", "modalBox-wide")
                ]
                for attr in ("role", "aria-labelledby", "aria-modal"):
                    if box.has_attr(attr):
                        del box[attr]
            n += 1
        open(hp, "w", encoding="utf-8").write(str(soup))
        print("HTML", name)
    return n


OPEN_FN = """function {name}(id) {{
    if (window.ProductModals && ProductModals.openHost) {{ ProductModals.openHost(id); return; }}
    var m = document.getElementById(id); if (!m) return; m.hidden = false; m.classList.add("show");
  }}"""

CLOSE_FN = """function {name}(id) {{
    if (window.ProductModals && ProductModals.close) {{ ProductModals.close(); return; }}
    var m = document.getElementById(id); if (!m) return; m.hidden = true; m.classList.remove("show");
  }}"""


def patch_js() -> int:
    n = 0
    for name in sorted(os.listdir(ROOT)):
        jp = os.path.join(ROOT, name, "screen.js")
        if not os.path.isfile(jp):
            continue
        js = open(jp, encoding="utf-8").read()
        orig = js
        for fn in ("openMask", "openM"):
            js = re.sub(
                rf"function\s+{fn}\s*\(\s*id\s*\)\s*\{{[\s\S]*?\n  \}}",
                OPEN_FN.format(name=fn),
                js,
                count=1,
            )
        for fn in ("closeMask", "closeM"):
            js = re.sub(
                rf"function\s+{fn}\s*\(\s*id\s*\)\s*\{{[\s\S]*?\n  \}}",
                CLOSE_FN.format(name=fn),
                js,
                count=1,
            )
        if "setcf03-modal" in js:
            js = js.replace(
                "modal.classList.add('show');",
                "if (window.ProductModals && ProductModals.openHost) "
                "ProductModals.openHost('setcf03-modal', { title: title ? title.textContent : 'Thêm TCTD' }); "
                "else modal.classList.add('show');",
            )
            js = js.replace(
                "function closeModal() { modal.classList.remove('show'); }",
                "function closeModal() { if (window.ProductModals && ProductModals.close) "
                "ProductModals.close(); else modal.classList.remove('show'); }",
            )
        if js != orig:
            open(jp, "w", encoding="utf-8").write(js)
            print("JS", name)
            n += 1
    return n


def inventory() -> None:
    fails = []
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        d = os.path.join(ROOT, name)
        for fn in os.listdir(d):
            if not fn.endswith((".html", ".js", ".css")):
                continue
            p = os.path.join(d, fn)
            t = open(p, encoding="utf-8").read()
            reasons = []
            if "modalMask" in t or "modalBox" in t:
                reasons.append("modalMask")
            if reasons:
                fails.append({"fin": name, "file": fn, "reasons": reasons})
    for p in [
        os.path.join(ROOT, "..", "spa", "_src", "js", "fd-crud.js"),
        os.path.join(ROOT, "..", "spa", "_src", "js", "fd-chi-tiet.js"),
    ]:
        if os.path.isfile(p):
            t = open(p, encoding="utf-8").read()
            if "modalMask" in t:
                fails.append({"fin": "SHARED", "file": p, "reasons": ["modalMask"]})
    print("custom_modal_fail", len(fails))
    for f in fails:
        print(" ", f)


if __name__ == "__main__":
    print("hosts", convert_html())
    print("js", patch_js())
    inventory()
