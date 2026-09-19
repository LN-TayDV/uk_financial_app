# UK_SCREEN_ARCHETYPES

> Derived from UK COM `view/` filenames and cited `index.xhtml` / master templates.  
> **Hypothesis** sections are marked; unmarked claims have file evidence.

---

## Archetype 1 — Application Shell

| Field | Value |
|-------|-------|
| **Name** | Application Shell |
| **Purpose** | Global chrome: header, mega-menu, notification slot, error dialog |
| **UK examples** | `master/base.xhtml`; consumed by `view/cas/001/a/index.xhtml`, `view/cps/010/a/index.xhtml`, `view/cps/018/a/index.xhtml` |
| **Layout hierarchy** | `ui-master-notification` → `ui-master-header` → `ui-master-content` → `ui-portal-menu` → `kiban/ntsErrorDialog` |
| **Required regions** | Header, content insert, portal menu binding, error dialog |
| **Optional regions** | Master notification banner |
| **Command placement** | Not in shell — commands live inside screen `#functions-area` |
| **Nav** | `ui-portal-menu` + `ccg/015/com/portal/portal.js` |
| **Grid/Form/Validation** | Shell only — no business grid |
| **Shared components** | KO bindings: `ui-master-header`, `ui-master-content`, `ui-portal-menu`, `ntsErrorDialog` |

**FN Vue mapping:** `ScreenLayout.vue` → `ui-kiban-layout` + `ui-master-layout` + `HeaderNavigationMenu`.

---

## Archetype 2 — Dialog Shell

| Field | Value |
|-------|-------|
| **Name** | Dialog / Modal Shell |
| **Purpose** | Popup screen without full portal chrome |
| **UK examples** | `master/dialog.xhtml`; `view/cdl/034/c/index.xhtml`, `view/ccg/015/r/index.xhtml`, `view/elm/005/f/index.xhtml` |
| **Layout hierarchy** | `dialog.xhtml` → `base.xhtml` → `#master-content` only |
| **Required regions** | Dialog content insert |
| **Optional regions** | Dialog-local `#functions-area` |
| **Command placement** | Bottom or top of dialog content; `dialogSize` binding common (~269 usages in corpus) |
| **Nav** | None (parent screen retains portal) |
| **Shared components** | `ntsDialog`, `ntsModal` (Vue port) |

**FN Vue mapping:** `ScreenDialog.vue`, `app-shell-dialog`, `use-screen-modal.ts`, `ntsModal()`.

---

## Archetype 3 — Sidebar Workspace

| Field | Value |
|-------|-------|
| **Name** | Sidebar Workspace |
| **Purpose** | Fixed left navigator + main work panel |
| **UK examples** | `master/sidebarpage.xhtml` (template); screens inserting `sidebar` + `sidebar-content` slots |
| **Layout hierarchy** | `#sidebar` table → `#sidebar-area` (`.sidebar-navigator`) + `.sidebar-content` |
| **Required regions** | Sidebar insert, content insert |
| **Optional regions** | `sidebar-head` scripts |
| **Command placement** | Typically in `.sidebar-content` top (`#functions-area`) |
| **Nav** | `ntsSideBar()` jQuery init in template |
| **Shared components** | `nts-sidebar` (Vue), `ntsSideBar` (KO) |

**FN Vue mapping:** `app-workspace-layout` (partial); not widely used in FN screens yet.

---

## Archetype 4 — Functions + Contents Page

| Field | Value |
|-------|-------|
| **Name** | Standard Business Page |
| **Purpose** | Default full-page task screen |
| **UK examples** | `view/cps/010/a/index.xhtml`, `view/cas/001/a/index.xhtml`, `view/elm/004/b/index.xhtml` |
| **Layout hierarchy** | `#functions-area` → `#contents-area` → sections/panels/grids |
| **Required regions** | `#contents-area` |
| **Optional regions** | `#functions-area` (most screens have it) |
| **Command placement** | `#functions-area` top strip; primary = `.proceed`, danger = `.danger`, links = `ntsLinkButton` |
| **Nav** | `ntsLinkButton: { jump: '/view/...' }` for cross-screen |
| **Grid/Form** | Mixed — grids in contents; labels via `ntsFormLabel` (~282 corpus hits) |
| **Validation** | `<com:ValidatorScript>` in `htmlHead` (e.g. `cps/010/a`, `cas/001/a`) |
| **Shared components** | `nts-button`, `ntsGridList`, `ntsSearchBox`, `ntsListBox`, `ntsAccordion` |

**FN Vue mapping:** `app-page-layout` inside `ScreenLayout`; custom toolbar rows when `#functions-area` equivalents are inline (not always `ui-function-bar` slot).

---

## Archetype 5 — Master-Detail (List + Detail)

| Field | Value |
|-------|-------|
| **Name** | Master-Detail |
| **Purpose** | Select entity in list/grid; edit/view detail pane |
| **UK examples** | `view/cas/001/a/index.xhtml` (`#content-left` + detail right); `view/cmm/001/a` (inventory) |
| **Layout hierarchy** | `#functions-area` → `#contents-area` → `#content-left` | `#content-right` (direct split, no outer card) |
| **Required regions** | Master list/grid, detail form/panels |
| **Optional regions** | Search box in master (`ntsSearchBox`), tabs in detail |
| **Command placement** | Global Save/Export in `#functions-area`; selection-scoped actions enabled by KO |
| **Nav** | `goback` link in functions-area (`cas/001/a` line 32–33) |
| **Grid/Form** | `ntsGridList` master; form fields + `ntsPanel` in detail |
| **Shared components** | `ntsGridList`, `ntsSearchBox`, `ntsPanel`, included subviews (`ui:include`) |

**FN Vue mapping:** `app-master-detail-layout` (15 FN screens); `app-inquiry-layout` when search owns the list.

---

## Archetype 6 — Search + Condition Editor

| Field | Value |
|-------|-------|
| **Name** | Search / Inquiry |
| **Purpose** | Build or pick search conditions; results list/grid |
| **UK examples** | `view/cps/010/a/index.xhtml` (fav/default lists + condition builder); `view/cli/001/a` |
| **Layout hierarchy** | `#functions-area` (New/Save/Delete/Copy) → `#contents-area` → `#left-area` lists + `#right-area` condition |
| **Required regions** | Condition area, result/list area |
| **Optional regions** | Accordion sections (`ntsAccordion`) |
| **Command placement** | CRUD on conditions in `#functions-area` |
| **Grid/Form** | `searchConditionSearchBox`, custom editors (`number-range-editor.ts`) |
| **Shared components** | `ntsSearchBox`, `ntsListBox`, `ntsAccordion` |

**FN Vue mapping:** `app-inquiry-layout` (1 FN screen); many others use `app-page-layout` + custom criteria row (`uk-app-criteria-row`).

---

## Archetype 7 — Hub / Task Landing

| Field | Value |
|-------|-------|
| **Name** | Hub Landing |
| **Purpose** | Module entry — grouped task cards with navigation buttons |
| **UK examples** | `view/cps/018/a/index.xhtml` — columns of `.panel.panel-frame` + `.btn-redirect` |
| **Layout hierarchy** | `#contents-area` → flex columns → panels → redirect buttons |
| **Required regions** | Task group panels |
| **Optional regions** | `#functions-area` (commented out in cps018) |
| **Command placement** | In-panel `.btn-redirect` (navigation, not mutation) |
| **Nav** | `click: openCAS001` style handlers → other screens |
| **Shared components** | `panel`, `panel-gray-bg`, caret icons |

**FN Vue mapping:** **Hypothesis:** closest FN analog is `app-dashboard-layout` + `app-dashboard-tile` (HOME-001, SIIF-001) — **not** a 1:1 UK COM pattern; KPI tiles are FN-specific extension.

---

## Archetype 8 — Form Entry (CRUD)

| Field | Value |
|-------|-------|
| **Name** | Form / Master Registration |
| **Purpose** | Create/edit master record with validation |
| **UK examples** | Corpus: 63 `FORM`-tagged screens; exemplar family `cmm/001/a`, `cas/004/a` |
| **Layout hierarchy** | `#functions-area` (`.proceed` Save) → `#contents-area` → label/field rows |
| **Required regions** | Form fields, Save command |
| **Optional regions** | Help text, sub-panels |
| **Command placement** | `.proceed` primary in `#functions-area` |
| **Validation** | `ValidatorScript` + KO constraints |
| **Shared components** | `ntsFormLabel`, editors, `ntsHelpButton` |

**FN Vue mapping:** `app-form-layout` with `#actions` slot (27 FN screens).

---

## Archetype 9 — Wizard (Multi-step)

| Field | Value |
|-------|-------|
| **Name** | Wizard |
| **Purpose** | Sequential steps across one task |
| **UK examples** | `view/wizard/component/*` (34 wizard-tagged screens in inventory) |
| **Layout hierarchy** | Wizard host → step panels |
| **Shared components** | `nts-wizard`, step components under `wizard/component/` |

**FN Vue mapping:** `NtsWizard` available; rarely used in FN financial screens.

---

## Archetype 10 — Tabbed Detail

| Field | Value |
|-------|-------|
| **Name** | Tabbed Detail |
| **Purpose** | One record, multiple facets via tabs |
| **UK examples** | Tabs inside detail panes (inventory ~5+ explicit TAB_PANEL tags; wider usage nested) |
| **Layout hierarchy** | Detail region → `ntsTabPanel` / `.tabs-panel` |
| **Shared components** | `ntsTabPanel`, `tab-rounded` |

**FN Vue mapping:** `nts-tab-panel` in `CFO001_A`, `CFO002_A`; `app-tabbed-detail-layout` (1 FN screen).

---

## Financial-only extensions (product, not UK COM)

These archetypes are **verified in FN product** but have **no direct UK COM equivalent**:

| Archetype | FN layout | Example |
|-----------|-----------|---------|
| KPI Dashboard | `app-dashboard-layout` | `home/001/a`, `siif/001/a` |
| Metric strip + chart | `app-page-layout` + `app-metric-strip-layout` + `nts-chart` | `cf/002/a`, `cfo/001/a` |
| Table‖Chart pair | `uk-app-split--table-chart` CSS (5 screens use `app-pair-layout`) | `cfo/002/a` uses split CSS, not always `app-pair-layout` tag |
| Decision analytics | `app-page-layout` + vertical tabs + modal explain | `cfo/002/a` |

---

## Archetype selection (FN)

See `screen-runtime/src/layout/financial-layout-guide.ts` for the registered content-layout picker (`FINANCIAL_LAYOUT_GUIDE`).

Usage counts in FN `view/**/*.vue` (current tree):

| Layout tag | Count |
|------------|------:|
| `app-page-layout` | 68 |
| `app-form-layout` | 27 |
| `app-master-detail-layout` | 15 |
| `app-metric-strip-layout` | 13 |
| `app-dashboard-layout` | 6 |
| `app-pair-layout` | 5 |
| `app-inquiry-layout` | 1 |
| `app-tabbed-detail-layout` | 1 |

`screen-layout` is applied by `mount-screen.ts`, not declared in screen templates (count 0 in view files).
