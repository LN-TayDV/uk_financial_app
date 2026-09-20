# -*- coding: utf-8 -*-
"""Apply design-language dictionary to spa.html + consistency scan report."""
from __future__ import annotations
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SCREENS = ROOT.parent.parent
SPA = SCREENS / "spa.html"
DICT = ROOT / "dictionary.json"
REPORT = ROOT / "CONSISTENCY-SCAN-REPORT.md"

def main() -> None:
    d = json.loads(DICT.read_text(encoding="utf-8"))
    text = SPA.read_text(encoding="utf-8")
    original = text
    applied = []

    for old, new in d.get("phraseReplacements", []):
        if old in text:
            n = text.count(old)
            text = text.replace(old, new)
            applied.append(f"phrase `{old}` → `{new}` ×{n}")

    for old, new in d.get("demoEntityReplacements", []):
        if old not in text or old == new:
            continue
        protected = text
        if old in new:
            protected = text.replace(new, "\0DEMO\0")
        if old not in protected:
            continue
        n = protected.count(old)
        protected = protected.replace(old, new)
        text = protected.replace("\0DEMO\0", new)
        applied.append(f"demo `{old}` → `{new}` ×{n}")

    if text != original:
        SPA.write_text(text, encoding="utf-8")

    # Scan remaining (user-facing heuristics: skip pure CSS comment blocks roughly)
    forbidden = d.get("forbiddenInBusinessUi", [])
    hits = []
    lines = text.splitlines()
    in_style = False
    in_script = False
    for i, line in enumerate(lines, 1):
        ls = line.strip()
        if "<style" in line:
            in_style = True
        if "</style>" in line:
            in_style = False
            continue
        if "<script" in line and "src=" not in line:
            in_script = True
        if "</script>" in line:
            in_script = False
            continue
        if in_style or in_script:
            # still flag if string looks like UI text in JS templates
            if in_style and not any(f in line for f in forbidden):
                continue
        for f in forbidden:
            if f in line:
                # allow CSS class names pulse-grid / radar-grid without the word alone as product
                if f == "Pulse" and "pulse-" in line.lower() and "Pulse" not in re.sub(r"pulse-[\w-]+", "", line):
                    continue
                hits.append((i, f, line.strip()[:120]))

    # Extra EN product words scan
    extra_pat = re.compile(
        r"\b(Pulse|Radar|Belief|FEKM|SSOT|Observatory|Hybrid|Gate)\b"
    )
    extra = []
    in_style = False
    for i, line in enumerate(lines, 1):
        if "<style" in line:
            in_style = True
        if "</style>" in line:
            in_style = False
            continue
        if in_style:
            continue
        if extra_pat.search(line) and not line.strip().startswith("<!--"):
            extra.append((i, line.strip()[:120]))

    report = []
    report.append("# Consistency Scan Report")
    report.append("")
    report.append(f"**File:** `spa.html`  ")
    report.append(f"**Dictionary:** `dictionary.json` v{d.get('version')}  ")
    report.append(f"**Applied changes:** {len(applied)}")
    report.append("")
    report.append("## Applied")
    report.append("")
    if applied:
        for a in applied:
            report.append(f"- {a}")
    else:
        report.append("- (none — already clean or no matches)")
    report.append("")
    report.append("## Forbidden term hits (post-apply)")
    report.append("")
    if hits:
        for i, f, s in hits[:80]:
            report.append(f"- L{i} `{f}`: {s}")
        if len(hits) > 80:
            report.append(f"- … +{len(hits)-80} more")
    else:
        report.append("- None in scanned lines")
    report.append("")
    report.append("## Extra EN product-word hits (excl. CSS)")
    report.append("")
    if extra:
        for i, s in extra[:60]:
            report.append(f"- L{i}: {s}")
        if len(extra) > 60:
            report.append(f"- … +{len(extra)-60} more")
    else:
        report.append("- None")
    report.append("")
    report.append("## Notes")
    report.append("")
    report.append("- CSS class `pulse-grid` / `radar-grid` **kept** (technical).")
    report.append("- Screen codes CF-01 / R1 kept as secondary nav codes.")
    report.append("- Audit mode still may show internal terms via PresentationModel.")
    report.append("")
    report.append("## Next groups (if leftovers)")
    report.append("")
    report.append("1. HOME + OBSERVE (done baseline)")
    report.append("2. CF / APAR daily")
    report.append("3. CFO radar drills")
    report.append("4. DATA / SET")
    report.append("5. FORM / SIIF / DEFER")

    REPORT.write_text("\n".join(report) + "\n", encoding="utf-8")
    print(f"applied={len(applied)} forbidden_hits={len(hits)} extra={len(extra)}")
    print(f"report={REPORT}")

if __name__ == "__main__":
    main()
