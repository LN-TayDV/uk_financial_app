# fn-form-001 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/.../view/form/001/a/index.vue` |
| ScreenModel (VM) | `uk.fn/.../view/form/001/a/form001.a.vm.ts` |
| Style | `uk.fn/.../view/form/001/a/form001.a.style.css` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, duplicate số từ `data002.a.vm.ts`/`sys102.a.vm.ts` |

## 2. Layout / component tái dùng

| Vùng UI (SPEC §4) | Component/layout dùng thật |
|-------------------|------------------------------|
| Khung màn | `app-page-layout` |
| Tab nhóm P1–P5 | `nts-button` toggle (variant primary/default) — pattern `data001.a` |
| Tìm kiếm | `nts-text-editor` + `nts-form-label` |
| Grid catalog | `nts-grid-list` (columns #, Tên, Nhóm, Trạng thái, Phiên bản) |
| Panel chi tiết | `<section>` thường (không dựng layout riêng) — biểu thức trong `<p>` monospace |
| Actions | `nts-button` (Tính thử/Nhân bản/Đóng băng) |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V["form001.a.vm.ts"]
  V --> M["buildCatalog() — 39 công thức"]
```

| Bước | File | Method | Ghi chú |
|------|------|--------|---------|
| 1 | `index.vue` | `getModel('FORM001_A')` | Khởi tạo VM |
| 2 | `form001.a.vm.ts` | `mount()` | Không gọi API — catalog đã build ở field init |

### OP-05 — Tính thử

| Bước | File | Method | Ghi chú |
|------|------|--------|---------|
| 1 | `index.vue` | `vm.tinhThu()` | Bấm nút Tính thử trên panel chi tiết |
| 2 | `form001.a.vm.ts` | `Form001Formula.compute()` | Chỉ tồn tại cho P1 + #186/#187 |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

- "Nhân bản" → `navigateToScreenId('FORM002_A')` (đã bootstrap cùng đợt — route thật, không mock).
- "Biến đầu vào" (link) → `navigateToScreenId('FORM101_A')` (đã bootstrap cùng đợt).

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Empty state tìm kiếm (BA §2.5) | "Không tìm thấy công thức." |
| Tính thử công thức chưa hỗ trợ | "Chưa hỗ trợ Tính thử — công thức cần biến nguồn chưa bootstrap (thị trường/CFO)." |
