# fn-data-006 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/006/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/006/a/data006.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `view/cf/101/a/` hoặc `view/sys/101/a/` |

## 2. Layout / component dự kiến tái dùng (tra catalog trước khi code)

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| Khung màn + tab (nếu có) | `app-dashboard-layout` hoặc `app-tab-layout` (tra catalog xác nhận tên đúng) |
| Grid dữ liệu chính | `nts-grid`/`tgrid` với phân trang |
| Form field (BB=✓) | `nts-input`/`nts-dropdown`/`nts-datepicker` theo kiểu field BA §2.1 |
| Action buttons | `nts-button-link` (primary) / `nts-link-button` (secondary) theo catalog |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V["data006.a.vm.ts"]
  V --> M["Mock data theo BA §2.1"]
```

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('FN_DATA_006')` | Khởi tạo VM |
| 2 | `data006.a.vm.ts` | `mount()` | Set mock data, không gọi API |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

'Wizard GOV chốt dải (bulk certify)' — SPEC §12 ghi 'MAIN-GOV-01 tab G5 — Done', nhưng module GOV **chưa bootstrap** trong registry hiện tại (không có `fn-gov-*`). Coder chỉ mock/no-op cho hành động điều hướng GOV, không tạo route thật; ghi rõ gap này trong workflow-fe-map.md.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Empty state (BA §2.5) | Hiện copy theo SPEC §10 |
| Điều hướng sang màn khác | `router.push` mock — không tạo route thật nếu module đích chưa bootstrap |
