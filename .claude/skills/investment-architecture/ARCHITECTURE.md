# investment-architecture — Business & Analytics Architecture (deep reference)

> **Đây là tầng chi tiết.** Không đọc mặc định.
> Entry + routing: [`SKILL.md`](./SKILL.md) · Khi đó mới đọc file này theo đúng phần cần.
> Toàn bộ nội dung dưới đây là **canonical** cho Domain / Entity / Data / Calculation /
> Analytics / API / Screen Mapping.

---


# investment-architecture — Business & Analytics Architecture SoT

> Đây là nguồn kiến trúc nghiệp vụ của Investment Portfolio System.
>
> `uk-design` chịu trách nhiệm **UI/UX và Screen Design**.
>
> Skill này chịu trách nhiệm **Domain → Entity → Data → Calculation → Analytics → API**.
>
> Không được dùng Screen làm nguồn gốc để suy ra Business Model.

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

Investment Portfolio System hiện tại được tổ chức quanh các domain chính:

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

Không bắt buộc mọi domain phải có cùng cấu trúc.

Một domain có thể chứa:

```text
Entity
Value Object
Transaction
Event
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
> This section applies the framework to Investment domain concepts.
> Do not treat these as eight equivalent DDD types.
> They belong to different conceptual layers.

## Layer 1 — TACTICAL MODEL (DDD Core)

### Entity
Có: identity, lifecycle, responsibility, relationships, business rules.

Ví dụ:
```text
Portfolio
Security
Account
Order
TaxLot
Holding
```

### Value Object
Không có identity nghiệp vụ độc lập. Xác định bởi values. Immutable.

Ví dụ:
```text
Money
Quantity
Percentage
DateRange
Price
Address
CostBasis  (derived from TaxLots)
```

### Aggregate
Consistency boundary. Single root entity. Protects invariants.

Ví dụ:
```text
Portfolio (root: Portfolio, children: Holding[], CashBalance)
Order (root: Order, children: OrderLine[])
Tax (root: TaxLot, children: TaxAdjustment[])
```

### Domain Service
Stateless. Multi-aggregate domain logic. No persistence.

Ví dụ:
```text
RebalancingService (reads Holdings, Prices, TargetAllocation → trades)
TaxOptimizationService (reads TaxLots, Transactions, TaxRules → optimal lots)
XIRRCalculator (pure function: CashFlow[] → rate)  ← also Calculation Result
```

---

## Layer 2 — DOMAIN FLOW

### Domain Event
Past tense. Part of aggregate public interface. Private vs Public.

Ví dụ:
```text
PortfolioCreated
OrderExecuted
TaxLotAcquired
DividendReceived
DepositCompleted
```

### Transaction
Business action with lifecycle & state machine. May require compensation.

Ví dụ:
```text
BuyOrder: Draft → Submitted → Accepted → Executed | Cancelled
Deposit: Initiated → Processing → Completed | Failed | Reversed
TaxLotDisposal: Identified → Matched → Disposed | Adjusted
```

### Policy
Event → Command automation. Stateless. "When X, do Y."

Ví dụ:
```text
When PortfolioRebalanced → Trigger RiskRecalculation
When DividendReceived → Trigger TaxLotAdjustment
When CashBelowThreshold → Trigger SweepOrder
```

---

## Layer 3 — READ / ANALYTICS (Application/Read Side)

### Projection
Read model. Wipeable/regeneratable. Derived from events. Optimized for query.

Ví dụ:
```text
PortfolioSummary
PositionSummary
DashboardKPI
MarketDataSnapshot
```

### Calculation Result
Single metric. Formula-driven. Stateless. Reusable. Defined in fn-formula.md.

Ví dụ:
```text
XIRR
CAGR
TWR
MWR
VaR
Volatility
Beta
Alpha
Sharpe
Correlation
Covariance
```

### Analytics Result
Multi-metric insight. Comparison. Time-series. Interpretation.

Ví dụ:
```text
PortfolioPerformanceAnalysis
RiskAnalysis
AllocationAnalysis
CAPMAnalysis
MPTAnalysis
```

---

## Reference Data
Shared across domains. Infrequently changing. Externally governed.

Ví dụ:
```text
Benchmark
Market
Currency
SecurityType
TaxCategory
Country
```

---

> **Classification Rule**: Every Investment concept MUST be classified using the decision nodes in `DDD-DECISION-FRAMEWORK.md` (R-103 through R-112). Record: Concept | Decision Node | Rule Applied | Result | Rationale in `entity/design.md`.

---

# 8A. INVESTMENT DOMAIN CLASSIFICATION TABLE

Applied using `DDD-DECISION-FRAMEWORK.md` decision nodes.

| Concept | Decision Node | Classification | Layer | Rationale Summary |
|---|---|---|---|---|
| **Portfolio** | R-103 | Entity | Tactical | Identity (portfolioId), lifecycle (open→rebalance→close), responsibility (allocation invariants), relationships (Holdings, Orders, Accounts) |
| **Portfolio** | R-104 | Aggregate Root | Tactical | Root of Portfolio Aggregate. Invariants: total value = Σholdings + cash, allocation limits, risk limits |
| **Holding** | R-103 | Entity | Tactical | Identity (holdingId), lifecycle, responsibility (quantity, avg cost), references Security |
| **Position** | R-103 | Entity | Tactical | Identity, lifecycle, references Security, belongs to Portfolio |
| **Security** | R-103 | Entity | Tactical | Identity (securityId), lifecycle (listed→delisted), master data, referenced by Holdings, Orders, Prices |
| **Order** | R-103 | Entity | Tactical | Identity (orderId), lifecycle (Draft→Submitted→Accepted→Executed/Cancelled), state machine |
| **Order** | R-107 | Transaction | Domain Flow | Business action with lifecycle & compensation |
| **Transaction** | R-103 | Entity | Tactical | Identity (txnId), lifecycle, references Security, Portfolio, Account |
| **Transaction** | R-107 | Transaction | Domain Flow | Executed business action (Buy, Sell, Deposit, Withdrawal) |
| **TaxLot** | R-103 | Entity | Tactical | Identity (lotId), FIFO/LIFO lifecycle, tax rules (holding period, cost basis), responsibility |
| **CostBasis** | R-103 | Value Object | Tactical | Derived from TaxLots. No identity. Immutable calculation. |
| **CostBasis** | R-110 | Calculation Result | Read/Analytics | Formula: Σ(lot.quantity × lot.price) / Σlot.quantity |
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
| **Valuation** | R-110 | Calculation Result | Read/Analytics | Portfolio NAV = Σ(holding.quantity × price) + cash. Single metric. |
| **PortfolioCreated** | R-106 | Domain Event (Private) | Domain Flow | Internal: triggers projections, snapshots |
| **OrderExecuted** | R-106 | Domain Event (Public) | Domain Flow | Integration: Risk, Performance, Tax, Accounting consume |
| **TaxLotAcquired** | R-106 | Domain Event (Private) | Domain Flow | Internal Tax BC |
| **DividendReceived** | R-106 | Domain Event (Public) | Domain Flow | Integration: Tax, Cash Flow, Performance |
| **RebalancingService** | R-105 | Domain Service | Tactical | Multi-aggregate: reads Holdings, Prices, TargetAllocation → computes trades |
| **TaxOptimizationService** | R-105 | Domain Service | Tactical | Multi-aggregate: reads TaxLots, Transactions, TaxRules → optimal disposal lots |
| **PortfolioSummary** | R-109 | Projection | Read/Analytics | From PortfolioCreated, HoldingChanged, CashChanged events |
| **PositionSummary** | R-109 | Projection | Read/Analytics | From TransactionExecuted, PriceUpdated events |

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

Kiến trúc cuối cùng của Investment Portfolio System:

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
