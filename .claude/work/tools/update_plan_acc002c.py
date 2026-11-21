"""Cập nhật số liệu PORT_PLAN.md sau khi thêm màn ACC/002/c.

Usage: python update_plan_acc002c.py
"""
import io

PLAN = r'.claude/screens/SCREEN_MASTER/PORT_PLAN.md'
s = io.open(PLAN, encoding='utf-8').read()

pairs = [
    ('> Trạng thái: **30/89 màn xong** — tất cả PASS (`run-view-vm-tests.cjs`: 30/30 file, 818 test).',
     '> Trạng thái: **31/89 màn xong** — tất cả PASS (`run-view-vm-tests.cjs`: 31/31 file, 853 test).'),
    ('> SET 7 · DAT 14 (`dat/001..007/a`, `102..104/a`, `200..202/a`, `101/a`, `103/a`) · SYS 6 · ACC 3',
     '> SET 7 · DAT 14 (`dat/001..007/a`, `102..104/a`, `200..202/a`, `101/a`, `103/a`) · SYS 6 · ACC 4'),
    ('> (`acc/001/a`, `acc/002/a`, `acc/002/b`). Phase hiện tại: **S3 ACC** (còn 5 màn: `002/c`, `003/a`, `005/a`, `101/a`, `102/a`).',
     '> (`acc/001/a`, `acc/002/a`, `acc/002/b`, `acc/002/c`). Phase hiện tại: **S3 ACC** (còn 4 màn: `003/a`, `005/a`, `101/a`, `102/a`).'),
    ('| Đã port | **30** |', '| Đã port | **31** |'),
    ('| Còn lại | **59** | 89 − 30 |', '| Còn lại | **58** | 89 − 31 |'),
    ('### 0.4 Contract FE — pattern đã chốt (30 màn mẫu)',
     '### 0.4 Contract FE — pattern đã chốt (31 màn mẫu)'),
    ('| S3 ACC | 🔄 3/8 | 142 pass | 0 lỗi | acc/001/a, 002/a, 002/b — còn 002/c, 003/a, 005/a, 101/a, 102/a |',
     '| S3 ACC | 🔄 4/8 | 177 pass | 0 lỗi | acc/001/a, 002/a, 002/b, 002/c — còn 003/a, 005/a, 101/a, 102/a |'),
]

for old, new in pairs:
    if old in s:
        s = s.replace(old, new, 1)
    else:
        print('MISS:', old[:70])

io.open(PLAN, 'w', encoding='utf-8', newline='\n').write(s)
print('plan counts updated for ACC/002/c')