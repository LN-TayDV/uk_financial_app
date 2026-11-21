# investment-architecture — Business & Analytics Architecture (deep reference)

> **Đây là tầng chi tiết.** Không đọc mặc định.
> Entry + routing: [`SKILL.md`](./SKILL.md) · Khi đó mới đọc file này theo đúng phần cần.
> Toàn bộ nội dung dưới đây là **canonical** cho Domain / Entity / Data / Calculation /
> Analytics / API / Screen Mapping.

---

# investment-architecture — Business & Analytics Architecture SoT

> Đây là nguồn kiến trúc nghiệp vụ. **Runtime intent đã chốt 2026-10-04 = Vietnamese SME
> Corporate Finance + ERP** (§53.4 Q1); Portfolio Management là **design intent** của hệ thống.
>
> `uk-design` chịu trách nhiệm **UI/UX và Screen Design**.
>
> Skill này chịu trách nhiệm **Domain → Entity → Data → Calculation → Analytics → API**.
>
> Không được dùng Screen làm nguồn gốc để suy ra Business Model.

> **⚠️ Ghi chú 2026-10-27 (naming superseded):** tài liệu này viết thời các skill còn đặt tên
> `uk-design` / `uk-business` / `uk-doc`. Trên checkout hiện hành:
> - `uk-design` (UI/Screen Design) → **`s7-screen-design`** (catalog 13–16 + `09-uk-fn-vue-design-constitution.md`)
> - `uk-business` (domain design artifact) → **`s5-domain-design`**
> - `uk-doc` (Damodaran catalog) → **`s3-financial-reference-damodaran`**
> Các dòng body mang tên cũ là **snapshot audit có ngày (2026-10-04)** — đọc như lịch sử,
> không phải trạng thái hiện tại. Chỉ §1–§9 + bảng routing trong `SKILL.md` là active SoT.

---

# 1. PRECEDENCE

Thứ tự ưu tiên:

```text
USER INSTRUCTION
      ↓
PROJECT LAW / ACTIVE RULES
      ↓
investment-architecture
      ↓
path-scoped backend/domain rules
      ↓
existing project documentation
      ↓
archive / historical documentation
```

Nếu phát hiện conflict:

```text
KHÔNG tự chọn âm thầm
        ↓
ghi nhận conflict
        ↓
xác định nguồn nào là SoT
        ↓
đề xuất resolution
```

Archive chỉ dùng để:

```text
reference
historical rationale
migration context
```

Không được dùng archive để override kiến trúc hiện tại.

---

# 2. SCOPE

## Thuộc skill này

```text
Business Architecture
Domain Architecture
Business Concept Research
Entity Research
Entity Modeling
Entity Relationships
Entity Lifecycle
Business Rules
Source of Truth
Data Model
Calculation Model
Financial Analytics
API Contract
Domain → Screen Mapping
Architecture Audit
Architecture Gap Analysis
```

## Không thuộc skill này

```text
UI layout
CSS
responsive
viewport
component design
visual hierarchy
spacing
color
screen styling
UI implementation
UI QA
```

Các việc trên thuộc:

```text
uk-design
```

---

# 3. CORE ARCHITECTURE

Kiến trúc chuẩn của project:

```text
DOMAIN
   ↓
BUSINESS CONCEPT
   ↓
ENTITY RESEARCH
   ↓
ENTITY MODEL
   ↓
BUSINESS RULES
   ↓
DATA
   ↓
CALCULATION
   ↓
ANALYTICS
   ↓
API
   ↓
SCREEN MAPPING
   ↓
DASHBOARD
```

Trong đó:

```text
Domain
= nghiệp vụ nào hệ thống quản lý?

Business Concept
= nghiệp vụ đó thực sự có những khái niệm gì?

Entity
= business object nào có identity / lifecycle / responsibility?

Data
= state của business object được lưu ở đâu?

Calculation
= giá trị được tính như thế nào?

Analytics
= các calculation được kết hợp để trả lời câu hỏi phân tích nào?

API
= hệ thống expose dữ liệu và capability như thế nào?

Screen
= UI trình bày và thao tác với kết quả đó ra sao?
```

---

# 4. DOMAIN MAP HIỆN TẠI

> **Clarified 2026-10-04.** Đây là **system domain map** (trục *business capability* của hệ
> thống) — **KHÔNG** phải bounded context map và **KHÔNG** phải methodology module map.
> Hai trục khác nhau từng bị trộn làm một, gây 10+ bản đồ cạnh tranh.

| Trục | Ai sở hữu | Ví dụ |
|---|---|---|
| **System domain** (trục này) | `ARCHITECTURE.md` §4 | `PORTFOLIO` · `SECURITY` · `ORDER` · `ACCOUNT` · `TAX` · `ANALYTICS` · `MARKET DATA` · `CASH FLOW` · `FINANCIAL MODEL` · `GOVERNANCE` · `SYSTEM` |
| **Bounded context** (R-102) | thiết kế, xem §53 | `ffr` ✅ code · `cval` ⬜ design-only |
| **Subdomain type** (R-101) | khám phá, xem §8A | `Cost of Capital` · `Firm Valuation` · `Risk & Beta` — **capability**, không phải BC |
| **Calculation module** | `FormulaModule` | 27 module của `func` — **không** phải domain |

**Damodaran BC-1…15 = subdomain của `cval` (FINANCIAL MODEL), KHÔNG phải 15 BC.**
Chi tiết bằng chứng: `uk-damodaran/SKILL.md` §5.1.

Trục **system domain** dưới đây giữ các mục `PORTFOLIO` … vì đây là trục **business capability**,
**không** phải runtime. **Runtime intent đã chốt = Vietnamese SME Corporate Finance + ERP**
(§53.4 Q1) — Portfolio Management là **design intent / future capability**, không phải
runtime domain model đã verify. Các mục không có code ở bảng dưới **giữ nguyên trong map** như
**design intent**, không được trích như business fact.

```text
PORTFOLIO
SECURITY
ORDER
ACCOUNT
TAX
ANALYTICS
MARKET DATA
CASH FLOW
FINANCIAL MODEL
GOVERNANCE
SYSTEM
```

**Trạng thái implement (verified 2026-10-04 từ `uk.fn/fn.ctx/`):**

| Domain | Code | Entity? |
|---|---|---|
| `CASH FLOW` | ✅ `ffr.dom.cashflow` | ✅ 6 AggregateRoot/Entity + 4 repository |
| `ORDER` | 🟡 `ffr.dom.order` — là **"đơn vị"**, không phải lệnh giao dịch | ✅ 1 AggregateRoot |
| `FINANCIAL MODEL` | 🟡 `func.dom.formula` | ❌ **0 entity** → là calculation kernel, không phải BC |
| `MARKET DATA` | ❌ `view/data` chỉ có UI | ❌ |
| `PORTFOLIO` · `SECURITY` · `ACCOUNT` · `TAX` · `ANALYTICS` · `GOVERNANCE` · `SYSTEM` | ❌ 0 `dom/` | ❌ |

⚠️ Domain **không có code + không có Excel + không có interview** = **design intent**.
Không được trích như business fact. Xem skills/uk-doc/SKILL.md §3/§6 (`EMPTY — GAP`).

Không bắt buộc mọi domain phải có cùng cấu trúc.

Một domain có thể chứa:

```text:
Entity
Value Object
Transaction
Event
Policy
Projection
Reference Data
Domain Service
Calculation
Analytical Model
```

Không biến tất cả thành Entity.

---

# 5. DOMAIN RESPONSIBILITY

Mỗi Domain phải trả lời:

```text
1. Domain này quản lý nghiệp vụ gì?

2. Boundary của Domain ở đâu?

3. Những Business Concept nào thuộc Domain?

4. Actor nào tương tác với Domain?

5. Những Business Process nào tồn tại?

6. Business Rules nào chi phối?

7. Entity nào thực sự thuộc Domain?

8. Entity nào chỉ được reference từ Domain khác?

9. Domain phụ thuộc Domain nào?

10. Domain cung cấp capability gì cho các Domain khác?
```

---

# 6. DOMAIN → BUSINESS CONCEPT

Không được đi thẳng:

```text
DOMAIN
   ↓
DATABASE TABLE
```

Phải đi qua:

```text
DOMAIN
   ↓
BUSINESS CONCEPTS
   ↓
BUSINESS OBJECTS
```

Ví dụ Portfolio:

```text
Portfolio
Position
Holding
Transaction
Cost Basis
Valuation
Allocation
Performance
```

Nhưng:

```text
Portfolio
Position
Transaction
```

có thể là Entity.

Trong khi:

```text
Cost Basis
Portfolio Return
Portfolio Performance
Allocation
```

có thể là:

```text
Value Object
Calculation Result
Projection
Analytics Result
```

Phải nghiên cứu trước khi quyết định.

---

# 7. ENTITY RESEARCH — BƯỚC BẮT BUỘC

Đây là nguyên tắc quan trọng nhất của architecture.

Không được:

```text
SCREEN
   ↓
ENTITY
```

Không được:

```text
DATABASE TABLE
   ↓
ENTITY
```

Phải:

```text
DOMAIN
   ↓
BUSINESS CONCEPT
   ↓
BUSINESS OBJECT
   ↓
ENTITY CANDIDATE
   ↓
ENTITY RESEARCH
   ↓
ENTITY MODEL
```

---

# 8. DOMAIN CONCEPT CLASSIFICATION (Layered Taxonomy)

> **Source of truth for DDD tactical decisions**: `.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md`
>
> Section này **áp** framework cho Investment domain. Do **không** phải 8 loại DDD tương đương —
> chúng thuộc **3 tầng khác nhau**. Bảng áp dụng thực tế: **§8A**.
> *(Consolidated 2026-10-04: ví dụ dài đã gom lại; thêm cột Node để không phải tự map tay.)*

## Layer 1 — TACTICAL MODEL (DDD Core)

| Khái niệm | Có gì | Node | Ví dụ trong project |
|---|---|---|---|
| **Entity** | identity · lifecycle · responsibility · rules · relationships | R-103 | `Portfolio` · `Security` · `Holding` · `TaxLot` · `CashFlowActual` ✅ code |
| **Value Object** | identified by values · immutable · no lifecycle | R-103 | `Money` · `Quantity` · `Price` · `CashFlowAmount` ✅ code · `CashFlowPeriod` ✅ code |
| **Aggregate** | consistency boundary · single root · protects invariants | R-104 | `Portfolio`(root, children `Holding[]`+`CashBalance`) · `CashFlowActual` ✅ code · `FinancialOrder` ✅ code |

## Layer 2 — DOMAIN FLOW

| Khái niệm | Có gì | Node | Ví dụ trong project |
|---|---|---|---|
| **Domain Event** | past tense · business significance · chọn Private/Public/Notification/ECST | R-106 | `PortfolioCreated` · `OrderExecuted` · `TaxLotAcquired` · `DividendReceived` · `ValuationCompleted` |
| **Transaction** | business action · state machine · compensation | R-107 | `BuyOrder: Draft→Submitted→Accepted→Executed\|Cancelled` · `Deposit: Initiated→Processing→Completed\|Failed\|Reversed` · `TaxLotDisposal` |
| **Policy** | event → command · stateless · "When X, do Y" | R-108 | `g<WACC` → block `TerminalValue` · `\|EVA_EV−FCFF_EV\|/FCFF_EV>1%` → `ReconciliationFailed` · `DividendReceived` → `TaxLotAdjustment` |

## Layer 3 — READ / ANALYTICS

| Khái niệm | Có gì | Node | Ví dụ trong project |
|---|---|---|---|
| **Projection** | read model · wipeable · regeneratable · event-driven | R-109 | `PortfolioSummary` · `PositionSummary` · `MarketDataSnapshot` |
| **Calculation Result** | formula-driven · **single** metric · stateless · deterministic | R-110 | `XIRR` `CAGR` `TWR` `MWR` `VaR` `Volatility` **`Beta`** **`Alpha`** `Sharpe` `Correlation` `Covariance` **`WACC`** **`Ke`** **`Kd`** |
| **Analytics Result** | multi-metric · comparison dimension · time-series · interpretation | R-111 | `PortfolioPerformanceAnalysis` · `RiskAnalysis` · `AllocationAnalysis` · `CAPMAnalysis` · `MPTAnalysis` |

## Reference Data

Shared across domains · infrequently changing · externally governed · no behavior.

| Node | Ví dụ | Nguồn |
|---|---|---|
| R-112 | `Currency` (ISO 4217) · `Country` (ISO 3166) · `Benchmark` (index provider) · `SecurityType` · `TaxCategory` | external standard / regulator |
| R-112 | `IndustryBeta` (97 industries) · `CountryERP` (228) · `DefaultSpread` (15 bands) · `DurationBySIC` (6) · `VolatilityReference` (97) | **Damodaran Excel — verified** |

> ⛔ **Rẫng dễ sai nhất:** đừng gọi `Beta` / `WACC` / `CostOfEquity` là **Value Object**.
> Chúng có **formula** → R-110 Calculation Result. VO là phần *input* của chúng:
> `BetaProfile` (β_U + β_L + industry) · `RiskFreeRate` · `EquityRiskPremium`.

---

> **Classification Rule**: Every Investment concept MUST be classified using the decision nodes in `DDD-DECISION-FRAMEWORK.md` (R-103 through R-112). Record: Concept | Decision Node | Rule Applied | Result | Rationale in `entity/design.md`.

---
# 8A. INVESTMENT DOMAIN CLASSIFICATION TABLE

Applied using `DDD-DECISION-FRAMEWORK.md` decision nodes.

> **Đọc bảng này (2026-10-04):** chỉ dòng có ✅ **CODE-VERIFIED** mới là runtime fact.
> Dòng **không** có ✅ = **design / research intent** — xem §53.4 Q1. Portfolio Management
> hiện là **design intent + formula capability**, **không phải** runtime domain model đã verify.

| Concept | Decision Node | Classification | Layer | Rationale Summary |
|---|---|---|---|---|
| **Portfolio** | R-103 | Entity | Tactical | Identity (portfolioId), lifecycle (open→rebalance→close), responsibility (allocation invariants), relationships (Holdings, Orders, Accounts) |
| **Portfolio** | R-104 | Aggregate Root | Tactical | Root of Portfolio Aggregate. Invariants: total value = Σholdings + cash, allocation limits, risk limits |
| **Holding** | R-103 | ⛔ **NOT VERIFIED Entity** | — | ⚠️ **EVIDENCE-BACKED UNRESOLVED** (2026-10-04). 0 runtime class · 0 Excel · 0 interview. Chỉ tồn tại như **UI/business vocabulary**, đang dùng **như synonym** của `Position`. Chưa có evidence chứng minh 2 concept khác nhau → **DO NOT PROMOTE**, không dùng làm aggregate root. Xem §53.4 Q2 |
| **Position** | R-103 | ⛔ **NOT VERIFIED Entity** | — | ⚠️ **EVIDENCE-BACKED UNRESOLVED** (2026-10-04). Cùng bằng chứng như `Holding`. `R-104` chỉ liệt kê `Holding[]` là child của Portfolio — **không có `Position`**. UI dùng hai từ trong **cùng một mặt phẳng**: `.claude/screens/uk-html/11-PORTFOLIO-DASHBOARD-UK.html:609` → *"All Holdings (45 positions)"*. **DO NOT INVENT DISTINCTION** — không có evidence ownership/rollup 2 tầng |
| **Security** | R-103 | Entity | Tactical | Identity (securityId), lifecycle (listed→delisted), master data, referenced by Holdings, Orders, Prices |
| **TradeOrder** | R-103 | Entity | Tactical | ⚠️ **Đổi tên từ `Order` (2026-10-04)** — tránh đụng `ffr.dom.order.FinancialOrder`. Identity (orderId), lifecycle (Draft→Submitted→Accepted→Executed/Cancelled), state machine. **Chưa có code** |
| **TradeOrder** | R-107 | Transaction | Domain Flow | Business action with lifecycle & compensation |
| **FinancialOrder** | R-103 | Entity + Aggregate Root | Tactical | ✅ **CODE-VERIFIED** `ffr/dom/order/financial_order.py`. `AggregateRoot`, id=`OrderId`, invariant *"only draft can submit"*. ⚠️ Nghĩa là **"đơn vị tổ chức"**, KHÔNG phải lệnh giao dịch |
| **FinancialOrder** | R-107 | Transaction | Domain Flow | ✅ CODE: `OrderStatus` DRAFT→SUBMITTED. Chưa implement Accepted/Executed |
| **Transaction** | R-103 | Entity | Tactical | Identity (txnId), lifecycle, references Security, Portfolio, Account |
| **Transaction** | R-107 | Transaction | Domain Flow | Executed business action (Buy, Sell, Deposit, Withdrawal) |
| **TaxLot** | R-103 | Entity | Tactical | Identity (lotId), FIFO/LIFO lifecycle, tax rules (holding period, cost basis), responsibility |
| **CostBasis** | R-103 | Value Object | Tactical | Tổng hợp bất biến từ `TaxLot[]`. No identity. ⚠️ **Tách khỏi `AverageCost` (2026-10-04)** — trước đây 1 concept bị xếp cả VO lẫn Calculation Result, gây conflict |
| **AverageCost** | R-110 | Calculation Result | Read/Analytics | ✅ Đã tách. Formula: Σ(lot.qty × lot.price) / Σlot.qty. Defined in `fn-formula.md`. `FormulaCatalog` #1–521 |
| **Money** | R-103 | Value Object | Tactical | Identified by amount+currency. No lifecycle. |
| **Quantity** | R-103 | Value Object | Tactical | Identified by amount+unit. No lifecycle. |
| **Price** | R-103 | Value Object | Tactical | Market price at point in time. Immutable. |
| **Benchmark** | R-112 | Reference Data | Reference | External governance (index provider). Shared across domains. |
| **XIRR** | R-110 | Calculation Result | Read/Analytics | Pure function: CashFlow[] → rate. Defined in fn-formula.md. |
| **CAGR** | R-110 | Calculation Result | Read/Analytics | Formula: (end/begin)^(1/years) - 1. Defined in fn-formula.md. |
| **TWR** | R-110 | Calculation Result | Read/Analytics | Time-weighted return. Geometric linking. Defined in fn-formula.md. |
| **MWR** | R-110 | Calculation Result | Read/Analytics | Money-weighted return (IRR). Defined in fn-formula.md. |
| **VaR** | R-110 | Calculation Result | Read/Analytics | Parametric/Historical/Monte Carlo. Defined in fn-formula.md. |
| **Volatility** | R-110 | Calculation Result | Read/Analytics | StdDev of returns × √periods. Defined in fn-formula.md. |
| **Beta** | R-110 | Calculation Result | Read/Analytics | Cov(asset, market) / Var(market). Defined in fn-formula.md. |
| **Alpha** | R-110 | Calculation Result | Read/Analytics | Excess return vs CAPM. Defined in fn-formula.md. |
| **Sharpe** | R-110 | Calculation Result | Read/Analytics | (Return - RiskFree) / Volatility. Defined in fn-formula.md. |
| **Correlation** | R-110 | Calculation Result | Read/Analytics | Pearson correlation. Defined in fn-formula.md. |
| **Covariance** | R-110 | Calculation Result | Read/Analytics | Covariance matrix element. Defined in fn-formula.md. |
| **Allocation** | R-109 | Projection | Read/Analytics | Read model: current weights vs target. Derived from Holdings + Prices. |
| **Allocation** | R-111 | Analytics Result | Read/Analytics | When: drift analysis, rebalance trades, benchmark comparison. |
| **Performance** | R-111 | Analytics Result | Read/Analytics | Multi-metric: returns, attribution, ranking vs benchmark/peers. Time-series. |
| **Risk** | R-111 | Analytics Result | Read/Analytics | Multi-metric: VaR, volatility, drawdown, beta, correlation. Limit utilization. |
| **Portfolio NAV** | R-110 | Calculation Result | Read/Analytics | ✅ **Đổi tên từ `Valuation` (2026-10-04)** — tránh đụng `EnterpriseValue`. = Σ(holding.quantity × price) + cash. Single metric |
| **PortfolioCreated** | R-106 | Domain Event (Private) | Domain Flow | Internal: triggers projections, snapshots |
| **OrderExecuted** | R-106 | Domain Event (Public) | Domain Flow | Integration: Risk, Performance, Tax, Accounting consume |
| **TaxLotAcquired** | R-106 | Domain Event (Private) | Domain Flow | Internal Tax BC |
| **DividendReceived** | R-106 | Domain Event (Public) | Domain Flow | Integration: Tax, Cash Flow, Performance |
| **ValuationCompleted** | R-106 | Domain Event (Public) | Domain Flow | ✅ Damodaran BC-3/4. Business significance: có EV/Equity/V-share để consume |
| **CapitalStructureRecalculated** | R-106 | Domain Event (Public) | Domain Flow | ✅ Damodaran BC-2. Optimal D/E hoặc WACC schedule thay đổi |
| **CostOfCapitalRefreshed** | R-106 | Domain Event (Public) | Domain Flow | ✅ Damodaran BC-1. Ke/Kd/WACC thay đổi theo market data |
| **ReconciliationFailed** | R-106 | Domain Event (Public) | Domain Flow | ✅ `\|EVA_EV − FCFF_EV\| / FCFF_EV > 1%` — vi phạm invariant, chặn publish |
| **CashFlowActualRecorded** | R-106 | Domain Event (Public) | Domain Flow | ✅ `ffr`. Kỳ đã đóng sổ → forecast + variance + cfo/cfi/cff consumers |
| ⛔ **ĐÃ LOẠI** | R-106 | ~~CRUD-style event~~ | — | `CompanyUpdated` · `IndustryChanged` · `PriceUpdated` · `StatementUploaded` · `StatementPeriodChanged` — vi phạm R-106 *"Not every CRUD update"* |
| **RebalancingService** | R-105 | Domain Service | Tactical | Multi-aggregate: reads Holdings, Prices, TargetAllocation → computes trades |
| **TaxOptimizationService** | R-105 | Domain Service | Tactical | Multi-aggregate: reads TaxLots, Transactions, TaxRules → optimal disposal lots |
| **PortfolioSummary** | R-109 | Projection | Read/Analytics | ⚠️ **Fixed 2026-10-04** — nguồn cũ `HoldingChanged`/`CashChanged` là CRUD-style, vi phạm R-106. Nguồn đúng: `PortfolioCreated` · `TradeOrderExecuted` · `CashFlowActualRecorded` · `ValuationCompleted` |
| **PositionSummary** | R-109 | Projection | Read/Analytics | ⚠️ **Fixed 2026-10-04** — nguồn cũ `PriceUpdated` vi phạm R-106. Nguồn đúng: `TradeOrderExecuted` · `DividendReceived` · `ValuationCompleted` |
| **CashFlowForecastSeries** | R-109 | **Projection** *(đã chốt 2026-10-04)* | Read/Analytics | ✅ **RESOLVED — code evidence**. `findSeries(granularity, reference_end, bucket_count)` là **query**, **không** có `save`/`update`. Không có production adapter — chỉ `FakeCashFlowForecastSeriesRepository` sinh entry bằng `JavaRandom`. Service dùng `_FAKE_OPENING_BALANCE` hardcode. Object **immutable** (`tuple`, không setter), `rollUp` trả instance mới, **0 domain event**. Dùng `AggregateRoot[str]` là **porting artifact** (`"""Java path parity"""`), **không** phải tín hiệu DDD ⇒ xem §8A.1 |

### 8A.1 — CODE-VERIFIED (`ffr/dom/` — verified 2026-10-04)

> Đây là **duy nhất** bounded context có domain model thật trong repo.
> Nguồn: `uk.fn/fn.ctx/ffr/dom/**` — đọc file, không suy diễn.
> ⚠️ **Cảnh báo đọc bảng:** `AggregateRoot[str]` **không** tự động = Entity.
> `ffr` còn class `"""Java path parity"""` — kế thừa có thể là **porting artifact**.
> Phải kiểm tra `id` + `update()` + **production persistence adapter** + **domain event** trước khi xếp R-103.

| Concept | Node | Classification | Bằng chứng trong code |
|---|---|---|---|
| **CashFlowActual** | R-103 + R-104 | Entity + **Aggregate Root** | `cash_flow_actual.py` · `AggregateRoot[str]` · `self.id = period.value()` · fields `cfo/cfi/cff/capex/changeNwc` · method `update()` |
| **FinancialOrder** | R-103 + R-104 | Entity + **Aggregate Root** | `financial_order.py` · `AggregateRoot` · id=`OrderId` · invariant `only draft can submit` |
| **CashFlowForecast** | R-103 | Entity | `cash_flow_forecast.py` + `cash_flow_forecast_repository.py` · id=`{period}|{mode}` · có `update()` |
| **CashFlowSetting** | R-103 | Entity | `cash_flow_setting.py` + `cash_flow_setting_repository.py` · `SINGLETON_ID="default"` · có `update()` · invariant `isConfigured()` |
| **CashFlowForecastSeries** | R-109 | **Projection** *(đã chốt 2026-10-04)* | `series/cash_flow_forecast_series.py` · `AggregateRoot[str]` **nhưng**: immutable (`tuple`, không setter) · repo **chỉ có** `findSeries(...)` = query, **không** `save`/`update` · **không có production adapter** (chỉ `FakeCashFlowForecastSeriesRepository` sinh entry bằng `JavaRandom`) · service dùng `_FAKE_OPENING_BALANCE` hardcode · `rollUp()` trả instance mới · **0 domain event**. ⇒ **derived, reconstructable, query-oriented** ⇒ Projection. `AggregateRoot` ở đây = **porting artifact**, không phải tín hiệu DDD |
| **CashFlowSeriesEntry** | R-103 | **Value Object** *(sửa 2026-10-04)* | `series/cash_flow_series_entry.py` · `@dataclass(frozen=True, slots=True)` · **không có** identity field · invariant `__post_init__` chặn null · thành viên của `CashFlowForecastSeries` ⇒ **VO**, **không** phải Entity |
| **CashFlowAmount** | R-103 | Value Object | `cash_flow_amount.py` — value semantics, không id, `__eq__`/`__hash__`, invariant range |
| **CashFlowPeriod** | R-103 | Value Object | `cash_flow_period.py` — invariant regex `^\d{4}/(0[1-9]|1[0-2])$` |
| **CashFlowPeriodKey** | R-103 | Value Object | `series/cash_flow_period_key.py` — `__eq__`/`__hash__` theo `(granularity, range)` |
| **OpportunityCostRate** | R-103 | Value Object | `opportunity_cost_rate.py` — invariant `0 ≤ v ≤ 1` |
| **CashFlowCategory** | — | Enum | `series/cash_flow_category.py` |
| **CashFlowDirection** | — | Enum | `series/cash_flow_direction.py` |
| **CashFlowSeriesGranularity** | — | Enum | `series/cash_flow_series_granularity.py` — DAY/MONTH/QUARTER/YEAR |
| **Quarter** | R-103 | Value Object *(bổ sung 2026-10-04)* | `series/quarter.py` — class thường (**không phải** `Enum`) · `of()` giới hạn 1-4 · `next/previousQuarter` · `__eq__`/`__hash__` theo int · không identity, không lifecycle ⇒ VO |
| **ForecastMode** | — | Enum | `forecast_mode.py` |
| **OrderStatus** | — | Enum | `order_status.py` — DRAFT → SUBMITTED |
| **CashFlowVarianceValue** | R-110 | Calculation Result | `cash_flow_variance_value.py` — actual vs forecast |

### 8A.2 — DAMODARAN BC-1…15 (verified Excel ↔ code)

> BC-1…15 là **capability / subdomain của một** bounded context `cval`, không phải 15 BC.
> Bằng chứng R-102: cùng language · cùng team · **1 deployment unit** (`fn.ctx/func`) ·
> FCFF/FCFE/EVA dùng chung `CapitalInvested`. Chi tiết: `uk-damodaran/SKILL.md` §5.1.
>
> **Cập nhật 2026-10-05:** §8A.2 được bổ sung evidence từ `.claude/step1/06_DAMODARAN_REGISTRY.md`
> (3 workbook × 2,500 formulas đã extract bằng openpyxl). Trạng thái:
> - ✅ = verified (cell reference từ openpyxl extraction)
> - ⚠️ = partial (logic verified, formula missing)
> - ❌ = blocked (xlrd cannot read formula on Windows)

| Concept | Node | Classification | Bằng chứng |
|---|---|---|---|
| **WACC** | R-110 | Calculation Result | ✅ `capstru.xlsx` Optimal CS Worksheet row 76: `=B74*(1-B71)+B75*B71` = Ke×We + Kd×Wd×(1−t). `FormulaCatalog` #89 `native/capital.py`. Pure function `Σ(W×K×(1−t))` |
| **CostOfEquity (Ke)** | R-110 | Calculation Result | ✅ `capstru.xlsx` Optimal CS row 51: `=$F$7+B50*$C$8` = Rf + β_L×ERP. `FormulaCatalog` #85-88 `native/leverage.py` |
| **CostOfDebt (Kd)** | R-110 | Calculation Result | ✅ `capstru.xlsx` row 75: `=B66*(1-B69)` = Pre-tax Kd × (1−t). Row 66: `=VLOOKUP(C63,D83:G97,4)` = rating spread lookup |
| **BetaProfile** | R-103 | Value Object | ✅ `capstru.xlsx` Optimal CS row 50: `=$B$42/(1+(1-$B$44)*B43/F42)*(1+(1-$B$44)*B48)` = β_U×(1+D/E×(1−t)) — **Hamada equation verified at cell level** |
| **HamadaEquation** | R-105.2 | Calculation Component | ✅ Verified: β_L = β_U×(1+D/E×(1−t)). Cell evidence: `capstru.xlsx Optimal CS!B50`. Input: β_U (unlevered), D/E, t (tax). Output: β_L at target D/C |
| **SyntheticRating** | R-112 | Reference Data | ✅ **3 distinct lookup tables verified** (capstru.xlsx Default Spreads sheet + fcffginzu.xlsx Ratings estimator): (1) Large/Non-Financial A15:D29 (15 bands), (2) Small-Risky A34:D48 (15 bands), (3) Infrastructure A52:D66 (15 bands). Firm type selector: `inputs!B42 = 1/2/3`. Formula: `ICR = EBIT/Interest` → `Rating = VLOOKUP(ICR, table, 3)` → `Spread = VLOOKUP(ICR, table, 4)` |
| **ICR (Interest Coverage Ratio)** | R-110 | Calculation Result | ✅ `capstru.xlsx` Default Spreads D7: `=IF(F4>0,F3/F4,10000000)` |
| **DefaultSpread** | R-112 | Reference Data | ✅ **45 lookup entries** across 3 firm-type tables. VLOOKUP match type: approximate (sorted ICR). `capstru.xlsx` row 8: `=IF(C2=1,VLOOKUP(D7,A15:D29,4),...)` |
| **CountryERP** | R-112 | Reference Data | ✅ **192 countries verified.** Formula: `=$B$1+E{row}` (Mature ERP + CRP). `country_erp!B1 = 0.0423` (Jan 2026). `country_erp!D5 = $B$1+E5`. `fcffginzu.xlsx` Cost of capital: `VLOOKUP(country, A5:F196, 4)` |
| **MatureMarketERP** | R-112 | Reference Data | ✅ `country_erp!B1 = 0.0423` (4.23%). Updated 2026-01-01. Source: Damodaran website |
| **WeightedERP (multinational)** | R-110 | Calculation Result | ✅ `fcffginzu.xlsx` Cost of capital K5: `=IF(J5=0,0,I5*J5)` where I5=VLOOKUP(country, ERP table, 4), J5=revenue weight. Revenue-weighted average for multinationals |
| **OperatingLeaseConversion** | R-112 | Reference Data | ✅ `capstru.xlsx` Operating leases C33: `=SUM(C27:C32)`. PV conversion: `=B_n/(1+r)^n` for years 1-5, annuity for residual. EBIT adjustment: `=D20+E7-C33/(5+D23)`. `fcffginzu.xlsx` Operating lease converter C30: `=SUM(C24:C29)` |
| **InterestDeductionConstraint** | R-103 | Value Object | ✅ `capstru.xlsx` Inputs B30-B32 + Optimal CS rows 67-68: 163j US Tax Reform constraint (30% of EBITDA). `inputs!B30 = "No"` bypasses constraint |
| **BlackScholesOption (Merton Model)** | R-110 | Calculation Result | ✅ `fcffginzu.xlsx` Option Value sheet (24 formulas verified). d1=`=(LN(C15/C16)+(F18+(F16/2))*C17)/(((F16)^(0.5))*(C17^0.5))`. N(d1)=`NORMSDIST(B20)`. d2=`B20-((F16^0.5)*(C17^0.5))`. N(d2)=`NORMSDIST(B23)`. Call=`C26=((EXP((-r)*T)*S*N(d1) - K*EXP((-q)*T)*N(d2))`. Equity option value: `D27=C26*D8` |
| **BinomialDefaultLattice** | R-110 | Calculation Result | ✅ `fcffsimpleginzu.xlsx` Failure Rate worksheet (110 formulas verified). 10-year × 10-step cascade. `C19=1-O28` (survival = 1 − terminal default). `C20=O19-O$28`. Row 28 terminal node. Models firm survival/default probability over time |
| **EPV (Earnings Power Value)** | R-110 | Calculation Result | ⚠️ `fcffsimpleginzu.xlsx` Valuation output — EPV combines normalized earnings with DCF terminal value. Hybrid approach: EPV (earnings-based) + DCF (FCF-based). Partial extraction |
| **FCFFProjection** | R-103 | Value Object | ✅ `fcffginzu.xlsx` Valuation Model (275 formulas). `D2=IF(normalizer="Yes", EarningsNormalizer!D14, inputs!B12)`. Multi-stage (up to 15 years high growth). Cross-sheet references to R&D converter, Operating lease converter |
| **FCFEProjection** | R-103 | Value Object | `fcfe*.xls`. ⚠️ **Đổi tên** — "Projection" ở đây = **forecast**, KHÔNG phải R-109 read model |
| **TerminalValue** | R-103 | Value Object | ✅ Gordon Growth. **Invariant: g < WACC**. `capstru.xlsx` Optimal CS row 78: `=IF(Inputs!$B$34="No",...,...)` — conditional terminal value formula |
| **CapitalInvested** | R-103 | Value Object | Dùng chung FCFF ↔ FCFE ↔ EVA → **consistency boundary duy nhất** |
| **EnterpriseValue** | R-110 | Calculation Result | ✅ `capstru.xlsx` Optimal CS row 78: `=I4*(1+(I19-B76)/(B76-E20))`. `fcffginzu.xlsx`: `EV = ΣPV(FCFF) + PV(TV)`. ⚠️ **KHÁC `Portfolio NAV`** |
| **EquityValue** | R-110 | Calculation Result | ✅ `Equity = EV − MV_D + Cash`. `capstru.xlsx` references MV_D from Optimal CS |
| **MarketValueOfDebt** | R-110 | Calculation Result | ⚠️ **PARTIAL** — formula logic verified but PV formula not in FormulaCatalog. `capstru.xlsx` Optimal CS C5: `=IF(market_val="Yes", MV_input, IF(cannot_estimate="No", PV(interest, maturity, Kd), BV))`. Circular: MV_D = f(Kd) mà Kd = f(Rating) = f(ICR) = f(EBIT/Interest) — circular via WACC→EV→MV_D. Excel Iteration enabled. **CM-02 in DAMODARAN_REGISTRY** |
| **DataTableOptimalCS** | R-105.2 | Calculation Component | ✅ `capstru.xlsx` Optimal CS Worksheet: **2 parallel Data Tables** across 10 D/C scenarios (0%–90%). Rating table (rows 46-80, cols B-K) + WACC table (rows 62-78, cols B-K). Maximizes Enterprise Value. **CM-01 in DAMODARAN_REGISTRY** |
| **IterationMechanism** | R-105.2 | Calculation Component | ✅ `capstru.xlsx` Inputs B5 note: *"This spreadsheet includes circular references, by design. Please go into calculation options and check the iteration box."* `fcffginzu.xlsx` same note. Excel iteration (100 iterations, 0.001 tolerance). **CM-02 in DAMODARAN_REGISTRY** |
| **IndustryBeta** | R-112 | Reference Data | ✅ **97 industries** — Damodaran Excel. `fcffsimpleginzu.xlsx` Industry Averages(US) sheet (2,619 cells) + Industry Averages (Global) sheet |
| **CountryDefaultSpread** | R-112 | Reference Data | ✅ `country_erp!E5` (CRP). `capstru.xlsx` inputs B39: 1.81%. `inputs!B39` used in Kd: `=Rf+Spread+Country` |
| **RDConverter** | R-103 | Value Object | ✅ `fcffginzu.xlsx` R&D converter sheet. Capitalizes R&D as intangible asset. Cross-referenced in Valuation Model D3. Partial extraction |
| **ValuationRun** | R-107 | Transaction | ⬜ design. `Draft → Running → Reconciled → Approved → Published` |
| **ValuationModel** | R-103 | Entity | ⬜ design-only. **Chưa có code** |
| **g < WACC** | R-108 | **Policy** | ✅ verified. `fcffeva.xls` cell R22 + Gordon formula. Blocks `TerminalValue` |
| **EVA vs FCFF ≤ 1%** | R-108 | **Policy** | ✅ verified. Raises `ReconciliationFailed` |

#### 8A.2.1 — Missing Formulas (BA Decision Required)

> `fn-formula.md` §WACC CHAIN + DAMODARAN_REGISTRY §11

| Gap ID | Formula | Blocking | Status | Source |
|---|---|---|---|---|
| G-01 | MV_Debt = PV(Interest, Maturity, Kd) | CFN-001, CAS-001 | ⚠️ PARTIAL | capstru.xlsx Optimal CS C5 (logic verified, PV formula not in catalog) |
| G-02 | SyntheticRating(ICR) → Rating → Spread | CFN-001, CAS-001 | ✅ VERIFIED | capstru.xlsx Default Spreads D7-D9 |
| G-03 | Kd = Rf + Spread + Country | CFN-001, CAS-001 | ✅ VERIFIED | capstru.xlsx Default Spreads D10 |
| G-04 | PV(OperatingLease) | CFN-001 | ⚠️ PARTIAL | capstru.xlsx Operating leases C33 + fcffginzu.xlsx C30 |
| G-05 | Multi-business β_U | CFN-004 | ❌ BLOCKED | xlrd limitation on Windows |
| G-06 | Levered Beta (Hamada) | CFN-004 | ✅ VERIFIED | capstru.xlsx Optimal CS B50 |
| G-07 | WACC = f(D/E) | CFN-001, CAS-001 | ⚠️ PARTIAL | Data Table mechanism identified (CM-01) |
| G-08 | Data Table (10 D/C scenarios) | CAS-104 | ✅ VERIFIED | capstru.xlsx Optimal CS (2 data tables) |
| G-09..G-10 | DDB + Depreciation Tax Shield | CFN-003 | ❌ BLOCKED | xlrd limitation |
| G-12 | NetInvestment | CFN-003 | ❌ BLOCKED | xlrd limitation |
| G-13..G-17 | EVA chain (PV(EVA), CumulativeWACC, SpreadCharge, EVA_TV, CI_evolution) | CFN-001, CFN-101 | ⚠️ PARTIAL | evavaln.xls blocked (xlrd) |
| G-25 | LBO IRR | CFN-004, CFN-102 | ❌ BLOCKED | xlrd limitation |
| G-26 | Merton σ_V | ANL-001 | ⚠️ PARTIAL | Black-Scholes verified, σ_V iterative solve blocked |

#### 8A.2.2 — Reference Data Inventory (Damodaran Excel)

| RD-ID | Name | Source | Cells | Updated |
|---|---|---|---|---|
| RD-01 | Mature Market ERP | `country_erp!B1` | 1 cell | Jan 2026 |
| RD-02 | Country ERP Table (192 countries) | `country_erp!A5:F196` | ~1,150 cells | Jan 2026 |
| RD-03 | Rating Lookup Tables (3 firm types) | `default_spreads!A15:D29`, `A34:D48`, `A52:D66` | 45 entries | Static |
| RD-04 | Marginal Tax Rate by Country | `country_erp!F5:F196` | ~192 cells | Static |
| RD-05 | Operating Lease Commitments | `Operating leases!B10:B15` | 6 cells/year | Per firm |
| RD-06 | Risk-Free Rate (Rf) | `inputs!B37` | 1 cell | Per firm |
| RD-07 | Equity Risk Premium (ERP) | `inputs!B38` | 1 cell | Per firm |
| RD-08 | Country Default Spread | `inputs!B39` | 1 cell | Per firm |
| RD-09 | Industry Beta Table (97 industries) | `Industry Averages(US)!A2:G95` | ~650 cells | Static |
| RD-10 | Unlevered Beta | `inputs!B21` (β_L) → Hamada unlevering | 1 cell | Per firm |

### 8A.3 — `fn.ctx/func` KHÔNG phải bounded context

> **Verified 2026-10-04:** `func/dom/` có **0 entity · 0 repository · 0 invariant · 0 state**.

| Concept | Node | Classification | Bằng chứng |
|---|---|---|---|
| **FormulaCatalog #1–521** | R-105.2 | **Calculation Component** (stateless) | `formula_catalog.py` — SoT của toàn bộ số học |
| **FormulaModule** (27 enum) | R-105.2 | Calculation Module | `formula_module.py` — khớp 27 sub-package `formula/*` |
| **native/** (47 kernel) | R-105.2 | Calculation Component | `native/*.py` — toán thuần, không state |
| **eval/** Phase 1–7 | R-105.2 | Calculation Dispatcher | `formula/eval/*` — map `#ID` → hàm. Không nhân bản toán |
| **econometrics/** | R-105.2 | Calculation Component | `ols_engine` · `nls_engine` · `adf_engine` + `model_run_store` |
| **`fn.ctx/func` (container)** | R-101 | **Generic — Shared Calculation Kernel** | ⛔ Không phải BC. Không được dùng làm nguồn nghiệp vụ |

> **`func` = runtime/container naming convention, KHÔNG phải domain concept — và được giữ nguyên có chủ ý.**
> Verified 2026-10-04: `uk.core/pathsetup.py` Wave 3 đặt **một** sys.path root `uk.fn/fn.ctx`
> → `import ffr.*` + `import func.*` (symmetry cố ý). `uk.fn/shr` là convention khác
> (`nts/` package root — integration/bridge, repo artifacts), **không phải** nơi để dump kernel.
> Cost đổi: **152 file · 640 import statement · 25 test file** (151 module) — **zero architectural benefit**.
> → **KEEP `func`.** Không rename · không migrate · không alias · không compat layer. Xem §53.4 Q3.

---

# 9. ENTITY RESEARCH QUESTIONS

Mỗi Entity Candidate phải trả lời:

```text
What is it?

Why does it exist?

What business responsibility does it own?

Does it have identity?

Does it have lifecycle?

What state does it own?

What rules govern it?

What other objects does it reference?

What objects reference it?

What is its source of truth?

What is persisted?

What is derived?

What is calculated?

What is cached?

What is projected?

Which domain owns it?

Which domains consume it?
```

Nếu chưa trả lời được các câu hỏi trên:

```text
ENTITY = NOT READY
```

---

# 10. ENTITY RELATIONSHIPS

Relationship phải được nghiên cứu trước implementation.

Ví dụ:

```text
Portfolio
   │
   ├── contains → Position
   │
   ├── has → Transaction
   │
   └── references → Account
```

```text
Position
   │
   └── references → Security
```

```text
Transaction
   │
   ├── belongs to → Portfolio
   ├── references → Security
   └── affects → Account
```

Không chỉ ghi:

```text
portfolio_id
security_id
account_id
```

mà phải hiểu:

```text
WHY does this relationship exist?
WHO owns the relationship?
WHAT happens when either object changes?
```

---

# 11. ENTITY LIFECYCLE

Entity có lifecycle phải được mô hình hóa.

Ví dụ Order:

```text
Draft
   ↓
Submitted
   ↓
Accepted
   ↓
Executed
```

Alternative:

```text
Draft
   ↓
Cancelled
```

Không được chỉ tạo:

```text
status VARCHAR
```

mà không xác định:

```text
valid states
valid transitions
transition rules
terminal states
side effects
```

---

# 12. STATE VS CALCULATION

Phải phân biệt rõ:

```text
STATE
```

và:

```text
CALCULATED VALUE
```

Ví dụ:

```text
Position.quantity
```

có thể là persisted state.

Trong khi:

```text
Position.market_value
```

có thể là:

```text
calculated
cached
projected
```

tùy architecture.

Tương tự:

```text
Portfolio.total_return
Portfolio.volatility
Portfolio.sharpe_ratio
Portfolio.beta
```

không được mặc định trở thành database columns.

Mỗi metric phải xác định:

```text
Stored
Derived
Calculated
Cached
Projected
```

---

# 13. SOURCE OF TRUTH

Mỗi business concept chỉ được có một Source of Truth.

Ví dụ:

```text
Transaction
→ Transaction Store

Security
→ Security Master

Price
→ Market Data

Portfolio Position
→ Holdings / Transaction Model

Portfolio Return
→ Calculation Engine

Sharpe Ratio
→ Analytics Engine
```

Không được có:

```text
Screen A tính một kiểu
Screen B tính một kiểu
Database lưu thêm một kiểu
```

cho cùng một metric.

---

# 14. SINGLE DEFINITION OF METRIC

Một metric phải có một định nghĩa canonical.

Ví dụ:

```text
XIRR
```

phải xác định:

```text
Input
Formula
Cash Flow Convention
Date Convention
Compounding
Precision
Missing Data Rule
```

Sau đó mọi nơi sử dụng:

```text
XIRR
```

phải dùng cùng definition.

Không cho:

```text
PFL-002 XIRR
ANL-001 XIRR
Dashboard XIRR
```

tự triển khai ba logic khác nhau.

---

# 15. DATA ARCHITECTURE

Chỉ thiết kế database sau Entity Research.

```text
DOMAIN
   ↓
ENTITY
   ↓
DATA MODEL
   ↓
DATABASE
```

Data model phải phản ánh:

```text
identity
relationships
state
ownership
constraints
history
audit requirements
```

Không được thiết kế:

```text
SCREEN
   ↓
TABLE
   ↓
DATABASE
```

---

# 16. DATA CATEGORIES

Phân biệt:

```text
MASTER DATA
TRANSACTION DATA
MARKET DATA
REFERENCE DATA
DERIVED DATA
CALCULATION CACHE
ANALYTICAL RESULT
PROJECTION
```

Ví dụ:

```text
Security
→ Master Data

Transaction
→ Transaction Data

Price
→ Market Data

Benchmark
→ Reference Data

Position
→ Derived / State depending on model

Volatility
→ Calculation Result

Portfolio Summary
→ Projection
```

---

# 17. CALCULATION ARCHITECTURE

Calculation nằm sau Data.

```text
ENTITY
   ↓
DATA
   ↓
CALCULATION
```

Calculation phải xác định:

```text
INPUTS
TRANSFORMATION
FORMULA
OUTPUT
PRECISION
TIME WINDOW
DATA FREQUENCY
EDGE CASES
MISSING DATA
VALIDATION
```

Không để formula nằm rải rác trong:

```text
Vue component
API serializer
SQL
template
dashboard
```

---

# 18. FINANCIAL CALCULATION LAYERS

## Returns

```text
Absolute Return
Daily Return
Monthly Return
TWR
MWR
CAGR
XIRR
```

## Risk

```text
Variance
Volatility
Downside Deviation
Drawdown
VaR
```

## Statistics

```text
Correlation
Covariance
Regression
Beta
```

## CAPM

```text
Beta
Alpha
Risk Premium
Expected Return
```

## MPT

```text
Expected Return
Covariance Matrix
Minimum Variance
Target Return
Maximum Sharpe
Tangency Portfolio
Efficient Frontier
```

## Optimization

```text
Objective
Constraints
Bounds
Weights
Optimal Portfolio
```

---

# 19. ANALYTICS ARCHITECTURE

Analytics không phải database.

Analytics là lớp trả lời câu hỏi phân tích.

```text
DATA
   ↓
CALCULATION
   ↓
ANALYTICS
```

Ví dụ:

```text
Portfolio
Positions
Transactions
Prices
       ↓
Return Calculation
       ↓
Performance Analytics
```

```text
Security Returns
Market Returns
Risk-free Rate
       ↓
Beta Calculation
       ↓
CAPM Analytics
```

```text
Expected Returns
Covariance Matrix
Portfolio Constraints
       ↓
Optimization
       ↓
MPT Analytics
```

---

# 20. ANALYTICS MODULE MAP

Hệ thống hiện tại cần giữ các analytical capabilities sau:

```text
PERFORMANCE
├── Absolute Return
├── TWR
├── MWR
├── CAGR
└── XIRR

RISK
├── Volatility
├── Variance
├── Drawdown
├── VaR
└── Downside Risk

STATISTICS
├── Correlation
├── Covariance
├── Regression
└── Beta

CAPM
├── Beta
├── Alpha
├── Expected Return
└── Risk Premium

MPT
├── Minimum Variance
├── Target Return
├── Maximum Sharpe
├── Tangency Portfolio
└── Efficient Frontier

OPTIMIZATION
├── Objective
├── Constraints
├── Bounds
└── Optimal Weights
```

Không bắt buộc mỗi module là một Screen.

---

# 21. DOMAIN MAP → CURRENT SCREENS

Screen hiện tại là consumer của architecture.

```text
DOMAIN
   ↓
ENTITY
   ↓
ANALYTICS
   ↓
SCREEN
```

Mapping hiện tại:

```text
Portfolio
├── PFL-001
├── PFL-002
├── PFL-002b
├── PFL-002c
└── PFL-002d

Security
├── SEC-001
├── SEC-002
├── SEC-002b
├── SEC-002c
└── SEC-003

Order
├── ORD-001
├── ORD-002
└── ORD-002b

Account
├── ACC-001
├── ACC-002
├── ACC-002b
└── ACC-002c

Tax
├── TAX-001
└── TAX-002

Analytics
├── ANL-001
└── ANL-002

Dashboard
└── HOM-001

Settings
└── SET-001
```

Đây chỉ là:

```text
SCREEN MAPPING
```

không phải:

```text
ENTITY DEFINITION
```

---

# 22. ENTITY ≠ SCREEN

Một Screen có thể consume nhiều Entity.

Ví dụ:

```text
PFL-002 Portfolio Detail

uses:
├── Portfolio
├── Position
├── Security
├── Transaction
├── Price
├── Performance Result
└── Risk Result
```

Một Entity có thể được dùng bởi nhiều Screen.

```text
Security
├── SEC-001
├── SEC-002
├── PFL-002
├── ORD-002
└── ANL-001
```

Do đó:

```text
Entity ≠ Screen
```

---

# 23. ANALYTICS ≠ SCREEN

Không được thiết kế:

```text
1 calculation
=
1 screen
```

Ví dụ:

```text
CAGR
XIRR
TWR
MWR
```

không nhất thiết phải có:

```text
CAGR Screen
XIRR Screen
TWR Screen
MWR Screen
```

Có thể được trình bày trong:

```text
Performance Analysis
```

Tương tự:

```text
Volatility
VaR
Drawdown
Sharpe
Beta
```

có thể thuộc:

```text
Risk / Analytics Workspace
```

---

# 24. ANALYTICS → SCREEN RESPONSIBILITY

Analytics Engine chịu trách nhiệm:

```text
correct calculation
consistent definition
data validation
analytical result
```

Screen chịu trách nhiệm:

```text
presentation
interaction
filter
date range
selection
comparison
visualization
```

Screen không được tự tính lại financial metrics.

---

# 25. API ARCHITECTURE

API nằm giữa:

```text
DOMAIN / ANALYTICS
        ↓
       API
        ↓
      SCREEN
```

API contract phải phản ánh business capability.

Không thiết kế API chỉ vì UI cần một database table.

Ví dụ tốt:

```text
GET /portfolios/{id}
GET /portfolios/{id}/positions
GET /portfolios/{id}/performance
GET /portfolios/{id}/risk
```

thay vì:

```text
GET /table1
GET /table2
GET /table3
```

API phải có:

```text
clear ownership
clear input
clear output
clear semantics
clear error behavior
```

---

# 26. SCREEN MAPPING

Chỉ sau khi Domain/Entity/Analytics đã rõ mới mapping sang Screen.

```text
DOMAIN
   ↓
ENTITY
   ↓
ANALYTICS
   ↓
SCREEN
```

Ví dụ:

```text
Portfolio
   ↓
Position
Transaction
Security
   ↓
Performance / Risk
   ↓
PFL-002
```

UI layout chi tiết sau đó chuyển cho:

```text
uk-design
```

---

# 26A. DOMAIN → SCREEN TRACEABILITY

> **Reference**: `DDD-DECISION-FRAMEWORK.md` R-103..R-112

Canonical chain (every screen item must trace):

```
Screen Item
  ↓
View Model Field
  ↓
DTO Field
  ↓
Query / Command
  ↓
Use Case
  ↓
Application Service
  ↓
Domain Model
  ↓
Entity / VO / Aggregate
  ↓
Projection / Calculation / Analytics
```

### Screen → Use Case Mapping Rule

Every screen button/action maps to:

1. **Command** (imperative): "SubmitOrder", "RebalancePortfolio", "AdjustTaxLot"
2. **Use Case**: Defined in `uk-business` usecase/UC-*.md
3. **Application Service**: Orchestrates (load → execute → persist → emit)
4. **Domain Service** (if multi-aggregate): Pure domain logic

Do NOT wire screen directly to Domain Service or Repository.

### DTO vs View Model

| Aspect | DTO | View Model |
|---|---|---|
| **Purpose** | API boundary contract | Screen-specific presentation |
| **Owner** | `uk-business` (domain design) | `uk-design` (screen design) |
| **Scope** | Use case input/output | Single screen optimized |
| **Composition** | Flat, matches command/query | May combine multiple DTOs + derived values |
| **Stability** | Versioned API contract | Changes with UI requirements |

**Rule**: A View Model may combine multiple DTO/domain values. A DTO never contains screen-specific formatting.

---

# 27. HOM-001 DASHBOARD

Dashboard không được trở thành nguồn nghiệp vụ.

```text
HOM-001
```

chỉ aggregate:

```text
Portfolio Data
Performance
Risk
Market Data
Account
Analytics
```

Dashboard không được tự định nghĩa:

```text
Portfolio Return
Risk
Allocation
```

Mọi metric phải lấy từ canonical source.

---

# 28. ANL — ANALYTICS WORKSPACE

`ANL` là cầu nối chính giữa Analytics Architecture và UI.

Có thể tổ chức:

```text
ANL
├── Performance
├── Risk
├── Correlation / Covariance
├── CAPM
├── MPT
└── Optimization
```

Không bắt buộc mỗi capability là một Main Screen.

Có thể dùng:

```text
Analytics Workspace
   ├── Performance
   ├── Risk
   ├── Statistics
   ├── CAPM
   └── Optimization
```

Quyết định layout thuộc:

```text
uk-design
```

---

# 29. RESEARCH ORDER

Khi bắt đầu một Domain mới:

```text
01. DOMAIN RESEARCH

02. BUSINESS CONCEPT RESEARCH

03. BUSINESS OBJECT IDENTIFICATION

04. ENTITY CANDIDATE IDENTIFICATION

05. ENTITY CLASSIFICATION

06. RELATIONSHIP RESEARCH

07. LIFECYCLE RESEARCH

08. STATE / RULE RESEARCH

09. ENTITY MODEL

10. DATA MODEL

11. CALCULATION MODEL

12. ANALYTICS MODEL

13. API CONTRACT

14. SCREEN MAPPING

15. IMPLEMENTATION

16. TEST
```

Không bỏ qua:

```text
ENTITY RESEARCH
```

---

# 30. PROJECT AUDIT — KHÔNG ĐỌC MÙ

Khi audit project hiện tại:

```text
KHÔNG:

đọc toàn bộ code
→ đọc toàn bộ docs
→ đọc toàn bộ archive
→ cố hiểu tất cả
```

Thay vào đó:

```text
STEP 1
Identify Domains

STEP 2
Identify Existing Entity Groups

STEP 3
Identify Existing Screen Groups

STEP 4
Map Domain → Entity

STEP 5
Map Entity → Data

STEP 6
Map Entity → Calculation

STEP 7
Map Calculation → Analytics

STEP 8
Map Analytics → Screen

STEP 9
Find Gaps

STEP 10
Find Duplicates

STEP 11
Find Misplaced Objects

STEP 12
Read only files necessary to verify findings
```

Mục tiêu:

```text
architecture map
```

không phải:

```text
đọc càng nhiều file càng tốt
```

---

# 31. AUDIT OUTPUT

Khi audit phải ưu tiên tạo:

```text
DOMAIN MAP
ENTITY MAP
RELATIONSHIP MAP
DATA MAP
CALCULATION MAP
ANALYTICS MAP
SCREEN MAP
GAP LIST
DUPLICATE LIST
CONFLICT LIST
```

Ví dụ:

```text
Portfolio
   ↓
Portfolio Entity
   ↓
Portfolio Data
   ↓
Return Calculation
   ↓
Performance Analytics
   ↓
PFL-002
   ↓
HOM-001
```

Nếu một nhánh không nối được:

```text
GAP
```

---

# 32. ENTITY GAP TYPES

Phân loại gap:

```text
MISSING ENTITY
DUPLICATE ENTITY
MISPLACED ENTITY
UNCLEAR OWNERSHIP
UNCLEAR SOURCE OF TRUTH
UNCLEAR LIFECYCLE
UNCLEAR RELATIONSHIP
MISSING BUSINESS RULE
MISSING DATA
MISSING CALCULATION
MISSING ANALYTICS
MISSING API
SCREEN WITHOUT DOMAIN
SCREEN WITHOUT ENTITY
ANALYTICS WITHOUT SOURCE DATA
```

Không sửa ngay khi mới phát hiện gap.

Phải xác định:

```text
evidence
impact
owner
recommended resolution
```

---

# 33. ARCHITECTURE CONFLICT

Nếu phát hiện:

```text
Screen nói A
Database nói B
Domain nói C
Calculation nói D
```

Không được chọn một cách tùy ý.

Phải tạo:

```text
CONFLICT

Evidence:
...

Affected Domain:
...

Affected Entity:
...

Current interpretations:
...

Recommended canonical model:
...

Required changes:
...
```

Sau đó mới quyết định.

> **Namespace ID (2026-10-04):** ID `C-xx` **đã bị chiếm** bởi `uk-design/SKILL.md` cho UI conflict
> (`C-01` `C-02` `C-04` `C-05` `C-09` `C-11`). `uk-business` dùng `C-Bxx`.
> Vì vậy: **UI conflict = `C-xx`** · **domain/architecture conflict = `C-Dxx`** · **business conflict = `C-Bxx`**.
> Không tạo conflict registry mới — chỉ tách namespace.

---

# 34. ENTITY DEFINITION OF DONE

Một Entity chỉ được xem là READY khi:

```text
[ ] Domain xác định

[ ] Business purpose xác định

[ ] Ownership xác định

[ ] Identity xác định

[ ] Responsibility xác định

[ ] Attributes xác định

[ ] Relationships xác định

[ ] Lifecycle xác định nếu cần

[ ] State xác định

[ ] Business rules xác định

[ ] Source of truth xác định

[ ] Stored / Derived / Calculated xác định

[ ] Cached / Projected xác định nếu có

[ ] Dependencies xác định

[ ] Duplicate check hoàn tất

[ ] Naming thống nhất

[ ] Data mapping xác định

[ ] Calculation dependencies xác định

[ ] Analytics dependencies xác định

[ ] API dependencies xác định

[ ] Screen dependencies xác định
```

---

# 35. DOMAIN DEFINITION OF DONE

```text
[ ] Domain purpose rõ

[ ] Scope rõ

[ ] Boundary rõ

[ ] Actors rõ

[ ] Business concepts rõ

[ ] Business processes rõ

[ ] Business rules rõ

[ ] Entity candidates xác định

[ ] Entity ownership xác định

[ ] Relationships xác định

[ ] External dependencies xác định

[ ] Open questions được ghi nhận
```

---

# 36. CALCULATION DEFINITION OF DONE

```text
[ ] Input entities xác định

[ ] Input data xác định

[ ] Formula xác định

[ ] Definition xác định

[ ] Time period xác định

[ ] Frequency xác định

[ ] Missing data behavior xác định

[ ] Edge cases xác định

[ ] Precision xác định

[ ] Validation xác định

[ ] Output type xác định

[ ] Source of truth xác định
```

---

# 37. ANALYTICS DEFINITION OF DONE

```text
[ ] Analytical question xác định

[ ] Input data xác định

[ ] Required calculations xác định

[ ] Analytical method xác định

[ ] Output xác định

[ ] Interpretation xác định

[ ] Comparison dimension xác định

[ ] Time dimension xác định

[ ] Constraints xác định nếu có

[ ] API representation xác định

[ ] Screen consumer xác định
```

---

# 38. DIRECTORY CONVENTION

Trong từng Domain:

```text
domain/
└── design.md

entity/
└── design.md

data/
└── design.md

calculation/
└── design.md

analytics/
└── design.md

api/
└── design.md
```

Không bắt buộc mọi Domain phải có đủ tất cả folder.

Chỉ tạo khi thực sự cần.

---

# 39. DOMAIN DESIGN TEMPLATE

`domain/design.md` phải trả lời:

```text
# Domain

## Purpose

## Scope

## Boundary

## Actors

## Business Processes

## Business Concepts

## Business Rules

## Entity Candidates

## Entity Ownership

## Relationships

## External Dependencies

## Analytics Dependencies

## Screen Consumers

## Open Questions
```

---

# 40. ENTITY DESIGN TEMPLATE

`entity/design.md` phải trả lời:

```text
# Entity Model

## Entity Inventory

## Classification

## Ownership

## Responsibility

## Identity

## Attributes

## Relationships

## Lifecycle

## State

## Business Rules

## Source of Truth

## Persistence

## Derived Values

## Calculated Values

## Cached Values

## Projection

## Dependencies

## Calculation Dependencies

## Analytics Dependencies

## API Dependencies

## Screen Dependencies

## Duplicate / Conflict Check

## Open Questions
```

---

# 41. DATA DESIGN TEMPLATE

```text
# Data Model

## Source of Truth

## Persistence Model

## Master Data

## Transaction Data

## Market Data

## Reference Data

## Derived Data

## Calculation Cache

## Relationships

## Constraints

## History

## Audit

## Data Quality

## Migration Requirements
```

---

# 42. CALCULATION DESIGN TEMPLATE

```text
# Calculation

## Purpose

## Business Question

## Inputs

## Input Entities

## Formula

## Definition

## Time Window

## Frequency

## Data Requirements

## Missing Data

## Edge Cases

## Precision

## Output

## Validation

## Tests
```

---

# 43. ANALYTICS DESIGN TEMPLATE

```text
# Analytics

## Analytical Question

## Inputs

## Required Calculations

## Analytical Method

## Result

## Interpretation

## Comparison

## Time Dimension

## Constraints

## API Output

## Screen Consumers
```

---

# 44. SCREEN MAPPING TEMPLATE

Architecture skill chỉ ghi:

```text
## Domain

Portfolio

## Entities

Portfolio
Position
Transaction
Security

## Analytics

Performance
Risk

## Screens

PFL-002
ANL-001
HOM-001
```

Không ghi:

```text
padding
margin
grid
font
color
button position
responsive breakpoint
```

Những thứ đó thuộc:

```text
uk-design
```

---

# 45. RELATIONSHIP VỚI uk-design

Hai skill phải có boundary rõ:

```text
investment-architecture
        │
        │ business architecture
        ↓
Domain
Entity
Data
Calculation
Analytics
API
        │
        ↓
uk-design
        │
        ↓
Screen
Layout
Component
Interaction
Responsive
Viewport
UI QA
```

`investment-architecture` quyết định:

```text
WHAT
WHY
BUSINESS MEANING
DATA
CALCULATION
ANALYTICS
```

`uk-design` quyết định:

```text
HOW PRESENTED
HOW INTERACTED
HOW LAID OUT
HOW RESPONSIVE
```

---

# 46. KHÔNG ĐỂ UI QUYẾT ĐỊNH BUSINESS MODEL

Không được:

```text
PFL-002 cần KPI
    ↓
tạo PortfolioPerformance Entity
```

Phải:

```text
Portfolio Domain
    ↓
Business Concept Research
    ↓
Performance Model
    ↓
Calculation
    ↓
Analytics Result
    ↓
PFL-002 cần hiển thị
```

---

# 47. KHÔNG ĐỂ DATABASE QUYẾT ĐỊNH DOMAIN

Không được:

```text
portfolio_positions table
    ↓
Position Entity
```

Phải xác nhận:

```text
Portfolio Domain
    ↓
Position business concept
    ↓
Position semantics
    ↓
Entity / Projection / Derived State?
    ↓
Persistence model
```

---

# 48. KHÔNG ĐỂ CALCULATION TỰ TẠO BUSINESS ENTITY

Ví dụ:

```text
Sharpe Ratio
Beta
CAGR
XIRR
Volatility
```

không tự động trở thành:

```text
SharpeRatio Entity
Beta Entity
CAGR Entity
```

Chúng có thể là:

```text
Calculation Result
Analytics Result
Value Object
Projection
```

Chỉ trở thành persistent Entity nếu business domain thực sự yêu cầu identity/lifecycle/ownership riêng.

---

# 49. CURRENT TARGET ARCHITECTURE

Kiến trúc cuối cùng (target — intent trung lập, áp dụng cho mọi bounded context):

```text
                         DOMAIN
                            │
          ┌─────────────────┼─────────────────┐
          ↓                 ↓                 ↓
      BUSINESS          BUSINESS          BUSINESS
      CONCEPTS           RULES            PROCESSES
          │                 │                 │
          └─────────────────┼─────────────────┘
                            ↓
                     ENTITY RESEARCH
                            ↓
                      ENTITY MODEL
                            │
                ┌───────────┴───────────┐
                ↓                       ↓
              DATA               DOMAIN RULES
                │                       │
                └───────────┬───────────┘
                            ↓
                       CALCULATION
                            ↓
                        ANALYTICS
                            │
             ┌──────────────┼──────────────┐
             ↓              ↓              ↓
        PERFORMANCE        RISK           CAPM
             ↓              ↓              ↓
             └──────────────┼──────────────┘
                            ↓
                      MPT / OPTIMIZATION
                            ↓
                           API
                            ↓
                     SCREEN MAPPING
                            ↓
                        uk-design
                            ↓
                         SCREEN
                            ↓
                       DASHBOARD
```

---

# 50. CORE PRINCIPLE

Nguyên tắc tối cao:

```text
DOMAIN DEFINES THE BUSINESS
        ↓
BUSINESS CONCEPT DEFINES THE MEANING
        ↓
ENTITY DEFINES THE BUSINESS OBJECT
        ↓
DATA STORES STATE
        ↓
CALCULATION PRODUCES VALUES
        ↓
ANALYTICS PRODUCES INSIGHT
        ↓
API EXPOSES CAPABILITY
        ↓
SCREEN PRESENTS THE RESULT
```

Không được đảo ngược architecture chỉ để làm UI nhanh hơn.

---

# 51. FINAL RULE

> **Không được tạo Entity chỉ vì Screen cần nó.**
>
> Phải đi từ:
>
> `Domain → Business Concept → Entity Research → Entity Model`
>
> rồi mới:
>
> `Data → Calculation → Analytics → API → Screen`.
>
> UI/UX/layout/viewport không thuộc skill này; những quyết định đó thuộc `uk-design`.

---

# 52. AGENT BEHAVIOR

Khi nhận một task mới, agent phải tự xác định task đang thuộc tầng nào:

```text
DOMAIN
ENTITY
DATA
CALCULATION
ANALYTICS
API
SCREEN MAPPING
```

Nếu task nằm ở:

```text
UI / Layout / Component / Responsive / Viewport
```

→ chuyển sang:

```text
uk-design
```

Nếu task liên quan:

```text
Business Object
Entity
Relationship
Lifecycle
Source of Truth
Calculation
Analytics
```

→ dùng:

```text
investment-architecture
```

Nếu task liên quan cả hai:

```text
investment-architecture
        ↓
xác định business meaning
        ↓
uk-design
        ↓
thiết kế presentation
```

Không được đảo thứ tự.

---

# 53. CANONICAL SOURCE AUTHORITY — SoT THEO LOẠI THÔNG TIN

> **Consolidated 2026-10-04.** Trước đây có **10 bản đồ domain markdown + 3 bản runtime**
> cạnh tranh. Nguyên nhân gốc: dùng **một** khái niệm "SoT" cho **mọi** loại thông tin.
> Sửa bằng cách tách theo **loại thông tin**, mỗi loại đúng **một** canonical authority.

## 53.1 Authority Matrix

| Concern | Canonical authority | Cấp | Evidence / derived | Verified |
|---|---|---|---|---|
| **DDD tactical decision**<br/>Entity? VO? Aggregate? Event? Projection? Calc? | `.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md` R-101→R-112 | **A** | `ARCHITECTURE.md` §8 · §8A | 538 dòng · 12 node. Bản trùng ở `archive/docs/architecture/` **đã xoá** (byte-identical) |
| **Business architecture**<br/>domain · boundary · BC · API · screen mapping | `ARCHITECTURE.md` (file này) | **B** | `uk-business/domain/*` · `screens/**/domain/design.md` | §8A = bảng classification duy nhất dùng đúng R-node |
| **Domain design artifact**<br/>entity/VO/enum/UC/DTO/rule | `uk-business/SKILL.md` §5–§7 | **B** | `uk-business/domain/damodaran-{bc-domain,domain-audit}.md` | §B2–§B7 giờ là **profile**, không định nghĩa lại (AUTH-B-05) |
| **Số học thực thi** | `FormulaCatalog` #1–521<br/>`uk.fn/fn.ctx/func/dom/formula/formula_catalog.py` | **A** | `fn-formula.md` (reference) · `native/*.py` (kernel) · `uk.core/tests/test_formula_*.py` | ✅ tồn tại · `FormulaModule` 27 enum khớp 27 sub-package |
| **Ý nghĩa + nguồn công thức** | Damodaran Excel 41 file<br/>`archive/docs/excel/damodaran/` | **A** | `EXTRACTION_MATRIX` · `FINANCIAL_CONCEPT_CATALOG` · `uk-doc` bc-map | ✅ 41 file thật · ⚠️ **24 file MISSING** |
| **BC-N catalog (BC-1…15)** | `uk-doc/damodaran-input-formula-bc-map.md` §4.1 | **B** | `DAMODARAN_DOMAIN_AUDIT.md` (file + quality + MISSING flag) · `uk-business/domain/damodaran-bc-domain.md` (entity/VO/UC/DTO BC-1/3/4/9) | 3 file kể **cùng 1 map** — số BC + nghĩa khớp 100% |
| **Runtime behavior / BC structure** | `uk.fn/fn.ctx/{ffr,func}` + `uk.fn/fn.web/**/view/**` | **A** | `BOUNDED_CONTEXT_INTEGRATION_PLAN.md` §1 | `ffr` 6 AR/Entity + 4 repo · `func` **0 entity** |
| **Screen registry** | `uk.fn/fn.web/**/view/_registry/programs.json` *(⚠️ 2026-10-27: file không tồn tại trên đĩa; SoT runtime = Python `uk.core/application/web/navigation/programs/programs_manager.py`, fallback `_STATIC_TREE`)* | **A** | `.claude/screens/REGISTRY.md` · `uk-design` SCR-003 *(archived)* | ✅ re-verified 2026-10-04: **62 program** (mỗi `path` kết thúc `/a`) / **12 prefix** (`apar cbm cf cfo data demo form func gov home sbiz sys`). ⚠️ **Đơn vị khác:** runtime có **81 `getModel()` screen id** = 62 program + **19 sub-section** (`APAR004_B` `DATA002/003/004/006_B` `DEMO001_B…O`). **62 và 81 đều đúng** cho đơn vị khác nhau — xem `.claude/screens/REGISTRY.md` |
| **UI behavior** | `.claude/governance/LAW.md` → `uk-design/SKILL.md` | **A** | `screens/**/a/uk-design.md` · `.vue` | `LAW.md` 37 dòng |
| **Vietnamese business rules** | ⚠️ **KHÔNG CÓ TÀI LIỆU** | — | skills/uk-doc/SKILL.md §3 `EMPTY — GAP` | **Zero** Thông tư/VAS/circular. ⚠️ **Nghịch lý với runtime**: 23 fixture có `sourceClass` khẳng định provenance nhưng **taxonomy chưa được định nghĩa** → xem §53.5 |
| **User practice / định nghĩa metric** | ⚠️ **KHÔNG TỒN TẠI** | — | skills/uk-doc/SKILL.md §6 (EMPTY — GAP) | **Zero** interview (`uk-business` Step-1 Vòng-1 chưa chạy) |
| **DDD principles (sách)** | `archive/docs/ddd/book_full_text.md` | **C** | `reference/01–12` | Evans (2003) vắng · 10/146 citation verified, **136 unverified** |

## 53.2 Thứ tự áp dụng

```text
Verified external source (Excel · sách)  →  chứng minh business meaning + công thức
Runtime code                              →  chứng minh behavior hiện có
DDD-DECISION-FRAMEWORK                    →  chốt CÁCH phân loại
ARCHITECTURE.md (file này)                →  chốt QUYẾT ĐỊNH kiến trúc
LAW.md / uk-design                        →  chốt UI
FormulaCatalog                            →  chốt SỐ
```

## 53.3 Artifact đã loại khỏi đường load (2026-10-04)

| Artifact | Lý do |
|---|---|
| `archive/docs/architecture/DDD-DECISION-FRAMEWORK.md` | **DELETED** — byte-identical với live (`8B6450B5…130012`) |
| `.claude/MEMORY.md` (bản cũ) | Lặp `fn-router.md` §1 + claim sai *"DDD Domain Map — 15 BC"* (thật = 9) |
| `uk-damodaran/SKILL.md` §5 (600 dòng "15 Domains") | Định nghĩa BC sai theo R-102 → thay bằng pointer + bảng 15 capability |
| `uk-damodaran/SKILL.md` §7 | Trỏ `.domain/` — thư mục **không tồn tại** |
| `archive/docs/ddd/DOMAIN-DESIGN-FRAMEWORK.md` §quick-ref | Tự đánh dấu `UNSOURCED DOMAIN INFERENCE` |
| `archive/docs/excel/{DDD_DOMAIN_MAP, DAMODARAN_CATALOG_GAP_ANALYSIS, DAMODARAN_BUSINESS_WORKFLOWS_VISION}.md` | Bản đồ domain thứ N (theo file / DCF-centric / workflow-centric) — trùng `uk-doc` catalog |

## 53.4 DECISIONS — đã chốt 2026-10-04 (trước đây: OPEN QUESTIONS)

> Trước 2026-10-04 §53.4 là 4 câu hỏi mở chặn `REGISTRY.md` · `SCR-003` · `func` · nhãn PROVISIONAL.
> Cả 4 đã **đóng bằng evidence runtime**, không cần business decision cho phần còn lại.

| # | Loại | Quyết định | Trạng thái | Bằng chứng |
|---|---|---|---|---|
| **1** | **RUNTIME INTENT** | **Runtime intent = Vietnamese SME Corporate Finance + ERP**, với `ffr` cash-flow làm bridge. Portfolio Management = **design intent + formula capability**, **KHÔNG phải** runtime domain model đã verify | ✅ **CLOSED** | 0 runtime class cho `Holding` `Position` `TaxLot` `TradeOrder` `Benchmark`. `native/portfolio.py` = **numpy kernel thuần**, không phải entity. `finance_scenario_dto.py:94` → `portfolioValue: Decimal` ⇒ portfolio là **scalar input**, không phải aggregate/object graph. Surface thực thi: `func` formula (27 facade · 47 kernel · 521 formula) · `ffr` cash-flow/order · `func/app/{customer,invoice,sbiz}` · `func/dom/econometrics` |
| **2** | **BUSINESS VOCABULARY** | `Holding` và `Position` là **synonymous UI/business vocabulary**. **Không promote** thuật ngữ nào thành Entity; **không** tạo phân biệt mới | ✅ **CLOSED** *(business semantic distinction vẫn UNRESOLVED)* | 0 runtime class cho cả hai. `11-PORTFOLIO-DASHBOARD-UK.html:609` → *"All Holdings (45 positions)"* — hai từ dùng chung một mặt phẳng. `holding_period_days` chỉ là **duration attribute** (`.claude/screens/.../domain/design.md:20`), không phải entity. Không có evidence ownership/rollup 2 tầng. Xem §8A |
| **3** | **CONVENTION** | **KEEP `func`** — không rename · không migrate · không alias · không compat layer | ✅ **CLOSED** | 152 file · 640 import statement · 151 module · 25 test file. `uk.core/pathsetup.py` Wave 3: **một** sys.path root `uk.fn/fn.ctx` → `ffr.*` + `func.*` (symmetry cố ý). `uk.fn/shr` giữ `nts/` package root — responsibility khác. Zero architectural benefit. Xem §8A.3 |
| **4** | **PROVENANCE / GOVERNANCE** | Vietnamese standards **KHÔNG chặn architecture**. Provenance từng business number vẫn là **governance concern**, chưa phải blocker kiến trúc | ✅ **CLOSED AS ARCHITECTURE BLOCKER** | `sys-tax-params.json` → `citLadder` 2024–2028 `citPct: 20` + `source: "Luật TNDN · NĐ ưu đãi · GTGT reference"`; chạy qua `GET /api/v1/sys/tax`. Formula nhận `taxRate: Decimal` · `incrementalBorrowingRate: Decimal` (IFRS16) ⇒ tham số chạy qua **DTO**, **không** hardcode phụ thuộc kiến trúc |

> **Không gắn PROVISIONAL lên toàn bộ §4 + §8A.** Phân biệt bắt buộc:
> ```text
> Architecture validity            ≠  Regulatory provenance completeness
> ```
> Vietnamese provenance = **OPEN** (xem §53.5) — nhưng nó là **governance backlog**, không làm
> §8A.1 code-verified rows mất hiệu lực.

> **Về conflict count:** repo **không** có registry `C-01…C-16` cho domain/architecture conflict —
> các ID đó chỉ tồn tại trong research session. `C-xx` đã thuộc về UI conflict (`uk-design`),
> `C-Bxx` thuộc `uk-business`; namespace domain/architecture được dành là `C-Dxx` (§33).
> Vì vậy §53.4 **không** ghi claim dạng "16/16 CLOSED" — trạng thái thật của 4 quyết định trên là bảng ngay trên.

## 53.5 PROVENANCE FINDING — `sourceClass`

> Phát hiện 2026-10-04 khi đóng §53.4 Q4. **Không** phải tài liệu mới — là **mô tả trung thực**
> một cơ chế provenance đã tồn tại trong runtime nhưng **chưa có spec**.

**✅ VERIFIED**

| | |
|---|---|
| Cơ chế | `sourceClass` là **provenance classification có sẵn** trong runtime fixture |
| Giá trị quan sát được | `A` · `B` · `C` · `D` · `E` — **cả 5** đều xuất hiện |
| Phạm vi | **23 fixture** · **58 site** (`"sourceClass": "X"`) trong `uk.core/fixtures/api_registry/*.json` |
| Phân bố | `D` 17 · `B` 13 · `A` 10 · `C` 9 · `E` 9 |
| Cơ chế chạy được | `sys-tax-params.json` có `citLadder` 2024–2028 + `ERR_CIT_LADDER_GAP` validation |

**❌ NOT VERIFIED**

```text
Không có canonical document nào định nghĩa taxonomy A/B/C/D/E.
Trước 2026-10-04: git grep sourceClass -- .claude  →  0 match (chưa ai viết ra).
Sau §53.5: match duy nhất trong .claude là CHÍNH §53.5 này — và §53.5 chỉ ghi
observed usage, KHÔNG phải spec. Vì vậy vòng lặp doc↔fixture vẫn chưa đóng.

⚠️ ZERO consumer (search theo thứ tự runtime code → schema → validation → docs → git):
  sourceClass / SOURCE_CLASS / source_class / SourceClass
    trong .py · .ts · .js · .java            →  0 match
    validator / config / .yaml               →  0 match
    .md / .yaml (ngoài §53.5 này)           →  0 match
  ⇒ KHÔNG có code nào ĐỌC field này. Nó là **payload metadata mô tả**, không phải
    enforcement. Fixtures được nạp qua `uk.core/application/web/fixtures.py::loadFixture`
    (`FIXTURES_DIR` = `uk.core/config/settings/base.py`) ⇒ chúng là **API response thật**.
```

**⚠️ OBSERVED USAGE (2026-10-04, đọc `note` của 23 fixture — KHÔNG phải spec)**

| Class | Gợi ý lặp lại trong `note` | Fixture ví dụ |
|---|---|---|
| `A` | law / legal / statutory / external ref (NHNN, TT99, VB-11) | `sys-tax-params` *"class A law"* · `cfo-vb15-params` *"legal A"* · `cf-fx-policy` *"NHNN ref"* |
| `B` | ⚠️ **KHÔNG fixture nào giải thích `B`** | — (`B` xuất hiện ở 7 fixture, không hint nào) |
| `C` | schema / statutory structure / calendar / accounting model | `data-field-maps` *"class C schema map"* · `sys-enterprise-profile` *"class C statutory"* · `form-variables` *"class C"* |
| `D` | desk / internal policy / display policy / formula registry | `sys-tax-params` *"D desk"* · `form-metric-catalog` *"class D formula registry"* · `sys-rbac` *"class D policy ops"* |
| `E` | override | `cf-fx-policy` *"override E"* · `cfo-facility-book` *"override E"* |

**Vì sao KHÔNG nâng thành legend** — 2 lỗi đã chứng minh được:

```text
cfo-wacc-params.json  note ghi "market A ref"   nhưng file CHỈ chứa [D][E] — không có A
cfo-facility-book.json note ghi "override E"     nhưng file CHỈ chứa [A]      — không có E
```

⇒ `note` là **chú thích tự do**, **không** nhất quán với `sourceClass` thật trong file.
Không thể dùng làm legend.

**⚠️ CONTRADICTION 1 — doc ↔ runtime**

```text
skills/uk-doc/SKILL.md §3: "Any Vietnamese-context business rule currently has no source of record"
runtime fixtures   :  23 file khẳng định provenance bằng sourceClass + source string
```

Đây là **documentation ↔ runtime governance mismatch**, không phải lý do phá fixture.

**⚠️ CONTRADICTION 2 — terminology collision (3 khái niệm KHÁC NHAU, trùng từ)**

Ba tên dưới đây là **3 vocabulary độc lập**. Khi viết tài liệu, phải ghi rõ đang nói cái nào.

| # | Tên gọi chuẩn khi viết | Giá trị | Nơi định nghĩa | Phạm vi |
|---|---|---|---|---|
| **A** | **Runtime provenance code** (`sourceClass`) | `A` `B` `C` `D` `E` (chữ) | fixture `uk.core/fixtures/api_registry/*.json` | provenance của **business number** trong API payload |
| **B** | **Documentation citation provenance class** | 4 class **có tên**: Book-supported · Project-authored · Needs external source · Needs verification | `archive/docs/ddd/README.md` §"Rule provenance classes" | provenance của **trích dẫn sách DDD**; định danh bằng **marker** `SOURCE: …` |
| **C** | **UI/data-origin source class** | `Projection` · `Calculation` · `Analytics` · `Reference Data` | `uk-design/SKILL.md` §4.4 · D6 | **R-109/110/111/112** — **KHÔNG** phải provenance |

⚠️ Cả 3 đều **không** phải legend cho nhau:
· **(B)** dùng **tên + marker**, không dùng chữ ⇒ không map được sang `A–E`.
· **(C)** là **phân loại R-node cho KPI/chart**, không phải provenance ⇒ không map được sang `A–E`.
· **(A)** không có consumer nào diễn giải ⇒ không được suy ngược từ (B) hay (C).

> **Tên field runtime `sourceClass` KHÔNG đổi** — không có runtime migration requirement.
> Ở tài liệu khác, dùng "Runtime provenance code (`sourceClass`)" thay vì đơn thuần "source class".

**CANONICAL STATEMENT**

```text
sourceClass A–E là một RUNTIME PROVENANCE VOCABULARY có thật, đang được sử dụng,
nhưng SEMANTIC LEGEND CHƯA được định nghĩa bởi bất kỳ canonical governance source nào.

Do đó:
  - values được GIỮ NGUYÊN (A/B/C/D/E) — không xoá, không rename
  - consumers giữ nguyên — KHÔNG có consumer nào (0 match), nên không có gì để sửa
  - KHÔNG invent semantic label nào cho A/B/C/D/E
  - KHÔNG promote fixture `note` lên thành canonical legend (2 lỗi đã chứng minh ở trên)
  - KHÔNG dùng (B) hoặc (C) để gán nghĩa cho A–E
  - KHÔNG migrate runtime, KHÔNG đổi tên field
  - LEGEND = OPEN

Đây là GOVERNANCE ISSUE, KHÔNG phải DDD CLASSIFICATION ISSUE.
⇒ Không reclassify bất kỳ domain concept nào vì sourceClass.
⇒ Không có code change nào cần làm cho item này.
```

→ **`LEGEND = OPEN`** + **`GOVERNANCE CONFLICT`** (terminology collision §trên).
Đã search đủ 9 nguồn theo thứ tự §53.5: runtime code · fixture schema · validation ·
API/schema doc · config metadata · git history (`fd0d4063`, `76faf9d2` — chỉ là commit
`.cursor → .claude` rebuild, **không** có commit nào định nghĩa taxonomy) · architecture docs ·
archive. Không suy đoán trước khi có governance decision (§53.4 Q4).

### 53.5.1 — Vietnamese provenance: `GOVERNANCE GAP`

> Câu hỏi: đây là **missing documentation** hay **missing governance mechanism**?
> Trả lời 2026-10-04 bằng code: **cả hai, nhưng thiếu *mechanism*, không thiếu *mô tả*.**

**Đã có (descriptive metadata — chạy thật, trả về cho API consumer)**

| Field | Số site |
|---|---|
| `source` (text tự do) | 37 |
| `periodId` | 35 |
| `asOf` | 30 |
| `sourceClass` | 58 |
| `override` | 16 |
| `version` | 4 |

**Thiếu (governance mechanism)**

```text
✗ canonical legend cho A–E          (xem trên)
✗ KHÔNG consumer nào diễn giải sourceClass  → không enforce được
✗ version chỉ có ở 4/23 fixture      → không có quy tắc version
✗ không có cơ chế effective-date / supersede dù `citLadder` có năm
```

⇒ **`GOVERNANCE GAP`.** Đây là **backlog governance**, **không** phải architecture blocker
(§53.4 Q4 đã đóng). **Không** invent registry/LAW/VN-STANDARDS chỉ để lấp chỗ trống —
thiếu **quyết định governance**, không thiếu chỗ ghi.

> Vietnamese provenance metadata **exists descriptively**, nhưng **governance mechanism
> chưa hoàn chỉnh**. Điều này **không chặn** DDD classification hiện tại và **không chặn**
> runtime implementation. Business number nào chưa có nguồn VN thì đánh dấu
> `PROVENANCE = OPEN` tại chỗ dùng — **không** gắn `PROVISIONAL` lên cả §4/§8A.

## 53.6 FINAL CANONICAL ARCHITECTURE

```text
╔═══════════════════════════════════════════════════════════════╗
║  EVIDENCE   Damodaran Excel 41 · Code uk.fn/uk.core · DDD book ║
╚═══════════════════════════════════════════════════════════════╝
                              ↓
╔═══════════════════════════════════════════════════════════════╗
║  DECISION   DDD-DECISION-FRAMEWORK R-101…R-112 · §53 matrix   ║
╚═══════════════════════════════════════════════════════════════╝
                              ↓
╔═══════════════════════════════════════════════════════════════╗
║  SUBDOMAIN (R-101)                                            ║
║    Valuation Modeling [Core] · Reporting & Forecasting [Core]  ║
║    Calculation Kernel [Generic] · Data & Platform [Supporting] ║
╚═══════════════════════════════════════════════════════════════╝
                              ↓
╔═══════════════════════════════════════════════════════════════╗
║  BOUNDED CONTEXT (R-102) — thiết kế, KHÔNG phải khám phá       ║
║    ffr ✅code · cval ⬜design-only · func ⛔KHÔNG phải BC       ║
╚═══════════════════════════════════════════════════════════════╝
                              ↓
╔═══════════════════════════════════════════════════════════════╗
║  DOMAIN MODEL (R-103→R-112) — xem §8A / §8A.1 / §8A.2        ║
║    Entity · VO · Transaction · Policy · Projection ·          ║
║    Calculation Result · Analytics Result · Reference Data      ║
╚═══════════════════════════════════════════════════════════════╝
                              ↓
╔═══════════════════════════════════════════════════════════════╗
║  APPLICATION   UC + DTO (uk-business §5)                      ║
╚═══════════════════════════════════════════════════════════════╝
                              ↓
╔═══════════════════════════════════════════════════════════════╗
║  SCREEN   programs.json = 62 program / 12 prefix (runtime SoT)  ║
║           runtime getModel() = 81 screen id (= 62 + 19 sub-sec) ║
╚═══════════════════════════════════════════════════════════════╝
```

**8 thay đổi cấu trúc duy nhất:**

1. `uk-damodaran` §5 **không còn là BC map** → pointer tới `uk-doc` catalog.
2. **BC-1…15 = subdomain/capability** của `cval`, không phải 15 bounded context.
3. **`fn.ctx/func` = Shared Calculation Kernel**, không phải bounded context — và **được giữ nguyên tên**.
4. **§53 là SoT duy nhất** cho "loại thông tin này thuộc nguồn nào".
5. **Runtime intent = Vietnamese SME Corporate Finance + ERP** (§53.4 Q1).
6. **`Holding` / `Position` = NOT VERIFIED Entity** — đang là synonymous UI vocabulary.
7. **`CashFlowForecastSeries` = Projection (R-109)**, `CashFlowSeriesEntry` = **Value Object**.
   `AggregateRoot[str]` là **porting artifact**, không phải tín hiệu DDD (§8A.1).
8. **`sourceClass` có sẵn nhưng `LEGEND = OPEN`** + **GOVERNANCE CONFLICT** (3 taxonomy trùng từ) (§53.5).

**Tầng của Portfolio Management (chốt 2026-10-04) — theo bằng chứng, không nâng lên:**

| Tầng | Trạng thái | Bằng chứng |
|---|---|---|
| **A. Research capability** | ✅ CÓ | Bảng classification §8A + `uk-damodaran`/`uk-doc` catalog |
| **B. Design capability** | ✅ CÓ | 12 context docs-only `PFL SEC ORD ACC TAX ANL SET TSX CFN CAS FRM UID` có SPEC + domain + entity |
| **D. Formula capability** | ✅ CÓ | `formula_catalog.py:61-62` `PORTFOLIO_START=206 / PORTFOLIO_END=225`; `native/portfolio.py` = **20** hàm numpy thuần (`Sequence[float]`/float), **0 state** |
| **C. Future runtime domain** | ❌ **KHÔNG** | 0 runtime class `Holding`/`Position`/`Security`/`TaxLot`/`TradeOrder`/`Benchmark` · `native/portfolio.py` là **kernel**, không phải entity · `finance_scenario_dto.py:94` `portfolioValue: Decimal` = **scalar input** |

⇒ **DO NOT PROMOTE.** Portfolio Management giữ đúng **3 tầng A + B + D**.
Không có bằng chứng cho tầng **C**; không dựng `Portfolio`/`Holding`/`Position` aggregate chỉ để "hoàn chỉnh DDD".
