"""Cập nhật PORT_PLAN.md: thêm block ACC/002/a + sửa số liệu phase S3."""
import io

PLAN = r'.claude/screens/SCREEN_MASTER/PORT_PLAN.md'
BLOCK = r'.claude/work/tools/_s3_acc002a_block.md'

s = io.open(PLAN, encoding='utf-8').read()
block = io.open(BLOCK, encoding='utf-8').read()

if '## 7.5 ACC/002' not in s:
    s = s.rstrip('\n') + '\n' + block

pairs = [
    ('> Trạng thái: **28/89 màn xong** (SET 7, DAT 14, SYS 6, ACC 1) — tất cả PASS. Phase kế: **S3 ACC (còn 7 màn)**.',
     '> Trạng thái: **29/89 màn xong** (SET 7, DAT 14, SYS 6, ACC 2) — tất cả PASS. Phase kế: **S3 ACC (còn 6 màn)**.\n>\n> Số test toàn cục: **783 test / 29 file PASS** (`run-view-vm-tests.cjs`).'),
    ('| Đã port | **28** |', '| Đã port | **29** |'),
    ('| Còn lại | **61** | 89 − 28 |', '| Còn lại | **60** | 89 − 29 |'),
    ('### 0.4 Contract FE — pattern đã chốt (28 màn mẫu)', '### 0.4 Contract FE — pattern đã chốt (29 màn mẫu)'),
    ('| S3 ACC | 🔄 1/8 | 54 pass | 0 lỗi | acc/001/a ✅ |',
     '| S3 ACC | 🔄 2/8 | 107 pass | 0 lỗi | acc/001/a ✅, acc/002/a ✅ |'),
    ('S2 DAT đã ✅ 14/14. Phase kế: **S3 ACC** (`acc/001/a`, `002/a`, `002/b`, `002/c`,\n`003/a`, `005/a`, `101/a`, `102/a` — tổng 8 màn, lớn nhất trong 17 phase).',
     'S2 DAT đã ✅ 14/14. **S3 ACC 2/8** (`acc/001/a` ✅, `acc/002/a` ✅ — §7, §7.5).\nCòn `002/b`, `002/c`, `003/a`, `005/a`, `101/a`, `102/a`.'),
]

for old, new in pairs:
    if old in s:
        s = s.replace(old, new, 1)
    else:
        print('MISS:', old[:70])

io.open(PLAN, 'w', encoding='utf-8', newline='\n').write(s)
print('plan updated')