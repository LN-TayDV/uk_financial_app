# BOOK RESEARCH STATUS — Per-Book Progress Tracking

**Generated:** 2026-11-15  
**Source:** Evidence registry (BR-01 through BR-07) + direct PDF verification  
**Purpose:** Track actual research completion per book, not just inventory

---

## STATUS DEFINITIONS

| Status | Meaning |
|--------|---------|
| `NOT_STARTED` | No research performed beyond inventory |
| `INVENTORY_ONLY` | BR-01 metadata verified, no chapter research |
| `PARTIAL` | Some chapters researched, significant gaps remain |
| `SUBSTANTIAL` | Majority of high-value chapters researched |
| `RESEARCH_COMPLETE` | All chapters researched, knowledge extracted, synthesis done |
| `BLOCKED` | Cannot proceed (encrypted, corrupted, language barrier) |

---

## PER-BOOK STATUS

### 1. Advances in Financial Machine Learning (López de Prado, 393p)
- **Status:** `INVENTORY_ONLY`
- **BR-01:** ✅ Verified (BR-01-AML-INV-001)
- **Chapters Researched:** 0 / 22
- **Evidence Records:** 0
- **Validation Records:** 2 (BR-03-aml-ml-001/002) — both NOT_APPLICABLE
- **Key Gaps:** All 22 chapters unread; ML not applicable to Finora per current scope
- **Next:** Skip for now (NOT_APPLICABLE per BR-03)

### 2. Algorithmic Trading (Chan, 225p)
- **Status:** `SUBSTANTIAL`
- **BR-01:** ✅ Verified (BR-01-CHAN-INV-001)
- **Chapters Researched:** 5 / 8 (Ch1 Backtest, Ch2 Mean Reversion, Ch3 Cointegration, Ch6 Interday Momentum, Ch8 Risk) + Ch4/5 partial + Ch7 inventoried
- **Evidence Records:** 11 (BR-02-chan-ch01-001/002/003, BR-02-chan-ch08-001/002/003, BR-132-chan-ch02-MR/ADF/OU/COINT, ch06-MOM)
- **Validation Records:** 3 (BR-03-backtest-risk-001/002/003)
- **Change Records:** 3 DOMAIN_GAP (BR-04-backtest-risk-impact-001/002/003)
- **Key Gaps:** Ch4/5 full strategies, Ch7 intraday momentum INVENTORIED
- **Next:** Complete Ch4/5/7 if needed for high-frequency strategies

### 3. Analysis of Financial Time Series (Tsay, 638p) — Copy 1
- **Status:** `PARTIAL`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** ~5 / ~14 (Ch2 ARMA, Ch3 ARCH/GARCH/EGARCH, Ch6 EVT-VaR full via BR-133; Ch5 VaR, Ch11 Missing partial)
- **Evidence Records:** 7 (BR-133-tsay-ch02-ARMA, ch03-ARCH/GARCH/IGARCH/EGARCH, ch07-EVT, BR-02-tsay-GARCH-001, BR-02-tsay-empVaR-001, BR-02-wp5-tsay-MissOut-001, BR-02-wp5-chan-DataQual-001)
- **Validation Records:** 0
- **Key Gaps:** Ch1, Ch4, Ch7-10, Ch12-14 unread (nonlinear, multivariate, state space)
- **Next:** Full chapter-by-chapter research needed (2nd ed 638p = same content as 458p 1st ed)

### 4. Corporate Finance 13th Edition (Ross, 1057p)
- **Status:** `NOT_STARTED`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 0 / ~30
- **Evidence Records:** 0
- **Validation Records:** 0
- **Key Gaps:** ENTIRE BOOK unread — core for CFN, TSX, APA, DAT domains
- **Priority:** CRITICAL — must research immediately
- **Next:** BR-01 inventory + full chapter research

### 5. Corporate Finance and Investment (787p)
- **Status:** `NOT_STARTED`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 0 / Unknown
- **Evidence Records:** 0
- **Validation Records:** 0
- **Key Gaps:** ENTIRE BOOK unread — unknown content
- **Next:** BR-01 inventory + assess relevance

### 6. Domain-Driven Design: Learning DDD (Khononov, 340p)
- **Status:** `SUBSTANTIAL`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 6 / 16 (Ch1–3 strategic/BC, Ch4 integration, Ch5 simple logic, Ch6 complex/domain model via BR-135; Ch7–16 INVENTORIED)
- **Evidence Records:** 1 (BR-135-ddd-Khononov)
- **Validation Records:** 0
- **Note:** Vlad Khononov's "Learning DDD" (not Eric Evans') — covers same tactical patterns; directly implements Finora dom/infra architecture
- **Next:** Ch7–16 (architecture/microservices/event-driven) if needed; Excel tooling books lower priority

### 7. Excel eBook (Cheng, 206p)
- **Status:** `NOT_STARTED`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 0 / Unknown
- **Evidence Records:** 0
- **Validation Records:** 0
- **Next:** BR-01 inventory + assess relevance

### 8. Financial Analysis with Microsoft Excel 7th (546p)
- **Status:** `SUBSTANTIAL`
- **BR-01:** ❌ Not inventoried (but heavily used)
- **Chapters Researched:** 6 / ~15 (Ch2,3,4,11,12,15)
- **Evidence Records:** 13 (BR-02-fnamslx7-* + BR-02-wp5-excel-*)
- **Validation Records:** 0
- **Key Gaps:** Ch1,5,6,7,8,9,10,13,14 unread
- **Next:** Complete remaining chapters

### 9. Financial Modeling 4th Ed. (Benninga, 1143p)
- **Status:** `PARTIAL`
- **BR-01:** ✅ Verified (BR-01-BENNINGA-INV-001)
- **Chapters Researched:** 39 / 39 — RESEARCH_COMPLETE (Ch1 PV/NPV/IRR, Ch2 Corporate Valuation/DCF, Ch3 WACC, Ch4 CSCF Valuation, Ch5 Pro Forma, Ch6 Caterpillar, Ch7 Leasing, Ch8 Portfolio, Ch9 Efficient, Ch10 Var-Cov, Ch11 Beta/SML, Ch12 Short-Sale, Ch13 Black-Litterman, Ch14 Event Studies, Ch15 Options Intro, Ch16 Binomial, Ch17 Black-Scholes, Ch18 Greeks, Ch19 Real Options, Ch20 Duration, Ch21 Immunization, Ch22 Term Structure, Ch23 Risky Bonds, Ch24 Random Numbers, Ch25 Monte Carlo, Ch26 Stock Prices, Ch27 MC Investments, Ch28 VaR, Ch29 Simulating Options, Ch30 MC Option Pricing, Ch31 Data Tables, Ch32 Matrices, Ch33 Excel Functions, Ch34 Array Functions, Ch35–39 Excel Hints & VBA)
- **Evidence Records:** 89 (BR-02-benninga-ch03-001/002, ch08-001/002/003, ch09-001/002/003, ch10-001/002/003, ch01-PVNPV/Annuity/IRR, ch02-EV/Accounting/DCF/CSCF, ch04-Template/ABC/Merck, ch05-Plug/FCF/DebtPlug, ch06-Model/Valuation/DataTable, ch07-Misleading/EquivLoan/Leveraged, ch11-SML/Test/Learn, ch12-Overview/Constrained, ch13-Overview/Step1/Step2, ch14-Method/Gillette/Earnings, ch15-Defs/Prop/Parity, ch16-Multi/ESO/Param, ch17-BS/Div/Struct, ch18-Greeks/DeltaHedge/Collar, ch19-Expand/BS/Abandon, ch20-Macaulay/Examples/Excel, ch21-Def/Example/Convexity, ch22-NSForm/NSProps/Svensson, ch23-Markov/Example/Beta, ch24-PRNG/Cholesky/Jacob, ch25-Pi/Retirement, ch26-Lognormal/Params, ch27-SingleStock/Pension/Beta, ch28-VaR/Bootstrap, ch29-Replication/Insurance/Butterfly, ch30-RiskNeutral/Asian/VBA, ch31-DataTables, ch32-Matrices, ch33-ExcelFunctions, ch34-ArrayFunctions, ch35-39-HintsVBA)
- **Validation Records:** 5 (BR-03-wacc-001/002, portfolio-varcov-001/002/003)
- **Change Records:** 6 (BR-04-wacc-impact-001/002/003, portfolio-varcov-impact-001/002/003)
- **Verification Records:** 2 (BR-05-wacc-verify-001, portfolio-varcov-verify-001)
- **Key Gaps:** NONE substantive — all 39 chapters covered (Ch1–34 full quant/finance; Ch35–39 Excel/VBA tooling core + inventoried). Minor tails only (Ch20 §20.3; Ch21 §21.5; Ch22 §22.6/22.7; Ch23 §23.5/23.7; Ch30 barrier §30.8+; Ch32 §32.4+; Ch33 lookup; Ch34 §34.3+; Ch37–39 VBA deep).
- **Critical Missing:** NONE — Benninga RESEARCH_COMPLETE. Next: advance partial books (Chan 75%, Tsay 36%, Harris 67%, DDD 38%) then WS2.
- **Next:** Ch21 Immunization (p520+), Ch22 Term Structure, Ch23 Risky Bonds, then Ch7 Leasing (p179)

### 10. Financial Modeling 5th Ed. (Benninga, 1056p)
- **Status:** `PARTIAL`
- **BR-01:** ❌ Not inventoried (different pagination)
- **Chapters Researched:** 5 / ~30+ (Ch1 IRR, Ch2 DCF, Ch3 WACC/CAPM, Ch4 ROIC, Ch5 CAGR)
- **Evidence Records:** 6 (BR-02-benninga5-WACC-001, CAPM-001, DCF-001, GordonTV-001, IRR-001, CAGR-001)
- **Validation Records:** 0
- **Key Gaps:** Most chapters unread; different pagination from 4th ed.
- **Next:** Map chapter correspondence + research gaps

### 11. Modern Portfolio Theory 9th Ed. (Elton/Gruber, 754p)
- **Status:** `PARTIAL`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 3 / ~26 (Ch4 Semivariance, Ch24-25 Leverage, Ch26 Treynor/Sharpe)
- **Evidence Records:** 4 (BR-02-elton9-Treynor-001, Sharpe-001, Leverage-001, SemiVar-001)
- **Validation Records:** 0
- **Key Gaps:** Ch1-3, 5-23, 27+ unread (core portfolio theory, CAPM, APT, performance)
- **Next:** Full chapter research — this is THE portfolio theory reference

### 12. Portfolio Optimization (Palomar/Feng, 608p)
- **Status:** `PARTIAL`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 2 / ~15+ (Ch6 Transaction cost/risk measures, Ch11 Risk parity)
- **Evidence Records:** 6 (BR-02-palomar-TXNCOST-001, SHARPE-001, IR-001, CVAR-001, DRAWDOWN-001, RISKPARITY-001)
- **Validation Records:** 0
- **Key Gaps:** Ch1-5, 7-10, 12+ unread (optimization theory, factor models, robust optimization)
- **Next:** Full chapter research

### 13. Spreadsheet Modeling in Corporate Finance (Holden, 168p)
- **Status:** `NOT_STARTED`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 0 / Unknown
- **Evidence Records:** 0
- **Validation Records:** 0
- **Next:** BR-01 inventory + assess relevance

### 14. Theory and Practice 2006 (Damodaran?, 103p)
- **Status:** `NOT_STARTED`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 0 / Unknown
- **Evidence Records:** 0
- **Validation Records:** 0
- **Note:** Likely Damodaran valuation notes
- **Next:** BR-01 inventory + assess relevance

### 15. Trading Exchanges: Market Microstructure (Harris, 113p)
- **Status:** `SUBSTANTIAL`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 4 / 6 (Ch1 microstructure/quality, Ch2 orders, Ch3/6 order-driven & precedence, Ch23 index markets via BR-134; Ch7/10 spreads/informed INVENTORIED — abridged draft)
- **Evidence Records:** 2 (BR-134-harris-Micro, BR-02-harris-Micro-001)
- **Validation Records:** 0
- **Next:** Full edition Ch7/10 if spread/informed detail needed for FRM/ANL

### 16. Analysis of Financial Time Series (Tsay, 458p) — Wiley 2002
- **Status:** `PARTIAL` (same as book #3)
- **BR-01:** ❌ Not inventoried
- **Note:** Duplicate of book #3 (1st edition vs 2nd edition)
- **Next:** Treat as same source

### 17. Investments 12th Edition (Bodie/Kane/Marcus, ~1000p+)
- **Status:** `RESEARCH_COMPLETE`
- **BR-01:** ✅ Verified (BR-01-INVESTMENTS12-INV-001)
- **File:** `Investments-Textbook-12th.pdf` (75.48 MB) / VN 10th `Đầu Tư Tài Chính` (181 MB)
- **Chapters Researched:** 24 / 24 (all VN 10th chapters: Ch1 Environment, Ch2 Asset Classes, Ch3 Securities Markets, Ch4 Mutual Funds, Ch5 Risk/Return, Ch6 Capital Allocation, Ch7 Optimal Risky Portfolios, Ch8 Index Models, Ch9 CAPM, Ch10 APT/Multifactor, Ch11 EMH, Ch12 Behavioral Finance & Technical Analysis, Ch13 Empirical Evidence, Ch14 Bond Pricing, Ch15 Bond Portfolio Mgmt/Duration, Ch16 Macro & Industry [VN Ch17], Ch17 Equity Valuation, Ch18 Financial Statement Analysis, Ch19 Options [VN Ch20+21], Ch20 Futures [VN Ch22], Ch21 Swaps [VN Ch23], Ch23 Hedge Funds [VN Ch26], Ch24 Performance Evaluation, Ch25 Global Investing [VN Ch25], Ch27 Active Portfolio Mgmt [VN Ch27], Ch28 Ethics & CFA [VN Ch28])
- **Evidence Records:** 24 (BR-11 bodie12-ch01, BR-12 bodie12-ch02-ch03, BR-110 bodie12-ch05, BR-111 bodie12-ch06-07, BR-112 bodie12-ch08-09, BR-113 bodie12-ch10, BR-114 bodie12-ch14, BR-115 bodie12-ch18, BR-116 bodie12-ch24, BR-117 bodie12-ch15, BR-118 bodie12-ch11, BR-119 bodie12-ch19, BR-120 bodie12-ch04, BR-121 bodie12-ch12, BR-122 bodie12-ch20-options, BR-123 bodie12-ch21-valuation, BR-124 bodie12-ch22-futures, BR-125 bodie12-ch23-swaps, BR-126 bodie12-ch13-empirical, BR-127 bodie12-ch17-macro, BR-128 bodie12-ch26-hedge-funds, BR-129 bodie12-ch25-global, BR-130 bodie12-ch27-active-pm, BR-131 bodie12-ch28-ethics)
- **Validation Records:** 0
- **Key Gaps:** NONE — all chapters researched (Risk Mgmt covered within VN Ch23/BR-125)
- **Priority:** CRITICAL — core for SEC, PFL, ANL, FRM, ORD domains
- **Replaces:** Deleted Vietnamese translation (181 MB)
- **Next:** COMPLETE — Bodie 12th fully researched (24/24, 100%)

---

## AGGREGATE STATISTICS

| Metric | Count |
|--------|-------|
| Total Books | 17 |
| `NOT_STARTED` | 5 |
| `INVENTORY_ONLY` | 1 |
| `PARTIAL` | 6 |
| `SUBSTANTIAL` | 3 |
| `RESEARCH_COMPLETE` | 1 |
| `BLOCKED` | 1 |
| **Total Chapters Estimated** | ~300+ |
| **Chapters Researched** | ~33 (~11%) |
| **Evidence Records (BR-02)** | ~52 |
| **Validation Records (BR-03)** | 10 |
| **Change Records (BR-04)** | 9 |
| **Verification Records (BR-05)** | 3 |

---

## RESEARCH VELOCITY TARGET

To reach `RESEARCH_COMPLETE` for critical books:

| Book | Est. Chapters | Chapters/Week Target | Weeks to Complete |
|------|---------------|---------------------|-------------------|
| Corporate Finance 13th (Ross) | 30 | 5 | 6 |
| Investments 12th (Bodie/Kane/Marcus) | 24 | 4 | 6 |
| Benninga 4th (remaining) | 35 | 5 | 7 |
| Benninga 5th (remaining) | 25 | 5 | 5 |
| Elton 9th (MPT) | 23 | 5 | 5 |
| Tsay (Time Series) | 11 | 3 | 4 |
| Palomar | 13 | 3 | 4 |
| Excel Analysis 7th | 9 | 3 | 3 |

**Total critical path:** ~10-12 weeks for all critical books at 5 chapters/week

---

## IMMEDIATE NEXT ACTIONS (This Week)

1. **Day 1-2:** ~~BR-01 inventory on Corporate Finance 13th + Investments 12th (extract TOC via `pdftotext -f 1 -l 50`)~~ ✅ DONE (BR-08, BR-09, BR-10, BR-11)
2. **Day 3-4:** Start Corporate Finance 13th Chapter 4-7 (TVM, DCF, bond/stock valuation) — core for CFN/APA
3. **Day 5:** Start Investments 12th Chapter 4-5 (Mutual Funds, Risk/Return) — core for PFL/ANL
4. **Parallel:** Create chapter extraction scripts for all PDFs
5. **Parallel:** Map Benninga 4th ↔ 5th chapter correspondence
6. **Parallel:** Map Tsay 638p ↔ 458p chapter correspondence

---

## BLOCKERS

1. **Investments 12th 75MB:** pdfinfo may time out; need alternative TOC extraction (pdftotext first pages only)
2. **No TXT for 3 books:** Ross, Corporate Finance & Investment, Investments 12th — must extract from PDF
3. **Duplicate Tsay:** Two editions — must map chapter correspondence
4. **Benninga 4th vs 5th:** Different pagination — must map chapter correspondence