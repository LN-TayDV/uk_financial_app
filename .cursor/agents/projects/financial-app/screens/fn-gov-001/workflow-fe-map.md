# fn-gov-001 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/gov001.a.vm.ts` |
| Style | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/gov001.a.style.css` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**`, `screen-runtime/src/layout/**` |
| Mock data | Hard-code trong VM, dải kỳ dùng lại `data001.a.vm.ts` spine |

## 2. Layout / component tái dùng (tra catalog trước khi code)

| Vùng UI (SPEC §4) | Component/layout dùng |
|-------------------|---------------------------|
| Khung màn + 2 tab (Chốt một kỳ / Wizard) | `app-page-layout` + `nts-button` toggle tab (pattern `data001` `activeTab`) |
| Tab "Chốt một kỳ" — status badge + meta + actions + checklist + KPI + audit | `app-approval-layout` (`financial-layout-guide.ts` id `approval`) — slot `status`/`meta`/`actions`/default/`history` |
| Kỳ chốt (dropdown) | `nts-combo-box` |
| Checklist bắt buộc (readonly, derive) | `nts-checkbox` (`:model-value` + `disabled`) |
| Lý do mở lại (bắt buộc) | `nts-multiline-editor` |
| Tab "Wizard chốt dải kỳ · G5" — 3 bước | `nts-wizard` (`v-model="vm.wizardStep"`, `:steps`, class `.wizard-step-N`/`hidden`) |
| Ma trận sẵn sàng dải kỳ (bước 2) | `nts-grid-list` hoặc bảng HTML `app-fin-table` (đối chiếu `LayoutPatternsCatalogPage.vue`) |
| Toast/confirm mock | `getDialogService().info()/confirm()` (pattern `data001.a.vm.ts`) |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V[gov001.a.vm.ts]
  V --> M[Mock periodMatrix/certifications/auditLog]
```

| Bước | File | Method | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('GOV001_A')` | Khởi tạo VM |
| 2 | `gov001.a.vm.ts` | class field init (`periodMatrix`, `certifications`) | Set mock data, không gọi API |

### OP-02/03/04 — Chốt / Mở lại kỳ (single)

| Bước | File | Method | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="() => vm.certifySingle()"` | Trong slot `#actions` của `app-approval-layout` |
| 2 | `gov001.a.vm.ts` | `certifySingle()` | Block Thiếu, confirm Stale, mock CERT + audit |
| 3 | `index.vue` | panel Mở lại (`v-if="vm.showReopenPanel"`) | `nts-multiline-editor v-model="vm.reopenReason"` |
| 4 | `gov001.a.vm.ts` | `openReopenSingle()`/`confirmReopenSingle()` | Bắt buộc lý do — nút xác nhận disable khi rỗng |

### OP-05/06/07 — Wizard 3 bước

| Bước | File | Method | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | preset buttons `@click="() => vm.applyPreset('8Q')"` | Bước 1 |
| 2 | `gov001.a.vm.ts` | `applyPreset()` | Set `bulkFrom/bulkTo`, reset `skipPeriodIds` |
| 3 | `index.vue` | grid ma trận, bind `vm.wizardMatrix` | Bước 2 |
| 4 | `gov001.a.vm.ts` | `wizardMatrix` (computed), `toggleSkipPeriod()` | Derive packStatus/included client-side |
| 5 | `index.vue` | `@click="() => vm.runBulkCertify()"` | Bước 3 |
| 6 | `gov001.a.vm.ts` | `runBulkCertify()` | Mock job, 1 kỳ lỗi cố định demo partial success |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

| Bước | Xử lý | Ghi chú |
|------|-------|---------|
| Xuất biên bản PDF (đơn/dải) | `Blob([content], {type:'text/plain'})` + `<a download>` (pattern `downloadSamples()` ở `data001.a.vm.ts`) | Không phải PDF thật — mock `.txt` tóm tắt, ghi `TODO BE` |

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Dải wizard không có kỳ Đủ nào | Disable "Chốt hàng loạt" + copy SPEC §10 "Không có kỳ nào sẵn sàng — [DATA-06] nạp lịch sử." |
| Đã CERT (đổi lại kỳ đã chốt) | Hiện "Kỳ này đã chốt — CERT-{id}" thay vì cho chốt lại vô nghĩa |
| Mở DATA-01 / preset "theo DATA-06 spine" | `navigateToScreenId('DATA001_A')` / `navigateToScreenId('DATA006_A')` thật |
