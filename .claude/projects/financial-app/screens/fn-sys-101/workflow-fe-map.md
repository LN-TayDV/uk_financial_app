# fn-sys-101 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/101/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/101/a/sys101.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| Form DN & BCTC | `nts-input` (Tên DN/MST/Địa chỉ/Ngành), `nts-dropdown` (Loại hình, Thông tư), `nts-number` (Tháng NT, min=1 max=12) |
| Modal cảnh báo remap | Modal dùng chung (`nts-dialog`), text tĩnh — không action navigate |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('SYS101_A')` | Khởi tạo VM |
| 2 | `sys101.a.vm.ts` | `mount()` | Nạp mock `formModel` |

### OP-02 — Đổi Thông tư / Lưu / Hủy

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@change="onChangeCheDoKeToan"` | — |
| 2 | `sys101.a.vm.ts` | `onChangeCheDoKeToan()` → `saveCompanyInfo()`/`cancelEdit()` | Form trên mock state |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A — màn không có export.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Chưa cấu hình | *"Thiết lập DN trước"* (mock message, không block thật vì DATA import chưa xây) |
| Đổi Thông tư | Modal *"Đổi thông tư sẽ cần rà soát lại ánh xạ dữ liệu — vui lòng kiểm tra Cấu hình dữ liệu sau khi lưu."* (text tĩnh) |
| Field BB trống | Validation lỗi tại form, không lưu |
