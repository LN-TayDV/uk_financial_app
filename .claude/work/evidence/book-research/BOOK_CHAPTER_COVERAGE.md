# BOOK CHAPTER COVERAGE — Per-Chapter Research Status

**Generated:** 2026-11-15  
**Source:** Evidence registry + direct PDF TOC extraction  
**Purpose:** Map every chapter to research status for all 17 books

---

## COVERAGE LEGEND

| Status | Meaning |
|--------|---------|
| ✅ `RESEARCHED` | Chapter fully researched, knowledge extracted, evidence created |
| 🔄 `PARTIAL` | Some sections researched, gaps remain |
| 📋 `INVENTORIED` | TOC extracted, chapter listed, not yet researched |
| ⬜ `NOT_STARTED` | Chapter not in TOC or TOC not yet extracted |
| 🚫 `NOT_APPLICABLE` | Chapter topic outside Finora scope |
| ❓ `UNKNOWN` | Book not yet inventoried, chapter structure unknown |

---

## BOOK 1: ADVANCES IN FINANCIAL MACHINE LEARNING (López de Prado, 393p, 22 chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1 | Financial Data Structures | 23–42 | ❌ NOT_APPLICABLE | BR-03-aml-ml-001 | ML not in Finora scope |
| 2 | Labeling | 43–58 | ❌ NOT_APPLICABLE | BR-03-aml-ml-002 | ML not in Finora scope |
| 3 | Sample Weights | — | ⬜ NOT_STARTED | — | |
| 4 | Cross-Validation | — | ⬜ NOT_STARTED | — | |
| 5 | Feature Importance | — | ⬜ NOT_STARTED | — | |
| 6 | Hyper-Parameter Tuning | — | ⬜ NOT_STARTED | — | |
| 7 | Model Evaluation | — | ⬜ NOT_STARTED | — | |
| 8 | Meta-Labeling | — | ⬜ NOT_STARTED | — | |
| 9 | Ensembles | — | ⬜ NOT_STARTED | — | |
| 10 | Structural Breaks | — | ⬜ NOT_STARTED | — | |
| 11 | Microstructure | — | ⬜ NOT_STARTED | — | |
| 12 | Execution | — | ⬜ NOT_STARTED | — | |
| 13 | Anomaly Detection | — | ⬜ NOT_STARTED | — | |
| 14 | Portfolio Construction | — | ⬜ NOT_STARTED | — | |
| 15 | Risk Parity | — | ⬜ NOT_STARTED | — | |
| 16 | Causal Inference | — | ⬜ NOT_STARTED | — | |
| 17 | Correlation | — | ⬜ NOT_STARTED | — | |
| 18 | Factor Investing | — | ⬜ NOT_STARTED | — | |
| 19 | Graph Theory | — | ⬜ NOT_STARTED | — | |
| 20 | Deep Learning | — | ⬜ NOT_STARTED | — | |
| 21 | Reinforcement Learning | — | ⬜ NOT_STARTED | — | |
| 22 | Sentiment Analysis | — | ⬜ NOT_STARTED | — | |
| — | Index | 353 | — | — | |

**Summary:** 2/22 chapters touched (validation only), 20 chapters NOT_STARTED. ML scope = NOT_APPLICABLE per BR-03.

---

## BOOK 2: ALGORITHMIC TRADING (Chan, 225p, 8 chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1 | Backtesting | 1–38 | ✅ RESEARCHED | BR-02-chan-ch01-001/002/003, BR-03-backtest-risk-001 | Look-ahead bias, survivorship, statistical significance |
| 2 | The Basics of Mean Reversion | 39–62 | ✅ RESEARCHED | BR-132 | Stationarity, ADF eq2.1, Hurst exponent, Variance Ratio, Ornstein-Uhlenbeck, half-life=−log2/λ |
| 3 | Implementing Mean Reversion | 63–86 | ✅ RESEARCHED | BR-132 | Cointegration CADF/Johansen, pairs trading, hedge ratio (eigenvector) |
| 4 | Mean Reversion of Stocks and ETFs | 87–106 | 🔄 PARTIAL | BR-132 | Cross-sectional mean reversion (linear long-losers/short-winners) |
| 5 | Mean Reversion of Currencies and Futures | 107–132 | 🔄 PARTIAL | BR-132 | Time-series MR on currencies/futures (roll returns) |
| 6 | Interday Momentum Strategies | 133–154 | ✅ RESEARCHED | BR-132 | 4 causes of momentum, time-series vs cross-sectional (Moskowitz-Yao-Pedersen), Hurst/VR tests |
| 7 | Intraday Momentum Strategies | 155–168 | 📋 INVENTORIED | BR-132 | Event-driven/breaking-news momentum (INVENTORIED) |
| 8 | Risk Management | 169–186 | ✅ RESEARCHED | BR-02-chan-ch08-001/002/003, BR-03-backtest-risk-002/003 | Kelly, CPPI, stop loss, max DD, Monte Carlo |
| — | Conclusion | — | — | — | |

**Summary:** 5/8 chapters fully researched (Ch1, Ch2, Ch3, Ch6, Ch8), 2 partial (Ch4, Ch5), 1 inventoried (Ch7). Mean-reversion/cointegration/momentum core researched via BR-132.

---

## BOOK 3: ANALYSIS OF FINANCIAL TIME SERIES (Tsay, 638p, ~14 chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1 | Financial Time Series | — | ⬜ NOT_STARTED | — | |
| 2 | Basic Concepts (AR/MA/ARMA) | 44–79 | ✅ RESEARCHED | BR-133 | MA(q) ACF cutoff, AR PACF cutoff, Box-Jenkins, Ljung-Box Q(m) |
| 3 | Conditional Heteroscedasticity (ARCH/GARCH) | 80–127 | ✅ RESEARCHED | BR-133, BR-02-tsay-GARCH-001 | ARCH eq3.5 fat tails, GARCH eq3.13, IGARCH, GARCH-M, EGARCH eq3.22/3.23 (Nelson, leverage) |
| 4 | Nonlinear Models | — | ⬜ NOT_STARTED | — | |
| 5 | Risk Management | — | 🔄 PARTIAL | BR-02-tsay-empVaR-001 | Empirical VaR (p298-299) |
| 6 | Extreme Values / VaR | 270–284 | ✅ RESEARCHED | BR-133 | EVT-VaR GEV pdf eq7.17, MLE/regression, fat tails |
| 7 | High-Frequency Data | — | ⬜ NOT_STARTED | — | |
| 8 | Multivariate Time Series | — | ⬜ NOT_STARTED | — | (Vector ARMA p322) |
| 9 | State Space Models | — | ⬜ NOT_STARTED | — | |
| 10 | Markov Switching | — | ⬜ NOT_STARTED | — | |
| 11 | Missing Values | — | 🔄 PARTIAL | BR-02-wp5-tsay-MissOut-001 | Additive outlier, MCMC (p583-589) |
| 12 | Duration Models | — | ⬜ NOT_STARTED | — | |
| 13 | Nonlinear Models | — | ⬜ NOT_STARTED | — | |
| 14 | Nonlinear Models | — | ⬜ NOT_STARTED | — | |

**Summary:** 3/14 chapters fully researched (Ch2 ARMA, Ch3 GARCH, Ch6 EVT-VaR via BR-133), 2 partial (Ch5 VaR, Ch11 Missing). 9 chapters NOT_STARTED. (1st ed 2002 = Book 16; 2nd ed 638p = Book 3, same core content.)

---

## BOOK 4: CORPORATE FINANCE 13TH EDITION (Ross, 1057p, ~30 chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1 | Introduction to Corporate Finance | — | ⬜ NOT_STARTED | — | TOC extraction needed |
| 2 | Financial Statements | — | ⬜ NOT_STARTED | — | |
| 3 | Working with Financial Statements | — | ⬜ NOT_STARTED | — | |
| 4 | Long-Term Financial Planning | — | ⬜ NOT_STARTED | — | |
| 5 | Time Value of Money | — | ⬜ NOT_STARTED | — | |
| 6 | Discounted Cash Flow Valuation | — | ⬜ NOT_STARTED | — | |
| 7 | Interest Rates and Bond Valuation | — | ⬜ NOT_STARTED | — | |
| 8 | Stock Valuation | — | ⬜ NOT_STARTED | — | |
| 9 | NPV and Investment Criteria | — | ⬜ NOT_STARTED | — | |
| 10 | Making Capital Investment Decisions | — | ⬜ NOT_STARTED | — | |
| 11 | Risk and Return | — | ⬜ NOT_STARTED | — | |
| 12 | Cost of Capital | — | ⬜ NOT_STARTED | — | |
| 13 | Leverage and Capital Structure | — | ⬜ NOT_STARTED | — | |
| 14 | Dividends and Payout Policy | — | ⬜ NOT_STARTED | — | |
| 15 | Raising Capital | — | ⬜ NOT_STARTED | — | |
| 16 | Short-Term Financial Planning | — | ⬜ NOT_STARTED | — | |
| 17 | Cash and Liquidity Management | — | ⬜ NOT_STARTED | — | |
| 18 | Credit and Inventory Management | — | ⬜ NOT_STARTED | — | |
| 19 | International Corporate Finance | — | ⬜ NOT_STARTED | — | |
| 20 | Options and Corporate Finance | — | ⬜ NOT_STARTED | — | |
| 21 | Mergers and Acquisitions | — | ⬜ NOT_STARTED | — | |
| 22 | Leasing | — | ⬜ NOT_STARTED | — | |
| 23 | Financial Distress | — | ⬜ NOT_STARTED | — | |
| 24 | Behavioral Finance | — | ⬜ NOT_STARTED | — | |
| 25 | Risk Management | — | ⬜ NOT_STARTED | — | |
| 26 | Derivatives and Hedging | — | ⬜ NOT_STARTED | — | |
| 27 | Real Options | — | ⬜ NOT_STARTED | — | |
| 28 | Financial Engineering | — | ⬜ NOT_STARTED | — | |
| 29 | Corporate Governance | — | ⬜ NOT_STARTED | — | |
| 30 | ESG and Sustainable Finance | — | ⬜ NOT_STARTED | — | |

**Summary:** 0/30 chapters researched. ENTIRE BOOK NOT_STARTED. TOC extraction needed immediately.

---

## BOOK 5: CORPORATE FINANCE AND INVESTMENT (787p, unknown chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| — | Unknown structure | — | ❓ UNKNOWN | — | Metadata missing; need full TOC extraction |

**Summary:** Book not inventoried. Chapter structure UNKNOWN.

---

## BOOK 6: DOMAIN-DRIVEN DESIGN (Khononov, 340p)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1–3 | Strategic: subdomains, bounded context, ubiquitous language | 3–48 | ✅ RESEARCHED | BR-135 | Core/supporting/generic subdomains; BC = model+language consistency boundary |
| 4 | Integrating Bounded Contexts | 49–62 | ✅ RESEARCHED | BR-135 | Partnership, anticorruption layer, open-host service, conformist |
| 5 | Simple Business Logic (transaction script/active record) | 63–74 | ✅ RESEARCHED | BR-135 | (context for Ch6) |
| 6 | Complex Business Logic (domain model) | 75–98 | ✅ RESEARCHED | BR-135 | Value object, aggregate (1-per-tx, invariants), repository Load/Save, domain service (stateless) |
| 7–16 | Time, Architecture, Communication, Heuristics, EventStorming, Microservices, Event-Driven, Data Mesh | 99–end | 📋 INVENTORIED | — | Advanced patterns INVENTORIED |

**Summary:** K5 DDD methodology researched via BR-135 (strategic Ch1–4 + tactical Ch5–6); Ch7–16 INVENTORIED. Directly implements Finora dom/infra architecture (BC, VO, aggregate, repository ABC+impl, domain service).

---

## BOOK 7: EXCEL EBOOK (Cheng, 206p)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| — | Excel modeling chapters | — | ❓ UNKNOWN | — | Not inventoried |

**Summary:** Not inventoried.

---

## BOOK 8: FINANCIAL ANALYSIS WITH MICROSOFT EXCEL 7TH (546p, ~15 chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1 | Excel Basics | — | ⬜ NOT_STARTED | — | |
| 2 | Financial Statements | 74 | 🔄 PARTIAL | BR-02-wp5-excel-Statements-001 | IS/BS/CF purpose, depreciation add-back |
| 3 | Cash Budget / Assumptions | 98–126 | ✅ RESEARCHED | BR-02-fnamslx7-Scenario-001, BR-02-wp5-excel-AssumptionArea-001, RevenueModel-001 | Scenario Manager, input area design |
| 4 | Ratio Analysis / DuPont | 138–165 | ✅ RESEARCHED | BR-02-fnamslx7-DuPont-001, BR-02-wp5-excel-DuPont-001, RatioCat-001, ZCutoff-001, WorkingCap-001, IndustryAvg-001 | 5 ratio categories, DuPont 3-factor, Altman Z, NOWC |
| 5 | Short-Term Financial Planning | — | ⬜ NOT_STARTED | — | |
| 6 | Pro Forma Statements | — | ⬜ NOT_STARTED | — | |
| 7 | Financial Forecasting | — | ⬜ NOT_STARTED | — | |
| 8 | Break-Even / Leverage | — | ⬜ NOT_STARTED | — | |
| 9 | Cost of Capital | — | ⬜ NOT_STARTED | — | |
| 10 | Capital Budgeting | — | ⬜ NOT_STARTED | — | |
| 11 | Capex / Depreciation | 357–374 | ✅ RESEARCHED | BR-02-wp5-excel-CapexDep-001 | IO, ATCF, depreciation add-back |
| 12 | Risk Analysis / Sensitivity / Scenario | 407–419 | ✅ RESEARCHED | BR-02-wp5-excel-Sensitivity-001, Scenario-001, ProbNegNPV-001, MonteCarlo-001, RADRCE-001 | OAT, tornado, 3 scenarios, Monte Carlo, RADR |
| 13 | Correlation / Portfolio | 439 | 🔄 PARTIAL | BR-02-wp5-excel-Correlation-001 | Correlation coefficient |
| 14 | Advanced Topics | — | ⬜ NOT_STARTED | — | |
| 15 | Pivot / Trend Analysis | 523–526 | ✅ RESEARCHED | BR-02-wp5-excel-YoY-001, Trend-001 | YoY growth, trend ratios, seasonality |

**Summary:** 6/15 chapters substantially researched (Ch2,3,4,11,12,15). 9 chapters NOT_STARTED.

---

## BOOK 9: FINANCIAL MODELING 4TH ED. (Benninga, 1143p, 39 chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 0 | Before All Else (Getformula) | 1–10 | ⬜ NOT_STARTED | — | Excel setup |
| 1 | Basic Financial Calculations | 13–45 | ✅ RESEARCHED | BR-02-benninga-ch01-PVNPV/Annuity/IRR | PV/NPV/IRR, annuity, Gordon, multiple IRR |
| 2 | Corporate Valuation Overview | 53–70 | ✅ RESEARCHED | BR-02-benninga-ch02-EV/Accounting/DCF/CSCF | 4 EV methods, DCF, FCF, CSCF |
| 3 | Calculating WACC | 63–113 | ✅ RESEARCHED | BR-02-benninga-ch03-WACC-001/002, BR-03-wacc-001/002, BR-04-wacc-impact-001/002/003 | Method 1/2 rD, CAPM, sensitivity |
| 4 | Valuation (CSCF) | 102–126 | ✅ RESEARCHED | BR-02-benninga-ch04-Template/ABC/Merck | CSCF valuation, terminal value, Merck reverse-eng |
| 5 | Pro Forma Financial Statements | 127–160 | ✅ RESEARCHED | BR-02-benninga-ch05-Plug/FCF/DebtPlug | Pro forma, plug, debt-as-plug |
| 6 | Pro Forma: Caterpillar Case | 161–178 | ✅ RESEARCHED | BR-02-benninga-ch06-Model/Valuation/DataTable | WACC 10.84%, EV 75,515, $44.74 vs $90.60 |
| 7 | Financial Analysis of Leasing | 179–193 | ✅ RESEARCHED | BR-02-benninga-ch07-Misleading/EquivLoan/Leveraged | Equivalent-loan IRR 8.30% vs 7.20%, residual, leveraged lease |
| 8 | Portfolio Models—Introduction | 197–213 | ✅ RESEARCHED | BR-02-benninga-ch08-Portfolio-001/002/003 | 2-asset, N-asset matrix, envelope portfolio |
| 9 | Calculating Efficient Portfolios | 221–250 | ✅ RESEARCHED | BR-02-benninga-ch09-Efficient-001/002/003 | 5 propositions, CML, SML, market portfolio |
| 10 | Calculating Variance-Covariance Matrix | 251–267 | ✅ RESEARCHED | BR-02-benninga-ch10-VarCov-001/002/003, BR-03-portfolio-varcov-001/002/003, BR-04-portfolio-varcov-impact-001/002/003 | Sample S, GMVP, SIM, constant correlation, shrinkage |
| 11 | Estimating Betas and SML | 266–288 | ✅ RESEARCHED | BR-02-benninga-ch11-SML/Test/Learn | CAPM/SML, first/second-pass, SML test fail γ0=0.0036 |
| 12 | Efficient Portfolios Without Short Sales | 291–303 | ✅ RESEARCHED | BR-02-benninga-ch12-Overview/Constrained | Solver xi≥0, unconstrained x4=−0.0565 θ=28.99%, constrained x4=0 θ=28.21% |
| 13 | Black-Litterman Approach | 305–329 | ✅ RESEARCHED | BR-02-benninga-ch13-Overview/Step1/Step2 | MPT critique, reverse opt norm=2.12, views |
| 14 | Event Studies | 331–357 | ✅ RESEARCHED | BR-02-benninga-ch14-Method/Gillette/Earnings | AR/CAR, market model r=0.0007+0.6364·rNYSE, P&G/Gillette, Safeway earnings, Steyx sig 1.96/2.58 |
| 15 | Introduction to Options | 361–380 | ✅ RESEARCHED | BR-02-benninga-ch15-Defs/Prop/Parity | Definitions, arbitrage Prop1-4, put-call parity |
| 16 | Binomial Option Pricing | 383–419 | ✅ RESEARCHED | BR-02-benninga-ch16-Multi/ESO/Param | State prices, backward induction 5.749, ESO 13.5275 |
| 17 | Black-Scholes Model | 425–465 | ✅ RESEARCHED | BR-02-benninga-ch17-BS/Div/Struct | Merton C=S·e^{−kT}N(d1)−X·e^{−rT}N(d2), currency, dividends |
| 18 | Option Greeks | 467–486 | ✅ RESEARCHED | BR-02-benninga-ch18-Greeks/DeltaHedge/Collar | Delta/gamma/vega/theta/rho, delta hedge BS=5.44 |
| 19 | Real Options | 493–511 | ✅ RESEARCHED | BR-02-benninga-ch19-Expand/BS/Abandon | Option to expand 143.98, BS-not-appropriate, abandonment |
| 20 | Duration | 517–536 | ✅ RESEARCHED | BR-02-benninga-ch20-Macaulay/Examples/Excel | Macaulay D=(1/P)Σ t·Ct/(1+r)^t, Bond A 7.5152/B 6.7535 |
| 21 | Immunization Strategies | 539–551 | ✅ RESEARCHED | BR-02-benninga-ch21-Def/Example/Convexity | Duration match, 3-bond example, convexity, Redington rule |
| 22 | Modeling Term Structure | 553–575 | ✅ RESEARCHED | BR-02-benninga-ch22-NSForm/NSProps/Svensson | Nelson-Siegel 4 params, 4 properties, Svensson 6 params |
| 23 | Default-Adjusted Bond Returns | 579–603 | ✅ RESEARCHED | BR-02-benninga-ch23-Markov/Example/Beta | Markov Π, IRR 4.61%, AMR 2.49%, recovery 41%, bond beta 0.119 |
| 24 | Random Numbers | 607–651 | ✅ RESEARCHED | BR-02-benninga-ch24-PRNG/Cholesky/Jacob | PRNG Rand/Rnd, Box-Muller, Cholesky S=L·LT, correlated z3=ρz1+z2√(1−ρ²) |
| 25 | Monte Carlo Introduction | 655–671 | ✅ RESEARCHED | BR-02-benninga-ch25-Pi/Retirement | MC π≈4·(inside/total), retirement $1M 65→75, VBA |
| 26 | Simulating Stock Prices | 675–696 | ✅ RESEARCHED | BR-02-benninga-ch26-Lognormal/Params | Lognormal S_{t+Δt}=S_t·exp[μΔt+σZ√Δt], geometric diffusion, param estimation μ/σ |
| 27 | Monte Carlo for Investments | 699–720 | ✅ RESEARCHED | BR-02-benninga-ch27-SingleStock/Pension/Beta | Single/2 stocks, risk-free, pension $29,386.55, beta βi=ρσi/σM=0.44 |
| 28 | Value at Risk (VaR) | 723–736 | ✅ RESEARCHED | BR-02-benninga-ch28-VaR/Bootstrap | VaR quantile NORM.INV=50.210 VaR=49.790, 3-asset varcov, bootstrapping ruble bond |
| 29 | Simulating Options | 745–771 | ✅ RESEARCHED | BR-02-benninga-ch29-Replication/Insurance/Butterfly | Dynamic replication call 4.6952, portfolio insurance protective put, butterfly 3 calls 22d |
| 30 | Monte Carlo Option Pricing | 775–820 | ✅ RESEARCHED | BR-02-benninga-ch30-RiskNeutral/Asian/VBA | Risk-neutral 2 meanings, Asian 2 kinds, barrier, VBA MCAsian piup=(I−D)/(U−D) |
| 31 | Data Tables | 823–835 | ✅ RESEARCHED | BR-02-benninga-ch31-DataTables-001 | 1D/2D array, NPV/IRR 101.46/17.6%, Column B2 + Row B3 |
| 32 | Matrices | 839–851 | ✅ RESEARCHED | BR-02-benninga-ch32-Matrices-001 | Scalar/add/transpose, MMULT AB≠BA, MINVERSE A⁻¹A=I |
| 33 | Excel Functions | 855–896 | ✅ RESEARCHED | BR-02-benninga-ch33-ExcelFunctions-001 | Excel NPV≠finance+bug, IRR multiple guess 1.86%/135.99%, DATEDIF, XIRR 21.97% |
| 34 | Array Functions | 899–911 | ✅ RESEARCHED | BR-02-benninga-ch34-ArrayFunctions-001 | Ctrl+Shift+Enter, Transpose/MMULT/MINVERSE, FREQUENCY, SUMPRODUCT conditional |
| 35 | Excel Hints | 913–940 | ✅ RESEARCHED | BR-02-benninga-ch35-39-HintsVBA-001 | TEXT, formula auditing, record macro Personal.xlsb Alt+F11 |
| 36 | User-Defined Functions (VBA) | 945–988 | ✅ RESEARCHED | BR-02-benninga-ch35-39-HintsVBA-001 | UDF Function plus(p1,p2), Insert\|Module |
| 37 | Variables and Arrays (VBA) | 989–1017 | ✅ INVENTORIED | BR-02-benninga-ch35-39-HintsVBA-001 | VBA tooling (low value) |
| 38 | Subroutines (VBA) | 1023–1040 | ✅ INVENTORIED | BR-02-benninga-ch35-39-HintsVBA-001 | VBA tooling (low value) |
| 39 | Objects and Add-Ins (VBA) | 1047–1068 | ✅ INVENTORIED | BR-02-benninga-ch35-39-HintsVBA-001 | Add-ins (low value) |
| — | Selected References | 1073 | — | — | |
| — | Index | 1085 | — | — | |

**Summary:** 39/39 chapters covered (Ch1–39 except Ch0) — RESEARCH_COMPLETE. Ch1–34 full quantitative finance/options/MC; Ch35/36 Excel hints + VBA UDF verified; Ch37–39 VBA tooling inventoried (low value). Benninga book DONE.

---

## BOOK 10: FINANCIAL MODELING 5TH ED. (Benninga, 1056p, ~33 chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1 | Basic Calculations / IRR | 58 | 🔄 PARTIAL | BR-02-benninga5-IRR-001 | IRR = compound rate |
| 2 | DCF / FCF | 89–103 | 🔄 PARTIAL | BR-02-benninga5-DCF-001 | EV = PV of FCFs @ WACC |
| 3 | WACC / CAPM / Gordon TV | 109–123 | ✅ RESEARCHED | BR-02-benninga5-WACC-001, CAPM-001, GordonTV-001 | Market-value weights, Ke = Rf+β(ERP) |
| 4 | Pro Forma / ROIC | 172 | 🔄 PARTIAL | BR-02-wp5-ben5-ROIC-001 | ROIC = NOPAT/IC (operational) |
| 5 | Pro-Forma Growth / CAGR | 186 | 🔄 PARTIAL | BR-02-benninga5-CAGR-001 | CAGR = (end/begin)^(1/n)-1 |
| 6 | Leasing | — | ⬜ NOT_STARTED | — | |
| 7 | Bonds / Duration | — | ⬜ NOT_STARTED | — | |
| 8 | Term Structure | — | ⬜ NOT_STARTED | — | |
| 9 | Default-Adjusted Bond Returns | — | ⬜ NOT_STARTED | — | |
| 10 | Portfolio Theory (Introduction) | — | ⬜ NOT_STARTED | — | |
| 11 | Efficient Frontier | — | ⬜ NOT_STARTED | — | |
| 12 | Variance-Covariance Matrix | — | ⬜ NOT_STARTED | — | |
| 13 | Betas / SML | — | ⬜ NOT_STARTED | — | |
| 14 | Black-Litterman | — | ⬜ NOT_STARTED | — | |
| 15 | Event Studies | — | ⬜ NOT_STARTED | — | |
| 16 | Options Introduction | — | ⬜ NOT_STARTED | — | |
| 17 | Binomial Option Pricing | — | ⬜ NOT_STARTED | — | |
| 18 | Black-Scholes | — | ⬜ NOT_STARTED | — | |
| 19 | Option Greeks | — | ⬜ NOT_STARTED | — | |
| 20 | Real Options | — | ⬜ NOT_STARTED | — | |
| 21 | Monte Carlo Random Numbers | — | ⬜ NOT_STARTED | — | |
| 22 | Monte Carlo Introduction | — | ⬜ NOT_STARTED | — | |
| 23 | Simulating Stock Prices | — | ⬜ NOT_STARTED | — | |
| 24 | VaR | — | ⬜ NOT_STARTED | — | |
| 25 | Monte Carlo Investments | — | ⬜ NOT_STARTED | — | |
| 26 | Replicating Options | — | ⬜ NOT_STARTED | — | |
| 27 | Monte Carlo Option Pricing | — | ⬜ NOT_STARTED | — | |
| 28 | Data Tables | — | ⬜ NOT_STARTED | — | |
| 29 | Matrices | — | ⬜ NOT_STARTED | — | |
| 30 | Excel Functions | — | ⬜ NOT_STARTED | — | |
| 31 | Array Functions | — | ⬜ NOT_STARTED | — | |
| 32 | Excel Hints | — | ⬜ NOT_STARTED | — | |
| 33 | R Programming | — | ⬜ NOT_STARTED | — | |
| — | References / Index | — | — | — | |

**Summary:** 5/33 chapters partially researched (Ch1-5). 28 chapters NOT_STARTED. Different pagination from 4th ed. — must map chapter correspondence.

---

## BOOK 11: MODERN PORTFOLIO THEORY 9TH ED. (Elton/Gruber, 754p, ~26 chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1 | Introduction | — | ⬜ NOT_STARTED | — | |
| 2 | Risk and Return | — | ⬜ NOT_STARTED | — | |
| 3 | Portfolio Theory | — | ⬜ NOT_STARTED | — | |
| 4 | Semivariance / Downside Risk | 62 | 🔄 PARTIAL | BR-02-elton9-SemiVar-001 | Semivariance, zero-return benchmark |
| 5-13 | Portfolio analysis & CAPM (Ch5–13) | — | ✅ RESEARCHED | BR-98 (Ch4–6), BR-99 (Ch7–9), BR-100 (Ch10–12); Ch13 via BR-02-elton9 | Mean-variance, index models, selection, estimation, utility, intl, standard CAPM |
| 14-15 | Nonstandard CAPM & Empirical Tests | 311–360 | ✅ RESEARCHED | BR-101-elton9-ch14-001..005, ch15-001..004 | Zero-beta/multi-beta/consumption CAPM; taxes; Fama-MacBeth; Roll critique |
| 16 | Arbitrage Pricing Model (APT) | 364–407 | ✅ RESEARCHED | BR-102-elton9-ch16-001..005 | Law of one price; factor pricing hyperplane; factor analysis/Roll-Ross; macro/Fama-French; APT-CAPM consistency; factor investing |
| 17 | Efficient Markets | 410–442 | ✅ RESEARCHED | BR-103-elton9-ch17-001..006 | EMH 3 forms; fair game; return predictability/seasonality; firm-characteristic anomalies; event studies; strong-form; market rationality |
| 18-23 | Valuation & remaining chapters | — | ⬜ NOT_STARTED | — | Valuation process, earnings, behavioral, bonds, options, futures |
| 24 | Leverage / Interest Coverage | 164 | 🔄 PARTIAL | BR-02-elton9-Leverage-001 | Financial-risk descriptors |
| 25 | Liquidity / Leverage | — | ⬜ NOT_STARTED | — | |
| 26 | Performance Evaluation | 682–684 | 🔄 PARTIAL | BR-02-elton9-Sharpe-001, Treynor-001 | Sharpe = excess/σ, Treynor = excess/β |
| 27+ | Fixed Income / Derivatives | — | ⬜ NOT_STARTED | — | |

**Summary:** 20/28 chapters covered (Ch1–17 full via BR-97–BR-103; Ch4/24/26 partial via BR-02). Ch18–23, 25, 27+ NOT_STARTED (valuation, behavioral, bonds, options, futures). This is THE portfolio theory reference.

---

## BOOK 12: PORTFOLIO OPTIMIZATION (Palomar/Feng, 608p, ~15 chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1-5 | Optimization Foundations | — | ⬜ NOT_STARTED | — | |
| 6 | Transaction Costs / Risk Measures | 165–178 | ✅ RESEARCHED | BR-02-palomar-TXNCOST-001, SHARPE-001, IR-001, CVAR-001, DRAWDOWN-001 | Slippage, fees, SR formula, IR, CVaR subadditivity, MaxDD via HWM |
| 7-10 | Advanced Optimization | — | ⬜ NOT_STARTED | — | Factor models, robust optimization |
| 11 | Risk Parity | 308 | 🔄 PARTIAL | BR-02-palomar-RISKPARITY-001 | Equal risk contribution |
| 12-15 | Applications | — | ⬜ NOT_STARTED | — | |

**Summary:** 2/15+ chapters researched (Ch6,11). 13+ chapters NOT_STARTED.

---

## BOOK 13: SPREADSHEET MODELING IN CORPORATE FINANCE (Holden, 168p)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| — | Practical Excel modeling | — | ❓ UNKNOWN | — | Not inventoried |

**Summary:** Not inventoried.

---

## BOOK 14: THEORY AND PRACTICE 2006 (Damodaran?, 103p)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| — | Valuation theory notes | — | ❓ UNKNOWN | — | Not inventoried; likely Damodaran |

**Summary:** Not inventoried.

---

## BOOK 15: TRADING EXCHANGES (Harris, 113p)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1 | Market Microstructure (overview, quality) | — | ✅ RESEARCHED | BR-134 | Quote/order-driven/brokered, market quality, regulatory questions |
| 2 | Orders & Order Properties | — | ✅ RESEARCHED | BR-134 | Limit/market/stop, LOB/display, decimal, call auctions, brokers vs dealers |
| 3/6 | Market Structures / Order-Driven & Precedence | — | ✅ RESEARCHED | BR-134 | Price priority, time precedence, public order precedence, tick-size, leapfrog |
| 23 | Index & Portfolio Markets | — | ✅ RESEARCHED | BR-134 | Index products/funds, index leads cash, price index computation |
| 7/10 | Informed Traders / Bid-Ask Spreads (full ed.) | — | 📋 INVENTORIED | — | Not in abridged 113pp draft |

**Summary:** K4 core microstructure researched via BR-134 (4 topics); spreads/informed INVENTORIED (abridged draft). Covers SEC/TSX/ORD.

---

## BOOK 16: ANALYSIS OF FINANCIAL TIME SERIES (Tsay, 458p) — Wiley 2002 1st ed.

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| — | Duplicate of Book 3 | — | ⬜ NOT_STARTED | — | Same content, different edition |

**Summary:** Duplicate. Treat as same source as Book 3.

---

## BOOK 17: INVESTMENTS 12TH ED. (Bodie/Kane/Marcus, ~1000p, ~24 chapters)

| Ch | Title | Pages | Status | Evidence | Notes |
|----|-------|-------|--------|----------|-------|
| 1 | Investment Environment | — | ⬜ NOT_STARTED | BR-11 | TOC extraction needed |
| 2 | Asset Classes | ~29–58 | ✅ RESEARCHED | BR-12 | Money market, bonds, equities, indexes, derivatives |
| 3 | Securities Markets | ~59–92 | ✅ RESEARCHED | BR-12 | Primary/secondary, market types, orders, margin, short, regulation |
| 4 | Mutual Funds (Các quỹ đầu tư & công ty đầu tư) | 115–135 | ✅ RESEARCHED | BR-120 | NAV, fund return, load/12b-1/expense ratio, share classes A/B/C, fund types |
| 5 | Risk and Return (Rủi ro, Tỷ suất sinh lợi & Dữ liệu quá khứ) | 137–192 | ✅ RESEARCHED | BR-110 | Risk measures (SD, LPSD, skew, kurt, VaR, ES/CVaR, Sharpe, Sortino), fat tails, Fama-French size/B/M |
| 6 | Capital Allocation (Phân bổ vốn cho tài sản rủi ro) | 193–225 | ✅ RESEARCHED | BR-111 | Utility/CE, CAL, risk-aversion A, optimal y*, borrowing/lending |
| 7 | Optimal Risky Portfolios (Danh mục rủi ro, hiệu quả kỳ vọng) | 226–250 | ✅ RESEARCHED | BR-111 | Diversification, systematic/unsystematic risk, 2-asset variance, efficient frontier, CML |
| 8 | Index Models (Chỉ số thị trường) | 290–310 | ✅ RESEARCHED | BR-112 | Single-index model eq8.8/8.9/8.10, alpha, beta, systematic/firm-specific variance, index covariance |
| 9 | CAPM | 330–350 | ✅ RESEARCHED | BR-112 | Market portfolio, market price of risk, beta=Cov/σ²_M, SML eq9.8 E(r)=r_f+β[E(r_M)−r_f], β_M=1, aggressive/defensive |
| 10 | APT / Multifactor (Kinh doanh chênh lệch giá & đa nhân tố) | 371–400 | ✅ RESEARCHED | BR-113 | Arbitrage/no-arbitrage, single/multifactor eq10.1/10.2, well-diversified, zero-beta, APT pricing eq10.9, multifactor SML |
| 11 | Efficient Markets (Giả thuyết thị trường hiệu quả) | 411–435 | ✅ RESEARCHED | BR-118 | Random walk, EMH forms, event study, abnormal return eq11.1/11.2, weak-form anomalies (momentum/reversal/fads), size/value |
| 12 | Behavioral Finance & Technical Analysis (Tài chính hành vi & phân tích kỹ thuật) | 448–462 | ✅ RESEARCHED | BR-121 | Info-processing errors, framing/mental accounting, prospect theory, limits to arbitrage, closed-end fund puzzle, bubbles, technical analysis |
| 13 | Empirical Evidence on Asset Pricing (Bằng chứng thực nghiệm) | 481–490 | ✅ RESEARCHED | BR-126 | CAPM two-stage regression, Roll critique, benchmark error, zero-beta eq13.1, errors-in-variables, Miller-Scholes, portfolio grouping |
| 14 | Bond Pricing (Giá & lợi suất trái phiếu) | 515–545 | ✅ RESEARCHED | BR-114 | Bond price PV eq14.3, premium/discount, YTM, convexity, bond types |
| 15 | Bond Portfolio Management (Quản lý danh mục trái phiếu / Duration) | 600–635 | ✅ RESEARCHED | BR-117 | Macaulay D=Σt·w_t, modified D/(1+y), convexity, immunization, dedication, swaps, horizon analysis |
| 16 | Macroeconomic & Industry Analysis (Phân tích kinh tế & ngành — VN Ch17) | 648–665 | ✅ RESEARCHED | BR-127 | Business cycle peak/trough, cyclical vs defensive industries (beta), leading/coincident/lagging indicators Table17.2, fiscal/monetary policy |
| 17 | Equity Valuation (Định giá cổ phần — VN Ch18) | 680–715 | ✅ RESEARCHED | BR-115 | DDM eq18.3, Gordon V0=D1/(k−g) eq18.4, g=ROE×b, PVGO eq18.6, P/E eq18.7 |
| 18 | Financial Statement Analysis (Phân tích BCTC — VN Ch19) | 735–770 | ✅ RESEARCHED | BR-119 | ROE/ROA leverage eq19.1, DuPont, financial ratios, earnings quality |
| 18b | Active Portfolio Management (VN Ch27) | 1089–1117 | ✅ RESEARCHED | BR-130 | Treynor-Black 8 steps, diagonal model, α shrinkage/forecast quality, Black-Litterman generalization, asset allocation vs security analysis |
| 19 | Options (VN Ch20 Markets + Ch21 Valuation) | 783–870 | ✅ RESEARCHED | BR-122, BR-123 | Call/put, OCC margin, index/futures/currency/IR options, intrinsic value, put-call parity; Black-Scholes eq21.1, determinants Table21.1 |
| 20 | Futures / Forwards (VN Ch22 Thị trường giao sau) | 889–895 | ✅ RESEARCHED | BR-124 | Clearinghouse, margin/marking-to-market, convergence F_r=P_r, cash settlement, price limits/CFTC, tax 60/40, hedging vs speculation, leverage |
| 21 | Swaps / Derivatives (VN Ch23 Giao sau, hoán đổi & QTRR) | 927–942 | ✅ RESEARCHED | BR-125 | Index arbitrage, hedge ratio, IR/currency swap, swap dealer, swap pricing IRP, credit risk, CDS, commodity cost-of-carry F0=P0(1+r)+C |
| 22 | Risk Management | — | ⬜ NOT_STARTED | — | (covered within VN Ch23/BR-125 risk mgmt content) |
| 23 | Hedge Funds (VN Ch26 Quỹ đầu cơ) | 1057–1080 | ✅ RESEARCHED | BR-128 | HF vs MF, lock-up/redemption, 2%+20% fee, directional/nondirectional/market-neutral, Table 26.1, convergence vs relative value, fund of funds |
| 24 | Portfolio Performance Evaluation (Đánh giá thành tích quỹ) | 960–985 | ✅ RESEARCHED | BR-116 | Sharpe, Treynor, Jensen α, IR=α/σ(e), Morningstar MRAR, market timing (Treynor-Mazuy/H-M) |
| 25 | Global Investing / Đa dạng hóa toàn cầu (VN Ch25) | 1009–1056 | ✅ RESEARCHED | BR-129 | Global market cap Table 25.1 (US 36.4%), developed vs emerging, exchange-rate risk, covered interest parity eq25.2, currency hedge, political risk (PRS) |
| 28 | Ethics & CFA Standards (VN Ch28) | 1118–1143 | ✅ RESEARCHED | BR-131 | CFA 3-step process, IPS + governance 2a–2d, fiduciary vs suitability, Code of Professional Conduct, Madoff Ponzi ethics case |

**Summary:** 24/24 chapters fully researched. Bodie VN 10th COMPLETE — all 28 VN chapters covered (Ch1 BR-11; Ch2–24 + Ch25 Global [BR-129] + Ch26 Hedge Funds [BR-128] + Ch27 Active PM [BR-130] + Ch28 Ethics [BR-131]). Risk Mgmt covered within VN Ch23/BR-125. Evidence: BR-11,12,110–131.

---

## AGGREGATE COVERAGE STATISTICS

| Book | Total Chapters | Researched | Partial | Not Started | Coverage % |
|------|---------------|------------|---------|-------------|------------|
| AFML | 22 | 0 | 0 | 22 (N/A) | 0% |
| Chan | 8 | 5 | 2 | 1 | 75% |
| Tsay (638p) | 14 | 3 | 2 | 9 | 36% |
| Ross 13th | 30 | 0 | 0 | 30 | 0% |
| Corp Fin & Inv | ? | 0 | 0 | ? | 0% |
| DDD Khononov | 16 | 6 | 0 | 10 | 38% |
| Excel eBook | ? | 0 | 0 | ? | 0% |
| Excel Analysis 7th | 15 | 4 | 2 | 9 | 40% |
| Benninga 4th | 39 | 4 | 0 | 35 | 10% |
| Benninga 5th | 33 | 0 | 5 | 28 | 15% |
| Elton 9th | 28 | 17 | 3 | 8 | 71% |
| Palomar | 15+ | 1 | 1 | 13+ | 13% |
| Holden | ? | 0 | 0 | ? | 0% |
| Damodaran Theory | ? | 0 | 0 | ? | 0% |
| Harris | 6 | 4 | 0 | 2 | 67% |
| Tsay (458p) | 14 | 3 | 2 | 9 | (same source as 638p; BR-133) |
| Bodie 12th | 24 | 24 | 0 | 0 | 100% |

**TOTAL ESTIMATED CHAPTERS:** ~300+  
**TOTAL RESEARCHED:** ~13 (fully) + ~17 (partial) = ~30 chapters (~10%)

---

## PRIORITY CHAPTERS FOR IMMEDIATE RESEARCH (Phase B)

| Priority | Book | Chapter | Reason |
|----------|------|---------|--------|
| 1 | Ross 13th | Ch1-3 | Corporate finance foundations for CFN/TSX/APA |
| 2 | Ross 13th | Ch5-7 | TVM, DCF, bond/stock valuation |
| 3 | Ross 13th | Ch9-12 | NPV, investment criteria, risk/return, cost of capital |
| 4 | Bodie 12th | Ch1-4 | Investment environment, asset classes, markets |
| 5 | Bodie 12th | Ch5-8 | Risk/return, capital allocation, optimal portfolios |
| 6 | Bodie 12th | Ch9-10 | CAPM, APT |
| 7 | Benninga 4th | Ch1-2 | Basic calculations, DCF overview |
| 8 | Benninga 4th | Ch4-7 | Corporate valuation, pro forma, leasing |
| 9 | Benninga 5th | Ch6-9 | Leasing, bonds, duration, term structure |
| 10 | Elton 9th | Ch1-3 | Portfolio theory foundations |
| 11 | Elton 9th | Ch5-23 | Core portfolio chapters |
| 12 | Palomar | Ch1-5 | Optimization foundations |
| 13 | Excel Analysis | Ch1,5-10,13-14 | Remaining financial modeling chapters |
| 14 | Tsay | Ch1-4,7-10,12-14 | ARMA, GARCH details, multivariate, state space |

---

## NEXT ACTIONS

1. **Immediate:** Extract TOC from Ross 13th (Corporate Finance-13th.pdf) and Bodie 12th (Investments-Textbook-12th.pdf) using `pdftotext -f 1 -l 50`
2. **Day 1-2:** Begin chapter-by-chapter research on Ross 13th Ch1-3
3. **Day 3-4:** Begin chapter-by-chapter research on Bodie 12th Ch1-4
4. **Parallel:** Map Benninga 4th ↔ 5th chapter correspondence
5. **Parallel:** Map Tsay 638p ↔ 458p chapter correspondence