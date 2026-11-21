import io
import re
from pathlib import Path

ROOT = Path(r'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view')
PAT = re.compile(r"\{\{\s*('[A-Z]{3}[0-9]{3}[A-Z]_[0-9]+')\s*\}\}")

total_files = 0
total_hits = 0
for path in sorted(ROOT.rglob('index.vue')):
    src = path.read_text(encoding='utf-8')
    hits = len(PAT.findall(src))
    if hits == 0:
        continue
    out = PAT.sub(lambda m: '{{ i18n(%s) }}' % m.group(1), src)
    path.write_text(out, encoding='utf-8', newline='\n')
    left = len(PAT.findall(out))
    total_files += 1
    total_hits += hits
    print(f'{hits:3d} -> {left}  {path.as_posix().split("/view/")[-1]}')

print('files', total_files, 'replacements', total_hits)

# residual check
left_total = 0
for path in sorted(ROOT.rglob('index.vue')):
    src = path.read_text(encoding='utf-8')
    n = len(PAT.findall(src))
    if n:
        left_total += n
        print('RESIDUAL', n, path)
print('residual', left_total)