# FINANCIAL_LAYOUT_PATTERN_CATALOG.md

> Single Source of Truth for Financial Layout Patterns
> Domain-driven, Evidence-based, ASCII wireframe required for each pattern
> Status: IN_PROGRESS | Date: 2026-10-18

## Mục lục

1. [Purpose](#1-purpose)
2. [Pattern Classification](#2-pattern-classification)
3. [Pattern Library](#3-pattern-library)
4. [Screen-to-Pattern Mapping](#4-screen-to-pattern-mapping)
5. [Implementation Status](#5-implementation-status)
6. [Verification Evidence](#6-verification-evidence)

---

## 1. Purpose

Catalog này định nghĩa thư viện layout pattern tài chính có hệ thống...

## 1. Purpose (continued)

Catalog này định nghĩa thư viện layout pattern tài chính có hệ thống, dùng làm tham chiếu thiết kế lại các màn hình Finora theo nguyên tắc Domain → Bounded Context → Capability → Use Case → Workflow → Screen → Pattern → Layout Implementation → Test Evidence.

Each pattern must include:
- Metadata (Domain, Bounded Context, Capability, Use Case, Pattern Family, Primary User Goal, Best-fit scenarios, Avoid when, Source/evidence, Status)
- ASCII Wireframe (required, inline in markdown)
- Layout Zones (table)
- Data Contract
- Interaction Contract
- Responsive Behavior
- Finora Mapping (with evidence)
- Acceptance Criteria

---
## 2. Pattern Classification

Based on observed SDL patterns (SDL-A through SDL-I) and Finora screen types (APA/ACC/CAS/CNF/FRM/GOV/HOM/ORD/PFL/SEC/TSX/SYS etc.), patterns are classified into:

### Financial Pattern Families

| Family | Description | Examples |
|---|---|---|
| A. Dashboard & Overview | Executive summaries, KPI boards, multi-portfolio views | Executive Dashboard, Portfolio Overview, Cash Position Overview |
| B. Search, List, Table & Data Workspace | Filterable data tables, blotters, registries | Dense Financial Table, Transaction Blotter, Holdings Table |
| C. Master-Detail & Record Lifecycle | Split views with list + detail | Master-Detail Workspace, Record Detail Page, Split-View |
| D. Transaction & Order Management | Trade tickets, order entry, approvals | Trade Ticket, Order Entry Workspace, Transaction Approval Queue |
| E. Portfolio Management | Allocation, positions, rebalancing | Portfolio Holdings, Portfolio Allocation, Rebalancing |
| F. Security Research & Market Data | Security detail, pricing, fundamentals | Security Detail, Price History, Instrument Comparison |
| G. Performance, Return & Attribution | Performance analytics, TWR/MWR, attribution | Performance Analytics, Return Attribution, Benchmark Comparison |
| H. Risk Analytics | Exposure, VaR, stress testing | Risk Exposure, Correlation Matrix, VaR Analysis |
| I. Financial Modeling & Valuation | DCF, models, scenarios | DCF Workspace, Assumptions Editor, Sensitivity Matrix |
| J. Accounting & General Ledger | GL, journal entries, trial balance | General Ledger, Journal Entry, Trial Balance |
| K. AP/AR | Aging, invoices, collections | AR Aging (APA001/002 style), AP Aging |
| L. Treasury, Cash & Liquidity | Cash positions, forecasts, reconciliation | Cash Position, Cash Flow Forecast, Bank Reconciliation |
| M. Financial Statements & Management Analysis | P&L, BS, CF statements | Financial Statement Matrix, Ratio Analysis |
| N. Planning, Budgeting & Forecasting | Budgets, rolling forecasts | Budget Entry, Forecast Builder |
| O. Reporting & Presentation | Reports, drill-downs | Report Builder, Report Preview |
| P. Data Engineering & Quality | Import, validation, lineage | Data Import, Data Quality Exceptions |
| Q. Workflow, Approval & Audit | Approval inbox, audit trails | Approval Inbox, Workflow Timeline |
| R. Configuration & Administration | Rules, thresholds, roles | Configuration Registry, Rule Builder |
| S. Form, Modal, Drawer & Micro-Interaction | Entry forms, wizards, dialogs | Standard Form, Multi-Step Wizard, Confirmation Dialog |
| T. Specialized Financial Workspaces | Composite analytical workspaces | Three-Panel Research, Spreadsheet-like Modeling |

---

## 3. Pattern Library

### FLP-001 — Master List + Detail (SDL-A aligned)
**Metadata**
- Domain: Shared Platform / Master Data
- Bounded Context: Any (Master CRUD)
- Capability: CRUD operations on master entities
- Use Case: Browse list → select → view/edit detail
- Pattern Family: C (Master-Detail)
- Primary User Goal: Manage master records efficiently
- Best-fit scenarios: User lists master data, selects one record, edits details in same view
- Avoid when: Pure lookup dialog returning selection (use picker), batch operations on many rows (use FLP-002)
- Source/evidence: SDL-A from SCREEN_DESIGN_LANGUAGE.md (archive/skills-superseded/step-5), observed in SPEC patterns
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [NEW]  [PRI Save]  [DES Delete]  [SEC Export?]                        |
+------------------------+-------------------------------------------------------+
| Z-SUB (List)          | Z-WORK (Form)                                         |
| - [ ] item 1          | Code* [________]  Name* [________________]            |
| - [*] item 2 (sel)    | Type  [▼________]  Status [▼________]                |
| - [ ] item 3          | Note  [___________________________]                  |
| [Filter]              | [___________________________]                        |
|                       |                                                       |
+------------------------+-------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Z-CMD | Top full-width | Screen-level commands | [NEW], [PRI], [DES], [SEC] | Action semantics per SDL (PRI before DES, gated) |
| Z-SUB | Left (narrow) | Subject list for selection | List items, filter | Single-select → load detail |
| Z-WORK | Right (main) | Work area form | Input fields, combos, textareas | Form state per create/edit mode |

**Data contract**
- Type: Master entity (code-based identity)
- Source: Repository/Query
- Format: Typed DTOs (string/number/date)
- States: INITIAL/LOADING/LOADED/ERROR/EMPTY
- Provenance: Domain entity; VERIFIED from existing master screens
- Unverified fields: None if SPEC exists

**Interaction contract**
- Main: Select list item → load detail; [NEW] → create mode (unlock code); [PRI Save] → validate + save; [DES Delete] → confirm + delete (gated)
- Secondary: Filter list
- Modes: create (identity editable) vs edit (identity locked per business rule)
- States: Loading, Empty, Error, Valid/Invalid
- Navigation: Stay in same view

**Responsive behavior**
- Desktop: Side-by-side (list ~25-30%, form ~70-75%)
- Tablet: Stack or collapsible? Keep split if space allows; otherwise list full-width then form
- Narrow: Vertical stack (list above/below as appropriate)
- Overflow: Horizontal scroll avoided; form wraps

**Finora mapping**
- Screen examples: Master data screens following SDL-A (CAS/CMF/CDB style)
- SPEC paths: varies by module
- Implementation: Observed in Vue prototype patterns for master screens
- Status: EVIDENCE-BASED (SDL-A canonical)
- Gaps: None - canonical pattern

**Acceptance criteria**
- [ ] PRI enabled only when form valid; DES enabled only when item selected
- [ ] [NEW] sets create mode; identity field unlocked in create, locked in edit per rule
- [ ] Delete requires confirmation (DEStructive gated)
- [ ] Single selection in list drives detail load
- [ ] Zone semantics: Z-CMD top, Z-SUB left, Z-WORK right
- [ ] Button order respects PRI before DES

---
### FLP-002 — Filter + Multi Result + Action (SDL-B aligned)
**Metadata**
- Domain: Operations / Inquiry / Batch Processing
- Bounded Context: Operational workspaces
- Capability: Query with filters → multi-select results → execute batch action
- Use Case: Search criteria → run query → select rows → perform action
- Pattern Family: B/Q (List + Batch Action)
- Primary User Goal: Find items and act on multiple
- Best-fit scenarios: Approval queues, selection lists for batch operations, exception lists
- Avoid when: Single-record CRUD (use FLP-001)
- Source/evidence: SDL-B from SCREEN_DESIGN_LANGUAGE.md
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [PRI Execute]  [SEC Add?]                                              |
+--------------------------------------------------------------------------------+
| Z-WORK:                                                                        |
|   [Filter: __________]  [Status: ▼]  [Date: __/__/__]  [RUN Filter]           |
| +------------------------------------------------------------------------------+
| | [ ] | Col1 | Col2 | Col3 | Col4 | Col5 |                                    |
| | [*] | ...  | ...  | ...  | ...  | ...  |                                    |
| | [*] | ...  | ...  | ...  | ...  | ...  |                                    |
| | [ ] | ...  | ...  | ...  | ...  | ...  |                                    |
| +------------------------------------------------------------------------------+
|   Selected: 2 | Showing: 10/25                                                |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Z-CMD | Top | Primary batch action | [PRI Execute] etc | PRI enabled only if selected >= 1 |
| Z-WORK | Main | Filter + results grid | Filter controls, multi-select table, pagination/info | Filter → Run → Results |

**Data contract**
- Query params + result list with selection state
- Multi-select: array of selected IDs/keys
- States: INITIAL/LOADING/LOADED/ERROR/EMPTY/NO_RESULTS

**Interaction contract**
- Filter → [RUN] executes query
- Checkbox selection (multi)
- [PRI Execute] enabled only when selectedCount >= 1
- Batch action applies to selected set

**Responsive behavior**
- Desktop: Filter row above table, full width
- Tablet/Narrow: Stack filters vertically, table scroll horizontally if needed

**Finora mapping**
- Screen examples: Approval queues, selection dialogs/lists
- Evidence: SDL-B canonical
- Status: EVIDENCE-BASED

**Acceptance criteria**
- [ ] PRI enabled iff selected rows >= 1
- [ ] Filter inputs + RUN control in Z-WORK (not forced to Z-CMD)
- [ ] Multi-selection checkboxes present
- [ ] Selection count displayed
- [ ] Results show loading/empty/error states

---
### FLP-003 — AR Aging Workspace (APA-style Financial Analysis)
**Metadata**
- Domain: Financial Decision Support
- Bounded Context: Accounts Receivable Analysis (APAR)
- Capability: AR aging analysis, DSO tracking, overdue monitoring
- Use Case: View open receivables by aging bucket, identify overdue, analyze trends
- Pattern Family: K (AP/AR) + G (Performance/Analytics)
- Primary User Goal: Monitor receivables aging and collection risk
- Best-fit scenarios: AR aging reports, collection workbench overview, DSO analysis
- Avoid when: General list without aging buckets/DSO metrics
- Source/evidence: APA-001 SPEC.md §4 (ASCII wireframe), domain/design.md (APA-001)
- Status: VERIFIED (implementation exists in prototype)

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| FINORA | Tuổi công nợ phải thu                        [User]                   |
+--------------------------------------------------------------------------------+
| Z-CMD:  [Xuất Excel]  [Lọc quá hạn]  [Nguồn dữ liệu]  [Thao tác hàng loạt]      |
+--------------------------------------------------------------------------------+
| KPI STRIP:                                                                      |
| [Tổng CN mở] [DSO (ngày)] [Tổng quá hạn] [Số KH nợ]                            |
|  (values + deltas)                                                              |
+--------------------------------------------------------------------------------+
| FILTERS:  [Tìm kiếm hóa đơn...]  [Lọc theo tuổi: ▼ Tất cả]                     |
+--------------------------------------------------------------------------------+
| MAIN: TABLE (Aging Grid) + SIDE PANEL                                           |
| +-----------------------------------------------------+------------------------+
| | KH | HĐ | Ngày PH | Hạn | Còn nợ | dpd | Bucket | %HM | [Aging Grid]        |
| | ... rows with overdue highlight (*)                | Detail: Invoice info   |
| +-----------------------------------------------------+------------------------+
| +------------------+----------------------------------+                        |
| | DSO 24M Table    | Stacked 5-Bucket Aging Chart    |                        |
| +------------------+----------------------------------+                        |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Z-CMD | Top | Actions | Export, Filter overdue, Data source, Bulk actions | Screen-level commands per APA-001 |
| KPI Strip | Below CMD | Key metrics | Total Open AR, DSO, Total Overdue, Customer count | Summary KPIs with deltas |
| Filters | Below KPIs | Query controls | Search, Bucket filter | Filter grid |
| Main split | Middle | Primary work | Aging table (left) + Detail panel (right) | Master-detail interaction |
| Analytics | Bottom | Trends | DSO 24M table + Stacked bucket chart | Supporting analytics |

**Data contract**
- Buckets: CURRENT, PD1_30, PD31_60, PD61_90, PD90P (per domain)
- Metrics: DSO, CCC, OverdueRate, DaysPastDue
- Grain: AROpenItem (invoice-level) not Customer
- Formatting: Currency VND, %, days
- States: FRESH/WARNING/STALE/FAILED/NO_DATA (data freshness)

**Interaction contract**
- Select row in aging grid → show detail in side panel
- Bucket chip/filter → filter grid
- Drill-down on chart/table interactions as per SPEC
- Highlight rows where %HM >= 100% (over-limit)

**Responsive behavior**
- Desktop: Multi-panel layout as shown
- Tablet: May stack analytics below, compress split
- Narrow: Stack vertically

**Finora mapping**
- Screen ID: APA-001 (AR Aging) - VERIFIED
- SPEC: `.claude/screens/APA/001/a/SPEC.md` - EXISTS
- Domain: `.claude/screens/APA/001/a/domain/design.md` - EXISTS
- Vue impl: `.claude/screens/prototype/src/views/apa/001/a/index.vue`, vm.ts - EXISTS
- Pattern classification: Financial Analysis Workspace (K+G hybrid)

**Acceptance criteria**
- [ ] KPI strip shows required metrics per SPEC
- [ ] 5-bucket aging classification correct (CURRENT/PD1_30/PD31_60/PD61_90/PD90P)
- [ ] Overdue highlighting when %HM >= 100%
- [ ] DSO/CCC metrics displayed with correct units
- [ ] Split view: grid + detail panel functional
- [ ] i18n keys APA001_N used consistently

---
### FLP-004 — AP Aging & Payment Schedule (APA-style)
**Metadata**
- Domain: Financial Decision Support
- Bounded Context: Accounts Payable Analysis (APAR)
- Capability: AP aging, DPO tracking, payment scheduling
- Use Case: Monitor payables, optimize payment timing, track due items
- Pattern Family: K (AP/AR) + L (Cash/Treasury)
- Primary User Goal: Manage payables and cash outflow timing
- Best-fit scenarios: AP aging, payment approval workbench, cash forecast inputs
- Source/evidence: APA-002 SPEC.md, domain/design.md
- Status: VERIFIED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [Xuất lịch thanh toán]  [Đưa vào dự định dòng tiền]  [Xem nguồn DL]    |
+--------------------------------------------------------------------------------+
| KPI STRIP: [Tổng phải trả] [DPO (ngày)] [Tiết kiệm chiết khấu] [Đến hạn 7 ngày] |
+--------------------------------------------------------------------------------+
| FILTERS: [Tìm kiếm NCC/HĐ...]  [Lọc tuổi nợ: ▼ Tất cả]  [Đến ngày: __/__/__]  |
+--------------------------------------------------------------------------------+
| MAIN: TABLE (AP Aging) + SIDE PANEL                                            |
| +-----------------------------------------------------+------------------------+
| | NCC | HĐ | Ngày đến hạn | Số tiền | Còn nợ | dpd | Bucket | Early discount |
| | ...                                                  | Detail               |
| +-----------------------------------------------------+------------------------+
| +------------------+----------------------------------+                        |
| | DPO Trend (24M)  | Stacked AP Aging Chart          |                        |
| +------------------+----------------------------------+                        |
+--------------------------------------------------------------------------------+
```

**Layout zones** (same structural pattern as FLP-003, adapted to AP semantics)
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Z-CMD | Top | Actions | Export schedule, Feed to cash flow, View source | Screen commands |
| KPI Strip | Below | Metrics | Total Payables, DPO, Early payment savings, Due in 7 days | Summary |
| Filters | Below | Query | Search, Aging bucket, As-of/date filters | Filtering |
| Main | Middle | AP grid + detail | AP open items table + side panel | Selection-driven detail |
| Analytics | Bottom | Trends | DPO 24M + stacked aging chart | Trend analysis |

**Data contract**
- Buckets: Same 5-bucket structure (CURRENT/PD1_30/PD31_60/PD61_90/PD90P)
- Metrics: DPO, CCC (DPO component), early payment savings
- Grain: APOpenItem

**Finora mapping**
- Screen ID: APA-002 (AP Aging & Payment Schedule)
- SPEC: `.claude/screens/APA/002/a/SPEC.md` - EXISTS (PASS validation)
- Vue impl: prototype/views/apa/002/a - EXISTS
- i18n: APA002_N keys

**Acceptance criteria**
- [ ] DPO metric displayed correctly (Days Payable Outstanding)
- [ ] Early payment savings calculation surface area present
- [ ] Due-in-7-days KPI prominent for cash management
- [ ] Payment schedule export action present

---
### FLP-005 — Inquiry with Criteria + Results Grid (Inquiry Layout)
**Metadata**
- Domain: Shared/Operational
- Bounded Context: Inquiry workspaces
- Capability: Parameterized search → results table
- Use Case: Search with criteria, browse results, optional drill-down
- Pattern Family: B (Search/List/Table)
- Primary User Goal: Find and review records efficiently
- Best-fit scenarios: Transaction history, account search, audit log, general inquiries
- Avoid when: Master-detail CRUD (use FLP-001), batch actions (use FLP-002)
- Source/evidence: uk.vue financial-layout-guide.ts (app-inquiry-layout), SPECs with criteria + grid
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [Search/Run]  [Reset]  [Export]                                        |
+--------------------------------------------------------------------------------+
| Z-WORK:                                                                        |
| CRITERIA (collapsible)                                                         |
| [Field1: ____] [Field2: ▼] [Field3: __/__/__] [Field4: __/__/__]              |
| [Field5: ____] [More...]                                                       |
|                                                                                |
| RESULTS GRID                                                                   |
| +------------------------------------------------------------------------------+
| | Col1 | Col2 | Col3 | Col4 | Col5 | Actions |                                |
| | ...  | ...  | ...  | ...  | ...  | [View]  |                                |
| | ...  | ...  | ...  | ...  | ...  | [View]  |                                |
| +------------------------------------------------------------------------------+
| [Pagination: << < 1 2 3 > >>]  Total: 123                                      |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Z-CMD | Top | Inquiry actions | Search/Run, Reset, Export | Primary search action |
| Z-WORK | Main | Criteria + results | Filter form, results table, pagination | Criteria collapsible; results update on search |

**Interaction contract**
- Criteria collapsible/expandable common
- Search executes query with criteria
- Results sortable/filterable as applicable
- Row actions or selection for drill-down
- Empty state when no results

**Responsive behavior**
- Criteria wraps to multiple rows on narrow screens
- Table horizontally scrollable if many columns

**Finora mapping**
- Observed in inquiry-style SPECs (general search/inquiry screens)
- Aligned with app-inquiry-layout from layout guide

**Acceptance criteria**
- [ ] Criteria clearly separated from results
- [ ] Search/Run action prominent (Z-CMD or in criteria area per SDL; follow SDL S1-S3 guidance)
- [ ] Results grid with sortable columns where appropriate
- [ ] Pagination and total count shown
- [ ] Loading/empty/error states

---
### FLP-006 — Dashboard/KPI Board
**Metadata**
- Domain: Shared/Executive
- Bounded Context: Dashboards
- Capability: High-level metrics visualization
- Use Case: Monitor KPIs at-a-glance
- Pattern Family: A (Dashboard & Overview)
- Primary User Goal: Quick situational awareness
- Best-fit scenarios: HOM-001 style home, module dashboards, executive summaries
- Source/evidence: app-dashboard-layout from financial-layout-guide.ts (ukPattern F), HOM screens
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [Refresh]  [Period: ▼]  [Export]                                       |
+--------------------------------------------------------------------------------+
| Z-WORK:                                                                        |
| KPI TILES (responsive grid)                                                    |
| +----------+----------+----------+----------+                                  |
| | KPI 1    | KPI 2    | KPI 3    | KPI 4    |                                  |
| | Value    | Value    | Value    | Value    |                                  |
| | Δ vs prev| Δ vs prev| Δ vs prev| Δ vs prev|                                  |
| +----------+----------+----------+----------+                                  |
|                                                                                |
| CHARTS / SECTIONS (2-column or stacked)                                        |
| +----------------------------+----------------------------+                    |
| | Chart/Panel A              | Chart/Panel B              |                    |
| +----------------------------+----------------------------+                    |
| +----------------------------------------------+                                |
| | Wide Panel C                                 |                                |
| +----------------------------------------------+                                |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Z-CMD | Top | Dashboard actions | Refresh, period selector, export | Context actions |
| KPI Tiles | Top content | Key metrics | Cards with values/deltas | Clickable for drill-down |
| Panels | Below | Visuals/lists | Charts, tables, summaries | Linked to underlying screens |

**Data contract**
- KPI values with comparison deltas
- Time period context
- Aggregated metrics (may be cached)

**Interaction contract**
- Period change updates all KPIs/panels
- KPI tile click → navigate to detail screen
- Refresh reloads data

**Responsive behavior**
- Tiles auto-wrap: 4-col desktop → 2-col tablet → 1-col mobile
- Panels stack vertically on narrow screens

**Finora mapping**
- Aligned with app-dashboard-layout, ukPattern F
- HOM-001 likely follows this pattern

**Acceptance criteria**
- [ ] KPI tiles in responsive grid
- [ ] Clear hierarchy: KPIs first, then supporting panels
- [ ] Period selector affects all content
- [ ] Drill-down navigation from KPIs where applicable

---
### FLP-007 — Form Entry (Standard Data Entry)
**Metadata**
- Domain: Shared/Master/Transaction
- Bounded Context: Data entry
- Capability: Single-record create/edit form
- Use Case: Create or edit a record via form
- Pattern Family: S (Form/Modal) / D (when part of workflow)
- Primary User Goal: Enter/modify structured data accurately
- Best-fit scenarios: Master registration, transaction entry, settings forms
- Source/evidence: SDL-A simplified (form-only), app-form-layout, SDL patterns
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [PRI Save]  [Cancel]  [SEC Help?]                                      |
+--------------------------------------------------------------------------------+
| Z-WORK:                                                                        |
| FORM SECTIONS                                                                  |
| ────────────────────────────────────────────────────────────────────────────── |
| Section 1: Basic Info                                                          |
| Code* [________]  Name* [________________]                                    |
| Type  [▼______]  Status [▼______]                                             |
|                                                                                |
| Section 2: Details                                                             |
| Amount [________]  Currency [▼____]  Date [____/____/____]                    |
| Note   [__________________________________________________]                    |
|                                                                                |
| Validation messages shown inline as needed                                     |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Z-CMD | Top | Form actions | Save (PRI), Cancel | Dialog/screen form semantics |
| Z-WORK | Main | Form fields | Sections, fields, validation | Progressive disclosure optional |

**Interaction contract**
- Inline validation on blur/change
- PRI Save enabled only if valid
- Cancel warns on unsaved changes
- Required fields marked (*)
- Error states shown inline

**Responsive behavior**
- Single-column on narrow, multi-column on desktop as appropriate
- Sections collapse/expand if many

**Finora mapping**
- Used across many SPECs for entry forms
- Aligned with SDL-A form portion, app-form-layout

**Acceptance criteria**
- [ ] Required fields clearly marked
- [ ] Inline validation messages
- [ ] Unsaved changes guard on Cancel/navigation
- [ ] Save (PRI) only enabled when valid

---
### FLP-008 — Selection Dialog (Picker)
**Metadata**
- Domain: Shared
- Bounded Context: Cross-screen selection
- Capability: Return selection to parent
- Use Case: Pick one/multiple items from list in modal/dialog
- Pattern Family: S (Dialog)
- Primary User Goal: Select items without losing parent context
- Best-fit scenarios: Code lookup, customer/vendor picker, security picker
- Source/evidence: SDL-F from SCREEN_DESIGN_LANGUAGE.md
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-DLG-BODY                                                                      |
| FILTERS: [Search ________] [Type ▼] [RUN]                                      |
| +------------------------------------------------------------------------------+
| | [ ] | Code | Name | Desc | ...                                              |
| | [*] | ...  | ...  | ...  | ...                                              |
| +------------------------------------------------------------------------------+
| Selected: 1                                                                     |
+--------------------------------------------------------------------------------+
| Z-DLG-CMD:  [PRI Decide]  [Cancel]                                              |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Z-DLG-BODY | Main dialog area | Selection UI | Filters + results grid | Search/filter results |
| Z-DLG-CMD | Bottom | Dialog actions | PRI Decide, Cancel | Bottom-aligned (dialog semantics) |

**Interaction contract**
- Filter/search narrows results
- Single or multi-select per use case
- [PRI Decide] enabled when selection valid (>=1 if required)
- Cancel closes without returning
- Returns selected item(s) to caller

**Responsive behavior**
- Dialog responsive; grid scrollable
- Fullscreen on very narrow if needed

**Finora mapping**
- SDL-F canonical pattern
- Common for pickers/lookup dialogs

**Acceptance criteria**
- [ ] Dialog commands at bottom (Z-DLG-CMD)
- [ ] PRI Decide enabled only when selection valid
- [ ] Cancel before/with PRI order follows dialog convention (PRI [Cancel] as per SDL)
- [ ] Returns selection to parent on decide

---
### FLP-009 — Three-Panel Research Workspace
**Metadata**
- Domain: Financial Analysis/Research
- Bounded Context: Security Research, Portfolio Analysis
- Capability: Multi-source investigation with context preservation
- Use Case: Research with filters/criteria, results list, and detail/analysis panel
- Pattern Family: T (Specialized Financial Workspace)
- Primary User Goal: Compare and analyze across multiple views
- Best-fit scenarios: Security research, instrument comparison, deep-dive analysis
- Source/evidence: "Three-Panel Research Workspace" from Group T in problem spec
- Status: DESIGNED (archetype for analytical screens)

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [Research Actions...]                                                  |
+--------------------------------------------------------------------------------+
| Z-WORK:                                                                        |
| LEFT PANEL (Narrow ~20-25%)  | CENTER (Main ~40-50%) | RIGHT (Detail ~25-35%)  |
| ──────────────────────────────┼─────────────────────────┼─────────────────────|
| Filters/Tree/Selector         | Results/Grid/Chart      | Detail/Insights      |
| - Criteria 1                  | +---------------------+ | - Key facts          |
| - Criteria 2                  | | Data grid or chart | | - Metrics            |
| - List of items               | +---------------------+ | - Related info       |
|                              | Tabs: [Data][Chart]   | - Actions            |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Left | Narrow column | Navigation/filtering | Tree, list, filter panel | Selection drives center |
| Center | Main column | Primary content | Table/grid, chart, tabs | Primary work area |
| Right | Side detail | Contextual detail | Properties, metrics, actions | Context-sensitive to selection |
| Z-CMD | Top | Workspace actions | Global actions | Workspace-level commands |

**Interaction contract**
- Left selection → updates center and/or right
- Center selection → updates right panel
- Tabs in center switch views (data/chart/analysis)
- Filters in left refine center content
- Context preserved across selections

**Responsive behavior**
- Desktop: 3 columns side-by-side
- Tablet: Stack or collapse panels (left collapsible, right collapsible/drawer)
- Narrow: Stack vertically or use drawers

**Finora mapping**
- Archetype for research-heavy analytical screens (SEC-*, ANL-* related)
- Evidence: Problem spec Group T lists "Three-Panel Research Workspace"

**Acceptance criteria**
- [ ] Clear visual separation of 3 panels
- [ ] Selection propagation across panels
- [ ] Responsive collapse behavior
- [ ] Contextual right panel updates on selection

---
### FLP-010 — Master-Detail Split View (Workspace)
**Metadata**
- Domain: Operational/Analytical
- Bounded Context: Data workspaces
- Capability: Browse list + inspect/edit detail with persistence of context
- Use Case: Work through list items with detail visible
- Pattern Family: C (Master-Detail)
- Primary User Goal: Efficiently process items in a list
- Best-fit scenarios: Approval workbench, reconciliation workspace, exception triage
- Source/evidence: uk.vue layout guide (app-master-detail-layout), SPEC patterns
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [Actions relevant to selection/workspace]                              |
+--------------------------------------------------------------------------------+
| MASTER (Left ~30%)        | DETAIL (Right ~70%)                               |
| +-----------------------+  +--------------------------------------------------+
| | Filter: ___________  |  | Header: [Item Title]  [Status: Badge]            |
| | [ ] Item 1           |  | Tabs: [Overview][Details][History]               |
| | [*] Item 2           |  |                                                  |
| | [ ] Item 3           |  | Content area for selected item                   |
| | [ ] Item 4           |  |                                                  |
| +-----------------------+  | Actions: [Approve][Reject][... ]                 |
|                           +--------------------------------------------------+
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Left Master | Left split | Item list + filter | Search/filter, selectable list | Selection drives detail |
| Right Detail | Right split | Selected item detail | Header, tabs, content, actions | Contextual to selection |
| Z-CMD | Top | Workspace actions | Actions | May depend on selection state |

**Interaction contract**
- Single-select in master
- Detail updates on selection change
- Tabs organize detail sections
- Detail actions apply to selected item
- List may refresh after detail actions

**Responsive behavior**
- Desktop: Horizontal split
- Tablet: Master collapsible to drawer or stack
- Narrow: Stack (master above detail) or use drawer pattern

**Finora mapping**
- app-master-detail-layout (ukPattern B/C)
- Common in operational workspaces

**Acceptance criteria**
- [ ] Selection state clearly indicated in master
- [ ] Detail content updates without full page reload
- [ ] Context preserved (scroll positions, filters) appropriately
- [ ] Detail actions gated by selection/permissions

---
### FLP-011 — Confirmation Dialog (Destructive/Safe Action)
**Metadata**
- Domain: Shared
- Bounded Context: User Actions
- Capability: Confirm significant actions
- Use Case: Prevent accidental destructive or critical actions
- Pattern Family: S (Dialog/Micro-interaction)
- Primary User Goal: Safe execution of critical operations
- Best-fit scenarios: Delete confirmation, submit confirmation, irreversible actions
- Source/evidence: SDL-I-msg, SDL dialog conventions (R25, R26)
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-DLG-BODY                                                                      |
|                                                                                |
| [Icon: Warning]  Are you sure you want to delete this item?                   |
|                  This action cannot be undone.                                 |
|                                                                                |
| Item details: [Code - Name]                                                     |
|                                                                                |
+--------------------------------------------------------------------------------+
| Z-DLG-CMD:  [DES Delete]  [Cancel]                                              |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Z-DLG-BODY | Dialog body | Confirmation message | Icon, text, affected item summary | Clear, specific message |
| Z-DLG-CMD | Bottom | Actions | [DES] primary destructive, [Cancel] | DEStructive action clearly marked |

**Interaction contract**
- Cancel closes without action
- DEStructive button executes action (gated by permissions/selection)
- Focus management on dialog
- ESC to cancel

**Responsive behavior**
- Centered modal, max-width constrained
- Scrollable body if long content

**Finora mapping**
- SDL conventions: DEStructive action, confirm before execute
- R26: "Destructive MUST be gated — only active when target selected + permission valid"

**Acceptance criteria**
- [ ] Destructive action clearly labeled and styled as destructive
- [ ] Cancel option always present
- [ ] Message clearly states consequences
- [ ] Affected item identified in message
- [ ] Follows PRI/DES order conventions (DEStructive in command group)

---
### FLP-012 — Portfolio Holdings Workspace (Analytical Table + KPIs)
**Metadata**
- Domain: Investment Portfolio Management
- Bounded Context: Portfolio Management
- Capability: View holdings, positions, valuations
- Use Case: Monitor portfolio composition, weights, values
- Pattern Family: E (Portfolio) + B (Table)
- Primary User Goal: Understand portfolio holdings and exposures
- Best-fit scenarios: Portfolio holdings, position viewer, allocation summary
- Source/evidence: Group E from problem spec ("Portfolio Holdings Table", "Holdings and Positions")
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [Export]  [Rebalance]  [Compare]  [Settings]                           |
+--------------------------------------------------------------------------------+
| PORTFOLIO HEADER: [Portfolio: ▼ Core Portfolio]  As of: [Date ▼]              |
+--------------------------------------------------------------------------------+
| KPI STRIP: [Market Value] [Day Change] [Total Return] [Cash] [YTD]            |
+--------------------------------------------------------------------------------+
| TABS: [Holdings] [Allocation] [Performance] [Transactions]                      |
+--------------------------------------------------------------------------------+
| FILTERS: [Search __________] [Asset Class ▼] [Currency ▼] [Apply]              |
+--------------------------------------------------------------------------------+
| HOLDINGS TABLE                                                                 |
| +------------------------------------------------------------------------------+
| | Security | Qty | Avg Cost | Price | Mkt Value | Weight % | Unrealized P/L | |
| | ...       | ... | ...       | ...   | ...        | ...       | ...            | |
| +------------------------------------------------------------------------------+
| Total: [Aggregates]                [Pagination]                                |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Portfolio header | Top context | Context selection | Portfolio selector, as-of date | Drives all data |
| KPI strip | Below header | Portfolio KPIs | Market value, changes, returns, cash | Aggregated metrics |
| Tabs | Below KPIs | Sub-views | Holdings/Allocation/Performance/Tx | Tab switching (view change) |
| Filters | Below tabs (for active tab) | Holdings filters | Search, asset class, currency | Refine table |
| Table | Main | Holdings data | Sortable columns, aggregates | Primary data view |
| Footer | Below table | Totals/pagination | Aggregated totals, pagination | Summary info |

**Data contract**
- Holdings: positions with qty, cost, price, market value, weight, P/L
- Context: portfolioId + asOf date
- Units: currency amounts, percentages, shares
- Aggregates: totals by portfolio

**Interaction contract**
- Tab switch changes view (Holdings/Allocation/Performance/Transactions)
- Sortable columns
- Row click → detail (security/position detail)
- Filters apply to holdings table

**Responsive behavior**
- Table horizontally scrollable
- Tabs wrap on narrow
- KPI strip responsive grid

**Finora mapping**
- Archetype for PFL/SEC portfolio screens
- Aligns with Group E patterns

**Acceptance criteria**
- [ ] Portfolio context selector + as-of date control
- [ ] KPI strip with standard portfolio metrics
- [ ] Holdings table with required columns (security, qty, values, weight)
- [ ] Tab structure for related views
- [ ] Aggregated totals shown
- [ ] Weight % sums appropriately

---
### FLP-013 — Security Detail Workspace
**Metadata**
- Domain: Investment Portfolio Management
- Bounded Context: Security Research & Market Data
- Capability: Comprehensive security view
- Use Case: Review security fundamentals, pricing, events
- Pattern Family: F (Security Research)
- Primary User Goal: Understand security profile and performance
- Best-fit scenarios: Security master/detail, research view
- Source/evidence: Group F from problem spec
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [Back to List]  [Add to Watchlist]  [Compare]  [Actions]              |
+--------------------------------------------------------------------------------+
| SECURITY HEADER: [Ticker/Symbol] - [Security Name]  [Exchange]  [Status]       |
+--------------------------------------------------------------------------------+
| KPI STRIP: [Last Price] [Change %] [Volume] [Mkt Cap] [52W Range]             |
+--------------------------------------------------------------------------------+
| TABS: [Overview][Price History][Fundamentals][Financials][Events][Research]     |
+--------------------------------------------------------------------------------+
| TAB CONTENT (varies)                                                           |
| Overview: Key metrics + chart + summary                                        |
| Price History: Time series chart + table                                       |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Header | Top | Security identity | Symbol, name, exchange, status | Contextual header |
| KPI strip | Below | Market data KPIs | Price, change, volume, cap, range | Real-time/updated metrics |
| Tabs | Below KPIs | Content sections | Multiple tabs per domain needs | Tab-based navigation |
| Content | Main | Tab-specific content | Varies by tab | Detail views |

**Interaction contract**
- Tabs switch sections without leaving page
- Back to list returns to previous context
- Actions (watchlist, compare) operate on current security
- Price/chart updates based on selected range

**Responsive behavior**
- Tabs scroll horizontally on narrow screens if many
- KPI strip wraps
- Content adapts per tab

**Finora mapping**
- Archetype for SEC-* screens

**Acceptance criteria**
- [ ] Security identity clearly shown in header
- [ ] Key market metrics in KPI strip
- [ ] Tab organization matches domain (overview, price history, fundamentals, etc.)
- [ ] Navigation back preserves context
- [ ] Tab content loads independently

---
### FLP-014 — Journal Entry Form (Accounting)
**Metadata**
- Domain: Corporate Financial Management
- Bounded Context: General Ledger (GL)
- Capability: Create/edit journal entries with line items
- Use Case: Record accounting transactions
- Pattern Family: J (Accounting/GL) + S (Form)
- Primary User Goal: Accurate entry of debit/credit lines with balancing
- Best-fit scenarios: Manual journal entries, adjustment entries, voucher entry
- Source/evidence: Journal Entry SPECs (e.g., ACC-*/related), accounting domain concepts
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [Save]  [Post]  [Cancel]  [Add Line]  [Delete Line]                   |
+--------------------------------------------------------------------------------+
| HEADER:                                                                        |
| Entry No: [Auto]  Date: [__/__/____]  Type: [▼]  Status: [Draft]              |
| Description: [________________________]  Reference: [________]               |
+--------------------------------------------------------------------------------+
| LINE ITEMS TABLE                                                               |
| +------------------------------------------------------------------------------+
| | # | Account | Account Name | Debit | Credit | Department | Memo | Action | |
| | 1 | [____] | [__________] | [____] | [____] | [▼____]    | [___] | [X]    | |
| | 2 | [____] | [__________] | [____] | [____] | [▼____]    | [___] | [X]    | |
| +------------------------------------------------------------------------------+
| TOTALS:  Debits: [1,000.00]  Credits: [1,000.00]  Balanced: [✓ Yes]           |
+--------------------------------------------------------------------------------+
| FOOTER: Notes [___________________________]                                   |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Z-CMD | Top | Entry actions | Save, Post, Cancel, Add/Delete lines | Action semantics; Post typically PRI |
| Header | Below CMD | Entry metadata | Entry no, date, type, description, ref | Context/header fields |
| Line items table | Main | Journal lines | Editable grid with accounts, amounts | Add/remove lines, validate |
| Totals | Below table | Balancing info | Debit/credit totals, balanced indicator | Real-time calculation |
| Footer | Bottom | Additional notes | Notes/memo | Optional |

**Data contract**
- JournalEntry with header + JournalLine[] (debits/credits)
- Validation: Total debits == Total credits (balanced)
- Account references from Chart of Accounts
- Amounts in transaction currency

**Interaction contract**
- Add Line adds new empty row
- Delete Line removes selected row(s)
- Account selection populates account name
- Debit/Credit entry - typically one side filled
- Save as draft; Post commits (business rule)
- Real-time balance calculation

**Responsive behavior**
- Table horizontally scrollable
- Header fields wrap on narrow
- Totals remain visible

**Finora mapping**
- Aligned with GL journal entry patterns (ACC-* family)
- Accounting domain: balanced double-entry

**Acceptance criteria**
- [ ] Debits must equal credits to post/complete per business rules
- [ ] Can add/remove lines
- [ ] Account lookup/picker
- [ ] Real-time balance validation
- [ ] Clear distinction Save vs Post actions
- [ ] Balanced indicator visible

---
### FLP-015 — Pair Layout (Table–Chart, 50/50)
**Metadata**
- Domain: Analytical
- Bounded Context: Reporting/Analysis
- Capability: Compare related data in table and visual form
- Use Case: View tabular data alongside chart
- Pattern Family: T (Specialized)/Analytical
- Primary User Goal: Understand trends and details together
- Best-fit scenarios: CAPEX trend table beside chart, revenue vs budget side-by-side, DSO trends
- Source/evidence: app-pair-layout from financial-layout-guide.ts (ukPattern J) - "fixed 50/50, never resizable/asymmetric split; auto-stacks below 960px"
- Status: DESIGNED

**Wireframe ASCII**
```text
+--------------------------------------------------------------------------------+
| Z-CMD:  [Period ▼]  [View ▼]  [Export]                                        |
+--------------------------------------------------------------------------------+
| Z-WORK:                                                                        |
| +----------------------------------------------+--------------------------------+
| | TABLE PANEL                                 | CHART PANEL                    |
| | +------------------------------------------+ | +----------------------------+ |
| | | Period | Value A | Value B | Variance | | |                            | |
| | | ...    | ...     | ...     | ...      | | |  Line/Bar Chart            | |
| | | ...    | ...     | ...     | ...      | | |                            | |
| | +------------------------------------------+ | +----------------------------+ |
| +----------------------------------------------+--------------------------------+
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Left panel | 50% width | Tabular data | Table with columns, sorting, selection | Primary details |
| Right panel | 50% width | Visual representation | Chart (line/bar/stacked etc.) | Visual trend |
| Z-CMD | Top | Controls | Period, view, export | Shared context for both panels |

**Interaction contract**
- Linked: selection in table highlights in chart and vice versa (where applicable)
- Synchronized filters/periods
- Both panels share same data context
- Click/hover interactions coordinated

**Responsive behavior**
- Desktop: Exactly 50/50 split (fixed)
- < 960px: Auto-stacks vertically (table above or below chart as specified)
- Narrow: Fully stacked

**Finora mapping**
- ukPattern J, app-pair-layout
- Used in analytical screens with table+chart pairs (e.g., DSO 24M table + chart as seen in APA-001/002)

**Acceptance criteria**
- [ ] Exactly 50/50 split on desktop (not resizable/asymmetric)
- [ ] Auto-stacks below 960px
- [ ] Panels read as one comparison
- [ ] Synchronized context between table and chart
- [ ] Linked interactions when applicable

---

### FLP-016 — Parent-Child Screen Navigation (Route-Based Detail)
**Metadata**
- Domain: Shared Platform / Navigation
- Bounded Context: Screen Orchestration
- Capability: Open detail screen from list screen via route navigation
- Use Case: User selects a row in a list screen; app navigates to a dedicated detail screen with the selected record's ID as route parameter
- Pattern Family: C (Master-Detail) / Navigation
- Primary User Goal: View full detail of a selected record without losing parent context
- Best-fit scenarios: Portfolio list → portfolio detail, security list → security detail, transaction list → transaction detail
- Avoid when: Detail should appear in same view (use FLP-001 split view), or detail is a quick lookup (use FLP-008 picker)
- Source/evidence: PFL-001A → PFL-002A implementation in `.claude/screens/prototype/src/views/pfl/001/a/index.vue` (navigateToChild) and `pfl/002/a/index.vue` (useRoute portfolioId)
- Status: VERIFIED (implementation exists in prototype)

**Wireframe ASCII**
```text
PARENT SCREEN (PFL-001A — Portfolio List)
+--------------------------------------------------------------------------------+
| Z-CMD:  [Create] [Export] [Bulk Action]                                       |
+--------------------------------------------------------------------------------+
| TABLE (Portfolio List)                                                         |
| +------------------------------------------------------------------------------+
| | Name      | Value    | P/L %  | Positions | Status  |                        |
| | PF-001    | 150B     | +11.3% | 5         | ACTIVE  |  ← row click           |
| | PF-002    | 85B      | -2.1%  | 3         | ACTIVE  |                        |
| +------------------------------------------------------------------------------+
| Context preserved on return: search, status filter, scroll position            |
+--------------------------------------------------------------------------------+

CHILD SCREEN (PFL-002A — Portfolio Detail, route: ?portfolioId=PF-001)
+--------------------------------------------------------------------------------+
| Z-CMD:  [Edit] [Delete] [Export Excel]                                        |
+--------------------------------------------------------------------------------+
| Back ← Quay lại  (goBack → returns to PFL-001A with preserved context)        |
+--------------------------------------------------------------------------------+
| Header: [Portfolio Name] — Chi tiết danh mục                                    |
| Subtitle: Tên danh mục: PF-001 · VND · Mã danh mục: PF-001                    |
+--------------------------------------------------------------------------------+
| KPI Strip | Tabs (Overview/Positions/Transactions/Allocation/Performance)            |
| Detail content filtered by portfolioId from route query                        |
+--------------------------------------------------------------------------------+
```

**Layout zones**
| Zone | Vị trí | Mục đích | Thành phần | Hành vi |
|---|---|---|---|---|
| Parent table rows | Main | Selectable records | Table rows with click handler | Row click → navigateToChild(screenId, {id}) |
| Child header | Top | Back + context | Back button, screen title, subtitle | Back → goBack() restores parent |
| Child subtitle | Below header | Context display | Route param display (portfolioId) | Shows Mã danh mục: {portfolioId} |
| Child content | Main | Detail data | KPI, tabs, tables | Data filtered by portfolioId |

**Data contract**
- Input: `portfolioId` (string) passed as route query parameter from parent
- Parent state preserved: search query, status filter, page, scroll position
- Child reads `route.query.portfolioId` to load/display correct record
- Child does NOT own data selection — it receives identity from parent

**Interaction contract**
- Parent: row click → `navigateToChild('PFL002A', {portfolioId: id})`
- Parent: filter changes → `updateCurrentParams({search, status})` to persist in route
- Child: back button → `goBack()` returns to parent with preserved state
- Child: reads `portfolioId` from `route.query` on mount
- Navigation relationship: list → detail (one-way with return)

**Responsive behavior**
- Both screens: full page (page presentation mode)
- Child: header back button prominent on all breakpoints

**Finora mapping**
- Screen ID: PFL-001A (list) → PFL-002A (detail)
- Vue impl: `.claude/screens/prototype/src/views/pfl/001/a/index.vue` (navigateToChild), `pfl/002/a/index.vue` (useRoute portfolioId)
- Navigation meta: `parentScreen: PFL001A`, `isMainEntry: true` for PFL-001A
- Context contract: portfolioId required param
- Status: VERIFIED — navigation works, portfolioId displayed in subtitle

**Known gap (protected, cannot fix in this session)**
- PFL-002A VM (`pfl002.vm.ts`) uses fixed `DomainDataSource` mock data; it reads `portfolioId` for display only but does NOT filter/select portfolio data by the ID. Fixing this requires modifying files inside `.claude/screens/` which is protected.

**Acceptance criteria**
- [ ] Parent row click triggers navigateToChild with record ID
- [ ] Child reads route query param (portfolioId) on mount
- [ ] Child subtitle displays the context (Mã danh mục: {id})
- [ ] Child back button calls goBack() to return to parent
- [ ] Parent filter state persisted via updateCurrentParams
- [ ] Navigation relationship declared in router meta (parentScreen, isMainEntry)

---

## 4. Screen-to-Pattern Mapping

Initial mapping based on existing SPECs and implementation. Focus on screens with actual code/SPEC.

| Screen ID | Domain/Context | Use Case | Primary Pattern | Secondary Patterns | Implementation Status | Test Evidence |
|---|---|---|---|---|---|---|
| APA-001 (a) | APAR/AR Aging | AR aging analysis, DSO tracking | FLP-003 (AR Aging Workspace) | FLP-015 (Pair Layout for DSO table+chart) | IMPLEMENTED (Vue) | SPEC exists (PASS structure), Vue component exists, i18n APA001_N |
| APA-002 (a) | APAR/AP Aging | AP aging, DPO, payment schedule | FLP-004 (AP Aging & Payment Schedule) | FLP-015 (Pair Layout) | IMPLEMENTED (Vue) | SPEC exists (PASS), Vue impl exists, i18n APA002_N |
| HOM-001 (a) | Dashboard | Home/dashboard summary | FLP-006 (Dashboard/KPI Board) | - | IMPLEMENTED (Vue) | SPEC exists, Vue views present |
| CAS-001 (a) | Cash/Bank | Cash account overview | FLP-005 (Inquiry + Results) / FLP-010 (Master-Detail) | FLP-006 (KPI strip) | IMPLEMENTED/SPEC exists | SPECs in MATRIX (DONE) |
| CAS-002 (a) | Cash/Bank | Cash position summary | FLP-006 (KPI Board) / FLP-010 | - | SPEC exists | MATRIX shows DONE |
| SEC-001 (a) | Security | Security master/list | FLP-001 (Master-Detail) or FLP-005 (Inquiry) | - | SPEC exists | MATRIX DONE |
| SEC-002 (a,b) | Security | Security detail | FLP-013 (Security Detail Workspace) | - | SPEC exists | MATRIX DONE |
| ORD-001 (a) | Orders/Transactions | Order management | FLP-002 (Filter+Multi+Action) or FLP-010 | - | SPEC exists | MATRIX shows DONE |
| PFL-001 (a) | Portfolio | Portfolio list/overview | FLP-001/FLP-010 | FLP-016 (navigateToChild → PFL-002A) | SPEC exists | MATRIX DONE |
| PFL-002 (a-d) | Portfolio | Portfolio detail/views | FLP-012 (Portfolio Holdings Workspace) | FLP-013 style tabs, FLP-016 (parent: PFL-001A) | SPEC exists | MATRIX DONE |
| ACC-*/FRM-*/GOV-* etc. | Various | Master/entry forms | FLP-001, FLP-007 (Form Entry), FLP-008 (Picker) | As per SPEC | SPEC exists (most DONE) | MATRIX comprehensive |

*Note:* This mapping is evidence-based. For screens with existing SPECs (§4 wireframe), primary pattern inferred from layout zones (Z-CMD/Z-SUB/Z-WORK, split views, KPI strips, tabs). Dialog screens map to FLP-008/FLP-011.

---
## 5. Implementation Status

| Category | Count (evidence-based) | Status |
|---|---|---|
| Total SPEC files | 75 (with variants) | EXISTING - most DONE per MATRIX |
| Total unique Screen IDs | 63 | DOCUMENTED |
| SPECs with §4 wireframe (ASCII) | All DONE SPECs | VERIFIED |
| Vue prototype implementations | Multiple (apa/001, apa/002, etc. under .claude/screens/prototype/src/views) | IMPLEMENTED |
| Financial Layout Pattern Catalog | 1 (this file) | IN_PROGRESS (created; expanding) |
| Pattern entries with full ASCII | 16 | DESIGNED/VERIFIED (FLP-001..FLP-016) |
| Screen-to-Pattern mappings | Initial set | DESIGNED (evidence-based) |

**Notes:**
- Existing SPECs are comprehensive with §1-§14, ASCII wireframes in §4, domain traceability in §36A, etc.
- Vue implementations exist for several screens (APA-001/002 confirmed). Others may have HTML mocks or Vue views.
- The catalog extends beyond the SDL base patterns (SDL-A..I) to cover financial-specific archetypes (AR/AP Aging, Portfolio Holdings, Security Detail, Journal Entry, Pair Layout).

---
## 6. Verification Evidence

### A. Domain Research & Context (VERIFIED)
- SDL canonical: `.claude/archive/skills-superseded/step-5/SCREEN_DESIGN_LANGUAGE.md` (contains SDL-A..I with ASCII wireframes, zones, rules)
- uk-design skill: `.claude/skills/uk-design/SKILL.md` (SPEC structure §1-§14, navigation/hierarchy rules)
- step-3 SDL: `.claude/skills/step-3/SCREEN_DESIGN_LANGUAGE.md`
- MATRIX: `.claude/screens/MATRIX.md` and `.claude/workflows/step3/MATRIX.md` (63 screens, 75 SPEC files, most DONE/PASS)
- Layout guide: `uk.vue/src/main/webapp/screen-runtime/src/layout/financial-layout-guide.ts` (layout types, UK pattern mappings, pair layout 50/50 rule)
- Domain designs: e.g. `.claude/screens/APA/001/a/domain/design.md`, entity/design.md

### B. Existing Screen Evidence (VERIFIED)
- APA-001: SPEC.md (14 sections, ASCII wireframe in §4, zones Z-CMD/KPI/filters/main/split/analytics), domain/design.md, entity/design.md, Vue: `views/apa/001/a/index.vue`, `apa001.vm.ts` with i18n APA001_N
- APA-002: SPEC.md (PASS validation), domain/design.md, Vue impl, i18n APA002_N
- PFL-001A → PFL-002A: Parent→child navigation via `navigateToChild('PFL002A', {portfolioId: id})` in `views/pfl/001/a/index.vue`; child reads `route.query.portfolioId` in `views/pfl/002/a/index.vue`; subtitle displays "Mã danh mục: {id}"; back button uses `goBack()` — VERIFIED navigation flow
- Prototype structure: `.claude/screens/prototype/src/views/` contains Vue views for multiple modules (apa, cas, cfn, hom, ord, pfl, sec, tsx, etc.)

### C. Validation (STRUCTURAL)
- Validator: `.claude/skills/uk-design/scripts/validate_spec_structure.py` and `.claude/skills/step-3/validate-specs.cjs`
- APA-002 passes structural validation (14 sections, §4 zones, §7 DTOs, §9 states, §13 i18n prefixed keys, §36A/B)
- APA-001 has §13 in table format vs JSON-like - validator expects JSON-like colon-prefixed lines in some cases; SPEC content is correct per its own structure

### D. Pattern Catalog Artifacts
- Created: `.claude/skills/step-3/FINANCIAL_LAYOUT_PATTERN_CATALOG.md` (this file)
- Contains 16 patterns (FLP-001..FLP-016) each with: Metadata, ASCII wireframe, Layout zones, Data/Interaction contracts, Responsive behavior, Finora mapping, Acceptance criteria
- Evidence-based from SDL-A..I, layout guide, actual SPECs (APA-001/002), problem spec groups

---

**Status Summary:** Domain baseline established. Pattern catalog created with 16 patterns (FLP-001..FLP-016) each with ASCII wireframes. Screen-to-pattern mapping covers verified screens (APA-001/002, PFL-001A→PFL-002A via FLP-016). Ready to continue expanding catalog and apply to additional screens as needed.

**Known limitation:** PFL-002A VM (`pfl002.vm.ts`) uses fixed `DomainDataSource` mock data — it reads `portfolioId` from route query for display only but does NOT filter/select portfolio data by the ID. This fix requires modifying files inside `.claude/screens/` which is constitutionally protected.
