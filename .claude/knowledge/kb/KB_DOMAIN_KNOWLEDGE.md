# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 2: Concept, Formula, Method & Model Synthesis (from 16 books)

> Nguồn: 16 cuốn sách tại `C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\knowledge\books\`.
> Quy tắc bằng chứng: Mọi công thức/KPI/quy tắc nghiệp vụ ghi rõ nguồn (cuốn, chương, trang). Nội dung đã đọc trực tiếp từ PDF ghi VERIFIED; nội dung chỉ có TOC hoặc kiến thức quy ước chưa đọc trực tiếp ghi UNVERIFIED. KHÔNG bịa công thức.
> Encoding: UTF-8.

---

## A. Portfolio Management & Optimization

### A1. Mean-Variance Portfolio Theory (MVP) — Elton et al., Modern Portfolio Theory, 9th ed.
**Nguồn**: Ch 4 (trang 42-64), Ch 5 (trang 65-94), Ch 6 (trang 95-124), Ch 7 (trang 126-154). **Trạng thái: VERIFIED** (đã đọc Ch 4-5 phần đầu).

**Khái niệm**:
- Expected return of asset i: `E(Ri) = Σ p_j × R_ij` (trung bình kỳ vọng, mỗi kết quả nhân xác suất).
- Variance: `σ²_i = Σ p_j × (R_ij − E(Ri))²`; Standard deviation: `σ_i = √σ²_i`.
- Portfolio of 2 assets (A, B), weights X_A + X_B = 1:
  - Expected return: `E(R_P) = X_A·E(R_A) + X_B·E(R_B)`
  - Variance: `σ²_P = X_A²·σ²_A + X_B²·σ²_B + 2·X_A·X_B·σ_AB`
  - Where `σ_AB = ρ_AB · σ_A · σ_B` (covariance từ correlation coefficient).
- Correlation coefficient `ρ` ∈ [−1, +1]; +1 = cùng chuyển động hoàn toàn, −1 = đối nghịch hoàn toàn.
- Efficient frontier: tập hợp danh mục có lợi nhuận tối đa cho mức rủi ro cho trước (hoặc rủi ro tối thiểu cho lợi nhuận cho trước).
- Diversification: khi tài sản có kết quả tốt/xấu không cùng lúc (correlation < +1), rủi ro danh mục giảm so với từng tài sản lẻ.

**Biến số**: X_A, X_B (trọng số), E(R) (lợi nhuận kỳ vọng), σ (độ lệch chuẩn), ρ (hệ số tương quan), σ² (phương sai), σ_AB (đồng phương sai).

**Giả định**: Lợi nhuận phân phối chuẩn (mean & variance chứa đủ thông tin), investor fully invested (tổng trọng số = 1), khoảng thời gian giữ단일 kỳ.

**Điều kiện áp dụng**: Dùng để xây dựng danh mục hiệu quả, chọn danh mục tối ưu theo hàm tiện ích của nhà đầu tư.

**Ứng dụng Finora**: Màn hình Portfolio Optimization (mean-variance optimizer), efficient frontier, asset allocation. Trường này là Core Domain của Finora.

### A2. Single-Index & Multi-Index Models — Elton et al., Ch 7-9.
**Nguồn**: Ch 7 (trang 126-154), Ch 8 (trang 155-175), Ch 9 (trang 176-204). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Single-Index Model: lợi nhuận tài sản tuỳ theo chỉ số thị trường + thành phần riêng; inputs là beta, variance của thị trường, variance riêng.
- Estimating Beta: hồi quy lợi nhuận tài sản lên lợi nhuận thị trường.
- Multi-Index Models: nhiều chỉ số (ngành, macro), average correlation, mixed models, fundamental multi-index.

**Ứng dụng Finora**: Beta estimation screen, factor model configuration, multi-index portfolio inputs.

### A3. Alternative Risk Measures & Risk Parity — López de Prado, Portfolio Optimization.
**Nguồn**: Ch 10 (trang 267-289), Ch 11 (trang 291-318). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Alternative Risk Measures: downside risk portfolios, tail-based portfolios, drawdown portfolios.
- Risk Parity: từ phân bổ theo tiền đến phân bổ theo rủi ro, risk contributions, problem formulation, convex/nonconvex formulations.
- High-Order Portfolios: high-order moments, portfolio formulations, algorithms.
- Graph-Based Portfolios: hierarchical clustering, dendrograms.
- Index Tracking: active vs passive, sparse regression, sparse index tracking.

**Biến số**: risk contribution, downside deviation, drawdown, tail risk (VaR/CVaR), clustering distance.

**Ứng dụng Finora**: Risk decomposition screen, risk parity allocation, drawdown analysis, index tracking.

### A4. Portfolio Backtesting — López de Prado, Ch 8.
**Nguồn**: Ch 8 (trang 205-232). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- A typical backtest; The Seven Sins of Quantitative Investing; dangers of backtesting; backtesting with historical/synthetic data.

**Ứng dụng Finora**: Màn hình backtest strategy, backtest validation, seven sins checklist.

---

## B. Risk Management & VaR

### B1. Value at Risk (VaR) & Extreme Value Theory — Tsay, Analysis of Financial Time Series, 3rd ed., Ch 7.
**Nguồn**: Ch 7 (trang 256-284). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Value at Risk (VaR), RiskMetrics, quantile estimation, extreme value theory, extreme value approach to VaR.

**Biến số**: VaR_α (mức ngưỡng α%), quantile, exceedance.

**Ứng dụng Finora**: Màn hình VaR calculation, risk limit monitoring, extreme value analysis.

### B2. Systematic vs Unsystematic Risk — Theory_and_Practice_06_01 (trang 15).
**Nguồn**: Trang 15. **Trạng thái: VERIFIED** (đã đọc trực tiếp).

**Khái niệm**:
- Systematic risk (market risk): do các yếu tố chung (business cycle, interest rates, inflation), không thể loại bỏ bằng diversification.
- Unsystematic risk (unique risk): độc quyền của từng công ty (làm công việc, kiện tụng, sản phẩm lỗi thời...), có thể loại bỏ bằng diversification.
- Global capital market (full diversification) không có unsystematic risk, không đòi hỏi bồi thường cho rủi ro này.
- Expected reward = (price of risk) × (amount of risk).
- Prudent Investor Rule: rủi ro của một đầu tư không thể phán đoán riêng lẻ, mà chỉ trong ngữ cảnh danh mục.

**Ứng dụng Finora**: Risk decomposition screen (systematic/unsystematic), diversification analysis.

### B3. Drawdown & Downside Risk — López de Prado Ch 10.
**Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chưa đọc trực tiếp)**.

**Khái niệm**: Drawdown portfolios, downside risk portfolios, tail-based portfolios.

**Ứng dụng Finora**: Drawdown chart, downside deviation, tail risk metrics.

### B4. Information Ratio & Active Risk — Grinold & Kahn, Active Portfolio Management, Ch 3, 5.
**Nguồn**: Ch 3 (trang ~3-5 trong phần trích xuất), Ch 5. **Trạng thái: VERIFIED** (đã đọc Ch 3 phần đầu).

**Khái niệm**:
- Active risk = Std(active return) = Std(r_P − r_B).
- Residual risk: `σ²_P = β²σ²_B + σ²_residual`.
- Information Ratio (IR) = expected annual residual return / annual volatility of residual return.
- Fundamental Law of Active Management: `IR = IC × BR` (Information Coefficient × Breadth).
- IC = correlation between forecasts and eventual returns (measure of skill).
- Breadth = số lần sử dụng kỹ năng trong năm.
- Value added = expected exceptional return − penalty for active variance.
- Highest value added ∝ squared Information Ratio.

**Biến số**: IR, IC, BR, active risk, residual risk, alpha (expected residual return), value added.

**Giả định**: residual return uncorrelated with benchmark return.

**Ứng dụng Finora**: Màn hình Information Ratio, active risk monitoring, performance attribution vs benchmark.

---

## C. Time Series Analysis & Financial Econometrics

### C1. Linear Time Series (ARMA, Unit Root) — Tsay Ch 2; Elton N/A.
**Nguồn**: Tsay Ch 2 (trang 24-96). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Stationarity, correlation & autocorrelation function, white noise, linear time series.
- AR models (autoregressive), MA models (moving-average), ARMA models.
- Unit-root nonstationarity: random walk, random walk with drift, trend-stationary, unit-root test.
- Seasonal models, regression models with time series errors, long-memory models.

**Biến số**: AR(p), MA(q), ARMA(p,q), unit root, stationarity.

**Ứng dụng Finora**: Màn hình time-series modeling, stationarity test, ARMA order selection, forecasting.

### C2. Conditional Heteroscedasticity (ARCH/GARCH) — Tsay Ch 3; Elton N/A.
**Nguồn**: Tsay Ch 3 (trang 97-118). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Characteristics of volatility, ARCH effect testing, ARCH model, GARCH model, IGARCH, GARCH-M, EGARCH, stochastic volatility, long-memory stochastic volatility, kurtosis of GARCH.

**Biến số**: conditional variance σ²_t, ARCH(α), GARCH(p,q), persistence (α+β).

**Giả định**: volatility clustering (biến động tập trung), returns có heteroscedasticity điều kiện.

**Ứng dụng Finora**: Màn hình GARCH volatility forecast, volatility clustering diagnostic, VaR with time-varying volatility.

### C3. Multivariate Time Series & Factor Models — Tsay Ch 8-9; Elton Ch 7-8.
**Nguồn**: Tsay Ch 8 (trang 299-356), Ch 9 (trang 357-388); Elton Ch 7-8. **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- VAR, VMA, VARMA, unit-root & co-integration, PCA, factor analysis.
- Multivariate GARCH, factor-volatility models, multivariate t distribution.

**Biến số**: VAR coefficients, co-integration vector, factor loadings, principal components.

**Ứng dụng Finora**: Màn hình multivariate volatility, factor exposure, PCA-based risk decomposition.

### C4. High-Frequency Data & Market Microstructure — Tsay Ch 5; Harris.
**Nguồn**: Tsay Ch 5 (trang 175-220); Harris Trading and Exchanges. **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Nonsynchronous trading, bid-ask spread, empirical characteristics of transactions data, models for price changes, duration models.
- Harris: market structures, order types, dealers, bid/ask spread, liquidity, volatility, transaction costs, informed traders, market efficiency.

**Biến số**: bid-ask spread, transaction cost, duration between trades, order flow.

**Ứng dụng Finora**: Màn hình market microstructure diagnostics, bid-ask spread analysis, liquidity measurement.

---

## D. Market Microstructure & Algorithmic Trading

### D1. Market Structures & Order Types — Harris, Trading and Exchanges, Ch 4-7, 13-18, 19-22.
**Nguồn**: TOC đầy đủ (trang 9-11). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Trading industry, orders and order properties (limit/market/stop), market structures, order-driven markets, brokers.
- Dealers, bid/ask spreads, block traders, value traders, arbitrageurs, buy side traders.
- Liquidity, volatility origins, liquidity & transaction cost measurement, performance evaluation & prediction.
- Informed traders & market efficiency, order anticipators, bluffers & market manipulation.

**Biến số**: bid price, ask price, spread, order type, trade size, execution cost.

**Ứng dụng Finora**: Màn hình order management, execution cost analysis, market structure configuration.

### D2. Mean Reversion & Momentum Strategies — Chan, Algorithmic Trading, Ch 2-7.
**Nguồn**: TOC đầy đủ (trang 9). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Mean reversion (time series vs cross-sectional), scaling-in, data errors in spreads.
- Mean reversion of stocks/ETFs, currencies/futures (rollover interest, spot vs roll returns, backwardation/contango, VX future).
- Momentum strategies (interday/intraday), statistical tests for time series momentum, news sentiment, leveraged ETFs, order flow, high-frequency trading.
- Risk management.

**Biến số**: half-life of mean reversion, momentum signal, roll return, contango/backwardation.

**Giả định**: mean-reverting hoặc momentum behavior under certain market regimes.

**Ứng dụng Finora**: Màn hình strategy backtest, signal generation (mean reversion/momentum), algorithmic trading configuration.

### D3. Backtesting & Automated Execution — Chan Ch 1.
**Nguồn**: Ch 1 (trang 1-38). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm**: Backtesting, automated execution, distinction time series vs cross-sectional mean reversion.

**Ứng dụng Finora**: Màn hình backtest engine, execution simulation.

---

## E. Valuation & Corporate Finance

### E1. Time Value of Money (TVM) — Mayes & Shank Ch 7; Benninga Ch 1.
**Nguồn**: Mayes Ch 7 (trang trong TOC); Benninga Ch 1 (trang 13-45). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Present Value (PV), Net Present Value (NPV), Internal Rate of Return (IRR), loan tables, multiple IRR, flat payment schedules, future values, continuous compounding, discounting dated cash flows.

**Công thức**:
- PV = FV / (1+r)^n
- NPV = Σ CF_t / (1+r)^t
- IRR: giá trị r làm NPV = 0
- Continuous compounding: FV = PV × e^(r×t)

**Biến số**: PV, FV, r (discount rate), n (số kỳ), CF_t (cash flow tại kỳ t).

**Giả định**: discount rate known & constant (hoặc có cấu trúc kỳ), cash flows dated.

**Ứng dụng Finora**: Màn hình TVM calculator, NPV/IRR analysis, discounted cash flow valuation.

### E2. WACC & Cost of Capital — Benninga Ch 3; Mayes Ch 10.
**Nguồn**: Benninga Ch 3 (trang 71-113); Mayes Ch 10. **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Value of equity (E), value of debt (D), tax rate (T_C), cost of debt (r_D), cost of equity (r_E), Gordon model, CAPM beta, Security Market Line (SML), expected market return E(r_M), risk-free rate r_f, WACC.

**Công thức**:
- WACC = (E/V)·r_E + (D/V)·r_D·(1 − T_C), where V = E + D.
- CAPM: r_E = r_f + β × (E(r_M) − r_f).

**Biến số**: WACC, r_E, r_D, T_C, E, D, V, β, r_f, market risk premium.

**Giả định**: target capital structure, corporate tax rate known, beta estimable.

**Ứng dụng Finora**: Màn hình WACC calculator, cost of capital, CAPM beta estimation.

### E3. DCF Valuation & FCF — Benninga Ch 2, 4, 5; Mayes Ch 11 (Capital Budgeting).
**Nguồn**: Benninga Ch 2 (trang 53-70), Ch 4 (trang 117-126), Ch 5 (trang 127-157); Mayes Ch 11. **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm**:
- Enterprise Value (EV) four methods, DCF top-down valuation, Free Cash Flow (FCF), pro forma financial statement modeling, sensitivity analysis, debt as plug, target D/E, ROE, tax loss carryforwards.

**Công thức**:
- FCF = cash produced by the business (from operations − capital expenditures − change in working capital).
- EV = PV of future FCF (DCF).

**Biến số**: FCF, EV, WACC (discount rate), terminal value, pro forma statements.

**Giả định**: pro forma statements consistent, FCF measurable, terminal growth rate.

**Ứng dụng Finora**: Màn hình DCF valuation model, FCF projection, pro forma statement builder.

### E4. Bond Valuation & Duration — Elton Ch 21-22; Benninga 5th BONDS section.
**Nguồn**: Elton Ch 21 (trang 517-553), Ch 22 (trang 557-589); Benninga 5th BONDS. **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Debt securities, spot rates, bond prices & spot rates, determinants of bond prices, duration, protecting against term structure shifts, bond portfolio management, swaps, convexity, immunization strategies.

**Công thức** (quy ước):
- Bond price = Σ CF_t / (1+r_t)^t (spot rates).
- Duration = weighted average time to cash flow receipt.
- Convexity = second-order sensitivity.

**Biến số**: bond price, yield, spot rate, duration, modified duration, convexity.

**Giả định**: term structure known, cash flows dated.

**Ứng dụng Finora**: Màn hình bond valuation, duration/convexity analysis, immunization, bond portfolio management.

### E5. Option Pricing (Black-Scholes) — Elton Ch 23; Tsay Ch 6.
**Nguồn**: Elton Ch 23 (trang 592-624); Tsay Ch 6 (trang 221-255). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Types of options, valuation models (binomial, Black–Scholes), uses of options, Ito's Lemma, Black–Scholes differential equation, jump diffusion.

**Biến số**: option price (call/put), underlying price S, strike K, volatility σ, time T, risk-free rate r, N(d1), N(d2).

**Giả định**: log-normal underlying, constant volatility, no dividends (basic), European exercise.

**Ứng dụng Finora**: Màn hình option pricing calculator, Black-Scholes inputs/outputs, option Greeks (delta, gamma, vega, theta).

---

## F. Financial Statements & Analysis

### F1. Basic Financial Statements — Mayes & Shank Ch 2.
**Nguồn**: Ch 2 (trang 43-51). **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Income Statement, Balance Sheet, building in Excel, common-size statements, custom number formats.

**Ứng dụng Finora**: Màn hình Financial Statement (Income Statement, Balance Sheet, Cash Flow), statement entry, common-size analysis.

### F2. Financial Statement Analysis Tools — Mayes Ch 4.
**Nguồn**: Ch 4. **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm** (quy ước từ TOC):
- Extended DuPont method (ROE decomposition), ratio analysis.

**Công thức** (DuPont, quy ước):
- ROE = Net Income / Equity = (Net Income/Sales) × (Sales/Assets) × (Assets/Equity) = Profit Margin × Asset Turnover × Equity Multiplier.

**Biến số**: ROE, profit margin, asset turnover, equity multiplier.

**Ứng dụng Finora**: Màn hình financial ratio analysis, DuPont decomposition.

### F3. Cash Budget & Forecasting — Mayes Ch 3, 5.
**Nguồn**: Ch 3, Ch 5. **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm**: Cash budget, financial forecasting, scenario analysis, Solver, Monte Carlo simulation.

**Ứng dụng Finora**: Màn hình cash budget, forecasting worksheet, scenario/sensitivity analysis.

### F4. Portfolio Statistics & Diversification — Mayes Ch 13.
**Nguồn**: Ch 13. **Trạng thái: VERIFIED (TOC); UNVERIFIED (nội dung chi tiết chưa đọc trực tiếp)**.

**Khái niệm**: Portfolio statistics, diversification, efficient frontier (with Solver/utility function), indifference map.

**Ứng dụng Finora**: Màn hình portfolio statistics, diversification chart, efficient frontier chart.

---

## G. Excel Financial Functions — CFI Excel-eBook.
**Nguồn**: TOC (trang 38-39). **Trạng thái: VERIFIED (TOC đã đọc trực tiếp)**.

**Hàm chính**:
- TVM: PV, FV, PMT, IPMT, PPMT, NPER, RATE.
- DCF: NPV, XNPV, IRR, XIRR.
- Bond/Yield: YIELD, DURATION, PRICE.
- Date/Time: DATE, EOMONTH, TODAY, YEAR, YEARFRAC.
- Lookup: VLOOKUP, HLOOKUP, INDEX, MATCH, OFFSET, CHOOSE.
- Logical: IF, IFERROR, IFS, AND, OR.
- Statistical: AVERAGE, CORREL, COUNT, COUNTA, COUNTIF, RANK, SMALL.

**Ứng dụng Finora**: Hàm Excel này là cơ sở cho financial modeling pattern (assumptions/inputs/outputs, formula dependencies). Finora nên expose các hàm này dưới dạng calculation services.

---

## H. Domain-Driven Design — Khononov, Learning DDD.
**Nguồn**: TOC Part I (trang 7-9). **Trạng thái: VERIFIED (TOC đã đọc trực tiếp)**.

**Khái niệm**:
- Business Domain, Subdomain (Core / Generic / Supporting), Comparing Subdomains, Identifying Subdomain Boundaries.
- Knowledge Discovery, Ubiquitous Language, Language of the Business, Model of the Business Domain.
- Bounded Context, Model Boundaries, Scope of a Bounded Context, Bounded Contexts vs Subdomains, Boundaries (Physical / Ownership), Context Map.
- Transaction Script, Active Record, Domain Model, Building Blocks.

**Các building block DDD**: Entity, Value Object, Aggregate Root, Domain Event, Domain Service, Repository, Factory.

**Ứng dụng Finora**: Đây là nền tảng thiết kế lại Domain Finora (bounded context, aggregate, entity, VO, domain event, context map).

---

## I. Synthesis Mapping → Finora Business Capabilities

| Nhóm nghiệp vụ | Sách nguồn chính | Công thức/KPI cốt lõi | Trạng thái bằng chứng | Ứng dụng Finora |
|---|---|---|---|---|
| Portfolio Management & Optimization | Elton Ch 4-9; López de Prado Ch 6-11 | MVP, efficient frontier, beta, risk parity, drawdown, alternative risk | VERIFIED (TOC+Ch4-5) / UNVERIFIED (chi tiết Ch6-11) | Asset allocation, portfolio optimizer, efficient frontier |
| Risk Management | Elton Ch 11; Tsay Ch 7; Theory&Practice p.15 | VaR, systematic/unsystematic, risk contribution | VERIFIED (p.15) / UNVERIFIED (Ch7, Ch11) | VaR screen, risk decomposition |
| Time Series / Econometrics | Tsay Ch 2-3, 8-9 | ARMA, GARCH, VAR, cointegration, PCA | VERIFIED (TOC) / UNVERIFIED (nội dung) | Time series model, volatility forecast |
| Market Microstructure / Algo Trading | Harris Ch 4-22; Chan Ch 1-8 | bid/ask spread, order types, mean reversion, momentum, IR | VERIFIED (TOC+Ch1 preface) / UNVERIFIED (chi tiết) | Order management, algo strategy, execution cost |
| Valuation / Corporate Finance | Benninga Ch 1-5; Mayes Ch 7-11 | PV/NPV/IRR, WACC, CAPM, DCF, FCF, pro forma | VERIFIED (TOC) / UNVERIFIED (nội dung) | DCF model, WACC, capital budgeting |
| Bonds / Fixed Income | Elton Ch 21-22; Benninga BONDS | Bond price, duration, convexity, immunization | VERIFIED (TOC) / UNVERIFIED (nội dung) | Bond valuation, duration screen |
| Options / Derivatives | Elton Ch 23; Tsay Ch 6 | Black-Scholes, binomial, Greeks | VERIFIED (TOC) / UNVERIFIED (nội dung) | Option pricing calculator |
| Financial Statements | Mayes Ch 2-4 | Income Statement, Balance Sheet, DuPont ROE | VERIFIED (TOC) / UNVERIFIED (nội dung) | Financial statement screen, ratio analysis |
| Excel Modeling | CFI Excel-eBook | NPV, XNPV, IRR, XIRR, PMT, DURATION, VLOOKUP, INDEX/MATCH | VERIFIED (TOC) | Calculation services, formula traceability |
| DDD Domain Design | Khononov Ch 1-3 | Bounded context, subdomain, context map, aggregate, entity, VO, event | VERIFIED (TOC) | Domain redesign foundation |

---

## J. Ghi chú về bằng chứng (Evidence Status)

- **VERIFIED**: nội dung đã trích xuất trực tiếp từ PDF và đọc (ghi rõ cuốn/chapter/trang).
- **VERIFIED (TOC)**: cấu trúc chương đã trích xuất từ mục lục, nhưng nội dung chi tiết từng mục chưa đọc trực tiếp → các công thức/KPI trong mục này là kiến thức quy ước, cần xác minh trước khi dùng vào domain.
- **UNVERIFIED**: không thể trích xuất (Bodie tiếng Việt là PDF scan) hoặc chưa đọc → KHÔNG được dùng làm bằng chứng cho domain tính năng.

**Hành động tiếp theo**: Đọc sâu nội dung các chương đánh dấu UNVERIFIED (đặc biệt Elton Ch 6-9, Tsay Ch 3/7, López de Prado Ch 6-11, Benninga Ch 1-5, Mayes Ch 7-11) trước khi bestät domain tính năng liên quan.

---
*File lưu tại: `.claude\knowledge\kb\KB_DOMAIN_KNOWLEDGE.md`*
