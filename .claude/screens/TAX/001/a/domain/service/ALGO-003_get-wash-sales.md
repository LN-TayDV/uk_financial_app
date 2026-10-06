# ALGO-003 — getWashSales

**Service:** TaxService
**File:** domain/service/ALGO-003_get-wash-sales.md
**Screen:** TAX-001
**Source:** Thông tư 111/2013/TT-BTC Điều 10/11

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down | required |
| year | number | year selector | required |

## Output

```typescript
interface WashSalesResponse {
    washSales: {
        originalSaleId: string;
        replacementPurchaseId: string;
        securityId: string;
        symbol: string;
        disallowedLoss: number;
        saleDate: string;           // ISO date
        purchaseDate: string;     // ISO date
        daysBetween: number;       // purchaseDate - saleDate (absolute)
        holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
        replacementSecurityId: string;
        replacementSymbol: string;
    }[];
    totalDisallowedLoss: number;
    affectedGains: number;
    washSaleCount: number;
    summary: {
        washSalesByMonth: {
            month: string;
            count: number;
            disallowedLoss: number;
        }[];
        totalWashSaleVolume: number;
    };
}
```

## Algorithm

```
FUNCTION getWashSales(input: GetWashSalesInput): WashSalesResponse

1. LOAD closed tax lots with losses in year:
   1a. FROM TaxLotRepository
   1b. WHERE portfolioId = input.portfolioId
     AND saleDate >= input.year-01-01
     AND saleDate <= input.year-12-31
     AND lotType = 'CLOSED'
     AND realizedGain < 0  // only loss sales

2. FOR each loss sale, DETECT wash sale:
   2a. saleDate = lot.saleDate
   2b. lossAmount = ABS(lot.realizedGain)
   2c. securityId = lot.securityId
   2d. Wash sale window = [saleDate - 365 days, saleDate + 365 days]

   2e. LOOK FOR replacement purchase:
       LOAD tax lots WHERE portfolioId = input.portfolioId
         AND securityId = same securityId
         AND acquisitionDate WITHIN wash sale window
         AND lotType = 'OPEN' (purchase occurred)
       IF found:
         THEN wash sale detected

3. COMPUTE disallowed loss:
   3a. disallowedLoss = MIN(lossAmount, replacementPurchaseQuantity × costBasisDifference)
   3b. daysBetween = ABS(purchaseDate - saleDate)
   3c. holdingTerm = (saleDate - acquisitionDate < 365) ? 'SHORT_TERM' : 'LONG_TERM'

4. BUILD wash sale record:
   4a. originalSaleId = lot.id
   4b. replacementPurchaseId = replacementLot.id
   4c. ADD to washSales[]

5. COMPUTE totals:
   5a. totalDisallowedLoss = SUM(disallowedLoss)
   5b. washSaleCount = COUNT(washSales)
   5c. affectedGains = SUM(where wash sale reduced gains)

6. BUILD monthly breakdown:
   6a. GROUP washSales by month (YYYY-MM from saleDate)
   6b. FOR each month: count, disallowedLoss SUM
   6c. SORT months ASC

7. COMPUTE totalWashSaleVolume = SUM of all replacement purchases within wash period

8. RETURN WashSalesResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No loss sales | washSales = [], totalDisallowedLoss = 0, washSaleCount = 0 |
| Multiple wash sales for same security | Each pair is a separate wash sale record |
| Partial wash sale | disallowedLoss = MIN(loss, replacementAmount × basisDiff) |
| Replacement purchase outside exact 365 days | Only 365-day window triggers wash sale detection |
| Same-day purchase and sale | daysBetween = 0; qualifies as wash sale |
| Wash sale on long-term gain | Still recorded; disallowed loss applied |
| No replacement purchase found | Not a wash sale; skip |

## Invariants

```
INV-001: daysBetween <= 730 (365 before + 365 after)
INV-002: disallowedLoss <= lossAmount (never exceeds original loss)
INV-003: totalDisallowedLoss = SUM(disallowedLoss) (always)
INV-004: wash sale detected only for loss sales
INV-005: replacement purchase must be of SAME security (substantially identical)
INV-006: wash sale window = saleDate ± 365 days (TT 111/2013 Điều 10/11)
```
