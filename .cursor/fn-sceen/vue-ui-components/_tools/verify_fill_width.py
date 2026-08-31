#!/usr/bin/env python3
from pathlib import Path
import re

VIEW = Path(
    r"c:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.pr\financial-app\financial-app"
    r"\uk.fn\fn.web\nts.uk.fn.web\src\main\webapp\view"
)

missing = []
narrow = []
for p in VIEW.rglob("index.vue"):
    t = p.read_text(encoding="utf-8")
    key = "/".join(p.relative_to(VIEW).parts[:2])
    parts = re.split(r"(?=<nts-grid-list\b)", t)
    for part in parts[1:]:
        head = part[:1200]
        if not re.search(r'\bwidth\s*=\s*["\']100%["\']', head):
            missing.append(f"{key}: missing width=100%")
            break
    mm = re.search(r':max-width="(\d+)"', t)
    if mm and int(mm.group(1)) < 1800 and ("nts-grid-list" in t or "<table" in t):
        if not key.startswith("sys/") and key != "data/103":
            # form/002 has no grid - skip if no grid-list
            if "nts-grid-list" in t or key.startswith(("data/", "cf/", "cfo/", "apar/", "gov/", "home/")):
                narrow.append(f"{key}: {mm.group(1)}")

print("MISSING", len(missing))
for x in missing:
    print(" ", x)
print("NARROW", len(narrow))
for x in narrow:
    print(" ", x)
