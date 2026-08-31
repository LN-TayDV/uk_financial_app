# -*- coding: utf-8 -*-
"""Critique pass: duplicate chrome, broken page-title, empty h1."""
from __future__ import annotations
import re
from pathlib import Path

SPA = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\spa.html")
text = SPA.read_text(encoding="utf-8")
out = []

sections = re.findall(
    r'<section class="screen-section" id="([^"]+)">(.*?)</section>',
    text,
    re.S,
)
for sid, body in sections:
    issues = []
    if body.count("ri-meta-row") > 2:
        issues.append(f"many-ri-meta={body.count('ri-meta-row')}")
    if body.count("radar-banner") > 3:
        issues.append(f"many-banner={body.count('radar-banner')}")
    h1s = re.findall(r"<h1[^>]*>(.*?)</h1>", body, re.S)
    if not h1s:
        issues.append("no-h1")
    else:
        t = re.sub(r"<[^>]+>", "", h1s[0]).strip()
        if t.startswith("MAIN-") or t.startswith("SET-") or t.startswith("UI-"):
            issues.append(f"academic-h1={t[:40]}")
        if len(t) < 3:
            issues.append("short-h1")
    # nested page-title broken?
    if body.count('class="page-title"') > 1:
        issues.append("multi-page-title")
    if "home-board" in body and sid != "HOME-00":
        issues.append("home-board-leak")
    if issues:
        out.append(f"{sid}: {', '.join(issues)}")

# duplicate consecutive ri-meta
dup = len(re.findall(r'class="ri-meta-row"[\s\S]{0,200}class="ri-meta-row"', text))
out.append(f"near_dup_ri_meta_pairs={dup}")
out.append(f"HOME_ok={'home-board' in text and 'DN đang chạy' in text}")
out.append(f"echarts={'echarts@5' in text}")
out.append(f"app_main={'app-main' in text}")

Path(__file__).with_name("critique_46_report.txt").write_text("\n".join(out) or "clean", encoding="utf-8")
print(f"issues_lines={len([x for x in out if not x.startswith(('near_','HOME_','echarts','app_'))])}")
print("\n".join(out[:40]))
