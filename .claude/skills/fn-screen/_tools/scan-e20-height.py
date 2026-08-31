# -*- coding: utf-8 -*-
"""E20: flag non-chart wrappers with inline height: (not max-height alone OK)."""
import re
import pathlib

root = pathlib.Path(__file__).resolve().parents[1] / "src"
hits = []
pat = re.compile(
    r"<(div|section)([^>]*class=\"[^\"]*(?:table-wrap|fd-ig-grid|fd-viz-pair__table|fd-l1-board)[^\"]*\"[^>]*)>",
    re.I,
)
for p in sorted(root.glob("FIN*/section.html")):
    text = p.read_text(encoding="utf-8")
    for m in pat.finditer(text):
        tag = m.group(0)
        if "chart-host" in tag or "chart-box" in tag:
            continue
        # bare height: (not max-height / min-height alone for chart hosts)
        if re.search(r'style="[^"]*(?<!max-|min-)height\s*:', tag):
            hits.append((p.parent.name, tag[:200]))

print("E20 height-on-table-wrapper hits:", len(hits))
for fin, tag in hits:
    print(f"  {fin}: {tag}")
