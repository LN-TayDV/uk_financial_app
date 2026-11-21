---

## 8. ACC/002 — C: Rút tiền (modal) ✅ HOÀN TẤT

| Màn | Files | Test | BR |
|---|---|---|---|
| acc/002/c | `acc002.c.vm.ts` (560 dòng) + `index.vue` (270) + `acc002.c.style.css` (185) + `acc002.c.vm.test.ts` (35 test) | 35 | BR-ACC002C-001…014 |

### 8.1 Điều đã làm

- **SDL-G / T6** (SPEC §4.1): Z-DLG-BODY = tài khoản nguồn + số dư khả dụng + số tiền +
  ngân hàng nhận + STK + tên chủ TK + phí/thực nhận (tính sống) + thời gian xử lý;
  Z-DLG-CMD = `[Hủy] [PRI Xác nhận rút]`.
- Dùng lại nguyên pattern modal của `acc/002/b` (trigger + dialog inline).
- **ALGO-003 (phí)**: `calculateFee()` = `clamp(amount × 0.001, 10.000, 50.000)`,
  `amount ≤ 0 → 0/0/0`. Fee là **computed** → đổi amount là cập nhật ngay.
- **ALGO-006 (validate)**: INV-WIT-001..005. `bankCode` bắt buộc nhưng SPEC không có mã
  INV → chặn qua `canConfirm`, ghi deviation trong header VM.
- **ALGO-007 (response)**: `status: PENDING`, `availableBalance = available − amount`,
  `processingTime = '1-3 ngày làm việc'`.
- **i18n**: bundle **35 key** `ACC002C_1…36` (bỏ `_26` "rút tối thiểu" — ALGO-006 chỉ
  yêu cầu `> 0`, không có min; ghi deviation). vi/en + prototype đồng bộ.

### 8.2 Sự thật chốt được

- **Bẫy phí**: `min = 10.000` nghĩa là **mọi amount < 10.000.000 đều trả phí 10.000**
  (5.000.000 × 0,1% = 5.000 < min). Đừng nhầm "0,1% của amount" — test phải bám biên:
  100.000 → 10.000, 10.000.000 → 10.000 (biên), 20.000.000 → 20.000, 100.000.000 → 50.000.
- **`amount ≤ 0` phải trả `{0,0,0}`**, nếu không `clamp(0)` cho ra phí min 10.000 và
  `netAmount` âm (test bắt được lỗi này).
- **`maxWithdrawable = min(available, dailyLimit − todayWithdraw)`** — hai ràng buộc độc
  lập, đừng gộp thành một.
- **Log `run-view-vm-tests.cjs` ghi UTF-16LE** khi redirect bằng PowerShell `*>` →
  phải decode `utf-16` trước khi parse (script `summarise_test_log.py` + bước chuẩn hoá).

### 8.3 Verify ACC/002/c

```
uk.cjs sync --force       → 31 screens (screenId ACC002_C)
run-view-vm-tests.cjs     → 31/31 file PASS, tổng 853 test (acc002c: 35)
check_vm_bindings.py      → checked=1, 0 missing
vue-tsc fn.json           → 0 error trong view/acc
audit_i18n_keys.py        → 88/88 conforming, keys_total=3639, dup=0
check_names_vs_disk.py    → window.names=3738, only-in-names=0, only-on-disk=0
fix_view_encoding.py      → total=0
check_prototype_parse     → ALL 89 FILES PARSE OK
```

### 8.4 Còn lại của S3 ACC (4 màn)

`acc/003/a` (modal xuất Excel), `acc/005/a`, `acc/101/a`, `acc/102/a` (chi tiết giao dịch).