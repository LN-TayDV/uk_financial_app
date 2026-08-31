#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Audit spatial/density contract for financial-app screens.

Report-only by default. Use --fail-on-p0 after migration is sealed.
Source of truth: 11-spatial-density-contract.md.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import asdict, dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
VIEW_ROOT = ROOT / "uk.fn" / "fn.web" / "nts.uk.fn.web" / "src" / "main" / "webapp" / "view"
REPORT = Path(__file__).resolve().parent / "audit-spatial-density-report.md"

RAW_HEX = re.compile(r"(?<!var\()#[0-9a-fA-F]{3,8}\b")
RAW_REM = re.compile(r"\b(?:font-size|gap|padding|margin(?:-\w+)?)\s*:\s*[^;]*\b\d+(?:\.\d+)?rem\b")
RAW_SPACING = re.compile(
    r"\b(?P<prop>gap|row-gap|column-gap|padding(?:-\w+)?|margin(?:-\w+)?|inset(?:-\w+)?)"
    r"\s*:\s*(?P<value>[^;]+);"
)
PX_VALUE = re.compile(r"(?<![-\w])(\d+(?:\.\d+)?)px\b")
ALLOWED_SPACING_PX = {0.0, 2.0, 4.0, 8.0, 12.0, 16.0, 24.0, 32.0, 40.0, 48.0, 64.0}
ADR = "ADR-SPATIAL"

RAW_CLICKABLE = re.compile(
    r"<(?:span|div)\b[^>]*(?:role=[\"']button[\"']|@click=)[^>]*>",
    re.I | re.S,
)
RAW_LINK = re.compile(r"<a\b[^>]*href=[\"']#[\"']", re.I)
# Avoid matching custom properties like --uk-app-split-min-height: 320px
FIXED_HEIGHT = re.compile(r"(?<![-\\w])height\s*:\s*(?:[3-9]\d{2}|\d{4,})px\b")
LOCAL_BREAKPOINT = re.compile(r"@media\s*\([^)]*(?:640|768|1024|1100|1200)px")
RAW_BADGE_CLASS = re.compile(r"\.[\w-]+-badge--(?:ok|warn|warning|bad|error|danger|draft)\b")

# R-body-09b — cặp nhãn ‖ control phải nằm ngang (.uk-app-field), không stack dọc trong CSS màn
FIELD_RULE = re.compile(r"(?P<sel>[^{}]*(?:field|filters__)[^{}]*)\{(?P<body>[^{}]*)\}", re.I)
COLUMN_STACK = re.compile(r"flex-direction\s*:\s*column")
# Khối bao / khối nhận diện nhiều dòng — không phải cặp nhãn ‖ control
FIELD_RULE_SKIP = re.compile(r"-(?:head|desc|hint|grid|row|list|stack|group|block)\b", re.I)

GRID_LIST_TAG = re.compile(r"<nts-grid-list\b(?P<body>.*?)(?:/>|</nts-grid-list>)", re.I | re.S)
COLUMN_DEF = re.compile(r"\bkey\s*:")
TGRID_TAG = re.compile(r"<nts-t-grid\b", re.I)

# R-compose-04 — chart contract
CHART_TAG = re.compile(r"<nts-chart\b", re.I)
CHART_HOST = re.compile(r"uk-app-chart-host")
CHART_FACTORY = re.compile(r"createChartOptions\s*\(")
CONTAIN_LABEL = re.compile(r"containLabel\s*:\s*true")


@dataclass
class Finding:
    severity: str
    rule: str
    path: str
    line: int
    message: str


def rel(path: Path) -> str:
    return path.relative_to(ROOT).as_posix()


def line_of(text: str, pos: int) -> int:
    return text[:pos].count("\n") + 1


def audit_css(path: Path) -> list[Finding]:
    text = path.read_text(encoding="utf-8-sig")
    findings: list[Finding] = []
    for no, line in enumerate(text.splitlines(), 1):
        if ADR in line or line.lstrip().startswith(("/*", "*", "//")):
            continue
        if RAW_HEX.search(line):
            findings.append(Finding("P1", "R-visual-01", rel(path), no, "Raw hex in screen CSS; use semantic token"))
        if RAW_REM.search(line):
            findings.append(Finding("P1", "R-type-01", rel(path), no, "Raw rem role; use UK typography token"))
        if RAW_BADGE_CLASS.search(line):
            findings.append(Finding("P1", "R-compose-05", rel(path), no, "Local status badge variant; use shared semantic status"))
        if LOCAL_BREAKPOINT.search(line):
            findings.append(Finding("P1", "R-responsive-01", rel(path), no, "Local breakpoint duplicates shared layout policy"))

        match = RAW_SPACING.search(line)
        if match and "var(" not in match.group("value") and "calc(" not in match.group("value"):
            raw_values = [float(value) for value in PX_VALUE.findall(match.group("value"))]
            invalid = [value for value in raw_values if value not in ALLOWED_SPACING_PX]
            if invalid:
                findings.append(
                    Finding(
                        "P1",
                        "R-space-01",
                        rel(path),
                        no,
                        f"Raw spacing {invalid}; use --uk-space-* or ADR",
                    )
                )

    for match in FIELD_RULE.finditer(text):
        selector = match.group("sel")
        if "--stack" in selector or ADR in match.group(0) or FIELD_RULE_SKIP.search(selector):
            continue
        if COLUMN_STACK.search(match.group("body")):
            findings.append(
                Finding(
                    "P1",
                    "R-body-09b",
                    rel(path),
                    line_of(text, match.start()),
                    "Nhãn xếp trên control; dùng .uk-app-field (title ‖ component nằm ngang)",
                )
            )
    return findings


def grid_list_adr_exempt(text: str, match_start: int, tag: str) -> bool:
    if ADR in tag:
        return True
    line_no = line_of(text, match_start)
    window_start = max(0, line_no - 6)
    window = "\n".join(text.splitlines()[window_start:line_no])
    return ADR in window


def audit_vue(path: Path) -> list[Finding]:
    text = path.read_text(encoding="utf-8-sig")
    findings: list[Finding] = []

    for pattern, rule, message in (
        (RAW_CLICKABLE, "R-a11y-01", "Raw clickable span/div; use semantic control"),
        (RAW_LINK, "R-a11y-01", 'href="#" navigation; use nts-link-button/router'),
    ):
        for match in pattern.finditer(text):
            findings.append(Finding("P0", rule, rel(path), line_of(text, match.start()), message))

    for css in path.parent.glob("*.style.css"):
        css_text = css.read_text(encoding="utf-8-sig")
        for match in FIXED_HEIGHT.finditer(css_text):
            line = css_text.splitlines()[line_of(css_text, match.start()) - 1]
            if ADR not in line and not line.lstrip().startswith(("/*", "*", "//")):
                findings.append(
                    Finding("P0", "R-density-02", rel(css), line_of(css_text, match.start()), "Fixed screen height >=300px")
                )

    for match in GRID_LIST_TAG.finditer(text):
        if grid_list_adr_exempt(text, match.start(), match.group(0)):
            continue
        findings.append(
            Finding(
                "P0",
                "R-density-03",
                rel(path),
                line_of(text, match.start()),
                "nts-grid-list banned — use nts-t-grid (selectionMode row + @row-click)",
            )
        )
    if TGRID_TAG.search(text) and ADR not in text:
        first = TGRID_TAG.search(text)
        has_fill = "fillParent: true" in text or (
            "createTGridOptions" in text and "fillParent: false" not in text
        )
        if not has_fill:
            findings.append(
                Finding(
                    "P0",
                    "R-grid-viewport-02",
                    rel(path),
                    line_of(text, first.start()),
                    "TGrid screen missing fillParent:true (or createTGridOptions default)",
                )
            )
        if "uk-app-grid-host" not in text:
            findings.append(
                Finding(
                    "P0",
                    "R-grid-viewport-01",
                    rel(path),
                    line_of(text, first.start()),
                    "TGrid missing finite .uk-app-grid-host parent",
                )
            )
        if "uk-app-split--table-chart" in text:
            stretches = re.findall(r"stretch:\s*['\"](\w+)['\"]", text)
            if "fill" not in stretches:
                findings.append(
                    Finding(
                        "P0",
                        "R-grid-viewport-02",
                        rel(path),
                        line_of(text, text.index("uk-app-split--table-chart")),
                        "table-chart split missing stretch:'fill' on table TGrid",
                    )
                )

    findings.extend(audit_chart(path, text))
    return findings


def audit_chart(path: Path, text: str) -> list[Finding]:
    """R-compose-04: chart must sit in a shared finite host and use the option factory.

    An ADR only waives this rule when it names R-compose-04; an unrelated ADR
    elsewhere in the screen must not silence the chart contract.
    """
    first = CHART_TAG.search(text)
    if not first or f"{ADR} R-compose-04" in text:
        return []
    line = line_of(text, first.start())
    findings: list[Finding] = []
    if not CHART_HOST.search(text):
        findings.append(
            Finding(
                "P0",
                "R-compose-04",
                rel(path),
                line,
                "Chart missing finite .uk-app-chart-host parent (labels get clipped)",
            )
        )
    vm_sources = list(path.parent.glob("*.vm.ts"))
    option_text = text + "".join(vm.read_text(encoding="utf-8-sig") for vm in vm_sources)
    if not CHART_FACTORY.search(option_text) and not CONTAIN_LABEL.search(option_text):
        findings.append(
            Finding(
                "P0",
                "R-compose-04",
                rel(path),
                line,
                "Chart option not from createChartOptions (grid.containLabel not guaranteed)",
            )
        )
    return findings


def collect() -> list[Finding]:
    findings: list[Finding] = []
    if not VIEW_ROOT.is_dir():
        raise SystemExit(f"Missing view root: {VIEW_ROOT}")
    for path in sorted(VIEW_ROOT.rglob("*")):
        if not path.is_file():
            continue
        if path.suffix == ".vue":
            findings.extend(audit_vue(path))
        elif path.name.endswith((".style.css", ".css", ".scss")):
            # Screen SCSS (e.g. func/001 finance-formulas) must follow same token rules as CSS.
            findings.extend(audit_css(path))
    return findings


def write_report(findings: list[Finding]) -> None:
    p0 = sum(item.severity == "P0" for item in findings)
    p1 = sum(item.severity == "P1" for item in findings)
    lines = [
        "# Spatial/density audit",
        "",
        f"**Totals:** P0={p0} · P1={p1}",
        "",
        "| Severity | Rule | File | Line | Finding |",
        "|---|---|---|---:|---|",
    ]
    for item in findings:
        lines.append(f"| {item.severity} | `{item.rule}` | `{item.path}` | {item.line} | {item.message} |")
    lines.extend(["", "_Generated by audit_spatial_density.py._", ""])
    REPORT.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--fail-on-p0", action="store_true")
    args = parser.parse_args()
    findings = collect()
    write_report(findings)
    p0 = sum(item.severity == "P0" for item in findings)
    p1 = sum(item.severity == "P1" for item in findings)
    print(f"Wrote {REPORT}")
    print(f"P0={p0} P1={p1}")
    if args.json:
        print(json.dumps([asdict(item) for item in findings], ensure_ascii=False, indent=2))
    if args.fail_on_p0 and p0:
        sys.exit(1)


if __name__ == "__main__":
    main()
