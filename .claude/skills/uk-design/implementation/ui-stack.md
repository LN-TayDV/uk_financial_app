# UI stack — shell · component · U0/U1

> Nguồn (đã hợp nhất 2026-09-25): skill `fn-ui-stack` + `slash/fn-screen-shell.md` + `slash/fn-component-selection.md`
> — cả 3 đã bị xoá khi gộp 15 skill về `uk-design`. Lịch sử: [] §2–§3.
> Canonical rule: [`../RULES.md`](../RULES.md) §4.

---

## 1. SoT Layers

| Layer | Nội dung | Path |
|-------|----------|------|
| **L0** | UI LAW | [`.claude/LAW.md`](../../../LAW.md) |
| **L1** | Design principles | [`../design/`](../design/) |
| **L2** | UI Grammar |  |
| **L3** | Screen architecture | [`../screen/`](../screen/) |
| **L4** | Component / layout patterns |  |
| **L5** | Lint / validator | [`../qa/audit.md`](../qa/audit.md) |
| **L6** | Procedure (skill này) | file hiện tại |

**UK chrome SoT:** `nts.uk.com.js.web/.../lib/nittsu/ui/style/sass/` → build `common.bundle`.
Vue shim = **glue only**.

---

## 2. Bắt buộc trước khi touch Vue / `.vm.ts` màn FN

1. **U0** — `CHECKLIST-vue-edit.md`
2. **U1** — Articles I–III + `.claude/fn-uk-constitution.md`
3. [`../../../LAW.md`](../../../LAW.md)
4. On-demand: contract `00` / playbook `00b` nếu đụng shell, dialog, Area, Status
5. Chọn archetype layout ([`patterns.md`](./patterns.md))
6. Chọn tag (bảng bên dưới)
7. **Không** implement ADR-FE-01…03 trừ khi user + BA mở
8. Diff trong scope ticket — không "cleanup layout" lan
9. **Không** Gate SPA / build-spa (Lane E)

---

## 3. Shell structure

```text
screen-layout / app-page-layout
├── #alert        → StatusMessage / c-error / error dialog
├── Area / Title  → pg-name, layout title
├── Criteria B1   → input/setting
├── Content       → KPI/B2 · MD · table‖chart
└── #actions      → Teleport function bar
```

| Check | Rule |
|-------|------|
| Shell | `screen-layout` / tương đương — không fixed toolbar/header trùng shell |
| Title | **không** tự viết `<h2>/<h3 class="title">` (AP-01) |
| Actions | `proceed`/đăng ký trong `#actions` — không dưới grid (trừ wizard Prev/Next) |
| Dialog | title ‖ content ‖ footer |
| Loading/focus | không overlay tự chế · focus sau lỗi |

---

## 4. Hard rules hay tái phát

| ID | Rule |
|----|------|
| R-area-04 / BTN-HEIGHT-001 | Mọi `nts-button` (primary/default/danger) trên **mọi** màn: `height: var(--uk-app-action-height, 30px)`. Hàng: `display:flex; align-items:center; gap: var(--uk-app-action-gap, 12px)`. Area `min-width` ~100px. **Cấm** CSS từng `view/**` lệch height; cấm invent 32/36/40 |
| R-body-09b | Cặp `nts-form-label` + control: dải filter dùng `.uk-app-field`, form detail dùng `.uk-app-form-row`. **Cấm** `flex-direction: column` cho cặp nhãn+control trong CSS màn. Escape `.uk-app-field--stack` cho textarea nhiều dòng |
| R-status-01 | Lỗi list = StatusMessage / `c-error` / error dialog bảng. **Cấm** banner cảnh báo full-width cắt toolbar‖body |
| R-fill-01/02 | Màn grid chính: `align="start"` + `:max-width="2400"` (**chỉ** grid rộng — xem conflict C-01). Host `.uk-app-grid-host` (`width:100%`) + `fillParent`/`stretch:'fill'`. **Cấm** truyền `width:'100%'` parse thành 100px |
| R-fmt | `IMP-04` — Số = `fmtNum/fmtMoney/fmtPct/fmtRatio`. **Cấm** Number thô phình chữ |
| R-comp-03 | `IMP-15` — Master/catalog: `selectionMode:'row'` + `selectedRowId` + `@row-click`. **Cấm** `nts-grid-list` cho business grid |
| R-comp-01/02 | Bảng nghiệp vụ = `nts-grid` / `nts-t-grid`. **Cấm** `<table>`+`v-for`. Giữ `<table>` chỉ khi có ADR (ADR-FE-07) và vẫn `fmt*` |
| R-comp-20/21 | Lưu/Xuất/proceed ∈ `#actions`. **Cấm** `nts-button-link` khổng lồ cho Lưu |

---

## 5. Chọn component

> SoT: `.claude/archive/fn-screen/vue-ui-components/15-component-selection-matrix.md`

### Grid one-liner

```text
nts-grid (mặc định)
  ├─ không ntsControls → GridList passthrough
  └─ có ntsControls    → TGrid
```

Với nghiệp vụ tài chính: **ưu tiên `nts-t-grid` + `formatter` `fmt*`**.

### Bảng tra nhanh

| Thao tác | Component |
|----------|-----------|
| Đổi tab | `nts-tab-panel` |
| Chọn dòng master | `nts-grid-list` + v-model → nhưng business grid dùng `nts-t-grid` (`R-comp-03`) |
| Xem/sửa bảng lớn | `nts-t-grid` + `.uk-app-grid-host` |
| Lưu / Publish | `nts-button` trong `#actions` |
| Sang màn khác | `nts-link-button` `__nav` |
| Xác nhận | `app-shell-dialog` / `shellConfirm` |
| Navigate | `nts-link-button` · proceed = `#actions` `nts-button` |

**Không có tag phù hợp → DỪNG, hỏi user.** Không invent component trong `view/`.

---

## 6. Mapping uks.fe → FN

| SoT (uks.fe) | FN |
|--------------|----|
| `page-container` + toolbar + content | `screen-layout` + `app-page-layout` |
| `TitleComponent` | pg-name / layout title |
| `AreaComponent` / ButtonItem | `#actions` Teleport function-bar |
| `StatusMessage` | `#alert` → `c-error` / error dialog |
| Dialog title\|content\|actions | `<app-shell-dialog>` / `shellInfo\|Error\|Confirm` |
| Wizard | `layout="wizard"` + `nts-wizard` (ADR-FE-03) |
| `formatNumber` | `fmtNum/fmtMoney/fmtPct/fmtRatio` + `ensureGridColumnFormats` |

---

## 7. Vue pitfalls

| ID | Rule |
|----|------|
| IMP-05 (M) | **Cấm** orphan `v-else` · help/span chen giữa `v-if`/`v-else` → Vite 500 |
| IMP-06 (M) | Sửa SoT SCSS/Vue control → `npm run vite:common` |
| IMP-10 (M) | Sửa `uk.vue` CSS → rebuild `common.bundle` + hard refresh |
| IMP-09 (M) | **Cấm** đè `.nts-input` / `.proceed` / help / tab / combo trong CSS màn (width cell OK) |
| IMP-14 (M) | **Cấm** tạo script one-off trong `view/**`, `uk.fn/**`, root |

---

## 8. MVVM — screen-runtime

Pipeline: `*.vm.ts @Bean` → registration → `index.vue` → `getModel` → shell → lifecycle.

| Đúng | Cấm |
|------|-----|
| `defineScreenRegistration` + `@Bean` | `BeanOptions` shim |
| `getModel('FFR001_A')` | `getBean`, logic trong `index.vue` |
| `defineConstraints({ Name: 'fqcn' })` | Rule inline trong `vm.ts` |

- Routing: `routing-graph.generated.ts` (sync) → `screenRoutingCatalog` (runtime) → `screenBeanRegistry` + `getModel` (lazy)
- **Cấm** import `ROUTING_GRAPH` từ product view · hardcode path · registry song song graph
- Modal `@Bean` dùng `registerOnly: true` + `extends ScreenModal`; mỗi lần mở → VM mới; đóng → `destroy` + `releaseModalScreenVm`
- Màn cha truyền param gốc; **không** ghi đè field dùng làm param trong `onClosed` (bug nhãn lặp)

Verify: `node build/cli/verify-architecture.cjs` · `node build/cli/run-runtime-tests.cjs`

Chi tiết: `uk.vue/src/main/webapp/screen-runtime/CLAUDE.md`
