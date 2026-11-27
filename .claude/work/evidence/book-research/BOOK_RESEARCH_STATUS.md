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
- **Chapters Researched:** ~3 / ~14 (Volatility/GARCH, VaR, Missing values)
- **Evidence Records:** 4 (BR-02-tsay-GARCH-001, BR-02-tsay-empVaR-001, BR-02-wp5-tsay-MissOut-001, BR-02-wp5-chan-DataQual-001)
- **Validation Records:** 0
- **Key Gaps:** Ch1-6, 8-11, 13-14 unread (ARMA, GARCH details, multivariate, state space)
- **Next:** Full chapter-by-chapter research needed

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
- **Status:** `NOT_STARTED`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 0 / Unknown
- **Evidence Records:** 0
- **Validation Records:** 0
- **Note:** This is Vlad Khononov's "Learning DDD", not Eric Evans' original
- **Next:** BR-01 inventory if DDD methodology needed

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
- **Chapters Researched:** 4 / 39 (Ch3 WACC, Ch8 Portfolio, Ch9 Efficient, Ch10 Var-Cov)
- **Evidence Records:** 10 (BR-02-benninga-ch03-001/002, ch08-001/002/003, ch09-001/002/003, ch10-001/002/003)
- **Validation Records:** 5 (BR-03-wacc-001/002, portfolio-varcov-001/002/003)
- **Change Records:** 6 (BR-04-wacc-impact-001/002/003, portfolio-varcov-impact-001/002/003)
- **Verification Records:** 2 (BR-05-wacc-verify-001, portfolio-varcov-verify-001)
- **Key Gaps:** 35 chapters unread (Ch1-2, 4-7, 11-39)
- **Critical Missing:** Ch1 (Basic Excel), Ch2 (DCF), Ch4-7 (Corporate finance), Ch11-14 (Options), Ch15-19 (Bonds), Ch20-24 (Portfolio advanced), Ch25-29 (Risk), Ch30-34 (Monte Carlo), Ch35-39 (Tools)
- **Next:** Systematic chapter research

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
- **Status:** `INVENTORY_ONLY`
- **BR-01:** ❌ Not inventoried
- **Chapters Researched:** 0 / Unknown
- **Evidence Records:** 1 (BR-02-harris-Micro-001) — OUT_OF_SCOPE
- **Validation Records:** 0
- **Next:** BR-01 inventory; likely skip (microstructure not in scope)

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
| `NOT_STARTED` | 6 |
| `INVENTORY_ONLY` | 2 |
| `PARTIAL` | 6 |
| `SUBSTANTIAL` | 1 |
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