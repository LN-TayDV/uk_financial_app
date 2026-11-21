"""Bọc `i18n()` quanh các binding trả về KEY i18n (label/status/error/title/key).

An toàn: `resolveI18nKey()` trả nguyên chuỗi nếu không có resource → chuỗi
thường (không phải key) không bị đổi. KHÔNG áp dụng cho giá trị số.
"""
import io
import re
from pathlib import Path

ROOT = Path(r'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view')

# 1) {{ vm.X }} — member là chuỗi nhãn
MEMBER_RE = re.compile(
    r"\{\{\s*(vm\.[A-Za-z0-9_]+)\s*\}\}",
)
MEMBER_WRAP = re.compile(r"(Label|LabelOf|LabelKey|Status|Error|Title|Key|Message|Summary)$")

# 2) {{ vm.method(...) }} — helper trả key
CALL_RE = re.compile(r"\{\{\s*(vm\.[A-Za-z0-9_]+\()([^}]*)(\))\s*\}\}")
CALL_WRAP = re.compile(r"\.(actionLabel|cellLabelKey|classificationLabelOf|errorFor|kindLabel|provenanceLabel|roleKey|rowStatusLabel|severityLabel|staleLabel|statusLabel)\($")

# 3) :message="vm.x" — component render raw text
MSG_RE = re.compile(r':message="(vm\.[A-Za-z0-9_]+)"')


def fix_member(m):
    expr = m.group(1)
    name = expr.split('.')[1]
    return '{{ i18n(%s) }}' % expr if MEMBER_WRAP.search(name) else m.group(0)


def fix_call(m):
    return '{{ i18n(%s%s%s) }}' % (m.group(1), m.group(2), m.group(3))


changed = []
for vue in sorted(ROOT.rglob('index.vue')):
    src = vue.read_text(encoding='utf-8')
    out = src
    out = CALL_RE.sub(lambda m: fix_call(m) if CALL_WRAP.search(m.group(1)) else m.group(0), out)
    out = MEMBER_RE.sub(fix_member, out)
    out = MSG_RE.sub(lambda m: ':message="i18n(%s)"' % m.group(1), out)
    if out != src:
        vue.write_text(out, encoding='utf-8', newline='\n')
        changed.append((vue.as_posix().split('/view/')[-1], src.count('\n'), out.count('\n')))

for name, a, b in changed:
    print(f'{name:26} lines {a} -> {b}')
print('files changed', len(changed))