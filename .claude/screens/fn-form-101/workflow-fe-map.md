# fn-form-101 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/.../view/form/101/a/index.vue` |
| ScreenModel (VM) | `uk.fn/.../view/form/101/a/form101.a.vm.ts` |
| Style | `uk.fn/.../view/form/101/a/form101.a.style.css` |
| Mock data | Hard-code trong VM — 14 biến chuẩn |

## 2. Layout / component tái dùng

| Vùng UI (SPEC §4) | Component/layout dùng thật |
|-------------------|------------------------------|
| Khung màn | `app-page-layout` |
| Grid biến | `nts-grid-list` (pattern `cf101.a`) |
| Form thêm/sửa | `app-form-layout` + `nts-text-editor`/`nts-combo-box`/`nts-form-label` |
| Actions | `nts-button` / `nts-button-link` |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V["form101.a.vm.ts"]
  V --> M["buildDefaultVariables() — 14 biến"]
```

### OP-05 — CRUD

| Bước | File | Method | Ghi chú |
|------|------|--------|---------|
| 1 | `index.vue` | `vm.addNew()`/`vm.editVariable(maBien)` | Mở form |
| 2 | `form101.a.vm.ts` | `saveVariable()` | Validate rule 1/2, push/update |
| 3 | `form101.a.vm.ts` | `deleteVariable(maBien)` | Validate rule 3 (đang dùng bởi công thức) |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

Không có điều hướng ra màn khác từ SET-FORM-01 — màn đích được các màn khác (FORM-01/02/SET-FORM-02)
gọi tới qua `navigateToScreenId('FORM101_A')`.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Xóa biến in-use (BA §2.5) | "Biến đang được công thức #n sử dụng." |
| Trùng MaBien | "Mã biến đã tồn tại — không được trùng." |
| Nguồn BCTC thiếu DuongDanBCTC | "Nguồn BCTC bắt buộc phải điền Chỉ tiêu BCTC…" |
