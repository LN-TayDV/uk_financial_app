# UK Financial App - Prototype Screen Registry

> **MOCK DATA FIRST** - All screens in this prototype use mock data/fixtures from
`.claude/screens/prototype/src/mocks/`. No backend integration.
> **Prototype only** - Changes are scoped to `.claude/screens/prototype/` only.

## Registry Purpose

This registry maps MATRIX.md Screen IDs to prototype routes, components, mock data files, and presentation modes.

## Context Mapping

| Context | Description                            | Route Base   | Mock Data Path     | Status     |
|---------|----------------------------------------|--------------|--------------------|------------|
| HOM     | Home                                   | /home        | mocks/home/        | ✅ Complete |
| PFL     | Portfolio                              | /portfolio   | mocks/portfolio/   | 🔲 Pending |
| SEC     | Securities                             | /securities  | mocks/securities/  | 🔲 Pending |
| ORD     | Orders                                 | /orders      | mocks/orders/      | 🔲 Pending |
| ACC     | Accounts                               | /accounts    | mocks/accounts/    | 🔲 Pending |
| TAX     | Tax                                    | /tax         | mocks/tax/         | 🔲 Pending |
| ANL     | Analytics                              | /analytics   | mocks/analytics/   | 🔲 Pending |
| SET     | Settings                               | /settings    | mocks/settings/    | 🔲 Pending |
| APA     | Phải thu (Accounts Payable/Receivable) | /apa         | mocks/apa/         | 🔲 Pending |
| CAS     | Cash Flow                              | /cashflow    | mocks/cashflow/    | 🔲 Pending |
| CFN     | CFO Analytics                          | /cfo         | mocks/cfo/         | 🔲 Pending |
| DAT     | Data                                   | /data        | mocks/data/        | 🔲 Pending |
| FRM     | Forecasting                            | /forecasting | mocks/forecasting/ | 🔲 Pending |
| GOV     | Governance                             | /governance  | mocks/governance/  | 🔲 Pending |
| SYS     | System                                 | /system      | mocks/system/      | 🔲 Pending |
| TSX     | Treasury                               | /treasury    | mocks/treasury/    | 🔲 Pending |
| UID     | UID                                    | /uid         | mocks/uid/         | 🔲 Pending |

## Complete Screen Inventory

### HOM - Home

| Screen ID | Name          | Route | Component          | Mock Data                      | Status        | Notes                     |
|-----------|---------------|-------|--------------------|--------------------------------|---------------|---------------------------|
| HOM-001   | CFO Dashboard | /home | views/HomeView.vue | mocks/home/dashboard.mock.json | ✅ Implemented | Vertical slice - complete |

### PFL - Portfolio

| Screen ID | Name                  | Route                              | Component                                    | Mock Data                              | Status     | Notes               |
|-----------|-----------------------|------------------------------------|----------------------------------------------|----------------------------------------|------------|---------------------|
| PFL-001   | Portfolio List        | /portfolio/list                    | views/portfolio/PortfolioListView.vue        | mocks/portfolio/list.mock.json         | 🔲 Pending | Need to implement   |
| PFL-002   | Portfolio Detail      | /portfolio/detail/:id              | views/portfolio/PortfolioDetailView.vue      | mocks/portfolio/detail.mock.json       | 🔲 Pending | Need to implement   |
| PFL-002b  | Create/Edit Portfolio | /portfolio/form/:id?               | views/portfolio/PortfolioFormView.vue        | mocks/portfolio/form.mock.json         | 🔲 Pending | Modal/route variant |
| PFL-002c  | Positions Tab         | /portfolio/detail/:id/positions    | views/portfolio/PortfolioPositionsTab.vue    | mocks/portfolio/positions.mock.json    | 🔲 Pending | Tab component       |
| PFL-002d  | Transactions Tab      | /portfolio/detail/:id/transactions | views/portfolio/PortfolioTransactionsTab.vue | mocks/portfolio/transactions.mock.json | 🔲 Pending | Tab component       |

### SEC - Securities

| Screen ID | Name            | Route                              | Component                                    | Mock Data                              | Status     | Notes             |
|-----------|-----------------|------------------------------------|----------------------------------------------|----------------------------------------|------------|-------------------|
| SEC-001   | Security Search | /securities/search                 | views/securities/SecuritiesSearchView.vue    | mocks/securities/search.mock.json      | 🔲 Pending | Need to implement |
| SEC-002   | Security Detail | /securities/detail/:id             | views/securities/SecuritiesDetailView.vue    | mocks/securities/detail.mock.json      | 🔲 Pending | Need to implement |
| SEC-002b  | Price Chart     | /securities/detail/:id/price-chart | views/securities/SecuritiesPriceChartTab.vue | mocks/securities/price-chart.mock.json | 🔲 Pending | Tab               |
| SEC-002c  | Statistics      | /securities/detail/:id/statistics  | views/securities/SecuritiesStatsTab.vue      | mocks/securities/stats.mock.json       | 🔲 Pending | Tab               |
| SEC-003   | Watchlist       | /securities/watchlist              | views/securities/SecuritiesWatchlistView.vue | mocks/securities/watchlist.mock.json   | 🔲 Pending |                   |

### ORD - Orders

| Screen ID | Name         | Route              | Component                         | Mock Data                     | Status     | Notes       |
|-----------|--------------|--------------------|-----------------------------------|-------------------------------|------------|-------------|
| ORD-001   | Order List   | /orders/list       | views/orders/OrdersListView.vue   | mocks/orders/list.mock.json   | 🔲 Pending |             |
| ORD-002   | Order Detail | /orders/detail/:id | views/orders/OrdersDetailView.vue | mocks/orders/detail.mock.json | 🔲 Pending |             |
| ORD-002b  | Create Order | /orders/create     | views/orders/OrdersCreateView.vue | mocks/orders/create.mock.json | 🔲 Pending | Modal/route |

### ACC - Accounts

| Screen ID | Name            | Route                  | Component                                | Mock Data                         | Status     | Notes |
|-----------|-----------------|------------------------|------------------------------------------|-----------------------------------|------------|-------|
| ACC-001   | Account Balance | /accounts/balance      | views/accounts/AccountsBalanceView.vue   | mocks/accounts/balance.mock.json  | 🔲 Pending |       |
| ACC-002   | Account Detail  | /accounts/detail/:id   | views/accounts/AccountsDetailView.vue    | mocks/accounts/detail.mock.json   | 🔲 Pending |       |
| ACC-002b  | Deposit         | /accounts/deposit/:id  | views/accounts/AccountsDepositModal.vue  | mocks/accounts/deposit.mock.json  | 🔲 Pending | Modal |
| ACC-002c  | Withdraw        | /accounts/withdraw/:id | views/accounts/AccountsWithdrawModal.vue | mocks/accounts/withdraw.mock.json | 🔲 Pending | Modal |

### TAX - Tax

| Screen ID | Name           | Route                      | Component                       | Mock Data                      | Status     | Notes |
|-----------|----------------|----------------------------|---------------------------------|--------------------------------|------------|-------|
| TAX-001   | Tax Management | /tax/management            | views/tax/TaxManagementView.vue | mocks/tax/management.mock.json | 🔲 Pending |       |
| TAX-001b  | Tax Lots       | /tax/management/lots       | views/tax/TaxLotsTab.vue        | mocks/tax/lots.mock.json       | 🔲 Pending | Tab   |
| TAX-001c  | Wash Sales     | /tax/management/wash-sales | views/tax/TaxWashSalesTab.vue   | mocks/tax/wash-sales.mock.json | 🔲 Pending | Tab   |
| TAX-002   | Tax Report     | /tax/report                | views/tax/TaxReportView.vue     | mocks/tax/report.mock.json     | 🔲 Pending |       |

### ANL - Analytics

| Screen ID | Name                | Route                            | Component                                   | Mock Data                             | Status     | Notes |
|-----------|---------------------|----------------------------------|---------------------------------------------|---------------------------------------|------------|-------|
| ANL-001   | Portfolio Analytics | /analytics/portfolio             | views/analytics/PortfolioAnalyticsView.vue  | mocks/analytics/portfolio.mock.json   | 🔲 Pending |       |
| ANL-001b  | Performance         | /analytics/portfolio/performance | views/analytics/PortfolioPerformanceTab.vue | mocks/analytics/performance.mock.json | 🔲 Pending | Tab   |
| ANL-001c  | Allocation          | /analytics/portfolio/allocation  | views/analytics/PortfolioAllocationTab.vue  | mocks/analytics/allocation.mock.json  | 🔲 Pending | Tab   |
| ANL-001d  | Risk                | /analytics/portfolio/risk        | views/analytics/PortfolioRiskTab.vue        | mocks/analytics/risk.mock.json        | 🔲 Pending | Tab   |
| ANL-002   | Rebalance           | /analytics/rebalance             | views/analytics/RebalanceView.vue           | mocks/analytics/rebalance.mock.json   | 🔲 Pending |       |

## Design Principles (MOCK DATA FIRST)

1. **All data** comes from `mocks/` directory - no backend calls
2. **Consistent state** - shared Pinia stores for cross-screen consistency where business relationships exist
3. **Mock identification** - data clearly marked as MOCK in components/stores
4. **Fixtures organized** by context and screen ID
5. **Adapter pattern** - mock services separate from UI components
6. **Prototype scope** - only `.claude/screens/prototype/` is modified

## Implementation Order (Vertical Slice → All Screens)

1. **Vertical Slice** (HOM-001) - ✅ Done
2. **Core Workflow** (PFL-001, PFL-002, SEC-001, SEC-002, ORD-001, ORD-002, ACC-001, ACC-002) - P0
3. **Supporting** (TAX, ANL, SET basic) - P1
4. **Legacy/Extended** (APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID) - As needed per task scope

## Registry Maintenance

- Update `status` when implementing each screen
- Add mock data files when needed
- Maintain route/component mappings
- Track tab/modal variants separately
