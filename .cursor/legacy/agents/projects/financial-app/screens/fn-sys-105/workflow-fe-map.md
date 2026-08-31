# fn-sys-105 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/105/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/105/a/sys105.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|--------------------|---------------------------|
| Kỳ hiện tại | `nts-dropdown` (`KyHienTai`) |
| Trạng thái DL | Badge readonly (`nts-badge`, `.badge-muted`/`.badge-warn` theo trạng thái) |
| Hạn nộp BCTC | `nts-datepicker` (optional) |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('SYS105_A')` | Khởi tạo VM |
| 2 | `sys105.a.vm.ts` | `mount()` | Nạp mock `periodSpine[]`, `kyHienTai`, badge cố định |

### OP-02 — Đổi kỳ / nhập hạn nộp / Lưu / Hủy

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@change="selectPeriod(id)"`, `@change="updateDeadline(date)"` | — |
| 2 | `sys105.a.vm.ts` | `saveCurrentPeriod()`/`cancelEdit()` | Trên mock state |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A — màn không có export.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Kỳ chưa có trên spine (mock) | *"Kỳ chưa được khởi tạo — nạp DATA hoặc mở MAIN-DATA-06"* |
| Badge kỳ thiếu BCTC | *"Thiếu"* |
| Badge stale | *"Stale"* |
