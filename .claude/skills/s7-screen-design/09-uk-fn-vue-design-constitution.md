# uk.fn Vue Design Constitution

> **Scope:** Presentation layer of `uk.fn` (Vue 3 SFC + `vue-ui` + `screen-runtime`) only.
> **Date:** 2026-08-04.
> **Method:** Port of `UniversalK-UI-Design-Constitution.md` *(hạ tầng `.claude/reference/jsf-evidence/`
> đã xóa khỏi checkout — source không còn; giữ nguyên như reference ngược)*.
> (reverse-engineered from **`uk.com`** — JSF Facelets `.xhtml` + Knockout + `nts.uk.ui`, a
> **different, older stack**) into verified Vue equivalents, plus corpus scan of `uk.fn` itself
> (81 `index.vue` screens under `view/**`).
> **Evidence rule:** every mapping cites a real path + prop/class/API name. Where no Vue
> equivalent exists yet, marked **GAP** — not invented.
> **Relationship to the JSF original:** that document remains valid **only** for `uk.com`/`uk.at`
> screens (still present on disk, not deleted — see `git log`/`ls`, contradicts the "đã xóa khỏi
> repo" line in root `CLAUDE.md`, which is stale on this point). It is **not** directly applicable
> to `uk.fn` Vue code — do not copy its Knockout/`.xhtml`/`#functions-area`-as-manual-id syntax
> into `.vue` files.
>
> **Status (thống nhất 2026-08-31, xem `archive/history/CONSOLIDATION.md` Round 4):** `LAW.md`
> (`.claude/governance/LAW.md`) is now the operational SSOT for routine `uk.fn` screen edits
> (Lane C) — conflict giữa 2 file này thì LAW.md thắng. Tài liệu này là **chi tiết/rationale
> bổ sung** (Articles I–XII §19 vẫn là bộ luật cấu trúc đầy đủ nhất, cứ đọc khi LAW.md không
> nói rõ 1 pattern) — không còn tự nhận SSOT độc lập. Component catalog (SSOT) =
> `uk.vue/src/main/webapp/vue-ui/README.md`. Zoning/research process gate: hạ tầng
> `.claude/framework/quality/ui-research-standard.md` đã xóa; chuẩn zoning hiện hành nằm trong
> bộ catalog s7 (13–16).

---

## 00 — Executive Summary

### Stack mapping

| Layer | JSF `uk.com` (old) | Vue `uk.fn` (current) | Evidence |
|---|---|---|---|
| Page shell | Facelets `ui:composition` → `master/*.xhtml` | `ScreenLayout.vue` + `defineScreenRegistration` (`@Bean`) | `screen-runtime/src/layout/ScreenLayout.vue` |
| Bindings | Knockout `data-bind="nts*"` | Vue `v-model` / `v-bind` / `@click` on registered components | `vue-ui/src/vue/components/registry.ts` |
| Grid | `ntsGridList` / `ntsGrid` / raw `igGrid` | `NtsGridList` (igGrid passthrough) / `NtsGrid` (wrapper) → `NtsTGrid` (real virtualization engine) | `vue-ui/src/vue/grid/NtsGrid.vue:7-32`; `vue-ui/src/vue/tgrid/NtsTGrid.vue` |
| Dialogs | `nts.uk.ui.windows` + `nts.uk.ui.dialog` | `ntsModal()` + `ScreenModal` class + `DialogService` (`setDialogService`/`getDialogService`) | `screen-runtime/src/dialog/screen-modal-service.ts:112-165`; `vue-ui/src/vue/dialog/dialog-service.ts` |
| Loading | `nts.uk.ui.block` (`grayout`/`invisible`/`clear`) | `screenLoading.show()` / `hide()` / `invisible()` — overlay + spinner, ref-count; soft-nav + first mount auto-wrap `withScreenLoading`. `useAjax().loading` still a `Ref<boolean>` for button disable | `vue-ui/src/vue/feedback/screen-loading.ts`; `soft-navigation.ts` |
| Validation | `constraint` + `nts.uk.ui.errors` + `ValidatorScript` | `useErrors()` composable (`isEmpty`, `occurs`, `addError`, …) — **0 usages found in `view/**` today** (Phase 0 mock screens, no real validation wired yet) | `vue-ui/src/vue/errors/useErrors.ts:121-328` |

### Canonical screen skeleton (verified, not assumed)

```
ScreenLayout
  ├─ <ui-function-bar position="top">     → renders id="functions-area"
  ├─ <ui-function-bar position="bottom">  → renders id="functions-area-bottom" (only if #slots.footer)
  └─ content (registered content layout, e.g. app-page-layout / app-form-layout / app-dashboard-layout)
       AppFormLayout/AppPageLayout #actions slot → Teleport to "#functions-area .button-group"
       (falls back to local <footer> if #functions-area isn't mounted, e.g. modal/demo context)
```

Evidence: `screen-runtime/src/layout/ScreenLayout.vue:111-134`,
`vue-ui/src/vue/layout/UiFunctionBar.vue:35-38`,
`screen-runtime/src/layout/AppFormLayout.vue:22-26,44-46`,
`screen-runtime/src/layout/AppPageLayout.vue:65-68,100`.

**This is the single most important carry-over from the JSF constitution**: `#functions-area` /
`#functions-area-bottom` as the command zone is not a coincidence — `uk.fn`'s layout components
were built to *Teleport into the same DOM ids* the old platform used. Article II below is a direct
continuation of the JSF Article II, not a reinterpretation.

### Corpus size (`uk.fn/.../view/**`, scanned 2026-08-04)

| Metric | Count |
|---|---:|
| `index.vue` screens | **81** |
| `.vm.ts` ViewModels | **81** |
| `.style.css` screen stylesheets | **66** |
| `app-page-layout` usages | **64** |
| `app-form-layout` usages | **29** |
| `app-master-detail-layout` usages | **15** |
| `app-dashboard-layout` usages | **7** |
| `app-workspace-layout` usages | **5** |
| `app-inquiry-layout` usages | **3** |
| `app-report-layout` usages | **2** |
| `app-tabbed-detail-layout` / `app-compare-layout` | **1 / 1** |
| `nts-tab-panel` screens | **16** |
| `nts-accordion` screens | **1** |
| `ntsModal()` call sites | **3** (low — most screens are still Phase 0 single-page mocks, few child-dialog flows) |
| `variant="primary"` occurrences (raw grep — **understates real compliance**, see §07.2) | **4** (`GOV/001/a`, `DAT/001/a`, `CAS/001/a`) |
| Primary Action zoning, full per-screen audit (62 screens) | **56 already-OK** (mostly via `nts-button-link` "Lưu", which has no `variant` prop by convention) / **4 genuinely missing** / **2 ambiguous** |
| `variant="danger"` occurrences | **10** |
| `useErrors()` call sites | **0** |

### Design Constitution — one-liners (Vue edition)

1. Full/top-level screens compose a **content layout** registered via `@Bean` + `ScreenLayout`; modal children use `ScreenModal` + `ntsModal()`. There is no `.xhtml` equivalent — everything is `.vue` + `.vm.ts`.
2. Body → the content layout's default slot. Commands → `#actions`/`#functions-area` slot (teleports to top toolbar, or bottom on screens with a footer).
3. Primary = `nts-button variant="primary"` (renders class `.proceed`, color token `$button-proceed-base-color`, **verify actual hex against active theme before hardcoding** — see §11.4 deviation note). Destructive = `variant="danger"` (`#DB4F51`, confirmed). Nav-out = `nts-button-link`/`nts-link-button` (`.goback`/`.goout`).
4. Forms = `nts-form-label` + `nts-*-editor`, wired to `useErrors()` when real validation exists (today: mostly mock, not wired — see §09 gap).
5. Save should be gated by `useErrors().isEmpty` once a screen has real validation — **not yet the practice in any current `fn-*` screen** (all Phase 0/mock).
6. Async work: `screenLoading.show()`/`hide()` (port of `nts.uk.ui.block`) is the platform overlay; soft-nav and first mount wrap automatically. `useAjax().loading` remains a `Ref<boolean>` for disabling actions — do not invent a per-screen overlay.
7. User messages = `screenDialogService.{info,caution,error,alertError,confirm}` → resolves `messageId` via `nts.uk.resource.getMessage` — same `messageId` convention as JSF, different call surface.
8. Child screens open via `ntsModal(path, params, options).onClosed(cb)`; child VM reads params via `useScreenModal()` / `ScreenModal.params`, closes via `closeWith(result)`.
9. `uk.fn` is a finance-domain module — there is **no CCG/KCP employee-search equivalent** to reuse (that was HR/payroll-domain `uk.com`). Component reuse discipline instead flows through [`vue-ui-components/README.md`](README.md).
10. Desktop-first, same as JSF — `uk.fn` has not been corpus-scanned for `@media` density; treat as **unknown**, not "sparse" (do not carry over the JSF `~31 hits` number, it's not evidence for this codebase).

---

## 01 — Layout Rules

Full catalog (16 content layouts, when to use which): [`01-screen-layouts.md`](01-screen-layouts.md) —
**do not duplicate here**, this section only covers the *zone mechanism*, which the layout catalog
doesn't explain.

### 1.1 Zone mechanism (verified)

| Zone | Vue mechanism | Evidence |
|---|---|---|
| Command/toolbar (top) | `<ui-function-bar>` (default `position="top"`) renders `id="functions-area"`, `.button-group` inside | `vue-ui/src/vue/layout/UiFunctionBar.vue:35-38` |
| Command/toolbar (footer, e.g. modal) | `<ui-function-bar position="bottom">`, rendered only if `$slots.footer` exists on `ScreenLayout` | `screen-runtime/src/layout/ScreenLayout.vue:111-134` |
| Content layout `#actions` slot | Teleported into `#functions-area .button-group` when that DOM node exists at mount; else renders as a local `<footer>` | `AppFormLayout.vue:22-26,44-46`; `AppPageLayout.vue:65-68,100` |

**Rule:** any content layout that exposes an `#actions` slot (`app-form-layout`, others per
[`01-screen-layouts.md`](01-screen-layouts.md)) is the correct home for Save/Cancel/primary
actions — **do not** hand-roll a `<div class="my-actions">` outside that slot. This was exactly
the bug fixed in `fn-sys-102` this session (bảng thuế TNDN was a sibling of `app-form-layout`
instead of inside it, so `#actions` only had DOM scope over the small VAT card, not the whole
editable content) — see [`ui-research-standard.md`](../../framework/quality/ui-research-standard.md)
§9 for the write-up.

### 1.2 Toolbar zoning (new — not in the JSF original, added from this session's audit)

The JSF original didn't need this rule because Knockout toolbars were hand-assembled per screen
without a shared "flat flex row" default. `uk.fn` screens built ad-hoc `.{screen}-a-toolbar { display:flex }`
headers **do** have a recurring failure mode: filter controls and action buttons dropped into the
same flat row with no visual grouping. Audited 2026-08-04 across all 81 screens for this pattern —
found and fixed in `fn-cf-001/002/003`, `fn-cfo-007`, `fn-data-002` (5/81). Full rule set:
[`ui-research-standard.md`](../../framework/quality/ui-research-standard.md) §10 (Zoning).

**Rule:** any custom `*-a-toolbar` combining `nts-combo-box`/`nts-date-picker`/`nts-*-editor`
(filters) with `nts-button*` (actions) must split into `__filters` / `__actions` sub-wrappers,
actions pushed right (`margin-left: auto`) with a divider (`border-left: 1px solid
var(--uk-app-border-subtle, var(--uk-app-border, #e8e8e8))`). This is now the established pattern —
copy it, don't reinvent per screen.

---

## 02 — Component Rules

### 2.1 Inventory mapping (JSF Knockout widget → Vue component)

Full catalog with usage guidance: [`README.md`](README.md) tables + [`02-forms-va-buttons.md`](02-forms-va-buttons.md),
[`03-grid-tree-list.md`](03-grid-tree-list.md), [`04-dialog-feedback-layout.md`](04-dialog-feedback-layout.md).
This table exists only to answer "what's the Vue name for the JSF widget I remember":

| JSF (Knockout) | Vue (`uk.fn`) | Note |
|---|---|---|
| `ntsTextEditor` | `nts-text-editor` | — |
| `ntsComboBox` | `nts-combo-box` | — |
| `ntsCheckBox` | `nts-checkbox` | — |
| `ntsRadioButton`/`ntsRadioBox` | `nts-radio-box`/`nts-radio-box-group` | — |
| `ntsSwitch` | `nts-switch-button` | — |
| `ntsNumberEditor` | `nts-number-editor` | — |
| `ntsDatePicker` | `nts-date-picker` (+ `nts-date-range-picker`, no direct JSF analog listed) | — |
| `ntsGridList` | `nts-grid-list` | igGrid passthrough shim in Vue too |
| `ntsGrid` | `nts-grid` → delegates to `nts-t-grid` when `options.ntsControls` set | `NtsGrid.vue:7-32` |
| `ntsFixedTable` | `nts-fixed-table` | — |
| `ntsTimeEditor` | `nts-time-editor` | — |
| `ntsMultilineEditor` | `nts-multiline-editor` | — |
| `ntsImageEditor` | `nts-image-editor` | — |
| `ntsTabPanel` | `nts-tab-panel` | 16 screens use it |
| `ntsFileUpload` | `nts-file-upload` | — |
| `ntsListBox` | `nts-list-box` | — |
| `ntsAccordion` | `nts-accordion` / `nts-accordion-item` | only 1 screen uses it today |
| `ntsColorPicker` | `nts-color-picker` | — |
| `ntsTreeView`/`ntsTreeGrid` | `nts-tree-view` / `nts-tree-grid-view` | — |
| `ntsButton` (rare in JSF, native `<button>` preferred there) | `nts-button` (**standard** in Vue — inverted from JSF preference) | see §07 |
| `ntsFormLabel` | `nts-form-label` | — |
| `ntsLinkButton` | `nts-link-button` / `nts-button-link` | 2 variants exist in Vue, JSF had 1 |
| `ntsDialog` (KO binding, unused in JSF — 0 hits) | `nts-dialog`, `NtsModal` — **used** in Vue (11 screens) | inverted: dormant in JSF, active in Vue |
| `ntsError` (KO binding, pervasive) | `useErrors()` composable — **not yet wired in any `fn-*` screen** | see §09 gap |

### 2.2 Shared composite components — no CCG/KCP equivalent needed

JSF's CCG001 (employee search) / KCP (workplace/department tree) were mandatory-reuse composites
because `uk.com` is an **HR/payroll** domain. `uk.fn` is a **finance** domain (cash flow, CFO
analytics, AR/AP, formulas) — there is no person/org picker requirement across the 81 screens
scanned. **Do not port CCG/KCP as a pattern** — it doesn't apply. If a future `fn-*` screen needs
company/entity/account selection, that's a `nts-combo-box`/`nts-search-box` concern already covered
by [`02-forms-va-buttons.md`](02-forms-va-buttons.md), not a new composite.

---

## 03 — Grid Rules

| JSF | Vue | Evidence |
|---|---|---|
| `ntsGridList` (default list) | `NtsGridList` — still the passthrough/simple-list default | `registry.ts:170`; `NtsGrid.vue:11,31` |
| `ntsGrid` (rich/editable, Ignite `igGrid` underneath) | `NtsGrid` wrapper → `NtsTGrid` (real virtualization engine, not a legacy shim) when `options.ntsControls` is defined | `NtsGrid.vue:7-32`; `NtsTGrid.vue:24,94-182`; `tgrid/composables/useTGridVirtualScroll.ts` |
| `igGrid` raw | **Should not appear** in `uk.fn` — no raw Ignite calls found in this scan | — |
| `ntsFixedTable` | `nts-fixed-table` | — |

**Rules (unchanged in spirit from JSF Article IX):**
1. `nts-grid-list` for simple selectable lists (3 filters/results screens found: `DAT/003/a`, `CAS/002/a`, plus catalog demo pages).
2. `nts-grid` (→ `NtsTGrid`) when cells are editable or rich `ntsControls` config is required.
3. Prefer virtualization (`useTGridVirtualScroll`) over manual paging for large lists — same principle as JSF Article IX, engine is different but the rule carries over.
4. TGrid is the **single grid system** — see [`ui-research-standard.md`](../../framework/quality/ui-research-standard.md) §9 (extended detail, capability matrix template, "no parallel grid system" rule).

---

## 04 — Form Rules

Anatomy, label rules, spacing tokens: fully covered in [`02-forms-va-buttons.md`](02-forms-va-buttons.md)
and [`08-financial-screen-framework.md`](08-financial-screen-framework.md) (spacing scale,
`nts-screen-header`, modal 3-zone grammar) — not duplicated here.

**Carried over from JSF unchanged:**
- Labels via `nts-form-label` (Vue equivalent of `ntsFormLabel`, 1333 JSF refs — this rule survives the port intact).
- Required marking via component prop (`required`), not hardcoded `*` — same principle as JSF §4.6.
- No single global control width — width is field-semantic, same as JSF §4.3.

**Not yet carried over (gap, §09):** JSF's `enable: $root.errors.isEmpty` gate on Save has a direct
Vue equivalent (`useErrors().isEmpty`) but **it isn't used anywhere in `fn-*` yet** — every current
screen is Phase 0 mock with a `saveXxx()` VM method that doesn't check an errors composable. This
should be wired in as each screen graduates from mock to real backend (Phase 2 Coder territory,
not a Phase 0/1 concern).

---

## 05 — Search / Filter Rules

JSF had a dedicated "Search Rules" article because CCG001 was mandatory. `uk.fn` has no equivalent
composite (§02.2), so this section is really about **filter zoning**, which is governed by
[`ui-research-standard.md`](../../framework/quality/ui-research-standard.md) §10.1-10.2
(Filter/Input Zone, grouped by semantic purpose: TIME/ENTITY/ANALYSIS/DISPLAY context) — see that
document, not duplicated here. `nts-search-box` (local list filtering) remains the equivalent of
JSF's local `ntsSearchBox` usage.

---

## 06 — Dialog Rules

| JSF | Vue | Evidence |
|---|---|---|
| `windows.sub.modal(path)` + `setShared`/`getShared` | `ntsModal(screen, params, options).onClosed(cb)` + `ScreenModal` class (`params` computed, `closeWith(result)`) | `screen-runtime/src/dialog/screen-modal-service.ts:112-165`; `screen-runtime/src/mvvm/view-model/screen-modal.ts:15-71` |
| Facelets `master/dialog.xhtml` child template | No template file — child screen is a normal `.vue` + `.vm.ts` registered with `@Bean({ registerOnly: true })`, opened only via `ntsModal` | per `AGENTS.md` MVVM section |
| `dialog.alert/alertError/info/confirm` | `screenDialogService.{info,caution,error,alertError,confirm}`, registered via `setDialogService()` | `screen-runtime/src/dialog/register-screen-dialog-service.ts:11-54` |
| `messageId` convention (`Msg_15/16/18`) | Same convention — `resolveText()` calls `nts.uk.resource.getMessage(messageId, params)` | same file |
| `ntsErrorDialog` (error board) | `NtsErrorDialog.vue` (`#error-board`), click a row → `focusErrorControl`/`focusGridCellError` | `vue-ui/src/vue/dialog/NtsErrorDialog.vue` |
| `windows.sub.modeless` (rare, 10 JSF hits) | Non-modal: `openPopup()`/`closeAllPopups()` (`popup-service.ts`), separate API from `ntsModal` | `vue-ui/src/vue/dialog/popup-service.ts` |

**Rules (unchanged in spirit):**
1. Data-entry child flows → `ntsModal` (JSF: prefer `sub.modal` 491:10 over modeless — same
   preference holds; `uk.fn` corpus only has 3 `ntsModal` call sites so far, too small a sample to
   restate a ratio, but the API distinction/preference is the same).
2. User feedback → `screenDialogService`, never a raw `window.alert`/`confirm` (same as JSF
   Article VI, mechanism differs).
3. `messageId` resource convention survives the port — do not hardcode message text where a
   resource key convention already exists.

---

## 07 — Button Rules

### 7.1 Classes / variants

| JSF class | Vue prop | Color | Evidence |
|---|---|---|---|
| `proceed` (JSF doc claimed `#1973B5`) | `nts-button variant="primary"` → renders class `.proceed` | `$button-proceed-base-color` — **verify against active theme**, default `hr` theme resolves differently from the blue the JSF doc cites; do not hardcode `#1973B5` into new Vue CSS without checking `_base_color*.scss` for the theme actually loaded | `NtsButton.vue:14,33`; `_button.scss:188-191`; `_base_color.scss:13` |
| `danger` (`#DB4F51`) | `nts-button variant="danger"` | `#DB4F51` — **confirmed matching**, safe to reuse this constant | `NtsButton.vue:14,34-35`; `_button.scss:167-170` |
| `goback`/`goout` | `nts-button-link` / `nts-link-button` | class `.goback`/`.goout` | `_linkbutton.scss:21,38`; `registry.ts:122` |
| (JSF preferred native `<button>`, `ntsButton` KO widget "almost unused") | **Inverted in Vue** — `nts-button` is the standard, used in nearly every screen (84 `getModel` screens, `nts-button` present in the large majority) | — |

**Deviation flag (§11.4 has the full note):** do not port the JSF doc's `#1973B5` literal into any
Vue CSS. It doesn't match what `NtsButton.vue`'s default theme resolves to. If a screen needs the
exact primary color, read it from the CSS variable / theme file, not this document's memory of the
old JSF constitution.

### 7.2 Placement (carries over almost unchanged)

1. Primary/destructive actions belong in the content layout's `#actions` slot → teleports to
   `#functions-area` (top) or stays local footer on screens without that DOM zone (e.g. dialogs) —
   same top/footer split as JSF Article VII, mechanism is Teleport instead of template selection.
2. **Corpus finding, corrected after deeper audit (2026-08-04):** the raw `variant="primary"` grep
   (4/81) *understates* compliance — `nts-button-link` (the standard "Lưu" button on ~40
   Setting/CRUD screens) has **no `variant` prop at all**; it's inherently the primary-action
   component by convention (documented in
   [`02-forms-va-buttons.md`](02-forms-va-buttons.md) line 34/54: *"nút Lưu chính của mọi màn
   Setting dùng component này"*). A full per-screen audit (62/81 screens, excluding `demo/`/
   `ffr/`/`hbm/`) found: **56 already correctly zoned**, only **4 screens / 6 buttons genuinely
   missing** an explicit primary marker (`fn-cf-003` "Tạo / tải báo cáo"; `fn-cfo-003` "Chạy mô
   phỏng"; `fn-cfo-005` "Phân bổ vào từng TCTD"; `fn-frp-002` "Lưu"/"Tính FCF"/"Làm mới" across 3
   tabs), and **2 screens ambiguous** (`fn-cfo-006`: "Tính toán" vs "Lưu thương vụ" — convention
   mismatch, `nts-button-link` used for a non-save action instead of the actual save button;
   `fn-form-001`: 3 peer actions with no evidence any one is primary) — left for BA/user judgment,
   not auto-fixed.
3. Toolbar-level action grouping: see §01.2 (Zoning) — actions must be visually separated from
   filters, not just correctly slotted.

---

## 08 — Tab Rules

| JSF | Vue | Note |
|---|---|---|
| `ntsTabPanel` (47 refs, standard for peer sections) | `nts-tab-panel` (16 screens) | still the standard, ratio similar in spirit (used but not universal) |
| Accordion (35 JSF refs) | `nts-accordion` (**1** screen only) | Vue corpus underuses accordion relative to JSF — not necessarily wrong (fewer/simpler screens so far), just note the gap in adoption, don't force it |

**Rule (unchanged):** tabs live inside the content layout, never replace the `#actions`/toolbar
zone.

---

## 09 — Validation Rules

### 9.1 Pipeline (Vue)

```
nts-*-editor { constraint?, required } (component props)
        ↓
useErrors()  — GAP: not called from any fn-* screen today
        ↓
isEmpty computed → should gate Save button's :disabled/enable
        ↓
NtsErrorDialog / ui-notification for surfaced error list
```

### 9.2 Gap statement (do not silently assume this is wired)

`useErrors()` exists with a full API (`errors`, `gridErrors`, `occurs`, `isEmpty`,
`displayErrors`, `addError`, `hasError`, `clearError`, `addCellError`/`removeCellError`,
`stashMemento`/`restoreFrom` for nested-modal error isolation) — `vue-ui/src/vue/errors/useErrors.ts:121-328`.
**Zero `view/**` screens call it.** This is expected at the current stage (every `fn-*` screen is
Phase 0/mock, no real backend validation yet) but must not be assumed present when writing BA/Coder
work that touches a screen's save flow — check the actual `.vm.ts` before claiming a validation
gate exists.

### 9.3 Rule

When a screen graduates from mock to real API (`new-logic` scope, per root `CLAUDE.md` — requires
user-guided Coder work, not autonomous), wire `useErrors()` and gate the Save action's `enable`
binding on `isEmpty`, mirroring JSF Article V exactly — the composable was built for this, it's
just unused so far.

---

## 10 — Navigation Rules

| JSF | Vue | Evidence |
|---|---|---|
| Menu → screen (framework header, outside screen code) | Same — `ProgramGroup`/`ProgramSubGroup`/`ProgramsManager` (shared across webapp), outside screen code | Registry SoT = Python `ProgramsManager` (`uk.core/application/web/navigation/programs/programs_manager.py`, fallback `_STATIC_TREE`; `programs.json` chưa tồn tại) |
| In-app jump (`ntsLinkButton.jump`) | `nts-link-button` with a route, or VM navigation call | — |
| Child modal | `ntsModal(path, params, options)` | §06 |
| Data handoff | `params`/`closeWith(result)` (typed via `ScreenModal<TParams, TResult>` generics) — **stronger-typed** than JSF's untyped `setShared`/`getShared` key-value bag | `screen-modal.ts:15-71` |
| Path convention | `/view/{module}/{number}/{panel}/index.xhtml` | Vue: same shape, `.vue` not `.xhtml` — `view/{module}/{number}/{panel}/index.vue` |

---

## 11 — CSS Rules

### 11.1 Layering (same 3-tier idea, different files)

1. **Framework tokens** — `vue-ui/src/vue/style/app-layout-patterns.scss` (border/radius/spacing
   tokens used across `uk.fn`, e.g. `var(--uk-app-border-subtle, var(--uk-app-border, #e8e8e8))`,
   `var(--uk-app-gap, 16px)`).
2. **Shared/legacy theme** — `vue-ui/src/vue/style/legacy-ref/` and `theme/_hr-tokens-shared.scss`
   (button colors, confirmed `$hr-danger-bg: #db4f51`).
3. **Screen CSS** — `{screen}.{panel}.style.css`, geometry only (66 files in `uk.fn`).

### 11.2 Confirmed tokens (verified this session, not carried blindly from JSF)

| Token | Value | Evidence |
|---|---|---|
| Divider border | `var(--uk-app-border-subtle, var(--uk-app-border, #e8e8e8))` | `app-layout-patterns.scss:17,27,35`; reused in `cfo002.a.style.css` |
| Gap | `var(--uk-app-gap, 16px)`, `var(--uk-app-gap-sm, 12px)` | used across `cf001/002/003`, `cfo007` |
| Danger button | `#DB4F51` | `_button.scss:167-170`, `_hr-tokens-shared.scss:104` — **matches JSF doc exactly, safe carryover** |
| Primary/proceed button | `$button-proceed-base-color` (resolves differently per theme file — **do not hardcode `#1973B5`** from the JSF doc without checking the active `_base_color*.scss`) | `_button.scss:188-191` |

### 11.3 Deviation from the JSF original — flagged, not silently ported

The JSF Constitution states `proceed` = `#1973B5` (blue). Verified against `uk.fn`'s actual
`NtsButton.vue` + `_button.scss` + `_base_color.scss`: the token resolves to a **different** value
depending on which `_base_color*` theme file is active (`_base_color.scss` gives a green
`$button-proceed-base-color`; a `jb` theme variant file gives yet another color; `#1973B5` itself
only appears in an unrelated `_extable.scss` rule, not the button component). **Action:** before
using "primary button = #1973B5" as a design fact in any future BA/screen work, re-check which
`_base_color*.scss` is actually loaded for `uk.fn` at runtime — don't repeat the JSF doc's number
without that check.

### 11.4 Rules (unchanged from JSF)

- Screen CSS stays geometry-only — do not restyle `.proceed`/`.danger` per screen.
- No evidence of a Bootstrap-like utility grid in `uk.fn` CSS — same "don't assume" rule as JSF.

---

## 12 — Responsive Rules

**Not corpus-scanned for `uk.fn`** — do not carry over the JSF number (`~31 @media hits`) as if it
describes this codebase; that would be exactly the kind of unverified claim this document is trying
to avoid elsewhere. If responsive behavior becomes a real question for a screen, audit that
screen's CSS directly rather than citing this section.

---

## 13 — Accessibility

**Not corpus-scanned for `uk.fn`** — same caveat as §12. The JSF `tabindex` mandate (3604 matches)
is a reasonable principle to carry forward in spirit (explicit tab order on interactive controls),
but no claim is made here about current `uk.fn` compliance.

---

## 14 — Naming Convention — confirmed match

`{module}{number}.{panel}.{vm|style}` naming carries over **exactly**:

```
JSF:  cmm008.a.vm.ts   (compiled from KO ViewModel pattern)
Vue:  frp003.a.vm.ts,  frp003.a.style.css   (real files, view/frp/003/a/)
```

Screen ID shape (`{MODULE}{NUMBER}{PANEL}`) is unchanged. URL path shape
`/view/{module}/{number}/{panel}/` unchanged; file extension is the only real difference
(`.xhtml` → `.vue`).

---

## 15 — Folder Convention — confirmed match

```
view/
  {module}/{number}/{panel}/
    index.vue              (was index.xhtml)
    {mod}{num}.{panel}.vm.ts
    {mod}{num}.{panel}.style.css
```

Same shape as JSF §15.1, verified against real `frp/002/a`, `frp/003/a` (see corpus scan). No
`.service.ts`/`.start.ts` split found as a hard requirement in `uk.fn` (JSF's 3-file minimum
doesn't map 1:1 — Vue screens co-locate ajax calls inside `.vm.ts` via `useAjax`, not a separate
service file per screen, based on files read this session).

---

## 16 — Pattern Library (uk.fn edition)

Ranked by actual usage count (not a sampled % like the JSF doc — this is a full corpus count of
all 81 screens' layout choice):

| # | Pattern (Vue layout) | Usages | JSF equivalent concept |
|---|---|---:|---|
| 1 | `app-page-layout` (generic page, often + custom toolbar) | **64** | Base · FA + simple form |
| 2 | `app-form-layout` (form + `#actions`) | **29** | Base · FA + simple form (CRUD) |
| 3 | `app-master-detail-layout` | **15** | Master–Detail (BASE) |
| 4 | `app-dashboard-layout` | **7** | (no direct JSF analog — dashboards are a newer `fn` pattern) |
| 5 | `app-workspace-layout` | **5** | Sidebar navigator (loosely) |
| 6 | `app-inquiry-layout` | **3** | Grid-centric result / Search strip |
| 7 | `app-report-layout` | **2** | (no direct JSF analog) |
| 8 | `app-tabbed-detail-layout` / `app-compare-layout` | **1 each** | Sidebar tabs / (no analog) |

**Practical ranking for new `fn-*` screens** (adapted from JSF §16 "practical ranking", reordered
by what's actually common here): 1. `app-page-layout` + custom toolbar for most screens, 2.
`app-form-layout` for CRUD/settings, 3. `app-master-detail-layout` for list→detail, 4.
`app-dashboard-layout` for KPI/analytics screens (see
[`07-financial-dashboard-visual-patterns.md`](07-financial-dashboard-visual-patterns.md)), 5.
others per [`01-screen-layouts.md`](01-screen-layouts.md)'s decision table.

---

## 17 — Best Practices (Vue edition)

1. Start from the layout catalog ([`01-screen-layouts.md`](01-screen-layouts.md)) — don't
   hand-roll a page shell.
2. Put commands in a content layout's `#actions` slot, not a hand-built `<div>` outside it (§01.1).
3. Split filter vs action zones in any custom toolbar (§01.2 / zoning standard).
4. Wire `useErrors().isEmpty` to Save once a screen has real validation (§09) — don't ship a fake
   always-enabled Save on a real-backend screen.
5. Wrap async calls' busy state manually (`useAjax().loading`) since there's no automatic
   grayout — don't assume one exists (§00 gap).
6. Reuse `screenDialogService` for all user-facing messages, never `window.alert`.
7. Keep screen CSS to geometry; pull colors/spacing from the token files (§11), not hardcoded hex.
8. Follow `{mod}{num}.{panel}.*` naming and one folder per panel (§14-15) — already universal in
   this corpus, don't deviate.
9. Use `ntsModal` + typed `ScreenModal<TParams,TResult>` for child flows instead of ad-hoc prop
   drilling or global state.
10. Before creating a new component, check [`README.md`](README.md) catalog — this rule is
    identical to the JSF "don't duplicate CCG001" instinct, just pointed at a different catalog.

---

## 18 — Anti-Patterns (Vue edition — includes 2026-08-04 findings)

| Anti-pattern | Why wrong | Do instead | Evidence this session |
|---|---|---|---|
| Filter controls and action buttons in one flat toolbar row, no grouping | Reads as scattered UI, no Filter/Action zone distinction | Split `__filters`/`__actions` wrapper + divider | Found+fixed in `fn-cf-001/002/003`, `fn-cfo-007`, `fn-data-002` |
| Main content sibling to `app-form-layout` instead of inside it | `#actions` slot ends up scoped to only part of the form — Save looks "orphaned" | Wrap all editable content in **one** `app-form-layout` | Found+fixed in `fn-sys-102` |
| Hardcoding `#1973B5` for primary button color | Doesn't match what `NtsButton`'s active theme actually resolves to | Use `variant="primary"` prop, let the component/theme resolve color | This document, §11.3 |
| Assuming `useErrors()` is already wired because the composable exists | It isn't — 0 usages found; a screen may look validated but silently isn't | Check the actual `.vm.ts`, don't assume | §09.2 |
| `window.alert`/`confirm` | Inconsistent with `screenDialogService` messageId convention | `screenDialogService.*` | Same principle as JSF Article VI |
| Creating a new grid/layout system instead of using `NtsTGrid`/catalog | Duplicate architecture, breaks "one grid system" | Extend `NtsTGrid` if a real capability gap exists | [`ui-research-standard.md`](../../framework/quality/ui-research-standard.md) §9 |

---

## 19 — Design Constitution (Normative, Vue edition)

### Article I — Shell
> Screens SHALL compose a registered content layout via `ScreenLayout` + `@Bean`. Modal children
> SHALL use `ScreenModal` + `ntsModal()`. There is no template-file equivalent to `.xhtml` masters.

### Article II — Zones
> Primary content SHALL reside in the content layout's default slot. Command controls SHALL reside
> in the `#actions` slot, which teleports to `#functions-area`/`#functions-area-bottom` — the same
> DOM convention as the JSF platform. Filter controls and action controls occupying the same visual
> row SHALL be grouped separately (§01.2).

### Article III — Actions
> Primary affirmative actions SHALL use `variant="primary"`. Destructive actions SHALL use
> `variant="danger"` (`#DB4F51`, confirmed). Navigation-out actions SHALL use `nts-button-link`/
> `nts-link-button`. Do not hardcode button colors from memory of the JSF doc — verify against the
> active theme file (§11.3).

### Article IV — Forms
> Labels SHALL use `nts-form-label`. Inputs SHALL use `nts-*-editor` components.

### Article V — Validation
> Screens with real (non-mock) editable data SHALL wire `useErrors()` and gate Save on `isEmpty`.
> Mock/Phase-0 screens are exempt until they graduate to real backend logic.

### Article VI — Feedback
> User notifications SHALL use `screenDialogService`. Loading overlay SHALL use
> `screenLoading.show()` / `hide()` (`withScreenLoading` for Promise pipelines — soft-nav and first
> mount already wrap). `useAjax().loading` MAY disable buttons; screens SHALL NOT invent a second
> full-viewport overlay.

### Article VII — Navigation
> Child flows SHALL use `ntsModal()` with typed `ScreenModal<TParams,TResult>` params/result.

### Article VIII — Reuse
> Before writing new `.vue`/`.vm.ts`, the [`vue-ui-components` catalog](README.md) SHALL be
> checked. There is no domain-specific composite (CCG/KCP) requirement in `uk.fn` — that concept is
> HR/payroll-specific and does not apply.

### Article IX — Grid
> Selectable business lists SHALL use `nts-grid-list`. Rich/editable grids SHALL use `nts-grid`
> (→ `NtsTGrid`). `NtsTGrid` is the single grid system — no parallel grid architecture (see
> [`ui-research-standard.md`](../../framework/quality/ui-research-standard.md) §9).

### Article X — Responsive & A11y
> Not yet corpus-verified for `uk.fn` — treat as an open question, not a settled fact, until
> audited.

### Article XI — Naming & Files
> Artifacts SHALL follow `{module}{number}.{panel}.{vm|style}` naming, one folder per panel —
> confirmed universal in the current 81-screen corpus.

### Article XII — Change control
> New patterns MUST be justified against this document's corpus counts (§00, §16) or a fresh audit
> — not assumed from memory of the JSF original. One-off layout experiments MUST NOT become
> unmarked alternatives to Articles I-III.

---

## Appendix A — Evidence index (key paths)

| Topic | Path |
|---|---|
| Screen shell / function-bar Teleport | `screen-runtime/src/layout/ScreenLayout.vue`, `vue-ui/src/vue/layout/UiFunctionBar.vue` |
| Form/page layout `#actions` slot | `screen-runtime/src/layout/AppFormLayout.vue`, `AppPageLayout.vue` |
| Modal system | `screen-runtime/src/dialog/screen-modal-service.ts`, `screen-runtime/src/mvvm/view-model/screen-modal.ts` |
| Dialog service | `vue-ui/src/vue/dialog/dialog-service.ts`, `register-screen-dialog-service.ts`, `NtsErrorDialog.vue` |
| Validation | `vue-ui/src/vue/errors/useErrors.ts` |
| Ajax/loading | `vue-ui/src/request/composables/useAjax.ts` |
| Buttons | `vue-ui/src/vue/controls/buttons/NtsButton.vue`, `_button.scss`, `_base_color.scss` |
| Grid | `vue-ui/src/vue/grid/NtsGrid.vue`, `vue-ui/src/vue/tgrid/NtsTGrid.vue` |
| Component registry | `vue-ui/src/vue/components/registry.ts` |
| Zoning standard (process) | `13-financial-layout-systems-library.md` (bộ catalog s7) — hạ tầng `.claude/framework/quality/ui-research-standard.md` đã xóa |
| Component catalog (SSOT) | `uk.vue/src/main/webapp/vue-ui/README.md` (trước đây `.claude/fn-sceen/vue-ui-components/README.md`, nay đã xóa) |

## Appendix B — Corpus counters (2026-08-04 snapshot)

```
index.vue / .vm.ts screens         81 / 81
.style.css                         66
app-page-layout                    64
app-form-layout                    29
app-master-detail-layout           15
app-dashboard-layout                7
app-workspace-layout                5
app-inquiry-layout                  3
app-report-layout                   2
app-tabbed-detail-layout            1
app-compare-layout                  1
nts-tab-panel screens              16
nts-accordion screens               1
ntsModal() call sites               3
variant="primary"                   4
variant="danger"                   10
useErrors() call sites              0
ui-notification screens            12
nts-dialog / nts-error-dialog      11
getModel() screens                 84  (includes non-fn demo/catalog pages)
```

## Appendix C — Method limits

1. Corpus scan covered `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/**` only — `uk.com`/`uk.at`
   were **not** rescanned (that's what the original JSF document already covers).
2. §12 (Responsive) and §13 (Accessibility) are explicitly **not** audited — do not treat silence
   as compliance.
3. Button-color deviation (§11.3) was caught by reading `NtsButton.vue` + 2 SCSS files, not by
   rendering the app — a runtime screenshot would be the stronger verification if this becomes
   load-bearing for a real design decision.
4. This document does not interpret business logic, same restriction as the JSF original.
5. Source research for this port: subagent read of `ScreenLayout.vue`, `UiFunctionBar.vue`,
   `AppFormLayout.vue`, `AppPageLayout.vue`, `screen-modal-service.ts`, `screen-modal.ts`,
   `dialog-service.ts`, `register-screen-dialog-service.ts`, `NtsErrorDialog.vue`,
   `useErrors.ts`, `useAjax.ts`, `NtsButton.vue`, `_button.scss`, `_base_color.scss`,
   `_hr-tokens-shared.scss`, `NtsGrid.vue`, `NtsTGrid.vue`, `registry.ts` — 2026-08-04.

---

*End of uk.fn Vue Design Constitution — ported from `UniversalK-UI-Design-Constitution.md` (uk.com/JSF).*
