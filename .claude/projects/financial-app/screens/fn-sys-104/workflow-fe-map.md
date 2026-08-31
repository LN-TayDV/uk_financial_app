# fn-sys-104 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/104/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/104/a/sys104.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|--------------------|---------------------------|
| Ma trận phân quyền | `nts-grid`/`tgrid` — cột vai trò, ô dạng radio/segmented (○/●/✗) |
| Nút hành động | `nts-button` (Lưu), `nts-link-button` (Hủy, Khôi phục mặc định) |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('SYS104_A')` | Khởi tạo VM |
| 2 | `sys104.a.vm.ts` | `mount()` | Nạp mock `matrix[]` (8 dòng × 4 cột) |

### OP-02 — Đổi ô / Lưu / Hủy / Khôi phục mặc định

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@change="updatePermission(module, role, value)"` | — |
| 2 | `sys104.a.vm.ts` | `updatePermission()` → `savePermissionMatrix()`/`restoreDefaultMatrix()`/`cancelEdit()` | CRUD trên mock ma trận |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A — màn không có export.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Thử thu hẹp quyền QTV | Chặn thay đổi + *"Không thể thu hẹp QTV"* |
| Lưu thành công | Toast xác nhận (mock) |
