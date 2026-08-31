#!/usr/bin/env python3
"""R-grid-viewport fleet probe — host / fillParent / minRows / stretch:fill / banned tags."""
from __future__ import annotations

import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4] / "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view"
if not ROOT.exists():
    # financial-app/financial-app/.cursor/... → parents[3] = financial-app
    ROOT = Path(__file__).resolve().parents[3] / "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view"

CREATE = re.compile(r"createTGridOptions\s*\(\s*\{(?P<body>.*?)}\s*\)", re.S)
TABLE_CHART = "uk-app-split--table-chart"


def main() -> int:
    if not ROOT.exists():
        print(f"MISSING view root: {ROOT}", file=sys.stderr)
        return 2
    issues: list[tuple[str, str, str]] = []
    for vue in sorted(ROOT.rglob("*.vue")):
        text = vue.read_text(encoding="utf-8", errors="replace")
        rel = str(vue.relative_to(ROOT)).replace("\\", "/")
        if "nts-grid-list" in text:
            issues.append(("P0", "nts-grid-list", rel))
        if "lastSelected" in text and "getGrid" in text:
            issues.append(("P1", "watch-lastSelected-anti-pattern", rel))
        if re.search(r"<table[\s>]", text) and "ADR-TABLE" not in text and "/* ADR" not in text:
            issues.append(("P1", "raw-<table>", rel))
        if "nts-t-grid" in text and "uk-app-grid-host" not in text:
            issues.append(("P0", "missing-uk-app-grid-host", rel))
        has_chart_split = TABLE_CHART in text
        # options may live in same vue
        for m in CREATE.finditer(text):
            body = m.group("body")
            if "fillParent" not in body and "fill-parent" not in body:
                issues.append(("P0", "createTGridOptions-no-fillParent", rel))
            if "minRows" not in body and "min-rows" not in body:
                issues.append(("P1", "createTGridOptions-no-minRows", rel))
        if has_chart_split:
            # any createTGridOptions in file without stretch fill — soft: flag once
            if "stretch:" not in text or "fill" not in re.findall(r"stretch:\s*['\"](\w+)['\"]", text):
                fills = re.findall(r"stretch:\s*['\"](\w+)['\"]", text)
                if "fill" not in fills:
                    issues.append(("P0", "table-chart-missing-stretch-fill", rel))

    for vm in sorted(ROOT.rglob("*.vm.ts")):
        text = vm.read_text(encoding="utf-8", errors="replace")
        rel = str(vm.relative_to(ROOT)).replace("\\", "/")
        for m in CREATE.finditer(text):
            body = m.group("body")
            if "fillParent" not in body:
                issues.append(("P0", "vm-no-fillParent", rel))
            if "minRows" not in body:
                issues.append(("P1", "vm-no-minRows", rel))

    by = defaultdict(list)
    for sev, kind, rel in issues:
        by[(sev, kind)].append(rel)
    p0 = sum(1 for s, _, _ in issues if s == "P0")
    p1 = sum(1 for s, _, _ in issues if s == "P1")
    print(f"view_root={ROOT}")
    print(f"P0={p0} P1={p1} total={len(issues)}")
    for (sev, kind), rels in sorted(by.items()):
        print(f"\n[{sev}] {kind} ({len(rels)})")
        for r in rels[:50]:
            print(f"  {r}")
        if len(rels) > 50:
            print(f"  ... +{len(rels) - 50}")
    return 1 if p0 else 0


if __name__ == "__main__":
    raise SystemExit(main())
