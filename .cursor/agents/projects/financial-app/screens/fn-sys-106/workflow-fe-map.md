# fn-sys-106 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/106/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/106/a/sys106.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|--------------------|---------------------------|
| 3 label MVP-lock | `<span>`/`nts-label` readonly — **không** `nts-input` |
| Đơn vị tiền mặc định | `nts-dropdown` |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('SYS106_A')` | Khởi tạo VM |
| 2 | `sys106.a.vm.ts` | `mount()` | Nạp mock `donViTienMacDinh='VND'` |

### OP-02 — Đổi đơn vị tiền / Lưu / Hủy

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@change="selectCurrency(code)"` | — |
| 2 | `sys106.a.vm.ts` | `selectCurrency()` → `saveLocale()`/`cancelEdit()` | Trên mock state |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A — màn không có export.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Mặc định factory | VN / dd/MM/yyyy / VND |
| Thử sửa label MVP-lock | Không thể — render readonly, không có handler onChange |
