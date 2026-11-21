"""Sửa `i18n(<expr>)` khi <expr> có type `string | undefined` → thêm `?? ''`."""
import re
from pathlib import Path

ROOT = Path(r'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view')
PAT = re.compile(r"i18n\((vm\.[A-Za-z0-9_]+\([^()]*\)|vm\.[A-Za-z0-9_]+)\)")

count = 0
for vue in sorted(ROOT.rglob('index.vue')):
    src = vue.read_text(encoding='utf-8')
    out, n = PAT.subn(lambda m: "i18n(%s ?? '')" % m.group(1), src)
    if n:
        vue.write_text(out, encoding='utf-8', newline='\n')
        count += n
        print(f'{vue.as_posix().split("/view/")[-1]:26} {n}')
print('total', count)