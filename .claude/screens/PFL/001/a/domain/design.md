# PFL-001 — Domain Design

**Screen:** PFL-001 — Danh sách danh mục đầu tư
**Bounded Context:** Portfolio Management (Supporting — Domain Service)
**Source:** Damodaran BC-14 (Portfolio NAV), Damodaran BC-15 (Performance)

---

## Ubiquitous Language

| Term               | Definition                                          | Source |
|--------------------|-----------------------------------------------------|--------|
| `Portfolio`         | Tập hợp positions đầu tư, aggregate root          | §8A R-103 |
| `Portfolio NAV`     | Net Asset Value = Σ(qty × price) + cash            | Damodaran BC-14 |
| `Unrealized Gain`   | NAV − CostBasis — lãi/lỗ chưa thực hiện          | Damodaran BC-14 |
| `CostBasis`         | Tổng giá mua = Σ(qty × avgCost)                   | Damodaran BC-14 |
| `PortfolioStatus`    | ACTIVE / INACTIVE / ARCHIVED                       | §8A R-103 |
| `Position`          | Số lượng chứng khoán đang nắm giữ (synonym: Holding) | §8A: UI vocabulary, NOT verified Entity |
| `PerformanceMetrics` | Multi-metric projection: return, risk, Sharpe, Alpha, Beta | Damodaran BC-15 |

---

## Aggregate

```
Portfolio (Aggregate Root)
  ├── Value Objects: Money, PortfolioStatus
  ├── References: Security (lookup only, FK)
  └── Calculation Results: Portfolio NAV, Unrealized Gain (from Position[])
```

**Aggregate boundary:** Portfolio enforces invariants (total = Σpositions + cash, allocation limits).
**Invariants:**
1. `totalValue = Σ(positions.marketValue) + cash`
2. `allocation[security] ≤ maxAllocation%` (target allocation)

---

## Calculation Formulas (Damodaran BC-14)

| Formula | Definition | Damodaran Ref |
|---------|-----------|---------------|
| `marketValue = quantity × currentPrice` | Position market value | BC-14 |
| `costBasis = quantity × averageCost` | Position cost basis | BC-14 |
| `unrealizedGain = marketValue − costBasis` | Unrealized P&L | BC-14 |
| `unrealizedGainPercent = unrealizedGain / costBasis × 100` | Unrealized % | BC-14 |
| `totalNAV = Σ(positions.marketValue) + cash` | Portfolio NAV | BC-14 |
| `totalUnrealized = totalNAV − totalCostBasis` | Total P&L | BC-14 |

---

## Analytics (Damodaran BC-15)

PFL-001 consumes `PortfolioAggregateDTO` which aggregates all portfolios. Each portfolio's
performance metrics come from `PerformanceMetricsDTO` (BC-15).

| Metric | Source | Damodaran Ref |
|--------|--------|---------------|
| `Portfolio NAV` | `fn-formula.py` PORTFOLIO_NAV | BC-14 |
| `Unrealized Gain` | NAV − CostBasis | BC-14 |
| `Total Return` | (End − Begin − Div) / Begin | BC-15 |
| `Alpha` | Portfolio Return − (Rf + β × ERP) | BC-15 / fn-formula #Alpha |
| `Beta (β)` | Cov(portfolio, market) / Var(market) | BC-15 / fn-formula #Beta |
| `Sharpe Ratio` | (Return − Rf) / σ | BC-15 / fn-formula #Sharpe |
| `Volatility (σ)` | StdDev(daily returns) × √252 | BC-15 / fn-formula #Volatility |

---

## Domain Events

| Event | Trigger | Payload |
|-------|---------|---------|
| `PortfolioCreated` | POST /api/portfolios | `{ portfolioId, name, currency, createdBy }` |
| `PortfolioDeleted` | DELETE /api/portfolios/:id | `{ portfolioId }` |

**Note:** Position-level events (`PositionAdded`, `PositionUpdated`) belong to PFL-002 domain.

---

## API Contract

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/api/portfolios` | `PortfolioDTO[]` |
| GET | `/api/portfolios/summary` | `PortfolioAggregateDTO` |
| POST | `/api/portfolios` | `CreatePortfolioDTO` → `PortfolioDTO` |

### Request DTO — `CreatePortfolioDTO`

```typescript
interface CreatePortfolioDTO {
    name: string;           // required, 1–255 chars
    description?: string;
    currency: 'VND' | 'USD'; // required, default 'VND'
}
```

### Result DTO — `PortfolioAggregateDTO`

```typescript
interface PortfolioAggregateDTO {
    totalValue: Money;           // Portfolio NAV
    totalCost: Money;             // Cost Basis
    totalGainLoss: Money;        // Unrealized
    totalGainLossPercent: number; // %
    portfolioCount: number;       // Active count
    pendingOrderCount: number;    // ORD domain
}
```

---

## Open Questions

| # | Question | Owner | Status |
|---|-----------|--------|--------|
| 1 | `Holding` vs `Position` — same concept? | uk-business | OPEN — §8A R-102: do not promote until evidence |
| 2 | Cash balance part of Portfolio NAV? | domain | YES — included in totalNAV |
| 3 | Performance aggregation across portfolios? | analytics | SINGLE portfolio only; cross-portfolio in ANL |
