# ALGO-003 — calculateEVA

**Service:** CFOAnalyticsService
**File:** domain/service/ALGO-003_calculate-EVA.md
**Screen:** CFN-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | HOM-001 drill-down / context | required, UUID format |
| periodId | string | HOM-001 / period selector | required, ISO period string |

## Output

```typescript
interface EVAResponse {
    eva: number;                           // Economic Value Added (tỷ VND)
    roic: number;                          // Return on Invested Capital (decimal)
    wacc: number;                          // Weighted Average Cost of Capital (decimal)
    economicSpread: number;                // ROIC - WACC (decimal)
    investedCapital: number;               // Total invested capital (tỷ VND)
    components: {
        ebit: number;                      // Earnings Before Interest & Tax
        nopat: number;                     // Net Operating Profit After Tax
        capitalCharge: number;             // WACC × InvestedCapital
        investedCapitalStart: number;      // IC at beginning of period
        investedCapitalEnd: number;        // IC at end of period
    };
    status: 'positive' | 'negative' | 'zero';  // Value creation assessment
    calculatedAt: string;                 // ISO timestamp
}
```

## Algorithm

```
FUNCTION calculateEVA(companyId, periodId): EVAResponse

1. LOAD EBIT FROM BCTC income statement
   WHERE companyId = input.companyId AND periodId = input.periodId
   LET ebit = getLineItem('EBIT')

2. LOAD taxRate FROM income statement
   LET taxRate = getLineItem('TAX_EXPENSE') / ebit

3. COMPUTE NOPAT:
   nopat = ebit × (1 - taxRate)

4. LOAD InvestedCapital:
   4a. LET debt     = totalDebt FROM balance sheet
   4b. LET equity   = bookEquity FROM balance sheet
   4c. investedCapitalEnd   = debt + equity
   4d. LOAD prior period balance sheet
   4e. investedCapitalStart = priorDebt + priorEquity

5. COMPUTE ROIC:
   5a. IF investedCapitalEnd ≠ 0
         THEN roic = nopat / investedCapitalEnd
         ELSE roic = null AND error: "No invested capital"
   5b. ALTERNATIVE: roic = nopat / AVERAGE(investedCapitalStart, investedCapitalEnd)
       // Use average IC to avoid distortion from debt repayment

6. LOAD WACC FROM ALGO-CFN-001 (calculateWACC):
   6a. IF WACC not yet computed for this period
         THEN CALL calculateWACC(companyId, periodId)
   6b. wacc = WACCResponse.wacc
   6c. IF wacc = null OR undefined
         THEN error: "WACC required for EVA; run SET-CFN-101 first"

7. COMPUTE economicSpread:
   7a. IF roic ≠ null AND wacc ≠ null
         THEN economicSpread = roic - wacc
         ELSE economicSpread = null

8. COMPUTE capitalCharge:
   capitalCharge = wacc × investedCapitalEnd

9. COMPUTE EVA:
   9a. IF economicSpread ≠ null AND investedCapitalEnd ≠ 0
         THEN eva = economicSpread × investedCapitalEnd
               = (roic - wacc) × investedCapital
               = nopat - capitalCharge
         ELSE eva = null

10. DETERMINE status:
    10a. IF eva > 0    THEN status = 'positive'   // Value creating
    10b. IF eva < 0    THEN status = 'negative'   // Value destroying
    10c. IF eva = 0    THEN status = 'zero'       // Breakeven

11. BUILD EVAResponse:
    RETURN { eva, roic, wacc, economicSpread, investedCapital: investedCapitalEnd,
             components: { ebit, nopat, capitalCharge,
                            investedCapitalStart, investedCapitalEnd },
             status, calculatedAt: NOW() }
```

## Edge Cases

| Case | Handling |
|---|---|
| ROIC undefined (no invested capital) | Return error: "Invested capital required for ROIC" |
| WACC undefined | Return error: "WACC required; complete SET-CFN-101 first" |
| Zero invested capital | eva = 0; roic = undefined; warn |
| ROIC = WACC (breakeven) | eva = 0; status = 'zero' |
| Negative invested capital | Return error: "Invalid invested capital" |
| Negative NOPAT | roic negative; eva = negative (value destroying confirmed) |
| WACC > 1 (100%) | Return error: "WACC unrealistic; verify inputs" |
| ROIC - WACC < 0 | status = 'negative'; company destroying shareholder value |

## Invariants

```
INV-001: eva = nopat - (wacc × investedCapital)
INV-002: eva = (roic - wacc) × investedCapital   (equivalent)
INV-003: roic = nopat / investedCapital
INV-004: status = 'positive'  iff eva > 0
INV-005: status = 'negative'  iff eva < 0
INV-006: status = 'zero'      iff eva = 0
INV-007: economicSpread = roic - wacc
INV-008: capitalCharge = wacc × investedCapitalEnd
INV-009: If WACC undefined, ALGO terminates with error
```

## Data Lineage

```
Input:  HOM-001 / context → companyId, periodId
Source: BCTC (EBIT, tax, debt, equity), ALGO-CFN-001 (WACC)
Output: EVAResponse → CFN-001 ROIC/Economic tab, HOME KPI (if enabled), GOV-001
```

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | ROIC = NOPAT/InvestedCapital · EconomicSpread = ROIC − WACC · EVA = (ROIC − WACC)×InvestedCapital = NOPAT − WACC×InvestedCapital |
| **Inputs** | `ebit` (VND), `taxRate` (T, %), `totalDebt` (VND), `bookEquity` (VND), prior-period debt/equity, `wacc` (decimal) |
| **Dependencies** | **WACC ← ALGO-001 `calculateWACC`** (which itself references CFN/101 params, D-04) · BCTC balance sheet + income statement |
| **Unit** | EVA: VND · ROIC / WACC / EconomicSpread: decimal (or %) |
| **Period** | POINT_IN_TIME (companyId + periodId) |
| **Output** | `EVAResponse { eva, roic, wacc, economicSpread, investedCapital, components{ebit, nopat, capitalCharge, investedCapitalStart, investedCapitalEnd}, status: positive/negative/zero, calculatedAt }` |
| **Validation** | investedCapital ≠ 0 else error · WACC undefined → **terminate with error** ("WACC required; complete SET-CFN-101 first") · WACC > 1 → error · EVA = 0 → status 'zero' |
| **Provenance** | EVA = (ROIC − WACC)×InvestedCapital and EconomicSpread = ROIC − WACC — Damodaran **BC-3 #141 / #233 / #234** (see `domain/design.md` §Key Calculations). **No book record for EVA in the Finora evidence registry** → `FINANCIAL_REFERENCE` (Damodaran-sourced by the domain, not a Finora book extract). NOPAT/ROIC identity is standard — `DERIVED`. |

> **D-04 — formula-config ownership.** EVA consumes WACC; it does not define the
> WACC parameter configuration (CFN/101 + FRM own that).
