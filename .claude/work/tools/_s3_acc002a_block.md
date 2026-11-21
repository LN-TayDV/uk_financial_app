---

## 7.5 ACC/002 — A: Chi tiết tài khoản ✅ HOÀN TẤT (màn FB-02 đầu tiên)

| Màn | Files | Test | BR |
|---|---|---|---|
| acc/002/a | `acc002.a.vm.ts` (760 dòng) + `index.vue` (290) + `acc002.a.style.css` (250) + `acc002.a.vm.test.ts` (53 test) | 53 | BR-ACC002-001…015 |

### 7.5.1 Điều đã làm

- **FB-02 Master-Detail**: balance card (Z-SUB) + account info (số TK / NH / chi
  nhánh / loại / hạn mức ngày) + filter bar (Z-AUX) + 4 tab (Z-WORK) + bảng 12 cột + phân trang.
- **State** §9: `INITIAL/LOADING/LOADED/EMPTY/ERROR` (bỏ `DEPOSITING`/`WITHDRAWING`
  của prototype — thuộc modal ACC-002b/002c, VM chỉ ghi `lastModal`).
- **Fixture sửa lại cho khớp domain** (khác prototype): thêm `OPENING_BALANCE =
  133.295.000` (prototype không có số dư đầu kỳ nên `totalBalance` 200,5 tỷ không
  cộng ra được) và **13 dòng** Q3-2026 có chuỗi `balanceBefore/balanceAfter` liên
  tục, kết thúc đúng `200.000.000`. Kết quả: ALGO-001 = 200.000.000,
  ALGO-002 = 12.000.000 pending → available 188.000.000 (đúng card). Prototype
  ghi `pendingBalance = 12.000.000` trong khi giao dịch PENDING duy nhất là 10.000.000
  → đã sửa.
- **ALGO-001/002 hiện thực hoá**: `derivedBalance` computed tính lại từ giao dịch
  (không hardcode), test `BR-ACC002-002/003` so khớp với fixture card.
- **Filter** dùng `nts-combo-box` (SPEC §4.2 ghi `[▼]`) — khác ACC/001 dùng chip.
  Search khớp `reference | counterparty | description` (SPEC §4.5 ghi `reference`).
- **Số dư dự kiến**: dòng PENDING giữ số dư đã ghi sổ ở `balanceBefore`, cột
  `Số dư sau` hiển thị `balanceBefore ± netAmount` kèm nhãn "dự kiến" (BR-ACC002-010).
- **i18n**: bundle `ACC/002/a/i18n/{vi,en}.json` viết lại **70 key** `ACC002A_1…70`
  (bản cũ 44 key, có 3 key rác `numeric_prefix` / `step-3 migration` / `a` → đã bỏ).
  Đồng bộ sang prototype `acc002.vm.ts` bằng `patch_proto_i18n.py`.

### 7.5.2 Sự thật chốt được (dùng lại cho ACC/002b, 002c)

- **`netAmount = amount − fee`** (ALGO-003): fixture chỉ lưu `amount`/`fee`;
  `netAmount` dẫn xuất trong `toView`. Bẫy: prototype/SPEC §7.1 khai `netAmount`
  là field DTO, nhưng prototype không set → phải tự tính, đừng đọc `r.netAmount`.
- **ALGO-002 pending = Σ `amount`** (không phải `netAmount`) của PENDING/PROCESSING
  nhóm chi (WITHDRAW/TRADE/FEE). Nạp PENDING không trừ vào số khả dụng.
- **Chi phí ẩn của "PENDING"**: `status` enum SPEC §5.2 chỉ có 3 giá trị
  (PENDING/COMPLETED/FAILED) — ALGO-002 nhắc `PROCESSING`, đã bỏ (ghi trong VM).
- **Field `exportResult` là plain field, không phải ref** → test đọc
  `vm.exportResult` (không `.value`). Áp dụng cho `selectedTransactionId`,
  `lastModal`, `lastNavigation` của mọi VM theo pattern này.
- **Bẫy fixture**: nếu số dư đầu kỳ không khớp, test ALGO-001 sẽ fail ở dòng cuối —
  luôn để 1 test "chuỗi balanceBefore/balanceAfter liên tục" (so ค่̀ng từng dòng)
  để bắt lỗi lệch sớm thay vì so tổng cuối.

### 7.5.3 Verify ACC/002/a

```
uk.cjs sync --force       → 29 screens
run-view-vm-tests.cjs     → 29/29 file PASS, tổng 783 test (acc002: 53)
check_vm_bindings.py      → checked=1, 0 missing
vue-tsc fn.json           → 0 error trong view/acc
audit_i18n_keys.py        → 88/88 conforming, keys_total=3630, dup=0
check_names_vs_disk.py    → window.names=3729, only-in-names=0, only-on-disk=0
fix_view_encoding.py      → total=0
check_prototype_parse     → ALL 89 FILES PARSE OK
```

### 7.5.4 Còn lại của S3 ACC (6 màn)

`acc/002/b` (modal nạp tiền), `acc/002/c` (modal rút tiền), `acc/003/a` (modal xuất
Excel), `acc/005/a`, `acc/101/a`, `acc/102/a` (chi tiết giao dịch — đích của
`selectTransaction`).