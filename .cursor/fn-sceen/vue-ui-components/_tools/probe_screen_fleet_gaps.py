#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Deep gap probe: every view/*/a/index.vue vs spatial/shell migration expectations."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
VIEW = ROOT / "uk.fn" / "fn.web" / "nts.uk.fn.web" / "src" / "main" / "webapp" / "view"
ADR = "ADR-SPATIAL"

RAW_CTRL = re.compile(r"<(button|input|select|textarea)\b", re.I)
RAW_TABLE = re.compile(r"<table\b", re.I)
BADGE = re.compile(r'class="[^"]*-badge--')
TGRID = re.compile(r"<nts-t-grid\b", re.I)
FILL = re.compile(r"fillParent\s*:\s*true")
HOST = re.compile(r"uk-app-grid-host")
PAGE_FILL = re.compile(r"uk-app-page--fill")
HEX = re.compile(r"(?<!var\()#[0-9a-fA-F]{3,8}\b")
HIDDEN = re.compile(r"""type\s*=\s*['"]hidden['"]""", re.I)
PASSWORD = re.compile(r"""type\s*=\s*['"]password['"]""", re.I)
LIST_BTN = re.compile(r"app-master-detail__list-btn")


def main() -> None:
    screens = sorted(
        p
        for p in VIEW.rglob("index.vue")
        if p.parent.name == "a" and "_shared" not in p.parts
    )
    print(f"TOTAL screens: {len(screens)}")
    gap_n = 0
    for idx in screens:
        key = "/".join(idx.relative_to(VIEW).parts[:2])
        text = idx.read_text(encoding="utf-8-sig")
        lines = text.splitlines()
        vm = list(idx.parent.glob("*.vm.ts"))
        vm_test = list(idx.parent.glob("*.vm.test.ts"))
        issues: list[str] = []

        needs_fill = bool(
            re.search(r"nts-t-grid|uk-app-grid-host|app-master-detail|nts-grid-list", text, re.I)
        )
        if needs_fill and not PAGE_FILL.search(text):
            issues.append("missing uk-app-page--fill (grid/master-detail screen)")
        if TGRID.search(text):
            if not FILL.search(text):
                issues.append("TGrid without fillParent:true")
            if not HOST.search(text):
                issues.append("TGrid without uk-app-grid-host")
        for m in RAW_CTRL.finditer(text):
            line_no = text[: m.start()].count("\n") + 1
            window = "\n".join(lines[max(0, line_no - 4) : min(len(lines), line_no + 4)])
            line_txt = lines[line_no - 1]
            tag = m.group(1).lower()
            if HIDDEN.search(line_txt):
                continue
            if PASSWORD.search(window) and ADR in window:
                continue
            if tag == "button" and LIST_BTN.search(window):
                continue
            if ADR in window:
                continue
            issues.append(f"raw <{tag}> L{line_no}")
        if RAW_TABLE.search(text):
            issues.append("raw <table>")
        if BADGE.search(text):
            issues.append("local badge class")
        styles = list(idx.parent.glob("*.style.css")) + list(idx.parent.glob("*.style.scss"))
        if not styles:
            issues.append("no *.style.css/scss")
        else:
            for css in styles:
                if css.suffix == ".scss":
                    continue  # catalog SCSS audited separately + ADR taxonomy
                ct = css.read_text(encoding="utf-8-sig")
                hex_n = 0
                for line in ct.splitlines():
                    if ADR in line or line.lstrip().startswith(("/*", "*", "//")):
                        continue
                    if HEX.search(line):
                        hex_n += 1
                if hex_n:
                    issues.append(f"{css.name}: {hex_n} raw hex")
        if not vm:
            issues.append("no *.vm.ts")
        if not vm_test:
            issues.append("no *.vm.test.ts")

        if issues:
            gap_n += 1
            print(f"GAP {key}:")
            for issue in issues:
                print(f"  - {issue}")

    gap_n += audit_shared_fill_panes()

    if gap_n == 0:
        print("NO GAPS - all screens pass deep probe")
    else:
        print(f"\n{gap_n} gaps found")


SHARED_PATTERNS = (
    ROOT
    / "uk.vue" / "src" / "main" / "webapp" / "vue-ui" / "src" / "vue" / "style"
    / "app-layout-patterns.scss"
)
RULE = re.compile(r"(?P<sel>\.[\w\-.,\s]+)\{(?P<body>[^{}]*)\}")
FILL_SIGNATURE = re.compile(r"flex:\s*1 1 auto")


def audit_shared_fill_panes() -> int:
    """R-fill-03: a fill pane must own its scroll, else overflow content is clipped silently."""
    if not SHARED_PATTERNS.is_file():
        return 0
    text = SHARED_PATTERNS.read_text(encoding="utf-8")
    gaps = 0
    for match in RULE.finditer(text):
        selector = match.group("sel").strip()
        if not selector.endswith(("__body", "__document", "__pane-body", "__canvas")):
            continue
        body = match.group("body")
        if not (FILL_SIGNATURE.search(body) and "min-height: 0" in body):
            continue
        if "overflow" in body:
            continue
        gaps += 1
        print(f"GAP shared/app-layout-patterns.scss:\n  - {selector} fill pane without overflow (R-fill-03)")
    return gaps


if __name__ == "__main__":
    main()
