# -*- coding: utf-8 -*-
"""Fleet audit: missing halves + chip-like tabs."""
from pathlib import Path
import re

ROOT = Path(r"c:\Users\tay.dv_3si\Documents\Financial-app\financial-app\financial-app\uk.fn\fn.web\nts.uk.fn.web\src\main\webapp\view")
LEGACY = {"frp", "fov", "ffr", "siif", "hbm"}  # R11 — do not touch
SKIP_TOP = {"demo"} | LEGACY

CHIP_RE = re.compile(
    r"chip-tab|button-tab|tabs__btn|tab-btn|scenario-tabs|bucket-chip|view-toggle|role=[\"']tab[\"']",
    re.I,
)

def main():
    no_halves = []
    chipish = []
    for p in sorted(ROOT.rglob("index.vue")):
        rel = p.relative_to(ROOT).as_posix()
        top = rel.split("/")[0]
        if top in SKIP_TOP:
            continue
        t = p.read_text(encoding="utf-8")
        if "template #actions" in t or '<template #actions>' in t:
            if "fn-actions--halves" not in t and "fn-actions--hub" not in t:
                no_halves.append(rel)
        if CHIP_RE.search(t) and "nts-tab-panel" not in t:
            chipish.append(rel)
        elif CHIP_RE.search(t):
            # has both — nested chips?
            if "scenario-tabs" in t or "chip" in t.lower():
                chipish.append(rel + " (nested?)")
    print("=== NO_HALVES", len(no_halves))
    for r in no_halves:
        print(r)
    print("=== CHIPISH", len(chipish))
    for r in chipish:
        print(r)

if __name__ == "__main__":
    main()
