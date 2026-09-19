# fn-form-002 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/.../view/form/002/a/index.vue` |
| ScreenModel (VM) | `uk.fn/.../view/form/002/a/form002.a.vm.ts` |
| Style | `uk.fn/.../view/form/002/a/form002.a.style.css` |
| Mock data | Hard-code trong VM (prefill demo + `KNOWN_VARIABLES` duplicate SET-FORM-01) |

## 2. Layout / component tái dùng

| Vùng UI (SPEC §4) | Component/layout dùng thật |
|-------------------|------------------------------|
| Khung màn | `app-page-layout` |
| Header field (Tên/Mã/Nhóm) | `nts-text-editor`, `nts-combo-box`, `nts-form-label` |
| Thư viện biến (chip kéo-thả giản lược) | `<button>` chip tự style — không có component "drag chip" trong catalog, dùng click-to-insert |
| Editor biểu thức | `nts-multiline-editor` |
| Mô tả | `nts-multiline-editor` |
| Actions | `nts-button` / `nts-button-link` |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn (prefill)

```mermaid
flowchart LR
  P[index.vue] --> V["form002.a.vm.ts"]
  V --> M["Prefill demo 'bản sao #30'"]
```

### OP-05 — Kiểm tra cú pháp / Lưu / Chạy thử / Hủy

| Bước | File | Method | Ghi chú |
|------|------|--------|---------|
| 1 | `index.vue` | `vm.kiemTraCuPhap()` | Bấm nút Kiểm tra cú pháp |
| 2 | `form002.a.vm.ts` | regex ngoặc + `KNOWN_VARIABLES.includes()` | Validate |
| 3 | `index.vue` | `vm.chayThu()` / `vm.huy()` | `navigateToScreenId` |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

- "Chạy thử" → `navigateToScreenId('FORM102_A')`.
- "Hủy" → `navigateToScreenId('FORM001_A')`.
- Link "Quản lý biến số" → `navigateToScreenId('FORM101_A')`.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Ngoặc không khớp | "Ngoặc không khớp trong biểu thức." |
| Biến không tồn tại | "Biến {X} không tồn tại — vào Quản lý Biến số Hệ thống để tạo." |
