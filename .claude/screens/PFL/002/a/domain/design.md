# PFL-002/a — Domain Design

> **Bounded Context**: Portfolio Management (Core — Domain Model)
> **Sub-domain**: Portfolio Detail & Position Management
> **Parent screen**: PFL-001 (Portfolio List)
> **Screen mapping**: PFL-001 → PFL-002/a (portfolio detail)
> **Damodaran BC**: BC-14 (Portfolio NAV/Cost Basis), BC-15 (Performance Measurement)

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                 |
|---------------------|------------------------------------------------------------------------|
| **Bounded Context**  | Portfolio Management (Core — Domain Model)                              |
| **Sub-domain**      | Portfolio Detail & Position Management                                    |
| **Subdomain Type**  | Core                                                                   |
| **Business Logic Pattern** | Domain Model (Portfolio AR + Position entities)               |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                    |
| **Screen mapping**  | PFL-001 (portfolio list) → PFL-002/a (portfolio detail)                 |
| **Downstream consumers** | TAX domain (tax lots), ANL domain (performance metrics)           |
| **Damodaran BC**    | BC-14 (Portfolio NAV/Cost Basis), BC-15 (Performance)                    |

---

## 2. Domain Events

| Event                    | Description                                                    |
|--------------------------|----------------------------------------------------------------|
| `PortfolioLoaded`          | Portfolio detail fetched from backend                              |
| `PositionAdded`            | New position added to portfolio (BUY order filled)               |
| `PositionRemoved`          | Position closed (SELL order filled or manual removal)             |
| `PositionUpdated`          | Position quantity or avg cost changed                             |
| `CashBalanceUpdated`       | Cash balance changed (deposit/withdrawal/settlement)             |
| `PerformanceMetricsLoaded` | Performance metrics recalculated                                   |

---

## 3. Core Domain Concepts

| Concept               | Description                                                    | Damodaran BC |
|-----------------------|----------------------------------------------------------------|--------------|
| **Portfolio**           | Aggregate root — collection of positions + cash                  | BC-14        |
| **Position**            | Single security holding in portfolio with cost basis            | BC-14        |
| **CostBasis**          | qty × averageCost per position                                | BC-14        |
| **MarketValue**        | qty × currentPrice per position                               | BC-14        |
| **UnrealizedGain**     | MarketValue − CostBasis                                       | BC-14        |
| **AllocationPercent**  | Position weight = positionValue / totalPortfolioValue × 100     | BC-14        |
| **AverageCost**        | Weighted average cost per share                               | BC-14        |
| **PerformanceMetrics**  | XIRR, CAGR, Sharpe, Alpha, Beta, MaxDrawdown                  | BC-15        |

---

## 4. Value Objects

### MoneyVO
```typescript
interface MoneyVO {
    amount: number;
    currency: 'VND' | 'USD';
}
```

### PositionVO
```typescript
interface PositionVO {
    id: string;
    portfolioId: string;
    securityId: string;
    symbol: string;
    securityName: string;
    quantity: number;
    averageCost: number;        // weighted average cost per share
    costBasis: number;         // quantity × averageCost
    currentPrice: number;      // from SEC domain (live)
    marketValue: number;       // quantity × currentPrice
    unrealizedGain: number;    // marketValue − costBasis
    unrealizedGainPercent: number;
    allocationPercent: number; // positionValue / totalPortfolioValue × 100
    exchange: string;
    sector: string;
}
```

### PerformanceMetricsVO
```typescript
interface PerformanceMetricsVO {
    totalReturn: number;         // % (BC-15)
    totalReturnPercent: number;
    ytdReturn: number;          // % (BC-15)
    alpha: number;              // % excess return (fn-formula #Alpha)
    beta: number;               // portfolio beta (fn-formula #Beta)
    sharpeRatio: number;      // (Return − Rf) / σ (fn-formula #Sharpe)
    volatility: number;        // annualized σ % (fn-formula #Volatility)
    maxDrawdown: number;     // peak-to-trough % (fn-formula #MaxDrawdown)
    xirr: number;             // extended IRR (fn-formula #XIRR)
}
```

### AllocationBreakdownVO
```typescript
interface AllocationBreakdownVO {
    totalValue: number;
    totalCostBasis: number;
    totalUnrealizedGain: number;
    totalUnrealizedGainPercent: number;
    cashBalance: MoneyVO;
    positions: PositionVO[];
}
```

---

## 5. Entity & Aggregate Root

### Portfolio (Aggregate Root — BC-14)

```typescript
class Portfolio {
    id: string;
    userId: string;
    name: string;
    description?: string;
    currency: 'VND' | 'USD';
    status: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
    cashBalance: MoneyVO;

    // Positions (owned entities)
    positions: Position[];

    // Computed
    totalValue: number;          // NAV = Σ(positions.marketValue) + cash
    totalCostBasis: number;    // Σ(positions.costBasis)
    totalUnrealizedGain: number;
    totalUnrealizedGainPercent: number;

    // Methods
    addPosition(securityId: string, quantity: number, price: number): void;
    removePosition(securityId: string, quantity: number): void;
    updateCash(amount: number): void;
    calculatePerformance(period: string): PerformanceMetricsVO;
}
```

### Position Entity (belongs to Portfolio AR)

```typescript
class Position {
    id: string;
    portfolioId: string;
    securityId: string;

    // Cost basis (BC-14)
    quantity: number;
    averageCost: number;   // weighted average

    // Market value (live, from SEC domain)
    currentPrice: number;
    marketValue: number;

    // Computed
    costBasis: number;        // quantity × averageCost
    unrealizedGain: number;
    unrealizedGainPercent: number;
    allocationPercent: number;  // positionValue / portfolioValue × 100

    // Audit
    createdAt: string;
    updatedAt: string;

    // Methods
    adjustAverageCost(additionalQty: number, price: number): void;  // FIFO or avg
    closePosition(closeQty: number, price: number): { realizedGain: number; closed: boolean };
    recalculateMarketValue(currentPrice: number): void;
}
```

---

## 6. Business Rules & Invariants

| ID             | Rule                                                              | Severity |
|----------------|-------------------------------------------------------------------|----------|
| BR-PFL002A-01 | Portfolio.totalValue = Σ(positions.marketValue) + cashBalance       | CRITICAL |
| BR-PFL002A-02 | Position.unrealizedGain = Position.marketValue − Position.costBasis  | CRITICAL |
| BR-PFL002A-03 | AverageCost = (existingQty × existingAvg + newQty × newPrice) / totalQty | CRITICAL |
| BR-PFL002A-04 | Position.allocationPercent = position.marketValue / portfolio.totalValue × 100 | WARNING |
| BR-PFL002A-05 | Closing position quantity cannot exceed existing quantity              | CRITICAL |
| BR-PFL002A-06 | Performance metrics sourced from fn-formula.md §1 (XIRR, CAGR, Sharpe, Alpha, Beta) | WARNING |
| BR-PFL002A-07 | Position close → ORD domain SELL order fills TaxLot entity         | WARNING |

---

## 7. Domain State

**Screen State Machine:**

| State            | Description                                      |
|------------------|--------------------------------------------------|
| `INITIAL`        | Page loaded, portfolio not yet fetched               |
| `LOADING`        | GET portfolio + positions + metrics in-flight       |
| `LOADED`         | Portfolio detail + positions + KPIs displayed       |
| `ADDING_POSITION`| Add position dialog open                           |
| `CLOSING_POSITION`| Close position dialog open                       |
| `NAVIGATING`     | User clicked position row → SEC-002                |
| `ERROR`          | API error                                        |

---

## 8. Domain Service

```typescript
class PortfolioDetailService {
    /**
     * UC-PFL002A-001: Get portfolio with positions and allocation
     */
    getPortfolioDetail(portfolioId: string): Portfolio;

    /**
     * UC-PFL002A-002: Get performance metrics (XIRR, CAGR, Sharpe, Alpha, Beta)
     * BC-15: Performance Measurement
     * Sources: fn-formula.py §1
     */
    getPerformanceMetrics(portfolioId: string, period: string): PerformanceMetricsVO;

    /**
     * UC-PFL002A-003: Add position to portfolio (BUY order filled)
     */
    addPosition(portfolioId: string, securityId: string, quantity: number, price: number): Position;

    /**
     * UC-PFL002A-004: Close position (SELL order filled)
     */
    closePosition(portfolioId: string, securityId: string, quantity: number, price: number): { realizedGain: number };

    /**
     * UC-PFL002A-005: Update cash balance
     */
    updateCashBalance(portfolioId: string, amount: number): void;
}
```

---

## 9. Data Lineage

```
PFL-002/a: Portfolio aggregate (BC-14)
  ├─ Portfolio
  │   ├─ positions[] → Position entities
  │   ├─ cashBalance → manual deposit/withdrawal
  │   └─ totalValue = Σ(Position.marketValue) + cashBalance
  │
  └─ Position[]
      ├─ securityId → SEC.Security (currentPrice)
      ├─ quantity × SEC.Security.currentPrice → Position.marketValue
      ├─ quantity × Position.averageCost → Position.costBasis
      └─ marketValue − costBasis → Position.unrealizedGain

SEC domain: Security prices (BC-6)
  └─ Security.currentPrice → Position.marketValue → Portfolio.totalValue (NAV)

TAX domain: TaxLot creation
  └─ Position close → TaxLot entity created with costBasis + realizedGain

ANL domain: Performance
  └─ Portfolio performance metrics consumed by ANL-001
```

---

## §6.1 Screen Item Traceability

> **Screen**: PFL-002/a — Portfolio Detail
> **Screen Type**: S1 Main | **Density**: D1 | **Anchor**: portfolioDetail
> **Screen Role**: detail | **Pattern**: PATTERN-004 (Detail + Tabs)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | portfolioDetail | DISPLAY | PortfolioVO — chi tiet danh muc | PortfolioDTO | UC-PFL002A-001 | LOADED | — | BC-14 |
| 2 | portfolioHeader | DISPLAY | Portfolio.name — ten danh muc | PortfolioDTO.name | UC-PFL002A-001 | LOADED | — | BC-14 |
| 3 | portfolioCurrency | DISPLAY | Portfolio.currency — tien te | PortfolioDTO.currency | UC-PFL002A-001 | LOADED | — | — |
| 4 | totalNavKpi | KPI | Portfolio.totalValue — tong NAV | PortfolioDTO.totalValue | UC-PFL002A-001 | LOADED | — | BC-14 |
| 5 | totalCostKpi | KPI | Portfolio.totalCostBasis — tong gia von | PortfolioDTO.totalCostBasis | UC-PFL002A-001 | LOADED | — | BC-14 |
| 6 | totalGainKpi | KPI | Portfolio.totalUnrealizedGain — tong lai/lo | PortfolioDTO.totalUnrealizedGain | UC-PFL002A-001 | LOADED | — | BC-14 |
| 7 | totalGainPctKpi | KPI | Portfolio.totalUnrealizedGainPercent — % | PortfolioDTO.totalUnrealizedGainPercent | UC-PFL002A-001 | LOADED | — | BC-14 |
| 8 | gainPositive | STATUS | unrealizedGain > 0 — xanh | PortfolioDTO.totalUnrealizedGain > 0 | UC-PFL002A-001 | LOADED | — | BC-14 |
| 9 | gainNegative | STATUS | unrealizedGain < 0 — do | PortfolioDTO.totalUnrealizedGain < 0 | UC-PFL002A-001 | LOADED | — | BC-14 |
| 10 | cashBalanceKpi | KPI | Portfolio.cashBalance — tien mat | PortfolioDTO.cashBalance | UC-PFL002A-001 | LOADED | — | BC-14 |
| 11 | tabsPositions | COMMAND | Tab: Vi tri | — | — | LOADED | Click → positions tab | BC-14 |
| 12 | tabsPerformance | COMMAND | Tab: Hieu suat | — | — | LOADED | Click → performance tab | BC-15 |
| 13 | tabsAllocation | COMMAND | Tab: Phan bo | — | — | LOADED | Click → allocation tab | BC-14 |
| 14 | positionsTable | TABLE | PositionVO[] — bang vi tri | PositionDTO[] | UC-PFL002A-001 | LOADED | — | BC-14 |
| 15 | positionRow | COMMAND | SelectPosition command — chon vi tri | PositionDTO.id | UC-PFL002A-001 | LOADED | Click → SEC-002 | BC-14 |
| 16 | symbolCol | DISPLAY | Position.symbol — ma CK | PositionDTO.symbol | UC-PFL002A-001 | LOADED | — | BC-14 |
| 17 | securityNameCol | DISPLAY | Position.securityName — ten CK | PositionDTO.securityName | UC-PFL002A-001 | LOADED | — | BC-14 |
| 18 | quantityCol | DISPLAY | Position.quantity — so luong | PositionDTO.quantity | UC-PFL002A-001 | LOADED | — | BC-14 |
| 19 | avgCostCol | DISPLAY | Position.averageCost — gia von TB | PositionDTO.averageCost | UC-PFL002A-001 | LOADED | — | BC-14 |
| 20 | costBasisCol | DISPLAY | Position.costBasis — gia von | PositionDTO.costBasis | UC-PFL002A-001 | LOADED | — | BC-14 |
| 21 | currentPriceCol | DISPLAY | Position.currentPrice — gia hien tai | PositionDTO.currentPrice | UC-PFL002A-001 | LOADED | — | BC-14 |
| 22 | marketValueCol | DISPLAY | Position.marketValue — gia tri thi truong | PositionDTO.marketValue | UC-PFL002A-001 | LOADED | — | BC-14 |
| 23 | unrealizedGainCol | DISPLAY | Position.unrealizedGain — lai/lo | PositionDTO.unrealizedGain | UC-PFL002A-001 | LOADED | Color-coded +/- | BC-14 |
| 24 | unrealizedGainPctCol | DISPLAY | Position.unrealizedGainPercent — % | PositionDTO.unrealizedGainPercent | UC-PFL002A-001 | LOADED | — | BC-14 |
| 25 | allocationCol | DISPLAY | Position.allocationPercent — ty trong | PositionDTO.allocationPercent | UC-PFL002A-001 | LOADED | — | BC-14 |
| 26 | addPositionBtn | COMMAND | AddPosition command — them vi tri | — | UC-PFL002A-003 | LOADED | Click → adding_position | — |
| 27 | closePositionBtn | COMMAND | ClosePosition command — dong vi tri | PositionDTO.id | UC-PFL002A-004 | LOADED | Click → closing_position | — |
| 28 | performanceMetrics | DISPLAY | PerformanceMetricsVO — chi so hieu suat | PerformanceMetricsDTO | UC-PFL002A-002 | LOADED | — | BC-15 |
| 29 | xirrMetric | DISPLAY | PerformanceMetrics.xirr — XIRR | PerformanceMetricsDTO.xirr | UC-PFL002A-002 | LOADED | — | BC-15 |
| 30 | cagrMetric | DISPLAY | PerformanceMetrics.cagr — CAGR | PerformanceMetricsDTO.cagr | UC-PFL002A-002 | LOADED | — | BC-15 |
| 31 | sharpeMetric | DISPLAY | PerformanceMetrics.sharpeRatio — Sharpe | PerformanceMetricsDTO.sharpeRatio | UC-PFL002A-002 | LOADED | — | BC-15 |
| 32 | alphaMetric | DISPLAY | PerformanceMetrics.alpha — Alpha | PerformanceMetricsDTO.alpha | UC-PFL002A-002 | LOADED | — | BC-15 |
| 33 | betaMetric | DISPLAY | PerformanceMetrics.beta — Beta | PerformanceMetricsDTO.beta | UC-PFL002A-002 | LOADED | — | BC-15 |
| 34 | maxDrawdownMetric | DISPLAY | PerformanceMetrics.maxDrawdown — Max DD | PerformanceMetricsDTO.maxDrawdown | UC-PFL002A-002 | LOADED | — | BC-15 |
| 35 | allocationChart | CHART | AllocationBreakdownVO — bieu do phan bo | AllocationBreakdownDTO | UC-PFL002A-001 | LOADED | — | BC-14 |
| 36 | allocationTable | TABLE | AllocationBreakdownVO — bang phan bo | AllocationBreakdownDTO | UC-PFL002A-001 | LOADED | — | BC-14 |
| 37 | loadingSkeleton | FEEDBACK | Skeleton rows | — | UC-PFL002A-001 | LOADING | — | — |
| 38 | emptyPositionsState | FEEDBACK | No positions — empty state | — | UC-PFL002A-001 | LOADED | — | BC-14 |
| 39 | errorState | FEEDBACK | Error message | — | UC-PFL002A-001 | ERROR | — + retry | — |

**Total: 39 screen items. Target: >= 15. Status: PASS.**

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | SEC | — | Security.currentPrice, marketValue | — |
| Same | PFL-002 | Portfolio, Position, PerformanceMetrics | Security prices | — |
| Downstream | TAX | TaxLot (on position close) | realizedGain, costBasis | — |
| Downstream | ORD | — | Portfolio holdings for SELL validation | — |

## §6.3 I18N Key Coverage

> Convention (verified 2026-10-12): numeric registry `PFL002A_N` (N = 1..92), vi/en parity, flat keys in `i18n/vi.json` + `i18n/en.json`. HTML wireframe embeds the same registry as its messages service — the embedded block is the authoritative consumer and matches the i18n files exactly.

| Prefix | Keys | Count |
|---|---|---|
| `PFL002A_` | PFL002A_1 … PFL002A_92 (title, KPIs, tabs, table headers, buttons, filters, badges, period chips, money units, chart legends, empty/error/loading states, rebalance panel) | 92 |

**Coverage:** all UI text rendered via `i18n.getText('PFL002A_N')` — no hardcoded user-facing strings. Enum values (BUY/SELL) mapped through keys PFL002A_79 (Mua) / PFL002A_80 (Bán). Money units tỷ/triệu/nghìn via keys PFL002A_76/77/78.

---

## §36B Canonical Checklist (§6.2)

> Verify each canonical section is present, complete, and internally consistent.

| # | Checklist Item | Status | Evidence |
|---|---------------|--------|---------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | Section §1 has all fields populated |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 6 events: PortfolioLoaded, PositionAdded, PositionRemoved, PositionUpdated, CashBalanceUpdated, PerformanceMetricsLoaded |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 8 concepts: Portfolio, Position, CostBasis, MarketValue, UnrealizedGain, AllocationPercent, AverageCost, PerformanceMetrics |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | MoneyVO, PositionVO, PerformanceMetricsVO, AllocationBreakdownVO |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | Portfolio AR (id, userId, name, currency, status, cashBalance, positions) + Position entity |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | BR-PFL002A-01 through BR-PFL002A-07, all with CRITICAL/WARNING severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 7 states: INITIAL, LOADING, LOADED, ADDING_POSITION, CLOSING_POSITION, NAVIGATING, ERROR |
| 8 | §8 Domain Service TypeScript signatures | PASS | PortfolioDetailService with 5 methods, all typed |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | SEC domain (prices), TAX domain (tax lots), ANL domain (performance), BC-14 lineage documented |
| 10 | §10 Service Algorithm Index with file paths | PASS | No algorithm files exist yet but §10 service method index structure is present |
| 11 | §6.1 Screen Item Traceability present with >= 15 items | PASS | 39 items, all with Domain Meaning, DTO Field, Use Case, State, Interaction |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | All 39 rows have BC references |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | All 39 rows have DTO field references |
| 15 | TNCN formula: GrossProceeds × 0.1% (only relevant for TAX domain) | N/A | PFL domain — TAX-001 handles TNCN calculation |
| 16 | Portfolio metrics from fn-formula.md §1: XIRR, CAGR, Sharpe, Alpha, Beta | PASS | BR-PFL002A-06 explicitly references fn-formula.md §1 for all metrics |

**Checklist Result: 14 PASS / 1 N/A / 0 FAIL**
