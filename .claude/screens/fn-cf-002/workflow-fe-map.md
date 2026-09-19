# fn-cf-002 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/002/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/002/a/cf002.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| Toolbar Kỳ/Kịch bản/Chạy/Lưu/Khóa/Xuất | `nts-dropdown`, `nts-button` (tra catalog action bar chuẩn) |
| Banner cảnh báo ngưỡng | Banner/alert component có sẵn (đỏ/vàng) trong `vue-ui` |
| Chart closing balance + ngưỡng | Chart line component (có đường ngưỡng — kiểm tra hỗ trợ threshold line) |
| Bảng 13 tuần / Actual 12 tháng | `nts-grid`/`tgrid` |
| Panel "? Explain" | Modal/side-panel component có sẵn |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('CF002_A')` | Khởi tạo VM |
| 2 | `cf002.a.vm.ts` | `mount()` | Nạp mock kịch bản mặc định (Cơ sở), tính weeklyRows |

### OP-02 — Chạy dự báo

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="runForecast"` | — |
| 2 | `cf002.a.vm.ts` | `runForecast()` | Tính lại mock theo kịch bản chọn |

### OP-03 — Khóa phiên bản (E2, chỉ mock local)

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="lockVersion"` | — |
| 2 | `cf002.a.vm.ts` | `lockVersion()` | Set mock `lockStatus`, hiện badge "HOME: ● đang phát" **chỉ trong màn này** |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

| Bước | Xử lý | Ghi chú |
|------|-------|---------|
| Xuất báo cáo | Client-side generate từ mock hiện tại | Chưa phải PDF/Excel thật từ BE |

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Chưa có kịch bản (mock rỗng) | Empty state + link giả lập sang `fn-cf-102` (SET-CF-02) |
| Cài đặt kịch bản | `router.push` sang `fn-cf-102` |
