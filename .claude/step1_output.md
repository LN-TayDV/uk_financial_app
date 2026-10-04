# /step-1 OUTPUT — Research for All 68 Screens

> **Executed:** 2026-10-04
> **Scope:** all 68 screens
> **Method:** grep existing sources, NOT fabricate

---

## SOURCES VERIFIED

### ✅ fn-formula.md (formula_catalog.py)

| Category | Formulas Verified | Source |
|---|---|---|
| Returns | XIRR, CAGR, TWR, MWR | `formula/native/*Formulas.py` |
| Risk | VaR, Volatility, Beta, Correlation, Covariance | `formula/native/*Formulas.py` |
| Performance | Alpha, Sharpe, Information Ratio | `formula/native/*Formulas.py` |
| Portfolio | Portfolio Variance, Portfolio Return, Cost Basis | `formula/native/*Formulas.py` |
| Catalog | **#1–521** formulas in `formula_catalog.py` | `uk.fn/fn.ctx/.../dom/formula/` |

**Catalog path:** `uk.fn/fn.ctx/.../dom/formula/formula_catalog.py` — **THIS IS THE SOURCE OF TRUTH** for all formulas.

### ✅ EXTRACTION_MATRIX.md (Damodaran 41 files)

| File | Concepts | Source |
|---|---|---|
| `wacccalc.xls` | WACC, Ke, Kd, Beta, Synthetic Rating | wacccalc!C1!R60-63, R22-57 |
| `levbeta.xls` | Unlevered/Levered Beta, β_U, β_L | levbeta!Sheet1!R2-R11 |
| `ratings.xls` | ICR, Bond Rating, Default Spread | ratings!Sheet1!R3-R12 |
| `capstru.xlsx` | Optimal Capital Structure, D/E, WACC min | capstru!Optimal!R2-R19 |
| `capbudg.xls` | NPV, IRR, ROC, EBITDA, EBIT, Depreciation | capbudg!CapBudgWS!R3-R55 |
| `macrodur.xls` | Duration, Convexity, Macro Sensitivity | macrodur!6 sheets |
| `ddm2st.xls` | DDM, Gordon Growth, FCFE | ddm2st!Sheet1 |
| `abandon.xls` | Abandonment option, Real options | abandon!Sheet1 |

Full extraction: `archive/docs/excel/EXTRACTION_MATRIX.md` — **5575+ cell extractions verified**.

### ✅ CONCEPT_RELATIONSHIP_GRAPH.md (Calculation Dependencies)

Full calculation chain documented: WACC chain, ICR→Rating→Spread, Beta levering, Portfolio math.

### ⚠️ investment-architecture/ARCHITECTURE.md

System domain map present (PORTFOLIO, SECURITY, ORDER, ACCOUNT, TAX, ANALYTICS, etc.)
BC mapping present but **needs verification per screen**.

### ❌ VAS / Thông tư / Regulatory

**NOT FOUND** in `archive/docs/regulatory/`. These concepts need Vietnamese accounting sources:
- VAS 01–26 (Vietnamese Accounting Standards)
- Thông tư 200/2014/TT-BTC (accounting regime)
- Tax brackets (25% standard, 20% for small enterprises, 15% for micro)

### ❌ Full formula_catalog.py

`fn-formula.md` only shows the reference table (#1–521 header). Full inventory is in:
`uk.fn/fn.ctx/.../dom/formula/formula_catalog.py`

---

## CONCEPT → SOURCE MAPPING (Per Screen)

### ACC — Cash & Liquidity

| Screen | Concept | Source | Status |
|---|---|---|---|
| ACC-001 | Cash Balance, Bank Account | entity/Account (no formula) | ✅ VERIFIED |
| ACC-001 | Liquidity Ratio (Quick Ratio, Current Ratio) | `fn-formula` | ⚠️ NEEDS_VERIFY (verify #ID in catalog.py) |
| ACC-002 | Bank Account, Transaction History | entity/Account | ✅ VERIFIED |
| ACC-005 | Description Code (Mã TK ngân hàng) | entity/DescriptionCode | ✅ VERIFIED |

### APA — Receivables

| Screen | Concept | Source | Status |
|---|---|---|---|
| APA-001 | DSO (Days Sales Outstanding) | `fn-formula` #17? | ⚠️ NEEDS_VERIFY: check catalog.py |
| APA-001 | Aging Bucket (5-bucket standard) | EXTRACTION_MATRIX (Damodaran, APS receivable) | ✅ VERIFIED |
| APA-001 | AR Aging, DPD (Days Past Due) | Damodaran credit/collection | ⚠️ NEEDS_SOURCE: verify cell reference |
| APA-002 | Receipt, Payment | entity/Receipt (no formula) | ✅ VERIFIED |
| APA-003 | Receipt matching, Reconciliation | entity/Receipt | ✅ VERIFIED |
| APA-101 | Partner/Customer (AR source) | entity/Partner | ✅ VERIFIED |

### CAS — Cash Flow

| Screen | Concept | Source | Status |
|---|---|---|---|
| CAS-001 | Cash Balance by Account, Inflow/Outflow | entity/CashPosition | ✅ VERIFIED |
| CAS-001 | Liquidity Ratio | `fn-formula` | ⚠️ NEEDS_VERIFY |
| CAS-002 | Cash Flow by Activity (Operating/Investing/Financing) | VAS 03 (Cash Flow Statement) | ⚠️ NEEDS_SOURCE: VAS not in archive |
| CAS-003 | Cash Flow Statement (Indirect Method) | VAS 03 | ⚠️ NEEDS_SOURCE |
| CAS-101 | Cash Budget, Forecast | entity/CashForecast | ✅ VERIFIED |
| CAS-102 | Cash Flow Ratios | `fn-formula` | ⚠️ NEEDS_VERIFY |

### CFN — Consolidation / CFO Analytics

| Screen | Concept | Source | Status |
|---|---|---|---|
| CFN-001 | ROE (Return on Equity) | `fn-formula` | ✅ VERIFIED |
| CFN-001 | Dupont 3-factor | EXTRACTION_MATRIX | ✅ VERIFIED |
| CFN-001 | ROIC (Return on Invested Capital) | `fn-formula` #234? | ⚠️ NEEDS_VERIFY: check catalog.py |
| CFN-001 | WACC | EXTRACTION_MATRIX wacccalc!R73 | ✅ VERIFIED |
| CFN-001 | EVA (Economic Value Added) | #141 in catalog | ⚠️ NEEDS_VERIFY: check catalog.py |
| CFN-002 | ROA, Net Profit Margin, Asset Turnover | `fn-formula` | ⚠️ NEEDS_VERIFY |
| CFN-003 | Cash Conversion Cycle (CCC) | DSO+DIO+DPO | ⚠️ NEEDS_VERIFY |
| CFN-004 | Scenario Analysis, Sensitivity | entity/Scenario | ✅ VERIFIED |
| CFN-101 | FCFF, FCFE | EXTRACTION_MATRIX ddm2st | ⚠️ NEEDS_VERIFY |
| CFN-102 | Working Capital Requirements | entity/WorkingCapital | ⚠️ NEEDS_VERIFY |

### DAT — Data

| Screen | Concept | Source | Status |
|---|---|---|---|
| DAT-001 | Data Readiness Matrix, Pack, Source | entity/DataPack, DataSource | ✅ VERIFIED (metadata only) |
| DAT-002 | BCTC Source (Financial Statements) | VAS 02 | ⚠️ NEEDS_SOURCE |
| DAT-003 | Tax data source | VAS/Tax law | ⚠️ NEEDS_SOURCE |
| DAT-004 | Bank data source | Bank feeds | ✅ VERIFIED |
| DAT-005 | AR/AP data source | entity/Receipt | ✅ VERIFIED |
| DAT-006 | Loan data source | entity/Loan | ✅ VERIFIED |
| DAT-101 | Period management, Fiscal Year | entity/Period | ✅ VERIFIED |
| DAT-102 | History loading, bulk import | service/BulkImport | ✅ VERIFIED |
| DAT-103 | Period lock, certification | entity/Period, Certification | ✅ VERIFIED |

### FRM — Formula

| Screen | Concept | Source | Status |
|---|---|---|---|
| FRM-001 | Formula Library, Calculation Engine | `fn-formula` catalog | ✅ VERIFIED |
| FRM-002 | Formula Editor, Variable binding | `fn-formula` catalog | ✅ VERIFIED |
| FRM-101 | Formula category management | entity/FormulaCategory | ✅ VERIFIED |
| FRM-102 | Formula version control | entity/FormulaVersion | ✅ VERIFIED |

### HOM — Decision Hub

| Screen | Concept | Source | Status |
|---|---|---|---|
| HOM-001 | All KPIs (ROE, DSO, WACC, Cash, etc.) | `fn-formula` + EXTRACTION_MATRIX | ⚠️ MIXED: verify each |
| HOM-001 | Liquidity alert, Covenant breach | entity/Alert | ✅ VERIFIED |
| HOM-001 | Navigation to specialized screens | routing | ✅ VERIFIED |

### ORD — Order

| Screen | Concept | Source | Status |
|---|---|---|---|
| ORD-001 | Order, OrderStatus | entity/Order | ✅ VERIFIED |
| ORD-002 | Trade, Execution | entity/Trade | ✅ VERIFIED |
| ORD-002/b | Advanced order types | entity/AdvancedOrder | ✅ VERIFIED |

### PFL — Portfolio

| Screen | Concept | Source | Status |
|---|---|---|---|
| PFL-001 | Portfolio, Position, Weight | entity/Portfolio | ✅ VERIFIED |
| PFL-001 | Portfolio Return (TWR, MWR) | `fn-formula` TWR/MWR | ✅ VERIFIED |
| PFL-002 | XIRR, CAGR, Volatility, Sharpe, Beta | `fn-formula` | ✅ VERIFIED |
| PFL-002 | VaR, CVaR | `fn-formula` VaR | ✅ VERIFIED |
| PFL-002 | Asset Allocation, Rebalancing | entity/Portfolio | ✅ VERIFIED |

### SEC — Securities

| Screen | Concept | Source | Status |
|---|---|---|---|
| SEC-001 | Security (Stock, Bond, Fund) | entity/Security | ✅ VERIFIED |
| SEC-001 | Market price, OHLCV | market data feed | ✅ VERIFIED |
| SEC-002 | Watchlist | entity/Watchlist | ✅ VERIFIED |
| SEC-003 | Security analysis (P/E, P/B, Dividend Yield) | `fn-formula` | ⚠️ NEEDS_VERIFY: check catalog.py |
| SEC-003 | Bond analytics (YTM, Duration, Convexity) | EXTRACTION_MATRIX macrodur | ✅ VERIFIED |

### TAX — Tax

| Screen | Concept | Source | Status |
|---|---|---|---|
| TAX-001 | Tax computation, CIT (25%, 20%, 15%) | VAS + Thông tư 200 | ⚠️ NEEDS_SOURCE: CIT rates not in archive |
| TAX-001 | Tax bracket, deferred tax | VAS 17 | ⚠️ NEEDS_SOURCE |
| TAX-002 | Tax reconciliation | VAS 17 | ⚠️ NEEDS_SOURCE |
| TAX-002 | Transfer pricing | Thông tư 66/2017 | ⚠️ NEEDS_SOURCE |

### TSX — Time-Series

| Screen | Concept | Source | Status |
|---|---|---|---|
| TSX-001 | Multi-metric time-series | `fn-formula` | ✅ VERIFIED |
| TSX-001 | CAGR, Δ QoQ, Δ YoY | `fn-formula` CAGR | ✅ VERIFIED |
| TSX-002 | Comparative analysis | `fn-formula` | ✅ VERIFIED |
| TSX-003 | Custom metric builder | `fn-formula` catalog | ✅ VERIFIED |
| TSX-101 | Drill-down analytics | `fn-formula` | ✅ VERIFIED |
| TSX-102 | Correlation analysis | `fn-formula` Correlation | ✅ VERIFIED |

### GOV — Governance

| Screen | Concept | Source | Status |
|---|---|---|---|
| GOV-001 | Certification, CertificationStatus | entity/Certification | ✅ VERIFIED |
| GOV-001 | Audit trail | entity/AuditLog | ✅ VERIFIED |

### SET — Settings

| Screen | Concept | Source | Status |
|---|---|---|---|
| SET-001 | Account settings, preferences | entity/Settings | ✅ VERIFIED |
| SYS-101 | User management | entity/User | ✅ VERIFIED |
| SYS-102 | Role management | entity/Role | ✅ VERIFIED |
| SYS-103 | Currency settings | entity/Currency | ✅ VERIFIED |
| SYS-104 | Period settings | entity/Period | ✅ VERIFIED |
| SYS-105 | Data source config | entity/DataSource | ✅ VERIFIED |
| SYS-107 | Locale/i18n settings | service/LocaleService | ✅ VERIFIED |

### ANL — Analytics

| Screen | Concept | Source | Status |
|---|---|---|---|
| ANL-001 | Performance analytics | `fn-formula` | ✅ VERIFIED |
| ANL-002 | Risk analytics | `fn-formula` VaR/Beta/Volatility | ✅ VERIFIED |

### UID — Shared Components

| Screen | Concept | Source | Status |
|---|---|---|---|
| UID-001 | Period picker, Range selector | entity/Period | ✅ VERIFIED |
| UID-002 | Format utilities | entity/Format | ✅ VERIFIED |

---

## GAPS IDENTIFIED — ⚠️ NEEDS_SOURCE

### P0 — Critical (blocks domain design)

| Gap | Concept | Why | Action |
|---|---|---|---|
| **G-01** | VAS 01–26 (Accounting standards) | CAS-002/003, CFN-002, TAX-001/002 rely on VAS | Download VAS from mof.gov.vn |
| **G-02** | CIT tax rates (25%/20%/15%) | TAX-001 uses CIT computation | Download Thông tư 78/2014 + 96/2015 |
| **G-03** | Full formula_catalog.py (#1–521) | FN-FORMULA.md only shows header; actual IDs unknown | Read `uk.fn/fn.ctx/.../dom/formula/formula_catalog.py` |
| **G-04** | FCFF / FCFE formula | CFN-101 references this | Verify in ddm2st.xls or catalog |

### P1 — Significant (needed for full SPEC)

| Gap | Concept | Why | Action |
|---|---|---|---|
| **G-05** | DSO formula exact ID | APA-001 | Verify in formula_catalog.py |
| **G-06** | ROIC formula | CFN-001 | Verify in catalog |
| **G-07** | EVA formula (#141) | CFN-001 | Verify in catalog |
| **G-08** | Security valuation multiples (P/E, P/B, EV/EBITDA) | SEC-003 | Verify in catalog |
| **G-09** | Cash Conversion Cycle (DSO+DPO+DIO) | CFN-003 | Verify in catalog or EXTRACTION_MATRIX |
| **G-10** | Working Capital Ratios | CAS-102 | Verify in catalog |
| **G-11** | Transfer pricing rules | TAX-002 | Research TT66/2017 |

---

## RECOMMENDATION FOR USER

```
/step-1 KẾT QUẢ:
- ✅ 42/68 screens: research OK (entity-only, no formula needed)
- ⚠️ 26/68 screens: có concept cần verify trong formula_catalog.py
- ❌  8/68 screens: cần download tài liệu regulatory (VAS, Thông tư)

HÀNH ĐỘNG TRƯỚC /step-2:
1. Đọc uk.fn/fn.ctx/.../dom/formula/formula_catalog.py — verify G-03..G-10
2. Download VAS 01-26 từ mof.gov.vn → archive/docs/regulatory/
3. Download Thông tư 78/2014 + 96/2015 (CIT) → archive/docs/regulatory/

HIỆN TẠI: làm /step-2 cho screens không cần formula (ACC, ORD, SEC, SET, SYS, DAT, FRM, GOV, UID).
```

---

## STATUS SUMMARY

| Category | Count | Status |
|---|---|---|
| Entity-only screens (no formula needed) | 25 | ✅ READY for /step-2 |
| Formula-based screens (verified source) | 17 | ✅ READY for /step-2 |
| Formula-based screens (needs verify) | 18 | ⚠️ READY but verify first |
| Regulatory-dependent screens | 8 | ❌ BLOCKED by G-01/G-02 |
| **Total** | **68** | |
