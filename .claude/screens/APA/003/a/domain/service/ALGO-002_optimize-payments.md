# ALGO-002 — optimizePayments

**Service:** CashRequirementsService
**File:** domain/service/ALGO-002_optimize-payments.md
**Screen:** APA-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| availableCash | number | form | required, >= 0 |
| paymentRequests | PaymentRequest[] | form table | required |

## Output

```typescript
interface OptimizationResult {
    paymentPlan: PaymentRow[];
    totalDiscountsCaptured: number;   // VND
    totalPenaltiesAvoided: number;    // VND
    netBenefit: number;               // VND
    cashRemaining: number;            // VND
}

interface PaymentRow {
    invoiceId: string;
    supplierId: string;
    amount: number;
    dueDate: string;
    priority: number;             // lower = higher priority
    decision: 'PAY_NOW' | 'PAY_EARLY' | 'PAY_ON_TIME' | 'DEFER' | 'CANNOT_PAY';
    paymentDate: string;          // planned payment date
    discountCaptured: number;     // VND
    penaltyAvoided: number;       // VND
}
```

## Algorithm

```
FUNCTION optimizePayments(input: {
    companyId, availableCash, paymentRequests
}): OptimizationResult

1. VALIDATE inputs:
   1a. companyId, availableCash >= 0, paymentRequests required
   1b. paymentRequests items must have: invoiceId, amount, dueDate, penaltyRate, discountAvailable

2. ASSIGN priority score to each request:
   2a. priority = penaltyRate × 100 + urgencyBonus
       where urgencyBonus = 10 if daysToDue < 7, 5 if < 14, 0 otherwise
   2b. Higher priority score = higher urgency to pay
   2c. Sort paymentRequests by priority DESC (highest priority first)

3. ALLOCATE cash using priority order:
   3a. remainingCash = availableCash
   3b. FOR each request IN priorityOrder:
         IF remainingCash >= request.amount:
           → decision = 'PAY_NOW'
           → paymentDate = today
           → discountCaptured = discountAvailable (if paying before discount deadline)
           → penaltyAvoided = request.amount × request.penaltyRate × daysToDue / 365
           → remainingCash -= request.amount
         ELIF remainingCash >= request.amount × 0.8:
           → decision = 'PAY_EARLY'
           → paymentDate = today (partial payment)
           → remainingCash = 0
         ELIF remainingCash >= request.amount × discountPct:
           → decision = 'PAY_EARLY' (capture discount only)
           → paymentDate = discountDeadline
           → discountCaptured = request.amount × request.discountPct
           → remainingCash -= discountCaptured
         ELIF remainingCash > 0:
           → decision = 'PAY_ON_TIME'
           → paymentDate = dueDate
           → remainingCash -= 0
         ELSE:
           → decision = 'DEFER'
           → paymentDate = null
           → penaltyEstimate = request.amount × request.penaltyRate × daysToDue / 365
           → penaltyAvoided = 0

4. RECALCULATE for DEFERRED items (second pass):
   4a. If cash becomes available later → attempt to pay deferred items
   4b. Prioritize by penalty rate among deferred items

5. COMPUTE totals:
   5a. totalDiscountsCaptured = SUM(paymentPlan WHERE discountCaptured > 0, discountCaptured)
   5b. totalPenaltiesAvoided = SUM(paymentPlan WHERE penaltyAvoided > 0, penaltyAvoided)
   5c. netBenefit = totalDiscountsCaptured + totalPenaltiesAvoided

6. RETURN OptimizationResult { paymentPlan, totalDiscountsCaptured, totalPenaltiesAvoided, netBenefit, cashRemaining }
```

## Edge Cases

| Case | Handling |
|---|---|
| availableCash = 0 | All decisions = DEFER |
| Cash exceeds all requests | All decisions = PAY_NOW, cashRemaining > 0 |
| No discount available | discountCaptured = 0 |
| Invoice already overdue | Still included, highest penalty priority |

## Invariants

```
INV-001: cashRemaining = availableCash - Σ(amounts of PAY_NOW + PAY_EARLY)
INV-002: netBenefit = totalDiscountsCaptured + totalPenaltiesAvoided
INV-003: All PAY_NOW + PAY_EARLY payments <= availableCash
INV-004: paymentPlan sorted by priority DESC
```

## Data Lineage

```
Input:  APA-003 payment optimizer / available cash + invoice list
Source: ap_schedule, APA-101 (payment terms per supplier)
Output: OptimizationResult → APA-003 payment plan table + benefit summary
```
