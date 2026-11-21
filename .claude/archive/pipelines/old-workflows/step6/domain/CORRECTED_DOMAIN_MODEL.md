# STEP-6 Domain Model — Corrected (2026-10-15)

## 1. Two Business Systems

### BC-14: Investment Portfolio Management
Screens: PFL-001/002(a,b,c,d), SEC-001/002(a,b)/003, ORD-001/002(a,b), ANL-001/002
Core: Portfolio Management, Securities Management, Order Management, Portfolio Analytics

### BC-15: Corporate Financial Management
Screens: ACC-001/002(a,b,c)/003/005/101/102, CFN-001~004/101/102, TAX-001/002, CAS-001~003/101/102, APA-001~003/101/102
Core: Cash Flow & Liquidity, CFO Analytics, Tax, Cash Management, APAR

## 2. Shared Platform (4 subsystems)

### DAT — Data Management
DAT-001~006, DAT-101~103, DAT-104 (validation)
Role: Historical data import, governance, validation

### FRM — Formula Library
FRM-001/002, FRM-101/102
Role: Formula catalog and testing

### GOV — Governance
GOV-001, GOV-002
Role: Period certification, data governance

### SYS — System Configuration
SYS-101~107
Role: System settings, user management

## 3. Historical Data Domain

### Taxonomy
1. Business Historical Data — transactions, positions, orders
2. Historical Data Source — prices, indicators, exchange rates
3. Historical Data Governance — import, validation, correction, audit, versioning
4. Computed Historical Data — metrics, correlations, regressions

### Type Attributes (per data type)
| Type | Owner BC | Shared? | Key attributes |
|---|---|---|---|
| TRANSACTION | BC-14/BC-15 | No | amount, currency, date, counterparty |
| POSITION | BC-14 | No | quantity, price, valuation date |
| ORDER | BC-14 | No | status, execution date, fill price |
| FINANCIAL_STATEMENT | BC-15 | No | period, line item, value |
| MARKET_PRICE | Shared | Yes | symbol, date, close, volume |
| EXCHANGE_RATE | Shared | Yes | from, to, date, rate |
| INDICATOR | Shared | Yes | code, date, value, unit |
| FORECAST_ASSUMPTION | BC-15 | No | scenario, period, assumption |

## 4. Corrections Applied

1. CAS-102 moved from BC-14 (Portfolio NAV/Liquidity) to BC-15 (Cash Flow Forecast Scenarios)
2. boundary_matrix_final.md UNKNOWN rows reduced from 26 to 2
3. Historical data domain model finalized

## 5. Remaining

- [ ] Finalize 2 UNKNOWN rows in boundary matrix
- [ ] Complete extraction for 4 missing Excel files
- [ ] Implement 14 new screens from gap analysis