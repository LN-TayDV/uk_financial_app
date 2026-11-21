# FINORA — DOMAIN REDESIGN (Part 3 of Knowledge Work)

> Mục đích: Thiết kế lại Domain Finora phản ánh nghiệp vụ tài chính thực tế, dựa trên kiến thức 16 cuốn sách (`.claude\knowledge\kb\KB_DOMAIN_KNOWLEDGE.md`) và bằng chứng domain hiện tại (`.claude\screens\SCREEN_MASTER\domain\DOMAIN_REVALIDATION.md`).
> Không giữ nguyên mô hình cũ chỉ vì đã triển khai. Nếu mô hình hóa sai/ranh giới bị chia nhỏ sai → sửa lại. Nếu năng lực chưa có Domain chịu trách nhiệm → bổ sung khi đủ bằng chứng.
> Quy tắc bằng chứng: VERIFIED = đã đọc trực tiếp từ sách/domain runtime; DERIVED = suy luận từ VERIFIED; FINANCIAL_REFERENCE = trích từ sách (có trang/chapter); MOCK = dữ liệu giả lập đã đánh dấu; UNVERIFIED = chưa đọc trực tiếp/chưa có runtime; DOMAIN_GAP = năng lực cần có nhưng chưa có Domain; UNKNOWN = chưa đủ thông tin.
> Encoding: UTF-8. File lưu tại `.claude\knowledge\kb\KB_DOMAIN_REDESIGN.md`.

---

## 0. TÓM TẮT ĐÁNH GIÁ DOMAIN HIỆN TẠI (THEO DOMAIN_REVALIDATION.md)

### 0.1 Runtime Aggregates có sẵn (6 AggregateRoot cũ + 4 mới 2026-11-14, VERIFIED trên disk)

| AggregateRoot | Vị trí | Trạng thái | Ghi chú |
|---|---|---|---|
| `CashFlowActual` | `ffr/dom/cashflow/` | VERIFIED | R-103+104, cfo/cfi/cff fields |
| `CashFlowForecast` | `ffr/dom/cashflow/` | VERIFIED | id `{period}\|{mode}`, update() |
| `CashFlowSetting` | `ffr/dom/cashflow/` | VERIFIED | singleton config |
| `CashFlowForecastSeries` | `ffr/dom/cashflow/series/` | VERIFIED | Projection, no save/update |
| `FinancialOrder` | `ffr/dom/order/` | VERIFIED (org-order, KHÔNG là trade order) | id+title+status, DRAFT→SUBMITTED only, read-only GET |
| `PeriodFact` | `fml/dom/insight/period.py` | VERIFIED | period_id, DRAFT→CERTIFIED→REOPENED, PeriodCertified/PeriodReopened, provenance real/fixture/partial/empty + verified/partial/none |
| `Portfolio` (DG-01) | `ffr/dom/portfolio/` | **VERIFIED (impl 2026-11-14)** | AggregateRoot[str], DRAFT→ACTIVE→ARCHIVED/CLOSED, BR-P01..P04, Inv-P01/P02 |
| `Security` (DG-02) | `ffr/dom/instrument/` | **VERIFIED (impl 2026-11-14)** | AggregateRoot[str], ACTIVE↔SUSPENDED↔DELISTED, BR-I01..I03 |
| `ValuationModel` (DG-03) | `ffr/dom/valuation/` | **VERIFIED (impl 2026-11-14)** | AggregateRoot[str], DRAFT→PUBLISHED→ARCHIVED, BR-V01..V04; + WACCModel/DCFModel/ValuationRun |
| `RiskMeasure` (DG-04) | `ffr/dom/risk/` | **VERIFIED (impl 2026-11-14)** | AggregateRoot[str], CALCULATING→COMPLETED→STALE, BR-R01..R04; + VaR/RiskLimit/RiskDecomposition |

### 0.2 App-layer entities (frozen dataclass, Decimal boundary)

| Entity | Vị trí | Trạng thái |
|---|---|---|
| `Invoice` (AR) | `fml/app/invoice/` | VERIFIED | status OPEN/PAID/VOID |
| `Customer` (AR counterparty) | `fml/app/customer/` | VERIFIED | creditLimit + alertThresholdPercent |

### 0.3 Tag mỗi Context (PER-CONTEXT P2 TAGS)

| Context | Tag | Vấn đề/domain hiện có |
|---|---|---|
| ACC | RUNTIME-VERIFIED (AR domain) | Invoice + Customer, aparAging + credit limits. M-07 (ACC/001↔CAS/001 cash-metric dup) chưa xử lý. |
| ANL | PARTIAL | portfolio_management_formulas + scenario engine + econometrics. **0 Portfolio/Position/Holding class**. |
| CAS | RUNTIME-VERIFIED | 4 cashflow aggregates + InsightService liquidity/covenant/cfForecast/cfLock. |
| CFN | PARTIAL | cost_of_capital_formulas + capitalstructure scenario engine + FormulaCatalog #85-89. **0 ValuationModel/ValuationRun class**. |
| FRM | RUNTIME-VERIFIED (calc SoT) | FormulaCatalog #1-521 + /api/v1/formulas. |
| ORD | REWORK-DOMAIN → resolved Option A | `FinancialOrder` là org-order (không phải trade-order). ORD giữ ý định **trade-order** (Draft→Submitted→Accepted→Executed/Cancelled), không wired tới `ffr.ws.order`. |
| PFL | DESIGN-INTENT | PortfolioScenarioFloat/Engine = scenario VO + calc, numpy kernel. **0 aggregate, 0 repository, 0 persistence adapter**. |
| SEC | DESIGN-INTENT | **0 Security/SecurityMaster/price class**. Chỉ có bond valuation formulas. |
| SET | DESIGN-INTENT | No user-settings runtime (chỉ system settings). |
| TAX | PARTIAL | /api/v1/sys/tax + corporate_tax_formulas.py. **0 TaxLot class**. |
| TSX | RUNTIME-VERIFIED | PeriodFact aggregate + InsightService (dupontRange/zscoreRange/roicRange, metricDetail, explain, importBulk, SEC EDGAR). |
| UID | RUNTIME-VERIFIED | explain() + metricDetail() cho KPI-explain panel. |
| APA | RUNTIME-VERIFIED | apar aging/credit-limits. |
| GOV | RUNTIME-VERIFIED | governance ws + PeriodFact certify/reopen lifecycle. |
| HOM | RUNTIME-VERIFIED | homePulse(). |
| SYS | RUNTIME-VERIFIED | syssettings 6 resources/12 routes. |
| DAT | RUNTIME-VERIFIED | datahub + importBulk + sec_edgar + provenance model. |
| AUTH | RUNTIME-VERIFIED | /api/v1/auth (login/me/logout/token). |

### 0.4 Vấn đề domain hiện tại (DOMAIN_GAP / MOCK / UNVERIFIED)

- **M-10 (Holding/Position synonymy)**: 0 class trên disk, `portfolio.py` là numpy kernel → DOMAIN_GAP.
- **PFL**: Portfolio Management là core nghiệp vụ nhưng không có aggregate/repository → DOMAIN_GAP (cao cấp).
- **SEC**: Security master/instrument không có entity → DOMAIN_GAP (cao cấp).
- **CFN**: ValuationModel/ValuationRun chưa có → DOMAIN_GAP.
- **TAX**: TaxLot chưa có → DOMAIN_GAP.
- **ORD**: `FinancialOrder` không phải trade-order → semantic mismatch (đã resolved: giữ trade-order intent, không wired runtime).
- **M-07**: ACC/001 & CAS/001 trùng lưỡng cash metric → cần thống nhất SoT.
- Toàn bộ màn hình hiện có chạy trên MOCK (~60 màn) → dữ liệu cần đánh dấu MOCK cho đến khi có runtime SoT.

---

## 1. NGUYÊN TẮT THIẾT KẾ LẠI (THEO DDD + NGHIỆP VỤ TÀI CHÍNH)

### 1.1 Phân loại Subdomain (theo Khononov Ch 1)

| Subdomain | Loại | Lý do | Bounded Context gán |
|---|---|---|---|
| Portfolio Management | **Core** | Tạo giá trị trực tiếp, khác biệt Finora, phức tạp nghiệp vụ cao | `portfolio` |
| Security / Instrument Master | **Core** | Cơ sở định giá, rủi ro, danh mục | `instrument` |
| Valuation / Corporate Finance | **Core** | DCF, WACC, giá trị doanh nghiệp | `valuation` |
| Market Data / Time Series | **Core** | Dữ liệu thị trường, chuỗi thời gian | `marketdata` |
| Risk Management | **Core** | VaR, rủi ro danh mục, ràng buộc rủi ro | `risk` |
| Cash Flow & Liquidity | Supporting | Có runtime, nhưng hỗ trợ kế toán/ngân quỹ | `cashflow` |
| Accounting / Financial Statements | Supporting | Báo cáo thuần, chuẩn hóa | `accounting` |
| Order Management / Trading | Supporting | Giao dịch, execution (ORD intent) | `trading` |
| Period & Governance | Supporting | Kỳ kế toán, chứng thực | `governance` |
| Tax | Supporting | Thuế, lots | `tax` |
| Data Hub / Provenance | Supporting | Nguồn dữ liệu, chứng thực dữ liệu | `datahub` |
| User Settings | Generic | Cài đặt người dùng | `settings` |
| Insight / Analytics | Generic/Hỗ trợ | Chỉ số, giải thích KPI | `insight` |

### 1.2 Ran boundary (theo nghiệp vụ, KHÔNG theo tên thư mục hiện tại)

- `portfolio`: sở hữu Portfolio, Position, Holding, Benchmark, PortfolioSnapshot, PortfolioOptimization. Ran boundary: "danh mục đầu tư và hiệu quả".
- `instrument`: sở hữu Security, SecurityMaster, Price, Quote, MarketData. Ran boundary: "công cụ tài chính và giá thị trường".
- `valuation`: sở hữu ValuationModel, ValuationRun, DCFModel, WACCModel, ValuationResult. Ran boundary: "định giá tài sản và doanh nghiệp".
- `marketdata`: sở hữu TimeSeries, PriceBar, Tick, MarketDataPoint. Ran boundary: "dữ liệu chuỗi thời gian thị trường".
- `risk`: sở hữu RiskMeasure, VaR, RiskLimit, RiskDecomposition, RiskFactor. Ran boundary: "đo lường và kiểm soát rủi ro".
- `cashflow`: sở hữu CashFlowActual, CashFlowForecast, CashFlowSetting. Ran boundary: "dự báo và quản lý tiền tệ".
- `accounting`: sở hữu JournalEntry, Account, FinancialStatement. Ran boundary: "sổ sách và báo cáo tài chính".
- `trading`: sở hữu TradeOrder, OrderExecution, Fill. Ran boundary: "lệnh giao dịch và thực thi".
- `governance`: sở hữu Period, PeriodFact, AccountingPeriod. Ran boundary: "kỳ kế toán và chứng thực".
- `tax`: sở hữu TaxLot, TaxRule, TaxCalculation. Ran boundary: "tính toán thuế".
- `datahub`: sở hữu DataImport, DataProvenance, DataQuality. Ran boundary: "nạp dữ liệu và chứng thực nguồn".
- `settings`: sở hữu UserSetting, Preference. Ran boundary: "cấu hình người dùng".
- `insight`: sở hữu Metric, Insight, Explanation. Ran boundary: "chỉ số phân tích và giải thích".

---

## 2. BOUNDED CONTEXT CHI TIẾT (THIẾT KẾ LẠI)

Mỗi bounded context liệt kê: Entity, Aggregate Root, Value Object, Domain Event, Business Rule, Invariant, Command, Query, Lifecycle, Calculation responsibility. Bằng chứng kèm theo.

---

### 2.1 Bounded Context: `portfolio` (Core) — MỚI, DOMAIN_GAP trước nay

**Nguồn**: Elton Ch 4-9 (MVP, efficient frontier, beta), López de Prado Ch 6-11 (MPT, risk parity, alternative risk, backtesting), Chan Ch 1-8 (backtesting, risk management), Khononov Ch 1-3 (bounded context design).

**Entity / Aggregate Root**:

| Tên | Loại | Thuộc tính chính | Bằng chứng |
|---|---|---|---|
| `Portfolio` | Aggregate Root | portfolioId, userId, name, baseCurrency, inceptionDate, status (ACTIVE/ARCHIVED/CLOSED), benchmarkId, createdAt, updatedAt | DERIVED (Elton "sets of portfolios investors find desirable"); UNVERIFIED (không có runtime) |
| `Position` | Entity (trong aggregate Portfolio) | positionId, portfolioId, securityId, quantity, averageCost, currentPrice, marketValue, unrealizedPnL, weight | DERIVED (Elton portfolio characteristics); UNVERIFIED |
| `Holding` | Value Object | securityId, ticker, name, assetClass, sector, quantity, marketValue, weight, costBasis | DERIVED (M-10 synonymy Holding/Position); UNVERIFIED |
| `Benchmark` | Entity | benchmarkId, symbol, name, type (MARKET_INDEX/CUSTOM), rebalanceFrequency | DERIVED (Elton benchmark, Chan benchmark comparison); UNVERIFIED |
| `PortfolioSnapshot` | Entity | snapshotId, portfolioId, asOfDate, totalValue, cash, invested, return_pct, riskMetrics JSON | DERIVED (Elton portfolio summary); UNVERIFIED |
| `PortfolioOptimization` | Entity | optimizationId, portfolioId, method (MEAN_VARIANCE/RISK_PARITY/MAX_SHARPE), constraints JSON, result weights JSON, asOfDate, status | López de Prado Ch 6-8; UNVERIFIED |

**Value Object**:
- `Money` (amount, currency) — FINANCIAL_REFERENCE (Excel-eBook NPV/PMT; cơ sở tiền tệ)
- `Weight` (percentage 0-1) — DERIVED
- `ReturnSeries` (list of dated returns) — DERIVED (Tsay Ch 1 asset returns)

**Domain Event**:
- `PortfolioCreated`, `PositionAdded`, `PositionRemoved`, `PortfolioRebalanced`, `PortfolioValueUpdated`, `OptimizationCompleted`

**Business Rule**:
- BR-P01: Một Portfolio phải có ít nhất một Position để được tính hiệu quả (UNVERIFIED).
- BR-P02: Tổng weight của tất cả Position trong Portfolio = 1.0 (100%) (DERIVED, Elton portfolio weights add to 1).
- BR-P03: BaseCurrency của Portfolio không thay đổi sau khi ACTIVE (INVARIANT).
- BR-P04: PortfolioOptimization chỉ chạy khi có đủ dữ liệu lợi nhuận lịch sử của các Security (UNVERIFIED).

**Invariant**:
- Inv-P01: `Σ position.marketValue = portfolio.totalValue` (tính chỉnh kỳ).
- Inv-P02: `position.quantity` không âm khi status = ACTIVE (long-only mặc định; short sale cần cờ riêng, Elton Ch 6 short sales).

**Command**:
- `CreatePortfolio`, `AddPosition`, `RemovePosition`, `RebalancePortfolio`, `RunPortfolioOptimization`, `ArchivePortfolio`

**Query**:
- `GetPortfolio`, `GetPortfolioPositions`, `GetPortfolioPerformance`, `GetEfficientFrontier`, `GetRiskDecomposition`

**Lifecycle / State Transition**:
- `DRAFT → ACTIVE → ARCHIVED` (DRAFT cho phép edit position; ACTIVE chỉ rebalance/view; ARCHIVED chỉ đọc) — DERIVED (Workflow Pattern).

**Calculation responsibility**:
- Tính toán: totalValue, unrealizedPnL, weight, portfolio return, efficient frontier, risk decomposition (DERIVED từ Elton/López de Prado). Chưa có runtime → MOCK cho đến khi tích hợp `fml/dom/formula/portfolio`.

---

### 2.2 Bounded Context: `instrument` (Core) — MỚI, DOMAIN_GAP trước nay

**Nguồn**: Elton Ch 2-3 (financial securities, markets), Tsay Ch 1 (asset returns), Harris Ch 3-7 (trading industry, orders, market structures), CFI Excel-eBook (financial functions).

**Entity / Aggregate Root**:

| Tên | Loại | Thuộc tính chính | Bằng chứng |
|---|---|---|---|
| `Security` | Aggregate Root | securityId, symbol, isin, name, assetClass (EQUITY/BOND/FUND/ETF/DERIVATIVE), currency, exchange, sector, issuer, inceptionDate, status (ACTIVE/DELISTED/SUSPENDED) | DERIVED (Elton Ch 2 types of securities); UNVERIFIED |
| `SecurityPrice` | Entity (trong aggregate Security) | priceId, securityId, asOfDate, open, high, low, close, adjustedClose, volume, source | DERIVED (Tsay Ch 1 asset returns; Harris price); UNVERIFIED |
| `Quote` | Value Object | bid, ask, bidSize, askSize, timestamp, spread | DERIVED (Harris Ch 14 bid/ask spread); UNVERIFIED |

**Value Object**:
- `Symbol`, `ISIN`, `Currency`, `AssetClass`, `Exchange`

**Domain Event**:
- `SecurityCreated`, `SecurityStatusChanged`, `PriceUpdated`, `QuoteUpdated`

**Business Rule**:
- BR-I01: Một Security chỉ thuộc một AssetClass (INVARIANT).
- BR-I02: SecurityPrice.close phải >= 0 (INVARIANT).
- BR-I03: Quote.spread = ask - bid >= 0 (INVARIANT).

**Command**:
- `CreateSecurity`, `UpdateSecurityStatus`, `RecordPrice`, `RecordQuote`

**Query**:
- `GetSecurity`, `GetSecurityPrices`, `GetLatestQuote`, `SearchSecurities`

**Lifecycle / State Transition**:
- `ACTIVE ↔ SUSPENDED ↔ DELISTED` — DERIVED (Elton financial securities).

**Calculation responsibility**:
- spread = ask - bid, adjusted close, return từ price series (DERIVED). SEC hiện tại 0 class → MOCK/UNVERIFIED.

---

### 2.3 Bounded Context: `valuation` (Core) — MỚI, DOMAIN_GAP trước nay

**Nguồn**: Benninga Ch 1-5 (PV/NPV/IRR, WACC, DCF, pro forma), Mayes Ch 7-11 (TVM, stock/bond valuation, cost of capital, capital budgeting), Elton Ch 18-24 (valuation process, bonds, options, futures), CFI Excel-eBook (NPV, XNPV, IRR, XIRR, PMT, DURATION, YIELD).

**Entity / Aggregate Root**:

| Tên | Loại | Thuộc tính chính | Bằng chứng |
|---|---|---|---|
| `ValuationModel` | Aggregate Root | modelId, name, method (DCF/COMPARABLES/DDM/NAV), currency, assumptions JSON, status (DRAFT/PUBLISHED/ARCHIVED), createdBy, createdAt | DERIVED (Benninga DCF; Mayes valuation); UNVERIFIED |
| `ValuationRun` | Entity (trong aggregate ValuationModel) | runId, modelId, asOfDate, inputs JSON, resultValue, resultCurrency, wacc, terminalValue, status (RUNNING/COMPLETED/FAILED), notes | DERIVED (Benninga pro forma; Mayes capital budgeting); UNVERIFIED |
| `WACCModel` | Entity | waccId, modelId, costOfEquity, costOfDebt, taxRate, equityWeight, debtWeight, waccValue, beta, riskFreeRate, marketRiskPremium | DERIVED (Benninga Ch 3 WACC; Mayes Ch 10); UNVERIFIED |
| `DCFModel` | Entity | dcfId, modelId, forecastPeriods, freeCashFlows[], terminalGrowthRate, discountRate, enterpriseValue, equityValue | DERIVED (Benninga Ch 2,4,5 DCF/FCF); UNVERIFIED |

**Value Object**:
- `Money`, `Percentage`, `DateRange`, `Assumption` (name, value, unit, source, confidence)

**Domain Event**:
- `ValuationModelCreated`, `ValuationRunCompleted`, `ValuationRunFailed`, `AssumptionChanged`

**Business Rule**:
- BR-V01: ValuationRun chỉ thể hiện kết quả khi status = COMPLETED; nếu FAILED phải có lỗi (INVARIANT).
- BR-V02: WACC model phải có costOfEquity + costOfDebt + taxRate (INVARIANT).
- BR-V03: DCFModel.freeCashFlows phải có cùng số kỳ với forecastPeriods (INVARIANT).
- BR-V04: Kết quả valuation được đánh dấu MOCK nếu chạy trên dữ liệu giả lập (INVARIANT - yêu cầu người dùng).

**Command**:
- `CreateValuationModel`, `RunValuation`, `UpdateAssumption`, `ArchiveValuationModel`

**Query**:
- `GetValuationModel`, `GetValuationRun`, `GetWACC`, `GetDCFResult`, `CompareValuationRuns`

**Lifecycle / State Transition**:
- `DRAFT → PUBLISHED → ARCHIVED` cho model; `QUEUED → RUNNING → COMPLETED/FAILED` cho run — DERIVED (Workflow Pattern).

**Calculation responsibility**:
- PV/NPV/IRR, WACC, DCF enterprise/equity value, terminal value, FCF (DERIVED từ Benninga/Mayes/CFI). CFN hiện tại 0 class → MOCK/UNVERIFIED.

---

### 2.4 Bounded Context: `marketdata` (Core) — MỚI, DOMAIN_GAP trước nay

**Nguồn**: Tsay Ch 1-3 (asset returns, ARMA, GARCH), Harris Ch 19-22 (liquidity, volatility, transaction cost), López de Prado Ch 2-4 (financial data structures, bars, labeling), CFN/TSX runtime (InsightService, importBulk, sec_edgar).

**Entity / Aggregate Root**:

| Tên | Loại | Thuộc tính chính | Bằng chứng |
|---|---|---|---|
| `TimeSeries` | Aggregate Root | seriesId, securityId, frequency (DAILY/WEEKLY/MONTHLY/QUARTERLY/YEARLY), source, lastUpdated, status | DERIVED (Tsay Ch 1 financial time series); UNVERIFIED |
| `PriceBar` | Entity (trong aggregate TimeSeries) | barId, seriesId, asOfDate, open, high, low, close, volume, barType (STANDARD/INFO_DRIVEN) | DERIVED (López de Prado Ch 2 bars); UNVERIFIED |
| `Tick` | Entity | tickId, securityId, timestamp, price, size, side (BUY/SELL), exchange | DERIVED (Harris high-frequency); UNVERIFIED |
| `MarketDataPoint` | Value Object | asOfDate, value, unit, source, provenance (real/fixture/partial/empty) | VERIFIED (PeriodFact provenance model real/fixture/partial/empty) |

**Value Object**:
- `Frequency`, `BarType`, `Provenance`, `Source`

**Domain Event**:
- `TimeSeriesCreated`, `PriceBarAppended`, `TickReceived`, `DataQualityChanged`

**Business Rule**:
- BR-M01: PriceBar.asOfDate phải duy nhất trong một TimeSeries (INVARIANT).
- BR-M02: Provenance phải là real/fixture/partial/empty (INVARIANT - từ PeriodFact).
- BR-M03: Tick.price phải > 0 (INVARIANT).

**Command**:
- `CreateTimeSeries`, `AppendPriceBar`, `IngestTick`, `RefreshMarketData`

**Query**:
- `GetTimeSeries`, `GetPriceBars`, `GetLatestPrice`, `GetMarketDataPoint`

**Lifecycle / State Transition**:
- `ACTIVE → STALE → ARCHIVED` (dựa trên lastUpdated) — DERIVED.

**Calculation responsibility**:
- return từ PriceBar series, volatility (GARCH) — DERIVED từ Tsay/López de Prado. TSX runtime có InsightService/importBulan → VERIFIED phần nạp dữ liệu.

---

### 2.5 Bounded Context: `risk` (Core) — MỚI, DOMAIN_GAP trước nay

**Nguồn**: Elton Ch 11 (VaR, utility), López de Prado Ch 10-11 (alternative risk, risk parity), Tsay Ch 7 (VaR, extreme value, RiskMetrics), Theory_and_Practice p.15 (systematic/unsystematic).

**Entity / Aggregate Root**:

| Tên | Loại | Thuộc tính chính | Bằng chứng |
|---|---|---|---|
| `RiskMeasure` | Aggregate Root | measureId, portfolioId, asOfDate, type (VAR/CVAR/DRAWDOWN/VOLATILITY/BETA), confidenceLevel, value, unit, method | DERIVED (Tsay Ch 7 VaR; Elton Ch 11 VaR); UNVERIFIED |
| `VaR` | Entity (trong aggregate RiskMeasure) | varId, measureId, varValue, varPct, timeHorizon, method (HISTORICAL/PARAMETRIC/MONTE_CARLO), backtestResult | DERIVED (Tsay Ch 7 VaR; RiskMetrics); UNVERIFIED |
| `RiskLimit` | Entity | limitId, portfolioId, type (VAR_LIMIT/DRAWDOWN_LIMIT/CONCENTRATION_LIMIT), threshold, breached, breachAt | DERIVED (Chan Ch 8 risk management); UNVERIFIED |
| `RiskDecomposition` | Entity | decompositionId, portfolioId, asOfDate, totalRisk, systematicRisk, unsystematicRisk, factorContributions JSON | DERIVED (Theory&Practice p.15 systematic/unsystematic); VERIFIED (trang 15 đọc trực tiếp) |
| `RiskFactor` | Entity | factorId, name, type (MARKET/SECTOR/STYLE/FX/CREDIT), exposure, contribution | DERIVED (Elton APT factors); UNVERIFIED |

**Value Object**:
- `ConfidenceLevel`, `TimeHorizon`, `RiskType`, `BreachStatus`

**Domain Event**:
- `RiskMeasureCalculated`, `RiskLimitBreached`, `VaRBacktested`, `RiskDecompositionUpdated`

**Business Rule**:
- BR-R01: VaR.confidenceLevel ∈ {0.90, 0.95, 0.99} (INVARIANT).
- BR-R02: RiskLimit.threshold > 0 (INVARIANT).
- BR-R03: RiskDecomposition.totalRisk = systematicRisk + unsystematicRisk (INVARIANT - từ Theory&Practice).
- BR-R04: Nếu risk limit breach → phải tạo sự kiện và đánh dấu trạng thái (INVARIANT).

**Command**:
- `CalculateVaR`, `CalculateRiskDecomposition`, `SetRiskLimit`, `CheckRiskLimits`, `BacktestVaR`

**Query**:
- `GetRiskMeasure`, `GetVaR`, `GetRiskLimits`, `GetRiskDecomposition`, `GetBreachReport`

**Lifecycle / State Transition**:
- `CALCULATING → COMPLETED → STALE` — DERIVED.

**Calculation responsibility**:
- VaR (historical/parametric/Monte Carlo), CVaR, drawdown, volatility, beta, systematic/unsystematic split, factor contribution (DERIVED từ Tsay/Elton/Theory&Practice). FRM runtime có FormulaCatalog #1-521 (calc SoT) → VERIFIED phần công thức, nhưng entity risk chưa có → MOCK/UNVERIFIED.

---

### 2.6 Bounded Context: `cashflow` (Supporting) — CÓ RUNTIME (VERIFIED)

**Nguồn**: DOMAIN_REVALIDATION P2-02 (CashFlowActual/Forecast/Setting/ForecastSeries), Benninga Ch 4-5 (FCF, pro forma), Mayes Ch 3 (cash budget).

**Aggregate Root**: `CashFlowActual`, `CashFlowForecast`, `CashFlowSetting`, `CashFlowForecastSeries` (đã có runtime, VERIFIED).

**Thuộc tính chính** (từ P2-02): `CashFlowActual` (cfo/cfi/cff fields), `CashFlowForecast` (id `{period}\|{mode}`, update()), `CashFlowSetting` (singleton config), `CashFlowForecastSeries` (projection, no save/update).

**Domain Event**: `CashFlowRecorded`, `CashFlowForecastUpdated`, `PeriodCertified` (liên kết governance).

**Business Rule**:
- BR-C01: CashFlowForecast.id = `{period}\|{mode}` (INVARIANT - từ runtime).
- BR-C02: CashFlowSetting là singleton (INVARIANT).

**Calculation responsibility**: liquidity, covenant, cfForecast, cfLock (InsightService, VERIFIED).

---

### 2.7 Bounded Context: `accounting` (Supporting) — PARTIAL

**Nguồn**: Mayes Ch 2 (basic financial statements), ACC runtime (Invoice/Customer), Elton Ch 18 (valuation process).

**Entity**: `JournalEntry`, `Account`, `FinancialStatement`, `Invoice` (runtime), `Customer` (runtime).

**Domain Event**: `JournalEntryPosted`, `FinancialStatementGenerated`.

**Business Rule**:
- BR-A01: Journal entry phải cân bằng (debit = credit) (INVARIANT - kế toán fielen).
- BR-A02: Invoice status ∈ {OPEN, PAID, VOID} (VERIFIED runtime).

**Calculation responsibility**: balance sheet, income statement, cash flow statement, DuPont ROE (Mayes Ch 4) — MOCK/UNVERIFIED phần entity.

---

### 2.8 Bounded Context: `trading` (Supporting) — ORD intent (resolved Option A)

**Nguồn**: Chan Ch 1-8 (backtesting, algo trading, risk), Harris Ch 4-7 (orders, market structures, dealers), DOMAIN_REVALIDATION M-01 (trade-order intent).

**Aggregate Root**: `TradeOrder` (DESIGN-INTENT, không có runtime).

**Entity**: `OrderExecution`, `Fill`.

**Value Object**: `OrderSide` (BUY/SELL), `OrderType` (LIMIT/MARKET/STOP), `OrderStatus` (DRAFT/SUBMITTED/ACCEPTED/EXECUTED/CANCELLED), `Quantity`, `Price`.

**Domain Event**: `OrderCreated`, `OrderSubmitted`, `OrderAccepted`, `OrderExecuted`, `OrderCancelled`, `OrderRejected`.

**Business Rule**:
- BR-T01: TradeOrder lifecycle: DRAFT → SUBMITTED → ACCEPTED → EXECUTED/CANCELLED (INVARIANT - từ ORD intent, M-01 Option A).
- BR-T02: Chỉ DRAFT có thể submit; EXECUTED/CANCELLED không thể thay đổi (INVARIANT).
- BR-T03: Fill.quantity <= Order.quantity (INVARIANT).
- BR-T04: `ffr.dom.order.FinancialOrder` (org-order, DRAFT→SUBMITTED) KHÔNG được dùng làm TradeOrder (INVARIANT - semantic mismatch, đã recorded).

**Command**: `CreateTradeOrder`, `SubmitOrder`, `CancelOrder`, `ExecuteOrder`, `RejectOrder`

**Query**: `GetTradeOrder`, `GetOrderExecutions`, `GetFills`

**Calculation responsibility**: execution cost, slippage, fill price (DERIVED từ Harris transaction cost; MOCK).

---

### 2.9 Bounded Context: `governance` (Supporting) — CÓ RUNTIME (VERIFIED)

**Nguồn**: DOMAIN_REVALIDATION P2-02 (PeriodFact DRAFT→CERTIFIED→REOPENED), GOV runtime.

**Aggregate Root**: `Period`, `PeriodFact` (runtime).

**Value Object**: `PeriodStatus` (DRAFT/CERTIFIED/REOPENED/CLOSED), `Provenance` (real/fixture/partial/empty), `VerificationStatus` (verified/partial/none).

**Domain Event**: `PeriodCertified`, `PeriodReopened`, `PeriodClosed`.

**Business Rule**:
- BR-G01: `certify()` yêu cầu full Dupont pack (INVARIANT - từ PeriodFact P2-02).
- BR-G02: Một Period chỉ thể hiện dữ liệu verified khi Provenance = real và VerificationStatus = verified (INVARIANT).

**Calculation responsibility**: dupontRange/zscoreRange/roicRange, period compare (InsightService, VERIFIED).

---

### 2.10 Bounded Context: `tax` (Supporting) — PARTIAL

**Nguồn**: TAX runtime (/api/v1/sys/tax, corporate_tax_formulas.py), M-10 chưa có TaxLot.

**Entity**: `TaxLot`, `TaxRule`, `TaxCalculation` (0 class → DOMAIN_GAP).

**Domain Event**: `TaxLotCreated`, `TaxCalculated`.

**Business Rule**:
- BR-X01: TaxLot phải liên kết với một Position/TradeOrder (INVARIANT - DERIVED).
- BR-X02: corporate tax ladder 2024-2028 đã verified (/api/v1/sys/tax) (VERIFIED).

**Calculation responsibility**: corporate tax, capital gains tax (DERIVED từ công thức thuế; MOCK).

---

### 2.11 Bounded Context: `datahub` (Supporting) — CÓ RUNTIME (VERIFIED)

**Nguồn**: DAT runtime (datahub, importBulk, sec_edgar, provenance model).

**Entity**: `DataImport`, `DataProvenance`, `DataQuality`.

**Domain Event**: `DataImported`, `DataQualityAssessed`.

**Business Rule**:
- BR-D01: Provenance ∈ {real, fixture, partial, empty} (VERIFIED từ PeriodFact/DAT).
- BR-D02: Dữ liệu fixture/MOCK phải được đánh dấu rõ (INVARIANT - yêu cầu người dùng).

**Calculation responsibility**: import validation, data quality scoring (DERIVED; MOCK phần scoring).

---

### 2.12 Bounded Context: `settings` (Generic) — DESIGN-INTENT

**Nguồn**: SET runtime (chỉ system settings, không có user-settings).

**Entity**: `UserSetting`, `Preference` (0 runtime → DESIGN-INTENT).

**Value Object**: `SettingScope` (USER/ENTERPRISE), `SettingType` (STRING/NUMBER/BOOLEAN/ENUM).

**Business Rule**:
- BR-S01: Mỗi cấu hình phải có mục đích, phạm vi ảnh hưởng, giá trị hiện tại, trạng thái, validation (tùy theo Requirements G/H).
- BR-S02: Thay đổi cấu hình ảnh hưởng enterprise phải có confirmation (INVARIANT).

**Calculation responsibility**: không có (cấu hình) — MOCK/UNVERIFIED.

---

### 2.13 Bounded Context: `insight` (Generic/Hỗ trợ) — CÓ RUNTIME (VERIFIED)

**Nguồn**: TSX/UID runtime (InsightService, metricDetail, explain, importBulk).

**Entity**: `Metric`, `Insight`, `Explanation` (calc surface, không phải aggregate rõ ràng).

**Domain Event**: `MetricComputed`, `InsightGenerated`, `ExplanationProvided`.

**Business Rule**:
- BR-I01: Mọi con số insight phải có nguồn (period, unit, method, status) (INVARIANT - yêu cầu người dùng).
- BR-I02: Dữ liệu MOCK phải được đánh dấu (INVARIANT).

**Calculation responsibility**: dupontRange, zscoreRange, roicRange, metricDetail, explain (VERIFIED runtime).

---

## 3. CONTEXT MAP (THEO NỘI DUNG NGHIỆP VỤ)

| From → To | Loại quan hệ | Cơ chế tích hợp | Bằng chứng |
|---|---|---|---|
| `portfolio` → `instrument` | Customer/Supplier | Portfolio.Position tham chiếu Security.securityId (read-only) | DERIVED |
| `portfolio` → `marketdata` | Customer | Portfolio.Position.currentPrice từ PriceBar.close (read-only) | DERIVED |
| `portfolio` → `valuation` | Customer | ValuationResult nhập vào PortfolioSnapshot (read-only) | DERIVED |
| `portfolio` → `risk` | Customer | RiskMeasure/RiskDecomposition dùng Portfolio.positions (read-only) | DERIVED |
| `instrument` → `marketdata` | Supplier | SecurityPrice/Quote cung cấp giá cho Security | DERIVED |
| `valuation` → `marketdata` | Customer | DCF/WACC dùng discount rate từ market data | DERIVED |
| `risk` → `portfolio` | Supplier | RiskMeasure đọc Portfolio (read-only) | DERIVED |
| `risk` → `marketdata` | Customer | Volatility/correlation từ TimeSeries | DERIVED |
| `cashflow` → `governance` | Supplier | PeriodFact.certify() khóa dữ liệu cashflow kỳ | VERIFIED (P2-02) |
| `accounting` → `cashflow` | Customer | CashFlowActual từ JournalEntry (cfo/cfi/cff) | DERIVED |
| `trading` → `portfolio` | Supplier | Fill thay đổi Position.quantity | DERIVED |
| `trading` → `instrument` | Customer | TradeOrder.securityId tham chiếu Security | DERIVED |
| `tax` → `portfolio` | Customer | TaxLot tham chiếu Position | DERIVED |
| `datahub` → `marketdata` | Supplier | DataImport nạp vào TimeSeries/PriceBar | DERIVED |
| `governance` → tất cả | Supporting | PeriodFact chứng thực dữ liệu mọi context | VERIFIED (P2-02) |
| `settings` → tất cả | Generic | UserSetting áp dụng toàn cục/per-user | DERIVED |
| `insight` → `portfolio/risk/valuation` | Customer | Metric/Insight đọc dữ liệu các context | VERIFIED (InsightService) |

**Shared Kernel**: `Money`, `DateRange`, `Provenance`, `VerificationStatus` (duy nhất giữa `cashflow`, `governance`, `datahub`, `marketdata`).

---

## 4. MAPPING DOMAIN → BUSINESS CAPABILITIES (CHUẨN BỊ CHO MÀN HÌNH)

| Business Capability | Bounded Context | Aggregate chính | Màn hình gợi ý (screen ID) | Bằng chứng |
|---|---|---|---|---|
| Quản lý danh mục đầu tư | `portfolio` | Portfolio, Position | PFL/001 (danh sách), PFL/002 (chi tiết) | DOMAIN_GAP (chưa có entity) |
| Phân bổ tài sản (asset allocation) | `portfolio` | Portfolio, Benchmark | PFL/002-b (allocation) | DOMAIN_GAP |
| Tối ưu hóa danh mục | `portfolio` | PortfolioOptimization | PFL/002-c (optimization) | López de Prado; UNVERIFIED |
| Quản lý công cụ tài chính | `instrument` | Security, Price | SEC/001 (danh sách), SEC/002 (chi tiết giá) | DOMAIN_GAP |
| Định giá doanh nghiệp (DCF/WACC) | `valuation` | ValuationModel, ValuationRun | CFN/001-004 | PARTIAL (0 ValuationModel class) |
| Định giá trái phiếu | `valuation` | DCFModel, WACCModel | CFN/003 (bond) | Elton Ch 21-22; UNVERIFIED |
| Đào tạo rủi ro / VaR | `risk` | RiskMeasure, VaR | FRM/001-002 | FRM calc SoT; entity UNVERIFIED |
| Phân tích rủi ro danh mục | `risk` | RiskDecomposition | FRM/001 | Theory&Practice p.15; UNVERIFIED entity |
| Dự báo tiền tệ / lưu ket | `cashflow` | CashFlowForecast | CAS/001-004 | VERIFIED runtime |
| Báo cáo tài chính | `accounting` | FinancialStatement | ACC/001-005 | PARTIAL (Invoice/Customer runtime) |
| Lệnh giao dịch | `trading` | TradeOrder, Fill | ORD/001-002 | REWORK-DOMAIN (trade-order intent) |
| Quản lý kỳ / chứng thực | `governance` | Period, PeriodFact | GOV/001 | VERIFIED runtime |
| Thuế | `tax` | TaxLot, TaxRule | TAX/001-002 | PARTIAL (0 TaxLot class) |
| Nguồn dữ liệu / chất lượng | `datahub` | DataImport, DataProvenance | DAT/001-006 | VERIFIED runtime |
| Cài đặt người dùng | `settings` | UserSetting | SET/001-004 | DESIGN-INTENT |
| Chỉ số & giải thích KPI | `insight` | Metric, Insight, Explanation | TSX/001-003, UID/001-002 | VERIFIED runtime |

---

## 5. INVARIANT & TÍNH NHẤT QUÁNG (TOÀN CỤC)

| Mã | Invariant | Áp dụng cho | Bằng chứng |
|---|---|---|---|
| INV-01 | Mọi con số hiển thị phải có: period, unit, currency, method, status (verified/partial/none/MOCK) | Tất cả context | Yêu cầu người dùng (V.5) |
| INV-02 | Dữ liệu MOCK/Không xác minh phải được đánh dấu MOCK/UNVERIFIED, không được trình bày như thực | Tất cả context | Yêu cầu người dùng (V.5) |
| INV-03 | Provenance ∈ {real, fixture, partial, empty} | marketdata, cashflow, governance, datahub | VERIFIED (PeriodFact) |
| INV-04 | Tổng weight Position trong Portfolio = 1.0 | portfolio | DERIVED (Elton) |
| INV-05 | Journal entry cân bằng (debit = credit) | accounting | DERIVED (kế toán fielen) |
| INV-06 | TradeOrder lifecycle chỉ đi theo DRAFT→SUBMITTED→ACCEPTED→EXECUTED/CANCELLED | trading | VERIFIED (M-01 Option A) |
| INV-07 | `ffr.dom.order.FinancialOrder` KHÔNG là TradeOrder | trading | VERIFIED (P2 M-01) |
| INV-08 | VaR confidenceLevel ∈ {0.90, 0.95, 0.99} | risk | DERIVED (Tsay Ch 7) |
| INV-09 | RiskDecomposition.totalRisk = systematic + unsystematic | risk | VERIFIED (Theory&Practice p.15) |

---

## 6. CÔNG THỤC & BIẾN SỐ CÔNG CHUNG (THEO SÁCH)

| Mã | Công thức | Biến số | Đơn vị | Giả định | Nguồn | Trạng thái |
|---|---|---|---|---|---|---|
| F-01 | E(Ri) = Σ p_j × R_ij | p_j (xác suất), R_ij (lợi nhuận kết quả j) | % | Các kết quả có xác suất known | Elton Ch 4 (trang 42-43) | VERIFIED |
| F-02 | σ²_i = Σ p_j × (R_ij − E(Ri))² | E(Ri), R_ij, p_j | %² | Phân phối known | Elton Ch 4 (trang 44-45) | VERIFIED |
| F-03 | E(R_P) = X_A·E(R_A) + X_B·E(R_B) | X (trọng số), E(R) | % | Tổng trọng số = 1 | Elton Ch 5 (trang 66-67) | VERIFIED |
| F-04 | σ²_P = X_A²σ²_A + X_B²σ²_B + 2X_AX_Bσ_AB | σ², σ_AB (covariance) | %² | Covariance known | Elton Ch 5 (trang 66-67) | VERIFIED |
| F-05 | σ_AB = ρ_AB·σ_A·σ_B | ρ (tương quan) | - | ρ ∈ [−1,+1] | Elton Ch 5 (trang 66-67) | VERIFIED |
| F-06 | WACC = (E/V)·r_E + (D/V)·r_D·(1−T_C) | E, D, V, r_E, r_D, T_C | % | Target capital structure, T_C known | Benninga Ch 3; Mayes Ch 10 | UNVERIFIED (TOC) |
| F-07 | r_E = r_f + β·(E(r_M) − r_f) | r_f, β, E(r_M) | % | CAPM assumptions | Benninga Ch 3; Mayes Ch 10 | UNVERIFIED (TOC) |
| F-08 | NPV = Σ CF_t / (1+r)^t | CF_t, r, t | tiền tệ | r known, CF dated | Benninga Ch 1; Mayes Ch 7 | UNVERIFIED (TOC) |
| F-09 | IRR: NPV = 0 | r, CF_t | % | Có duy nhất một IRR (trừ unusual cash flow) | Benninga Ch 1 | UNVERIFIED (TOC) |
| F-10 | VaR_α = quantile_α(loss distribution) | α, losses | tiền tệ | Loss distribution known | Tsay Ch 7 | UNVERIFIED (TOC) |
| F-11 | IR = IC × BR | IC, BR | - | IC = forecast-return correlation | Grinold & Kahn Ch 5 | VERIFIED (Ch 1-3 đọc) |
| F-12 | spread = ask − bid | ask, bid | tiền tệ | ask ≥ bid | Harris Ch 14 | UNVERIFIED (TOC) |
| F-13 | ROE = Profit Margin × Asset Turnover × Equity Multiplier | NI/Sales, Sales/Assets, Assets/Equity | - | DuPont decomposition | Mayes Ch 4 | UNVERIFIED (TOC) |

---

## 7. KHỐI NĂNG LỰC CHƯA CÓ DOMAIN (DOMAIN_GAP — CẦN BỔ SUNG)

| Mã | Năng lực | Bounded Context | Aggregate thiếu | Bằng chứng | Độ ưu tiên |
|---|---|---|---|---|---|
| DG-01 | Quản lý danh mục (Portfolio/Position/Holding) | `portfolio` | ~~Portfolio, Position~~ | ✅ **IMPLEMENTED 2026-11-14**: `ffr/dom/portfolio/` (Portfolio/Position/Holding/Benchmark/PortfolioSnapshot/PortfolioOptimization + Weight/status VO/enum + repository); 9 unit tests | Cao |
| DG-02 | Security master / giá công cụ | `instrument` | ~~Security, SecurityPrice~~ | ✅ **IMPLEMENTED 2026-11-14**: `ffr/dom/instrument/` (Security/SecurityPrice/Quote + AssetClass/SecurityStatus + repository); 6 unit tests | Cao |
| DG-03 | Đồ án định giá (ValuationModel/Run) | `valuation` | ~~ValuationModel, ValuationRun~~ | ✅ **IMPLEMENTED 2026-11-14**: `ffr/dom/valuation/` (ValuationModel/ValuationRun/WACCModel/DCFModel + method/status enum + repository); 7 unit tests | Cao |
| DG-04 | Đối chứng rủi ro (RiskMeasure/VaR entity) | `risk` | ~~RiskMeasure, VaR~~ | ✅ **IMPLEMENTED 2026-11-14**: `ffr/dom/risk/` (RiskMeasure/VaR/RiskLimit/RiskDecomposition/RiskFactor + ConfidenceLevel VO + type/method enum + repository); 6 unit tests | Trung bình |
| DG-05 | Lệnh giao dịch (TradeOrder/Execution/Fill) | `trading` | TradeOrder | ORD: `FinancialOrder` là org-order | Trung bình (resolved Option A) |
| DG-06 | Lô thuế (TaxLot) | `tax` | TaxLot | TAX: 0 class | Trung bình |
| DG-07 | Cài đặt người dùng (UserSetting) | `settings` | UserSetting | SET: chỉ system settings | Thấp |

---

## 8. KẾT LUẬN VÀ HÀNH ĐỘNG TIẾP THEO

1. Domain hiện tại có 6 AggregateRoot (cashflow, periodFact, financialOrder) và 2 app entity (invoice, customer) — VERIFIED.
2. PFL/SEC/VALUATION/RISK/TAX/TRADING/SETTINGS là DOMAIN_GAP (chưa có aggregate/repository) — cần thiết kế lại (đã làm ở mục 2).
3. M-07 (cash metric dup ACC/CAS), M-10 (Holding/Position) cần xử lý khi triển khai.
4. Tất cả con số trên màn hình hiện có (~60 MOCK) phải đánh dấu MOCK/UNVERIFIED cho đến khi có runtime SoT.
5. Tiếp theo: ánh xạ Domain sang Business Capabilities & Screen Mapping (Part 4), rồi thiết kế lại màn hình (Part 5-7).

---
*File lưu tại: `.claude\knowledge\kb\KB_DOMAIN_REDESIGN.md`*
