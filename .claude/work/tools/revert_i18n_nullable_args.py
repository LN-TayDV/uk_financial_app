"""Revert `i18n(<expr> ?? '')` → `i18n(<expr>)` (chỉ hoàn tác, không đụng expr khác)."""
import re
from pathlib import Path

ROOT = Path(r'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view')
PAT = re.compile(r"i18n\(([^()]*(?:\([^()]*\))?[^()]*) \?\? ''\)")

count = 0
for vue in sorted(ROOT.rglob('index.vue')):
    src = vue.read_text(encoding='utf-8')
    out, n = PAT.subn(lambda m: 'i18n(%s)' % m.group(1), src)
    if n:
        vue.write_text(out, encoding='utf-8', newline='\n')
        count += n
print('reverted', count)

left = 0
for vue in sorted(ROOT.rglob('index.vue')):
    src = vue.read_text(encoding='utf-8')
    left += src.count(" ?? '')")
print('residual ?? fallback', left)