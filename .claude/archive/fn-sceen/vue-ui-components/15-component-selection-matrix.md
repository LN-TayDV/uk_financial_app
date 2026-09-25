# 15 — Component Selection Matrix (tGrid + common)

> **Renamed 2026-08-06** từ `09-…` để tránh trùng P1 `09-uk-fn-vue-design-constitution`.  
> **PHASE:** Component selection SoT (post pipeline shell 1→8 TERMINATED).  
> **Conflict:** `00` thắng **hành vi** shell · registry/`01`–`04` thắng **tên tag/API** · file này thắng **khi nào chọn component nào**.  
> **Skill:** `fn-component-selection` · Rule: `.claude/rules/fn-component-selection.mdc`  
> **SSOT code:** `vue-ui/.../registry.ts` · `NtsGrid.vue` · `tgrid/**` · `screen-runtime/layout/*` · `format/fmt.ts` · `AppShellDialog`  
> **Không** mở lại research layout 1→8 · **Không** migrate hàng loạt trong phase doc này.

---

## 0. Meta

| Field | Value |
|-------|-------|
| Ngày | 2026-08-01 |
| Phản ví dụ | `view/CFN/002/a/a` — `<table class="cfo002-a-table">` Z-Score (số dễ phình nếu thiếu `fmt*`) |
| Mẫu vàng shell | `CFN/001/a/a` · `cf/004/a` |
| Dual-list / EmployeeFilter / StepProgress CSS | ADR-FE-01…03 — không port |

### Conflict priority

1. `00-uks-fe-layout-interaction-contract` — Area / dialog / banner / fmt hành vi  
2. `00b-uks-fe-interaction-playbook` — JS/modal/focus  
3. **`15` (file này)** — chọn tag component  
4. `01`–`05`, `07` — chi tiết props/API  
5. `08` — reference ngoài chỉ vá GAP đã map UK

---

## 1. Decision flowchart

```
Cần UI gì?
│
├─ Khung màn ─────────────── screen-layout + 1 content layout
│                            (Decision: app-page-layout ưu tiên; Pulse: + app-dashboard-*)
│
├─ Hành động màn (Lưu/Xuất) ─ nts-button → slot #actions ONLY
│                            Tab nội dung → tabs prop / nts-tab-panel (KHÔNG Area)
│
├─ Dialog nghiệp vụ ───────── app-shell-dialog (mới) | nts-modal+#footer (OK)
│                            Confirm xoá → danger · playbook I-03
│
├─ Form field ─────────────── nts-*-editor / combo / date / checkbox / radio / form-label
│                            CẤM <input type=number> <select> parse date tay
│
├─ Bảng / list ──────────────┐
│   ├─ Master/catalog list ── nts-t-grid (`selectionMode: 'row'`, `@row-click`)
│   ├─ Bảng nghiệp vụ ─────── nts-grid (mặc định) → auto TGrid
│   ├─ Filter/sort/edit/… ─── nts-t-grid | nts-grid + ntsControls
│   ├─ Sticky header tĩnh ─── nts-fixed-table
│   ├─ Matrix chỉ tiêu×kỳ ─── ƯU TIÊN nts-t-grid + formatter fmt*  (R-comp-01)
│   │                         <table> chỉ khi ADR (R-comp-02)
│   └─ Tree nhiều cột ─────── nts-tree-grid-view
│
├─ KPI / chart ────────────── app-metric-card / strip · nts-chart (07)
│
└─ Dual-list / NV filter ──── ADR-FE-02 / ADR-FE-01 — DỪNG
```

---

## 2. Bảng chọn (Nhu cầu → Tag → Props → Anti → Rule)

### A. Grid / Table

| Nhu cầu | Tag | Props tối thiểu | Anti-pattern | Rule |
|---------|-----|-----------------|--------------|------|
| Bảng nghiệp vụ mặc định | `nts-grid` | `options` (`columns`, `dataSource`, `primaryKey`) | `<table>`+`v-for` | **R-comp-01** |
| Master/catalog list chọn dòng | `nts-t-grid` | `createTGridOptions`, `selectionMode: 'row'`, `@row-click` | `app-master-detail__list` / `nts-grid-list` | **R-comp-03** |
| Filter/sort/paging/edit/summary/virtual/merge | `nts-t-grid` / `nts-grid` + `options.ntsControls` | `options: TGridOptions` | HTML table + filter tự chế | **R-comp-04** |
| Sticky header bảng tĩnh | `nts-fixed-table` | `height`, slot/body rows | CSS `position:sticky` tự viết | **R-comp-05** |
| Ma trận chỉ tiêu × kỳ (Dupont/Z) | **Ưu tiên** `nts-t-grid` data transpose + `formatter`/`dataType:'number'` + `fmt*` | columns kỳ + row metric | `<table class="*-a-table">` (vd CFO-002) trừ ADR | **R-comp-01**, **R-comp-02** |
| Tree nhiều cột | `nts-tree-grid-view` | `columns`, `childDataKey` | `v-for` đệ quy | **R-comp-06** |
| Dual list | — | — | `nts-swap-list` dead / port | **ADR-FE-02** |

### B. Forms / editors

| Nhu cầu | Tag | Props tối thiểu | Anti | Rule |
|---------|-----|-----------------|------|------|
| Ngày | `nts-date-picker` | `v-model` | parse `Date` tay / `<input type=date>` | **R-comp-10** |
| Khoảng ngày | `nts-date-range-picker` | `v-model` | 2 input text | **R-comp-10** |
| Số nhập | `nts-number-editor` | `v-model`, constraint | `<input type=number>` | **R-comp-11** |
| Text | `nts-text-editor` / `nts-multiline-editor` | `v-model` | `<textarea>` raw token lệch | **R-comp-12** |
| Dropdown | `nts-combo-box` | `options`, `options-text/value` | `<select>` | **R-comp-13** |
| Check / radio | `nts-checkbox` / `nts-radio-box-group` | `v-model` | raw HTML | **R-comp-14** |
| Enum multi đóng (ít–vừa) | `nts-multi-checkbox` | `options`, `option-text/value`, `v-model: array` | `nts-list-box` multiple cho enum ngắn; hàng checkbox tự chế | **R-comp-14b** |
| Label | `nts-form-label` | `text`, `required?` | `<label>` tự style bắt buộc | **R-comp-15** |

### C. Buttons (Area)

| Việc | Component | Chỗ đặt | Anti | Rule |
|------|-----------|---------|------|------|
| Hành động màn | `nts-button` primary/default/danger | `#actions` | proceed trong body / grid mid | **R-comp-20** |
| Link điều hướng nhẹ | `nts-link-button` | `#actions` hoặc TGridLinkLabel | `nts-button-link` min-width khổng lồ cho Lưu | **R-comp-21** |
| Tab nội dung | `nts-tab-panel` (`v-model` + `data-source: {id,title}[]`) | body | `:tabs` trên AppPageLayout / `nts-button` giả tab | **R-comp-22** / **R-tab-01** |
| Cell action | TGrid link/button via `options` | grid cell | slot cell tự chế | **R-comp-04** |

### D. Dialog / feedback

| Việc | Tag | Chỗ | Anti | Rule |
|------|-----|-----|------|------|
| Modal nghiệp vụ mới | `app-shell-dialog` | trong layout, ngoài `#actions` | panel explain in-line L1 | **R-comp-30** |
| Modal đã footer OK | `nts-modal` / `nts-dialog` | `#title` `#footer` | thiếu footer | **R-comp-31** |
| Lỗi list | `c-error` / `#alert` → error dialog | `#alert` | banner full-width | **R-comp-32** |
| Loading | platform / `:loading` nút | — | overlay full-screen trong màn | **R-comp-33** |

### E. Layout shell

| Việc | Tag | Anti | Rule |
|------|-----|------|------|
| Mọi màn | `screen-layout` + 1 content | tự toolbar/header | **R-comp-40** |
| Decision page | `app-page-layout` (+ tabs/alert/actions) | double title | **R-comp-41** |
| table‖chart | `layout="table-chart"` / viz-pair | 2 cột CSS tự chế lệch token | **R-comp-42** |
| KPI | `app-metric-card` / `app-metric-strip-layout` | card marketing | **R-comp-43** |
| Chart | `nts-chart` | lib chart mới / ECharts raw không wrapper | **R-comp-44** |
| Pulse density | nested `app-dashboard-layout` | ép page-only | **ADR-FE-06** |

### F. List / tree / misc

| Việc | Tag | Ghi chú | Rule |
|------|-----|---------|------|
| List đơn / list dài chọn nhiều | `nts-list-box` | không dùng cho enum đóng ngắn → `nts-multi-checkbox` | **R-comp-50** |
| Tree chọn | `nts-tree-view` / drag-drop | | **R-comp-06** |
| Search | `nts-search-box` | | **R-comp-51** |
| Upload | `nts-file-upload` / multi | | **R-comp-52** |
| Wizard | `nts-wizard` | không copy StepProgress CSS | **ADR-FE-03** |
| Accordion / panel | `nts-accordion` / `nts-panel` | | **R-comp-53** |
| Sortable | `nts-sortable` | dual-list tạm | **ADR-FE-02** |

---

## 3. Grid deep-dive (tGrid)

### 3.1 Router `nts-grid` (`NtsGrid.vue`)

```
options.ntsControls === undefined  →  NtsGridList (passthrough)
options.ntsControls định nghĩa     →  NtsTGrid (full)
```

**Màn mới:** mặc định `<nts-grid :options="opts"/>`. Chỉ gắn `ntsControls` khi cần filter/edit/summary/…

### 3.2 Column options (TGrid)

| Field | Ý nghĩa |
|-------|---------|
| `key` | field row |
| `headerText` | tiêu đề cột |
| `width` | px |
| `dataType` | `'number'` \| `'date'` \| `'time'` \| string mặc định |
| `formatter(value, row)` | **bắt buộc cho số tiền/%** — gọi `fmtNum`/`fmtMoney`/`fmtPct`/`fmtRatio` |
| align | theo dataType number → phải |

Cell types (link/button/combo/image/refer/switch): cấu hình qua `options.columns` / `ntsControl` — **không** slot cell tự chế trong `view/**`.

### 3.3 Số — cấm phình `159.090.909.091,000`

- Hiển thị: `formatter: (v) => fmtMoney(v, 0)` hoặc `fmtPct` / `fmtRatio`  
- Nhập: `nts-number-editor`  
- Columns động: `ensureGridColumnFormats(columns)` (ném nếu thiếu `format`)  
- **Cấm:** `toLocaleString` / `toFixed` / `Number` thô trong template (audit AP-raw-number)

### 3.4 Copy-paste mẫu

**(a) List chọn (master)**

```vue
<nts-grid-list
  v-model="vm.selectedId"
  :columns="[
    {key: 'code', header: 'Mã'},
    {key: 'name', header: 'Tên'},
  ]"
  :data-source="vm.rows"
  primary-key="id"
  height="320"
  @update:model-value="(id) => vm.select(String(id))"
/>
```

**(b) Bảng kỳ tài chính (transpose — ưu tiên thay `<table>` CFO-002)**

```ts
import {fmtRatio, fmtNum} from '@common/screen';

const zGridOptions = {
  primaryKey: 'metric',
  dataSource: vm.zMetricRows, // [{metric:'Z', '2025-Q1': 2.1, ...}, ...]
  columns: [
    {key: 'metric', headerText: 'Chỉ tiêu', width: 140},
    ...vm.periods.map((p) => ({
      key: p,
      headerText: p,
      width: 88,
      dataType: 'number' as const,
      formatter: (v: unknown) => fmtRatio(v, 2),
    })),
  ],
};
```

```vue
<nts-t-grid :options="zGridOptions"/>
<!-- hoặc nts-grid :options="{...zGridOptions, ntsControls: {}}" nếu cần full -->
```

**(c) Editable nhẹ**

```ts
const opts = {
  primaryKey: 'id',
  dataSource: vm.rows,
  columns: [
    {key: 'id', headerText: 'ID', width: 80},
    {key: 'amount', headerText: 'Số tiền', dataType: 'number',
     formatter: (v) => fmtMoney(v, 0), ntsControl: 'NumberEditor'},
  ],
  ntsControls: {/* editing features per TGridOptions */},
};
```

### 3.5 Ví dụ tối thiểu trong doc (không migrate phase này)

`CFN/002/a/a` hiện `<table class="cfo002-a-table">` + `fmtRatio` trong cell — **đã fmt*** nhưng vẫn AP table.  
Hướng migrate sau (ticket): transpose → `nts-t-grid` §3.4(b). Giữ `<table>` tạm = **ADR-FE-07** (đề xuất) nếu header kỳ cần button phức tạp sau khi thử TGrid.

---

## 4. Gắn shell — component ở đâu

| Slot / vùng | Được | Không |
|-------------|------|-------|
| `#actions` | `nts-button`, `nts-link-button` nhẹ, mở dialog | Tab, explain expand, grid, form dài |
| `#alert` | text ngắn, `c-error`, nút mở error dialog | banner full-width, KPI strip |
| body (default) | layouts, grid, form, chart, metric | proceed/Lưu màn (trừ wizard Prev/Next; Lưu dòng trong dialog OK) |
| `app-shell-dialog` body | form ngắn, explain, confirm text | nested loading overlay tự chế |
| dialog `#actions` | Có / Không / Lưu / Đóng | — |

Playbook: I-10 / I-10b · skill `fn-screen-shell`.

---

## 5. Anti-patterns (≥15)

| # | Anti | Rule |
|---|------|------|
| AP-C01 | `<table>`+`v-for` bảng nghiệp vụ / matrix kỳ | R-comp-01/02 |
| AP-C02 | Number thô / `toLocaleString` → số phình | R-fmt + R-comp-01 |
| AP-C03 | Double title h1/h2 / `app-page-layout title=` | AP-01 · R-comp-41 |
| AP-C04 | Banner lỗi full-width | R-status-01 · R-comp-32 |
| AP-C05 | Proceed/Lưu màn ngoài `#actions` | R-comp-20 |
| AP-C06 | Tab trộn hàng Area | R-comp-22 |
| AP-C07 | Explain/confirm in-line L1 | R-comp-30 |
| AP-C08 | Dialog thiếu footer actions | R-comp-31 |
| AP-C09 | `nts-button-link` khổng lồ cho Lưu | R-comp-21 |
| AP-C10 | `<input type=number>` / `<select>` | R-comp-11/13 |
| AP-C11 | Overlay loading tự chế trong màn | R-comp-33 |
| AP-C12 | Port `nts-swap-list` / EmployeeFilter | ADR-FE-01/02 |
| AP-C13 | Copy StepProgress CSS | ADR-FE-03 |
| AP-C14 | Lib chart ngoài `nts-chart` | R-comp-44 |
| AP-C15 | Slot cell TGrid tự chế thay options | R-comp-04 |
| AP-C16 | CSS `*-a-toolbar|header|banner` trùng shell | R-shell · audit |
| AP-C17 | Ép width/height nút toolbar | R-area-04 |

---

## 6. Checklist coder trước PR

- [ ] Đã đọc `09` + `fn-screen-shell` cho vùng đụng  
- [ ] Không `<table>` nghiệp vụ mới (hoặc có ADR)  
- [ ] Mọi số hiển thị qua `fmt*` / column `formatter` / `ensureGridColumnFormats`  
- [ ] Lưu/Xuất/Thêm/Xóa màn ∈ `#actions`  
- [ ] Modal = title|body|footer  
- [ ] Không banner full-width · không double title  
- [ ] `npm run audit:screen-shell` → P0=0  
- [ ] Tag ∈ `registry.ts` / `register-screen-layouts.ts` — không invent  

---

## 7. Mapping ngoại lệ ADR

| ADR | Nội dung | Ảnh hưởng chọn component |
|-----|----------|---------------------------|
| ADR-FE-01 | EmployeeFilter | Không port drawer NV |
| ADR-FE-02 | Dual-list 1:1 | Không `nts-swap-list` làm SoT; tạm `nts-sortable`/2 grid |
| ADR-FE-03 | StepProgress CSS | Chỉ `nts-wizard` |
| ADR-FE-06 | Dashboard nested HOME/CF-001 | `app-dashboard-layout` OK |
| **ADR-FE-07** *(đề xuất)* | CFO-002 (và matrix tương tự) giữ `<table>` tạm | Chỉ sau thử TGrid; vẫn bắt buộc `fmt*` |

---

## Rule cards (R-comp-nn)

### R-comp-01 — Bảng nghiệp vụ = grid family
- **Bắt buộc**
- **Mô tả:** Mặc định `nts-grid`; số qua `formatter`→`fmt*`.
- **Evidence:** `NtsGrid.vue` passthrough/TGrid; `fmt.ts`; phản ví dụ `CFN/002/a` table.
- **Cấm:** `<table>`+`v-for` cho bảng số liệu.

### R-comp-02 — ADR mới được giữ HTML table
- **Bắt buộc khi giữ `<table>`**
- **Mô tả:** Chỉ matrix đặc biệt + đã thử TGrid không đủ + ADR ghi lý do; vẫn `fmt*`.
- **Cấm:** giữ table “cho nhanh”.

### R-comp-03 — Master/catalog list
- **Bắt buộc:** `nts-t-grid` + `createTGridOptions` + `selectionMode: 'row'` + `@row-click` trong `.uk-app-grid-host`.
- **Cấm:** `app-master-detail__list` / `nts-grid-list` cho master tabular mới.

### R-comp-04 — Feature grid đầy đủ
- **Bắt buộc khi** filter/sort/edit/summary/virtual/merge.
- **Mô tả:** `nts-t-grid` hoặc `nts-grid`+`ntsControls`; cell types qua options.

### R-comp-05 — Sticky tĩnh
- **Khuyến nghị:** `nts-fixed-table`.

### R-comp-06 — Tree
- **Bắt buộc:** `nts-tree-*` — không đệ quy tự chế.

### R-comp-10…15 — Forms
- Map editors §2B — cấm HTML form thô lệch token.

### R-comp-20…22 — Buttons / tabs
- Area = `#actions`; tab không Area; không button-link Save khổng lồ.

### R-comp-30…33 — Dialog / alert / loading
- `app-shell-dialog`; `#alert`; platform loading.

### R-comp-40…44 — Layout / KPI / chart
- `screen-layout`+content; metric/chart UK; ADR-FE-06 dashboard.

### R-comp-50…53 — List/search/upload/accordion
- Registry tags §2F.

---

*End of 09 — SEAL 2026-08-01*
