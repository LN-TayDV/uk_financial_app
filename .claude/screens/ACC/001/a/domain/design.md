# ACC-001 — Domain Design

> **Bounded Context**: Financial Decision Support (HOM sub-domain: Cash Flow & Liquidity Management)
> **Screen mapping**: HOM-001 (hub) → ACC-001 (analysis detail) for drill-down on cash flow movements.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                           |
|---------------------|---------------------------------------------------------------------------------|
| **Bounded Context** | Cash Flow & Liquidity Management (within Financial Decision Support)            |
| **Sub-domain**      | Cash Flow Analysis & Movement Tracking                                          |
| **Parent screen**   | HOM-001 (Decision Center — Hub)                                                 |
| **Child screen**    | ACC-001 (Analysis Detail) → ACC-002 (Flow Detail modal), ACC-003 (Export modal) |

---

## 2. Domain Events (consistent with HOM-001 LOCKED_V2 scenario)

| Event                 | Description                                 |
|-----------------------|---------------------------------------------|
| `CashPositionUpdated` | Cash balance changes (company ABC, Q3 2026) |
| `CashMovementCreated` | New cash flow movement (inflow/outflow)     |
| `BreachDetected`      | Liquidity drops below safety threshold      |
| `FlowCategoryChanged` | CashMovement.category reassigned            |

---

## 3. Core Domain Concepts

| Concept                    | Description                                | Consistent with HOM-001                  |
|----------------------------|--------------------------------------------|------------------------------------------|
| **Cash Movement**          | Individual cash inflow/outflow entry       | `CF-001` (Operating/Investing/Financing) |
| **Cash Flow Statement**    | Aggregated movements grouped by category   | `CF dashboard`                           |
| **Cash Position Snapshot** | Point-in-time liquidity state              | `CashPosition.liquidityAmount`           |
| **Flow Category**          | Operating / Investing / Financing (CF-001) | `CF-001`                                 |
| **Breach Period**          | Time window where liquidity < threshold    | `CashShortfall.breachDate`               |

---

## 7. Domain State (consistent with LOCKED_V2)

**Scenario**: Company ABC, Q3 2026 — cash shortfall forecast (locked scenario v2)

| Date       | Flow Type | Category  | Amount (tỷ) | Cumulative | Status    |
|------------|-----------|-----------|-------------|------------|-----------|
| 2026-07-01 | INFLOW    | Operating | 45.0        | 145.2      | PENDING   |
| 2026-07-15 | OUTFLOW   | Operating | 38.0        | 107.2      | COMPLETED |
| 2026-08-05 | OUTFLOW   | Investing | 12.5        | 94.7       | PENDING   |
| 2026-08-20 | INFLOW    | Financing | 22.0        | 116.7      | PENDING   |
| 2026-08-25 | OUTFLOW   | Operating | 8.3         | 108.4      | PENDING   |
| 2026-09-01 | OUTFLOW   | Operating | 15.0        | 93.4       | PENDING   |
| 2026-09-15 | INFLOW    | Operating | 35.0        | 128.4      | PENDING   |
| 2026-09-25 | OUTFLOW   | Investing | 10.0        | 118.4      | PENDING   |
| 2026-09-30 | OUTFLOW   | Operating | 2.3         | 116.1      | BREACH    |

**Breach date**: 2026-08-25 (Cumulative drops below 120t threshold) — consistent with `CashShortfall.breachDate`

---

## 8. Domain Service

```typescript
class CashFlowAnalysisService {
    /** HOM-001 → ACC-001: Drill-down to flow detail */
    getCashFlowMovements(query: CashFlowRequest): CashFlowResponse;

    /** ACC-001: View category breakdown */
    getCategoryAnalysis(query: CashFlowRequest): CategoryBreakdownVM;

    /** ACC-001: Export flow */
    exportCashFlow(query: CashFlowRequest): ExportPayload;

    /** ACC-001: Update flow category */
    updateFlowCategory(movementId: string, category: FlowCategory): void;
}
```

---

## 9. Data lineage (HOM-001 → ACC-001 → LOCKED_V2)

```
HOM-001: CashTrendVO → analytical result → chart line
         ↓ (drill-down)
ACC-001: CashFlowStatement → movement entries → table rows
         ↓
LOCKED_V2: CashFlow[] (locked, read-only) → no edit category
```

### Mapping consistency

| HOM-001 field              | ACC-001 field                             | Data source                         |
|----------------------------|-------------------------------------------|-------------------------------------|
| `cashTrend.portfolio[i]`   | `cashMovements[i].cumulativeAmount`       | Same CashPosition aggregate Q3 2026 |
| `cashShortfall.breachDate` | `breachDate` (markLine → table highlight) | Same safety threshold (120t)        |
