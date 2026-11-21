# ALGO-003 — getPortfolioAllocations

**Service:** PortfolioService
**File:** domain/service/ALGO-003_get-portfolio-allocations.md
**Screen:** PFL-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | Portfolio list / URL | required |
| groupBy | 'sector' \| 'assetClass' \| 'security' \| 'region' | Group selector | required |

## Output

```typescript
interface AllocationData {
    groups: AllocationGroup[];
    totalValue: number;
    maxDrift: number;               // max |actual - target| percentage
    rebalanceNeeded: boolean;
}

interface AllocationGroup {
    name: string;
    value: number;
    percentage: number;
    targetPercentage: number;
    drift: number;                 // actual - target (positive = overweight)
}

interface TargetAllocation {
    sector: string;
    targetPercentage: number;
}
```

## Algorithm

```
FUNCTION getPortfolioAllocations(input: AllocationRequest): AllocationData

1. LOAD portfolio holdings WHERE portfolioId

2. LOAD target allocation for portfolio:
   2a. Query target allocation table WHERE portfolioId
   2b. Build map: groupName → targetPercentage

3. COMPUTE totalValue:
   3a. totalValue = SUM(holding.marketValue for all holdings)
        + portfolio.cashBalance

4. GROUP holdings by input.groupBy:
   4a. IF groupBy = 'sector'      → group by holding.sector
   4b. IF groupBy = 'assetClass'  → group by security.assetClass
   4c. IF groupBy = 'security'    → group by holding.securityId
   4d. IF groupBy = 'region'      → group by security.region

5. FOR each group:
   5a. value = SUM(holding.marketValue in group)
   5b. percentage = (value / totalValue) * 100
   5c. targetPercentage = lookup from target map, or 0 if no target set
   5d. drift = percentage - targetPercentage

6. COMPUTE maxDrift = MAX(ABS(d.group.drift) for all groups)

7. DETERMINE rebalanceNeeded:
   7a. threshold = 5% (configurable)
   7b. rebalanceNeeded = (maxDrift > threshold)

8. SORT groups by percentage DESC

9. RETURN AllocationData
```

## Edge Cases

| Case | Handling |
|---|---|
| No holdings (cash only) | groups = [], totalValue = cash, rebalanceNeeded = false |
| No target allocation set | All targetPercentage = 0, drift = percentage |
| groupBy = 'security' with many holdings | Top 20 by percentage, remainder as "Others" |
| Portfolio value = 0 | Return empty result |

## Invariants

```
INV-001: Σ(groups.percentage) = 100 (within rounding)
INV-002: drift = percentage - targetPercentage
INV-003: rebalanceNeeded = (maxDrift > threshold)
INV-004: groups sorted by percentage DESC
```

## Data Lineage

```
Input:  PFL-001 → portfolioId, groupBy
Source: Portfolio holdings, target allocation table
Output: AllocationData → PFL-001 allocation chart + drift table
```

## Book Evidence Trace (validation only, no logic change) [CC-PFL-001-01]

- **Allocation weights Σ = 100%** (INV-001; group `percentage = value/totalValue`): matches Benninga Ch.8
  portfolio weight notation (weights sum to 1 over the N-asset universe; existing registry record
  `BR-02-benninga-ch08-Portfolio-002`). **MATCH.**
- **No formula logic changed** in this trace (evidence-gated, rule 2026-11-04, `CLAUDE.md` §2).
