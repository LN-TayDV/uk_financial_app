# -*- coding: utf-8 -*-
"""Batch-fix E02 fd-viz-pair scanner issues in modal section.html files."""
from __future__ import annotations

import importlib.util
import os
import re
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(TOOLS, "..", "src")

spec = importlib.util.spec_from_file_location(
    "scan_unified", os.path.join(TOOLS, "scan-unified-errors.py")
)
scan = importlib.util.module_from_spec(spec)
spec.loader.exec_module(scan)

E02_FINS = [
    "FIN001A", "FIN002A", "FIN002B", "FIN003A", "FIN004A", "FIN004B",
    "FIN005A", "FIN005B", "FIN006B", "FIN007A", "FIN007B",
    "FIN014A", "FIN014B", "FIN014C", "FIN014D",
    "FIN015A", "FIN015B", "FIN015C", "FIN015D",
    "FIN016A", "FIN016B", "FIN016C", "FIN016D",
    "FIN019B", "FIN019D",
]

E01_IG = {"FIN019B", "FIN019D"}


def fix_pair_block(block: str, fin: str) -> str:
    """Ensure fd-viz-pair block has scanner-compliant table/chart wraps."""
    if "fd-viz-pair" not in block:
        return block

    # E01: bare table-wrap → fd-ig-grid + fd-viz-pair__table wrap
    if fin in E01_IG:
        block = re.sub(
            r'<div class="table-wrap">\s*<table class="data"',
            '<div class="fd-viz-pair__table"><div class="fd-ig-grid">'
            '<div class="fd-ig-grid__caption"><span>Bảng dữ liệu</span></div>'
            '<div class="fd-ig-grid__body"><div class="table-wrap">'
            '<table class="data fd-viz-pair__table"',
            block,
            count=1,
        )
        # close extra wrappers before __chart sibling
        block = re.sub(
            r'(</table>\s*</div>)\s*(<div class="fd-viz-pair__chart">)',
            r'\1</div></div></div>\2',
            block,
            count=1,
        )
    else:
        # Add fd-viz-pair__table class on <table> (scanner window starts at <table)
        block = re.sub(
            r'<table class="data(?! fd-viz-pair__table)',
            '<table class="data fd-viz-pair__table',
            block,
        )
        # Ensure wrap div has class if missing entirely
        if "fd-viz-pair__table" not in block.split("<table")[0]:
            block = re.sub(
                r'(<div class="fd-ig-grid__body">)\s*<div class="table-wrap">',
                r'\1<div class="fd-viz-pair__table table-wrap">',
                block,
                count=1,
            )

    return block


def fix_section(path: str, fin: str) -> bool:
    with open(path, encoding="utf-8") as f:
        html = f.read()
    orig = html

    # Process each fd-viz-pair block
    parts = re.split(r'(<div class="split fd-viz-pair"[^>]*>.*?</div>\s*</div>)', html, flags=re.S)
    if len(parts) == 1:
        # Try looser split — pair may close differently
        m = re.search(
            r'(<div class="split fd-viz-pair"[\s\S]*?</div>\s*</div>)',
            html,
        )
        if m:
            fixed = fix_pair_block(m.group(1), fin)
            html = html[: m.start(1)] + fixed + html[m.end(1) :]
    else:
        out = []
        for part in parts:
            if part.startswith('<div class="split fd-viz-pair"'):
                out.append(fix_pair_block(part, fin))
            else:
                out.append(part)
        html = "".join(out)

    if html != orig:
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(html)
        return True
    return False


def main() -> int:
    changed = []
    still_bad = []
    for fin in E02_FINS:
        path = os.path.join(ROOT, fin, "section.html")
        if not os.path.isfile(path):
            still_bad.append((fin, "missing section.html"))
            continue
        fix_section(path, fin)
        html = open(path, encoding="utf-8").read()
        err = scan.check_e02(html)
        if err:
            still_bad.append((fin, err))
        else:
            changed.append(fin)

    print(f"fixed OK: {len(changed)}")
    for fin in changed:
        print(f"  {fin}")
    if still_bad:
        print(f"still failing: {len(still_bad)}")
        for fin, err in still_bad:
            print(f"  {fin}: {err}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
