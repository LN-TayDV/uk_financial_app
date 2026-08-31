# -*- coding: utf-8 -*-
"""E02b — restructure broken fd-viz-pair: wrap igGrid in __table; only 2 kids."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "src"

# Pattern: pair opens then fd-ig-grid (not already inside __table)
BROKEN = re.compile(
    r'(<div[^>]*\bfd-viz-pair\b[^>]*>)\s*'
    r'(<div class="fd-ig-grid">)',
    re.I,
)


def fix_html(html: str) -> tuple[str, int]:
    n = 0

    def repl(m: re.Match) -> str:
        nonlocal n
        n += 1
        return (
            m.group(1)
            + '\n<div class="fd-viz-pair__table">\n'
            + m.group(2)
        )

    html2 = BROKEN.sub(repl, html)
    # After wrapping, need to close __table before __chart when structure is:
    # fd-ig-grid ... </div></div></div> then <div class="fd-viz-pair__chart">
    # The igGrid closes with 3 </div> (body wrap, ig-grid, ?). Look for:
    # </div></div></div>\n<div class="fd-viz-pair__chart">
    # after we inserted __table, we need one more </div> before chart.
    html3, n2 = re.subn(
        r'(</div></div></div>)\s*(<div class="fd-viz-pair__chart">)',
        r'\1\n</div>\n\2',
        html2,
    )
    # Avoid double-close if already has </div>\n</div> before chart from __table
    # Heuristic: only count new wraps that didn't already have __table as first child
    return html3, n + n2


def fix_fin015(html: str) -> str:
    # Close pair before </section> if btn-row leaked in
    html = html.replace(
        """</div>
</div>
</section>
<div class="btn-row" style="margin-top:0.85rem">
<button class="btn">Xuất Excel</button>
<button class="btn" data-fd-open-explain="" type="button">? Giải thích Tỷ suất sinh lời trên vốn chủ (ROE) dự kiến</button>
</div>
</div>
</main>""",
        """</div>
</div>
</div>
</section>
<div class="btn-row" style="margin-top:0.85rem">
<button class="btn">Xuất Excel</button>
<button class="btn" data-fd-open-explain="" type="button">? Giải thích Tỷ suất sinh lời trên vốn chủ (ROE) dự kiến</button>
</div>
</main>""",
    )
    return html


def fix_fin007(html: str) -> str:
    # Move spark card outside pair: close pair before spark, reopen not needed
    marker = '<div class="card fd-viz-spark"'
    if marker not in html:
        return html
    # Find pair that contains spark — insert </div> before spark if spark is after __chart close
    # Pattern: </div>\n<div class="card fd-viz-spark"  where we're still inside pair
    # After __chart closes we have spark then should close pair
    # Current: __chart...</div> <spark>...</spark>  — need </div> pair after spark moved out
    # Better: before spark, close pair; after spark's closing, don't need extra
    idx = html.find(marker)
    # Walk back — if previous non-ws is closing of chart, insert pair close before spark
    # and remove one trailing </div> that was closing pair after spark
    before = html[:idx]
    after = html[idx:]
    # Ensure pair closed before spark
    if not before.rstrip().endswith("</div>"):
        return html
    # Insert pair-close only if spark currently counted as pair child:
    # Put </div><!--e02b-pair-end--> before spark, then after spark card block remove one </div>
    html = before + "</div><!--e02b-pair-end-->\n" + after
    # Remove duplicate pair-end if we now have an extra close at end of section — 
    # find spark card end and if next is </div> that was pair close, keep it as section filler
    # Actually we added an extra </div>, so remove one </div> after spark card closes.
    # Spark card structure: <div class="card fd-viz-spark">...</div>
    m = re.search(
        r'(<div class="card fd-viz-spark".*?</div>)\s*</div>',
        html,
        re.S,
    )
    if m:
        html = html[: m.start()] + m.group(1) + "\n" + html[m.end() :]
    return html


def main() -> None:
    changed = []
    for p in sorted(ROOT.glob("FIN*/section.html")):
        raw = p.read_text(encoding="utf-8")
        html = raw
        if p.parent.name == "FIN015":
            html = fix_fin015(html)
        if p.parent.name == "FIN007":
            html = fix_fin007(html)
        # Only apply BROKEN wrap if pair's first child is fd-ig-grid
        if re.search(r'fd-viz-pair\b[^>]*>\s*<div class="fd-ig-grid">', html):
            html2, n = fix_html(html)
            if n:
                html = html2
                changed.append((p.parent.name, f"wrap={n}"))
        # Strip erroneous class on table
        html2 = html.replace('class="data fd-viz-pair__table"', 'class="data"')
        html2 = html2.replace('class="fd-viz-pair__table table-wrap"', 'class="table-wrap"')
        if html2 != raw:
            p.write_text(html2, encoding="utf-8")
            if not any(c[0] == p.parent.name for c in changed):
                changed.append((p.parent.name, "edited"))
            print("fixed", p.parent.name)
    print("n_changed", len(changed))


if __name__ == "__main__":
    main()
