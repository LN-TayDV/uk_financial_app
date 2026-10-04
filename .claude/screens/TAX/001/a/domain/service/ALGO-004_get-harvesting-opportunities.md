# ALGO-004 — getHarvestingOpportunities

**Service:** TaxService
**File:** domain/service/ALGO-004_get-harvesting-opportunities.md
**Screen:** TAX-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down | required |
| minLossPercent | number | filter threshold | default -30, range -100 to 0 |
| maxHarvestAmount | number \| null | cap on harvest | optional, VND amount |

## Output

```typescript
interface HarvestingOpportunitiesResponse {
    opportunities: {
        securityId: string;
        symbol: string;
        quantity: number;
        costBasis: number;
        marketValue: number;
        unrealizedLoss: number;    // costBasis - marketValue (positive)
        unrealizedLossPercent: number;
        holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
        holdingDays: number;
        daysToAnniversary: number; // 365 - holdingDays (days until long-term)
        currentPrice: number;
        taxSavingsPotential: number;  // unrealizedLoss × 0.002
        priority: number;           // lower = higher priority
        replacementCandidates: {
            securityId: string;
            symbol: string;
            sector: string;
            similarity: number;    // 0-1 score
        }[];
    }[];
    totalHarvestableLoss: number;
    estimatedTaxSavings: number;
    summary: {
        shortTermOpportunities: number;
        longTermOpportunities: number;
        totalOpportunities: number;
    };
}
```

## Algorithm

```
FUNCTION getHarvestingOpportunities(input: GetHarvestingOpportunitiesInput): HarvestingOpportunitiesResponse

1. LOAD open tax lots from TaxLotRepository:
   1a. WHERE portfolioId = input.portfolioId
     AND lotType = 'OPEN'
     AND quantity > 0

2. ENRICH with market data:
   2a. FETCH currentPrice from SEC domain for each securityId
   2b. marketValue = quantity × currentPrice
   2c. unrealizedLoss = costBasis - marketValue  // positive when at loss

3. FILTER by loss threshold:
   3a. unrealizedLossPercent = (unrealizedLoss / costBasis) × 100
   3b. KEEP lots WHERE unrealizedLossPercent <= input.minLossPercent
       (e.g., minLossPercent = -30 means keep losses >= 30%)

4. COMPUTE per-opportunity metrics:
   4a. holdingDays = TODAY - acquisitionDate
   4b. holdingTerm = (holdingDays >= 365) ? 'LONG_TERM' : 'SHORT_TERM'
   4c. daysToAnniversary = MAX(0, 365 - holdingDays)
   4d. taxSavingsPotential = unrealizedLoss × 0.002  // VAS §4.3

5. COMPUTE priority (lower = higher priority):
   5a. IF holdingTerm = 'SHORT_TERM'
         THEN priority = 1 + (unrealizedLossPercent / 100)  // most urgent: highest loss %
   5b. IF holdingTerm = 'LONG_TERM'
         THEN priority = 2 + (unrealizedLossPercent / 100)  // less urgent
   5c. SORT by priority ASC (SHORT_TERM losses first, then by loss amount)

6. APPLY maxHarvestAmount cap:
   6a. IF input.maxHarvestAmount IS NOT NULL
         THEN CUMULATIVE harvestable loss capped at maxHarvestAmount
         THEN TRUNCATE opportunities list at cap point
         THEN ADD warning if list was truncated

7. FIND replacement candidates for each opportunity:
   7a. LOAD securities from SEC domain in SAME sector
   7b. EXCLUDE the security itself
   7c. COMPUTE similarity score based on: sector match, asset class, trading volume
   7d. RETURN top 3 replacement candidates

8. COMPUTE totals:
   8a. totalHarvestableLoss = SUM(unrealizedLoss) across opportunities
   8b. estimatedTaxSavings = totalHarvestableLoss × 0.002
   8c. shortTermOpportunities = COUNT(where holdingTerm = 'SHORT_TERM')
   8d. longTermOpportunities = COUNT(where holdingTerm = 'LONG_TERM')

9. RETURN HarvestingOpportunitiesResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No losses | opportunities = [], totalHarvestableLoss = 0, estimatedTaxSavings = 0 |
| All gains | opportunities = [], no harvestable opportunities |
| Minimum threshold too high | opportunities = [] if no lots meet threshold |
| SHORT_TERM loss expiring soon (daysToAnniversary = 0) | priority = 1 (highest); include prominently |
| maxHarvestAmount reached | Truncate list; add note "Harvest cap reached" |
| No replacement candidates | replacementCandidates = [] (no error) |
| Security lookup fails | symbol = 'UNKNOWN'; skip replacement candidates |

## Invariants

```
INV-001: unrealizedLoss > 0 for all opportunities (always a loss position)
INV-002: daysToAnniversary >= 0 (always)
INV-003: taxSavingsPotential = unrealizedLoss × 0.002 (VAS §4.3)
INV-004: SHORT_TERM opportunities have priority < LONG_TERM opportunities
INV-005: priority sorted ASC (1 = highest priority)
INV-006: totalHarvestableLoss = SUM(opportunities.unrealizedLoss)
```
