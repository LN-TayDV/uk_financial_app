# ALGO-004 — calculateTerminalValue

**Service:** CFOAnalyticsService
**File:** domain/service/ALGO-004_calculate-terminal-value.md
**Screen:** CFN-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | HOM-001 drill-down / context | required, UUID format |
| lastFCFF | number | ALGO-CFN-002 output | required, tỷ VND |
| perpetualGrowthRate | number | User input / WACC - spread | required, decimal (e.g. 0.03 = 3%) |
| wacc | number | ALGO-CFN-001 output | required, decimal (e.g. 0.12 = 12%) |

## Output

```typescript
interface TerminalValueResponse {
    terminalValue: number;                // Gordon Growth Model TV (tỷ VND)
    method: 'gordon-growth';               // Valuation method identifier
    perpetualGrowthRate: number;           // Input growth rate (decimal)
    wacc: number;                         // Input WACC (decimal)
    impliedExitMultiple: number;           // TV / currentRevenue
    sensitivityTable: {
        rows: number[];                    // Growth rate axis (0.01 to 0.05)
        cols: number[];                    // WACC rate axis (0.08 to 0.15)
        values: number[][];                // TV matrix (rows × cols)
    };
    calculatedAt: string;                 // ISO timestamp
}
```

## Algorithm

```
FUNCTION calculateTerminalValue(companyId, lastFCFF, perpetualGrowthRate, wacc): TerminalValueResponse

1. VALIDATE inputs:
   1a. IF lastFCFF <= 0
         THEN error: "Terminal value undefined for zero/negative FCFF"
   1b. IF perpetualGrowthRate >= wacc
         THEN error: "Terminal value infinite when g >= WACC; reduce growth rate"
   1c. IF wacc <= 0 OR wacc >= 1
         THEN error: "WACC must be between 0 and 100%"
   1d. IF perpetualGrowthRate < -0.05   // growth rate below -5%
         THEN error: "Perpetual growth rate too negative"
   1e. IF companyId = null OR empty
         THEN error: "companyId required for exit multiple"

2. COMPUTE base terminalValue (Gordon Growth Model):
   2a. numerator   = lastFCFF × (1 + perpetualGrowthRate)
   2b. denominator = wacc - perpetualGrowthRate
   2c. terminalValue = numerator / denominator

3. COMPUTE impliedExitMultiple:
   3a. LOAD currentRevenue FROM BCTC (most recent period)
   3b. IF currentRevenue > 0
         THEN impliedExitMultiple = terminalValue / currentRevenue
         ELSE impliedExitMultiple = null AND warn "Revenue not available"

4. BUILD sensitivityTable:
   4a. LET growthRates = [0.01, 0.02, 0.03, 0.04, 0.05]   // 1% to 5%
   4b. LET waccRates   = [0.08, 0.09, 0.10, 0.11, 0.12, 0.13, 0.14, 0.15]  // 8% to 15%
   4c. FOR EACH gr IN growthRates:
         FOR EACH wr IN waccRates:
           IF wr > gr   // valid only when WACC > growth
             THEN sensitivity[gr][wr] = lastFCFF × (1+gr) / (wr - gr)
             ELSE sensitivity[gr][wr] = Infinity   // mark invalid cells

5. BUILD TerminalValueResponse:
   RETURN {
       terminalValue,
       method: 'gordon-growth',
       perpetualGrowthRate,
       wacc,
       impliedExitMultiple,
       sensitivityTable: {
           rows: growthRates,
           cols: waccRates,
           values: sensitivity
       },
       calculatedAt: NOW()
   }
```

## Edge Cases

| Case | Handling |
|---|---|
| perpetualGrowthRate >= WACC | Error: "Terminal value infinite"; do not compute |
| Negative growth rate | Valid; compute with negative g; warn about sustained decline assumption |
| Zero FCFF (lastFCFF = 0) | Error: "Terminal value undefined"; FCFF must be > 0 |
| Very small FCFF | Valid; terminal value may be small; proceed |
| currentRevenue = 0 | impliedExitMultiple = null; warn; do not divide |
| lastFCFF < 0 | Error: "Cannot apply Gordon model to negative FCFF" |
| Sensitivity: WACC = growth | Mark cell as Infinity in table; do not divide by zero |
| Large gap (wacc - g < 0.01) | Warn: "Very large terminal value; growth rate near WACC" |

## Invariants

```
INV-001: terminalValue = lastFCFF × (1 + g) / (WACC - g)   when WACC > g
INV-002: sensitivityTable.values[baseGrowthRow][baseWACCRow] = terminalValue
INV-003: sensitivityTable is always a valid matrix (rows × cols)
INV-004: For every valid cell: sensitivity[gr][wr] > 0  when FCFF > 0
INV-005: As WACC increases, TV decreases (inverse relationship)
INV-006: As growth rate increases, TV increases (direct relationship)
INV-007: impliedExitMultiple = terminalValue / currentRevenue  OR null
```

## Data Lineage

```
Input:  ALGO-CFN-002 → lastFCFF; ALGO-CFN-001 → wacc; User input → perpetualGrowthRate
Source: BCTC (current revenue for exit multiple)
Output: TerminalValueResponse → CFN-001 DCF model, valuation dashboard
```
