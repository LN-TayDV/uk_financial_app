# LAYOUT INVENTORY & DOMAIN MAPPING

> Generated: 2026-10-19
> Scope: Complete inventory of 75 SPEC.md files across 63 unique screens
> Purpose: Foundation for FINORA Master Mandate - Financial Layout Architecture Redesign

---

## 1. SCREEN CATALOG BY CONTEXT

| Context | Screens (Unique) | Variants | SPEC Files | Domain / Business System |
|---------|------------------|----------|------------|--------------------------|
| **HOM** | 1 | 1 | 1 | Shared Platform (Decision Hub) |
| **PFL** | 2 | 7 | 7 | **Investment Portfolio Management** |
| **SEC** | 3 | 4 | 4 | **Investment Portfolio Management** |
| **ORD** | 2 | 3 | 3 | **Investment Portfolio Management** |
| **ACC** | 6 | 8 | 8 | **Corporate Financial Management** (Cash Flow) |
| **ANL** | 2 | 2 | 2 | **Investment Portfolio Management** (Analytics) |
| **APA** | 5 | 5 | 5 | **Corporate Financial Management** (AP/AR) |
| **CAS** | 5 | 5 | 5 | **Corporate Financial Management** (Cash Forecasting) |
| **CFN** | 6 | 6 | 6 | **Corporate Financial Management** (CFO Analytics) |
| **DAT** | 14 | 14 | 14 | **Shared Platform** (Data Management) |
| **FRM** | 4 | 4 | 4 | **Shared Platform** (Formula Registry) |
| **GOV** | 2 | 2 | 2 | **Shared Platform** (Governance) |
| **SET** | 4 | 7 | 7 | **Shared Platform** (Settings) |
| **SYS** | 6 | 6 | 6 | **Shared Platform** (System Admin) |
| **TAX** | 2 | 2 | 2 | **Corporate Financial Management** (Tax) |
| **TSX** | 6 | 8 | 8 | **Corporate Financial Management** (Treasury/Time Series) |
| **UID** | 2 | 2 | 2 | **Shared Platform** (UI Design) |
| **AUTH** | 1 | 1 | 1 | Shared Platform (Authentication) |
| **TOTAL** | **72** | **87** | **87** | |

> **Resync 2026-11-07:** số đếm theo disk (`find .claude/screens -name SPEC.md` = 87; group = 72).
> Thay đổi so với bản cũ (63 group / 75 SPEC): thêm **AUTH-001** (M-03), **DAT-007**, **DAT-104**, **DAT-200/201/202**,
> **ACC-003/005/101/102**, **PFL-002e/f**, **SET-001b-d**, **SET-002/003/004**, **GOV-002**, **APA-003/102**, **TSX-003/101/102**;
> **xoá SYS-107** (M-02 — không có SPEC/view/ALGO trên disk; feature-flag service = 0 hit runtime).
> `DAT-200/201/202` là **sub-view của DAT-001/002** (D-02) — xem §6.1.

---

## 2. BUSINESS SYSTEM CLASSIFICATION

### 2.1 Investment Portfolio Management (PFL, SEC, ORD, ANL)

| Screen | Pattern | Type | Primary Use Case | Key Financial Patterns |
|--------|---------|------|------------------|------------------------|
| PFL-001 | SDL-A/T1 | Master List + KPI | Portfolio List & Overview | Portfolio Overview / Master-Detail |
| PFL-002a | SDL-A/T2 | Detail + Tabs | Portfolio Detail (NAV, Positions, Transactions, Allocation, Performance) | Portfolio Master-Detail / Position Analysis / Performance Analytics |
| PFL-002b | SDL-G | Modal Create/Edit | Create/Edit Portfolio + Cash Deposit/Withdrawal | Transaction Entry / Form Modal |
| PFL-002c | SDL-A/T2 | Tab/Table | Positions List with Summary (BC-14) | Position/Holdings Analysis |
| PFL-002d | SDL-A/T2 | Tab/Table | Transactions List | Transaction Entry / List |
| PFL-002e | SDL-A/T2 | Detail (Master-Detail read-only) | Position Detail (qty, prices, realized P&L, tx history) | Position/Holdings Analysis |
| PFL-002f | SDL-A/T2 | Detail | Transaction Detail (type, amount, fee, realized gain) | Transaction Detail |
| SEC-001 | SDL-A/T1 | Master List | Security Search & List | Security/Instrument Master List |
| SEC-002a | SDL-A/T2 | Detail + Tabs | Security Detail (Price, Stats, Valuation, Corporate Actions) | Security/Instrument Detail |
| SEC-002b | SDL-A/T2 | Tab | Price Chart | Chart/Visualization |
| SEC-003 | SDL-A/T2 | Detail + Tabs | Watchlist Management | List Management |
| ORD-001 | SDL-A/T1 | Master List | Order List | Order Management List |
| ORD-002a | SDL-A/T2 | Detail + Tabs | Order Detail + Fills | Order Management Detail |
| ORD-002b | SDL-G | Modal | Create Order | Transaction Entry / Form Modal |
| ANL-001 | PATTERN-004 | Dashboard + Tabs | Portfolio Analytics (Performance, Allocation, Risk, Rebalance) | Portfolio Performance / Risk Analytics / Analytical Workspace |
| ANL-002 | PATTERN-005 | Workflow Form | Rebalance Portfolio (3-step: Drift → Trades → Confirm) | Valuation Workbench / Workflow Form |

### 2.2 Corporate Financial Management (ACC, APA, CAS, CFN, TAX, TSX)

| Screen | Pattern | Type | Primary Use Case | Key Financial Patterns |
|--------|---------|------|------------------|------------------------|
| ACC-001 | SDL-A/T1 | Master List + Tabs | Cash Flow Statement (List, Allocation, Trend) | Cash Management / Financial Statement Analysis |
| ACC-002a | SDL-A/T2 | Detail + Tabs | Account Detail | Account Management |
| ACC-002b | SDL-G | Modal | Deposit | Transaction Entry |
| ACC-002c | SDL-G | Modal | Withdraw | Transaction Entry |
| ACC-003 | SDL-G | Modal | Export | Export/Report |
| ACC-005 | SDL-A/T1 | Master List | Description Codes | Reference Data |
| ACC-101 | SDL-A/T2 | Detail | Account Settings | Configuration |
| ACC-102 | SDL-A/T2 | Detail | Transaction Detail | Transaction Detail |
| APA-001 | SDL-B/T2 | Filter + Multi-result | Approval List (AP/AR) | Financial Reporting / Workflow |
| APA-002 | SDL-A/T2 | Detail | Approval Detail | Workflow Detail |
| APA-003 | SDL-A/T2 | Detail | Aging Analysis | Financial Statement Analysis |
| APA-101 | SDL-A/T2 | Detail | Configuration | Configuration |
| APA-102 | SDL-A/T2 | Detail | AP/AR Configuration | Configuration |
| CAS-001 | SDL-A/T2 | Detail + Tabs | Cash Position | Cash Management |
| CAS-002 | SDL-B/T2 | Filter + Multi-result | 13-Week Forecast | Cash Forecasting / Scenario Analysis |
| CAS-003 | SDL-A/T2 | Detail | Liquidity Stress Test | Risk Analytics |
| CAS-101 | SDL-A/T2 | Detail | Forecast Configuration | Configuration |
| CAS-102 | SDL-A/T2 | Detail | Stress Test Configuration | Configuration |
| CFN-001 | SDL-B/T2 | Filter + Multi-result | DuPont Analysis (ROE) | Financial Statement Analysis / Valuation |
| CFN-002 | SDL-B/T2 | Filter + Multi-result | ROIC/Economic Profit | Valuation / Corporate Finance |
| CFN-003 | SDL-B/T2 | Filter + Multi-result | FCFF/FCFE Valuation | Valuation / DCF |
| CFN-004 | SDL-B/T2 | Filter + Multi-result | WACC Analysis | Valuation / WACC |
| CFN-101 | SDL-A/T2 | Detail | WACC Configuration | Configuration / Formula Registry |
| CFN-102 | SDL-A/T2 | Detail | Valuation Assumptions | Configuration / Formula Registry |
| TAX-001 | PATTERN-004 | Dashboard + Tabs | Tax Management (Tax Lots, Wash Sales, Harvesting) | Tax Analytics / Financial Reporting |
| TAX-002 | SDL-A/T2 | Detail | Tax Report | Financial Reporting |
| TSX-001 | PATTERN-004 | Dashboard + Chart + Table | Multi-Period Workspace (Matrix + Chart) | Financial Reporting / Comparison / Analytical Workspace |
| TSX-001b | SDL-A/T2 | Tab | Multi-Currency Tab | Multi-Currency Analysis |
| TSX-001c | SDL-A/T2 | Tab | Export Tab | Export |
| TSX-002 | SDL-B/T2 | Filter + Multi-result | Variance Analysis | Financial Reporting / Comparison |
| TSX-002b | SDL-A/T2 | Tab | Variance Heatmap | Visualization |
| TSX-003 | SDL-A/T2 | Detail | Scenario Analysis | Scenario Analysis / Stress Testing |
| TSX-101 | SDL-A/T2 | Detail | Favorite Metrics | Configuration |
| TSX-102 | SDL-A/T2 | Detail | Period Spine | Reference Data / Configuration |

### 2.3 Shared Platform (DAT, FRM, GOV, SET, SYS, UID, HOM)

| Screen | Pattern | Type | Primary Use Case | Key Financial Patterns |
|--------|---------|------|------------------|------------------------|
| HOM-001 | SDL-A/T1 | Decision Dashboard | Decision Hub | Decision Dashboard / Navigation Hub |
| DAT-001 | SDL-B/T2 | Filter + Multi-result | Data Import | Data Pipeline / Reference Data |
| DAT-002 | SDL-B/T2 | Filter + Multi-result | Data Quality | Data Quality Console |
| DAT-003 | SDL-B/T2 | Filter + Multi-result | Reconciliation | Reconciliation Workspace |
| DAT-004 | SDL-A/T2 | Detail | Data Source Detail | Data Pipeline Detail |
| DAT-005 | SDL-A/T2 | Detail | Data Lineage | Data Lineage / Provenance |
| DAT-006 | SDL-A/T2 | Detail | Data Freshness | Data Quality |
| DAT-007 | SDL-A/T2 | Detail + Tabs | Data Source Config Detail (connection, import schedule, sync params) | Data Pipeline Detail |
| DAT-101 | SDL-A/T2 | Detail | Import Config | Configuration |
| DAT-102 | SDL-A/T2 | Detail | Quality Rules Config | Configuration |
| DAT-103 | SDL-A/T2 | Detail | Reconciliation Config | Configuration |
| DAT-104 | SDL-A/T2 | Detail | Lineage Config | Configuration |
| DAT-200 | SDL-A/T2 | Detail | Dataset Detail | Data Pipeline Detail |
| DAT-201 | SDL-A/T2 | Detail | Validation Detail | Data Quality Detail |
| DAT-202 | SDL-A/T2 | Detail | Refresh Status | Data Pipeline Status |
| FRM-001 | SDL-A/T2 | Detail | Formula Library | Formula Registry |
| FRM-002 | SDL-A/T2 | Detail | Formula Detail | Formula Workbench |
| FRM-101 | SDL-A/T2 | Detail | Formula Builder | Formula Workbench |
| FRM-102 | SDL-A/T2 | Detail | Formula Test | Formula Workbench |
| GOV-001 | SDL-A/T2 | Detail | Certification | Governance / Approval Workflow |
| GOV-002 | SDL-A/T2 | Detail | Certification Detail | Governance Detail |
| SET-001 | SDL-A/T2 | Detail + Tabs | Settings (Profile, Notifications, Security) | Configuration Workspace |
| SET-002 | SDL-A/T2 | Detail | User Preferences | Configuration |
| SET-003 | SDL-A/T2 | Detail | System Config | Configuration |
| SET-004 | SDL-A/T2 | Detail | Integration Config | Configuration |
| SYS-101 | SDL-A/T2 | Detail | Company & Standards | Admin / Configuration |
| SYS-102 | SDL-A/T2 | Detail | Users | Admin / Security |
| SYS-103 | SDL-A/T2 | Detail | Roles & Permissions | Admin / Security |
| SYS-104 | SDL-A/T2 | Detail | Audit Log | Admin / Audit |
| SYS-105 | SDL-A/T2 | Detail | System Monitor | Admin / Monitoring |
| SYS-106 | SDL-A/T2 | Detail | Locale Settings | Admin / i18n |
| AUTH-001 | SDL-G/T3 | Form (dedicated page) | Login / Authentication | Authentication / Session Entry |
| UID-001 | SDL-A/T2 | Detail | KPI Explain Panel | UI Component / Reference |
| UID-002 | SDL-A/T2 | Detail | Prototype UI | UI Component / Reference |

---

## 3. CURRENT SDL PATTERN USAGE ANALYSIS

### 3.1 Pattern Distribution

| Pattern | Screens Using | Contexts | Notes |
|---------|---------------|----------|-------|
| SDL-A/T1 (Master List) | 6 | PFL, SEC, ORD, ACC, HOM | Standard CRUD list with KPI strip |
| SDL-A/T2 (Detail + Tabs) | 38 | All contexts | Dominant pattern for detail screens |
| SDL-G (Modal Form) | 12 | PFL, ACC, ORD, APA | Create/Edit/Action modals |
| SDL-B/T2 (Filter + Multi-result) | 14 | APA, CAS, CFN, DAT, TAX, TSX | Analytical/Reporting screens |
| PATTERN-004 (Dashboard + Tabs) | 4 | ANL, TAX, TSX, HOM | Analytics dashboards |
| PATTERN-005 (Workflow Form) | 1 | ANL | Multi-step workflow |

### 3.2 Pattern Gaps Identified

| Missing Pattern | Needed For | Current Workaround |
|-----------------|------------|-------------------|
| Portfolio Overview / Dashboard | PFL-001 (uses SDL-A/T1 but needs KPI dashboard) | SDL-A/T1 with KPI strip |
| Position/Holdings Analysis | PFL-002c (uses SDL-A/T2 tab but needs specialized view) | Tab within detail |
| Security/Instrument Detail | SEC-002a (uses SDL-A/T2 but mixed content) | Tabbed detail |
| Trading/Transaction Entry | ORD-002b, ACC-002b/c (use SDL-G but need wizard for complex) | Simple modal |
| Portfolio Performance / Returns | ANL-001 (uses PATTERN-004 but mixed with risk) | Tabbed dashboard |
| Risk Analytics | ANL-001 Risk tab (embedded in dashboard) | Tab within dashboard |
| Financial Statement Analysis | CFN-001/002/003 (use SDL-B but need statement layout) | Filter + matrix |
| Valuation Workbench | CFN-003/004, ANL-002 (use workflow/form) | Mixed patterns |
| Cash Management / Reconciliation | ACC-001, CAS-001/002 (use SDL-A/B) | Mixed patterns |
| Data Quality Console | DAT-002 (uses SDL-B but needs quality focus) | Filter + table |
| Formula Workbench | FRM-001/002/101/102 (use SDL-A/T2 but need editor) | Detail views |
| Configuration Workspace | SET, SYS, APA-101/102, CFN-101/102 (all SDL-A/T2) | Generic detail |

---

## 4. DOMAIN-TO-PATTERN MAPPING MATRIX

| Business Capability | Domain | Current Pattern | Recommended Financial Pattern |
|---------------------|--------|-----------------|------------------------------|
| Portfolio List + KPI | PFL | SDL-A/T1 | **Portfolio Overview Pattern** (specialized KPI dashboard + master list) |
| Portfolio Detail | PFL | SDL-A/T2 (5 tabs) | **Portfolio Master-Detail Pattern** (context-aware tabs) |
| Portfolio Create/Edit | PFL | SDL-G | **Transaction Entry Pattern** (with cash management) |
| Positions Analysis | PFL | SDL-A/T2 (tab) | **Position/Holdings Analysis Pattern** (summary bar + filterable table) |
| Transactions History | PFL | SDL-A/T2 (tab) | **Transaction List Pattern** (filterable, paginated) |
| Security Search | SEC | SDL-A/T1 | **Security Master List Pattern** |
| Security Detail | SEC | SDL-A/T2 (4 tabs) | **Security Detail Pattern** (market data + valuation + events) |
| Order List | ORD | SDL-A/T1 | **Order Management List Pattern** |
| Order Detail | ORD | SDL-A/T2 (2 tabs) | **Order Detail Pattern** (status + fills) |
| Order Entry | ORD | SDL-G | **Trading Entry Pattern** (instrument, qty, price, validation) |
| Portfolio Analytics | ANL | PATTERN-004 | **Analytical Workspace Pattern** (KPI + multi-tab analysis) |
| Rebalance Workflow | ANL | PATTERN-005 | **Valuation Workbench Pattern** (multi-step with confirmation) |
| Cash Flow Statement | ACC | SDL-A/T1 (3 tabs) | **Financial Statement Pattern** (period comparison + drill-down) |
| Cash Forecasting | CAS | SDL-B/T2 | **Cash Forecasting Pattern** (scenario + variance) |
| DuPont/ROE Analysis | CFN | SDL-B/T2 | **Financial Statement Analysis Pattern** (tree + matrix + chart) |
| Valuation (DCF/WACC) | CFN | SDL-B/T2 | **Valuation Workbench Pattern** (assumptions → calculation → sensitivity) |
| Tax Management | TAX | PATTERN-004 | **Tax Analytics Pattern** (lots + harvesting + reporting) |
| Multi-Period Workspace | TSX | PATTERN-004 | **Analytical Workspace Pattern** (matrix + chart + brush) |
| Data Quality | DAT | SDL-B/T2 | **Data Quality Console Pattern** (coverage + freshness + validation) |
| Formula Registry | FRM | SDL-A/T2 | **Formula Workbench Pattern** (registry + editor + test) |
| Settings/Admin | SET/SYS | SDL-A/T2 | **Configuration Workspace Pattern** (categorized sections) |

---

## 5. LAYOUT PRIMITIVES IN USE (Tier 2)

| Primitive | Screens Using | Implementation Status |
|-----------|---------------|----------------------|
| Page Header (Z-CMD) | All 75 | ✅ Consistent |
| KPI Strip (Z-SUB) | 25+ | ✅ Consistent |
| Tab Bar (Z-WORK) | 30+ | ✅ Consistent |
| Filter/Query Toolbar (Z-AUX) | 20+ | ⚠️ Inconsistent placement |
| Data Table (nts-t-grid) | 40+ | ⚠️ Varying column configs |
| Modal Shell (Z-DLG-BODY/Z-DLG-CMD) | 12 | ✅ Consistent |
| Chart Container | 15+ | ⚠️ Inline SVG, not reusable |
| Metric Cards | 20+ | ⚠️ Varying layouts |
| Breadcrumb/Context Nav | 10+ | ❌ Missing/broken in prototype |
| Pagination | 15+ | ✅ Consistent |
| Empty/Loading/Error States | All | ⚠️ Varying implementations |
| Confirmation Dialog | 8+ | ✅ Consistent |

---

## 6. KEY FINDINGS & ISSUES

### 6.1 Pattern Misalignment

1. **PFL-001** uses SDL-A/T1 (Master List) but functions as a **Portfolio Overview Dashboard** — needs Portfolio Overview Pattern
2. **ANL-001** uses PATTERN-004 but mixes Performance, Allocation, Risk, Rebalance — each tab needs specialized pattern
3. **CFN-001~004** all use SDL-B/T2 but are fundamentally different: DuPont (statement analysis), ROIC (valuation), FCFF (DCF), WACC (cost of capital) — each needs distinct pattern
3. **ACC-001** uses SDL-A/T1 with 3 tabs but is a **Financial Statement** — needs statement layout with period comparison
4. **SEC-002a** mixes market data, valuation, statistics, corporate actions in tabs — needs Security Detail Pattern with proper section hierarchy
5. **TSX-001** uses PATTERN-004 but is a **Multi-Period Matrix Workspace** — needs specialized matrix+chart pattern

### 6.2 Navigation & Context Issues

- **AppSidebar.vue routes are broken** — don't match router paths (SOURCE_MAP.md §4.1)
- **ScreenTemplate.vue not used consistently** — only HOM-001, ACC-001 use it
- **Context contracts defined in SPEC §14 but not implemented** in prototype
- **Breadcrumb not synchronized** — hardcoded in ScreenTemplate

### 6.3 Implementation Gaps (from SOURCE_MAP.md)

- Variant naming inconsistency in ViewModel/CSS files
- i18n not centralized — each ViewModel has own `t()` function
- Mock data hardcoded in ViewModels (LOCKED_V2)
- Missing state machine implementation (only basic loading/loaded)
- Chart implementation uses inline SVG, not reusable components
- CSS design tokens mix `--uk-app-*` and legacy `--primary`, `--bg`

---

## 7. NEXT STEPS

### Phase B: Pattern Architecture Definition
1. Define **Financial Pattern Catalog** with 15+ specialized patterns
2. Establish **Layout Primitives** (Tier 2) with contracts
3. Define **Business Patterns** (Tier 3) mapping to financial use cases
4. Create **Domain-Specific Layout Rules** (Tier 4) per business system

### Phase C: SPEC Redesign Priority Order
1. **PFL** (Portfolio) — Core investment domain, 5 screens
2. **ACC** (Cash Flow) — Corporate finance, 6 screens
3. **SEC** (Securities) — Reference data + market, 4 screens
4. **ORD** (Orders) — Transaction domain, 3 screens
5. **ANL** (Analytics) — Analytics workspace, 2 screens
6. **CFN** (CFO Analytics) — Valuation/statement analysis, 6 screens
7. **DAT** (Data) — Platform, 10 screens
8. **TAX, TSX, FRM, CAS, APA** — Remaining corporate finance
9. **SET, SYS, GOV, UID, HOM** — Shared platform

---

*End of Inventory — Ready for Phase B Pattern Architecture*