# fn-apar-101 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/apar101.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, tên đối tác khớp `view/data/004/a/data004.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng (tra catalog trước khi code)

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| Khung màn + 2 tab | `app-page-layout` + `nts-button` tab toggle (giống `data005.a`/`cfo007.a` tab pattern) |
| Grid đối tác | bảng HTML thuần + chọn dòng (giống `cf101.a` grid) |
| Form Sửa/Thêm | `app-form-layout` (giống `cf101.a`) |
| Field `DoiTac` | `<input list>` + `<datalist>` (theo SPEC §12 mục 5 — không dùng input tự do) |
| Tab 2 chuẩn aging | bảng HTML thuần readonly |
| Action buttons | `nts-button`/`nts-button-link` theo catalog |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V["apar101.a.vm.ts"]
  V --> M["Mock 9 đối tác (khớp tên data004)"]
```

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('APAR101_A')` | Khởi tạo VM |
| 2 | `apar101.a.vm.ts` | `mount()` | Set mock data |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

Không có điều hướng ra màn khác ở màn Setting này (SPEC §3 chỉ có "APAR-01 vượt HM → banner → SET-APAR-01" — chiều ngược lại, do `fn-apar-001` thực hiện).

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Empty state (BA §2.7) | Hiện copy theo SPEC §10 |
| Import master | Flash ghi chú P1 (chưa có bulk import thật) |
