# ALGO-002 — getDebtSchedule

**Service:** FundingService
**File:** domain/service/ALGO-002_get-debt-schedule.md
**Screen:** CAS-101

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| fromDate | string | date range | required, ISO date |
| toDate | string | date range | required, ISO date, must be >= fromDate |

## Output

```typescript
interface DebtSchedule {
    principalPayments: PeriodPayment[];
    interestPayments: PeriodPayment[];
    totalPayments: PeriodPayment[];
    maturingDebt: MaturityItem[];
    byInstrument: InstrumentSchedule[];
}

interface PeriodPayment {
    period: string;              // YYYY-MM or YYYY-Q
    amount: number;              // VND
}

interface MaturityItem {
    maturityDate: string;       // ISO date
    instrumentName: string;
    principal: number;           // VND
    rate: number;              // %
    remainingBalance: number;   // VND
}

interface InstrumentSchedule {
    instrumentId: string;
    instrumentName: string;
    type: string;
    principalPayments: PeriodPayment[];
    interestPayments: PeriodPayment[];
    totalPayments: PeriodPayment[];
}
```

## Algorithm

```
FUNCTION getDebtSchedule(input: { companyId, fromDate, toDate }): DebtSchedule

1. VALIDATE inputs:
   1a. companyId required
   1b. fromDate <= toDate
   1c. Date range within reasonable bounds (max 10 years)

2. LOAD debt instruments:
   2a. SELECT * FROM debt_instruments
         WHERE company_id = input.companyId
         ORDER BY maturity_date ASC
   2b. instruments = map to DebtInstrument[]

3. DETERMINE period granularity:
   3a. IF (toDate - fromDate) <= 1 year → monthly periods
   3b. IF (toDate - fromDate) <= 5 years → quarterly periods
   3c. ELSE → annual periods
   3d. Generate period list from fromDate to toDate

4. PROJECT principal payments per instrument:
   4a. FOR each instrument IN instruments:
         i.   Determine amortization schedule (monthly / quarterly / bullet)
         ii.  For each period in range:
               principalPayment = instrument.principal / total_periods (or bullet)
               Store: { period, amount: principalPayment }
         iii. Group by period for aggregate

5. PROJECT interest payments per instrument:
   5a. FOR each instrument IN instruments:
         i.   Compute interest = remaining_principal × rate × period_length
         ii.  For each period in range:
               interestPayment = remaining_principal × rate × period_length
               remaining_principal -= principal_payment
               Store: { period, amount: interestPayment }
         iii. Group by period for aggregate

6. AGGREGATE totals per period:
   6a. principalPayments[period] = SUM(all instruments at period)
   6b. interestPayments[period] = SUM(all instruments at period)
   6c. totalPayments[period] = principalPayments[period] + interestPayments[period]

7. IDENTIFY maturing debt:
   7a. FOR each instrument IN instruments:
         i.   IF instrument.maturity_date BETWEEN fromDate AND toDate
               THEN maturingDebt.push({
                   maturityDate: instrument.maturity_date,
                   instrumentName: instrument.name,
                   principal: instrument.principal,
                   rate: instrument.rate,
                   remainingBalance: principal at maturity
               })
   7b. Sort by maturityDate ASC

8. BUILD byInstrument view:
   8a. FOR each instrument IN instruments:
         byInstrument.push({
             instrumentId, instrumentName, type,
             principalPayments, interestPayments, totalPayments
         })

9. RETURN DebtSchedule { principalPayments, interestPayments, totalPayments, maturingDebt, byInstrument }
```

## Edge Cases

| Case | Handling |
|---|---|
| No debt instruments | All arrays = [], all totals = 0 |
| Bullet loan (no amortization) | Principal payment = full amount at maturity period |
| Overlapping date ranges | Handle gracefully — show all instruments in range |
| Instrument matures before fromDate | Excluded from maturingDebt |
| Very long date range (> 10 years) | Return error — too wide a range |

## Invariants

```
INV-001: totalPayments[period] = principalPayments[period] + interestPayments[period]
INV-002: maturingDebt only includes instruments with maturity within [fromDate, toDate]
INV-003: For amortizing loans: SUM(principalPayments) = instrument.principal
INV-004: For bullet loans: principalPayments = full amount at maturity period only
INV-005: byInstrument[i].totalPayments = byInstrument[i].principal + byInstrument[i].interest (per period)
```

## Data Lineage

```
Input:  CAS-101 debt schedule viewer / date range
Source: DATA-05 (debt instruments) — amortization schedules
Output: DebtSchedule → CAS-101 schedule table + maturity chart
```
