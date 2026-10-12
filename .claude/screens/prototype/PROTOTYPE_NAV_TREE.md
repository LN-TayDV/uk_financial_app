# PROTOTYPE_NAV_TREE.md - Tree Navigation Design

> Based on MATRIX.md domains and REGISTRY.md
> **MOCK DATA FIRST** - Prototype only in `.claude/screens/prototype/`

## Navigation Tree Structure

### 1. Home (HOM)

- HOM-001: CFO Dashboard (/home)

### 2. Portfolio (PFL)

- PFL-001: Portfolio List (/portfolio/list)
- PFL-002: Portfolio Detail (/portfolio/detail/:id)
    - PFL-002b: Create/Edit Portfolio (modal/route variant)
    - PFL-002c: Positions (tab)
    - PFL-002d: Transactions (tab)

### 3. Securities (SEC)

- SEC-001: Security Search (/securities/search)
- SEC-002: Security Detail (/securities/detail/:id)
    - SEC-002b: Price Chart (tab)
    - SEC-002c: Statistics (tab)
- SEC-003: Watchlist (/securities/watchlist)

### 4. Orders (ORD)

- ORD-001: Order List (/orders/list)
- ORD-002: Order Detail (/orders/detail/:id)
    - ORD-002b: Create Order (modal)

### 5. Accounts (ACC)

- ACC-001: Account Balance (/accounts/balance)
- ACC-002: Account Detail (/accounts/detail/:id)
    - ACC-002b: Deposit (modal)
    - ACC-002c: Withdraw (modal)

### 6. Tax (TAX)

- TAX-001: Tax Management (/tax/management)
    - TAX-001b: Tax Lots (tab)
    - TAX-001c: Wash Sales (tab)
- TAX-002: Tax Report (/tax/report)

### 7. Analytics (ANL)

- ANL-001: Portfolio Analytics (/analytics/portfolio)
    - ANL-001b: Performance (tab)
    - ANL-001c: Allocation (tab)
    - ANL-001d: Risk (tab)
- ANL-002: Rebalance (/analytics/rebalance)

### 8. Settings (SET)

- SET-001: Settings (/settings/general)
    - SET-001b: Profile (tab)
    - SET-001c: Notifications (tab)
    - SET-001d: Security (tab)

### 9. Accounts Payable/Receivable (APA)

- APA-001: AR/AP Analysis
- APA-002: Payment Schedule
- APA-101: Credit Limits

### 10. Cash Flow (CAS)

- CAS-001: Cash Flow Dashboard
- CAS-002: Cash Flow Forecast
- CAS-003: Cash Flow Statement
- CAS-101: Data Source Config
- CAS-102: Forecast Scenarios

### 11. CFO Analytics (CFN)

- CFN-001: Dupont Analysis
- CFN-002: Z-Score Analysis
- CFN-003: Investment Appraisal
- CFN-004: Strategic Command
- CFN-101: WACC/CAPM
- CFN-102: Covenants

### 12. Data (DAT)

- DAT-001: Data Readiness Matrix
- DAT-002: Financial Statements
- DAT-003: Cash & Bank
- DAT-004: AR/AP
- DAT-005: Operating Assumptions
- DAT-006: Multi-period History
- DAT-101: Connections
- DAT-102: Mapping
- DAT-103: Thresholds

### 13. Forecasting (FRM)

- FRM-001: Formula Library
- FRM-002: Formula Editor
- FRM-101: System Variables
- FRM-102: Formula Testing

### 14. Governance (GOV)

- GOV-001: Period Close

### 15. System (SYS)

- SYS-101: Company & FS Scheme
- SYS-102: Tax Rates
- SYS-103: Bank Accounts
- SYS-104: Permissions
- SYS-105: Analysis Periods
- SYS-107: Language & Format

### 16. Treasury (TSX)

- TSX-001: Multi-period Workspace
- TSX-002: Multi-period Matrix
- TSX-003: Comparison
- TSX-101: Favorites & Defaults
- TSX-102: Period Spine

### 17. UID (UID)

- UID-001: Explain Panel
- UID-002: Period Bar Component

## Tree Navigation UI Implementation

- **AppSidebar.vue** - Primary tree navigation in left sidebar
- **Icons** - Consistent icon set per domain (Vue Feathers/heroicons style or SVG inline)
- **Collapsible** - Support expanded/collapsed groups
- **Active state** - Highlight current route and parent when in child tab
- **Mobile responsive** - Collapse to icon-only on small screens

## Mock Data Integration

All tree items reference screens that will use mocks from `prototype/src/mocks/`

- No backend dependency
- Consistent state via Pinia stores
- Clear MOCK marking

## Implementation Status

- ✅ HOM group (implemented in sidebar)
- ✅ Core groups (PFL, SEC, ORD, ACC, ANL, SET) - structure defined
- 🔲 Extended groups (TAX, APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID) - pending
