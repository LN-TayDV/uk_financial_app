# fn-cf-101 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/101/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/101/a/cf101.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| Danh sách tài khoản | `nts-grid`/`tgrid` với cột action Sửa/Xóa |
| Form thêm/sửa | `nts-input`, `nts-dropdown`, `nts-password` (`MaAPI`) |
| Modal xác nhận Xóa | Modal dùng chung (`.modalMask`/`.modalBox` pattern nếu port từ SPA, hoặc `nts-dialog`) |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('CF101_A')` | Khởi tạo VM |
| 2 | `cf101.a.vm.ts` | `mount()` | Nạp mock `accounts[]` |

### OP-02 — Sửa / Lưu / Hủy

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="editAccount(row.id)"` | — |
| 2 | `cf101.a.vm.ts` | `editAccount(id)` → `saveAccount()`/`cancelEdit()` | CRUD trên mock list |

### OP-03 — Kiểm tra kết nối

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="testConnection"` | — |
| 2 | `cf101.a.vm.ts` | `testConnection()` | Mock loading state → success sau demo delay |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A — màn không có export.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Danh sách trống | *"Chưa liên kết tài khoản ngân hàng."* |
| Test kết nối lỗi (mock) | *"Kết nối thất bại: {chi tiết}"* |
| Số TK trùng | Validation lỗi tại form, không lưu |
