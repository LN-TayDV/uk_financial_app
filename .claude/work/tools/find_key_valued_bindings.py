import io
import re
from pathlib import Path

ROOT = Path(r'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view')

KEY_HINT = re.compile(r"_MSG\.|_LABEL\[|'DAT\d{3}[A-Z]?_\d|'SET\d{3}[A-Z]?_\d|'SYS\d{3}[A-Z]?_\d|'TSX")

vm_members = {}
for vm_path in sorted(ROOT.rglob('*.vm.ts')):
    src = vm_path.read_text(encoding='utf-8')
    members = {}
    for m in re.finditer(r"readonly\s+(\w+)\s*=\s*computed(?:<[^>]*>)?\(\s*\(\)\s*(?::[^=]*)?=>\s*\{(.*?)\n\s*\}\)", src, re.S):
        members[m.group(1)] = m.group(2)
    for m in re.finditer(r"readonly\s+(\w+)\s*=\s*computed(?:<[^>]*>)?\(\s*\(\)\s*=>\s*([^\n;]+)", src):
        members[m.group(1)] = m.group(2)
    for m in re.finditer(r"^\s{4}(\w+)\(([^)]*)\)\s*:\s*[\w<>\[\]| ]+\s*\{(.*?)\n\s{4}\}", src, re.S | re.M):
        members[m.group(1)] = m.group(3)
    vm_members[vm_path] = members

report = []
for vue_path in sorted(ROOT.rglob('index.vue')):
    src = vue_path.read_text(encoding='utf-8')
    vm_file = vue_path.parent / (vue_path.parent.name.replace('/', '') + '.vm.ts')
    cands = [p for p in vm_members if p.parent == vue_path.parent]
    if not cands:
        continue
    members = vm_members[cands[0]]
    hits = re.findall(r"\{\{\s*vm\.([A-Za-z0-9_]+)\s*\}\}", src)
    for name in sorted(set(hits)):
        body = members.get(name)
        if body is None:
            report.append(('UNKNOWN', vue_path.parent.name, name, ''))
            continue
        if KEY_HINT.search(body):
            report.append(('KEY', vue_path.parent.name, name, body.strip().split('\n')[0][:70]))

for kind, screen, name, body in report:
    print(f'{kind:8} {screen:20} vm.{name:22} {body}')

print('total candidates', len([r for r in report if r[0] == 'KEY']))