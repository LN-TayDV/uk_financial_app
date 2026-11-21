---

## 7. ACC/001 — ✅ HOÀN TẤT (màn FB-07 đầu tiên)

| Màn | Files | Test | BR |
|---|---|---|---|
| acc/001/a | `acc001.a.vm.ts` (720 dòng) + `index.vue` (400) + `acc001.a.style.css` (250) + `acc001.a.vm.test.ts` (54 test) | 54 | BR-ACC001-001…013 |

### 7.1 Điều đã làm

- **Domain port gần như 1:1 từ prototype** (`acc/001/a/acc001.vm.ts`, 763 dòng):
  `LOCKED_V2` (9 dòng Q3-2026), `getCashFlowMovements`, `getCategoryBreakdown`,
  `getTrendAnalysis` → chuyển thành hàm thuần trong VM (`applyFilterAndSort`,
  `computeCumulative`, `categoryItems`, `trendPoints`, `trendSummary`).
  Mô tả dòng dữ liệu thêm dấu tiếng Việt; **giá trị số giữ nguyên SoT**.
- **State machine** §9: `INITIAL/LOADING/LOADED/EMPTY/EXPORTING/ERROR`.
  `BREACH` là **cờ dẫn xuất** (`isBreach` + `breachDate`), không phải state riêng;
  bỏ `PARTIAL_LOAD` vì chỉ có 1 response (không fetch theo tab) — ghi rõ trong header VM.
- **Tab strip tự dựng** `<button role="tab" aria-selected>` (lý do ở §6.4).
- **Chart**: `nts-chart` nhận `option` ECharts do VM sinh (`categoryChartOption`,
  `trendChartOption`) → test được bằng assert trên object, không cần DOM.
  Đường ngưỡng = series `line` dashed; điểm vi phạm = series `scatter`.
- **Filter**: `nts-date-range-picker` (`@update:start` / `@update:end` → `setDateFrom/setDateTo`),
  chip chọn nhiều cho danh mục/trạng thái/loại (`toggleCategory/toggleStatus/toggleType`).
- **i18n**: bundle `ACC/001/a/i18n/{vi,en}.json` viết lại **61 key** `ACC001A_1…61`
  (bản cũ 26 key `ACC001_*` là của prototype FKB-less placeholder). Đồng bộ sang
  prototype `acc001.vm.ts` bằng `patch_proto_i18n.py`.

### 7.2 Sự thật chốt được (dùng lại cho ACC/002…)

- **`MonetaryAmount` trong template**: computed trả object thì template tự unwrap
  (dùng `vm.totalInflow`), nhưng **field `.value` bên trong vẫn phải viết**
  (`vm.netFlow.value >= 0`). Trong **test** thì phải `.value` cả computed
  (`vm.categoryChartOption.value`).
- **Breach LOCKED_V2**: dòng đầu `CF001` = +45 tỷ < ngưỡng 120 → `breachDate =
  2026-07-01`. (Trực giác "phải CF002 mới breach" là sai — số dư khởi điểm 0.)
- **`computeCumulative` phải sort theo ngày riêng**, không dùng thứ tự bảng
  (bảng sort theo `amount` khi người dùng bấm header) → test so `cumulative` theo id.
- **Kỳ báo cáo**: `buildPeriod(year, quarter)` sinh `dateFrom/dateTo` (Q4 → 31/12,
  có nhuận năm), prev/next lật năm. Kỳ khác Q3-2026 không có dữ liệu → **EMPTY**
  (đúng §8, không cần mock thêm).

### 7.3 Verify ACC/001

```
uk.cjs sync --force       → 28 screens, loader có 'acc/001/a'
run-view-vm-tests.cjs     → 28/28 file PASS, tổng 730 test (acc001: 54)
check_vm_bindings.py      → checked=1, 0 missing
vue-tsc fn.json           → 0 error trong view/acc/001
audit_i18n_keys.py        → 88/88 conforming, keys_total=3604, dup=0
check_names_vs_disk.py    → window.names=3703, only-in-names=0, only-on-disk=0
gen-i18n-bundles --dry    → 0 generated / 88 skipped
fix_view_encoding.py      → total=0
check_prototype_parse     → ALL 89 FILES PARSE OK
```

### 7.4 Còn lại của S3 ACC (7 màn)

`acc/002/a`, `002/b`, `002/c`, `003/a`, `005/a`, `101/a`, `102/a` — dùng lại
pattern §7.2. Riêng `acc/003/a` là modal export (`POST /api/cashflow/export`),
`acc/002/b` là modal chi tiết giao dịch (`GET /api/cashflow/movement/{id}`).