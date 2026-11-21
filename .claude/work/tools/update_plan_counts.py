"""Cập nhật các con số tổng quan trong PORT_PLAN.md sau khi thêm màn mới.

Usage: python update_plan_counts.py <added> <total_files> <total_tests> <done> <remaining> <acc_done>
"""
import io
import re
import sys

added, files, tests, done, remaining, acc_done = sys.argv[1:7]

PLAN = r'.claude/screens/SCREEN_MASTER/PORT_PLAN.md'
s = io.open(PLAN, encoding='utf-8').read()

pairs = [
    (r'> Trạng thái: \*\*\d+/89 màn xong\*\* \([^)]*\) — tất cả PASS\. Phase kế: \*\*S3 ACC \(còn \d+ màn\)\*\*\.',
     '> Trạng thái: **%s/89 màn xong** (SET 7, DAT 14, SYS 6, ACC %s) — tất cả PASS. Phase kế: **S3 ACC (còn %d màn)**.' % (done, acc_done, 89 - int(done))),
    (r'\| Đã port \| \*\*\d+\*\* \|', '| Đã port | **%s** |' % done),
    (r'\| Còn lại \| \*\*\d+\*\* \| 89 − \d+ \|', '| Còn lại | **%s** | 89 − %s |' % (remaining, done)),
    (r'### 0\.4 Contract FE — pattern đã chốt \(\d+ màn mẫu\)',
     '### 0.4 Contract FE — pattern đã chốt (%s màn mẫu)' % done),
    (r'\| S3 ACC \| 🔄 \d+/\d+ \| \d+ pass \| 0 lỗi \| [^|]*\|',
     '| S3 ACC | 🔄 %s/8 | %s pass | 0 lỗi | acc/001/a ✅, acc/002/a ✅, acc/002/b ✅ |' % (acc_done, tests)),
]

for pattern, repl in pairs:
    s, n = re.subn(pattern, repl, s, count=1)
    if n == 0:
        print('MISS:', pattern[:60])

io.open(PLAN, 'w', encoding='utf-8', newline='\n').write(s)
print('counts updated: done=%s acc=%s' % (done, acc_done))