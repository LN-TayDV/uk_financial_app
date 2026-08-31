# fn-cf-001 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/001/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/001/a/cf001.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng (tra catalog trước khi code)

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| Khung màn + tab tài khoản | `app-dashboard-layout` hoặc `app-tab-layout` (tra catalog xác nhận tên đúng) |
| KPI tổng số dư / hệ số thanh toán nhanh | `nts-*` KPI card component (xem `07-financial-dashboard-visual-patterns.md`) |
| Donut phân bổ theo NH | Chart component trong `vue-ui` (loại donut) |
| Cột Thu/Chi theo tuần | Chart component (loại bar/column) |
| Bộ lọc (loại tiền, từ/đến ngày) | `nts-dropdown`, `nts-datepicker` |
| Bảng giao dịch 20 dòng/trang | `nts-grid`/`tgrid` với phân trang |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V[cf001.a.vm.ts]
  V --> M[Mock accounts/summary/transactions]
```

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('CF001_A')` | Khởi tạo VM |
| 2 | `cf001.a.vm.ts` | `mount()` | Set mock data, không gọi API |

### OP-02 — Đổi tab tài khoản

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click` tab | Gọi `selectAccount(id)` |
| 2 | `cf001.a.vm.ts` | `selectAccount(id)` | Filter transactions theo accountId (client-side) |

### OP-03 — Xuất Excel

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="exportExcel"` | — |
| 2 | `cf001.a.vm.ts` | `exportExcel()` | Sinh file client-side từ mock data — chưa gọi BE |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

| Bước | Xử lý | Ghi chú |
|------|-------|---------|
| Xuất Excel | Client-side generate (vd. thư viện xlsx có sẵn trong FE hub nếu có) | Không phải BE blob response — cần Coder xác nhận thư viện dùng chung đã có trong `vue-ui`/hub trước khi thêm dependency mới |

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Chưa cấu hình NH (mock rỗng) | Hiện empty state theo SPEC §10 + link giả lập sang `fn-cf-101` |
| Xem dự báo | `router.push` sang `fn-cf-002` |
