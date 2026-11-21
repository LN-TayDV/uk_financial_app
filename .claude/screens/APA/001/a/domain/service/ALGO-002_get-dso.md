# ALGO-002 — getDSO

**Service:** ReceivablesService
**File:** domain/service/ALGO-002_get-dso.md
**Screen:** APA-001
**Source:** fn-formula.md #17 (BC-4: DSO formula), BR-HOM-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Screen navigation / URL param | required, UUID format |
| periodId | string | Period selector (e.g. "Q3-2026") | required |

## Output

```typescript
interface DSOResponse {
    dso: number | null;           // ngày, null if cannot compute
    dsoSeries: DSOSeriesItem[];
    averageAr: number | null;      // tỷ VND (closing period)
    netCreditSales: number | null; // tỷ VND (period)
    daysInPeriod: number;         // 30, 90, or 365
    trend: {
        value: number | null;     // delta vs prior period (days)
        direction: 'up' | 'down' | 'flat' | 'unavailable';
        signal: 'positive' | 'negative' | 'neutral';
    };
    status: DSOSignalType;
}

interface DSOSeriesItem {
    period: string;               // e.g. "Q3-2026"
    periodStart: string;          // ISO date
    periodEnd: string;            // ISO date
    daysInPeriod: number;
    beginningAr: number;          // opening AR for period
    endingAr: number;             // closing AR for period
    averageAr: number;
    netCreditSales: number;
    dsoDays: number | null;
}

type DSOSignalType = 'OK' | 'WARN' | 'DANGER' | 'N/A';
```

## Algorithm

```
FUNCTION getDSO(input: DSORequest): DSOResponse

1. DETERMINE period type and days:
   1a. Parse periodId (e.g. "Q3-2026" → quarter, 90 days; "2026" → year, 365 days)
   1b. daysInPeriod = 30 (monthly) OR 90 (quarterly) OR 365 (annual)

2. LOAD AR balance from BCTC:
   2a. opening_ar = BCTC.balanceSheet[account='131'][period]
   2b. closing_ar = BCTC.balanceSheet[account='131'][period] closing balance
   2c. average_ar = (opening_ar + closing_ar) / 2

3. LOAD net credit sales from income statement:
   3a. netCreditSales = BCTC.incomeStatement[revenue_account='511'][period]
   3b. IF revenue account not found, try net_revenue field

4. COMPUTE DSO for the selected period:
   4a. IF netCreditSales > 0
         dso = (average_ar / netCreditSales) × daysInPeriod  per BR-008
       ELSE dso = null  (NaN)

5. BUILD dsoSeries (12 or 24 months):
   5a. Determine range: 12M → 12 periods, 24M → 24 periods
   5b. FOR each period in range (oldest first):
         LOAD BCTC for that period (opening_ar, closing_ar, netCreditSales)
         average_ar_period = (opening_ar + closing_ar) / 2
         dsoDays_period = (average_ar_period / netCreditSales) × daysInPeriod
         beginningAr = opening_ar
         endingAr = closing_ar
         APPEND to dsoSeries
   5c. Handle missing periods: mark dsoDays = null, note in series

6. COMPUTE trend:
   6a. IF dsoSeries.length >= 2 AND last two dsoDays are non-null
         delta = dsoSeries[last].dsoDays - dsoSeries[last-1].dsoDays
         trend.value = delta
         IF delta > 0.5 THEN trend.direction = 'up'
         ELSE IF delta < -0.5 THEN trend.direction = 'down'
         ELSE trend.direction = 'flat'
         IF dso < 25 THEN trend.signal = 'positive'  (improving means lower DSO)
         ELSE IF dso > 30 THEN trend.signal = 'negative'
         ELSE trend.signal = 'neutral'
       ELSE trend.direction = 'unavailable', trend.signal = 'neutral'

7. DETERMINE status per BR-HOM-002:
   7a. IF dso IS NULL THEN status = 'N/A'
   7b. ELSE IF dso <= 20 THEN status = 'OK'
   7c. ELSE IF dso <= 25 THEN status = 'WARN'
   7d. ELSE status = 'DANGER'

8. RETURN DSOResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Zero revenue (netCreditSales = 0) | dso = null (NaN displayed as "N/A"), status = 'N/A' |
| Missing AR balance (no BCTC) | dso = null, averageAr = null, netCreditSales = null, status = 'N/A' |
| Period not yet closed | dso = null, status = 'N/A', return series with null dsoDays for open period |
| Opening AR not available | average_ar = closing_ar (use closing only) |
| Missing historical period in series | dsoDays = null for that period, continue series |
| Very low DSO (<0) | dso = 0 (floor), no negative DSO displayed |
| DSO > 365 | dso displayed as-is (debt collection issue, DANGER status) |
| Negative AR balance (credit balance) | Use absolute value, dso = 0, status = 'N/A' |

## Invariants

```
INV-001: dsoSeries is ordered oldest-first by period
INV-002: average_ar = (opening_ar + closing_ar) / 2
INV-003: dso = (average_ar / netCreditSales) × days  (when netCreditSales > 0)
INV-004: status = 'OK' implies dso <= 20
INV-005: status = 'WARN' implies 20 < dso <= 25
INV-006: status = 'DANGER' implies dso > 25
INV-007: dso ∈ [0, +∞) ∪ {null}
INV-008: dsoSeries[i].periodStart < dsoSeries[i].periodEnd  (always)
```

## Data Lineage

```
Input:  Screen → companyId, periodId
Source: BCTC → AR balance (account 131), revenue (account 511)
        GL snapshot → AR aging
Output: DSOResponse → APA-001 DSO KPI card + DSO Table
```

## Book Evidence Trace (validation only, no logic change) [CC-APA-001-01]

- **DSO / average collection period** (step 4a `dso = (average_ar / netCreditSales) × daysInPeriod`):
  matches *Financial Analysis with Microsoft Excel*, 7th ed. (Cengage, 2015) §Average Collection
  Period (book PDF p138–139) — "the average collection period (also known as days sales outstanding, or
  DSO) … = Accounts Receivable / (Credit Sales / 360)" (eq 4-5) — evidence `BR-02-fnamslx7-DSO-001`.
  **MATCH**, with a documented variant: the book divides credit sales by a **360-day "Banker's year"**;
  Finora divides by the **actual period days (30/90/365)** per period granularity (step 1b) — a
  deliberate, more-precise Finora parameterization, no logic change.
- **CCC guardrail (evidence-not-found, recorded only):** `ALGO-003_get-ccc` (`ccc = dso + dio − dpo`)
  was checked against all available books (Benninga 4th/5th, Elton 9th, Chan, Tsay, Grinold-Kahn,
  Holdings, Financial-Analysis-Excel, Palomar, TP-2006): **no book contains "cash conversion cycle"**
  (the string "CCC" appears only as a credit rating in Benninga and as a conditional-correlation model
  in Palomar — neither is the operating CCC). Recorded as **NO_EVIDENCE, do-not-trace** to prevent
  fabrication; CCC remains a Finora internal formula (fn-formula #99), not book-validated.
- **No formula logic changed** in this trace (evidence-gated, rule 2026-11-04, `CLAUDE.md` §2).
