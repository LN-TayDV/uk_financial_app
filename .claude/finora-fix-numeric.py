"""
Auto-fix: add class="num" to <td> elements containing numeric content
that don't already have an alignment class. Idempotent.
Run: python .claude/finora-fix-numeric.py [file1 file2 ...]
or:  python .claude/finora-fix-numeric.py  (all)
"""
import re
import sys
from pathlib import Path

NUMERIC_PATTERN = re.compile(
    r'\{\{[^}]*(?:amount|total|price|qty|quantity|sum|balance|rate|pct|percent|value|cash|equity|cost|fee|tax|salary|revenue|profit|loss|debit|credit|vol|volume|count|dr|cr|deposit|withdraw|margin|net|gross|score|nav|cap|target|actual|budget|forecast)\b[^}]*\}\}',
    re.IGNORECASE
)
FMT_PATTERN = re.compile(r'\{\{[^}]*(?:formatNumber|formatCurrency|formatPercent|formatMoney|toLocaleString|fmtNum|numberWithCommas)[^}]*\}\}', re.IGNORECASE)
PLAIN_NUM = re.compile(r'\{\{[^}]*[\s\+\-\*/\(]?\b\d{2,}(?:[.,]\d+)?\b[^}]*\}\}')
# Catch end-of-line currency markers like " đ" or " USD"
CURRENCY_SUFFIX = re.compile(r'\{\{[^}]*\}\}\s*(?:đ|VND|USD|EUR|đồng|\$)', re.IGNORECASE)

ALIGN_CLASSES = re.compile(r'\b(?:num|text-right|num-right|number|amount|right|right-align)\b', re.IGNORECASE)

views_root = Path('.claude/screens/prototype/src/views')

def fix_file(path: Path) -> tuple[int, str]:
    content = path.read_text(encoding='utf-8', errors='ignore')
    if '<table' not in content:
        return 0, content

    new_content = content
    fixed = 0

    # Find all <td...>...</td> blocks, iterate via re.sub with a function
    td_pattern = re.compile(r'(<td)([^>]*)(>)(.*?)(</td>)', re.DOTALL)

    def replace_td(m):
        nonlocal fixed
        attrs = m.group(2)
        inner = m.group(4)
        if ALIGN_CLASSES.search(attrs):
            return m.group(0)
        if NUMERIC_PATTERN.search(inner) or FMT_PATTERN.search(inner) or PLAIN_NUM.search(inner) or CURRENCY_SUFFIX.search(m.group(0)):
            # Add class="num"
            if 'class=' in attrs:
                # Merge into existing class
                new_attrs = re.sub(r'class="([^"]*)"', lambda c: f'class="{c.group(1)} num"' if 'num' not in c.group(1).lower() else c.group(0), attrs)
            else:
                new_attrs = ' class="num"' + attrs
            fixed += 1
            return f'{m.group(1)}{new_attrs}{m.group(3)}{inner}{m.group(5)}'
        return m.group(0)

    new_content = td_pattern.sub(replace_td, content)

    if fixed > 0:
        path.write_text(new_content, encoding='utf-8')

    return fixed, new_content

if __name__ == '__main__':
    if len(sys.argv) > 1:
        files = [Path(f) for f in sys.argv[1:]]
    else:
        files = sorted(views_root.glob('*/*/*/index.vue'))

    total_fixed = 0
    for f in files:
        n, _ = fix_file(f)
        if n > 0:
            print(f"  {f}: {n} TDs")
            total_fixed += n
    print(f"\nTotal: {total_fixed} TDs fixed")
