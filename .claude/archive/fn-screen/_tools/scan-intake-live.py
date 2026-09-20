# -*- coding: utf-8 -*-
"""Scan INTAKE + NUÔI — dead buttons (tabs/class listeners OK)."""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
PREFIXES = (
    "MAIN-DATA", "SET-DATA", "SET-SYS", "SET-CFO", "SET-CF", "SET-APAR",
    "MAIN-GOV", "SET-FORM", "MAIN-FORM",
)


def strip_tags(s: str) -> str:
    return re.sub(r"<[^>]+>", "", s).strip()


def main() -> None:
    targets = []
    for name in sorted(os.listdir(ROOT)):
        p = os.path.join(ROOT, name, "section.html")
        if not os.path.isfile(p):
            continue
        t = open(p, encoding="utf-8").read()
        m = re.search(
            r'<section[^>]*\bid="([^"]+)"[^>]*data-fin="([^"]+)"[^>]*data-dd-role="(intake|setting)"',
            t,
        )
        if not m:
            continue
        sid, fin, role = m.group(1), m.group(2), m.group(3)
        if not sid.startswith(PREFIXES):
            continue
        js_path = os.path.join(ROOT, name, "screen.js")
        j = open(js_path, encoding="utf-8").read() if os.path.isfile(js_path) else ""
        has_tab_js = "data-tab" in j or 'querySelectorAll(".tab")' in j or "querySelectorAll('.tab')" in j
        has_edit = "edit" in j.lower() or "Sửa" in j or "btn-edit" in j

        dead = []
        for attrs, lab in re.findall(r"<button([^>]*)>(.*?)</button>", t, re.S | re.I):
            if "disabled" in attrs:
                continue
            lab = strip_tags(lab)[:48]
            mid = re.search(r'\bid="([^"]+)"', attrs)
            classes = re.search(r'\bclass="([^"]+)"', attrs)
            cls = classes.group(1) if classes else ""
            if "tab" in cls.split() and has_tab_js:
                continue
            if re.search(r"data-tab=", attrs) and has_tab_js:
                continue
            if re.search(r"data-wiz=", attrs) and "data-wiz" in j:
                continue
            bid = mid.group(1) if mid else None
            if not bid:
                if any(
                    x in cls
                    for x in (
                        "setdata01-btn",
                        "data03-resolve",
                        "data01-res",
                        "data04-res",
                        "data06-res",
                        "gov01-",
                        "btn-row-edit",
                        "btn-row-run",
                        "form02-var",
                        "form02-var-btn",
                    )
                ):
                    continue
                if "Sửa" in lab and has_edit:
                    continue
                if ("Tính" in lab or "Chạy lại" in lab) and (
                    "btn-row-run" in j or "Tính" in j or "Chạy lại" in j
                ):
                    continue
                if lab.startswith("{") and ("form02-var" in j or "form02-var-btn" in cls or "form02-var-btn" in j):
                    continue
                dead.append("no-id:" + lab)
                continue
            if bid in j:
                continue
            if any(x in bid for x in ("-x", "close", "cancel")) and (
                "wire" in j or "closeMask" in j or "closeM" in j
            ):
                continue
            dead.append(bid)

        rows = len(re.findall(r"<tr\b", t))
        charts = len(re.findall(r"ech-|chart-box|echarts", t + j, re.I))
        kpis = len(re.findall(r'class="kpi\b|fd-kpi|kpi-grid', t))
        zone1 = len(re.findall(r"fd-top-actions|fd-zone1|fd-setting-actions|period-bar", t))
        score = (
            len(dead) * 3
            + (0 if rows >= 8 else 4)
            + (0 if charts else 4)
            + (0 if kpis else 2)
            + (0 if zone1 else 2)
        )
        targets.append(
            {
                "fin": name,
                "sid": sid,
                "dead": len(dead),
                "dead_ids": dead[:10],
                "rows": rows,
                "charts": charts,
                "kpis": kpis,
                "zone1": zone1,
                "score": score,
            }
        )
    targets.sort(key=lambda x: -x["score"])
    out = os.path.join(os.path.dirname(__file__), "intake-live-scan.json")
    json.dump(targets, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("n", len(targets), "dead_total", sum(t["dead"] for t in targets))
    for t in targets[:18]:
        print(
            f"{t['score']:2} {t['sid']:16} dead={t['dead']} rows={t['rows']} "
            f"charts={t['charts']} kpis={t['kpis']} {t['dead_ids'][:4]}"
        )


if __name__ == "__main__":
    main()
