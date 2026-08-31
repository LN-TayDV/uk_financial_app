# fn-cf-004 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/004/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/004/a/cf004.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| KPI strip (Exposure ròng/Hedge ratio/...) | `app-metric-strip-layout` hoặc KPI card `nts-*` |
| Banner cảnh báo TCTD chưa xác minh | Banner/alert đỏ có sẵn |
| Bảng hợp đồng phái sinh | `nts-grid`/`tgrid` với badge cột trạng thái |
| Chart exposure ròng vs đã hedge theo kỳ | Chart line 2 series |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('CF004_A')` | Khởi tạo VM |
| 2 | `cf004.a.vm.ts` | `mount()` | Nạp mock KPI + contracts, tính `trangThaiTCTD` |

### OP-02 — Xuất Excel

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="exportExcel"` | — |
| 2 | `cf004.a.vm.ts` | `exportExcel()` | Sinh file client-side từ mock hiện tại |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

| Bước | Xử lý | Ghi chú |
|------|-------|---------|
| Xuất Excel | Client-side generate | Chưa phải BE blob response |

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Chưa có hợp đồng phái sinh | Empty state theo SPEC §10 |
| TCTD chưa xác minh | Banner "{n} hợp đồng với TCTD chưa nằm trong danh sách được cấp phép — rà soát theo VB-17" |
| → SET-CF-03/fn-cf-103 | `router.push` |
| → CF-01/fn-cf-001 | `router.push` |
