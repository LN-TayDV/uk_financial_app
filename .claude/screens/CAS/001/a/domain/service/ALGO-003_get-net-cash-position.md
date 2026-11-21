# ALGO-003 — getNetCashPosition

**Service:** CashFlowService
**File:** domain/service/ALGO-003_get-net-cash-position.md
**Screen:** CAS-001
**Source:** CAS-001 domain design, fn-formula.md BC-7, BC-14

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Screen navigation / URL param | required, UUID format |
| asOf | string | Date picker | required, ISO date (yyyy-MM-dd) |

## Output

```typescript
interface NetCashPositionResponse {
    totalCash: number;            // VND equivalent, sum of all accounts
    cashBreakdown: {
        byAccount: AccountCashItem[];
        byCurrency: CurrencyCashItem[];
    };
    liquidityStatus: LiquidityStatusType;
    safetyThreshold: number;       // 120 tỷ VND (constant from LOCKED_V2)
    isSafe: boolean;               // totalCash >= safetyThreshold
    comparisonToPriorPeriod: {
        periodLabel: string;       // e.g. "Q2-2026" or "Aug 2026"
        totalCash: number;         // prior period total
        absoluteChange: number;    // current - prior
        percentageChange: number; // (change / prior) × 100
        direction: 'up' | 'down' | 'flat' | 'unavailable';
    };
}

interface AccountCashItem {
    accountId: string;
    bankName: string;
    accountNumber: string;
    currency: 'VND' | 'USD' | 'EUR';
    balance: number;              // in account currency
    balanceInVND: number;        // converted
    asOfDate: string;
}

interface CurrencyCashItem {
    currency: 'VND' | 'USD' | 'EUR';
    total: number;               // in original currency
    totalInVND: number;          // converted
    percentageOfTotal: number;   // % of totalCash
}

type LiquidityStatusType = 'SAFE' | 'CAUTION' | 'CRITICAL';
```

## Algorithm

```
FUNCTION getNetCashPosition(input: NetCashPositionRequest): NetCashPositionResponse

1. LOAD all linked bank accounts:
   1a. accounts = SELECT * FROM linked_bank_accounts
         WHERE companyId = input.companyId

2. LOAD current balance for each account at asOf:
   2a. FOR each account IN accounts:
         balance = balance AS OF asOf date
         balanceInVND = balance × FX_RATE(currency, asOf)
         APPEND to cashBreakdown.byAccount

3. COMPUTE totalCash:
   3a. totalCash = Σ(cashBreakdown.byAccount[].balanceInVND)

4. BUILD cashBreakdown.byCurrency:
   4a. GROUP byAccount items by currency
   4b. FOR each currency:
         total = Σ(balance) in that currency
         totalInVND = Σ(balanceInVND) in that currency
         percentageOfTotal = (totalInVND / totalCash) × 100  (if totalCash > 0)

5. LOAD safetyThreshold:
   5a. safetyThreshold = 120_000_000_000  (120 tỷ VND, constant from LOCKED_V2)

6. COMPUTE isSafe:
   6a. isSafe = (totalCash >= safetyThreshold)

7. COMPUTE liquidityStatus:
   7a. IF isSafe = true THEN liquidityStatus = 'SAFE'
   7b. ELSE IF totalCash >= safetyThreshold × 0.5  (>= 60 tỷ)
         THEN liquidityStatus = 'CAUTION'
   7c. ELSE liquidityStatus = 'CRITICAL'

8. DETERMINE prior period:
   8a. DETERMINE period type from asOf:
         IF asOf is within a quarter → prior period = previous quarter
         IF asOf is within a month → prior period = previous month
   8b. periodLabel = format prior period (e.g. "Q2-2026")

9. LOAD prior period cash balance:
   9a. priorTotal = totalCash AS OF prior period end date
   9b. IF priorTotal NOT AVAILABLE
         THEN comparisonToPriorPeriod.direction = 'unavailable'
              comparisonToPriorPeriod.percentageChange = null

10. COMPUTE comparisonToPriorPeriod:
    10a. absoluteChange = totalCash - priorTotal
    10b. IF priorTotal != 0
           percentageChange = (absoluteChange / ABS(priorTotal)) × 100
         ELSE percentageChange = null
    10c. IF absoluteChange > 0 THEN direction = 'up'
    10d. ELSE IF absoluteChange < 0 THEN direction = 'down'
    10e. ELSE direction = 'flat'

11. RETURN NetCashPositionResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No bank accounts linked | totalCash = 0, isSafe = false, liquidityStatus = 'CRITICAL' |
| Negative totalCash | isSafe = false, liquidityStatus = 'CRITICAL' |
| TotalCash exactly equals 120 tỷ | isSafe = true, liquidityStatus = 'SAFE' |
| Multiple currencies | Convert all to VND; byCurrency shows each currency's contribution |
| Prior period data unavailable | direction = 'unavailable', percentageChange = null |
| Prior period total = 0 | percentageChange = null (division by zero) |
| asOf date in future | Reject: return error "asOf date cannot be in the future" |
| FX rate unavailable for currency | Use last available rate; flag as estimated |
| Single currency account | byCurrency has one entry at 100% |
| Very small positive cash (e.g. 1M VND) | isSafe = false, liquidityStatus = 'CRITICAL' |
| Cash declined from prior period but still above threshold | direction = 'down', isSafe = true, liquidityStatus = 'SAFE' |

## Invariants

```
INV-001: totalCash = Σ(cashBreakdown.byAccount[].balanceInVND)
INV-002: isSafe = (totalCash >= safetyThreshold)  [safetyThreshold = 120 tỷ]
INV-003: Σ(cashBreakdown.byCurrency[].percentageOfTotal) = 100  (when totalCash > 0)
INV-004: liquidityStatus = 'SAFE' iff isSafe = true
INV-005: liquidityStatus = 'CRITICAL' iff totalCash < safetyThreshold × 0.5
INV-006: percentageOfTotal ∈ [0, 100] per currency
INV-007: absoluteChange = totalCash - priorTotal
INV-008: percentageChange = (absoluteChange / |priorTotal|) × 100  (when priorTotal ≠ 0)
```

## Data Lineage

```
Input:  Screen → companyId, asOf
Source: SET-CF-01 registry → linked bank accounts
        Bank feed / import → account balances at asOf
        FX rate table → currency conversion
        LOCKED_V2 → safetyThreshold constant (120 tỷ)
        BCTC / prior period data → priorTotal
Output: NetCashPositionResponse → CAS-001 cash position KPI + liquidity status
```
