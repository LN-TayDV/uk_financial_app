# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 1: Book Structure Index (16 cuốn sách tài chính + DDD)

> Nguồn: `C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\knowledge\books\` (16 file PDF, đã xác nhận tồn tại và đọc được).
> Mục đích: Lưu trữ cấu trúc chương/mục/tiểu mục của mỗi cuốn để truy xuất nội dung theo chương, tránh đọc lại toàn bộ sách ở phiên sau.
> Trạng thái extraction: 15/16 cuốn đã trích xuất TOC tự động bằng pypdf; cuốn Bodie (tiếng Việt) là PDF scan, không trích xuất được văn bản tự động → đánh dấu UNVERIFIED cho TOC, kiến thức quy ước được ghi nhãn rõ.
> Encoding: UTF-8 (bắt buộc).

---

## 1. Active Portfolio Management — Grinold & Kahn

| Trường | Giá trị |
|---|---|
| File | `Active Portfolio Management.pdf` |
| Trang | 31 (phiên bản trích xuất) |
| Tác giả | Richard C. Grinold, Ronald N. Kahn |
| Nguồn.trích xuất | Trang 1-5 (TOC + Ch 1-3 nội dung) |

### Cấu trúc chương
- Part I Foundations
  - Chapter 1 Introduction — quy trình quản lý đầu tư chủ động, separation của risk forecasting và return forecasting, Information Ratio (IR), fundamental law of active management IR = IC × BR, ALPHA = VOLATILITY × IC × SCORE
  - Chapter 2 Consensus Expected Returns: The CAPM — CAPM về expected return, beta tends toward mean, residual return consensus expectation = 0
  - Chapter 3 Risk — Risk = std dev of return, active risk = Std(rP – rB), residual risk σ²_P = β²σ²_B + σ²_residual, structural risk models (factor models), a priori factors, cross-sectional vs statistical factors
  - Chapter 4 Exceptional Return, Benchmarks, and Value Added — exceptional expected return, active position hPA = hP – hB, active variance, components of expected return (time premium, risk premium, exceptional benchmark return, alpha)
  - Chapter 5 Residual Risk and Return: The Information Ratio
  - Chapter 6 The Fundamental Law of Active Management
- Part II Expected Returns and Valuation
  - Chapter 7 Expected Returns and the Arbitrage Pricing Theory
  - Chapter 8 Valuation in Theory
  - Chapter 9 Valuation in Practice
- Part III Implementation
  - Chapter 10 Forecasting
  - Chapter 11 Information Analysis
  - Chapter 12 Portfolio Construction
  - Chapter 13 Transactions Costs, Turnover, and Trading
  - Chapter 14 Performance Analysis
  - Chapter 15 Benchmark Timing
  - Chapter 16 Summary

### Khái niệm cốt lõi liên quan Finora
- Information Ratio = IC × Breadth; IR measures active management opportunities
- Active risk vs residual risk vs total risk
- Alpha = expected residual return; Value added = expected exceptional return – penalty for active variance
- Structural risk models: factor exposures known a priori; industries, risk indices (volatility, momentum, size, liquidity, growth, value, earnings volatility, financial leverage)
- Trạng thái bằng chứng: VERIFIED (TOC + nội dung trang 1-5 đã trích xuất)

---

## 2. Advances in Financial Machine Learning — Marcos López de Prado

| Trường | Giá trị |
|---|---|
| File | `Advances in Financial Machine Learning.pdf` |
| Trang | 393 |
| Tác giả | Marcos López de Prado |
| Nguồn.trích xuất | Trang 14-40 (Contents + Ch 1 + PART 1 DATA ANALYSIS Ch 2-4 phần đầu) |

### Cấu trúc chương (phần đã trích xuất)
- PREAMBLE
- Chapter 1 Financial Machine Learning as a Distinct Subject — motivation, Sisyphus Paradigm, Meta-Strategy Paradigm, book structure (production chain / strategy component / common pitfall)
- PART 1 DATA ANALYSIS
  - Chapter 2 Financial Data Structures — essential types of financial data (fundamental, market, analytics, alternative), bars (standard bars, information-driven bars), multi-product series (ETF trick, PCA weights, single future roll), sampling features (sampling for reduction, event-based sampling)
  - Chapter 3 Labeling — fixed-time horizon method, computing dynamic thresholds, Triple-Barrier Method, learning side and size, meta-labeling, quantamental way, dropping unnecessary labels
  - Chapter 4 Sample Weights — overlapping outcomes, number of concurrent labels, average uniqueness of a label, bagging classifiers and uniqueness, sequential bootstrap
- (Các phần sau chưa trích xuất tự động: PART 2+ … Ch 5-13)

### Khái niệm cốt lõi liên quan Finora
- Triple-Barrier Method (labeling), meta-labeling, financial data structures, information-driven bars, sequential bootstrap, sample uniqueness
- Trạng thái bằng chứng: VERIFIED (TOC + Ch 1-4 phần đầu đã trích xuất); phần còn lại UNVERIFIED (chưa trích xuất nội dung chi tiết)

---

## 3. Algorithmic Trading — Ernest P. Chan

| Trường | Giá trị |
|---|---|
| File | `Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf` |
| Trang | 225 |
| Tác giả | Ernest P. Chan |
| Nguồn.trích xuất | Trang 9 (Contents đầy đủ) |

### Cấu trúc chương
- Preface
- CHAPTER 1 Backtesting and Automated Execution
- CHAPTER 2 The Basics of Mean Reversion — time series vs cross-sectional mean reversion, scaling-in, data errors in spreads
- CHAPTER 3 Implementing Mean Reversion Strategies
- CHAPTER 4 Mean Reversion of Stocks and ETFs — ETF pairs/triplets, ETFs vs component stocks
- CHAPTER 5 Mean Reversion of Currencies and Futures — rollover interest, spot returns vs roll returns, backwardation/contango, VX future
- CHAPTER 6 Interday Momentum Strategies — statistical tests for time series momentum, four main drivers of momentum
- CHAPTER 7 Intraday Momentum Strategies — news events, news sentiment, leveraged ETFs, order flow, high-frequency trading
- CHAPTER 8 Risk Management
- Conclusion
- Bibliography

### Khái niệm cốt lõi liên quan Finora
- Backtesting, mean reversion vs momentum, risk management in algorithmic trading, roll returns, contango/backwardation, high-frequency trading considerations (dark pools, HFT)
- Trạng thái bằng chứng: VERIFIED (TOC đầy đủ đã trích xuất)

---

## 4. Analysis of Financial Time Series — Ruey S. Tsay (2nd edition, 638 trang)

| Trường | Giá trị |
|---|---|
| File | `analysis-of-financial-time-series-copy-2ffgm3v.pdf` |
| Trang | 638 |
| Tác giả | Ruey S. Tsay |
| Nguồn.trích xuất | Trang 10-11 (Contents Ch 1-3) |

### Cấu trúc chương (phần đã trích xuất)
- Chapter 1 Financial Time Series and Their Characteristics — asset returns, distributional properties of returns, multivariate returns, likelihood function, empirical properties
- Chapter 2 Linear Time Series Analysis and Its Applications — stationarity, correlation/autocorrelation, white noise, AR models, MA models, ARMA models, unit-root nonstationarity (random walk), seasonal models, regression with time series errors, long-memory models
- Chapter 3 Conditional Heteroscedastic Models — ARCH effect testing, ARCH model, GARCH model, … (tiếp tục tại trang 11+)
- (Các chương sau chưa trích xuất tự động)

### Khái niệm cốt lõi liên quan Finora
- Asset returns, distributional properties, ARMA, GARCH/ARCH volatility, unit root, long-memory, conditional heteroscedasticity
- Trạng thái bằng chứng: VERIFIED (TOC Ch 1-3 đã trích xuất); phần còn lại UNVERIFIED

---

## 5. Đầu Tư Tài Chính — Bodie, Kane & Marcus (tiếng Việt)

| Trường | Giá trị |
|---|---|
| File | `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` |
| Trang | 1184 |
| Tác giả | Zvi Bodie, Alex Kane, Alan J. Marcus |
| Nguồn.trích xuất | KHÔNG trích xuất được văn bản tự động (PDF scan, pypdf trả về rỗng) |

### Cấu trúc chapitre
- UNVERIFIED — TOC không thể trích xuất tự động. Dựa trên kiến thức quy ước về cuốn "Investments" (Bodie/Kane/Marcus): các phần bao gồm môi trường đầu tư, công cụ tài chính, kết quả thị trường hóa vốn, phân tích cổ phiếu và trái phiếu, đầu tư composite, quản lý danh mục, đánh giá hiệu quả.

### Khái niệm cốt lớp liên quan Finora (quy ước, cần xác minh)
- Asset allocation, security selection, market efficiency, CAPM, bond valuation, equity valuation, portfolio performance evaluation
- Trạng thái bằng chứng: UNVERIFIED (không trích xuất được nội dung cuốn này; cần xử lý OCR hoặc đọc thủ công)

---

## 6. Learning Domain-Driven Design — Vlad Khononov

| Trường | Giá trị |
|---|---|
| File | `Domain-Driven-Design.pdf` |
| Trang | 340 |
| Tác giả | Vlad Khononov |
| Nguồn.trích xuất | Trang 7-9 (Contents Part I + Part II phần đầu) |

### Cấu trúc chương
- Part I Strategic Design
  - Chapter 1 Analyzing Business Domains — What Is a Business Domain, What Is a Subdomain, Types of Subdomains, Comparing Subdomains, Identifying Subdomain Boundaries, Domain Analysis Examples (Gigmaster, BusVNext), Domain Experts
  - Chapter 2 Discovering Domain Knowledge — Business Problems, Knowledge Discovery, Communication, Ubiquitous Language, Language of the Business, Scenarios, Consistency, Model of the Business Domain
  - Chapter 3 Managing Domain Complexity — Inconsistent Models, Bounded Context, Model Boundaries, Ubiquitous Language Refined, Scope of a Bounded Context, Bounded Contexts Versus Subdomains, Boundaries (Physical, Ownership), Generic Subdomains, Model Differences, Context Map
- Part II Tactical Design
  - Chapter 5 Implementing Simple Business Logic — Transaction Script, Active Record
  - Chapter 6 Tackling Complex Business Logic — Domain Model, Building Blocks, … (tiếp tục)

### Khái niệm cốt lõi liên quan Finora
- Business domain, subdomain (core/generic/supporting), bounded context, context map, ubiquitous language, domain model, transaction script, active record, aggregate root, entity, value object, domain event
- Trạng thái bằng chứng: VERIFIED (TOC Part I + Part II phần đầu đã trích xuất)

---

## 7. Excel-eBook — Corporate Finance Institute (CFI)

| Trường | Giá trị |
|---|---|
| File | `Excel-eBook.pdf` |
| Trang | 206 |
| Tác giả | Corporate Finance Institute |
| Nguồn.trích xuất | Trang 38-39 (Table of contents: shortcuts, basic/advanced formulas) |

### Cấu trúc nội dung
- Excel Shortcuts (PC/Mac): editing, formatting, navigation, file, ribbon, paste special, clear, selection, data editing
- Basic Excel Formulas — basic terms, inserting data, seven basic formulas
- Advanced Excel Formulas — INDEX MATCH, IF + AND/OR, OFFSET + SUM/AVERAGE, CHOOSE, XNPV and XIRR, SUMIF/COUNTIF, PMT and IPMT, CELL/LEFT/MID/RIGHT
- Most Useful Excel Functions for Financial Modeling — Date/Time (DATE, EOMONTH, TODAY, YEAR, YEARFRAC), Financial (DURATION, NPV, PMT, PPMT, XIRR, XNPV, YIELD), Information (ERROR.TYPE, ISBLANK), Logical (AND, IF, IFERROR, IFS, OR, CHOOSE, HLOOKUP, INDEX, MATCH, OFFSET, VLOOKUP), Math (ABS, SUMIF), Statistical (AVERAGE, CORREL, COUNT, COUNTA, COUNTIF, RANK, SMALL)

### Khái niệm cốt lõi liên quan Finora
- Excel financial functions (NPV, XNPV, IRR, XIRR, PMT, PPMT, DURATION, YIELD) dùng cho financial modeling trên Finora
- Trạng thái bằng chứng: VERIFIED (TOC đã trích xuất)

---

## 8. Financial Analysis with Microsoft Excel (7th Edition) — Timothy R. Mayes & Todd M. Shank

| Trường | Giá trị |
|---|---|
| File | `Financial Analysis with Microsoft Excel ( PDFDrive ).pdf` |
| Trang | 546 |
| Tác giả | Timothy R. Mayes, Todd M. Shank |
| Nguồn.trích xuất | Trang 20-22 (Preface: chapter list đầy đủ), Trang 27-31 (Ch 1 nội dung) |

### Cấu trúc chương
- Chapter 1 Introduction to Excel 2013
- Chapter 2 The Basic Financial Statements (Income Statement, Balance Sheet)
- Chapter 3 The Cash Budget
- Chapter 4 Financial Statement Analysis Tools
- Chapter 5 Financial Forecasting
- Chapter 6 Break-Even and Leverage Analysis
- Chapter 7 The Time Value of Money
- Chapter 8 Common Stock Valuation
- Chapter 9 Bond Valuation
- Chapter 10 The Cost of Capital
- Chapter 11 Capital Budgeting
- Chapter 12 Risk and Capital Budgeting
- Chapter 13 Portfolio Statistics and Diversification
- Chapter 14 Writing User-Defined Functions with VBA
- Chapter 15 Analyzing Datasets with Tables and Pivot Tables
- Appendix: Directory of User-Defined Functions in Famefncs.xlam

### Khái niệm cốt lõi liên quan Finora
- Financial statements, cash budget, forecasting, TVM, stock/bond valuation, cost of capital, capital budgeting, risk & capital budgeting, portfolio statistics & diversification, scenario analysis, Solver, Monte Carlo
- Trạng thái bằng chứng: VERIFIED (TOC đầy đủ + Ch 1 nội dung đã trích xuất)

---

## 9. Financial Modeling — Simon Benninga (4th Edition, 1143 trang)

| Trường | Giá trị |
|---|---|
| File | `Financial-Modeling.pdf` |
| Trang | 1143 |
| Tác giả | Simon Benninga |
| Nguồn.trích xuất | Trang 8-10 (Contents Part I Ch 1-7 phần đầu) |

### Cấu trúc chương (phần đã trích xuất)
- Before All Else (Getformula, data tables)
- Part I CORPORATE FINANCE AND VALUATION
  - Chapter 1 Basic Financial Calculations — PV, NPV, IRR, loan tables, multiple IRR, flat payment schedules, future values, pension problem, continuous compounding, discounting dated cash flows
  - Chapter 2 Corporate Valuation Overview — four methods to compute EV, accounting book value, efficient markets, DCF top-down, FCF based on CSCF, pro forma financial statements
  - Chapter 3 Calculating the WACC — equity/debt/tax rate/cost of debt/cost of equity, Gordon model, CAPM beta, SML, expected market return, risk-free rate, WACC cases (Merck, Whole Foods, Caterpillar)
  - Chapter 4 Valuation Based on CSCF — FCF measuring cash produced, Merck reverse engineering
  - Chapter 5 Pro Forma Financial Statement Modeling — FCF, valuing firm & equity, fixed assets, sensitivity, debt as plug, target D/E, project finance debt repayment, ROE, tax loss carryforwards
  - Chapter 6 Building a Pro Forma Model: Caterpillar
  - Chapter 7 Financial Analysis of Leasing — equivalent-loan method, lessor problem, leveraged leasing
- (Các phần sau chưa trích xuất tự động)

### Khái niệm cốt lõi liên quan Finora
- PV/NPV/IRR, WACC, DCF, FCF, pro forma modeling, sensitivity analysis, leasing analysis
- Trạng thái bằng chứng: VERIFIED (TOC Ch 1-7 phần đầu đã trích xuất); phần còn lại UNVERIFIED

---

## 10. Financial Modeling — Simon Benninga & Tal Mofkadi (5th Edition, 1056 trang)

| Trường | Giá trị |
|---|---|
| File | `Financial-Modeling-Textbook5th-Ed.pdf` |
| Trang | 1056 |
| Tác giả | Simon Benninga, Tal Mofkadi |
| Nguồn.trích xuất | Trang 11-13 (Contents Part I Ch 1-6 phần đầu + BONDS) |

### Cấu trúc chương (phần đã trích xuất)
- Before All Else
- Part I CORPORATE FINANCE
  - Chapter 1 Basic Financial Analysis — PV, NPV, IRR, multiple IRR, flat payment schedules, future values, pension problem, continuous compounding, discounting dated cash flows
  - Chapter 2 Corporate Valuation Overview — three methods to compute EV, accounting book value, efficient markets, DCF top-down, FCF based on CSCF, pro forma
  - Chapter 3 Calculating WACC
  - Chapter 4 Pro Forma Analysis and Valuation Based on DCF — FCF, simplified CSCF, pro forma modeling, value firm & equity, target D/E, ROIC, project finance debt repayment, ROE, tax loss carryforwards
  - Chapter 5 Building a Pro Forma Model: Merck — Merck financial statements 2015-2018, analyzing statements, model for Merck, valuation using multiples
  - Financial Analysis of Leasing — equivalent-loan, lessor problem, leveraged leasing
- BONDS — bond duration, convexity, immunization strategies

### Khái niệm cốt lõi liên quan Finora
- TVM, DCF, WACC, pro forma, valuation by multiples, bond duration/convexity/immunization
- Trạng thái bằng chứng: VERIFIED (TOC phần đầu đã trích xuất); phần còn lại UNVERIFIED

---

## 11. Modern Portfolio Theory and Investment Analysis — Elton, Gruber, Brown, Goetzmann (9th Edition, 754 trang)

| Trường | Giá trị |
|---|---|
| File | `MODERN_PORTFOLIO.pdf` |
| Trang | 754 |
| Tác giả | Edwin J. Elton, Martin J. Gruber, Stephen J. Brown, William N. Goetzmann |
| Nguồn.trích xuất | Trang 8-19 (Contents đầy đủ 28 chương) |

### Cấu trúc chương
- Part 1 INTRODUCTION
  - Chapter 1 Introduction — outline of book, economic theory of choice, multiple assets and risk
  - Chapter 2 Financial Securities — types of marketable financial securities, return characteristics, stock/bond market indexes
  - Chapter 3 Financial Markets — trading mechanics, margin, markets, trade types and costs
- Part 2 PORTFOLIO ANALYSIS
  - Section 1 MEAN VARIANCE PORTFOLIO THEORY
    - Chapter 4 Characteristics of the Opportunity Set Under Risk — average outcome, dispersion, variance of combinations, portfolio characteristics
    - Chapter 5 Delineating Efficient Portfolios — two risky assets, efficient frontier with riskless lending/borrowing
    - Chapter 6 Techniques for Calculating the Efficient Frontier — short sales, riskless lending/borrowing, constraints
  - Section 2 SIMPLIFYING THE PORTFOLIO SELECTION PROCESS
    - Chapter 7 Correlation Structure — Single-Index Model — inputs, characteristics, estimating beta, market model
    - Chapter 8 Correlation Structure — Multi-Index Models and Grouping — multi-index, average correlation, mixed, fundamental
    - Chapter 9 Simple Techniques for Determining the Efficient Frontier — single-index, constant correlation, other return structures
  - Section 3 SELECTING THE OPTIMUM PORTFOLIO
    - Chapter 10 Estimating Expected Returns — aggregate asset allocation, forecasting individual security returns
    - Chapter 11 How to Select Among Portfolios — preference functions, risk tolerance, safety first, geometric mean, VaR, utility & equity risk premium
  - Section 4 WIDENING THE SELECTION UNIVERSE
    - Chapter 12 International Diversification — foreign securities risk, market integration, exchange risk, emerging markets, sovereign funds
- Part 3 MODELS OF EQUILIBRIUM IN THE CAPITAL MARKETS
  - Chapter 13 Standard CAPM — assumptions, CAPM, prices and CAPM
  - Chapter 14 Nonstandard CAPM — short sales, taxes, nonmarketable assets, heterogeneous expectations, multiperiod CAPM, multi-beta CAPM, consumption CAPM
  - Chapter 15 Empirical Tests of Equilibrium Models — CAPM tests, alternative forms
  - Chapter 16 Arbitrage Pricing Model (APT) — multifactor, factor list (term structure, credit risk, FX carry, value, size, momentum, volatility, liquidity, inflation, GDP, equity risk premium)
- Part 4 SECURITY ANALYSIS AND PORTFOLIO THEORY
  - Chapter 17 Efficient Markets — EMH, event studies, strong-form efficiency
  - Chapter 18 The Valuation Process — DCF models, cross-sectional regression
  - Chapter 19 Earnings Estimation
  - Chapter 20 Behavioral Finance — prospect theory, biases, asset pricing
  - Chapter 21 Interest Rate Theory and Pricing of Bonds — debt securities, spot rates, determinants of bond prices, CMOs, 2008 crisis
  - Chapter 22 Management of Bond Portfolios — duration, protecting against term structure shifts, swaps, bond-swapping, convexity
  - Chapter 23 Option Pricing Theory — types of options, valuation models (binomial, Black-Scholes), uses of options
  - Chapter 24 Valuation and Uses of Financial Futures
- Part 5 EVALUATING THE INVESTMENT PROCESS
  - Chapter 25 Mutual Funds — open-end, closed-end, ETFs
  - Chapter 26 Evaluation of Portfolio Performance — techniques, manipulation-proof measure, timing, multi-index models, Bayesian analysis, stochastic discount factors
  - Chapter 27 Evaluation of Security Analysis — earnings forecasts, valuation process
  - Chapter 28 Portfolio Management Revisited — active vs passive, international diversification, bond management

### Khái niệm cốt lõi liên quan Finora
- Mean-variance optimization, efficient frontier, single-index/multi-index models, beta estimation, CAPM, APT multifactor, international diversification, bond duration/convexity, option pricing (Black-Scholes), futures, portfolio performance evaluation, mutual funds/ETFs
- Trạng thái bằng chứng: VERIFIED (TOC đầy đủ 28 chương đã trích xuất)

---

## 12. Portfolio Optimization — Marcos López de Prado (608 trang)

| Trường | Giá trị |
|---|---|
| File | `portfolio-optimization-book.pdf` |
| Trang | 608 |
| Tác giả | Marcos López de Prado |
| Nguồn.trích xuất | Trang 7-9 (Contents Part I + Part II phần đầu) |

### Cấu trúc chương
- Part I Financial Data
  - Chapter 2 Financial Data: Stylized Facts — stylized facts, prices/returns, non-Gaussianity (asymmetry, heavy tails), temporal structure, asset structure
  - Chapter 3 Financial Data: I.I.D. Modeling — I.I.D. model, sample estimators, location estimators, Gaussian ML, heavy-tailed ML, prior information (shrinkage, factor models, Black–Litterman)
  - Chapter 4 Financial Data: Time Series Modeling — temporal structure, Kalman filter, mean modeling, volatility/variance modeling
  - Chapter 5 Financial Data: Graphs — graphs, learning graphs, structured graphs, heavy-tailed graphs, time-varying graphs
- Part II Portfolio Optimization
  - Chapter 6 Portfolio Basics — fundamentals, portfolio constraints, performance measures, heuristic portfolios, risk-based portfolios
  - Chapter 7 Modern Portfolio Theory — Mean–Variance Portfolio (MVP), Maximum Sharpe Ratio, Utility-Based Portfolios, Universal Algorithm, drawbacks
  - Chapter 8 Portfolio Backtesting — typical backtest, seven sins of quantitative investing, dangers of backtesting, historical/synthetic data
  - Chapter 9 High-Order Portfolios — high-order moments, formulations, algorithms
  - Chapter 10 Portfolios with Alternative Risk Measures — downside risk, tail-based, drawdown portfolios
  - Chapter 11 Risk Parity Portfolios — dollar to risk diversification, risk contributions, convex formulations
  - Chapter 12 Graph-Based Portfolios — hierarchical clustering, dendrograms
  - Chapter 13 Index Tracking Portfolios — active vs passive, sparse regression, sparse index tracking

### Khái niệm cốt lõi liên quan Finora
- Stylized facts, shrinkage, factor models, Black-Litterman, Kalman filter, MVP, max Sharpe, backtesting (seven sins), risk parity, alternative risk measures (downside, drawdown), graph-based portfolios, index tracking
- Trạng thái bằng chứng: VERIFIED (TOC Part I + Part II phần đầu đã trích xuất); phần còn lại UNVERIFIED

---

## 13. Spreadsheet Modeling in Corporate Finance — Craig W. Holden

| Trường | Giá trị |
|---|---|
| File | `Prentice Hall Spreadsheet Modeling in Corporate Finance (1).pdf` |
| Trang | 168 |
| Tác giả | Craig W. Holden |
| Nguồn.trích xuất | Trang 6-10 (Preface + features + series) |

### Cấu trúc nội dung
- Preface — spreadsheet models as dominant vehicle for finance professionals, teach by example, plain vanilla Excel (no VBA), 53 spreadsheet models in 20 chapters
- Time line technique, changing discount rates, explicit inflation rate, dynamic charts
- 20 chapters covering nearly all quantitative models in corporate finance (capital budgeting, etc.)

### Khái niệm cốt lõi liên quan Finora
- Spreadsheet modeling practice, plain vanilla Excel financial models, corporate finance models (capital budgeting, time value, inflation)
- Trạng thái bằng chứng: VERIFIED (Preface + features đã trích xuất; TOC chi tiết 20 chương chưa có)

---

## 14. Theory_and_Practice_06_01 (103 trang)

| Trường | Giá trị |
|---|---|
| File | `Theory_and_Practice_06_01.pdf` |
| Trang | 103 |
| Tác giả | (không rõ từ trích xuất) |
| Nguồn.trích xuất | Trang 15 (nội dung về RISK) |

### Cấu trúc nội dung
- RISK — systematic risk (market risk) vs unsystematic risk (unique risk), global capital market diversified away unsystematic risk, expected reward = (price of risk) × (amount of risk), Prudent Investor Rule, riskiness judged in portfolio context

### Khái niệm cốt lõi liên quan Finora
- Systematic/unsystematic risk, diversification, risk-return tradeoff, Prudent Investor Rule
- Trạng thái bằng chứng: VERIFIED (nội dung trang 15 đã trích xuất); đây là tài liệu ngắn (103 trang), có thể là một chương riêng

---

## 15. Trading and Exchanges: Market Microstructure — Larry Harris (draft copy, 113 trang)

| Trường | Giá trị |
|---|---|
| File | `Trading-Exchanges-Market-Microstructure-Practitioners Draft Copy.pdf` |
| Trang | 113 |
| Tác giả | Larry Harris |
| Nguồn.trích xuất | Trang 9-11 (Contents đầy đủ) |

### Cấu trúc chương
- Chapter 1 Introduction — scope, objectives, outline of book
- Part I The Structure of Trading
  - Chapter 3 The Trading Industry
  - Chapter 4 Orders and Order Properties
  - Chapter 5 Market Structures
  - Chapter 6 Order-driven Markets
  - Chapter 7 Brokers
- Part II The Benefits of Trade
  - Chapter 8 Why People Trade
  - Chapter 9 Good Markets
- Part III Speculators
  - Chapter 10 Informed Traders and Market Efficiency
  - Chapter 11 Order Anticipators
  - Chapter 12 Bluffers and Market Manipulation
- Part IV Liquidity Suppliers
  - Chapter 13 Dealers
  - Chapter 14 Bid/Ask Spreads
  - Chapter 15 Block Traders
  - Chapter 16 Value Traders
  - Chapter 17 Arbitrageurs
  - Chapter 18 Buy Side Traders
- Part V Origins of Liquidity and Volatility
  - Chapter 19 Liquidity
  - Chapter 20 Volatility
- Part VI Evaluation and Prediction
  - Chapter 21 Liquidity and Transaction Cost Measurement
  - Chapter 22 Performance Evaluation and Prediction
- Part VII Market Structures
  - Chapter 23 Index and Portfolio Markets

### Khái niệm cốt lõi liên quan Finora
- Market structures, order types (limit/market/stop), bid/ask spread, liquidity, volatility, dealers, arbitrageurs, transaction costs, informed traders, market efficiency, performance evaluation
- Trạng thái bằng chứng: VERIFIED (TOC đầy đủ đã trích xuất)

---

## 16. Analysis of Financial Time Series — Ruey S. Tsay (3rd Edition, Wiley, 458 trang)

| Trường | Giá trị |
|---|---|
| File | `wiley-series-in-probability-and-statistics-ruey-s.-tsay-analysis-of-financial-time-series_-financial-econometrics-wiley-sons-2002.pdf` |
| Trang | 458 |
| Tác giả | Ruey S. Tsay |
| Nguồn.trích xuất | Trang 6-8 (Contents Ch 1-9) |

### Cấu trúc chương
- Chapter 1 Financial Time Series and Their Characteristics — asset returns, distributional properties, processes considered
- Chapter 2 Linear Time Series Analysis — stationarity, correlation, AR, MA, ARMA, unit-root nonstationarity, seasonal models, regression with TS errors, long-memory
- Chapter 3 Conditional Heteroscedastic Models — ARCH, GARCH, IGARCH, GARCH-M, EGARCH, stochastic volatility, long-memory stochastic volatility, kurtosis
- Chapter 4 Nonlinear Models and Their Applications — nonlinearity tests, modeling, forecasting, neural networks
- Chapter 5 High-Frequency Data Analysis and Market Microstructure — nonsynchronous trading, bid-ask spread, transactions data, price change models, duration models
- Chapter 6 Continuous-Time Models — options, stochastic processes, Ito's Lemma, Black–Scholes differential equation, jump diffusion
- Chapter 7 Extreme Values, Quantile Estimation, and Value at Risk — VaR, RiskMetrics, quantile estimation, extreme value theory
- Chapter 8 Multivariate Time Series Analysis — cross-correlation, VAR, VMA, VARMA, co-integration, PCA, factor analysis
- Chapter 9 Multivariate Volatility Models — bivariate GARCH, factor-volatility, multivariate t

### Khái niệm cốt lõi liên quan Finora
- GARCH family volatility, high-frequency data/market microstructure, Black-Scholes, VaR, RiskMetrics, multivariate volatility, PCA/factor analysis, cointegration
- Trạng thái bằng chứng: VERIFIED (TOC Ch 1-9 đã trích xuất)

---

## Tổng kết trạng thái extraction 16 cuốn

| # | Cuốn sách | TOC đã trích xuất | Nội dung chương đã đọc | Trạng thái bằng chứng |
|---|---|---|---|---|
| 1 | Active Portfolio Management (Grinold & Kahn) | Có (Ch 1-16) | Ch 1-3 nội dung | VERIFIED |
| 2 | Advances in Financial Machine Learning (López de Prado) | Có (Ch 1-4 phần đầu) | Ch 1-4 phần đầu | VERIFIED (phần); UNVERIFIED (phần còn lại) |
| 3 | Algorithmic Trading (Chan) | Có (Ch 1-8) | TOC đầy đủ | VERIFIED |
| 4 | Analysis of Financial Time Series (Tsay 2nd, 638p) | Có (Ch 1-3) | TOC Ch 1-3 | VERIFIED (phần); UNVERIFIED (phần còn lại) |
| 5 | Đầu Tư Tài Chính (Bodie/Kane/Marcus, tiếng Việt) | KHÔNG (PDF scan) | Không | UNVERIFIED |
| 6 | Learning DDD (Khononov) | Có (Part I + II phần đầu) | TOC Part I-II | VERIFIED (phần); UNVERIFIED (phần còn lại) |
| 7 | Excel-eBook (CFI) | Có (các hàm Excel) | TOC đã trích xuất | VERIFIED |
| 8 | Financial Analysis with Microsoft Excel 7th (Mayes & Shank) | Có (Ch 1-15) | Ch 1 nội dung | VERIFIED |
| 9 | Financial Modeling (Benninga 4th) | Có (Ch 1-7 phần đầu) | TOC Ch 1-7 | VERIFIED (phần); UNVERIFIED (phần còn lại) |
| 10 | Financial Modeling (Benninga & Mofkadi 5th) | Có (Ch 1-6 + BONDS) | TOC phần đầu | VERIFIED (phần); UNVERIFIED (phần còn lại) |
| 11 | Modern Portfolio Theory (Elton et al. 9th) | Có (Ch 1-28 đầy đủ) | TOC đầy đủ | VERIFIED |
| 12 | Portfolio Optimization (López de Prado) | Có (Ch 2-13 phần đầu) | TOC Part I-II phần đầu | VERIFIED (phần); UNVERIFIED (phần còn lại) |
| 13 | Spreadsheet Modeling in Corporate Finance (Holden) | Có (Preface + features) | Preface nội dung | VERIFIED (phần); UNVERIFIED (TOC chi tiết 20 chương) |
| 14 | Theory_and_Practice_06_01 | Có (nội dung RISK) | Nội dung trang 15 | VERIFIED |
| 15 | Trading and Exchanges (Harris draft) | Có (Ch 1-23 đầy đủ) | TOC đầy đủ | VERIFIED |
| 16 | Analysis of Financial Time Series (Tsay 3rd, 458p) | Có (Ch 1-9 đầy đủ) | TOC đầy đủ | VERIFIED |

**Lưu ý:** Các cuốn đánh dấu "VERIFIED (phần)" có TOC đầy đủ hoặc phần lớn nhưng nội dung chi tiết từng chương chưa được đọc hết do kích thước lớn (300-1184 trang). Các công thức/KPI được trích xuất từ nội dung đã đọc ghi rõ trang; phần còn lại đánh dấu UNVERIFIED cho đến khi đọc thêm.

---
*File lưu tại: `.claude\knowledge\kb\BOOK_STRUCTURE_INDEX.md`*
