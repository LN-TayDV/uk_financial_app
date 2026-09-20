# -*- coding: utf-8 -*-
"""
Gate #29 — Thêm/Sửa/Xóa danh mục phải mở modal form (FdCrud).
Không cho prompt() / sửa inline ô bảng / form override-form trên L1 kèm nút Thêm.
"""
from __future__ import annotations

import json
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")

ADD_BTN = re.compile(
    r'<(button|a)\b[^>]*(id|class)=["\'][^"\']*(add|btn-add)[^"\']*["\'][^>]*>|'
    r'<(button|a)\b[^>]*>\s*Thêm\s+',
    re.I,
)
PROMPT_RE = re.compile(r"\b(?:window\.)?prompt\s*\(")
INLINE_FORM = re.compile(r'data-fd-prov=["\']override-form["\']', re.I)
CELL_EDIT = re.compile(r"cell-input")


def scan(path: str, rel: str) -> list[dict]:
    html_p = os.path.join(path, "section.html")
    js_p = os.path.join(path, "screen.js")
    if not os.path.isfile(html_p):
        return []
    html = open(html_p, encoding="utf-8").read()
    js = open(js_p, encoding="utf-8").read() if os.path.isfile(js_p) else ""
    if 'data-dd-role="setting"' not in html and "data-dd-role='setting'" not in html:
        return []
    hits = []
    has_add = bool(ADD_BTN.search(html))
    has_fdcrud = "FdCrud.open" in js
    has_own_modal = (
        ('class="modalMask"' in html and ("modal-title" in html or "modalBox" in html))
        or ('class="fd-panel-host"' in html and ("ProductModals.openHost" in js or "openHost(" in js))
        or "ProductModals.openHost" in js
    )

    if has_add and INLINE_FORM.search(html):
        hits.append(
            {
                "file": rel + "/section.html",
                "kind": "l1-override-form",
                "text": "Form override-form trên L1 trong khi có nút Thêm — chuyển vào modal",
            }
        )
    if has_add and PROMPT_RE.search(js):
        hits.append(
            {
                "file": rel + "/screen.js",
                "kind": "window.prompt",
                "text": "prompt() cho Thêm/Sửa — phải dùng modal form",
            }
        )
    if has_add and CELL_EDIT.search(js):
        hits.append(
            {
                "file": rel + "/screen.js",
                "kind": "inline-cell-edit",
                "text": "Sửa inline ô bảng — phải mở modal",
            }
        )
    if has_add and not has_fdcrud and not has_own_modal:
        hits.append(
            {
                "file": rel + "/screen.js",
                "kind": "add-no-modal",
                "text": "Nút Thêm không mở FdCrud / ProductModals.openHost form",
            }
        )
    return hits


def main() -> int:
    hits = []
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        d = os.path.join(ROOT, name)
        if os.path.isdir(d):
            hits.extend(scan(d, name))
    out = os.path.join(os.path.dirname(__file__), "crud-gate-report.json")
    json.dump({"n": len(hits), "hits": hits}, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("Gate #29 CRUD-MODAL:", len(hits), "violations")
    for h in hits[:25]:
        print(f"  {h['file']} · {h['kind']} · {h['text']}")
    if hits:
        print("FAIL — còn Thêm/Sửa/Xóa không mở modal form.")
        return 1
    print("PASS — 0 vi phạm.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
