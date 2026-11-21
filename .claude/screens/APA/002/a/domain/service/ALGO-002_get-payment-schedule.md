# ALGO-002 — getPaymentSchedule

**Service:** PayablesService
**File:** domain/service/ALGO-002_get-payment-schedule.md
**Screen:** APA-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| fromDate | string | date range | required, ISO date |
| toDate | string | date range | required, must be >= fromDate |

## Output

```typescript
interface PaymentSchedule {
    items: PaymentItem[];
    summary: {
        totalDue: number;          // VND
        discountsAvailable: number; // VND (early payment discounts available)
        cashNeeded: number;        // VND (minimum cash needed)
    };
}

interface PaymentItem {
    supplierId: string;
    name: string;
    invoiceNo: string;
    dueDate: string;             // ISO date
    amount: number;             // VND
    daysToDue: number;          // asOf - dueDate (negative = past due)
    status: 'PENDING' | 'OVERDUE' | 'PAID' | 'EARLY_PAID';
    cashDiscountAvailable: number; // VND discount if paid early
}
```

## Algorithm

```
FUNCTION getPaymentSchedule(input: { companyId, fromDate, toDate }): PaymentSchedule

1. VALIDATE inputs:
   1a. companyId, fromDate, toDate required
   1b. fromDate <= toDate

2. LOAD AP schedule within date range:
   2a. SELECT * FROM ap_schedule
         WHERE company_id = input.companyId
           AND due_date BETWEEN input.fromDate AND input.toDate
           AND status IN ('PENDING', 'OVERDUE', 'EARLY_PAID')
         ORDER BY due_date ASC

3. COMPUTE days to due:
   3a. today = current date
   3b. daysToDue = dueDate - today
   3c. Negative = overdue

4. DETERMINE status:
   4a. IF daysToDue < 0 → status = 'OVERDUE'
   4b. IF status = 'EARLY_PAID' → keep status
   4c. ELSE → status = 'PENDING'

5. COMPUTE cash discount availability:
   5a. Load payment terms from APA-101 (partner settings)
   5b. IF supplier has early discount terms:
         i.   daysToEarlyDiscount = dueDate - discountDeadline
         ii.  IF today <= discountDeadline AND supplier.hasDiscount:
               discountAmount = amount × discountPct
               cashDiscountAvailable = discountAmount
         iii. ELSE → cashDiscountAvailable = 0
   5c. ELSE → cashDiscountAvailable = 0

6. BUILD items list:
   6a. items = schedule.map(item => {
           supplierId, name, invoiceNo, dueDate, amount,
           daysToDue, status, cashDiscountAvailable
       })

7. COMPUTE summary:
   7a. totalDue = SUM(items, amount)
   7b. discountsAvailable = SUM(items WHERE cashDiscountAvailable > 0, cashDiscountAvailable)
   7c. cashNeeded = totalDue - discountsAvailable

8. RETURN PaymentSchedule { items, summary }
```

## Edge Cases

| Case | Handling |
|---|---|
| No payments in range | items = [], summary all zeros |
| All overdue | all status = OVERDUE, daysToDue negative |
| No discount terms | cashDiscountAvailable = 0 for all |
| Discount already captured | status = EARLY_PAID, discount = 0 |

## Invariants

```
INV-001: totalDue = SUM(items.amount)
INV-002: daysToDue = today - dueDate (negative = past due)
INV-003: cashDiscountAvailable <= amount × discountPct
INV-004: cashNeeded = totalDue - discountsAvailable
```

## Data Lineage

```
Input:  APA-002 payment schedule viewer / date range
Source: ap_schedule + APA-101 (payment terms per supplier)
Output: PaymentSchedule → APA-002 payment schedule table + summary
```
