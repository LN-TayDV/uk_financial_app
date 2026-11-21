import io

p = '.claude/screens/SCREEN_MASTER/PORT_PLAN.md'
s = io.open(p, encoding='utf-8').read()

reps = [
    (
        '> Trạng thái: **7/89 màn xong** (`sys/101..106/a`, `dat/101/a`) — tất cả PASS.',
        '> Trạng thái: **27/89 màn xong** (SET 7, DAT 14, SYS 6) — tất cả PASS. Phase kế: **S3 ACC (8 màn)**.',
    ),
    (
        '| Đã port | **7** | có `index.vue` trong `uk.fn/.../view/{mod}/{num}/{var}/` |',
        '| Đã port | **27** | có `index.vue` trong `uk.fn/.../view/{mod}/{num}/{var}/` |',
    ),
    (
        '| Còn lại | **82** | 89 − 7 |',
        '| Còn lại | **62** | 89 − 27 |',
    ),
    (
        '### 0.4 Contract FE — pattern đã chốt (7 màn mẫu)',
        '### 0.4 Contract FE — pattern đã chốt (27 màn mẫu)',
    ),
]

for old, new in reps:
    if old not in s:
        print('MISS:', old[:60])
        continue
    s = s.replace(old, new)

io.open(p, 'w', encoding='utf-8', newline='\n').write(s)
print('done')