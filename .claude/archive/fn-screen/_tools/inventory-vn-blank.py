# -*- coding: utf-8 -*-
"""Scan L1 jargon (EN/terms bare) + blank named surfaces.
Exclude: HTML attributes, scripts, modalMask blocks.
"""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
JARGON = re.compile(
    r"(?<![\w\-])(headroom|covenant|breach|stale|baseline|override|"
    r"asOf|as-of|util\b|aging\b|Projected|WATCH|Trajectory)(?![\w\-])",
    re.I,
)
PRIORITY = {"FIN009", "FIN006", "FIN007", "FIN002", "FIN003", "FIN012"}


def visible_l1_text(html: str) -> str:
    html = re.sub(r"<script[\s\S]*?</script>", " ", html)
    html = html.split("modalMask")[0] if "modalMask" in html else html
    html = re.sub(r'\s[\w:-]+="[^"]*"', " ", html)
    html = re.sub(r"<[^>]+>", " ", html)
    return html


def main() -> None:
    jargon_fail = []
    blank_fail = []
    for name in sorted(os.listdir(ROOT)):
        if not re.match(r"FIN\d{3}$", name):
            continue
        sec = os.path.join(ROOT, name, "section.html")
        if not os.path.exists(sec):
            continue
        html = open(sec, encoding="utf-8").read()
        m = re.search(r'id="(MAIN-[A-Z0-9-]+|SET-[A-Z0-9-]+|HOME-[A-Z0-9-]+)"', html)
        spa = m.group(1) if m else name
        text = visible_l1_text(html)
        seen = set()
        for jm in JARGON.finditer(text):
            term = jm.group(0)
            key = term.lower()
            if key in seen:
                continue
            seen.add(key)
            jargon_fail.append(
                {
                    "id": f"{spa}::jargon-{key}",
                    "fin": name,
                    "term": term,
                    "priority": name in PRIORITY,
                }
            )
        for cm in re.finditer(
            r'<div class="card-h">([^<]{8,80})</div>\s*<div class="card-b"[^>]*>([\s\S]*?)</div>\s*</div>',
            html,
            re.I,
        ):
            title, body = cm.group(1).strip(), cm.group(2)
            plain = re.sub(r"<[^>]+>", "", body).strip()
            if (
                len(plain) < 8
                and "<table" not in body.lower()
                and "chart-host" not in body
                and "kpi" not in body.lower()
                and "<ul" not in body.lower()
                and "<p" not in body.lower()
                and "banner" not in body.lower()
                and "list" not in body.lower()
            ):
                blank_fail.append({"id": f"{spa}::card-empty", "fin": name, "why": title[:50]})

    pri = [f for f in jargon_fail if f.get("priority")]
    path = os.path.join(os.path.dirname(__file__), "vn-blank-fail.json")
    json.dump(
        {
            "counts": {"jargon": len(jargon_fail), "jargon_priority": len(pri), "blank": len(blank_fail)},
            "jargon_priority": pri,
            "jargon_fail": jargon_fail,
            "blank_fail": blank_fail,
        },
        open(path, "w", encoding="utf-8"),
        ensure_ascii=False,
        indent=2,
    )
    print("jargon_fail", len(jargon_fail), "priority", len(pri), "blank_fail", len(blank_fail))
    for f in pri:
        print("P", f["fin"], f["term"])
    print("wrote", path)


if __name__ == "__main__":
    main()
