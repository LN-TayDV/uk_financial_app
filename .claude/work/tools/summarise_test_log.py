"""Tổng hợp pass count theo phase từ log run-view-vm-tests.cjs."""
import io
import re
from collections import defaultdict

LOG = r'.claude/work/diagnostics/vmtest.txt'
s = io.open(LOG, encoding='utf-8', errors='replace').read()

blocks = re.split(r'^--- (.+?) ---$', s, flags=re.M)
# blocks: [pre, path1, body1, path2, body2, ...]
by_phase = defaultdict(lambda: [0, 0])
total_files = 0
total_pass = 0
unknown = []

for i in range(1, len(blocks) - 1, 2):
    path, body = blocks[i], blocks[i + 1]
    m = re.search(r'view[\\/]([a-z]{3})[\\/](\d{3})', path)
    if not m:
        unknown.append(path)
        continue
    phase = m.group(1).upper()
    npass = len(re.findall(r'^\s+✔', body, flags=re.M))
    nfail = len(re.findall(r'^\s+✖', body, flags=re.M))
    by_phase[phase][0] += 1
    by_phase[phase][1] += npass
    total_files += 1
    total_pass += npass
    print('%-14s pass=%-4d fail=%d' % (m.group(1) + '/' + m.group(2), npass, nfail))

print()
for phase in sorted(by_phase):
    print('%-6s files=%-3d pass=%d' % (phase, by_phase[phase][0], by_phase[phase][1]))
print('TOTAL files=%d pass=%d' % (total_files, total_pass))
if unknown:
    print('unknown:', unknown)