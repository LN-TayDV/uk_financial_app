# -*- coding: utf-8 -*-
"""Find text-only fail surfaces: ol/ul primary viz without table+chart nearby."""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")


def score_chunk(html: str, label: str, spa: str, fin: str) -> dict | None:
    has_ol = bool(re.search(r"<ol[\s>]", html, re.I))
    has_ul = bool(re.search(r"<ul[\s>]", html, re.I))
    has_table = "<table" in html.lower()
    has_chart = "chart-host" in html or "ech-chart" in html
    # money-ish or ranking keywords in list context
    text = re.sub(r"<[^>]+>", " ", html)
    money = bool(re.search(r"tỷ|triệu|util|dư địa|%|TCTD|aging|headroom|hạng", text, re.I))
    if not (has_ol or has_ul):
        return None
    if has_table and has_chart:
        return None
    if not money and len(text) < 200:
        return None
    # guide steps alone without money compare can be OK for guide role - still flag if money
    fail = money and (not has_table or not has_chart)
    if not fail:
        return None
    return {
        "id": f"{spa}::{label}",
        "fin": fin,
        "has_ol": has_ol,
        "has_ul": has_ul,
        "has_table": has_table,
        "has_chart": has_chart,
        "snippet": text.strip()[:120],
    }


def main() -> None:
    fails = []
    for name in sorted(os.listdir(ROOT)):
        d = os.path.join(ROOT, name)
        if not name.startswith("FIN") or not os.path.isdir(d):
            continue
        sec = os.path.join(d, "section.html")
        if not os.path.exists(sec):
            continue
        html = open(sec, encoding="utf-8").read()
        m = re.search(r'id="([A-Z0-9-]+)"', html)
        spa = m.group(1) if m else name
        parent = re.search(r'data-parent-spa="([^"]+)"', html)
        if parent:
            spa = parent.group(1) + "::" + name
        # whole file — A/B/C + MAIN ranking; skip D guide packs (fd-guide-steps)
        f = score_chunk(html, "root", spa if "::" in spa else spa, name)
        if f and not name.endswith("D") and (
            name.endswith("C") or name.endswith("A") or name.endswith("B") or "TCTD" in html or "thứ tự" in html
        ):
            fails.append(f)
        # proposal / card blocks with ol
        for cm in re.finditer(
            r'<div class="card"[^>]*>.*?<div class="card-h">([^<]+)</div>(.*?)</div>\s*</div>',
            html,
            re.I | re.S,
        ):
            title, body = cm.group(1), cm.group(2)
            if "<ol" in body.lower() or ("<ul" in body.lower() and "tỷ" in body.lower()):
                sf = score_chunk(body, "card-" + re.sub(r"\W+", "-", title.lower())[:40], spa, name)
                if sf:
                    fails.append(sf)
        # P0: A/B/C packs (kết quả/sim/kiểm chứng) with ol-only numeric viz
        # D = hướng dẫn — ol steps OK nếu không phải surface so sánh số liệu chính
        if re.match(r"FIN\d{3}[ABC]$", name):
            if "<ol" in html and "<table" not in html.lower() and "chart-host" not in html:
                if re.search(r"tỷ|util|TCTD|dư địa|%|aging|headroom|thứ tự", html, re.I):
                    fails.append(
                        {
                            "id": f"{spa}::modal-pack-ol",
                            "fin": name,
                            "has_ol": True,
                            "has_table": False,
                            "has_chart": False,
                            "snippet": "ol-only A/B/C pack with numeric language",
                        }
                    )
        # D guide: only fail if ol is sole content AND no table/chart support
        if re.match(r"FIN\d{3}D$", name):
            if "fd-guide-steps" in html and ("<table" in html.lower() and "chart-host" in html):
                pass  # guide + supporting viz OK
            elif "<ol" in html and "thứ tự tiếp cận" in html.lower() and "chart-host" not in html:
                fails.append(
                    {
                        "id": f"{spa}::guide-tctd-ol",
                        "fin": name,
                        "has_ol": True,
                        "has_table": "<table" in html.lower(),
                        "has_chart": False,
                        "snippet": "guide ranking TCTD without chart",
                    }
                )

    # dedupe by fin+id
    seen = set()
    out = []
    for f in fails:
        k = f["fin"] + f["id"]
        if k in seen:
            continue
        seen.add(k)
        out.append(f)
    path = os.path.join(os.path.dirname(__file__), "text-only-fail.json")
    json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("text_only_fail", len(out))
    for f in out:
        print(f["fin"], f["id"], "table=", f.get("has_table"), "chart=", f.get("has_chart"))
    print("wrote", path)


if __name__ == "__main__":
    main()
