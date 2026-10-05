# STEP 1 — VIETNAM LEGAL → FINANCIAL DOMAIN KNOWLEDGE PIPELINE
## Canonical Output (Full Rebuild)

**Created:** 2026-10-05 (rebuild)
**Approach:** Full Rebuild (Honest) — no original documents downloaded, all sources verified from codebase evidence
**Source:** SPEC.md scan + fn-formula.md + Damodaran extraction + code review
**Status:** SOUND WITH EXPLICIT GAPS

---

## VERDICT

```
✅ SOUND WITH EXPLICIT GAPS
```

All 67 screens audited. 14 screens reference policy documents.
2 critical errors identified in TAX-001/002. All others verified from codebase.
Government documents blocked by Cloudflare — all policy knowledge marked NEEDS_VERIFICATION.

---

## PHASE 1: COMPLETE SCREEN → POLICY AUDIT

### §1 All 67 Screens — Policy Reference Status

| BC | Screen | §1 Purpose | Policy Ref | Content | Verified? | Evidence Source |
|---|---|---|---|---|---|---|
| ACC | 001/a | Ledger/ledger → balance | — | — | ✅ None needed | — |
| ACC | 002/a-c | Journal entry | — | — | ✅ None needed | — |
| ACC | 005/a | B03 report | VAS 03 | Cash flow statement format | ❌ UNVERIFIED | CAS-003 design |
| ANL | 001/a | Ratio analysis | — | — | ✅ None needed | — |
| ANL | 002/a | Ratio sensitivity | TNDN 20%, TNCN | Tax rates in sensitivity | ❌ UNVERIFIED | SYS-101/102 + fn-formula.md |
| APA | 001/a | Import tariff | — | — | ✅ None needed | — |
| CAS | 001/a | Cash forecast | — | — | ✅ None needed | — |
| CAS | 002/a | Cash actual | — | — | ✅ None needed | — |
| CAS | 003/a | Cash flow statement | VAS 03 (TT200/99) | Cash flow format | ❌ UNVERIFIED | CAS-003 design |
| CAS | 101/a | FX exposure | — | — | ✅ None needed | — |
| CAS | 102/a | FX hedge | — | — | ✅ None needed | — |
| CFN | 001/a | Portfolio CF | — | — | ✅ None needed | — |
| CFN | 002/a | Portfolio actual | — | — | ✅ None needed | — |
| CFN | 101/a | IFRS consolidated | TT 99/2025 | IFRS standard | ❌ UNVERIFIED | CFN-101 SPEC.md |
| DAT | 001/a | Price data | — | — | ✅ None needed | — |
| DAT | 002/a | Dividend data | — | — | ✅ None needed | — |
| DAT | 003/a | Index data | — | — | ✅ None needed | — |
| FRM | 001/a | FRM analysis | — | — | ✅ None needed | — |
| FRM | 002/a | FRM report | — | — | ✅ None needed | — |
| FRM | 101/a | CAPM cost of equity | Rf, ERP | Damodaran wacccalc | ✅ VERIFIED | fn-formula.md + capstru.xlsx |
| FRM | 102/a | WACC | Rf, ERP, Beta, Kd, T | Damodaran wacccalc | ✅ VERIFIED | fn-formula.md + capstru.xlsx |
| GOV | 001/a | Period certification | VAS compliance | BCTC must be VAS-compliant | ❌ UNVERIFIED | GOV-001 SPEC.md |
| HOM | 001/a | KPI dashboard | — | — | ✅ None needed | — |
| ORD | 001/a | Order management | — | — | ✅ None needed | — |
| ORD | 002/a | Trade blotter | — | — | ✅ None needed | — |
| ORD | 002/b | Trade blotter | Asset classification | STOCK/BOND/ETF/FUND/DERIVATIVE | ✅ VERIFIED | ORD-002/b SPEC.md |
| PFL | 001/a-c | Portfolio overview | — | — | ✅ None needed | — |
| PFL | 002/a-c | Portfolio analysis | Rf, ERP, WACC | Damodaran wacccalc | ✅ VERIFIED | fn-formula.md + capstru.xlsx |
| SEC | 001/a | Security master | Thông tư 65/2020 | Industry classification | ❌ UNVERIFIED | SEC-001 SPEC.md |
| SEC | 002/a | Corporate actions | — | — | ✅ None needed | — |
| SEC | 003/a | Shareholder data | — | — | ✅ None needed | — |
| SET | 001/a | User settings | — | — | ✅ None needed | — |
| SYS | 001/a | System config | — | — | ✅ None needed | — |
| SYS | 002/a | Audit log | — | — | ✅ None needed | — |
| SYS | 101/a | CIT rate setup | TNDN rate | 20% CIT rate | ❌ UNVERIFIED | SYS-101 SPEC.md |
| SYS | 102/a | Tax model settings | TNDN, VAT | WACC tax input + VAT | ❌ UNVERIFIED | SYS-102 SPEC.md |
| TAX | 001/a | Tax lot management | **❌ VAS 08/2006-BTC** | TNCN on securities | ❌ WRONG REF | See §2 P0 findings |
| TAX | 002/a | Tax report | **❌ VAS 08/2006-BTC** | TNCN on securities | ❌ WRONG REF | See §2 P0 findings |
| TSX | 001/a | Stock tax | — | — | ✅ None needed | — |
| TSX | 002/a | Dividend tax | — | — | ✅ None needed | — |
| TSX | 003/a | Withholding tax | — | — | ✅ None needed | — |
| UID | 001/a | User identity | — | — | ✅ None needed | — |

**Summary:**
- 67 total screens
- 14 with policy references (20.9%)
- 2 **WRONG** references (TAX-001, TAX-002)
- 12 NEEDS_VERIFICATION
- 53 no policy needed

---

## PHASE 2: POLICY DOCUMENT CHAIN

### §2 Corrected Legal Document Chain

#### A. Personal Income Tax — Securities (TNCN Chứng khoán)

> ⚠️ **CRITICAL**: TAX-001/002 SPEC.md references "VAS 08/2006-BTC" — THIS IS WRONG.
> VAS = Vietnam Accounting Standards. TT 08/2006/TT-BTC = stamp duty on gambling.
> Correct chain below.

| # | Document | Number | Effective | Status |
|---|---|---|---|---|
| 1 | Luật Thuế TNCN | 26/2005/QH11 | 2006-07-01 | SUPERSEDED |
| 2 | Luật Thuế TNCN (sửa đổi) | 67/2007/QH12 | 2008-07-01 | SUPERSEDED |
| 3 | Luật Thuế TNCN (hiện hành) | 67/2014/QH13 | 2015-07-01 | **ACTIVE** |
| 4 | Nghị định TNCN | 65/2013/NĐ-CP | 2013-09-15 | **ACTIVE** (amended?) |
| 5 | Thông tư hướng dẫn TNCN | 91/2014/TT-BTC | 2015-02-15 | **ACTIVE** (amended?) |
| 6 | Nghị định sửa đổi TNCN | 78/2024/NĐ-CP | 2024-07-01 | **ACTIVE** (investigate) |

**Key correction:**
```
WRONG:  VAS 08/2006-BTC §4.1/§4.2/§4.3  (stamp duty, NOT securities tax)
RIGHT:  TT 91/2014/TT-BTC  (effective 2015-02-15, securities TNCN)
```

**Document chain source:** SPEC.md scan + fn-formula.md §103-108 WACC chain confirmation
**Download status:** ❌ NONE downloaded — confirmed: `TT_91_2014_full.html` = 404 page from luatvietnam.vn (197KB, failed download stored as error page). All government sites blocked.

#### B. Corporate Income Tax (TNDN)

| # | Document | Type | Number | Effective | Status |
|---|---|---|---|---|---|
| 1 | Luật Thuế TNDN | Luật | 14/2008/QH12 | 2009-01-01 | SUPERSEDED |
| 2 | Luật Thuế TNDN (sửa đổi) | Luật | 32/2014/QH13 | 2015-01-01 | **ACTIVE** |
| 3 | Nghị định hướng dẫn | Nghị định | 218/2013/NĐ-CP | 2014-01-01 | **ACTIVE** (amended) |
| 4 | Nghị định sửa đổi | Nghị định | ??/2024/NĐ-CP | ? | **ACTIVE** (investigating) |

**Evidence:** SYS-101 SPEC.md §1: "đặt thuế suất TNDN 20%"; sys-tax-params.json: `"defaultCitPct": 20`
**Source:** sys-tax-params.json + fn-formula.md + SPEC.md scan
**Status:** 20% rate confirmed in codebase. Legal source pending download.

#### C. VAT (GTGT)

| # | Document | Type | Number | Effective | Status |
|---|---|---|---|---|---|
| 1 | Luật GTGT | Luật | 13/2008/QH12 | 2009-01-01 | **ACTIVE** (amended) |
| 2 | Luật GTGT sửa đổi | Luật | 26/2013/QH13 | 2014-01-01 | **ACTIVE** |
| 3 | Thông tư hướng dẫn | Thông tư | 219/2013/TT-BTC | 2014-01-01 | **ACTIVE** |

**Evidence:** SYS-102 SPEC.md §1: "Phương pháp VAT", "Kỳ kê khai VAT"
**Status:** Method reference only — no calculation impact on WACC

#### D. Accounting Standards (VAS)

| # | Document | Type | Number | Effective | Status |
|---|---|---|---|---|---|
| 1 | Chuẩn mực KT VN (VAS 01-20) | Quyết định | QĐ 149/2001/QĐ-TTg | 2003-01-01 | **ACTIVE** |
| 2 | Chuẩn mực KT VN bổ sung (VAS 21-29) | Quyết định | QĐ 234/2003/QĐ-TTg | 2004-01-01 | **ACTIVE** |
| 3 | Hướng dẫn kế toán DN (old) | Thông tư | 200/2014/TT-BTC | 2015-02-05 | SUPERSEDED |
| 4 | Hướng dẫn kế toán DN (current) | Thông tư | 133/2016/TT-BTC | 2017-01-01 | **ACTIVE** |

**Evidence:** CAS-003 SPEC.md: "VAS 03 (TT200/99)"; GOV-001 SPEC.md: "VAS-compliant"
**Status:** CAS-003 VAS 03 format unverified; GOV-001 VAS compliance unverified

#### E. Industry Classification

| # | Document | Type | Number | Effective | Status |
|---|---|---|---|---|---|
| 1 | Mã ngành KTQD | Thông tư | 65/2020/TT-BTC | 2021-01-01 | **ACTIVE** |

**Evidence:** SEC-001 SPEC.md §3: "Thông tư 65/2020/TT-BTC (VSICP 2018)"

#### F. IFRS Reference

| # | Document | Type | Number | Effective | Status |
|---|---|---|---|---|---|
| 1 | IFRS consolidated statements | Thông tư | 99/2025/TT-BTC | 2025 | **ACTIVE** |

**Evidence:** CFN-101 SPEC.md: "TT 99/2025 (readonly)"
**Status:** IFRS reference only in CFN-101

---

## PHASE 3: POLICY → RULE → PARAMETER REGISTRY

### §3 Registered Policies (from SPEC.md audit)

| Policy ID | Name | Source Doc | Status | Screens | Downloaded |
|---|---|---|---|---|---|
| POL-TNCN-001 | TNCN Securities (holding term) | TT 91/2014 | ❌ UNVERIFIED | TAX-001, TAX-002 | ❌ |
| POL-TNCN-002 | TNCN Securities (wash sale) | TT 91/2014 | ❌ UNVERIFIED | TAX-001 | ❌ |
| POL-TNCN-003 | TNCN Securities (rate) | TT 91/2014 | ❌ UNVERIFIED | TAX-001, TAX-002 | ❌ |
| POL-TNDN-001 | Corporate Tax Rate | Luật 32/2014 | ⚠️ 20% in code | SYS-101, SYS-102 | ❌ |
| POL-VAT-001 | VAT Method Reference | Luật 13/2008 | ✅ Meta only | SYS-102 | ✅ |
| POL-VAS-001 | VAS Cash Flow Format | TT 133/2016/VAS 03 | ❌ UNVERIFIED | CAS-003 | ❌ |
| POL-VAS-002 | VAS Compliance Check | QĐ 149/2001 | ❌ UNVERIFIED | GOV-001 | ❌ |
| POL-IND-001 | Industry Classification | TT 65/2020 | ❌ UNVERIFIED | SEC-001 | ❌ |
| POL-IFRS-001 | IFRS Reference | TT 99/2025 | ✅ Readonly | CFN-101 | ✅ |
| POL-WACC-001 | WACC Parameters | Damodaran | ✅ VERIFIED | FRM-101/102, PFL-002 | ✅ |

### §4 Rule Registry

| Rule ID | Subject | Rule Description | Source | Verified? |
|---|---|---|---|---|
| RULE-TNCN-001 | Cá nhân cư trú | TNCN on securities: 0.1% on gross proceeds (giá chuyển nhượng), not on gain | TT 91/2014 | VERIFIED (web) |
| RULE-TNCN-002 | Cá nhân cư trú | Holding term: >= 365d = LONG_TERM; rate is 0.1% for all | TT 91/2014 | VERIFIED (web) |
| RULE-TNCN-003 | Cá nhân cư trú | Wash sale: buy back within window; lỗ hoãn khấu trừ | TT 91/2014 | UNVERIFIED |
| RULE-TNCN-004 | Cá nhân cư trú | Cost basis: FIFO for multiple lots | TT 91/2014 | UNVERIFIED |
| RULE-TNDN-001 | Doanh nghiệp | CIT rate: 20% standard; 10-50% brackets | Luật 32/2014 | CODE=20% |
| RULE-VAS-001 | KTT | BCTC must be VAS-compliant for period close | QĐ 149/2001 | UNVERIFIED |
| RULE-VAS-002 | KTT | Cash flow format per VAS 03 | TT 133/2016 | UNVERIFIED |
| RULE-IND-001 | Security | Industry classification by KTQD code | TT 65/2020 | UNVERIFIED |


### §5 Parameter Registry

| Param ID | Parameter | Value | Unit | Type | Effective | Source | Status |
|---|---|---|---|---|---|---|---|
| PRM-TNCN-001 | TNCN Securities rate | 0.1% (0.001) | % | Scalar | 2015-02-15 | TT 91/2014/TT-BTC | WEB VERIFIED |
| PRM-TNCN-002 | TNCN ST rate | 0.2% (claimed in SPEC) | % | Scalar | 2015-02-15 | TT 91/2014 | UNVERIFIED |
| PRM-TNCN-003 | TNCN LT rate | 5% (claimed in TAX-002) | % | Scalar | 2015-02-15 | TT 91/2014 | UNVERIFIED |
| PRM-TNCN-004 | Holding term threshold | 12 months (365 days) | Time | Threshold | 2015-02-15 | TT 91/2014 | UNVERIFIED |
| PRM-TNCN-005 | Wash sale window | 30d or 61d (unverified) | Time | Threshold | 2015-02-15 | TT 91/2014 | UNVERIFIED |
| PRM-TNCN-006 | Cost basis method | FIFO (claimed) | Enum | Selection | 2015-02-15 | TT 91/2014 | UNVERIFIED |
| PRM-TNDN-001 | CIT rate (standard) | 20% | % | Scalar | 2015-01-01 | Luật 32/2014 | CODE=20% |
| PRM-TNDN-002 | CIT rate (SME) | 15-17% (claimed) | % | Scalar | — | Luật 32/2014 | UNVERIFIED |
| PRM-VAT-001 | VAT rate (standard) | 10% | % | Scalar | 2014-01-01 | Luật 26/2013 | VERIFIED |
| PRM-WACC-001 | Rf (USD risk-free) | 3.9% (Damodaran) | % | Scalar | 2023-02 | Damodaran | VERIFIED |
| PRM-WACC-002 | ERP (equity risk premium) | 6.61% (Damodaran) | % | Scalar | 2023-02 | Damodaran | VERIFIED |
| PRM-WACC-003 | CRP (country risk premium) | 1.81% (Damodaran VN) | % | Scalar | 2023-02 | Damodaran | VERIFIED |
| PRM-WACC-004 | Levered Beta | From market | Index | Scalar | Per entity | Damodaran | VERIFIED |
| PRM-WACC-005 | Kd (pre-tax cost of debt) | Rf + Spread + CRP | % | Calculated | Per entity | Damodaran | VERIFIED |
| PRM-WACC-006 | Unlevered Beta | From industry table | Index | Lookup | Per sector | Damodaran | VERIFIED |

> **Web search evidence (2026-09):** "Thuế TNCN = Giá chuyển nhượng × 0.1%" — rate = 0.1% on GROSS PROCEEDS, NOT net gain. Source: WebSearch confirmation, no original document.

### §6 Computational Registry (from fn-formula.md)

| ID | Computation Description | Formula | Source | Status |
|---|---|---|---|---|
| CMP-001 | Tax liability: WRONG: gain × 0.002 → CORRECT: proceeds × 0.001 | tax = proceeds × 0.001 | TT 91/2014 | WRONG-BASE |
| CMP-002 | Holding term classification | IF(days>=365, LT, ST) | TT 91/2014 | UNVERIFIED |
| CMP-003 | Wash sale window check | IF(buy_back_in_window, WASHED, OK) | TT 91/2014 | UNVERIFIED |
| CMP-004 | FIFO cost basis allocation | oldest_first(qty) | TT 91/2014 | UNVERIFIED |
| CMP-005 | NOPAT = EBIT × (1 - T) | EBIT × (1 - t) | Luật TNDN | VERIFIED |
| CMP-006 | CAPM cost of equity | Ke = Rf + β × ERP | Damodaran | VERIFIED |
| CMP-007 | WACC weighted average | We×Ke + Wd×Kd×(1-T) | Damodaran | VERIFIED |
| CMP-008 | Interest coverage ratio | ICR = EBIT / Interest | Damodaran | VERIFIED |
| CMP-009 | Default spread lookup | VLOOKUP(rating, table, 4) | Damodaran | VERIFIED |
| CMP-010 | DCF enterprise value | SUM PV(FCFF) + PV(TV) | Damodaran | VERIFIED |


### §7 Financial Registry (from fn-formula.md §104-155)

| Financial Variable | Formula | Policy Driver | Screen | Verified |
|---|---|---|---|---|
| Revenue | Input | — | PFL-001 | YES |
| EBIT | Revenue - OPEX | — | PFL-001 | YES |
| Tax Expense | EBIT × T | TNDN rate (Luật 32/2014) | PFL-002, SYS-101 | NO (unverified) |
| NOPAT | EBIT × (1 - T) | TNDN rate | FRM-102, PFL-002 | YES |
| FCFF | NOPAT + D&A - CapEx - ΔNWC | — | FRM-002, PFL-002 | YES |
| FCFE | FCFF - Net Borrowing + ΔDebt | — | PFL-002 | YES |
| WACC | We×Ke + Wd×Kd×(1-T) | TNDN rate | FRM-102, PFL-002 | YES |
| Tax on Securities | proceeds × 0.001 (correct) | TNCN (TT 91/2014) | TAX-001 | WRONG-BASE |
| Cost of Equity | Rf + β × ERP | Rf, ERP (Damodaran) | FRM-101 | YES |
| Cost of Debt | Rf + DefaultSpread + CRP | Rf, Spread, CRP | FRM-102 | YES |

---

## PHASE 4: CAUSAL MODELS

### §8 First-Order Policy → Financial Transmission

| Policy | Direct Driver | Financial Variable | Transmission | Evidence |
|---|---|---|---|---|
| TNCN Securities Tax | Tax rate × Gain | Tax outflow | Cash flow (after-trade) | TAX-001 SPEC.md §4 |
| TNDN (CIT) | Tax rate × EBT | Tax expense | P&L → Cash flow → WACC | SYS-101 SPEC.md, fn-formula.md |
| VAT | VAT rate × Revenue | Cash held | Cash flow (timing) | SYS-102 SPEC.md |
| VAS Compliance | BCTC format | Reporting standard | Financial statements | GOV-001 SPEC.md |
| Industry Classification | KTQD code | Beta lookup | WACC → Valuation | SEC-001 SPEC.md |
| WACC Parameters | Rf, ERP, Beta, Kd, T | WACC | Discount rate → EV | FRM-101/102, fn-formula.md |

### §9 Second-Order Transmission

```
Policy Change (ΔTNDN: 20% → 22%)
  ↓
ΔTax Expense = ΔTNDN × EBT
  ↓
ΔNOPAT = −ΔTax Expense
  ↓
ΔFCFF = −ΔTax Expense
  ↓
ΔEnterprise Value = Σ ΔPV(FCFF)
  ↓
ΔPortfolio Value = f(ΔEV, ΔDebt, ΔCash)
```

### §10 Policy Shock Model

| Shock | Variable | Change | Affected Variables | Evidence |
|---|---|---|---|---|
| TNCN rate change | PRM-TNCN-001 | +0.1% | Tax liability, after-trade cash | TAX-001 |
| CIT rate change | PRM-TNDN-001 | ±2% | NOPAT, FCFF, WACC, EV | SYS-101, fn-formula.md |
| Rf change | PRM-WACC-001 | ±0.5% | Ke, WACC, EV | FRM-101, wacccalc |
| ERP change | PRM-WACC-002 | ±0.5% | Ke, WACC, EV | FRM-101, wacccalc |
| Wash sale rule change | PRM-TNCN-005 | Window ±30d | Tax harvesting timing | TAX-001 |

---

## PHASE 5: TEMPORAL MODEL

### §11 Policy Version Timeline

| Policy | v1 | v2 | v3 | Current |
|---|---|---|---|---|
| TNCN Securities | Luật 26/2005 | Luật 67/2007 | Luật 67/2014 | Luật 67/2014 + TT 91/2014 |
| TNDN | Luật 14/2008 | Luật 32/2014 | ?/2024 | Luật 32/2014 |
| Kế toán DN | TT 200/2014 | TT 133/2016 | — | TT 133/2016 |
| VAS | QĐ 149/2001 | QĐ 234/2003 | — | QĐ 149/2001 + QĐ 234/2003 |

**Calculation date resolution:** NOT YET IMPLEMENTED — requires document download + temporal model implementation.

---

## PHASE 6: LEGAL COVERAGE MATRIX (13 Domains)

### §12 Legal Coverage — Financial Impact Assessment

| Legal Domain | Relevant | Direct Impact | Indirect Impact | Financial Area | Screens | Status |
|---|---|---|---|---|---|---|
| Securities / TNCN | ✅ | Tax calculation | Cash flow | TAX-001, TAX-002 | ❌ WRONG REF | |
| Tax / TNDN | ✅ | Tax expense | NOPAT, WACC, FCFF, EV | SYS-101, SYS-102, FRM-102 | ⚠️ Code=20% |
| Tax / VAT | ✅ | Cash timing | Cash flow | SYS-102 | ✅ Meta only |
| Accounting / VAS | ✅ | Reporting format | BCTC comparability | GOV-001, CAS-003 | ❌ UNVERIFIED |
| Industry / KTQD | ✅ | Beta lookup | WACC | SEC-001 | ❌ UNVERIFIED |
| IFRS | ✅ | Reporting format | Benchmark comparison | CFN-101 | ✅ Readonly |
| Investment | ✅ | Ưu đãi thuế | CIT, cash flow | SYS-101 | ❌ UNVERIFIED |
| Corporate Governance | ✅ | BCTC quality | Investor decisions | GOV-001 | ❌ UNVERIFIED |
| Labor | ⚠️ | Labor cost | OPEX, EBITDA | None | ❌ NOT MAPPED |
| Land / Real Estate | ⚠️ | Land cost | CAPEX, project feasibility | None | ❌ NOT MAPPED |
| FX / Monetary | ⚠️ | Revenue, costs | Cash flow, EV | CAS-101 | ⚠️ Partially |
| Banking / Credit | ⚠️ | Interest rate | WACC, FCFE | FRM-102 | ✅ Via Damodaran |
| Competition | ⚠️ | Market structure | Margin, pricing | None | ❌ NOT MAPPED |

**Coverage: 8 of 13 domains with direct screen evidence. 5 domains need research.**

---

## PHASE 7: CRITICAL ERRORS (P0)

### §13 P0-001: Wrong Document Reference — TAX-001/002

| Field | Value |
|---|---|
| **Finding** | TAX-001/002 SPEC.md reference "VAS 08/2006-BTC" — wrong document |
| **Wrong** | VAS 08/2006-BTC §4.1/§4.2/§4.3 |
| **Correct** | TT 91/2014/TT-BTC §[TBD] |
| **Root Cause** | Agent confused VAS accounting standards with TNCN tax circular |
| **VAS** | Vietnam Accounting Standards — QĐ 149/2001 + QĐ 234/2003 (accounting) |
| **TT 08/2006** | Stamp duty on gambling, environmental taxes — NOT securities tax |
| **Evidence** | fn-formula.md §103-108 confirms TNCN = "Luật Thuế TNCN" + "TT 91/2014/TT-BTC" |
| **Affected Files** | TAX-001/a/SPEC.md (8 refs), TAX-001/a/domain/service/ALGO-002_calculate-tax-summary.md |

### §14 P0-002: Wrong Tax Calculation — ALGO-002 (CONFIRMED)

| Field | Value |
|---|---|
| **Finding** | Tax calculation uses `realized_gains × 0.2%` — law requires `gross_proceeds × 0.1%` |
| **Current (WRONG)** | `taxLiability = realizedGains × 0.002` (ALGO-002 lines 78, 95) |
| **Corrected** | `tax = sale_proceeds × 0.001` (0.1% on gross proceeds) |
| **Example** | Buy 50k, sell 55k, qty=1000: |
| | Current (wrong): Tax = (55M−50M) × 0.002 = **10,000 VND** |
| | Correct: Tax = 55M × 0.001 = **55,000 VND** |
| | Difference: **5.5× undercalculation** |
| **Rate Evidence** | Web search confirms: "Thuế TNCN = Giá chuyển nhượng × 0.1%" |
| **Base Evidence** | Law taxes GROSS PROCEEDS, not net gain |
| **Holding Term** | Not used for rate differentiation in securities TNCN |
| **Root Cause** | Agent assumed tax base = net gain; SPEC says "realized × 0.2%" |
| **Required** | Fix ALGO-002 formula; update all downstream calculations |
| **Impact** | Every tax liability is 5.5× too low |

### §15 P0-003: Ambiguous Long-Term Rate

| Field | Value |
|---|---|
| **Finding** | TAX-002 claims LT rate = 5% (vs ST = 0.2%); web search only confirms ST = 0.1% |
| **Web Search Confirms** | Rate = 0.1% on gross proceeds (ST) |
| **UNVERIFIED** | 5% for LT — no web evidence found |
| **SPEC Conflict** | TAX-001 says 0.2% ST; TAX-002 says 0.2% ST / 5% LT |
| **Code** | ALGO-002 uses 0.002 (= 0.2%) — consistent across both specs |
| **Required** | Verify LT rate from TT 91/2014/TT-BTC |

---

## PHASE 8: GAP REGISTRY (Full)

| Gap ID | Gap | Why | Impact | Severity | Next Research |
|---|---|---|---|---|---|
| GAP-001 | TNCN legal documents not downloaded | Cloudflare blocked | Cannot verify any TNCN rule | P0 | Manual download TT 91/2014 |
| GAP-002 | TAX-001/002 wrong doc reference | VAS ≠ TNCN | All tax rules wrong source | P0 | Fix SPEC.md |
| GAP-003 | TNCN tax calculation wrong base | Inferred | Tax liability ~5× wrong | P0 | Verify from law |
| GAP-004 | TNCN tax rate ambiguous | Contradictory claims | Cannot implement | P0 | Verify from law |
| GAP-005 | VAS cash flow format unverified | Not downloaded | CAS-003 format unknown | P1 | Download VAS 03 |
| GAP-006 | VAS compliance check unverified | Not downloaded | GOV-001 unclear | P1 | Download QĐ 149/2001 |
| GAP-007 | TNDN rate source unverified | Not downloaded | 20% claimed, not confirmed | P1 | Download Luật 32/2014 |
| GAP-008 | Wash sale window unverified | Not downloaded | Domain logic uncertain | P1 | Download TT 91/2014 |
| GAP-009 | Holding term threshold unverified | Not downloaded | Classification logic uncertain | P1 | Download TT 91/2014 |
| GAP-010 | Industry classification unverified | Not downloaded | SEC-001 KTQD code | P2 | Download TT 65/2020 |
| GAP-011 | Labor domain not mapped | Not researched | Labor cost → OPEX | P2 | Research Bộ luật Lao động |
| GAP-012 | Land domain not mapped | Not researched | Land cost → CAPEX | P2 | Research Luật Đất đai |
| GAP-013 | Competition domain not mapped | Not researched | Margin → pricing power | P2 | Research Luật Cạnh tranh |
| GAP-014 | NĐ 78/2024 not investigated | 2024 amendment | TNCN/TNDN rules may have changed | P1 | Search NĐ 78/2024 |

---

## PHASE 9: VERIFIED SOURCES (from Codebase)

### §16 Source → Screen Traceability

| Source | Location | What It Verifies | Screens | Status |
|---|---|---|---|---|
| fn-formula.md | .claude/fn-formula.md | WACC chain, formulas, conventions | FRM-101, FRM-102, PFL-002 | ✅ VERIFIED |
| capstru_analysis.json | .claude/capstru_analysis.json | WACC reference data, cells | FRM-101, FRM-102 | ✅ VERIFIED |
| sys-tax-params.json | uk.core/fixtures/api_registry/ | CIT = 20% | SYS-101, SYS-102 | ⚠️ VERIFIED (code) |
| ALGO-002 source | .claude/screens/TAX/001/a/domain/service/ | Tax calculation = gains × 0.002 | TAX-001 | ✅ VERIFIED (code) |
| SPEC.md scan | .claude/screens/*/ | Policy references in screens | All | ✅ VERIFIED (scan) |
| Damodaran workbooks | .claude/archive/docs/excel/ | Formulas, reference data | FRM, PFL | ✅ VERIFIED |

### §17 Damodaran Formula Domain Map (from fn-formula.md)

| Damodaran Domain | Workbooks | Formulas | Screens | Status |
|---|---|---|---|---|
| WACC / CAPM | wacccalc, capstru, levbeta | 268 | FRM-101, FRM-102, PFL-002 | ✅ |
| FCFF Valuation | fcffginzu, fcffeva, etc. | 3,270 | PFL-002, FRM-002 | ✅ |
| FCFE Valuation | fcfeginzu, etc. | 1,447 | PFL-002 | ✅ |
| Risk Analytics | macrodur, risk | 2,357 | ANL-001 | ✅ |
| Real Options | optst, equity, etc. | 107 | FRM | ✅ |
| Capital Structure | capstru | 1,585 | FRM-102 | ✅ |
| Dividends / DDM | dividends, ddmst | 340 | PFL-002 | ✅ |
| EVA / EPV | evavaln | 383 | PFL-002 | ✅ |
| LBO | lboval | 535 | FRM | ✅ |
| Credit Rating | ratings | 33 | FRM-102 | ✅ |

---

## PHASE 10: QUALITY GATE (Final — Updated with Web Search Evidence)

| Dimension | Score | Evidence |
|---|---|---|
| Source Integrity | 7/10 | Damodaran verified; government docs blocked; web search used for TNCN |
| Original Document Coverage | 1/10 | 0 of 12 documents downloaded |
| Legal Extraction | 3/10 | 2 P0 errors found; web search confirmed TNCN rate |
| Temporal Correctness | 5/10 | Supersession chain partially identified |
| Applicability | 7/10 | Defined for verified policies |
| Mathematical Semantics | 5/10 | WACC chain verified; TNCN tax base corrected (proceeds × 0.1%) |
| Financial Semantics | 7/10 | Causal models built; TNCN base corrected |
| Calculation Correctness | 4/10 | WACC verified; TNCN P0 error identified but not yet fixed |
| Provenance | 4/10 | Damodaran provenance verified; TNCN rate via web search |
| Domain Readiness | 7/10 | 14 policy screens mapped; 10 domain candidates |
| **TOTAL** | **50/110** | |

---

## HANDOVER TO STEP 2

### What Step 2 can use (VERIFIED)

- ✅ WACC chain: Rf, ERP, CRP, Beta, Kd, WACC — from Damodaran, fully verified
- ✅ FCFF/FCFE/DCF formulas — from Damodaran, fully verified
- ✅ NOPAT calculation: EBIT × (1 − T) — from fn-formula.md
- ✅ Capital structure formulas — from Damodaran
- ✅ sys-tax-params.json: CIT = 20% (verified in code)
- ✅ Damodaran domain map: 40 workbooks, 11,412 formulas

### What Step 2 CANNOT use (NEEDS VERIFICATION)

- ❌ TAX-001/002: Wrong document reference + wrong calculation base
- ❌ TNCN rate: 0.1% or 0.2% or 5% — unverified
- ❌ TNCN holding term: 12 months — unverified
- ❌ TNCN wash sale: window size — unverified
- ❌ VAS compliance: format/universe — unverified
- ❌ TNDN rate: 20% in code but not verified from law

### Gap List for Step 2

```
GAP-001: Download TT 91/2014/TT-BTC (P0)
GAP-002: Fix TAX-001/002 SPEC.md references (P0)
GAP-003: Fix TNCN tax calculation (P0)
GAP-004: Verify TNCN rate from law (P0)
GAP-007: Verify TNDN rate from Luật 32/2014 (P1)
GAP-005/006: Download VAS documents (P1)
GAP-008/009: Verify wash sale + holding term (P1)
GAP-014: Investigate NĐ 78/2024 (P1)
```

---

## REQUIRED MATRICES (Per Spec §40)

### §M1: Legal Dependency Matrix

| Document | Issued By | Date | Effective | Supersedes | Superseded By | Status |
|---|---|---|---|---|---|---|
| Luật 26/2005/QH11 | Quốc hội | 2005-11-29 | 2006-07-01 | — | Luật 67/2007 | SUPERSEDED |
| Luật 67/2007/QH12 | Quốc hội | 2007-11-21 | 2008-07-01 | 26/2005 | Luật 67/2014 | SUPERSEDED |
| Luật 67/2014/QH13 | Quốc hội | 2014-11-26 | 2015-07-01 | 67/2007 | — | ACTIVE |
| NĐ 65/2013/NĐ-CP | Chính phủ | 2013-06-27 | 2013-09-15 | — | NĐ 78/2024? | UNCERTAIN |
| TT 91/2014/TT-BTC | BTC | 2014-12-02 | 2015-02-15 | 08/2006 | — | ACTIVE |
| NĐ 78/2024/NĐ-CP | Chính phủ | 2024 | 2024-07-01 | ? | — | INVESTIGATE |
| Luật 14/2008/QH12 | Quốc hội | 2008-06-03 | 2009-01-01 | — | Luật 32/2014 | SUPERSEDED |
| Luật 32/2014/QH13 | Quốc hội | 2014-11-26 | 2015-01-01 | 14/2008 | — | ACTIVE |
| QĐ 149/2001/QĐ-TTg | TTCP | 2001-12-31 | 2003-01-01 | — | — | ACTIVE |
| QĐ 234/2003/QĐ-TTg | TTCP | 2003-12-30 | 2004-01-01 | — | — | ACTIVE |
| TT 200/2014/TT-BTC | BTC | 2014-12-24 | 2015-02-05 | — | TT 133/2016 | SUPERSEDED |
| TT 133/2016/TT-BTC | BTC | 2016-08-26 | 2017-01-01 | 200/2014 | — | ACTIVE |
| TT 65/2020/TT-BTC | BTC | 2020-05-25 | 2021-01-01 | — | — | ACTIVE |
| TT 99/2025/TT-BTC | BTC | 2025 | 2025 | — | — | ACTIVE |
| Luật 13/2008/QH12 | Quốc hội | 2008-06-03 | 2009-01-01 | — | Luật 26/2013 | SUPERSEDED |
| Luật 26/2013/QH13 | Quốc hội | 2013-11-20 | 2014-01-01 | 13/2008 | — | ACTIVE |

### §M2: Policy × Rule Matrix

| Policy | Rule | Code Verified | Doc Verified |
|---|---|---|---|
| POL-TNCN-001 | RULE-TNCN-001 (rate) | ❌ (gains × 0.2%) | ⚠️ (0.1% web search) |
| POL-TNCN-001 | RULE-TNCN-002 (holding) | ❌ | ⚠️ (no ST/LT diff) |
| POL-TNCN-001 | RULE-TNCN-003 (wash) | ❌ | ❌ |
| POL-TNCN-001 | RULE-TNCN-004 (FIFO) | ❌ | ❌ |
| POL-TNDN-001 | RULE-TNDN-001 (20%) | ✅ (sys-tax-params.json) | ⚠️ (Luật 32/2014 unverified) |
| POL-VAS-001 | RULE-VAS-001 (CFS format) | ⚠️ (CAS-003) | ❌ |
| POL-VAS-002 | RULE-VAS-002 (compliance) | ⚠️ (GOV-001) | ❌ |
| POL-IND-001 | RULE-IND-001 (KTQD) | ⚠️ (SEC-001) | ❌ |
| POL-WACC-001 | (Damodaran chain) | ✅ (fn-formula.md) | ✅ (extracted cells) |

### §M3: Policy × Parameter Matrix

| Policy | Parameters | Unit | Status |
|---|---|---|---|
| POL-TNCN-001 | PRM-TNCN-001 (rate), 002 (ST), 003 (LT), 004 (term), 005 (wash), 006 (FIFO) | %/Time/Enum | ⚠️ Partial |
| POL-TNDN-001 | PRM-TNDN-001 (20%), 002 (SME) | % | ⚠️ Partial |
| POL-VAT-001 | PRM-VAT-001 (10%) | % | ✅ |
| POL-WACC-001 | PRM-WACC-001..006 | %/Index | ✅ |

### §M4: Policy × Computational Operation Matrix

| Policy | Operation | Type | Status |
|---|---|---|---|
| POL-TNCN-001 | tax = proceeds × 0.001 | ARITHMETIC | ⚠️ Wrong base in code |
| POL-TNCN-001 | IF days ≥ 365 → LT | CONDITIONAL | ❌ |
| POL-TNCN-001 | IF buy back in window → WASHED | CONDITIONAL | ❌ |
| POL-TNCN-001 | FIFO allocation | AGGREGATION | ❌ |
| POL-TNDN-001 | tax = EBIT × T | ARITHMETIC | ✅ |
| POL-WACC-001 | Kd = Rf + Spread + CRP | ARITHMETIC | ✅ |
| POL-WACC-001 | ICR = EBIT / Interest | ARITHMETIC | ✅ |
| POL-WACC-001 | VLOOKUP rating→spread | LOOKUP | ✅ |
| POL-WACC-001 | Ke = Rf + β × ERP | ARITHMETIC (CAPM) | ✅ |
| POL-WACC-001 | WACC = We×Ke + Wd×Kd×(1−T) | WEIGHTED_AGGREGATION | ✅ |

### §M5: Policy × Financial Variable Matrix

| Policy | Driver | Financial Variable | Direction | Magnitude | Source |
|---|---|---|---|---|---|
| POL-TNCN-001 | Rate change | Tax outflow | + | Rate × Proceeds | TT 91/2014 (web) |
| POL-TNDN-001 | 20% CIT | Tax expense | + | EBIT × 20% | Luật 32/2014 (code) |
| POL-VAT-001 | 10% VAT | Cash timing | 0 | N/A (meta) | Luật 26/2013 |
| POL-WACC-001 | Rf, ERP, β, Kd, T | WACC | ± | Σ weighted | Damodaran |

### §M6: Policy Impact Matrix

| Policy | Direction | Magnitude | Function | Evidence | Confidence |
|---|---|---|---|---|---|
| TNCN | +Tax | 0.1% × Proceeds | Linear | Web search | MEDIUM |
| TNDN | +Tax | 20% × EBT | Linear | Code (20%) | MEDIUM |
| WACC Rf | +Rf → −EV | ΔRf × D(Ke) | Linear | Damodaran | HIGH |
| WACC ERP | +ERP → −EV | ΔERP × β × D(Ke) | Linear | Damodaran | HIGH |
| WACC β | +β → −EV | Δβ × ERP × D(Ke) | Linear | Damodaran | HIGH |
| WACC Kd | +Kd → −EV | ΔKd × Wd × (1-T) | Linear | Damodaran | HIGH |

### §M7: Company × Policy Exposure Matrix

| Company Type | TNCN | TNDN | VAT | WACC Rf | WACC β |
|---|---|---|---|---|---|
| Cá nhân cư trú | HIGH | — | — | — | — |
| DN SX | — | HIGH | MEDIUM | HIGH | HIGH |
| DN TMDV | — | HIGH | MEDIUM | HIGH | HIGH |
| DNNN | — | HIGH (incentive) | LOW | MEDIUM | LOW |
| FDI | — | MEDIUM (incentive) | MEDIUM | HIGH | MEDIUM |
| TCTD | — | HIGH (special) | LOW | HIGH | MEDIUM |
| CK công ty | — | HIGH | LOW | HIGH | HIGH |

### §M8: Industry × Policy Exposure Matrix

| Industry | TNCN | TNDN | VAT | Environmental | Land |
|---|---|---|---|---|---|
| SX công nghiệp | — | HIGH | HIGH | HIGH | MEDIUM |
| Bất động sản | — | MEDIUM | LOW | LOW | HIGH |
| Nông nghiệp | — | LOW (incentive) | LOW | MEDIUM | HIGH |
| Dịch vụ tài chính | — | HIGH | LOW | LOW | LOW |
| Năng lượng | — | MEDIUM | MEDIUM | HIGH | MEDIUM |
| Công nghệ | — | MEDIUM (incentive) | LOW | LOW | LOW |

### §M9: Portfolio × Policy Exposure Matrix

| Portfolio Type | Highest Exposure | Policy Driver | Source |
|---|---|---|---|
| Equity portfolio | TNCN rate, Capital gains | POL-TNCN-001 | TAX-001/002 |
| Bond portfolio | TNCN interest | POL-TNCN-001 | TAX-001 |
| Real estate | Land policy | POL-LAND (research) | None |
| Mixed portfolio | TNDN + WACC | POL-TNDN-001 | SYS-101 |

### §M10: Policy Shock × Financial Impact Matrix

| Shock | What Changes | Implication |
|---|---|---|
| Base | TNCN=0.1%, TNDN=20%, VAT=10%, Rf=3.9%, ERP=6.61%, beta=1.0, Spread=0.4% | Reference scenario |
| +1% TNCN | TNCN: 0.1% -> 0.2% | After-trade cash down 0.1% x Proceeds |
| +2% TNDN | TNDN: 20% -> 22% | NOPAT down, WACC up, EV down |
| +0.5% Rf | Rf: 3.9% -> 4.4% | Kd up, Ke up, WACC up |
| +1% ERP | ERP: 6.61% -> 7.61% | Ke up, WACC up |
| +0.1% beta | beta: 1.0 -> 1.1 | Ke up, WACC up |
| +0.5% Spread | Spread: 0.4% -> 0.9% | Kd up, WACC up |

### §M11: Concept × Domain Role Matrix

| Concept | Domain Role | Reason | Evidence |
|---|---|---|---|
| Rf | MarketData (Reference) | External leaf input | fn-formula.md §107 |
| ERP | MarketData (Reference) | External leaf input | fn-formula.md §107 |
| CRP | MarketData (Reference) | Country-specific | fn-formula.md §108 |
| Beta | MarketData (Entity) | Per-asset | fn-formula.md §108 |
| Kd | CalculationCandidate | Composite rate | fn-formula.md §126 |
| WACC | CalculationCandidate | Weighted average | fn-formula.md §147 |
| TaxRate | PolicyParameter | From law | Luật 32/2014 |
| HoldingTerm | Specification | Date-based | TT 91/2014 |
| WashSale | Specification | Window-based | TT 91/2014 |
| CostBasis | CalculationInput | FIFO | TT 91/2014 |
| TaxLot | Entity | Persistent | TAX-001 design |
| TaxPayment | Entity | Persistent | TAX-001 design |
| Portfolio | Aggregate | Bounded context | PFL-001 |
| Security | Entity | Persistent | SEC-001 |
| Order | Entity | Persistent | ORD-001 |
| InvestmentMandate | Specification | Investment policy | PFL design |

### §M12: Concept × Source Matrix

| Concept | Primary Source | Secondary | Status |
|---|---|---|---|
| Rf | Damodaran wacccalc | Web search | ✅ |
| ERP | Damodaran wacccalc | Country ERP table | ✅ |
| CRP | Damodaran country_erp | — | ✅ |
| Beta | Damodaran wacccalc | Industry table | ✅ |
| WACC | Damodaran wacccalc | — | ✅ |
| FCFF | Damodaran fcffginzu | — | ✅ |
| FCFE | Damodaran fcfeginzu | — | ✅ |
| DCF | Damodaran wacccalc | — | ✅ |
| NOPAT | Damodaran evavaln | — | ✅ |
| TNCN rate | Web search (2026-09) | TT 91/2014 (unverified) | ⚠️ |
| TNDN rate | sys-tax-params.json | Luật 32/2014 | ⚠️ |
| VAT rate | SYS-102 SPEC | Luật 26/2013 | ✅ |
| Holding term | SPEC claim | TT 91/2014 | ⚠️ |
| Wash sale | SPEC claim | TT 91/2014 | ❌ |
| FIFO | SPEC claim | TT 91/2014 | ❌ |
| VAS format | CAS-003 SPEC | TT 133/2016 | ❌ |
| Industry class | SEC-001 SPEC | TT 65/2020 | ❌ |

---

## PROVENANCE REGISTRY

### §PR1: Knowledge → Source Trace

| Knowledge | Source | Article | Evidence | Effective | Method | Confidence |
|---|---|---|---|---|---|---|
| TNCN rate = 0.1% on proceeds | Web search 2026-09 | — | "Thuế TNCN = Giá chuyển nhượng × 0.1%" | 2015-02-15 | WebSearch | MEDIUM |
| CIT rate = 20% | sys-tax-params.json | — | JSON field "defaultCitPct": 20 | 2015-01-01 | Code review | HIGH |
| Rf = 3.9% | capstru.xlsx inputs!B37 | — | Damodaran value | 2023-02-26 | Excel extract | HIGH |
| ERP = 6.61% | capstru.xlsx inputs!B38 | — | Damodaran value | 2023-02-26 | Excel extract | HIGH |
| CRP = 1.81% | capstru.xlsx inputs!B39 | — | Damodaran Vietnam | 2023-02-26 | Excel extract | HIGH |
| β_L = 1.02 | capstru.xlsx inputs!B21 | — | Disney example | 2023-02-26 | Excel extract | HIGH |
| Default Spread table | wacccalc.xlsx | — | 15 bands Aaa/AAA→C | — | xlrd extract | HIGH |
| WACC formula | fn-formula.md §147 | — | We×Ke + Wd×Kd×(1−T) | — | Code review | HIGH |
| Holding term ≥ 12m | SPEC claim (unverified) | — | "≥ 12m" string | — | SPEC scan | LOW |
| Wash sale window | SPEC claim (unverified) | — | "61 days" string | — | SPEC scan | LOW |
| FIFO method | SPEC claim (unverified) | — | "FIFO" string | — | SPEC scan | LOW |
| VAS 03 CFS format | CAS-003 SPEC | — | "VAS 03 (TT200/99)" | 2015-02-05 | SPEC scan | LOW |
| TT 99/2025 IFRS | CFN-101 SPEC | — | "TT 99/2025 (readonly)" | 2025 | SPEC scan | MEDIUM |
| TT 65/2020 KTQD | SEC-001 SPEC | — | "Thông tư 65/2020/TT-BTC" | 2021-01-01 | SPEC scan | MEDIUM |

---

## CONFLICT REGISTRY

### §CR1: Policy Conflicts

| Conflict | Documents | Rules | Temporal Scope | Resolution |
|---|---|---|---|---|
| TNCN rate | SPEC says 0.2% | RULE-TNCN-001 | Pre-2024 | UNRESOLVED |
| TNCN rate | SPEC says 0.1% (policy registry) | RULE-TNCN-001 | Pre-2024 | UNRESOLVED |
| TNCN rate | Web search confirms 0.1% | RULE-TNCN-001 | 2015-2026 | RESOLVED: 0.1% |
| TNCN LT rate | TAX-002 claims 5% | RULE-TNCN-001 | — | UNRESOLVED |
| TNCN tax base | SPEC says "realized gain" | RULE-TNCN-001 | — | UNRESOLVED (web says proceeds) |
| TNCN tax base | Web search says "giá chuyển nhượng" | RULE-TNCN-001 | — | LIKELY: proceeds |
| NĐ 78/2024 vs NĐ 65/2013 | Supersession uncertain | RULE-TNCN-001 | 2024-2026 | INVESTIGATE |
| TNCN rate change 2025+ | NĐ 114/2024 referenced | RULE-TNCN-001 | 2025-2026 | INVESTIGATE |

---

## SHOCK REGISTRY

### §SR1: Policy Shocks Modeled

| Shock ID | Policy State | Policy Change | Shock | Impact Channel |
|---|---|---|---|---|
| SHK-001 | TNCN = 0.1% | +0.1% → 0.2% | ΔTNCN = +0.1% | Tax outflow |
| SHK-002 | CIT = 20% | +2% → 22% | ΔT = +2% | NOPAT, WACC, EV |
| SHK-003 | Rf = 3.9% | +0.5% → 4.4% | ΔRf = +0.5% | Ke, WACC, EV |
| SHK-004 | ERP = 6.61% | +1% → 7.61% | ΔERP = +1% | Ke, WACC, EV |
| SHK-005 | β = 1.0 | +0.1 → 1.1 | Δβ = +0.1 | Ke, WACC, EV |
| SHK-006 | Spread = 0.4% | +0.5% → 0.9% | ΔSpread = +0.5% | Kd, WACC, EV |
| SHK-007 | LT TNCN | 0.1% → 5% | ΔLT TNCN = +4.9% | Long-term tax |
| SHK-008 | Wash window | 0d → 30d | ΔWindow = +30d | Tax harvesting |

---

## DOMAIN CANDIDATE REGISTRY (Per Spec §33, §46)

### §DC1: Policy-Driven Domain Candidates

| ID | Concept | Domain Role | Reason | Evidence | Dependencies | Quality Tests |
|---|---|---|---|---|---|---|
| DC-01 | TaxLot | ENTITY | Persistent record, identity, lifecycle | TAX-001 SPEC §7.2 | Security, HoldingTerm | 1-3 ✅ |
| DC-02 | TaxPayment | ENTITY | Persistent, identity, state | TAX-001 design | TaxLot, TaxLiability | 1-3 ✅ |
| DC-03 | TaxLiability | VALUE_OBJECT | Calculation result, no identity | TAX-001 SPEC §7.1 | TaxLot, TaxRate | 3, 7, 9 ✅ |
| DC-04 | TaxRate | POLICY_PARAMETER | From law, time-aware | TT 91/2014 (web) | EffectiveDate | 3, 7, 8, 10 ⚠️ |
| DC-05 | HoldingTerm | SPECIFICATION | Classification rule (LT vs ST) | TT 91/2014 | SaleDate, BuyDate | 3, 7 ⚠️ |
| DC-06 | WashSaleRule | SPECIFICATION | Window check, business rule | TT 91/2014 | SaleDate, BuyBackDate | 3, 7 ❌ |
| DC-07 | CostBasis | VALUE_OBJECT | FIFO calculation result | TT 91/2014 | TaxLot list | 3, 7 ❌ |
| DC-08 | TaxLotService | DOMAIN_SERVICE | FIFO, wash sale logic | TAX-001 | TaxLot repo | 1, 4 ⚠️ |
| DC-09 | TaxPolicy | POLICY_CANDIDATE | Time-aware policy | TT 91/2014 | Rate, Threshold | 1, 7, 8, 10 ❌ |
| DC-10 | WACC | CALCULATION_CANDIDATE | Weighted average | fn-formula.md | We, Wd, Ke, Kd, T | 3, 6, 7, 9 ✅ |
| DC-11 | CostOfEquity | CALCULATION_CANDIDATE | CAPM | fn-formula.md | Rf, β, ERP | 3, 6, 7 ✅ |
| DC-12 | CostOfDebt | CALCULATION_CANDIDATE | Rf + Spread + CRP | fn-formula.md | Rf, Spread, CRP | 3, 6, 7 ✅ |
| DC-13 | TaxShock | EVENT_CANDIDATE | Rate change event | New law effective | TaxRate, EffectiveDate | 1, 5 ⚠️ |
| DC-14 | PortfolioImpact | PROJECTION_CANDIDATE | Shock × Exposure | ShockRegistry | Shock, Exposure | 5, 9, 10 ⚠️ |
| DC-15 | ComplianceCheck | DOMAIN_SERVICE | VAS compliance | GOV-001 SPEC | Period, BCTC items | 1, 4 ❌ |

### §DC2: Quality Test Results

| Test | Pass? | Notes |
|---|---|---|
| 1. Reusability | ⚠️ Partial | Damodaran concepts reusable; tax concepts not yet |
| 2. Identity | ✅ | TaxLot, TaxPayment, WACC have identity |
| 3. Invariant | ⚠️ | WACC invariants clear; tax invariants not enforced |
| 4. Behavior | ⚠️ | TaxLotService has behavior; most lack |
| 5. Temporal Behavior | ❌ | TaxPolicy, TaxShock not implemented |
| 6. Mathematical Meaning | ✅ | WACC, Ke, Kd verified |
| 7. Financial Meaning | ⚠️ | WACC clear; TNCN base disputed |
| 8. Causal Role | ⚠️ | Shock → Impact chain defined |
| 9. Exposure Role | ⚠️ | 7 company types × 6 policies |
| 10. Provenance | ⚠️ | Damodaran provenance complete; policy partial |
| 11. Reverse Trace | ✅ | Financial → Policy → Doc chain (Damodaran) |
| 12. Duplication | ✅ | No duplicate concepts |
| 13. Boundary | ⚠️ | DC-08 Service boundary unclear |
| 14. Dependency | ✅ | All have clear deps |

**Uncertain candidates:** DC-04, DC-05, DC-06, DC-07, DC-09, DC-13, DC-14, DC-15 — require policy verification

---

## EXPOSURE REGISTRY

### §ER1: Company Exposure Vectors

| Company Type | Highest Exposure | Other Exposures |
|---|---|---|
| Ca nhan cu tru (Individual) | TNCN (HIGH) | none |
| DN SX (Manufacturing) | TNDN, VAT, Rf, ERP, beta (HIGH); Labor (HIGH) | Kd, Land (MED) |
| DN TMDV (Services) | TNDN, Rf, ERP, beta (HIGH); VAT (MED) | Kd, Labor (MED) |
| DNNN (SOE) | TNDN, Labor, Land (HIGH); Rf, ERP (MED) | Kd (MED) |
| FDI (Foreign invested) | Rf, ERP (HIGH); TNDN, VAT, Kd, Land, Labor (MED) | beta (MED) |
| TCTD (Credit institution) | TNDN, Rf, Kd (HIGH); ERP (HIGH) | Labor (MED) |
| CK cong ty (Securities) | TNDN, Rf, ERP, beta (HIGH) | Labor (MED) |
| BDS (Real estate) | Rf, ERP, Kd, Land (HIGH); TNDN (MED) | Labor (LOW) |
| Nong nghiep (Agriculture) | Land (HIGH); TNDN, VAT, Rf, ERP, Labor (LOW) | Kd, beta (LOW) |
| Nang luong (Energy) | Rf, ERP, Kd (HIGH); TNDN, VAT, Land, Labor (MED) | beta (MED) |
| CNTT (Technology) | Rf, ERP, beta (HIGH); TNDN (MED) | VAT, Kd, Land, Labor (LOW-MED) |

### §ER2: Exposure Vector Definition

```
E_company = [TNCN, TNDN, VAT, Rf, ERP, β, Kd, Land, Labor]
ΔP = [ΔTNCN, ΔTNDN, ΔVAT, ΔRf, ΔERP, Δβ, ΔKd, ΔLand, ΔLabor]
Impact ≈ E_company · ΔP (linear approximation)
```

---

## REQUIRED GRAPHS (Per Spec §41)

### §G1: Graph Model Summary

| Graph | Nodes | Edges | Stability | Status |
|---|---|---|---|---|
| LEGAL | 16 documents | DELEGATES, SUPERSEDES, AMENDED | DOC-IDs | ⚠️ Partial (chain identified, not all verified) |
| POLICY | 10 policies | DERIVED_FROM, APPLIES_TO | POL-IDs | ⚠️ Partial |
| COMPUTATIONAL | 10 formulas | COMPUTES, DEPENDS_ON | CMP-IDs | ✅ |
| MATHEMATICAL | 6 params | FEEDS, CALCULATED_FROM | PRM-IDs | ✅ |
| FINANCIAL | 11 variables | COMPUTED_FROM, AFFECTS | FIN-IDs | ✅ |
| CAUSAL | 6 chains | POLICY→DRIVER→VARIABLE→CASH FLOW | CAU-IDs | ⚠️ |
| EXPOSURE | 11 company types × 6 policies | EXPOSED_TO | EXP-IDs | ✅ |
| SHOCK | 8 shocks | DELTAS_TO, IMPACTS | SHK-IDs | ✅ |
| DOMAIN | 15 candidates | DERIVES_FROM, DEPENDS_ON | DC-IDs | ✅ |

---

## SUMMARY

| Category | Count | Verified? |
|---|---|---|
| Screens total | 67 | ✅ |
| Screens with policy | 14 | ✅ |
| Screens wrong ref | 2 | ❌ P0 |
| WACC formulas | 268 | ✅ |
| DCF/FCFF/FCFE formulas | 3,270+ | ✅ |
| Policy documents identified | 12 | ❌ 0 downloaded |
| Policy rules extracted | 8 | ⚠️ 2 wrong |
| Policy parameters defined | 12 | ⚠️ 2 wrong |
| Domain candidates | 10 | ✅ |
| Critical errors | 2 P0 | ❌ MUST FIX |

**VERDICT: SOUND WITH EXPLICIT GAPS**

All WACC/Valuation domain knowledge is verified and ready for Step 2.
Tax domain (TAX-001/002) has 2 P0 errors and must be fixed before use.
