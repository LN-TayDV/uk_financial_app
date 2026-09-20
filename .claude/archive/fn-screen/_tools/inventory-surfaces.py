# -*- coding: utf-8 -*-
"""Inventory blank named surfaces (tabs/modals/panels/charts) across fn-screen/src."""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")

PRIORITY = [
    "FIN001", "FIN002", "FIN003", "FIN004", "FIN005", "FIN006", "FIN007",
    "FIN008", "FIN009", "FIN012", "FIN019",
    "FIN027", "FIN028", "FIN029", "FIN030", "FIN031", "FIN034", "FIN037", "FIN038", "FIN044",
]


def spa_for(fin: str) -> str:
    p = os.path.join(ROOT, fin, "section.html")
    if not os.path.exists(p):
        return fin
    s = open(p, encoding="utf-8").read()
    m = re.search(r'id="([A-Z0-9-]+)"', s)
    return m.group(1) if m else fin


def blank_score(chunk: str) -> list[str]:
    reasons = []
    text = re.sub(r"<[^>]+>", " ", chunk)
    text = re.sub(r"\s+", " ", text).strip()
    has_table = "<table" in chunk.lower()
    has_chart = "chart-host" in chunk or "ech-chart" in chunk
    has_kpi = 'class="kpi"' in chunk or "kpis" in chunk
    has_form = "<input" in chunk or "<select" in chunk
    has_list = "<ol" in chunk or ("<ul" in chunk and "<li" in chunk)
    if len(text) < 80:
        reasons.append("thin_text")
    if not (has_table or has_chart or has_kpi or has_form or has_list):
        if len(text) < 200:
            reasons.append("no_viz")
    if "coming soon" in text.lower() or "xem content.md" in chunk:
        reasons.append("stub")
    return reasons


def extract_tabs(html: str, spa: str) -> list[dict]:
    rows = []
    for m in re.finditer(
        r'<button[^>]*class="[^"]*tab[^"]*"[^>]*data-tab="([^"]+)"[^>]*>(.*?)</button>',
        html,
        re.I | re.S,
    ):
        tid, label = m.group(1), re.sub(r"<[^>]+>", "", m.group(2)).strip()
        pm = re.search(rf'id="(panel-(?:[\w-]+-)?{re.escape(tid)})"', html, re.I)
        panel = ""
        if pm:
            pid = pm.group(1)
            start = html.find(f'id="{pid}"')
            chunk = html[start : start + 14000] if start >= 0 else ""
            nxt = re.search(r'<div[^>]+id="panel-', chunk[30:], re.I)
            panel = chunk[: nxt.start() + 30] if nxt else chunk
        reasons = blank_score(panel) if panel else ["missing_panel"]
        is_blank = "missing_panel" in reasons or (
            bool(reasons) and any(r in reasons for r in ("thin_text", "no_viz", "stub"))
        )
        rows.append(
            {
                "id": f"{spa}::tab-{tid}",
                "kind": "tab",
                "label": label,
                "blank": is_blank,
                "reasons": reasons or ["ok"],
                "panel_len": len(panel),
            }
        )
    return rows


def extract_panels(html: str, spa: str) -> list[dict]:
    rows = []
    for m in re.finditer(
        r"<section([^>]*)>(.*?)</section>",
        html,
        re.I | re.S,
    ):
        attrs, body = m.group(1), m.group(2)
        if "dd-section" not in attrs:
            continue
        if re.search(r"\bhidden\b", attrs):
            continue
        lm = re.search(r'aria-label="([^"]+)"', attrs)
        if not lm:
            continue
        label = lm.group(1)
        slug = re.sub(r"[^a-z0-9]+", "-", label.lower()).strip("-")[:40]
        reasons = blank_score(body)
        if len(re.sub(r"<[^>]+>", " ", body).strip()) < 120 and (
            "xu hướng" in label.lower() or "trend" in label.lower()
        ):
            reasons = list(set(reasons + ["trend_blank"]))
        blank = any(r in reasons for r in ("thin_text", "no_viz", "trend_blank", "stub"))
        rows.append(
            {
                "id": f"{spa}::panel-{slug}",
                "kind": "panel",
                "label": label,
                "blank": blank,
                "reasons": reasons or ["ok"],
                "body_len": len(body),
            }
        )
    return rows


def extract_empty_chart_hosts(html: str, spa: str, js: str) -> list[dict]:
    rows = []
    for m in re.finditer(r'id="(ech-[^"]+|[^"]*chart[^"]*)"', html, re.I):
        cid = m.group(1)
        painted = cid in js or "echarts" in js.lower() or "setOption" in js
        if painted or re.match(r"ech-chart-\d+$", cid):
            continue
        rows.append(
            {
                "id": f"{spa}::chart-{cid}",
                "kind": "chart",
                "label": cid,
                "blank": True,
                "reasons": ["chart_no_local_paint"],
            }
        )
    return rows


def extract_modals_l1(html: str, spa: str) -> list[dict]:
    rows = []
    for m in re.finditer(r'id="([^"]*modal[^"]*)"', html, re.I):
        mid = m.group(1)
        if "btn" in mid.lower() or mid.endswith("-save") or mid.endswith("-cancel"):
            continue
        idx = html.lower().find(f'id="{mid.lower()}"')
        chunk = html[idx : idx + 3000] if idx >= 0 else ""
        reasons = blank_score(chunk)
        rows.append(
            {
                "id": f"{spa}::modal-{mid}",
                "kind": "modal",
                "label": mid,
                "blank": "thin_text" in reasons or "no_viz" in reasons or "stub" in reasons,
                "reasons": reasons or ["ok"],
            }
        )
    return rows


def main() -> None:
    all_rows = []
    blanks = []
    fins = PRIORITY + [
        d
        for d in sorted(os.listdir(ROOT))
        if d.startswith("FIN")
        and d not in PRIORITY
        and os.path.isdir(os.path.join(ROOT, d))
        and not re.match(r"FIN\d{3}[A-Z]$", d)
    ]
    for fin in fins:
        sec = os.path.join(ROOT, fin, "section.html")
        if not os.path.exists(sec):
            continue
        html = open(sec, encoding="utf-8").read()
        jp = os.path.join(ROOT, fin, "screen.js")
        js = open(jp, encoding="utf-8").read() if os.path.exists(jp) else ""
        spa = spa_for(fin)
        for fn in (extract_tabs, extract_panels, extract_modals_l1):
            for r in fn(html, spa):
                r["fin"] = fin
                all_rows.append(r)
                if r.get("blank"):
                    blanks.append(r)
        for r in extract_empty_chart_hosts(html, spa, js):
            r["fin"] = fin
            all_rows.append(r)
            blanks.append(r)

    out = {
        "blank_count": len(blanks),
        "blanks": sorted(blanks, key=lambda r: (r.get("kind", ""), r.get("id", ""))),
        "total_surfaces": len(all_rows),
    }
    path = os.path.join(os.path.dirname(__file__), "surface-inventory.json")
    json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("TOTAL", out["total_surfaces"], "BLANK", out["blank_count"])
    by = {}
    for b in blanks:
        spa = b["id"].split("::")[0]
        by.setdefault(spa, []).append(b["id"] + " " + ",".join(b.get("reasons", [])))
    for spa, items in sorted(by.items(), key=lambda x: -len(x[1])):
        print(f"\n## {spa} ({len(items)})")
        for i in items[:25]:
            print(" ", i)
    print("wrote", path)


if __name__ == "__main__":
    main()
