# -*- coding: utf-8 -*-
from __future__ import annotations
import os

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")

pairs_by = {
    "FIN017/screen.js": [
        ('pack: "Dupont"', 'pack: "Phân tích DuPont"'),
        ('pack: "Z-Score"', 'pack: "Điểm Z (Z-Score)"'),
        ('pack: "NPV"', 'pack: "Giá trị hiện tại ròng (NPV)"'),
    ],
    "FIN035/screen.js": [
        ('"Dupont"', '"Phân tích DuPont"'),
        ("'Dupont'", "'Phân tích DuPont'"),
    ],
    "FIN036/screen.js": [
        ('"Dupont"', '"Phân tích DuPont"'),
        ('"Dupont,Z"', '"Phân tích DuPont,Z"'),
        ("'Dupont'", "'Phân tích DuPont'"),
        ("'Dupont,Z'", "'Phân tích DuPont,Z'"),
    ],
}

for rel, pairs in pairs_by.items():
    p = os.path.join(ROOT, rel)
    t = open(p, encoding="utf-8").read()
    o = t
    for a, b in pairs:
        t = t.replace(a, b)
    if t != o:
        open(p, "w", encoding="utf-8", newline="\n").write(t)
        print("OK", rel)
    else:
        print("NOCHANGE", rel)
print("done")
