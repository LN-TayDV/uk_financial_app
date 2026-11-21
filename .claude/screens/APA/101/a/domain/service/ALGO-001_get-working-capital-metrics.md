# ALGO-001 — getWorkingCapitalMetrics

**Service:** WorkingCapitalService
**File:** domain/service/ALGO-001_get-working-capital-metrics.md
**Screen:** APA-101

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periodId | string | period selector | required |

## Output

```typescript
interface WorkingCapitalMetrics {
    dso: number;                 // Days Sales Outstanding
    dpo: number;                 // Days Payable Outstanding
    dio: number;                 // Days Inventory Outstanding
    ccc: number;                 // Cash Conversion Cycle = DSO + DIO - DPO
    components: {
        ar: number;            // accounts receivable balance (VND)
        inventory: number;     // inventory balance (VND)
        ap: number;           // accounts payable balance (VND)
    };
    trend: TrendPoint[];
    industryBenchmark: {
        dso: number;
        dpo: number;
        dio: number;
        ccc: number;
    };
    status: 'GOOD' | 'WARNING' | 'CRITICAL';
}
```

## Algorithm

```
FUNCTION getWorkingCapitalMetrics(input: { companyId, periodId }): WorkingCapitalMetrics

1. VALIDATE inputs:
   1a. companyId and periodId required

2. LOAD balance sheet data:
   2a. SELECT accounts_receivable, inventory, accounts_payable, revenue, cogs
         FROM balance_sheet
         WHERE company_id = input.companyId AND period_id = input.periodId

3. COMPUTE DSO (Days Sales Outstanding):
   3a. DSO = (accounts_receivable / revenue) × 365
   3b. Represents: avg days to collect receivables

4. COMPUTE DIO (Days Inventory Outstanding):
   4a. DIO = (inventory / cogs) × 365
   4b. Represents: avg days inventory held

5. COMPUTE DPO (Days Payable Outstanding):
   5a. DPO = (accounts_payable / cogs) × 365
   5b. Represents: avg days to pay suppliers

6. COMPUTE Cash Conversion Cycle:
   6a. CCC = DSO + DIO - DPO
   6b. Negative CCC = favorable (paying suppliers slowly, collecting quickly)

7. COMPUTE trend (last 8 quarters):
   7a. Load BCTC for last 8 periods
   7b. Compute DSO, DPO, DIO, CCC for each
   7c. trend = [{ periodId, dso, dpo, dio, ccc }]

8. LOAD industry benchmark:
   8a. Load from benchmark table or Damodaran data:
         industryBenchmark = { dso, dpo, dio, ccc } for the sector

9. ASSESS status:
   9a. CRITICAL: CCC > benchmark.ccc × 1.5 OR DSO > 90
   9b. WARNING: CCC > benchmark.ccc × 1.2 OR DSO > 60
   9c. GOOD: Otherwise

10. RETURN WorkingCapitalMetrics { dso, dpo, dio, ccc, components, trend, industryBenchmark, status }
```

## Edge Cases

| Case | Handling |
|---|---|
| Revenue = 0 | DSO = null (cannot compute) |
| COGS = 0 | DIO = null, DPO = null |
| Negative AR/AP/Inventory | Use absolute values |
| No benchmark data | industryBenchmark = null |
| Negative CCC | Valid — favorable working capital |

## Invariants

```
INV-001: CCC = DSO + DIO - DPO
INV-002: DSO = (AR / Revenue) × 365
INV-003: DIO = (Inventory / COGS) × 365
INV-004: DPO = (AP / COGS) × 365
INV-005: status determined by comparison to industry benchmark
```

## Data Lineage

```
Input:  APA-101 screen / period selector
Source: balance_sheet (AR, inventory, AP), income_statement (revenue, COGS)
Output: WorkingCapitalMetrics → APA-101 KPIs + trend chart
```
