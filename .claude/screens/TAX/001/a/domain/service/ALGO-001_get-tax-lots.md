# ALGO-001 — getTaxLots

**Service:** TaxService
**File:** domain/service/ALGO-001_get-tax-lots.md
**Screen:** TAX-001
**Source:** Thông tư 111/2013/TT-BTC Điều 10/11

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down | required |
| securityId | string \| null | filter by security | optional |
| holdingTerm | 'SHORT_TERM' \| 'LONG_TERM' \| null | filter by term | optional |
| sortBy | 'gainLoss' \| 'date' \| 'quantity' | table column click | default 'date' |
| page | number | pagination | default 1, min 1 |
| pageSize | number | pagination | default 20, min 1, max 100 |

## Output

```typescript
interface TaxLotResponse {
    taxLots: {
        id: string;
        securityId: string;
        symbol: string;
        quantity: number;
        costBasis: number;
        marketValue: number;
        gainLoss: number;           // marketValue - costBasis
        gainLossPercent: number;   // (gainLoss / costBasis) × 100
        holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
        purchaseDate: string;      // ISO date = acquisitionDate
        holdingDays: number;
        ageInYears: number;         // holdingDays / 365
        lotType: 'OPEN' | 'CLOSED';
    }[];
    summary: {
        totalCostBasis: number;
        totalMarketValue: number;
        totalGainLoss: number;
        shortTermGain: number;
        longTermGain: number;
        unrealizedGain: number;
    };
    pagination: {
        current: number;
        pageSize: number;
        total: number;
        totalPages: number;
    };
}
```

## Algorithm

```
FUNCTION getTaxLots(input: GetTaxLotsInput): TaxLotResponse

1. LOAD tax lots from TaxLotRepository
   WHERE portfolioId = input.portfolioId

2. APPLY filters:
   2a. IF input.securityId IS NOT NULL
         THEN keep lots WHERE securityId = input.securityId
   2b. COMPUTE holdingDays = TODAY - acquisitionDate
   2c. COMPUTE holdingTerm = (holdingDays < 365) ? 'SHORT_TERM' : 'LONG_TERM'
   2d. IF input.holdingTerm IS NOT NULL
         THEN keep lots WHERE holdingTerm = input.holdingTerm

3. ENRICH each lot with SEC domain data:
   3a. Lookup securityId → symbol
   3b. Fetch currentPrice from SEC domain
   3c. marketValue = quantity × currentPrice
   3d. gainLoss = marketValue - costBasis
   3e. gainLossPercent = (gainLoss / costBasis) × 100

4. DETERMINE lot type:
   4a. IF quantity > 0 THEN lotType = 'OPEN'
   4b. IF quantity = 0 THEN lotType = 'CLOSED' (exclude from main list or show separately)

5. SORT:
   5a. IF input.sortBy = 'gainLoss'
         THEN sort by gainLoss ASC (losses first)
   5b. IF input.sortBy = 'date'
         THEN sort by purchaseDate DESC
   5c. IF input.sortBy = 'quantity'
         THEN sort by quantity DESC

6. COMPUTE summary:
   6a. totalCostBasis = SUM(costBasis)
   6b. totalMarketValue = SUM(marketValue)
   6c. totalGainLoss = SUM(gainLoss)
   6d. shortTermGain = SUM(where holdingTerm = 'SHORT_TERM') of gainLoss
   6e. longTermGain = SUM(where holdingTerm = 'LONG_TERM') of gainLoss
   6f. unrealizedGain = totalGainLoss (open lots only)

7. PAGINATE:
   7a. totalPages = CEIL(total / pageSize)
   7b. page = MIN(input.page, totalPages)
   7c. taxLots = filtered.slice((page-1)*pageSize, page*pageSize)

8. RETURN TaxLotResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No tax lots (new portfolio) | taxLots = [], summary all zeros |
| Zero quantity (closed lot) | Exclude from main list or show with lotType = 'CLOSED' |
| Negative gainLoss (loss position) | Include normally; gainLossPercent negative; sort correctly |
| securityId not found in SEC | symbol = 'UNKNOWN'; marketValue = 0 |
| Holding days exactly 365 | holdingTerm = 'LONG_TERM' (>= 365) |
| page beyond range | Return last available page |
| All filters applied, no match | taxLots = [], summary all zeros |

## Invariants

```
INV-001: gainLoss = marketValue - costBasis (always)
INV-002: holdingTerm = 'SHORT_TERM' if holdingDays < 365, else 'LONG_TERM' (TT 111/2013 Điều 10)
INV-003: ageInYears = holdingDays / 365 (always)
INV-004: totalGainLoss = shortTermGain + longTermGain (always)
INV-005: marketValue = quantity × currentPrice (always)
INV-006: gainLossPercent = (gainLoss / costBasis) × 100 (always)
```
