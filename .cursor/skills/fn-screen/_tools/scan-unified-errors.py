# -*- coding: utf-8 -*-
"""Unified error-code scanner for FIN* screen packs."""
from __future__ import annotations

import json
import os
import re
import sys
from collections import Counter, defaultdict

TOOLS = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(TOOLS, "..", "src")
OUT = os.path.join(TOOLS, "unified-errors.json")

PACK_RE = re.compile(r"^FIN(\d+)([A-D])?$", re.I)
HEX_STYLE = re.compile(
    r'style\s*=\s*["\'][^"\']*#[0-9a-fA-F]{3,8}\b|background\s*:\s*#[0-9a-fA-F]{3,8}\b',
    re.I,
)
HEX_CSS = re.compile(r"#[0-9a-fA-F]{3,8}\b")
E16_RE = re.compile(r"<p[^>]*>[^<]*Đơn vị\s*:", re.I)
E14_CRUD = re.compile(
    r"Thêm|Sửa|FdCrud|data-fd-crud|btn[^\"']*[Ss]ửa",
    re.I,
)


def read(path: str) -> str:
    if not os.path.isfile(path):
        return ""
    with open(path, encoding="utf-8") as f:
        return f.read()


def fin_num(name: str) -> int | None:
    m = PACK_RE.match(name)
    return int(m.group(1)) if m else None


def is_modal(name: str) -> bool:
    m = PACK_RE.match(name)
    return bool(m and m.group(2))


def is_l1(name: str) -> bool:
    m = PACK_RE.match(name)
    return bool(m and not m.group(2))


def is_set_range(name: str) -> bool:
    n = fin_num(name)
    return n is not None and 27 <= n <= 45 and is_l1(name)


def check_e08(html: str) -> list[str]:
    terms = []
    for pat in (
        r"\bNPV\b",
        r"\bWACC\b",
        r"\bROE\b",
        r"\bDSO\b",
        r"\bDPO\b",
        r"\bIRR\b",
        r"\bDSCR\b",
        r"\bFCFE\b",
        r"\bEBITDA\b",
        r"\basOf\b",
    ):
        for m in re.finditer(pat, html, re.I):
            start = m.start()
            before = html[:start]
            opens = before.count("(") - before.count(")")
            if opens <= 0:
                terms.append(m.group(0))
    return sorted(set(terms))


def check_e02(html: str) -> str | None:
    has_table = "<table" in html.lower()
    has_chart_host = "chart-host" in html.lower()
    has_pair = "fd-viz-pair" in html

    if has_table and has_chart_host and not has_pair:
        return "table+chart-host without fd-viz-pair"

    if has_pair:
        if "fd-viz-pair__table" not in html:
            return "fd-viz-pair missing __table"
        if "fd-viz-pair__chart" not in html:
            return "fd-viz-pair missing __chart"

    if has_table and has_chart_host:
        lower = html.lower()
        t_idx = lower.find("<table")
        c_idx = lower.find("chart-host")
        if t_idx >= 0 and c_idx >= 0 and abs(t_idx - c_idx) < 2000:
            if not has_pair:
                return "table near chart-host without fd-viz-pair"
            window = html[min(t_idx, c_idx) : max(t_idx, c_idx) + 2000]
            if "fd-viz-pair__table" not in window or "fd-viz-pair__chart" not in window:
                return "pair sub-elements not within ~2k of table/chart-host"

    return None


def check_e03(html: str) -> str | None:
    n_tables = len(re.findall(r"<table\b", html, re.I))
    n_charts = len(re.findall(r"chart-host", html, re.I))
    n_sections = len(re.findall(r'class\s*=\s*["\'][^"\']*dd-section', html, re.I))
    regions = n_tables + n_charts + n_sections
    has_board = "fd-l1-board" in html

    multi_table = n_tables >= 2
    table_plus_chart = n_tables >= 1 and n_charts >= 1

    if (multi_table or table_plus_chart) and not has_board:
        return (
            f"regions={regions} tables={n_tables} charts={n_charts} "
            f"sections={n_sections} no fd-l1-board"
        )
    return None


def check_e09(html: str) -> str | None:
    has_focus = "fd-primary-focus" in html or "Việc cần làm" in html
    if not has_focus:
        return None
    if "fd-focus-list" in html:
        return None
    focus_block = ""
    m = re.search(
        r'class\s*=\s*["\'][^"\']*fd-primary-focus[^"\']*["\'][^>]*>(.*?)</aside>',
        html,
        re.I | re.S,
    )
    if m:
        focus_block = m.group(1)
    elif "Việc cần làm" in html:
        idx = html.find("Việc cần làm")
        focus_block = html[idx : idx + 1500]
    if re.search(r"<ol\b", focus_block, re.I):
        return None
    return "focus block without fd-focus-list or <ol"


def check_e10(html: str, css: str) -> list[str]:
    hits = []
    for i, line in enumerate(html.splitlines(), 1):
        if HEX_STYLE.search(line):
            hits.append(f"section.html:{i}")
    for i, line in enumerate(css.splitlines(), 1):
        if "var(" in line or "--" in line:
            continue
        if HEX_CSS.search(line) and re.search(
            r"style\s*=|background\s*:|color\s*:|border\s*:|fill\s*:|stroke\s*:",
            line,
            re.I,
        ):
            hits.append(f"screen.css:{i}")
        elif re.search(r"background\s*:\s*#", line, re.I):
            hits.append(f"screen.css:{i}")
    return hits


def scan_pack(name: str) -> list[dict]:
    d = os.path.join(ROOT, name)
    html_p = os.path.join(d, "section.html")
    js_p = os.path.join(d, "screen.js")
    css_p = os.path.join(d, "screen.css")

    html = read(html_p)
    js = read(js_p)
    css = read(css_p)
    js_size = len(js.encode("utf-8")) if js else 0
    html_size = len(html.encode("utf-8")) if html else 0

    errors: list[dict] = []

    def add(code: str, detail: str = "") -> None:
        errors.append({"code": code, "fin": name, "detail": detail})

    if html:
        if "<table" in html.lower() and "fd-ig-grid" not in html:
            add("E01", "table without fd-ig-grid")

        e02 = check_e02(html)
        if e02:
            add("E02", e02)

        if is_l1(name):
            e03 = check_e03(html)
            if e03:
                add("E03", e03)

        if "chart-host" in html.lower() and "setOption" not in js:
            add("E07")

        terms = check_e08(html)
        if terms:
            add("E08", ", ".join(terms))

        e09 = check_e09(html)
        if e09:
            add("E09", e09)

        hex_hits = check_e10(html, css)
        if hex_hits:
            add("E10", "; ".join(hex_hits[:5]))

        if E16_RE.search(html):
            add("E16", "<p>Đơn vị:")

        if is_set_range(name) and "<table" in html.lower():
            combined = html + js
            if not E14_CRUD.search(combined):
                add("E14", "SET table without CRUD markers")

    if not os.path.isfile(js_p) or js_size < 800:
        add("E04", f"js missing or {js_size}B")
    elif (
        js_size >= 800
        and "FIXTURE" not in js
        and "__FD_PROOF" not in js
        and "setOption" not in js
    ):
        add("E06", "no FIXTURE/__FD_PROOF/setOption")

    if is_modal(name):
        if html_size < 1500:
            add("E15", f"section.html {html_size}B")
        if js_size < 800:
            add("E15", f"screen.js {js_size}B")

    return errors


def main() -> int:
    packs = sorted(
        n
        for n in os.listdir(ROOT)
        if os.path.isdir(os.path.join(ROOT, n)) and PACK_RE.match(n)
    )

    all_errors: list[dict] = []
    by_fin: dict[str, list[str]] = defaultdict(list)

    for name in packs:
        errs = scan_pack(name)
        for e in errs:
            all_errors.append(e)
            by_fin[name].append(e["code"])

    code_counts = Counter(e["code"] for e in all_errors)
    fin_counts = Counter(
        fin for fin, codes in by_fin.items() for _ in codes
    )

    report = {
        "n_packs": len(packs),
        "n_errors": len(all_errors),
        "n_packs_with_errors": len(by_fin),
        "by_code": dict(sorted(code_counts.items())),
        "by_fin": {k: sorted(v) for k, v in sorted(by_fin.items())},
        "errors": all_errors,
        "top_offenders": [
            {"fin": fin, "count": cnt, "codes": sorted(set(by_fin[fin]))}
            for fin, cnt in fin_counts.most_common(25)
        ],
    }

    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    print("=== unified-errors scan ===")
    print(f"packs scanned: {len(packs)}")
    print(f"total errors:  {len(all_errors)}")
    print(f"packs w/err:   {len(by_fin)}")
    print()
    print("counts by code:")
    for code in sorted(code_counts.keys()):
        print(f"  {code}: {code_counts[code]}")
    print()
    print("top offenders:")
    for row in report["top_offenders"][:15]:
        codes = ", ".join(row["codes"])
        print(f"  {row['fin']}: {row['count']} ({codes})")
    print()
    print(f"report -> {OUT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
