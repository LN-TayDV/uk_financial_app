# UK_COMPONENT_TAXONOMY

> Real component names from UK KO bindings (`data-bind="nts*"`) and the FN Vue port (`vue-ui/src/vue/components/registry.ts`, `screen-runtime/src/layout/register-screen-layouts.ts`).

---

## 1. Shell

| UK (KO / Facelets) | FN Vue | Source |
|--------------------|--------|--------|
| `master/base.xhtml` | `ScreenLayout.vue` | COM master / screen-runtime |
| `ui-master-layout` / `vm` | `UiMasterLayout.vue` | registry.ts |
| `ui-kiban-layout` / `kb` | `UiKibanLayout.vue` | registry.ts |
| `ui-master-header` | `UiHeader.vue` | registry.ts |
| `ui-master-content` | `UiContents.vue` | registry.ts |
| `ui-master-notification` | `UiMasterNotification.vue` | registry.ts |
| `ui-portal-menu` | `HeaderNavigationMenu.vue` → `UiHeaderMegaMenu.vue` | screen-runtime + registry |
| `ntsErrorDialog` / `kiban.errorDialogViewModel` | `NtsErrorDialog.vue`, `NtsErrorButton.vue` (`c-error`) | registry.ts |
| `master/dialog.xhtml` | `ScreenDialog.vue`, `NtsDialog.vue`, `NtsModal.vue` | screen-runtime + registry |
| — | `AppShellDialog.vue` | screen-runtime (FN extension) |

---

## 2. Navigation

| UK | FN Vue | Notes |
|----|--------|-------|
| `ui-portal-menu` + `portal.js` | `HeaderNavigationMenu` | POST `webapi/navigation/tree` |
| `ntsLinkButton: { jump: '…' }` | `NtsLinkButton.vue` | Cross-screen URL jumps |
| `goback` class + link button | `NtsLinkButton` with routing | e.g. `cas/001/a` |
| — | `navigateToScreenId()`, `navigateProgramLink()` | screen-runtime soft nav |
| — | `fetch-navigation-tree.ts`, `use-navigation-tree.ts` | FN + COM fallback |

---

## 3. Screen registration (FN only)

| Symbol | Location | Role |
|--------|----------|------|
| `defineScreenRegistration({ path, layout })` | `@common/screen` | Screen metadata |
| `@Bean(REG)` | `screen-bean.decorator.ts` | VM class registration |
| `ScreenModel` | screen-runtime | Base VM with lifecycle |
| `getModel('SCREENID')` | screen-vm-bindings | Template access |
| `mountScreen()` | mount-screen.ts | Bootstrap `#app` |
| `mountBean()` / auto-bootstrap | screen-bean.bootstrap.ts | Entry HTML → Vue |

UK COM equivalent: KO `*.vm.js` + `$(function(){ nts.uk.ui.windows… })` — no `@Bean` pattern.

---

## 4. Layout (content patterns — FN)

Registered in `register-screen-layouts.ts`:

| Tag | Component | Tier |
|-----|-----------|------|
| `screen-layout` | `ScreenLayout.vue` | Shell |
| `app-page-layout` | `AppPageLayout.vue` | Content |
| `app-form-layout` | `AppFormLayout.vue` | Content |
| `app-dashboard-layout` | `AppDashboardLayout.vue` | Content |
| `app-dashboard-tile` | `AppDashboardTile.vue` | Section |
| `app-master-detail-layout` | `AppMasterDetailLayout.vue` | Content |
| `app-inquiry-layout` | `AppInquiryLayout.vue` | Content |
| `app-tabbed-detail-layout` | `AppTabbedDetailLayout.vue` | Content |
| `app-toolbar-layout` | `AppToolbarLayout.vue` | Content |
| `app-workspace-layout` | `AppWorkspaceLayout.vue` | Shell+content |
| `app-split-layout` | `AppSplitLayout.vue` | Content |
| `app-pair-layout` | `AppPairLayout.vue` | Content |
| `app-compare-layout` | `AppCompareLayout.vue` | Content |
| `app-report-layout` | `AppReportLayout.vue` | Content |
| `app-approval-layout` | `AppApprovalLayout.vue` | Content |
| `app-metric-strip-layout` | `AppMetricStripLayout.vue` | Section |
| `app-metric-card` | `AppMetricCard.vue` | Section |

UK COM in-screen structural IDs (no Vue components):

| ID / region | Role |
|-------------|------|
| `#functions-area` | Command strip |
| `#contents-area` | Body |
| `#content-left` / `#content-right` | Master-detail panes |
| `.panel.panel-frame` | Section frame |

---

## 5. Section / Command

| UK | FN Vue |
|----|--------|
| `#functions-area` | `ui-function-bar` slot (`toolbar` / `footer`) in `ScreenLayout` |
| `button.proceed` | `NtsButton` with `variant="primary"` / class `proceed` |
| `button.danger` | `NtsButton` `variant="danger"` |
| `ntsFunctionPanel` | `NtsFunctionPanel.vue` |
| — | `NtsScreenHeader.vue` | FN screen-level actions (export, explain) |
| — | `app-dashboard-tile` | FN dashboard sections |

---

## 6. Input

From `registry.ts` — KO binding names preserved as Vue tags:

| Tag | Component |
|-----|-----------|
| `nts-form-label` | `NtsFormLabel` |
| `nts-text-editor` | `NtsTextEditor` |
| `nts-number-editor` | `NtsNumberEditor` |
| `nts-multiline-editor` | `NtsMultilineEditor` |
| `nts-combo-box` | `NtsComboBox` |
| `nts-date-picker` | `NtsDatePicker` |
| `nts-date-range-picker` | `NtsDateRangePicker` |
| `nts-checkbox` | `NtsCheckbox` |
| `nts-radio-box` / `nts-radio-box-group` | `NtsRadioBox` / `NtsRadioBoxGroup` |
| `nts-search-box` | `NtsSearchBox` |
| `nts-slider` | `NtsSlider` |
| `nts-color-picker` | `NtsColorPicker` |
| `nts-time-editor` | `NtsTimeEditor` |
| `nts-datetime-pair-editor` | `NtsDateTimePairEditor` |

UK CSS classes on wrappers: `.nts-editor-wrapped`, `.ntsControl`, `.nts-input`, `.symbol-right`.

---

## 7. Data display

| UK KO binding | FN Vue | Notes |
|---------------|--------|-------|
| `ntsGridList` | `NtsGridList.vue` | Primary list/grid (~141 corpus) |
| `ntsGrid` / Ignite igGrid | `NtsGrid.vue` | Dense tables |
| `nts-t-grid` / `nts-tgrid` | `NtsTGrid.vue` | Advanced grid |
| `ntsListBox` | `NtsListBox.vue` | Selection lists |
| `ntsTreeView` | `NtsTreeView.vue` | Hierarchy |
| `ntsTreeGridView` | `NtsTreeGridView.vue` | Tree+grid |
| `ntsFixedTable` | `NtsFixedTable.vue` | Fixed layout tables |
| `nts-chart` (rare in COM) | `NtsChart.vue` | ECharts via `load-echarts.ts` |
| — | `app-metric-card` | FN KPI cards |
| HTML `<table class="…">` | Inline tables | e.g. `cfo/001/a` Dupont matrix |

---

## 8. Feedback

| UK | FN Vue |
|----|--------|
| `ntsErrorDialog` | `NtsErrorDialog` |
| `#func-notifier-errors` | `NtsErrorButton` (`c-error`) |
| `ui-notification` (pattern) | `NtsNotification.vue` (`ui-notification`) |
| `ntsHelpButton` | `NtsHelpButton` |
| `ntsUserGuide` | `NtsUserGuide` |
| `ntsDialog` / modal | `NtsModal`, `ScreenDialog`, `app-shell-dialog` |
| — | `screen-loading.ts` | FN loading overlay |

---

## 9. Layout controls (UK panels/tabs)

| Tag | Component |
|-----|-----------|
| `nts-tab-panel` | `NtsTabPanel` |
| `tab-rounded` | `NtsTabRounded` |
| `nts-accordion` | `NtsAccordion` |
| `nts-panel` | `NtsPanel` |
| `widget` / `widget-content` | `NtsWidget` / `NtsWidgetContent` |
| `nts-sidebar` | `NtsSidebar` |
| `nts-wizard` | `NtsWizard` |

---

## 10. CSS / theme layers (FN)

| Layer | Path | Role |
|-------|------|------|
| UK SASS SoT | UniversalK `lib/nittsu/ui/style/sass/` | Original chrome |
| legacy-ref | `vue-ui/src/vue/style/legacy-ref/` | Copied UK sass |
| shims | `vue-ui/src/vue/style/shims/` | Vue host glue |
| theme | `vue-ui/src/vue/style/theme/` | HR/token overrides |
| screen CSS | `view/**/*.style.css` | Per-screen width/layout |

Inventory: `vue-ui/src/vue/style/uk-chrome-inventory.md`.

---

## Naming convention summary

```
UK COM:  {module}{nnn}.{v}.vm.ts + index.xhtml
FN:      {module}{nnn}.{v}.vm.ts + index.vue + @Bean({SCREENID}_REG)
ScreenId: HOME001_A → path home/001/a
```

Global registration surfaces:

- `registerComponents(app)` — vue-ui `nts-*` / `ui-*`
- `registerScreenLayoutComponents(app)` — screen-runtime layouts
- `registerNtsUkGlobals` — `window.nts.uk` legacy interop
