# ALGO-ANL-002 — getAllocation

**Service:** AnalyticsService
**File:** domain/service/ALGO-ANL-002_get-allocation.md
**Screen:** ANL-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down / URL | required, UUID format |
| groupBy | 'sector' \| 'asset_class' \| 'security' | allocCategory filter | default 'sector' |

## Output

```typescript
interface AllocationMetrics {
    portfolioId: string;
    totalValue: number;         // Total portfolio market value (currency)
    bySector: AllocationSegment[];
    byAssetClass: AllocationSegment[];
    bySecurity: AllocationSegment[];
    totalDrift: number;         // Sum of absolute drifts
    maxDrift: number;           // Maximum |drift| across all segments
    rebalanceNeeded: boolean;    // true if max |drift| > 5%
}

interface AllocationSegment {
    category: string;           // Sector / asset class / security name
    value: number;             // Absolute value in currency
    percentage: number;         // % of total portfolio
    targetPercentage: number;    // Target % from policy
    drift: number;              // currentPct - targetPct
}
```

## Algorithm

```
FUNCTION getAllocation(input: AllocationRequest): AllocationMetrics

1. LOAD portfolio aggregate from PFL domain
   WHERE portfolioId = input.portfolioId
   ASSERT portfolio exists, ELSE throw NOT_FOUND

2. LOAD holdings with market values:
   FOR each holding IN portfolio.holdings:
       price = getSecurityPrice(holding.securityId, today)
       marketValue = holding.quantity * price
       GET security.sector FROM SEC domain
       GET security.assetClass FROM SEC domain

3. COMPUTE totalValue:
   totalValue = SUM(holding.marketValue FOR all holdings)
   ASSERT totalValue > 0, ELSE return zero metrics

4. COMPUTE bySecurity allocation:
   4a. FOR each holding:
         category = holding.securityName
         value = holding.marketValue
         percentage = (value / totalValue) * 100
         targetPercentage = GET targetWeight from portfolio policy (default 0)
         drift = percentage - targetPercentage
   4b. bySecurity = sorted list, descending by value

5. COMPUTE byAssetClass allocation:
   5a. GROUP holdings BY security.assetClass
   5b. FOR each group:
         value = SUM(holding.marketValue FOR group)
         percentage = (value / totalValue) * 100
         targetPercentage = GET assetClassTarget[assetClass] (default 0)
         drift = percentage - targetPercentage
   5c. byAssetClass = sorted list, descending by value

6. COMPUTE bySector allocation:
   6a. GROUP holdings BY security.sector
   6b. FOR each group:
         value = SUM(holding.marketValue FOR group)
         percentage = (value / totalValue) * 100
         targetPercentage = GET sectorTarget[sector] (default 0)
         drift = percentage - targetPercentage
   6c. bySector = sorted list, descending by value

7. COMPUTE aggregates (BR-ANL-007, BR-ANL-008):
   7a. totalDrift = SUM(ABS(drift) FOR all segments in bySector)
   7b. maxDrift = MAX(ABS(drift) FOR all segments in bySector)
   7c. rebalanceNeeded = (maxDrift > 5.0)  // configurable threshold

8. RETURN AllocationMetrics
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty portfolio (no holdings) | totalValue = 0, all arrays = [], totalDrift = 0, maxDrift = 0, rebalanceNeeded = false |
| No target weights defined | targetPercentage = 0 for all segments, drift = percentage, rebalanceNever |
| Single security portfolio | bySector / byAssetClass may have 1 segment at 100% |
| Security with missing sector/assetClass | Assign to "Unclassified" category |
| Zero totalValue | Return zero metrics, no drift computation |
| groupBy not supported | Default to 'sector' |

## Invariants

```
INV-001: totalValue = SUM(segment.value) for bySecurity  (always)
INV-002: SUM(segment.percentage) for bySecurity = 100 (within rounding)
INV-003: totalDrift >= maxDrift  (always)
INV-004: rebalanceNeeded = true  ⇔  maxDrift > 5%
INV-005: drift = percentage - targetPercentage  (always, BR-ANL-007)
```

## Data Lineage

```
Input:  PFL-001 → portfolioId, holdings
        SEC domain → security.sector, security.assetClass, security.price
Output: AllocationMetrics → ANL-001 Allocation tab + Rebalance tab
```
