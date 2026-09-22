# Financial Application UI Patterns — Comprehensive Reference

> **Purpose:** Unified catalog of all UI patterns used in financial/banking applications, mapped to UK Vue components.
> **Stack:** Vue 3 + `vue-ui` + `screen-runtime` (UK Monorepo)
> **Last Updated:** 2026-09

---

## Table of Contents

1. [Core Banking Patterns](#1-core-banking-patterns)
2. [Financial Management Patterns](#2-financial-management-patterns)
3. [Workflow & Authorization Patterns](#3-workflow--authorization-patterns)
4. [Analysis & Visualization Patterns](#4-analysis--visualization-patterns)
5. [Customer Management Patterns](#5-customer-management-patterns)
6. [UK Vue Component Mapping](#6-uk-vue-component-mapping)

---

## 1. Core Banking Patterns

### 1.1 Account Management Patterns

#### Account Inquiry Screen
| Property | Value |
|----------|-------|
| **Purpose** | Display account details, balances, and status |
| **Use Case** | Checking savings, current accounts, term deposits |
| **Layout** | `AppPageLayout` with `AppMetricCard` for balances |
| **Key Components** | `NtsTGrid`, `NtsNumberEditor`, `NtsComboBox`, `NtsDatePicker` |
| **UK Vue Pattern** | Master-detail with `AppMasterDetailLayout` |

```vue
<!-- Canonical structure -->
<ScreenLayout>
  <AppPageLayout>
    <!-- Balance summary strip -->
    <AppMetricStripLayout>
      <AppMetricCard v-for="kpi in accountKPIs" />
    </AppMetricStripLayout>
    
    <!-- Account grid -->
    <NtsTGrid :columns="accountColumns" :dataSource="accounts" />
  </AppPageLayout>
</ScreenLayout>
```

#### Account Opening/Registration
| Property | Value |
|----------|-------|
| **Purpose** | Create new bank accounts with product configuration |
| **Use Case** | New account onboarding, product subscription |
| **Layout** | `AppFormLayout` with tabbed sections |
| **Key Components** | `NtsTextEditor`, `NtsComboBox`, `NtsDatePicker`, `NtsCheckbox` |
| **UK Vue Pattern** | Multi-step form with `NtsWizard` for product selection |

#### Account Transfer
| Property | Value |
|----------|-------|
| **Purpose** | Execute internal/external money transfers |
| **Use Case** | Inter-account, cross-bank, international transfers |
| **Layout** | `AppFormLayout` with inline validation |
| **Key Components** | `NtsNumberEditor` (amount), `NtsComboBox` (accounts), `NtsButton` (submit) |
| **UK Vue Pattern** | `useErrors()` for validation, `screenLoading` during processing |

---

### 1.2 Transaction Patterns

#### Transaction Listing/Inquiry
| Property | Value |
|----------|-------|
| **Purpose** | Browse and search transaction history |
| **Use Case** | Account statement, transaction search |
| **Layout** | `AppInquiryLayout` (collapsible criteria + results grid) |
| **Key Components** | `NtsTGrid`, `NtsDateRangePicker`, `NtsComboBox`, `NtsTextEditor` |
| **UK Vue Pattern** | `AppInquiryLayout` with `NtsTGrid` — 3 usages in codebase |

```vue
<ScreenLayout>
  <AppInquiryLayout>
    <template #criteria>
      <!-- Collapsible search panel -->
      <NtsDateRangePicker v-model="dateRange" />
      <NtsComboBox v-model="transactionType" />
      <NtsNumberEditor v-model="minAmount" />
    </template>
    
    <template #results>
      <NtsTGrid :columns="columns" :dataSource="transactions" />
    </template>
  </AppInquiryLayout>
</ScreenLayout>
```

#### Transaction Detail View
| Property | Value |
|----------|-------|
| **Purpose** | Single transaction with full audit trail |
| **Use Case** | Transaction confirmation, dispute details |
| **Layout** | `AppTabbedDetailLayout` (1 record + multiple tabs) |
| **Key Components** | `NtsTabPanel`, `NtsMultilineEditor` (notes), `NtsPanel` (metadata) |
| **UK Vue Pattern** | Tabbed detail with `NtsTabPanel` — 16 usages in codebase |

#### Batch Transaction Processing
| Property | Value |
|----------|-------|
| **Purpose** | Bulk payment, salary disbursement, batch upload |
| **Use Case** | Corporate batch payments, bulk transfers |
| **Layout** | `AppToolbarLayout` with action bar + grid |
| **Key Components** | `NtsTGrid` (editable), `NtsButton`, `NtsFileUpload` |
| **UK Vue Pattern** | Inline editing in `NtsTGrid` with selection checkbox |

---

### 1.3 Payment Patterns

#### Single Payment Entry
| Property | Value |
|----------|-------|
| **Purpose** | Initiate individual payment transactions |
| **Use Case** | Bill payment, remittance, wire transfer |
| **Layout** | `AppFormLayout` |
| **Key Components** | `NtsNumberEditor` (amount with currency), `NtsDatePicker`, `NtsComboBox` |
| **Validation** | `useErrors()` composable for field validation |

#### Payment Queue/Approval
| Property | Value |
|----------|-------|
| **Purpose** | Review and approve pending payments |
| **Use Case** | Treasury approval workflow, batch authorization |
| **Layout** | `AppApprovalLayout` |
| **Key Components** | `NtsTGrid` (queue), `NtsButton` (approve/reject), status badge |
| **UK Vue Pattern** | `AppApprovalLayout` — status badge + meta + actions |

#### Payment Reconciliation
| Property | Value |
|----------|-------|
| **Purpose** | Match incoming/outgoing payments with records |
| **Use Case** | Bank statement matching, auto-reconciliation |
| **Layout** | `AppCompareLayout` (2-pane side-by-side) |
| **Key Components** | `NtsTGrid` (matched pairs), `NtsFixedTable` |
| **UK Vue Pattern** | `AppCompareLayout` for GL vs bank detail comparison |

---

## 2. Financial Management Patterns

### 2.1 Reporting Patterns

#### Financial Statement Viewer
| Property | Value |
|----------|-------|
| **Purpose** | Display Balance Sheet, Income Statement, Cash Flow |
| **Use Case** | Period-end reporting, regulatory filings |
| **Layout** | `AppReportLayout` (print/export toolbar + full-width preview) |
| **Key Components** | `NtsTGrid` (time-series table), `NtsComboBox` (period selector) |
| **UK Vue Pattern** | `AppReportLayout` — 2 usages, export/print actions |

#### Dynamic Report Builder
| Property | Value |
|----------|-------|
| **Purpose** | User-defined report with filters and grouping |
| **Use Case** | Custom financial reports, ad-hoc analysis |
| **Layout** | `AppWorkspaceLayout` (left menu + main work area) |
| **Key Components** | `NtsTreeView` (report tree), `NtsTGrid` (output), `NtsPanel` (filters) |
| **UK Vue Pattern** | `AppWorkspaceLayout` — 5 usages for settings hubs |

#### Report Export/Print
| Property | Value |
|----------|-------|
| **Purpose** | Generate printable or exportable reports |
| **Use Case** | PDF export, Excel download, print preview |
| **Layout** | `AppReportLayout` with toolbar actions |
| **Key Components** | `NtsButton` (export), `NtsPdfPreview` |
| **UK Vue Pattern** | `NtsFileUpload` reversed (download) pattern |

---

### 2.2 Budget Patterns

#### Budget Entry Grid
| Property | Value |
|----------|-------|
| **Purpose** | Input and edit budget amounts per cost center |
| **Use Case** | Annual budgeting, department budget allocation |
| **Layout** | `AppPageLayout` with editable `NtsTGrid` |
| **Key Components** | `NtsTGrid` (inline editing), `NtsNumberEditor`, `NtsComboBox` |
| **UK Vue Pattern** | Matrix editing in grid with `useTGridEditing` |

#### Budget vs Actual Comparison
| Property | Value |
|----------|-------|
| **Purpose** | Compare planned vs realized figures |
| **Use Case** | Budget monitoring, variance analysis |
| **Layout** | `AppCompareLayout` or `NtsTGrid` with comparison columns |
| **Key Components** | `NtsTGrid` (Budget | Actual | Variance columns) |
| **UK Vue Pattern** | Time-series comparison mode in tables |

---

### 2.3 Tax Patterns

#### Tax Calculation Display
| Property | Value |
|----------|-------|
| **Purpose** | Show computed tax liabilities |
| **Use Case** | VAT, corporate income tax, withholding tax |
| **Layout** | `AppFormLayout` with `NtsPanel` sections |
| **Key Components** | `NtsNumberEditor` (computed values), `NtsMultilineEditor` (notes) |
| **UK Vue Pattern** | Read-only computed fields with format functions |

#### Tax Report Filing
| Property | Value |
|----------|-------|
| **Purpose** | Generate and submit tax declarations |
| **Use Case** | Monthly VAT return, annual CIT computation |
| **Layout** | `AppReportLayout` with filing actions |
| **Key Components** | `NtsTGrid`, `NtsButton` (submit), `NtsComboBox` (tax period) |
| **UK Vue Pattern** | Export + confirm workflow |

---

### 2.4 Accounting Patterns

#### Journal Entry
| Property | Value |
|----------|-------|
| **Purpose** | Record double-entry accounting transactions |
| **Use Case** | Manual postings, adjustment entries |
| **Layout** | `AppFormLayout` with line-item grid |
| **Key Components** | `NtsTGrid` (debit/credit lines), `NtsComboBox` (accounts), `NtsNumberEditor` |
| **UK Vue Pattern** | Multi-row entry grid with balance validation |

#### General Ledger Inquiry
| Property | Value |
|----------|-------|
| **Purpose** | Browse account ledger entries |
| **Use Case** | Account analysis, audit trail |
| **Layout** | `AppInquiryLayout` |
| **Key Components** | `NtsTGrid`, `NtsDateRangePicker`, `NtsComboBox` (account filter) |
| **UK Vue Pattern** | Drill-down from trial balance |

#### Trial Balance
| Property | Value |
|----------|-------|
| **Purpose** | List all accounts with debit/credit balances |
| **Use Case** | Period-end closing, audit preparation |
| **Layout** | `AppReportLayout` with summary footer |
| **Key Components** | `NtsTGrid` with `TGridSummaryPane` (totals) |
| **UK Vue Pattern** | Grid footer with column sums |

---

## 3. Workflow & Authorization Patterns

### 3.1 Approval Workflow Patterns

#### Approval Queue
| Property | Value |
|----------|-------|
| **Purpose** | List items pending approval |
| **Use Case** | Payment approval, document sign-off |
| **Layout** | `AppToolbarLayout` (SAP Fiori style: breadcrumb + action bar + grid) |
| **Key Components** | `NtsTGrid`, `NtsButton` (Approve/Reject), status badge |
| **UK Vue Pattern** | `AppToolbarLayout` for review/approval screens |

```vue
<ScreenLayout>
  <AppToolbarLayout>
    <template #breadcrumb>Dashboard / Pending Approvals</template>
    <template #actions>
      <NtsButton variant="primary" @click="approveSelected">
        Approve Selected
      </NtsButton>
    </template>
    
    <NtsTGrid :columns="approvalColumns" :dataSource="pendingItems" />
  </AppToolbarLayout>
</ScreenLayout>
```

#### Approval Detail Screen
| Property | Value |
|----------|-------|
| **Purpose** | Review single item before decision |
| **Use Case** | Payment detail review, document approval |
| **Layout** | `AppApprovalLayout` (status badge + meta + actions + document) |
| **Key Components** | `NtsPanel`, `NtsTGrid` (supporting docs), `NtsButton` (approve/reject) |
| **UK Vue Pattern** | Status badge + metadata + action buttons pattern |

#### Multi-Level Approval
| Property | Value |
|----------|-------|
| **Purpose** | Sequential approval by multiple approvers |
| **Use Case** | Large payment authorization, budget approval |
| **Layout** | `AppTabbedDetailLayout` with approval history tab |
| **Key Components** | `NtsTabPanel`, `NtsTGrid` (approval chain), status tracker |
| **UK Vue Pattern** | Tabbed detail with history timeline |

---

### 3.2 Authorization Patterns

#### Role-Based Access Control
| Property | Value |
|----------|-------|
| **Purpose** | Manage user permissions and roles |
| **Use Case** | System administration, security management |
| **Layout** | `AppWorkspaceLayout` with sidebar menu |
| **Key Components** | `NtsTreeView` (role hierarchy), `NtsTGrid` (permissions matrix) |
| **UK Vue Pattern** | `NtsSwapList` for available ↔ assigned permissions |

#### Delegation Pattern
| Property | Value |
|----------|-------|
| **Purpose** | Temporarily delegate approval authority |
| **Use Case** | Vacation coverage, temporary assignment |
| **Layout** | `AppFormLayout` with date range |
| **Key Components** | `NtsComboBox` (delegatee), `NtsDateRangePicker` (period) |
| **UK Vue Pattern** | Form with effective date range |

---

### 3.3 Document Workflow Patterns

#### Document Attachment
| Property | Value |
|----------|-------|
| **Purpose** | Attach supporting documents to transactions |
| **Use Case** | Invoice attachment, proof of payment |
| **Layout** | `NtsPanel` within form |
| **Key Components** | `NtsMultiFileUpload`, `NtsPdfPreview` |
| **UK Vue Pattern** | File upload with preview |

#### Audit Trail
| Property | Value |
|----------|-------|
| **Purpose** | Track all changes to records |
| **Use Case** | Compliance, dispute resolution |
| **Layout** | `AppTabbedDetailLayout` with History tab |
| **Key Components** | `NtsTGrid` (timestamp, user, action, before/after) |
| **UK Vue Pattern** | Immutable log table |

---

## 4. Analysis & Visualization Patterns

### 4.1 Dashboard Patterns

#### Executive Dashboard
| Property | Value |
|----------|-------|
| **Purpose** | High-level KPIs for executives |
| **Use Case** | CFO dashboard, board reporting |
| **Layout** | `AppDashboardLayout` (Stripe/Grafana style: flat KPI grid) |
| **Key Components** | `AppMetricCard`, `NtsTGrid`, `NtsSvgIcon` |
| **UK Vue Pattern** | `AppDashboardLayout` — 7 usages, KPI strip + charts |

```vue
<ScreenLayout>
  <AppDashboardLayout>
    <!-- KPI Strip -->
    <AppMetricStripLayout>
      <AppMetricCard
        v-for="kpi in dashboardKPIs"
        :label="kpi.label"
        :value="kpi.value"
        :delta="kpi.delta"
        :tone="kpi.tone"
      />
    </AppMetricStripLayout>
    
    <!-- Dashboard Grid -->
    <div class="dashboard-grid">
      <AppDashboardTile v-for="tile in tiles" />
    </div>
  </AppDashboardLayout>
</ScreenLayout>
```

#### Signal Light Indicators
| Property | Value |
|----------|-------|
| **Tone** | **up** (green `#007c58`) | Good/healthy performance |
| | **down** (red `#9b1c1c`) | Bad/risky, needs attention |
| | **warn** (yellow `#c9a227`) | Warning threshold breached |
| | **neutral** | No data or normal state |
| **Use Case** | Liquidity status, covenant compliance |
| **UK Vue Pattern** | `AppMetricCard` with `tone` prop |

#### Alert Center
| Property | Value |
|----------|-------|
| **Purpose** | Prioritized notifications (danger > warn > info) |
| **Use Case** | Risk alerts, deadline reminders |
| **Layout** | `NtsAccordion` with severity icons |
| **Key Components** | `NtsAccordion`, `NtsIcon`, `NtsSvgIcon` |
| **UK Vue Pattern** | Collapsible alert sections by priority |

---

### 4.2 Chart Patterns

| Chart Type | Story | UK Vue Implementation |
|------------|-------|---------------------|
| **Line/Area** | Trend over time (cash flow, revenue) | Chart library with `NtsSvgIcon` fallback |
| **Bar (grouped/stacked)** | Category comparison (CFO/CFI/CFF) | `NtsTGrid` with sparkline or external chart |
| **Stacked bar** | Capital structure (Debt/Equity) | Dashboard tile with embedded chart |
| **Gauge/Threshold** | Single metric with threshold (Altman Z, D/E) | `AppMetricCard` with tone indicator |
| **Pie/Donut** | Category breakdown (< 6 categories) | Dashboard tile |
| **Multi-line** | Scenario comparison (NPV by rate) | `AppPairLayout` (Table + Chart 50/50) |

#### Chart Type Selection Matrix

| Data Story | Recommended | Avoid |
|------------|-------------|-------|
| Trend over time | Line/area chart | Pie over time |
| Category comparison | Bar chart (grouped/stacked) | 3D bar |
| Capital structure | Stacked bar or 2 numbers | Donut if only 2 parts |
| Threshold warning | Gauge/threshold marker | Complex chart for single number |
| Scenario comparison | Multi-line or table | Radar chart |

---

### 4.3 Time-Series Table Patterns

#### Analysis Modes

| Mode | Label | Behavior |
|------|-------|---------|
| `SINGLE` | Single period | 1 value column + components |
| `COMPARE_2` | Compare 2 periods | Period A · B · Delta · Delta% |
| `RANGE` | Period range | Each period as a column (default for CFO/APAR) |
| `YOY` | Year-over-year | Period · Prior Year · Delta · Delta% |
| `TTM` | Trailing 12 months | Rolling 12M metric |
| `MATRIX_METRIC` | Metric × Period | Rows=metrics, columns=periods |

#### Standard Time-Series Table Columns

| Column | Content |
|--------|---------|
| Period value | Formatted number |
| Delta vs prior | Absolute + percentage |
| Year-over-year | Comparison columns |
| CAGR | For RANGE with 3+ periods |
| TTM | For monthly grain |
| CERT badge | Draft/Certified per period |
| Source link | DATA version |

---

### 4.4 Reconciliation Patterns

#### Bank Reconciliation
| Property | Value |
|----------|-------|
| **Purpose** | Match bank statement with GL entries |
| **Layout** | `AppCompareLayout` (2-pane side-by-side) |
| **Key Components** | `NtsTGrid` (bank), `NtsTGrid` (GL), matching indicators |
| **UK Vue Pattern** | `AppCompareLayout` — VS Code style split view |

#### Account Matching
| Property | Value |
|----------|-------|
| **Purpose** | Auto-match transactions with exceptions |
| **Layout** | `AppPageLayout` with match/exception grids |
| **Key Components** | `NtsTGrid` with status column, `NtsCheckbox` for bulk actions |
| **UK Vue Pattern** | Inline selection with match button |

---

### 4.5 Forecasting Patterns

#### Cash Flow Forecast
| Property | Value |
|----------|-------|
| **Purpose** | Project future cash positions |
| **Use Case** | Liquidity planning, treasury management |
| **Layout** | `AppPairLayout` (Table + Chart 50/50) |
| **Key Components** | `NtsTGrid` (forecast table), chart component |
| **UK Vue Pattern** | CFO analysis screens pattern |

#### Scenario Analysis
| Property | Value |
|----------|-------|
| **Purpose** | Compare outcomes under different assumptions |
| **Use Case** | Sensitivity analysis, what-if planning |
| **Layout** | `NtsTabPanel` (scenarios) or `NtsTGrid` (multi-scenario table) |
| **Key Components** | `NtsNumberEditor` (assumptions), `NtsTGrid` (results) |
| **UK Vue Pattern** | Tabbed scenarios or column-per-scenario |

---

## 5. Customer Management Patterns

### 5.1 Customer Inquiry

#### Customer Profile
| Property | Value |
|----------|-------|
| **Purpose** | Display customer information and relationships |
| **Use Case** | Customer lookup, relationship view |
| **Layout** | `AppTabbedDetailLayout` |
| **Key Components** | `NtsPanel` (basic info), `NtsTGrid` (accounts), `NtsTabPanel` |
| **UK Vue Pattern** | Tabbed detail with multiple data grids |

#### Customer Search
| Property | Value |
|----------|-------|
| **Purpose** | Find customers by various criteria |
| **Use Case** | Customer lookup, duplicate detection |
| **Layout** | `AppInquiryLayout` |
| **Key Components** | `NtsTextEditor`, `NtsComboBox`, `NtsTGrid` (results) |
| **UK Vue Pattern** | `AppInquiryLayout` with type-ahead search |

---

### 5.2 Relationship Management

#### Account Relationships
| Property | Value |
|----------|-------|
| **Purpose** | Manage linked accounts (parent-child, group) |
| **Use Case** | Corporate group, joint accounts |
| **Layout** | `AppMasterDetailLayout` (tree + detail) |
| **Key Components** | `NtsTreeView`, `NtsTGrid`, `NtsPanel` |
| **UK Vue Pattern** | Tree grid for hierarchy |

#### Customer Segmentation
| Property | Value |
|----------|-------|
| **Purpose** | Categorize customers for analysis |
| **Use Case** | Marketing, risk tiering |
| **Layout** | `AppPageLayout` with segment grid |
| **Key Components** | `NtsTGrid`, `NtsColorPicker` (segment colors) |
| **UK Vue Pattern** | Grid with color indicators |

---

## 6. UK Vue Component Mapping

### 6.1 Screen Layout Components

| Pattern | Component | Usage Count | Use Case |
|---------|-----------|-------------|----------|
| Standard page | `app-page-layout` | 64 | Default inquiry, data entry |
| Form page | `app-form-layout` | 29 | Registration, settings, save actions |
| Master-detail | `app-master-detail-layout` | 15 | List + detail view |
| Dashboard | `app-dashboard-layout` | 7 | KPI grids, home screens |
| Workspace | `app-workspace-layout` | 5 | Settings hub, component catalog |
| Inquiry | `app-inquiry-layout` | 3 | Search + results |
| Report | `app-report-layout` | 2 | Print/export screens |
| Toolbar | `app-toolbar-layout` | — | SAP Fiori style approval |
| Approval | `app-approval-layout` | — | Approval workflows |
| Compare | `app-compare-layout` | 1 | Reconciliation |
| Tabbed detail | `app-tabbed-detail-layout` | 1 | Tabbed record view |
| Metric strip | `app-metric-strip-layout` | — | KPI strip above content |
| Metric card | `app-metric-card` | — | Single KPI tile |
| Dashboard tile | `app-dashboard-tile` | — | Free-form dashboard cell |
| Pair | `app-pair-layout` | — | Table + Chart 50/50 |
| Split | `app-split-layout` | — | 2-pane resizable |

### 6.2 Form Controls

| Pattern | Component | Props | Financial Use |
|---------|-----------|-------|--------------|
| Text input | `nts-text-editor` | `modelValue, constraint, enable` | Account numbers, descriptions |
| Number editor | `nts-number-editor` | `min, max, decimallength, symbolChar` | **All money/amount fields** |
| Date picker | `nts-date-picker` | `type: date/week/yearmonth/fiscalYear` | Transaction dates |
| Date range | `nts-date-range-picker` | `modelValue, maxRange` | Period queries |
| Combo box | `nts-combo-box` | `options, columns, editable` | All dropdowns |
| Checkbox | `nts-checkbox` | `modelValue, text, readonly` | Boolean flags |
| Radio group | `nts-radio-box-group` | `options, direction` | Single choice |
| Multiline | `nts-multiline-editor` | `modelValue, rows` | Notes, memos |
| Form label | `nts-form-label` | `html, text, required` | Field labels |

### 6.3 Buttons

| Pattern | Variant | Use |
|---------|---------|-----|
| `nts-button` | `default` | Secondary actions |
| `nts-button` | `primary` | Main submit/save |
| `nts-button` | `danger` | Destructive actions |
| `nts-button-link` | — | **Save convention for settings** |
| `nts-button-functional` | — | Dropdown menu actions |
| `nts-link-button` | — | Navigation links |
| `nts-switch-button` | — | Toggle settings |
| `nts-up-down` | — | Reorder/sort |

### 6.4 Data Display

| Pattern | Component | Use |
|---------|-----------|-----|
| Data grid | `nts-t-grid` | **Primary table — all FN screens** |
| Grid legacy | `nts-grid` | Wrapper for igGrid |
| Fixed table | `nts-fixed-table` | Static sticky tables |
| Tree view | `nts-tree-view` | Hierarchical display |
| Tree grid | `nts-tree-grid-view` | Tree with columns |
| List box | `nts-list-box` | Long scrollable lists |
| Swap list | `nts-swap-list` | Available ↔ selected |

### 6.5 Containers

| Pattern | Component | Use |
|---------|-----------|-----|
| Accordion | `nts-accordion` | Collapsible sections |
| Tab panel | `nts-tab-panel` | Tabbed content |
| Tab rounded | `nts-tab-rounded` | Pill-style tabs |
| Panel | `nts-panel` | Collapsible side panel |
| Sidebar | `nts-sidebar` | Multi-tab sidebar |
| Wizard | `nts-wizard` | Multi-step workflow |
| Let | `nts-let` | Slot variable injection |

### 6.6 Dialogs & Feedback

| Pattern | Component | Use |
|---------|-----------|-----|
| Dialog | `nts-dialog` | General modal |
| Modal | `nts-modal` | Large fixed modal |
| Error dialog | `nts-error-dialog` | Validation errors |
| Error button | `nts-error-button` | Error count indicator |
| Notification | `nts-notification` | Dismissible banner |
| File upload | `nts-file-upload` | Single file |
| Multi upload | `nts-multi-file-upload` | Multiple files |
| PDF preview | `nts-pdf-preview` | Document viewer |

### 6.7 TGrid Cell Renderers

| Pattern | Component | Use |
|---------|-----------|-----|
| Image cell | `t-grid-image-cell` | Thumbnail display |
| Link label | `t-grid-link-label` | Clickable links |
| Button cell | `t-grid-m-button` | Inline buttons |
| Combo cell | `t-grid-m-combo` | Inline dropdowns |
| Switch cell | `t-grid-switch-buttons` | Inline toggles |
| Refer cell | `t-grid-refer-cell` | Reference picker |
| Summary pane | `t-grid-summary-pane` | Footer totals row |
| Filter popup | `t-grid-filter-popup` | Column filter |

---

## 7. Design Constraints & Rules

### 7.1 Component Selection Rules (P0)

| Data Type | Must Use | Never Use |
|-----------|----------|-----------|
| Numbers/money | `nts-number-editor` | Raw text input |
| Dates | `nts-date-picker` / `nts-date-range-picker` | HTML date input |
| Dropdowns | `nts-combo-box` | HTML `<select>` |
| Labels | `nts-form-label` | HTML `<label>` |
| Data tables | `nts-t-grid` | `<table>` with `v-for` |
| Trees | `nts-tree-view` / `nts-tree-grid-view` | Recursive `v-for` |

### 7.2 Layout Rules

1. **2-tier architecture:** `ScreenLayout` (shell) + content layout
2. **Commands zone:** Actions in `#actions` slot → Teleport to `#functions-area`
3. **Save button:** Use `nts-button-link` (not `nts-button`)
4. **KPI cards:** 3 parts (label, value, delta) + tone indicator

### 7.3 KPI Tone Colors (SSOT)

| Tone | Meaning | Border-left | Delta Color |
|------|---------|------------|-------------|
| `up` | Good/healthy | `#007c58` | Green |
| `down` | Bad/risky | `#9b1c1c` | Red |
| `warn` | Warning | `#c9a227` | `#7a5a00` |
| `neutral` | No data | Default | Gray muted |

---

## 8. Source Files Reference

| Category | Key Files |
|----------|-----------|
| Screen layouts | `uk.vue/src/main/webapp/screen-runtime/src/layout/*.vue` |
| Form controls | `uk.vue/src/main/webapp/vue-ui/src/vue/controls/forms/*.vue` |
| Buttons | `uk.vue/src/main/webapp/vue-ui/src/vue/controls/buttons/*.vue` |
| Grids | `uk.vue/src/main/webapp/vue-ui/src/vue/grid/*.vue` |
| TGrid | `uk.vue/src/main/webapp/vue-ui/src/vue/tgrid/*.vue` |
| Dialogs | `uk.vue/src/main/webapp/vue-ui/src/vue/dialog/*.vue` |
| Layout containers | `uk.vue/src/main/webapp/vue-ui/src/vue/controls/layout/*.vue` |
| App shell | `uk.vue/src/main/webapp/vue-ui/src/vue/layout/*.vue` |
| Formatting | `uk.vue/src/main/webapp/screen-runtime/src/format/fmt.ts` |
| Design tokens | `uk.vue/src/main/webapp/vue-ui/src/vue/style/app-layout-patterns.scss` |
| Component registry | `uk.vue/src/main/webapp/vue-ui/src/vue/components/registry.ts` |
| Layout registry | `uk.vue/src/main/webapp/screen-runtime/src/layout/register-screen-layouts.ts` |

---

## Appendix A: Pattern → Screen Examples

| Pattern | Example Screen |
|---------|----------------|
| Account Inquiry | `fn-cus-001` (Customer accounts) |
| Transaction Listing | `fn-cf-001` (Cash flow transactions) |
| Payment Queue | `fn-pay-001` (Payment approval) |
| Financial Statement | `fn-cfo-001` (CFO analysis) |
| Budget Entry | `fn-budget-001` (Budget grid) |
| Tax Calculation | `fn-tax-001` (Corporate tax) |
| Dashboard | `fov001/a` (Home dashboard) |
| Reconciliation | `fn-rec-001` (Bank reconciliation) |
| Approval Queue | `fn-approval-001` (Payment approval) |
| Journal Entry | `fn-gl-001` (Journal entry) |

---

*Document generated from UK Vue financial application codebase analysis*
*Related: [UK Vue Design Constitution](./vue-ui-components/09-uk-fn-vue-design-constitution.md), [Dashboard Patterns](./vue-ui-components/07-financial-dashboard-visual-patterns.md), [Component Catalog](./vue-ui-components/README.md)*
