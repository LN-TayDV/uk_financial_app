---

## 7.6 ACC/002 — B: Nạp tiền (modal) ✅ HOÀN TẤT — modal đầu tiên

| Màn | Files | Test | BR |
|---|---|---|---|
| acc/002/b | `acc002.b.vm.ts` (500 dòng) + `index.vue` (230) + `acc002.b.style.css` (170) + `acc002.b.vm.test.ts` (35 test) | 35 | BR-ACC002B-001…014 |

### 7.6.1 Điều đã làm

- **SDL-G / T6 Setting Dialog** (SPEC §4.1): Z-DLG-BODY = tài khoản nhận + số tiền +
  phương thức + nội dung CK + panel thông tin ngân hàng + lưu ý; Z-DLG-CMD =
  `[Hủy] [PRI Xác nhận nạp]` (success: chỉ `[PRI Đóng]`).
- **Pattern modal đầu tiên**: `uk.vue` không có modal host dùng chung (mỗi screen là 1
  route + `index.vue`) → dialog render inline trong page, kèm **thanh trigger** để mở
  lại sau khi đóng (deep-link được, test được bằng VM). Deviation ghi ở header VM.
- **State** §9 đủ 8: `INITIAL/LOADING/LOADED/IDLE/PROCESSING/SUCCESS/ERROR/CLOSED`.
  Tách `loadAccount()` (LOADING → LOADED/ERROR) khỏi `openModal()` (mở + reset form →
  IDLE) để `LOADED` quan sát được trong test.
- **ALGO-004 hiện thực hoá** trong `validate(amount, method)`: INV-DEP-001 (`>0`),
  INV-DEP-002 (`≤ dailyLimit − todayDeposit`), INV-DEP-003 (method required).
  `errors` là computed → đổi amount/method là validate lại ngay (BR-013).
- **`paymentMethod` cho phép `null`** (khác prototype luôn có default) để INV-DEP-003
  thực sự chặn được; `pickMethod` trả `null` cho giá trị lạ.
- **Reference tất định cho test**: `randomSource`/`nowSource` injectable
  (`NAP_{YYYYMMDD}_{rand4}`); test dùng mốc `2026-09-30` + `random=0.1234` →
  `NAP_20260930_2110`.
- **i18n**: bundle viết lại **38 key** `ACC002B_1…38` (bản cũ 32 key, thiếu
  `retry`/`copied`/`fee`/`reopen`/`closed`) — vi/en + prototype đồng bộ.

### 7.6.2 Sự thật chốt được (dùng cho ACC/002c, 003a)

- **Sửa tên file VM theo đúng `{mod}{num}.{variant}.vm.ts`**: lần đầu ghi
  `acc002b.a.vm.ts` → sai, `sync-codegen` sinh screenId `ACC002B_A` và loader trỏ
  sai. Đúng: `acc/002/b/acc002.b.vm.ts` → `ACC002_B` → `getModel('ACC002_B')`.
- **`symbol-char="₫"`** của `nts-number-editor` là chỗ đặt đơn vị tiền tệ (thay suffix
  `đ` của prototype). `min`/`max` dùng để chặn nhập tay, nhưng **validate vẫn phải ở VM**
  (control có thể nhận giá trị ngoài min/max qua `modelValue`).
- **`navigator.clipboard` không tồn tại trong test** → `copy()` trả `false`; test chỉ
  assert "không throw" + `lastCopied === null`. Muốn test copy thật thì phải mock
  `globalThis.navigator` trước khi import VM.
- **FI-DEP-005**: phí nạp = 0 (`fee: 0`, `netAmount = amount`) — đừng cộng phí như rút.
- **Available sau nạp** = `account.availableBalance + amount` (không dùng
  `totalBalance`, vì SPEC §12 ghi `availableBalance + amount`).

### 7.6.3 Verify ACC/002/b

```
uk.cjs sync --force       → 30 screens (screenId ACC002_B)
run-view-vm-tests.cjs     → 30/30 file PASS, tổng 818 test (acc002b: 35)
check_vm_bindings.py      → checked=1, 0 missing
vue-tsc fn.json           → 0 error trong view/acc
audit_i18n_keys.py        → 88/88 conforming, keys_total=3636, dup=0
check_names_vs_disk.py    → window.names=3735, only-in-names=0, only-on-disk=0
fix_view_encoding.py      → total=0
check_prototype_parse     → ALL 89 FILES PARSE OK
```

### 7.6.4 Còn lại của S3 ACC (5 màn)

`acc/002/c` (modal rút tiền — cùng pattern §7.6.2, thêm phí + hạn mức rút),
`acc/003/a` (modal xuất Excel), `acc/005/a`, `acc/101/a`, `acc/102/a`.