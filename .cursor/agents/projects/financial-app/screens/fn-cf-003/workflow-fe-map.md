# fn-cf-003 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/003/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/003/a/cf003.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code 5 năm trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| UI-PERIOD-BAR (grain Y) | Component period bar dùng chung — tra [`UI-PERIOD-BAR/SPEC.md`](../../../../../skills/fn-screen/spa/UI-PERIOD-BAR/SPEC.md) trước khi tự dựng |
| Radio Phương pháp TT/GT | `nts-radio` |
| Toggle ViewMode RANGE_5Y / 2 cột | `nts-tabs` hoặc `nts-toggle` |
| Bảng dòng B03 × năm | `nts-grid`/`tgrid` |
| Line tiền cuối kỳ 5Y + waterfall | Chart component (line + waterfall — kiểm tra hỗ trợ waterfall trong catalog) |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn (mặc định RANGE_5Y)

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('CF003_A')` | Khởi tạo VM |
| 2 | `cf003.a.vm.ts` | `mount()` | Nạp mock 5 năm, `viewMode='RANGE_5Y'` mặc định |

### OP-02 — Đổi ViewMode

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click` toggle | — |
| 2 | `cf003.a.vm.ts` | `setViewMode(mode)` | Đổi hiển thị, **giữ nguyên `kyBaoCao`** |

### OP-03 — Xuất PDF

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="exportPdf"` | — |
| 2 | `cf003.a.vm.ts` | `exportPdf()` | Luôn build FILING_2COL cho `kyBaoCao`, kể cả UI đang RANGE_5Y |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

| Bước | Xử lý | Ghi chú |
|------|-------|---------|
| Xuất PDF | Client-side mock generate | Chưa phải PDF thật từ BE theo mẫu B03 chuẩn |

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Thiếu năm trong dải 5Y | Cột trống + badge "Thiếu" + deep-link giả lập sang DATA-02/06 (ngoài phạm vi CF, chỉ ghi chú) |
| Lệch CF-01 | Cảnh báo đỏ (mock so sánh 2 mock độc lập — không phải đối chiếu thật) |
| Đối chiếu CF-01 | `router.push` sang `fn-cf-001` |
