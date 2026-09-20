# -*- coding: utf-8 -*-
"""Final critique fixes: banner-before-meta order; escape bare & in h1."""
from __future__ import annotations
import re
from pathlib import Path

SPA = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\spa.html")
text = SPA.read_text(encoding="utf-8")

# Swap ri-meta immediately followed by radar-banner -> banner then meta
pattern = re.compile(
    r'(      <div class="ri-meta-row">.*?</div>\n)'
    r'(\n\s*)'
    r'(      <div class="radar-banner[^"]*">.*?</div>\n)',
    re.S,
)
text2, n = pattern.subn(r"\3\2\1", text)
print(f"swapped_meta_banner={n}")

# Escape bare & in h1 (not already &amp; &lt; etc.)
def esc_h1(m: re.Match) -> str:
    inner = m.group(1)
    # protect entities
    tmp = inner.replace("&amp;", "\0amp\0").replace("&lt;", "\0lt\0").replace("&gt;", "\0gt\0").replace("&nbsp;", "\0nbsp\0")
    tmp = tmp.replace("&", "&amp;")
    tmp = (
        tmp.replace("\0amp\0", "&amp;")
        .replace("\0lt\0", "&lt;")
        .replace("\0gt\0", "&gt;")
        .replace("\0nbsp\0", "&nbsp;")
    )
    return f"<h1>{tmp}</h1>"

text2, n2 = re.subn(r"<h1>(.*?)</h1>", esc_h1, text2, flags=re.S)
print(f"h1_esc_passes={n2}")

# Soften crumbs that still say SET-CFO-01 etc as product path
text2 = re.sub(
    r'(· Cài đặt · )SET-([A-Z]+)-(\d+)',
    r"\1Tham số",
    text2,
)

SPA.write_text(text2, encoding="utf-8")
print("done")
