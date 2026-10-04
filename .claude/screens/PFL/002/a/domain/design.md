# PFL-002 — Domain Design

**Screen:** PFL-002 — Chi tiết danh mục đầu tư
**Bounded Context:** Portfolio Management (Supporting — Domain Service)
**Source:** Damodaran BC-14 (Portfolio NAV) · BC-15 (Performance Analytics)

---

## Ubiquitous Language

| Term | Definition | Source |
|------|-----------|--------|
| `Portfolio` | Aggregate root — tập hợp positions + cash | §8A R-103/R-104 |
| `Position` | Số lượng chứng khoán đang nắm giữ (synonym: Holding) | §8A: NOT verified Entity, UI vocabulary |
| `Transaction` | Giao dịch mua/bán/cổ tức/lệ phí | §8A R-103 |
| `Portfolio NAV` | Net Asset Value = Σ(qty × price) + cash | Damodaran BC-14 |
| `CostBasis` | Tổng giá mua = Σ(qty × avgCost) | Damodaran BC-14 |
| `UnrealizedGain` | NAV − CostBasis — lãi/lỗ chưa thực hiện | Damodaran BC-14 |
| `AverageCost` | Giá mua trung bình = Σ(lot_qty × lot_price) / Σlot_qty | fn-formula #AVG_COST |
| `XIRR` | Internal rate of return given cash flows | fn-formula #XIRR |
| `CAGR` | Compound annual growth rate | fn-formula #CAGR |
| `TWR` | Time-weighted return | fn-formula #TWR |
| `Alpha (α)` | Excess return vs CAPM benchmark | Damodaran BC-15 |
| `Beta (β)` | Portfolio covariance vs market | Damodaran BC-15 |
| `Sharpe Ratio` | (Return − Rf) / σ | Damodaran BC-15 |
| `Volatility (σ)` | Annualized stddev of returns | Damodaran BC-15 |
| `MaxDrawdown` | Largest peak-to-trough decline | Damodaran BC-15 |

---

## Value Objects

```typescript
// §8A R-103 — immutable, identified by values

interface Money {
    amount: number;
    currency: 'VND' | 'USD';
}

type PortfolioStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

type TransactionType = 'BUY' | 'SELL' | 'DIVIDEND' | 'FEE' | 'DEPOSIT' | 'WITHDRAW';

type TransactionStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
```

---

## Entities

### Portfolio (Aggregate Root — §8A R-103/R-104)

```typescript
interface Portfolio {
    id: string;                    // UUID — aggregate identity
    userId: string;              // Owner
    name: string;                // 1–255 chars
    description?: string;
    currency: 'VND' | 'USD';
    status: PortfolioStatus;
    cashBalance: Money;           // Cash component of NAV
    createdAt: string;           // ISO datetime
    updatedAt: string;           // ISO datetime
}
```

### Position Entity (§8A R-103 — WARNING: NOT verified)

```typescript
// ⚠️ §8A: Position = UI/business vocabulary, NOT verified Entity
// Holding and Position are synonyms per §8A Q2

interface Position {
    id: string;                  // UUID
    portfolioId: string;          // FK → Portfolio
    securityId: string;         // FK → Security (lookup)
    quantity: number;            // Shares owned > 0
    averageCost: number;        // Average cost per share (AVG_COST formula)
    currentPrice: number;        // Latest market price
    createdAt: string;
    updatedAt: string;
}
```

### Transaction Entity (§8A R-103/R-107)

```typescript
interface Transaction {
    id: string;
    portfolioId: string;         // FK → Portfolio
    securityId: string;         // FK → Security
    orderId?: string;           // FK → Order
    type: TransactionType;       // BUY / SELL / DIVIDEND / FEE / DEPOSIT / WITHDRAW
    quantity: number;           // Shares for BUY/SELL
    price: number;             // Execution price per share
    amount: number;            // quantity × price (always positive)
    fee: number;               // Transaction fee
    status: TransactionStatus;
    executedAt: string;         // ISO datetime
    createdAt: string;
}
```

---

## Aggregate

```
Portfolio (Aggregate Root)
  ├─ references → Security (lookup, no lifecycle ownership)
  ├─ contains → Position[]   (children, persisted via Transaction)
  └─ produces → Transaction[] (event log of executions)
```

**Invariants enforced by Portfolio aggregate:**
1. `totalValue = Σ(positions.marketValue) + cashBalance`
2. `allocation[security] ≤ maxAllocationPercent` (target allocation)
3. Position quantity changes only via Transaction execution

---

## Calculation Formulas

### Position-Level Calculations (BC-14)

| Field | Formula | Unit | Damodaran Ref |
|-------|---------|------|--------------|
| `marketValue` | `quantity × currentPrice` | VND | BC-14 |
| `costBasis` | `quantity × averageCost` | VND | BC-14 |
| `unrealizedGain` | `marketValue − costBasis` | VND | BC-14 |
| `unrealizedGainPercent` | `(unrealizedGain / costBasis) × 100` | % | BC-14 |

### AverageCost (AVG_COST) — fn-formula

```
avgCost = Σ(lot_quantity × lot_price) / Σlot_quantity

For FIFO liquidation:
  avgCost at disposal = Σ(lot_qty × lot_price for lots used) / lots_used_qty
```

Source: `fn-formula.md` #AVG_COST · `formula_catalog.py` entries for lot-costing.

### Portfolio-Level Calculations (BC-14)

| Field | Formula | Unit | Damodaran Ref |
|-------|---------|------|--------------|
| `totalValue` (NAV) | `Σ(positions.marketValue) + cashBalance` | VND | BC-14 |
| `totalCostBasis` | `Σ(positions.costBasis)` | VND | BC-14 |
| `totalUnrealizedGain` | `totalValue − totalCostBasis` | VND | BC-14 |
| `totalUnrealizedGainPercent` | `(totalUnrealizedGain / totalCostBasis) × 100` | % | BC-14 |

### Performance Calculations (BC-15 — fn-formula)

#### Returns

| Metric | Formula | Damodaran Ref | fn-formula # |
|--------|---------|--------------|-------------|
| `totalReturn` | `(EndNAV − BeginNAV − CumulativeDividends) / BeginNAV × 100` | BC-15 | — |
| `ytdReturn` | `(CurrentNAV − YearStartNAV) / YearStartNAV × 100` | BC-15 | — |
| `year1Return` | `(CurrentNAV − NAV_1Y_ago) / NAV_1Y_ago × 100` | BC-15 | — |
| `year3Cagr` | `(CurrentNAV / NAV_3Y_ago)^(1/3) − 1` | BC-15 | #CAGR |
| `totalReturnXirr` | XIRR(all cash flows, current NAV) | BC-15 | #XIRR |
| `twr` | Π(1 + period_return) − 1 | BC-15 | #TWR |

#### CAPM Metrics (BC-15)

| Metric | Formula | Damodaran Ref | fn-formula # |
|--------|---------|--------------|-------------|
| `alpha (α)` | `PortfolioReturn − (Rf + β_portfolio × ERP)` | BC-15 | #Alpha |
| `beta (β)` | `Cov(portfolio_returns, market_returns) / Var(market_returns)` | BC-15 | #Beta |
| `Rf` | Risk-free rate (Viet Government Bond yield) | BC-15 | — |
| `ERP` | Equity Risk Premium (Damodaran VN default spread) | BC-15 | — |

#### Risk Metrics (BC-15)

| Metric | Formula | Damodaran Ref | fn-formula # |
|--------|---------|--------------|-------------|
| `volatility (σ)` | `StdDev(daily_returns) × √252` | BC-15 | #Volatility |
| `sharpeRatio` | `(PortfolioReturn − Rf) / σ` | BC-15 | #Sharpe |
| `maxDrawdown` | `max((peak − trough) / peak)` over all periods | BC-15 | #MaxDrawdown |
| `var95` | Value-at-Risk 95% — parametric | BC-15 | #VaR |

---

## Business Rules

| Rule ID | Condition | Action | Rationale |
|---------|-----------|--------|-----------|
| BR-PFL-01 | Position.quantity ≤ 0 | Reject — error | Must own positive shares |
| BR-PFL-02 | Position.averageCost ≤ 0 | Reject — error | Cost must be positive |
| BR-PFL-03 | Portfolio.status = ARCHIVED | Reject new Position | Closed portfolio |
| BR-PFL-04 | SELL quantity > Position.quantity | Reject — error | Cannot sell more than owned |
| BR-PFL-05 | Portfolio.totalValue changes | Emit `PortfolioValuationUpdated` | NAV change affects reporting |
| BR-PFL-06 | SELL executed | Recalculate averageCost | FIFO/lot-based cost adjustment |
| BR-PFL-07 | `Beta` calculation: market_returns variance = 0 | Return null | Cannot compute beta with flat market |

---

## Domain Events

| Event | Trigger | Payload |
|-------|---------|---------|
| `PortfolioCreated` | POST /api/portfolios | `{ portfolioId, name, currency, createdBy }` |
| `PortfolioDeleted` | DELETE /api/portfolios/:id | `{ portfolioId }` |
| `PortfolioUpdated` | PUT /api/portfolios/:id | `{ portfolioId, changedFields[] }` |
| `PositionAdded` | Transaction BUY executed | `{ portfolioId, positionId, securityId, quantity, price }` |
| `PositionReduced` | Transaction SELL executed | `{ portfolioId, positionId, quantityReduced, avgCostNew }` |
| `TransactionExecuted` | Trade order filled | `{ transactionId, portfolioId, type, securityId, quantity, price }` |
| `PortfolioValuationUpdated` | NAV recalculated | `{ portfolioId, navOld, navNew }` |

---

## Domain Services

```typescript
class PortfolioService {
    getPortfolio(id: string): Portfolio;
    getPositions(portfolioId: string): Position[];
    getTransactions(portfolioId: string, filters?: TransactionFilters): Transaction[];
    getPerformanceMetrics(portfolioId: string): PerformanceMetrics;
    calculatePortfolioNAV(portfolioId: string): Money;
}

class PositionService {
    addPosition(portfolioId: string, data: PositionInput): Position;
    updatePosition(portfolioId: string, positionId: string, data: PositionUpdate): Position;
    removePosition(portfolioId: string, positionId: string): void;
}

class PerformanceAnalyticsService {
    calculateReturns(portfolioId: string, periods: Period[]): ReturnSeries;
    calculateRiskMetrics(portfolioId: string): RiskMetrics;
    calculateCAPMMetrics(portfolioId: string): CAPMMetrics;
    calculateAllocations(portfolioId: string): AllocationResult;
}
```

---

## API Contract

### GET /api/portfolios/:id/performance → `PerformanceMetricsDTO`

```typescript
interface PerformanceMetricsDTO {
    // Returns
    totalReturn: number;           // %
    totalReturnPercent: number;   // decimal %
    ytdReturn: number;           // %
    ytdReturnPercent: number;     // decimal %
    year1Return: number;          // %
    year1ReturnPercent: number;    // decimal %
    year3Cagr: number;            // CAGR % (fn-formula #CAGR)

    // CAPM
    alpha: number;               // excess return % (fn-formula #Alpha)
    beta: number;                // portfolio beta (fn-formula #Beta)
    riskFreeRate: number;        // Rf %
    equityRiskPremium: number;   // ERP %

    // Risk
    volatility: number;           // annualized σ % (fn-formula #Volatility)
    sharpeRatio: number;        // (Return − Rf) / σ (fn-formula #Sharpe)
    maxDrawdown: number;        // peak-to-trough % (fn-formula #MaxDrawdown)
    var95: number;              // VaR 95% (fn-formula #VaR)

    // Context
    asOfDate: string;           // ISO date of calculation
    benchmarkReturn?: number;   // vs VN-Index for comparison
    calculationSource: 'fn-formula'; // Provenance
}
```

---

## Boundary

Portfolio Management là **Supporting subdomain**:
- Nó không tự tính portfolio value — nó truy vấn từ positions × prices
- NAV calculation = projection (R-109) từ Position + MarketData
- Performance metrics = analytics result (R-111) từ NAV time-series
- Không có aggregate khác phụ thuộc Portfolio

**Consumer của Portfolio:**
- HOM-001 (Dashboard — portfolio summary KPIs)
- ANL-001 (Portfolio analytics workspace)
- PFL-002 (Chi tiết — chính nó)
- All PDF exports (header với NAV)

---

## Open Questions

| # | Question | Owner | Status |
|---|----------|--------|--------|
| 1 | AverageCost dùng FIFO hay weighted average? | user | OPEN — affects BR-PFL-06 |
| 2 | VaR method: parametric, historical, or Monte Carlo? | user | OPEN — fn-formula #VaR supports all 3 |
| 3 | Market benchmark: VN-Index or custom? | user | OPEN — affects benchmarkReturn |
| 4 | Cash balance included in NAV calculation? | domain | YES — included per BC-14 |
