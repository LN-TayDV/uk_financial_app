# ALGO-002 — getWorkingCapitalAnalysis

**Service:** WorkingCapitalService
**File:** domain/service/ALGO-002_get-working-capital-analysis.md
**Screen:** APA-101

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periods | string[] | period range | required, 2-12 periods |

## Output

```typescript
interface WCAnalysis {
    trend: TrendPoint[];
    cycleAnalysis: {
        currentCCC: number;
        previousCCC: number;
        delta: number;
        direction: 'IMPROVING' | 'WORSENING' | 'STABLE';
    };
    drivers: DriverContribution[];
    recommendations: string[];   // VN language
}

interface TrendPoint {
    periodId: string;
    dso: number;
    dpo: number;
    dio: number;
    ccc: number;
}

interface DriverContribution {
    component: string;           // 'DSO' | 'DPO' | 'DIO'
    contribution: number;        // percentage contribution to CCC change
    impact: number;             // absolute days change
}
```

## Algorithm

```
FUNCTION getWorkingCapitalAnalysis(input: { companyId, periods }): WCAnalysis

1. VALIDATE inputs:
   1a. companyId, periods required
   1b. periods.length ∈ [2, 12]
   1c. periods sorted chronologically

2. LOAD BCTC for all periods:
   2a. FOR each periodId IN periods:
         SELECT AR, inventory, AP, revenue, cogs
         FROM balance_sheet + income_statement
         WHERE period_id = periodId
   2b. Compute DSO, DPO, DIO, CCC per period (as in ALGO-001)

3. BUILD trend:
   3a. trend = periods.map((periodId, i) => ({
           periodId, dso: computed[i], dpo: computed[i],
           dio: computed[i], ccc: computed[i]
       }))

4. COMPUTE cycle analysis:
   4a. currentCCC = trend[trend.length - 1].ccc
   4b. previousCCC = trend[trend.length - 2].ccc
   4c. delta = currentCCC - previousCCC
   4d. IF delta < -5 → direction = 'IMPROVING'
       ELIF delta > 5 → direction = 'WORSENING'
       ELSE → direction = 'STABLE'

5. ANALYZE drivers of change:
   5a. FOR each component [DSO, DPO, DIO]:
         i.   change = current_value - previous_value
         ii.  contribution = (change / total_change) × 100
         iii. IF total_change = 0 → contribution = 0
   5b. Sort by |contribution| DESC
   5c. NOTE: For DPO, positive change = improving (paying slower)
            For DSO, DIO, positive change = worsening

6. GENERATE recommendations (VN):
   6a. IF DSO increasing:
         "DSO tăng: Cần cải thiện thu hồi công nợ. Xem xét chính sách tín dụng khách hàng."
   6b. IF DPO decreasing:
         "DPO giảm: Đang trả tiền nhanh hơn. Đàm phán kéo dài kỳ thanh toán với nhà cung cấp."
   6c. IF DIO increasing:
         "DIO tăng: Vòng quay tồn kho chậm lại. Kiểm tra chiến lược quản lý hàng tồn kho."
   6d. IF CCC improving:
         "Chu kỳ tiền mặt đang cải thiện."
   6e. IF CCC worsening:
         "Chu kỳ tiền mặt kéo dài. Cần huy động vốn bổ sung."

7. RETURN WCAnalysis { trend, cycleAnalysis, drivers, recommendations }
```

## Edge Cases

| Case | Handling |
|---|---|
| Only 2 periods | Trend = 2 points, delta computed between them |
| All metrics stable | delta near 0, direction = STABLE |
| Missing data for a period | Skip that period in trend, adjust comparison |
| DPO increase (paying slower) | Considered positive for cash cycle |

## Invariants

```
INV-001: delta = currentCCC - previousCCC
INV-002: direction = IMPROVING if delta < -5, WORSENING if delta > 5, else STABLE
INV-003: Σ(drivers.contribution) ≈ 100%
INV-004: trend points sorted chronologically
```

## Data Lineage

```
Input:  APA-101 working capital analysis / period range
Source: balance_sheet, income_statement (BCTC)
Output: WCAnalysis → APA-101 trend chart + driver breakdown + recommendations
```
