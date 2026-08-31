# -*- coding: utf-8 -*-
"""Strict UI-diff / live / SOURCE↔UI probe for RECURSIVE×10."""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")

PRIORITY_MAIN = {
    "HOME-00": "FIN001",
    "MAIN-CF-01": "FIN002",
    "MAIN-CF-02": "FIN003",
    "MAIN-CF-03": "FIN004",
    "MAIN-CF-04": "FIN005",
    "MAIN-APAR-01": "FIN006",
    "MAIN-APAR-02": "FIN007",
    "MAIN-CFO-02": "FIN009",
    "MAIN-DATA-03": "FIN019",
}

PRIORITY_SET = {
    "SET-DATA-03": "FIN037",
    "SET-APAR-01": "FIN034",
    "SET-CF-02": "FIN028",
    "SET-CF-01": "FIN027",
    "SET-CF-03": "FIN029",
    "SET-CFO-02": "FIN031",
    "SET-CFO-01": "FIN030",
    "SET-SYS-01": "FIN038",
    "SET-FORM-01": "FIN044",
}

FEEDS = [
    ("mat2", "FIN037", "FIN019", "FIN019C", ["2%", "2,4%"]),
    ("apar80", "FIN034", "FIN006", "FIN006C", ["80%"]),
    ("miller", "FIN028", "FIN003", "FIN003C", ["2,31"]),
    ("watch15", "FIN031", "FIN009", "FIN009C", ["15%"]),
]


def read(fin: str, name: str) -> str:
    p = os.path.join(ROOT, fin, name)
    return open(p, encoding="utf-8").read() if os.path.exists(p) else ""


def score_modal(fin: str) -> dict:
    s, j, doc = read(fin, "section.html"), read(fin, "screen.js"), read(fin, fin + "-doc.md")
    listeners = len(re.findall(r"addEventListener", j))
    live2 = listeners >= 2 or (
        listeners >= 1
        and (
            "querySelectorAll" in j
            or "forEach" in j
            or "innerHTML" in j
            or "textContent" in j
            or "classList" in j
        )
    )
    reasons = []
    if len(s) < 400:
        reasons.append("thin_html")
    if "xem content.md" in s:
        reasons.append("stub")
    if "FEATURE_DETAIL" not in doc:
        reasons.append("no_FD")
    if "DATA_FLOW" not in doc:
        reasons.append("no_DF")
    if listeners == 0 and not fin.endswith("D"):
        reasons.append("no_listener")
    if not live2 and not fin.endswith("D"):
        reasons.append("live_lt2_signal")
    # chart dead
    has_chart_dom = bool(re.search(r"chart|echarts", s, re.I))
    has_chart_js = "setOption" in j or "echarts" in j.lower()
    if has_chart_dom and not has_chart_js:
        reasons.append("dead_chart")
    return {
        "fin": fin,
        "listeners": listeners,
        "len": len(s),
        "ok": len(reasons) == 0,
        "reasons": reasons or ["ok"],
    }


def score_main(fin: str) -> dict:
    s, j = read(fin, "section.html"), read(fin, "screen.js")
    reasons = []
    bones = {
        "position": (
            "fd-primary-position" in s
            or "data-fd-position" in s
            or "fd-sec-metrics" in s
            or "dd-position" in s
        ),
        "focus": "fd-primary-focus" in s or "data-fd-focus" in s,
        "timebar": "period" in s.lower() or "timebar" in s.lower() or "asOf" in s or "data-fd-asof" in s,
    }
    if not bones["position"]:
        reasons.append("weak_position")
    if not bones["focus"]:
        reasons.append("weak_focus")
    listeners = len(re.findall(r"addEventListener", j))
    if listeners < 2:
        reasons.append("live_lt2")
    has_chart_dom = bool(re.search(r'id="[^"]*chart|class="[^"]*chart|data-fd-chart', s, re.I))
    has_chart_js = "setOption" in j or "echarts.init" in j
    # Shared inline.js may paint ech-chart-N; only flag when local screen is stub (no listeners)
    if has_chart_dom and not has_chart_js and listeners == 0:
        reasons.append("dead_chart")
    return {"fin": fin, "listeners": listeners, "bones": bones, "ok": len(reasons) == 0, "reasons": reasons or ["ok"]}


def main() -> None:
    rows = {"modals": [], "mains": [], "feeds": [], "sets": []}
    for spa, fin in PRIORITY_MAIN.items():
        rows["mains"].append({"spa": spa, **score_main(fin)})
        for suf in "ABCD":
            rows["modals"].append({"spa": spa + "::" + suf, **score_modal(fin + suf)})
    for spa, fin in PRIORITY_SET.items():
        s, j = read(fin, "section.html"), read(fin, "screen.js")
        listeners = len(re.findall(r"addEventListener", j))
        reasons = []
        if listeners < 2:
            reasons.append("live_lt2")
        has_chart_dom = bool(re.search(r"chart", s, re.I))
        has_chart_js = "setOption" in j or "echarts" in j.lower()
        if has_chart_dom and not has_chart_js:
            reasons.append("dead_chart_signal")
        rows["sets"].append(
            {
                "spa": spa,
                "fin": fin,
                "listeners": listeners,
                "ok": len(reasons) == 0,
                "reasons": reasons or ["ok"],
            }
        )
    for name, setf, mainf, modf, toks in FEEDS:
        set_h = read(setf, "section.html")
        main_h = read(mainf, "section.html")
        mod_h = read(modf, "section.html")
        miss = []
        for t in toks:
            if t not in set_h:
                miss.append("SET:" + t)
            if t not in main_h:
                miss.append("MAIN:" + t)
            if t not in mod_h:
                miss.append("MODAL:" + t)
        rows["feeds"].append({"name": name, "ok": not miss, "miss": miss})

    out = os.path.join(os.path.dirname(__file__), "probe-ui-strict.json")
    json.dump(rows, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    m_bad = [r for r in rows["mains"] if not r["ok"]]
    mo_bad = [r for r in rows["modals"] if not r["ok"]]
    s_bad = [r for r in rows["sets"] if not r["ok"]]
    f_bad = [r for r in rows["feeds"] if not r["ok"]]
    print("MAIN_WEAK", len(m_bad))
    for r in m_bad:
        print(" ", r["spa"], r["reasons"], "listeners", r["listeners"])
    print("MODAL_WEAK", len(mo_bad))
    for r in mo_bad[:25]:
        print(" ", r["spa"], r["fin"], r["reasons"], "L", r["listeners"])
    print("SET_WEAK", len(s_bad))
    for r in s_bad:
        print(" ", r["spa"], r["reasons"])
    print("FEED_WEAK", len(f_bad))
    for r in f_bad:
        print(" ", r["name"], r["miss"])
    print("wrote", out)


if __name__ == "__main__":
    main()
