# -*- coding: utf-8 -*-
"""Re-inject only ri-ui.css block into spa.html (keep HOME HTML)."""
from pathlib import Path

SPA = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\spa.html")
RI = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\_shared\ri-ui.css")
FRAG = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\_tools\fragments\wave-a.css")

text = SPA.read_text(encoding="utf-8")
css = RI.read_text(encoding="utf-8")
FRAG.write_text(css, encoding="utf-8")

markers = [
    "/* Risk Intelligence VN — design system (mirror _shared/ri-ui.css) */",
    "/* Risk Intelligence VN — components",
    "/* Risk Intelligence VN — design system",
]
start = -1
for m in markers:
    start = text.find(m)
    if start >= 0:
        break
end = text.find(".chart-host {", start if start >= 0 else 0)
if start < 0 or end < 0:
    raise SystemExit(f"markers {start} {end}")
text = (
    text[:start]
    + "/* Risk Intelligence VN — design system (mirror _shared/ri-ui.css) */\n"
    + css
    + "\n\n"
    + text[end:]
)
SPA.write_text(text, encoding="utf-8")
print("ri-ui CSS re-injected", len(css))
