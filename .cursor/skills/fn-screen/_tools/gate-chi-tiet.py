# -*- coding: utf-8 -*-
"""
Gate #28 — Nội dung dài phải có nút Chi tiết (không nhồi ô bảng).
Fail nếu ô cột Chi tiết / fd-sec-ctx / toolbar-note > ngưỡng và không có btn-chi-tiet.
"""
from __future__ import annotations

import json
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
CELL_LIMIT = 60
NOTE_LIMIT = 100


def plain(s: str) -> str:
    s = re.sub(r"<[^>]+>", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def ideas(text: str) -> int:
    return len([p for p in re.split(r"[·•—→;|]", plain(text)) if p.strip()])


def scan_html(path: str, rel: str) -> list[dict]:
    html = open(path, encoding="utf-8").read()
    hits = []
    # pipeline / any table Chi tiết column: heuristic — td containing long text without button
    # Only check cells that are clearly "detail" column: after badge status in N1-N6 tables
    for m in re.finditer(
        r'<div class="table-wrap"[^>]*data-fd-pipeline[^>]*>.*?</div>',
        html,
        re.I | re.S,
    ):
        block = m.group(0)
        for rm in re.finditer(r"<tr\b[^>]*>.*?</tr>", block, re.I | re.S):
            tds = list(re.finditer(r"<td\b[^>]*>(.*?)</td>", rm.group(0), re.I | re.S))
            if len(tds) < 3:
                continue
            inner = tds[-1].group(1)
            if "btn-chi-tiet" in inner:
                continue
            t = plain(inner)
            if len(t) > CELL_LIMIT or ideas(inner) >= 3:
                hits.append(
                    {
                        "file": rel,
                        "kind": "pipeline-chi-tiet",
                        "chars": len(t),
                        "text": t[:100],
                    }
                )

    for m in re.finditer(r'<p class="fd-sec-ctx"[^>]*>(.*?)</p>', html, re.I | re.S):
        inner = m.group(1)
        if "btn-chi-tiet" in inner:
            continue
        t = plain(inner)
        if len(t) > NOTE_LIMIT:
            hits.append({"file": rel, "kind": "fd-sec-ctx", "chars": len(t), "text": t[:100]})

    for m in re.finditer(r'<p class="toolbar-note"[^>]*>(.*?)</p>', html, re.I | re.S):
        inner = m.group(1)
        if "btn-chi-tiet" in inner:
            continue
        t = plain(inner)
        if len(t) > 120 or (len(t) > 90 and ideas(inner) >= 3):
            hits.append({"file": rel, "kind": "toolbar-note", "chars": len(t), "text": t[:100]})

    return hits


def main() -> int:
    hits = []
    for dirpath, _, files in os.walk(ROOT):
        if "section.html" not in files:
            continue
        p = os.path.join(dirpath, "section.html")
        rel = p.replace("\\", "/")
        if "/src/" in rel:
            rel = rel.split("/src/")[-1]
        html = open(p, encoding="utf-8").read()
        if 'data-dd-role="setting"' not in html and "data-dd-role='setting'" not in html:
            continue
        hits.extend(scan_html(p, rel))

    out = os.path.join(os.path.dirname(__file__), "chi-tiet-gate-report.json")
    json.dump({"n": len(hits), "hits": hits[:200]}, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("Gate #28 CHI-TIET:", len(hits), "violations")
    for h in hits[:15]:
        print(f"  {h['file']} · {h['kind']} · {h['chars']}c · {h['text'][:60]}")
    if hits:
        print("FAIL — còn ô/chú thích dài chưa có nút Chi tiết.")
        return 1
    print("PASS — 0 vi phạm.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
