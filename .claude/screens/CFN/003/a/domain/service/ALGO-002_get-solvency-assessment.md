# ALGO-002 — getSolvencyAssessment

**Service:** LeverageAnalysisService
**File:** domain/service/ALGO-002_get-solvency-assessment.md
**Screen:** CFN-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periodId | string | period selector | required |

## Output

```typescript
interface SolvencyAssessment {
    score: number;               // 0-100 composite score
    grade: 'A' | 'B' | 'C' | 'D' | 'F';  // letter grade
    indicators: IndicatorResult[];
    trend: TrendItem[];
    recommendations: string[];  // Vietnamese language
}

interface IndicatorResult {
    name: string;
    value: number;
    threshold: number;
    status: 'OK' | 'WARNING' | 'BREACH';
}

interface TrendItem {
    periodId: string;
    score: number;
    grade: string;
}
```

## Algorithm

```
FUNCTION getSolvencyAssessment(input: { companyId, periodId }): SolvencyAssessment

1. VALIDATE inputs:
   1a. companyId, periodId required

2. COMPUTE individual solvency indicators:
   2a. CALL getLeverageRatios({ companyId, periodId }) for current ratios

   2b. Compute each indicator:
       i.   Debt-to-Equity:
              - threshold: 2.0 (warning at 1.5, breach at 2.0)
              - BR: value > 2.0 → BREACH
              - WRN: 1.5 < value <= 2.0 → WARNING
              - OK: value <= 1.5
       ii.  Interest Coverage (ICR):
              - threshold: 2.5 (warning at 3.0, breach at 2.0)
              - BR: value < 2.0 → BREACH
              - WRN: 2.0 <= value < 3.0 → WARNING
              - OK: value >= 3.0
       iii. Debt-to-Capital:
              - threshold: 0.6 (warning at 0.5, breach at 0.6)
       iv.  Net Debt to EBITDA:
              - threshold: 4.0 (warning at 3.0, breach at 4.0)

3. COMPUTE composite score:
   3a. weights = { D/E: 30%, ICR: 30%, D/C: 20%, ND/EBITDA: 20% }
   3b. For each indicator:
         i.   Convert to normalized score 0-100
         ii.  Multiply by weight
   3c. score = SUM(weighted_normalized_scores)

4. ASSIGN grade:
   4a. >= 80 → 'A'
   4b. >= 60 → 'B'
   4c. >= 40 → 'C'
   4d. >= 20 → 'D'
   4e. < 20 → 'F'

5. COMPUTE trend (last 8 quarters):
   5a. Load leverage ratios for last 8 periods
   5b. Recompute score and grade for each
   5c. trend = [{ periodId, score, grade }]

6. GENERATE recommendations (VN):
   6a. IF debtToEquity > 2.0:
         "Gợi ý: Tỷ lệ nợ/vốn cao (${value}x). Cân nhắc giảm nợ hoặc tăng vốn chủ sở hữu."
   6b. IF ICR < 3.0:
         "Gợi ý: Khả năng trả lãi yếu (ICR = ${value}). Kiểm tra dòng tiền hoạt động."
   6c. IF score improving:
         "Điểm sức khỏe tài chính đang cải thiện qua các kỳ."
   6d. ELSE: "Điểm sức khỏe tài chính ổn định."

7. RETURN SolvencyAssessment { score, grade, indicators, trend, recommendations }
```

## Edge Cases

| Case | Handling |
|---|---|
| No historical data for trend | trend = [current period only] |
| Infinity values | Treat as maximum score for that indicator |
| All indicators BREACH | Score near 0, grade = F |
| Negative EBITDA | netDebtToEBITDA = negative — flag BREACH |

## Invariants

```
INV-001: score ∈ [0, 100]
INV-002: grade ∈ {A, B, C, D, F}
INV-003: indicators[i].status ∈ {OK, WARNING, BREACH}
INV-004: score is weighted average of normalized indicator scores
INV-005: trend periods sorted chronologically
```

## Data Lineage

```
Input:  CFN-003 screen / period selector
Source: balance_sheet, income_statement (leverage ratios) + threshold config
Output: SolvencyAssessment → CFN-003 gauge + indicator table + trend
```
