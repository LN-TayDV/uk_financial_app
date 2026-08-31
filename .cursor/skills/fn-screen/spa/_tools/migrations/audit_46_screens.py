# -*- coding: utf-8 -*-
"""Audit all screen-sections in spa.html against RI chrome checklist."""
from __future__ import annotations
import re
from pathlib import Path

SPA = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\spa.html")
text = SPA.read_text(encoding="utf-8")

sections = re.findall(
    r'<section class="screen-section" id="([^"]+)">(.*?)</section>',
    text,
    re.S,
)

rows = []
for sid, body in sections:
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", body, re.S)
    title = re.sub(r"<[^>]+>", "", h1.group(1)).strip() if h1 else "(no h1)"
    title = re.sub(r"\s+", " ", title)
    flags = []
    if re.search(r"MAIN-|SET-|UI-|HOME-", title) and "MAIN-" in title:
        flags.append("academic-title")
    if "radar-banner" not in body and sid.startswith("MAIN-") and sid not in (
        "MAIN-GOV-01",
        "MAIN-DATA-01",
        "MAIN-DATA-02",
        "MAIN-DATA-03",
        "MAIN-DATA-04",
        "MAIN-DATA-05",
        "MAIN-DATA-06",
        "MAIN-FORM-01",
        "MAIN-FORM-02",
        "MAIN-SIIF-00",
    ):
        # core analysis screens should have banner or be HOME
        if sid not in ("HOME-00",):
            flags.append("no-radar-banner")
    if "ri-meta-row" not in body and sid.startswith("MAIN-") and sid not in (
        "MAIN-FORM-01",
        "MAIN-FORM-02",
        "MAIN-SIIF-00",
        "HOME-00",
    ):
        flags.append("no-ri-meta")
    if "DEFER ·" in body:
        flags.append("has-defer")
    if "Tham chiếu ·" in body:
        flags.append("has-form-ref")
    if "home-board" in body:
        flags.append("home-board")
    rows.append((sid, title[:70], ",".join(flags) or "ok-ish"))

out = Path(__file__).resolve().parent / "audit_46_report.txt"
lines = [f"total_sections={len(sections)}"]
for sid, title, flags in rows:
    lines.append(f"{sid}\t{flags}\t{title}")
need = [r for r in rows if "academic-title" in r[2] or "no-radar-banner" in r[2] or "no-ri-meta" in r[2]]
lines.append(f"\nneeds_work={len(need)}")
out.write_text("\n".join(lines), encoding="utf-8")
print(f"wrote {out.name} needs_work={len(need)} total={len(sections)}")
