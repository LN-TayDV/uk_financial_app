# fn-sys-102 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/102/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/102/a/sys102.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4, §6) | Component/layout dự kiến |
|-------------------------|---------------------------|
| Bảng thuế TNDN theo năm | `nts-grid`/`tgrid` — cột năm, ô % editable/readonly theo cờ |
| Meta VAT | `nts-dropdown` (`PhuongPhapVAT`, `KyKeKhaiVAT`) |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('SYS102_A')` | Khởi tạo VM |
| 2 | `sys102.a.vm.ts` | `mount()` | Nạp mock `taxTable[]` (5 năm, mặc định 20%) |

### OP-02 — Sửa % / Lưu / Hủy

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@change="updateTaxRate(year, val)"` (chỉ cột không-readonly) | — |
| 2 | `sys102.a.vm.ts` | `updateTaxRate()` → `saveTaxModel()`/`cancelEdit()` | CRUD trên mock bảng |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A — màn không có export.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Chưa lưu | Mặc định 20% mọi năm (SPEC §10) |
| % ngoài 0–50 | Validation lỗi tại ô nhập, không lưu |
| Sửa năm quá khứ (readonly) | Input disabled, không cho sửa |
