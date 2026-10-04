# PFL-002c — Domain Design

**Screen:** PFL-002c — Positions Tab
**Bounded Context:** Portfolio Management (Supporting — Domain Service)
**Parent screen:** PFL-002/a (Portfolio Detail)
**Damodaran:** BC-14 (Portfolio NAV)

---

## Use Cases

### UC-PFL-006: View Positions
**Actor:** Investor
**Trigger:** Click "Positions" tab on PFL-002/a
**Postcondition:** Position list displayed with BC-14 calculations

#### Main Flow
1. Get `portfolioId` from PFL-002/a route
2. `GET /api/portfolios/{id}/positions`
3. For each position: calculate `market_value`, `cost_basis`, `unrealized_gain_loss`, `unrealized_gain_loss_percent`
4. Render table with sortable columns

### UC-PFL-006b: Filter Positions
**Trigger:** User types in symbol filter
**Flow:**
1. `GET /api/portfolios/{id}/positions?symbol={query}`
2. Re-render filtered positions

---

## BC-14 Position Calculations (Damodaran)

```typescript
interface PositionVM {
    securityId: string;
    symbol: string;
    name: string;
    quantity: number;
    averageCost: number;      // AVG_COST (BC-14)
    currentPrice: number;    // MarketData (BC-14)
    marketValue: number;     // qty × price (BC-14)
    costBasis: number;       // qty × avgCost (BC-14)
    unrealizedGainLoss: number;     // marketValue − costBasis (BC-14)
    unrealizedGainLossPercent: number; // gainLoss / costBasis × 100 (BC-14)
}
```

---

## API Contract

| Method | Resource                                 | DTO                    |
|--------|------------------------------------------|------------------------|
| GET    | `/api/portfolios/:id/positions`          | `PositionDTO[]`        |
| GET    | `/api/portfolios/:id/positions?symbol=`  | `PositionDTO[]`        |
| POST   | `/api/portfolios/:id/positions`          | `AddPositionDTO` → `PositionDTO` |
| PUT    | `/api/portfolios/:id/positions/:posId`  | `UpdatePositionDTO` → `PositionDTO` |
| DELETE | `/api/portfolios/:id/positions/:posId`  | void                   |

---

## Domain Events

| Event                    | Description                    |
|--------------------------|--------------------------------|
| `PositionAdded`         | New position added             |
| `PositionUpdated`       | Position edited               |
| `PositionRemoved`       | Position deleted              |
| `SecurityPriceUpdated`  | Market price changed (recalc) |
