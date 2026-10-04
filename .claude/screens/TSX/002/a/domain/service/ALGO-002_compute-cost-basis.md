# ALGO-002 — computeCostBasis

**Service:** CapitalGainsService
**File:** domain/service/ALGO-002_compute-cost-basis.md
**Screen:** TSX-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | URL param | required, UUID format |
| securityId | string | form / selection | required, UUID format |
| quantity | number | form | required, > 0 |
| method | 'FIFO' \| 'LIFO' \| 'AVERAGE' | method selector | required |

## Output

```typescript
interface CostBasisResult {
    securityId: string;
    method: 'FIFO' | 'LIFO' | 'AVERAGE';
    quantity: number;
    totalCostBasis: number;      // total cost for the requested quantity (VND)
    avgCostPerShare: number;     // cost per share (VND)
    lotsUsed: LotAllocation[];   // which lots were consumed
}

interface LotAllocation {
    lotId: string;
    acquisitionDate: string;      // ISO date
    quantity: number;            // quantity taken from this lot
    costBasis: number;           // cost allocated from this lot (VND)
    remainingQuantity: number;   // quantity left in lot after allocation
}
```

## Algorithm

```
FUNCTION computeCostBasis(input: { portfolioId, securityId, quantity, method }): CostBasisResult

1. VALIDATE inputs:
   1a. portfolioId, securityId, quantity > 0, method required
   1b. method ∈ {FIFO, LIFO, AVERAGE}

2. LOAD open tax lots for security:
   2a. SELECT * FROM tax_lots
         WHERE portfolio_id = input.portfolioId
           AND security_id = input.securityId
           AND remaining_quantity > 0
           AND status = 'OPEN'
         ORDER BY acquisition_date ASC
   2b. openLots = map to TaxLot[]

3. CHECK sufficient quantity:
   3a. totalAvailable = SUM(openLots.remaining_quantity)
   3b. IF totalAvailable < input.quantity
         THEN throw ValidationError("Insufficient shares: ${totalAvailable} available")

4. ALLOCATE lots by method:
   4a. IF method = 'FIFO':
         i.   Sort openLots by acquisition_date ASC (oldest first)
         ii.  Allocate: consume oldest lots first
   4b. IF method = 'LIFO':
         i.   Sort openLots by acquisition_date DESC (newest first)
         ii.  Allocate: consume newest lots first
   4c. IF method = 'AVERAGE':
         i.   DO NOT sort — use weighted average method (step 5)

5. COMPUTE cost basis:
   5a. IF method = 'FIFO' OR 'LIFO':
         i.   lotsUsed = []
         ii.  remainingQty = input.quantity
         iii. FOR each lot IN sortedOrder:
               qtyToTake = MIN(remainingQty, lot.remaining_quantity)
               costPerShare = lot.total_cost / lot.quantity
               allocatedCost = qtyToTake × costPerShare
               lotsUsed.push({
                   lotId: lot.id,
                   acquisitionDate: lot.acquisition_date,
                   quantity: qtyToTake,
                   costBasis: allocatedCost,
                   remainingQuantity: lot.remaining_quantity - qtyToTake
               })
               remainingQty -= qtyToTake
               IF remainingQty = 0 BREAK
         iv.  totalCostBasis = SUM(lotsUsed.costBasis)
   5b. IF method = 'AVERAGE':
         i.   totalCost = SUM(openLots.total_cost)
         ii.  totalQty = SUM(openLots.quantity)
         iii. avgCostPerShare = totalCost / totalQty
         iv.  totalCostBasis = input.quantity × avgCostPerShare
         v.   lotsUsed = [{
                 lotId: null,  // average method doesn't trace to specific lots
                 acquisitionDate: null,
                 quantity: input.quantity,
                 costBasis: totalCostBasis,
                 remainingQuantity: null
             }]

6. COMPUTE avgCostPerShare (for FIFO/LIFO):
   6a. avgCostPerShare = totalCostBasis / input.quantity

7. RETURN CostBasisResult { securityId, method, quantity, totalCostBasis, avgCostPerShare, lotsUsed }
```

## Edge Cases

| Case | Handling |
|---|---|
| Insufficient shares | ValidationError — cannot compute partial allocation |
| No open lots | ValidationError — nothing to sell |
| Exact lot match | lot.remainingQuantity = 0 after allocation |
| AVERAGE method | lotsUsed has one synthetic entry (no specific lot traced) |
| Partial last lot | Allocate only what is needed, preserve remainder |

## Invariants

```
INV-001: SUM(lotsUsed.quantity) = input.quantity (for FIFO/LIFO)
INV-002: totalCostBasis = SUM(lotsUsed.costBasis)
INV-003: avgCostPerShare = totalCostBasis / quantity
INV-004: lotsUsed is empty for AVERAGE (synthetic allocation)
INV-005: For FIFO: lotsUsed[0] has the OLDEST acquisition_date
INV-006: For LIFO: lotsUsed[0] has the NEWEST acquisition_date
```

## Data Lineage

```
Input:  TSX-002 cost basis calculator / form
Source: tax_lots table (open lots with remaining quantity)
Output: CostBasisResult → TSX-002 calculator display + pre-fill for TSX-001
```
