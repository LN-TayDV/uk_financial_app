# ALGO-001 — getCashRequirements

**Service:** CashRequirementsService
**File:** domain/service/ALGO-001_get-cash-requirements.md
**Screen:** APA-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| horizon | string | horizon selector | required, e.g., "30D" |

## Output

```typescript
interface CashRequirements {
    requiredPayments: PaymentDueRow[];
    availableCash: number;       // VND
    shortfall: number;          // VND (positive = cash needed)
    fundingGaps: FundingGap[];
    recommendations: string[];   // VN language
}

interface PaymentDueRow {
    period: string;             // YYYY-MM or YYYY-Q
    amount: number;             // VND
}

interface FundingGap {
    date: string;              // ISO date
    amount: number;            // VND shortfall
    source: string;             // recommended funding source
}
```

## Algorithm

```
FUNCTION getCashRequirements(input: { companyId, horizon }): CashRequirements

1. VALIDATE inputs:
   1a. companyId and horizon required

2. LOAD available cash:
   2a. Get current cash balance from CF-01:
         availableCash = SUM(cash accounts)

3. LOAD AP due dates within horizon:
   3a. Determine date range from horizon (e.g., 30D → next 30 days)
   3b. SELECT due_date, SUM(amount) as total
         FROM ap_schedule
         WHERE company_id = input.companyId
           AND due_date <= horizon_end
           AND status = 'PENDING'
         GROUP BY due_date

4. LOAD recurring payments (payroll, rent, etc.):
   4a. SELECT * FROM recurring_payments
         WHERE company_id = input.companyId
           AND active = true
           AND next_due_date <= horizon_end

5. AGGREGATE required payments by period:
   5a. requiredPayments = GROUP BY period (weekly buckets)
   5b. Each row: { period, amount: AP + recurring }
   5c. Sort by period ASC

6. IDENTIFY funding gaps:
   6a. Sort requiredPayments by period
   6b. cumulative = availableCash
   6c. FOR each period:
         cumulative -= requiredPayments[period].amount
         IF cumulative < 0:
           gap = {
               date: period.startDate,
               amount: -cumulative,
               source: determineFundingSource(-cumulative)
           }
           fundingGaps.push(gap)
           cumulative = 0

7. COMPUTE shortfall:
   7a. totalRequired = SUM(requiredPayments, amount)
   7b. shortfall = MAX(0, totalRequired - availableCash)

8. GENERATE recommendations (VN):
   8a. IF shortfall > 0:
         "Cảnh báo: Thiếu hụt tiền mặt dự kiến ${shortfall/1e9} tỷ VND trong ${horizon}."
         "Gợi ý: Đàm phán kéo dài kỳ thanh toán với các nhà cung cấp lớn."
   8b. IF fundingGaps.length > 0:
         "Cần huy động vốn ngắn hạn vào ngày ${fundingGaps[0].date}."
   8c. IF shortfall == 0:
         "Dòng tiền đủ đáp ứng các khoản phải trả trong ${horizon}."

9. RETURN CashRequirements { requiredPayments, availableCash, shortfall, fundingGaps, recommendations }
```

## Edge Cases

| Case | Handling |
|---|---|
| Available cash = 0 | shortfall = totalRequired |
| No payments in horizon | requiredPayments = [], shortfall = 0 |
| Multiple funding gaps | One per period where cumulative goes negative |
| Cash > required | shortfall = 0, no funding gaps |

## Invariants

```
INV-001: shortfall = MAX(0, totalRequired - availableCash)
INV-002: cumulative balance = availableCash - Σ past requiredPayments
INV-003: fundingGaps[i].amount = -cumulative at the moment it went negative
INV-004: recommendations generated based on shortfall > 0
```

## Data Lineage

```
Input:  APA-003 screen / horizon selector
Source: CF-01 (available cash), ap_schedule, recurring_payments
Output: CashRequirements → APA-003 requirements table + gap analysis
```
