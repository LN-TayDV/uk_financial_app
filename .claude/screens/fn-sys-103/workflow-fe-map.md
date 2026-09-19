# fn-sys-103 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/103/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/103/a/sys103.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM (danh sách TK riêng, độc lập `fn-cf-101`) |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|--------------------|---------------------------|
| Link mở cấu hình chi tiết | `nts-link-button` (thứ cấp) hoặc `nts-button-link` nếu là hành động chính điều hướng |
| Dropdown TK mặc định | `nts-dropdown` |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('SYS103_A')` | Khởi tạo VM |
| 2 | `sys103.a.vm.ts` | `mount()` | Nạp mock `mockAccountOptions[]` |

### OP-02 — Chọn TK / Lưu / Hủy

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@change="selectDefaultAccount(id)"` | — |
| 2 | `sys103.a.vm.ts` | `selectDefaultAccount()` → `saveBankDefault()`/`cancelEdit()` | Trên mock state |

### OP-03 — Mở cấu hình chi tiết

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="openCf101"` | — |
| 2 | `sys103.a.vm.ts` | `openCf101()` | `router.push` tới route thật `fn-cf-101` |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A — màn không có export.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Chưa có TK nào (mock rỗng) | *"Chưa có tài khoản — [Cấu hình CF]"* (link tới `fn-cf-101`) |
| Chọn TK không hợp lệ | Validation lỗi tại form, không lưu |
