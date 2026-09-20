# -*- coding: utf-8 -*-
"""E02b — scan fd-viz-pair for diagonal-break DOM (not CSS)."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "src"
OUT = Path(__file__).resolve().parent / "e02b-pair-scan.json"

PAIR_RE = re.compile(
    r'<div[^>]*class="[^"]*\bfd-viz-pair\b[^"]*"[^>]*>(.*?)</div>\s*(?=<div[^>]*class="[^"]*\bfd-viz-pair\b|</section|</main|</div>\s*<p class="fd-biz)',
    re.I | re.S,
)


def direct_kids_classes(inner: str) -> list[str]:
    """Rough: top-level class of immediate child divs (depth via naive stack)."""
    kids = []
    i = 0
    depth = 0
    while i < len(inner):
        if inner.startswith("<div", i):
            # find class
            end = inner.find(">", i)
            tag = inner[i : end + 1]
            if depth == 0:
                m = re.search(r'class="([^"]*)"', tag)
                kids.append(m.group(1) if m else "")
            depth += 1
            i = end + 1
            continue
        if inner.startswith("</div>", i):
            depth -= 1
            i += 6
            continue
        i += 1
    return kids


def main() -> None:
    fails = []
    ok_n = 0
    for sec in sorted(ROOT.glob("FIN*/section.html")):
        html = sec.read_text(encoding="utf-8")
        if "fd-viz-pair" not in html:
            continue
        # split by opening fd-viz-pair
        parts = list(re.finditer(r'<div[^>]*\bfd-viz-pair\b[^>]*>', html, re.I))
        for pi, m in enumerate(parts):
            start = m.end()
            # find matching close at depth 0
            depth = 1
            i = start
            while i < len(html) and depth:
                if html.startswith("<div", i):
                    depth += 1
                    i = html.find(">", i) + 1
                    continue
                if html.startswith("</div>", i):
                    depth -= 1
                    if depth == 0:
                        inner = html[start:i]
                        break
                    i += 6
                    continue
                i += 1
            else:
                continue
            kids = direct_kids_classes(inner)
            issues = []
            if len(kids) != 2:
                issues.append(f"kids={len(kids)}:{kids[:4]}")
            else:
                joined = " ".join(kids)
                if "fd-viz-pair__table" not in joined:
                    issues.append("no__table")
                if "fd-viz-pair__chart" not in joined:
                    issues.append("no__chart")
            if re.search(r"<p[^>]*>\s*Đơn vị", inner, re.I):
                issues.append("unit_p_inside_pair")
            if issues:
                fails.append({"fin": sec.parent.name, "pair_i": pi, "issues": issues})
            else:
                ok_n += 1

    out = {"ok_pairs": ok_n, "fail_n": len(fails), "fails": fails}
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print("ok_pairs", ok_n, "fail", len(fails))
    for f in fails[:20]:
        print(" ", f)
    print("report", OUT)


if __name__ == "__main__":
    main()
