"""Chuẩn hoá lại PORT_PLAN.md sau khi file bị revert về bản cũ.

- Sửa dòng trạng thái ở header.
- Sửa bảng theo dõi tiến độ (S1/S2/S3).
- Đổi §7.6 (block ACC/002b) thành §7 + §7.1..§7.4.
- Chèn §6.5 "S3 ACC — pattern & traps" trước §7.
"""
import io

PLAN = r'.claude/screens/SCREEN_MASTER/PORT_PLAN.md'
s = io.open(PLAN, encoding='utf-8').read()

# 1) header status
old_head = '> Trạng thái: **7/89 màn xong** (`sys/101..106/a`, `dat/101/a`) — tất cả PASS.'
new_head = (
    '> Trạng thái: **30/89 màn xong** — tất cả PASS (`run-view-vm-tests.cjs`: 30/30 file, 818 test).\n'
    '> SET 7 · DAT 14 (`dat/001..007/a`, `102..104/a`, `200..202/a`, `101/a`, `103/a`) · SYS 6 · ACC 3\n'
    '> (`acc/001/a`, `acc/002/a`, `acc/002/b`). Phase hiện tại: **S3 ACC** (còn 5 màn: `002/c`, `003/a`, `005/a`, `101/a`, `102/a`).'
)
assert old_head in s
s = s.replace(old_head, new_head, 1)

# 2) phase table
pairs = [
    ('| S0 | ⬜ | — | — | B-1/B-2/B-3 |', '| S0 | ✅ | — | — | B-1/B-2/B-3 xong |'),
    ('| — | ✅ 7 màn mẫu | 7/7 PASS | 0 lỗi | sys/101..106, dat/101 |',
     '| — | ✅ 7 màn mẫu | 7/7 PASS | 0 lỗi | sys/101..106, dat/101 |'),
    ('| S1 SET | ⬜ | | | |', '| S1 SET | ✅ 7/7 | 130 pass | 0 lỗi | set/001 a-d, 002/a, 003/a, 004/a |'),
    ('| S2 DAT | ⬜ | | | |', '| S2 DAT | ✅ 14/14 | 430 pass | 0 lỗi | dat/001..007/a, 101..104/a, 200..202/a |'),
    ('| S3 ACC | ⬜ | | | |', '| S3 ACC | 🔄 3/8 | 142 pass | 0 lỗi | acc/001/a, 002/a, 002/b — còn 002/c, 003/a, 005/a, 101/a, 102/a |'),
]
for old, new in pairs:
    assert old in s, old
    s = s.replace(old, new, 1)

# 3) §7.6 -> §7 (block ACC/002b là §7 vì §7.5 đã mất khi revert)
s = s.replace('## 7.6 ACC/002 — B: Nạp tiền (modal) ✅ HOÀN TẤT — modal đầu tiên',
              '## 7. ACC/002 — B: Nạp tiền (modal) ✅ HOÀN TẤT — modal đầu tiên', 1)
for a, b in (('### 7.6.1', '### 7.1'), ('### 7.6.2', '### 7.2'),
             ('### 7.6.3', '### 7.3'), ('### 7.6.4', '### 7.4')):
    s = s.replace(a, b, 1)

# 4) §6.5 traps — chèn trước "## 7. ACC/002"
TRAPS = """### 6.5 S3 ACC — pattern & traps (đã chốt, dùng cho 002/c, 003/a, 005/a, 101/a, 102/a)

| # | Trap | Cách xử lý |
|---|---|---|
| 1 | `run-view-vm-tests.cjs` timeout **30 s/file** | mock delay ≤120 ms, `flush` 200 ms; không import thêm dependency |
| 2 | Test đọc plain field bằng `.value` | `exportResult` / `selectedTransactionId` / `lastCopied` là plain field → **không** `.value` |
| 3 | `computed` trả object trong test | phải `.value` (`vm.categoryChartOption.value.series`) |
| 4 | `cumulative`/số dư phải tính theo **thứ tự ngày**, không theo thứ tự bảng | sort riêng trước khi cộng dồn |
| 5 | Fixture thiếu số dư đầu kỳ → tổng không khớp card | thêm `OPENING_BALANCE` + test "chuỗi số dư liên tục từng dòng" |
| 6 | `nts-text-editor` **không có** `placeholder` | render hint text riêng (key i18n) |
| 7 | `nts-combo-box`: `options` là record `{text, value}`; handler nhận `string \\| number \\| boolean \\| null` | dùng `pickXxx(raw)` để ép kiểu an toàn |
| 8 | `{{ 'KEY' }}` render raw key | luôn `{{ i18n('KEY') }}`; `:message` cũng phải `i18n(...)` |
| 9 | PowerShell làm hỏng UTF-8 khi ghi JSON | dùng `io.open(..., encoding='utf-8')` / Write tool, verify bằng `fix_view_encoding.py` |
| 10 | Tên file VM sai (`acc002b.a.vm.ts`) → screenId/loader sai | luôn `{mod}{num}.{variant}.vm.ts` |
| 11 | Modal không có host dùng chung | render dialog inline + thanh trigger, test bằng VM (xem §7) |
| 12 | `navigator.clipboard` không có trong test | `copy()` trả `false`; test chỉ assert không throw |

---

"""
anchor = '## 7. ACC/002 — B: Nạp tiền'
assert anchor in s
s = s.replace(anchor, TRAPS + anchor, 1)

io.open(PLAN, 'w', encoding='utf-8', newline='\n').write(s)
print('plan normalised')