#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
audit_screen_shell.py — PROMPT 5 / ADR-FE-04
Scan uk.fn view/** for shell SoT P0/P1 violations (00-uks-fe-layout-interaction-contract).

Usage:
  python audit_screen_shell.py
  python audit_screen_shell.py --lot A   # home|cfo|cf|apar
  python audit_screen_shell.py --json
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict
from dataclasses import asdict, dataclass, field
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]  # financial-app/
VIEW_ROOT = ROOT / "uk.fn" / "fn.web" / "nts.uk.fn.web" / "src" / "main" / "webapp" / "view"
REPORT_MD = Path(__file__).resolve().parent / "audit-screen-shell-report.md"

# Decision-Pack after PROMPT 4 may keep app-dashboard for HOME pulse — P1 until migrate
DASHBOARD_CUTOFF_LOTS = {"A"}

# Miễn trừ có ADR: màn ghi rõ ADR-FE-06 trong file → nested dashboard là quyết định đã chốt
ADR_DASHBOARD_WAIVER = "ADR-FE-06"

LOT_A = re.compile(r"^(home|cfo|cf|apar)/")
LOT_B = re.compile(r"^(data|gov)/")
LOT_C = re.compile(r"^(sys|form|func)/")

WHITELIST_H1_H2 = {
    # path relative view/ → reason
    # HOME question hero is content narrative, not program title — still P1 after cutoff
}


@dataclass
class Finding:
    severity: str  # P0 | P1
    rule: str
    path: str
    line: int
    snippet: str
    lot: str
    score_weight: int = 3


@dataclass
class ScreenScore:
    path: str
    lot: str
    p0: int = 0
    p1: int = 0
    findings: list[Finding] = field(default_factory=list)

    @property
    def score(self) -> int:
        # (P0)×3 + user-facing P1×2  (PROMPT 5 Best-First)
        return self.p0 * 3 + self.p1 * 2


def lot_of(rel: str) -> str:
    if LOT_A.match(rel):
        return "A"
    if LOT_B.match(rel):
        return "B"
    if LOT_C.match(rel):
        return "C"
    return "?"


def rel_view(p: Path) -> str:
    return p.relative_to(VIEW_ROOT).as_posix()


def screen_key(rel: str) -> str:
    # cfo/001/a/index.vue → cfo/001/a
    parts = rel.split("/")
    if parts[-1] == "index.vue":
        return "/".join(parts[:-1])
    return rel


RULES = [
    (
        "P0",
        "AP-01-title",
        re.compile(r"<(h1|h2)\b[^>]*(class=\"[^\"]*(toolbar|title|pg-name)[^\"]*\")?", re.I),
        3,
        "Hand-written h1/h2 title (prefer screenTitle / registration)",
    ),
    (
        "P0",
        "AP-shell-css",
        re.compile(r"class=\"[^\"]*-(a-toolbar|a-header|a-banner)[^\"]*\""),
        3,
        "Self-made shell CSS class *-a-toolbar|*-a-header|*-a-banner",
    ),
    (
        "P0",
        "AP-explain-inline",
        re.compile(r"v-if=\"[^\"]*explainOpen[^\"]*\""),
        3,
        "Inline explain panel (use app-shell-dialog)",
    ),
    (
        "P0",
        "AP-raw-number",
        re.compile(r"\{\{[^}]*(?:\.toFixed\(|\.toLocaleString\(|Number\()[^}]*\}\}"),
        3,
        "Raw Number in template (use fmtNum/fmtPct/fmtMoney/fmtRatio)",
    ),
    (
        "P0",
        "AP-01-title-prop",
        re.compile(r"<app-page-layout\b[^>]*\btitle\s*=", re.I | re.S),
        3,
        "Hand-written app-page-layout title= (prefer registration / screen-layout)",
    ),
    (
        "P1",
        "AP-dashboard-decision",
        re.compile(r"<app-dashboard-layout\b"),
        2,
        "app-dashboard-layout on decision screen (post-cutoff → app-page-layout / dashboard tile OK inside)",
    ),
]


ACTIONS_BLOCK = re.compile(r"<template\s+#actions>(.*?)</template>", re.S)
# `.*?` chứ không `[^>]*?`: arrow function trong attribute có ký tự '>'
NTS_BUTTON_TAG = re.compile(r"<nts-button\b.*?/>", re.S)
# Điều hướng = handler goTo*/navigate* hoặc nhãn có mũi tên
NAV_HANDLER = re.compile(r"vm\.(?:goTo|navigateTo)\w*\(|text=\"[^\"]*[→←]")
SCREEN_CODE_IN_LABEL = re.compile(r"text=\"[^\"]*\((?:MAIN-)?[A-Z]{2,4}-?\d{2,3}[^\"]*\)")
TOGGLE_VARIANT = re.compile(r":variant=\"[^\"]*\?\s*'primary'")
# Tab SoT = nts-tab-panel; prop :tabs trên app-page-layout đã lỗi thời (R-tab-01)
SHELL_TABS_PROP = re.compile(r"<app-page-layout\b[^>]*\b:tabs\s*=", re.I | re.S)


def scan_actions_bar(rel: str, lot: str, text: str) -> list[Finding]:
    """R-area-08 / R-area-09 — trật tự & format nút trong thanh chức năng."""
    findings: list[Finding] = []
    for m in ACTIONS_BLOCK.finditer(text):
        block = m.group(1)
        line_no = text[: m.start()].count("\n") + 1
        in_dialog = "app-shell-dialog" in text[max(0, m.start() - 800) : m.start()]

        primaries = len(re.findall(r'variant="primary"', block))
        if primaries > 1:
            findings.append(
                Finding("P0", "AP-21-multi-primary", rel, line_no,
                        f"{primaries} nút variant=primary trong 1 #actions (R-area-08: tối đa 1)",
                        lot, 3))

        if not in_dialog:
            for btn in NTS_BUTTON_TAG.finditer(block):
                if not NAV_HANDLER.search(btn.group(0)):
                    continue
                findings.append(
                    Finding("P0", "AP-22-nav-as-button", rel,
                            line_no + block[: btn.start()].count("\n"),
                            "Nút điều hướng dùng nts-button — chuyển nts-link-button trong .uk-app-page-actions__nav",
                            lot, 3))

        for code in SCREEN_CODE_IN_LABEL.finditer(block):
            findings.append(
                Finding("P1", "AP-22-screen-code-label", rel,
                        line_no + block[: code.start()].count("\n"),
                        "Nhãn nút chứa mã màn (R-area-09)", lot, 2))

        for tg in TOGGLE_VARIANT.finditer(block):
            findings.append(
                Finding("P0", "AP-23-toggle-primary", rel,
                        line_no + block[: tg.start()].count("\n"),
                        "Toggle render bằng variant primary — dùng nts-checkbox vùng filter (R-area-09)",
                        lot, 3))

        if not in_dialog and re.search(r'class="[\w-]*-badge', block):
            findings.append(
                Finding("P1", "AP-24-badge-in-actions", rel, line_no,
                        "Badge trạng thái trong #actions — chuyển sang #alert (R-status-01)", lot, 2))

    if "<nts-button-link" in text:
        pos = text.index("<nts-button-link")
        findings.append(
            Finding("P0", "AP-22-button-link-misuse", rel, text[:pos].count("\n") + 1,
                    "nts-button-link (min-width 393px) dùng cho điều hướng — dùng nts-link-button",
                    lot, 3))

    return findings


TEMPLATE_BLOCK = re.compile(r"<template>(.*)</template>", re.S)
# Nút render như tab: variant phụ thuộc state đang chọn.
# `[^<]*?` (không `.*?`): attribute chứa '>' của arrow function nhưng không bao giờ chứa '<'
FAKE_TAB_BUTTON = re.compile(
    r"<nts-button\b[^<]*?:variant=\"[^\"]*(?:activeTab|selectedTab|currentTab)\b[^\"]*\?\s*'primary'[^<]*?/>",
    re.S,
)
# 50/50 tự chế trong CSS màn (R-body-11 → .uk-app-split)
SELF_MADE_SPLIT = re.compile(
    r"grid-template-columns:\s*(?:1fr\s+1fr|minmax\(0,\s*1fr\)\s+minmax\(0,\s*1fr\))\s*;"
)
RAW_TABLE = re.compile(r"<table\b(?![^>]*\bclass=\"[^\"]*ntsButtonTable)", re.I)
# R-table-06: :rows="list.length" co khung theo data
ROWS_LENGTH_ATTR = re.compile(r':rows\s*=\s*"[^"]*\.length[^"]*"', re.I)


def scan_body_layout(rel: str, lot: str, text: str) -> list[Finding]:
    """R-tab-01 / R-body-11 / R-table-06 — tab giả, bảng thô, rows=length."""
    findings: list[Finding] = []

    body = text
    m_tpl = TEMPLATE_BLOCK.search(text)
    offset = 0
    if m_tpl:
        body = m_tpl.group(1)
        offset = m_tpl.start(1)

    # Che phần #actions (giữ nguyên độ dài để số dòng không lệch) — thanh chức năng đã có detector riêng
    body = ACTIONS_BLOCK.sub(lambda m: re.sub(r"[^\n]", " ", m.group(0)), body)

    for m in FAKE_TAB_BUTTON.finditer(body):
        findings.append(
            Finding("P0", "AP-fake-tab-body", rel,
                    text[: offset + m.start()].count("\n") + 1,
                    "nts-button đóng vai tab trong thân màn — dùng :tabs/v-model:tab của app-page-layout (R-tab-01)",
                    lot, 3))

    for m in RAW_TABLE.finditer(body):
        findings.append(
            Finding("P1", "AP-raw-table", rel,
                    text[: offset + m.start()].count("\n") + 1,
                    "<table> thô — chọn nts-grid-list / nts-t-grid theo 09-component-selection-matrix.md (R-comp-01)",
                    lot, 2))

    # R-table-06 — chỉ bắt khi nằm trong khối nts-grid-list / nts-t-grid (không multiline-editor)
    in_grid = False
    for i, line in enumerate(body.splitlines(), 1):
        low = line.lstrip().lower()
        if low.startswith("<nts-grid-list") or low.startswith("<nts-t-grid"):
            in_grid = True
        if in_grid and ROWS_LENGTH_ATTR.search(line):
            findings.append(
                Finding(
                    "P1",
                    "AP-rows-from-data",
                    rel,
                    text[:offset].count("\n") + i,
                    ":rows=\"…length\" — khung co theo data; dùng fill-parent (R-table-06, min 10 / max 15)",
                    lot,
                    2,
                )
            )
        if in_grid and (line.strip().endswith("/>") or line.strip() in (">", "/>")):
            in_grid = False

    return findings


def scan_file(path: Path) -> list[Finding]:
    text = path.read_text(encoding="utf-8")
    rel = rel_view(path)
    lot = lot_of(rel)
    findings: list[Finding] = []
    lines = text.splitlines()

    style_candidates = list(path.parent.glob("*.style.css")) + list(path.parent.glob("*.css"))

    # Nested vue under screen folder (catalog panels, dialogs) — still screen surface
    nested_vues = [
        p for p in path.parent.rglob("*.vue")
        if p.resolve() != path.resolve()
    ]

    for i, line in enumerate(lines, 1):
        for sev, rule, pat, weight, _desc in RULES:
            if rule == "AP-dashboard-decision" and lot not in DASHBOARD_CUTOFF_LOTS:
                continue
            # ADR-FE-06 (scope hẹp): tile density Pulse được phép nested dashboard
            # khi màn viện dẫn ADR ngay trong file — 08 GAP map · 09 R-comp-43.
            if rule == "AP-dashboard-decision" and ADR_DASHBOARD_WAIVER in text:
                continue
            if rule == "AP-01-title-prop":
                continue  # whole-file below (multiline open tag)
            m = pat.search(line)
            if not m:
                continue
            # whitelist: section h3 ok — only h1/h2
            if rule == "AP-01-title" and not re.search(r"<(h1|h2)\b", line, re.I):
                continue
            # skip if already in #actions context heuristic for explain dialog actions
            if rule == "AP-explain-inline" and "app-shell-dialog" in text and "explainOpen" in line:
                # still count if v-if explainOpen on section not dialog
                if "app-shell-dialog" in "".join(lines[max(0, i - 3) : i + 3]):
                    continue
            findings.append(
                Finding(
                    severity=sev,
                    rule=rule,
                    path=rel,
                    line=i,
                    snippet=line.strip()[:160],
                    lot=lot,
                    score_weight=weight,
                )
            )

    # Hand title on app-page-layout (may span lines)
    m_title = re.search(r"<app-page-layout\b[^>]*\btitle\s*=", text, re.I | re.S)
    if m_title:
        line_no = text[: m_title.start()].count("\n") + 1
        findings.append(
            Finding(
                severity="P0",
                rule="AP-01-title-prop",
                path=rel,
                line=line_no,
                snippet="app-page-layout title=… (use registration)",
                lot=lot,
                score_weight=3,
            )
        )

    # FILL_WIDTH (10-fill-width-layout.md) — P1
    keep_narrow = re.search(r"^(sys/|data/103/)", rel.replace("\\", "/"))
    m_mw = re.search(r':max-width="(\d+)"', text)
    has_grid = bool(re.search(r"<nts-grid-list\b|<nts-grid\b|<nts-t-grid\b", text))
    if has_grid and m_mw and int(m_mw.group(1)) < 1800 and not keep_narrow:
        findings.append(
            Finding(
                severity="P1",
                rule="AP-fill-01",
                path=rel,
                line=text[: m_mw.start()].count("\n") + 1,
                snippet=f'max-width={m_mw.group(1)} with grid (want ≥1800 / 2400)',
                lot=lot,
                score_weight=2,
            )
        )
    for m in re.finditer(r"<nts-grid-list\b", text):
        # look ahead ~1200 chars for width=100% before next sibling tag-ish
        head = text[m.start() : m.start() + 1200]
        if not re.search(r'\bwidth\s*=\s*["\']100%["\']', head):
            findings.append(
                Finding(
                    severity="P1",
                    rule="AP-fill-02",
                    path=rel,
                    line=text[: m.start()].count("\n") + 1,
                    snippet="nts-grid-list missing width=100%",
                    lot=lot,
                    score_weight=2,
                )
            )

    findings.extend(scan_actions_bar(rel, lot, text))
    findings.extend(scan_body_layout(rel, lot, text))

    for nested in nested_vues:
        try:
            nested_text = nested.read_text(encoding="utf-8")
        except OSError:
            continue
        nested_rel = rel_view(nested)
        findings.extend(scan_body_layout(nested_rel, lot, nested_text))

    m_shell_tabs = SHELL_TABS_PROP.search(text)
    if m_shell_tabs:
        findings.append(
            Finding(
                severity="P0",
                rule="AP-shell-tabs",
                path=rel,
                line=text[: m_shell_tabs.start()].count("\n") + 1,
                snippet="app-page-layout :tabs= — dùng nts-tab-panel (R-tab-01)",
                lot=lot,
                score_weight=3,
            )
        )

    for css_path in style_candidates:
        try:
            css_text = css_path.read_text(encoding="utf-8")
        except OSError:
            continue
        css_rel = rel_view(css_path) if css_path.is_relative_to(VIEW_ROOT) else str(css_path)
        for i, line in enumerate(css_text.splitlines(), 1):
            if SELF_MADE_SPLIT.search(line):
                findings.append(
                    Finding(
                        severity="P1",
                        rule="AP-split-css",
                        path=css_rel if css_path.is_relative_to(VIEW_ROOT) else f"{rel}~{css_path.name}",
                        line=i,
                        snippet="50/50 tự chế — dùng .uk-app-split (R-body-11)",
                        lot=lot,
                        score_weight=2,
                    )
                )
            if re.search(r"\.(?:[\w-]+)-(?:a-toolbar|a-header|a-banner)(?:__[\w-]+)?\b", line):
                # skip if only comment
                if line.strip().startswith("/*"):
                    continue
                findings.append(
                    Finding(
                        severity="P0",
                        rule="AP-shell-css",
                        path=css_rel if css_path.is_relative_to(VIEW_ROOT) else f"{rel}~{css_path.name}",
                        line=i,
                        snippet=line.strip()[:160],
                        lot=lot,
                        score_weight=3,
                    )
                )

    # Missing #actions but has primary export / screen-level proceed in body — soft P1
    # Ignore in-panel "Lưu …" (what-if / modal detail) — only flag screen-level verbs
    if "<template #actions>" not in text and re.search(
        r"<nts-button[^>]*text=\"(Xuất Excel|実行|Đăng ký|Thêm TCTD)\"", text
    ):
        findings.append(
            Finding(
                severity="P1",
                rule="AP-actions-slot",
                path=rel,
                line=1,
                snippet="Has screen-level action button but no #actions slot",
                lot=lot,
                score_weight=2,
            )
        )

    return findings


def scan_modals(view_root: Path) -> list[Finding]:
    """Scan all .vue under view for modal SoT (not only index.vue)."""
    findings: list[Finding] = []
    for vue in sorted(view_root.rglob("*.vue")):
        rel = rel_view(vue)
        lot = lot_of(rel)
        text = vue.read_text(encoding="utf-8")
        # nts-modal without footer slot → P0
        if "<nts-modal" in text or "<NtsModal" in text:
            if "#footer" not in text and 'name="footer"' not in text and "#actions" not in text:
                findings.append(
                    Finding(
                        severity="P0",
                        rule="AP-modal-footer",
                        path=rel,
                        line=1,
                        snippet="nts-modal without #footer / actions",
                        lot=lot,
                        score_weight=3,
                    )
                )
            elif "app-shell-dialog" not in text:
                # Compliant DialogComponent map (§14) — not FRONTIER P1
                findings.append(
                    Finding(
                        severity="INFO",
                        rule="AP-modal-nts-ok",
                        path=rel,
                        line=1,
                        snippet="nts-modal has footer — SoT OK (optional app-shell-dialog)",
                        lot=lot,
                        score_weight=0,
                    )
                )
        # inline edit panel driven by modalOpen in master-detail body
        if re.search(r'v-if="[^"]*modalOpen[^"]*"', text) and "app-shell-dialog" not in text:
            findings.append(
                Finding(
                    severity="P0",
                    rule="AP-modal-inline",
                    path=rel,
                    line=1,
                    snippet="modalOpen inline panel — use app-shell-dialog",
                    lot=lot,
                    score_weight=3,
                )
            )
    return findings


SEALED_SAMPLES = {"cfo/001/a", "cf/004/a"}


def collect(lot_filter: str | None) -> dict[str, ScreenScore]:
    scores: dict[str, ScreenScore] = {}
    if not VIEW_ROOT.is_dir():
        print(f"VIEW_ROOT missing: {VIEW_ROOT}", file=sys.stderr)
        sys.exit(2)
    for vue in sorted(VIEW_ROOT.rglob("**/a/index.vue")):
        rel = rel_view(vue)
        lot = lot_of(rel)
        if lot_filter and lot != lot_filter:
            continue
        key = screen_key(rel)
        fs = scan_file(vue)
        sc = ScreenScore(path=key, lot=lot)
        for f in fs:
            sc.findings.append(f)
            if f.severity == "P0":
                sc.p0 += 1
            elif f.severity == "P1":
                sc.p1 += 1
            # INFO ignored for score
        scores[key] = sc

    # Modal scan (all vue) — attach to screen key or standalone
    for f in scan_modals(VIEW_ROOT):
        if lot_filter and f.lot != lot_filter:
            continue
        # map to nearest a/ screen
        parts = f.path.split("/")
        key = "/".join(parts[:3]) if len(parts) >= 3 else f.path
        if key not in scores:
            scores[key] = ScreenScore(path=key, lot=f.lot)
        scores[key].findings.append(f)
        if f.severity == "P0":
            scores[key].p0 += 1
        elif f.severity == "P1":
            scores[key].p1 += 1
        # INFO: attach for report only — not FRONTIER score
    return scores


def write_report(scores: dict[str, ScreenScore]) -> None:
    by_lot: dict[str, list[ScreenScore]] = defaultdict(list)
    for sc in scores.values():
        by_lot[sc.lot].append(sc)

    lines: list[str] = []
    lines.append("# Audit screen shell — PROMPT 5 (+ modal)")
    lines.append("")
    lines.append(f"VIEW_ROOT: `{VIEW_ROOT.as_posix()}`")
    lines.append("")
    lines.append("## SEALED mẫu (PROMPT 4) — skip re-migrate")
    lines.append("")
    for s in sorted(SEALED_SAMPLES):
        lines.append(f"- `{s}` — **SEALED mẫu**")
    lines.append("")
    total_p0 = sum(s.p0 for s in scores.values())
    total_p1 = sum(s.p1 for s in scores.values())
    lines.append(f"**Totals:** P0={total_p0} · P1={total_p1} · keys={len(scores)}")
    lines.append("")
    lines.append("## Best-First queue (score = P0×3 + P1×2)")
    lines.append("")
    ranked = sorted(scores.values(), key=lambda s: (-s.score, s.path))
    lines.append("| Rank | Screen | Lot | P0 | P1 | Score |")
    lines.append("|------|--------|-----|----|----|-------|")
    for i, sc in enumerate(ranked, 1):
        if sc.score == 0:
            continue
        if sc.path in SEALED_SAMPLES and sc.p0 == 0:
            continue
        lines.append(f"| {i} | `{sc.path}` | {sc.lot} | {sc.p0} | {sc.p1} | {sc.score} |")
    lines.append("")

    for lot in ("A", "B", "C", "?"):
        items = by_lot.get(lot, [])
        if not items:
            continue
        p0 = sum(s.p0 for s in items)
        p1 = sum(s.p1 for s in items)
        lines.append(f"## Lot {lot} — P0={p0} P1={p1}")
        lines.append("")
        name = {"A": "Decision-Pack (HOME/CFO/CF/APAR)", "B": "DATA/GOV", "C": "SET/SYS/FORM/FUNC"}.get(
            lot, "Other"
        )
        lines.append(f"_{name}_")
        lines.append("")
        for sc in sorted(items, key=lambda s: (-s.score, s.path)):
            if not sc.findings:
                continue
            seal = " *(SEALED mẫu)*" if sc.path in SEALED_SAMPLES else ""
            lines.append(f"### `{sc.path}`{seal} (score {sc.score})")
            lines.append("")
            for f in sc.findings:
                if f.severity == "INFO":
                    lines.append(f"- **INFO** `{f.rule}` L{f.line}: `{f.snippet}`")
                else:
                    lines.append(f"- **{f.severity}** `{f.rule}` L{f.line}: `{f.snippet}`")
            lines.append("")

    lines.append("## Suggested migrate waves")
    lines.append("")
    lines.append("1. Lot A — Decision + modal inline")
    lines.append("2. Lot B — DATA/GOV")
    lines.append("3. Lot C — SYS/FORM/FUNC (`nts-modal` footer OK = P1)")
    lines.append("4. Re-run until Lot P0=0; leftover P1 → ADR")
    lines.append("")
    lines.append("---")
    lines.append("*Generated by `audit_screen_shell.py`*")

    REPORT_MD.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Wrote {REPORT_MD}")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--lot", choices=["A", "B", "C"], default=None)
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--fail-on-p0", action="store_true", help="exit 1 if any P0")
    args = ap.parse_args()
    scores = collect(args.lot)
    write_report(scores)
    if args.json:
        payload = {
            k: {
                "lot": s.lot,
                "p0": s.p0,
                "p1": s.p1,
                "score": s.score,
                "findings": [asdict(f) for f in s.findings],
            }
            for k, s in scores.items()
        }
        print(json.dumps(payload, ensure_ascii=False, indent=2))
    total_p0 = sum(s.p0 for s in scores.values())
    print(f"P0={total_p0} screens_with_issues={sum(1 for s in scores.values() if s.score)}")
    if args.fail_on_p0 and total_p0:
        sys.exit(1)


if __name__ == "__main__":
    main()
