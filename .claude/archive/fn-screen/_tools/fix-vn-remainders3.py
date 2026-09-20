# -*- coding: utf-8 -*-
from __future__ import annotations

import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")


def walk_replace(pattern: str, repl: str, names=("section.html", "screen.js")) -> int:
    n = 0
    rx = re.compile(pattern) if pattern.startswith("(") or "\\" in pattern or "[" in pattern else None
    for dirpath, _, files in os.walk(ROOT):
        for fn in files:
            if fn not in names:
                continue
            p = os.path.join(dirpath, fn)
            t = open(p, encoding="utf-8").read()
            if rx:
                nt = rx.sub(repl, t)
            else:
                if pattern not in t:
                    continue
                nt = t.replace(pattern, repl)
            if nt != t:
                open(p, "w", encoding="utf-8", newline="\n").write(nt)
                n += 1
                print("patched", os.path.relpath(p, ROOT))
    return n


# HTML/JS display draft-ok
walk_replace(">draft-ok<", ">Nháp đạt<")
walk_replace("draft-ok ·", "Nháp đạt ·")
walk_replace('quality: "draft-ok"', 'quality: "nhap-dat"')
walk_replace("quality: 'draft-ok'", "quality: 'nhap-dat'")

# Targeted file fixes
fixes = {
    "FIN017/screen.js": [
        ('"Dupont"', '"Phân tích DuPont"'),
        ('"AP snapshot cũ"', '"Công nợ phải trả (AP) snapshot cũ"'),
    ],
    "FIN021/screen.js": [
        ('"Import dòng 3"', '"Nhập dòng 3"'),
    ],
    "FIN023/screen.js": [
        ('"Thiếu AR · DATA-01"', '"Thiếu công nợ phải thu (AR) · DATA-01"'),
        ('"2025-Q2 · AR"', '"2025-Q2 · công nợ phải thu (AR)"'),
        (
            '"AR/AP chưa nạp — bỏ qua hoặc nạp DATA-01"',
            '"Công nợ phải thu/phải trả (AR/AP) chưa nạp — bỏ qua hoặc nạp DATA-01"',
        ),
    ],
    "FIN026/screen.js": [
        ("· NPL 2,4%", "· Nợ xấu (NPL) 2,4%"),
        ("· NPL 3,1%", "· Nợ xấu (NPL) 3,1%"),
    ],
    "FIN030/screen.js": [
        # chart category labels — keep symbol in parens only
    ],
    "FIN037/screen.js": [
        ('id: "unmatched", feed: "GD chưa khớp (count)"', 'id: "chua-khop", feed: "GD chưa khớp (số lượng)"'),
        ('feed: "unmatched"', 'feed: "chưa khớp"'),
        ('detail: "unmatched"', 'detail: "chưa khớp"'),
        ('"Publish blocked"', '"Chặn phát hành"'),
        ('"unmatched"', '"chưa khớp"'),
    ],
}

# FIN037 unmatched id may still be referenced — check after
for rel, pairs in fixes.items():
    p = os.path.join(ROOT, rel)
    if not os.path.isfile(p):
        continue
    t = open(p, encoding="utf-8").read()
    orig = t
    for a, b in pairs:
        if a not in t:
            print("MISS", rel, a[:50])
        else:
            t = t.replace(a, b)
    if t != orig:
        open(p, "w", encoding="utf-8", newline="\n").write(t)
        print("OK", rel)

# FIN030 Re/Rd labels
p = os.path.join(ROOT, "FIN030", "screen.js")
t = open(p, encoding="utf-8").read()
t2 = t
t2 = t2.replace("{ name: 'Re',", "{ name: 'chi phí vốn chủ (Re)',")
t2 = t2.replace("{ name: 'Rd sau thuế',", "{ name: 'chi phí nợ vay sau thuế (Rd)',")
t2 = t2.replace("chi phí vốn chủ (chi phí vốn chủ (Re))", "chi phí vốn chủ (Re)")
t2 = t2.replace("chi phí nợ vay sau thuế (chi phí nợ vay sau thuế (Rd))", "chi phí nợ vay sau thuế (Rd)")
if t2 != t:
    open(p, "w", encoding="utf-8", newline="\n").write(t2)
    print("OK FIN030 Re/Rd")

# NPL — add note in print
print("done")
