# ALGO-001 — getCashForecast

**Service:** CashForecastService
**File:** domain/service/ALGO-001_get-cash-forecast.md
**Screen:** CAS-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param / current session | required, UUID format |
| horizon | '30D' \| '60D' \| '90D' \| '180D' | horizon selector | required |
| scenario | 'OPTIMISTIC' \| 'BASE' \| 'PESSIMISTIC' | scenario selector | required |

## Output

```typescript
interface CashForecast {
    forecast: ForecastPeriod[];
    scenarios: {
        optimistic: ForecastPeriod[];
        base: ForecastPeriod[];
        pessimistic: ForecastPeriod[];
    };
    breachRisk: BreachRiskItem[];
    recommendedActions: string[];  // Vietnamese language recommendations
}

interface ForecastPeriod {
    date: string;                  // ISO date (weekly buckets)
    inflow: number;                // VND
    outflow: number;              // VND
    netFlow: number;              // inflow - outflow (VND)
    balance: number;               // cumulative balance (VND)
}

interface BreachRiskItem {
    date: string;                  // ISO date
    amount: number;               // shortfall amount (VND)
    probability: number;          // 0-100
}
```

## Algorithm

```
FUNCTION getCashForecast(input: { companyId, horizon, scenario }): CashForecast

1. VALIDATE inputs:
   1a. companyId required
   1b. horizon ∈ {30D, 60D, 90D, 180D}
   1c. scenario ∈ {OPTIMISTIC, BASE, PESSIMISTIC}

2. LOAD historical patterns and scenario parameters:
   2a. LOAD current balance from CF-01 (SoDuHienTai at forecast start date)
   2b. LOAD scenario parameters from CAS-102:
         i.   heSoGiamDoanhThu (0-100%)
         ii.  soNgayTreThu (days)
         iii. bienDongLaiSuat (%)
         iv.  nguongTienMatAnToan (VND)
   2c. LOAD AR schedule (inflows) from DATA-04
   2d. LOAD AP schedule (outflows) from DATA-04 / APA-002
   2e. LOAD recurring outflows (payroll, rent, loan payments)

3. DETERMINE horizon buckets:
   3a. Map horizon to number of weekly buckets:
         30D → 5 weeks, 60D → 9 weeks, 90D → 13 weeks, 180D → 26 weeks
   3b. Generate date buckets (each = 1 week starting from today)

4. PROJECT inflows:
   4a. FOR each AR entry where dueDate within horizon:
         effectiveDueDate = AR.dueDate + (soNgayTreThu × scenario_modifier)
         NOTE: OPTIMISTIC → 0% modifier, BASE → 50%, PESSIMISTIC → 100%
         inflowAmount = AR.amount × (1 - heSoGiamDoanhThu / 100)
         Assign to the bucket containing effectiveDueDate
   4b. Add recurring inflows (fixed schedule)

5. PROJECT outflows:
   5a. FOR each AP entry where dueDate within horizon:
         outflowAmount = AP.amount
         Assign to the bucket containing dueDate
   5b. Add recurring outflows (payroll: monthly, rent: monthly, etc.)
   5c. Add loan principal + interest from DATA-05

6. COMPUTE rolling balance:
   6a. openingBalance = SoDuHienTai from CF-01
   6b. FOR each bucket (in chronological order):
         netFlow = inflow - outflow
         balance = previous_balance + netFlow
         Store: { date, inflow, outflow, netFlow, balance }

7. IDENTIFY breach risks:
   7a. FOR each bucket IN forecast:
         IF balance < nguongTienMatAnToan:
           breachRisk.push({
               date: bucket.date,
               amount: nguongTienMatAnToan - balance,
               probability: scenario-based probability (PESSIMISTIC=80%, BASE=50%, OPTIMISTIC=20%)
           })

8. RUN all 3 scenarios (full recompute for each):
   8a. Run OPTIMISTIC: heSoGiamDoanhThu = 0%, soNgayTreThu = 0
   8b. Run BASE: heSoGiamDoanhThu = scenario.value, soNgayTreThu = value
   8c. Run PESSIMISTIC: heSoGiamDoanhThu = +50%, soNgayTreThu = +max
   8d. Store scenarios.${scenarioName} = forecast for that scenario

9. GENERATE recommendations (VN):
   9a. IF breachRisk.length > 0:
         "Cảnh báo: Số dư dự kiến chạm ngưỡng an toàn vào ngày ${breachRisk[0].date}"
         "Cần huy động: ${breachRisk[0].amount / 1e9} tỷ VND"
   9b. IF OPTIMISTIC has no breach but PESSIMISTIC does:
         "Rủi ro: Kịch bản thận trọng có nguy cơ thiếu hụt. Cân nhắc đàm phán kéo dài kỳ thanh toán."
   9c. IF AR collection delayed > 30 days:
         "Gợi ý: Tăng cường thu hồi công nợ AR để cải thiện dòng tiền."

10. RETURN CashForecast { forecast (current scenario), scenarios, breachRisk, recommendedActions }
```

## Edge Cases

| Case | Handling |
|---|---|
| No AR/AP data for horizon | Only recurring flows included, warning shown |
| Opening balance = 0 | Valid — start from zero cash |
| All outflows covered | breachRisk = [], balance always above threshold |
| horizon = 180D | 26 weekly buckets — performance consideration |
| Missing scenario parameters | Use conservative defaults (PESSIMISTIC) |

## Invariants

```
INV-001: forecast[i].balance = forecast[i-1].balance + forecast[i].netFlow
INV-002: netFlow = inflow - outflow (always)
INV-003: breachRisk[i].amount = nguongTienMatAnToan - balance (positive = shortfall)
INV-004: forecast always starts with openingBalance from CF-01
INV-005: All 3 scenarios computed with different heSoGiamDoanhThu and soNgayTreThu
```

## Data Lineage

```
Input:  CAS-002 screen / scenario selector
Source: CF-01 (balance), CAS-102 (scenario params), DATA-04 (AR/AP schedules)
Output: CashForecast → CAS-002 chart + table + breach indicators
```

## Book Evidence Trace (validation only, no logic change) [CC-CAS-002-01]

- **Cash-budget + scenario/what-if methodology** (steps 6–8: rolling cash balance across weekly buckets,
  3 named scenarios OPTIMISTIC/BASE/PESSIMISTIC re-run over the whole forecast, breach-risk flags):
  matches *Financial Analysis with Microsoft Excel*, 7th ed. (Cengage, 2015) **Ch.3 "The Cash Budget" —
  "Using the Cash Budget for What-If Analysis / The Scenario Manager"** (book PDF p126): build a cash
  budget (inflows, outflows, ending cash balance), then use the Scenario Manager to store alternative
  input assumptions and recalculate the results table. Evidence `BR-02-fnamslx7-Scenario-001`. **MATCH**
  (Finora replaces Excel's Scenario Manager with an explicit 3-scenario parameter sweep `step 8`, same
  what-if idea, no logic change).
- **Probability of negative outcome** (step 7a `probability` per scenario PESSIMISTIC/BASE/OPTIMISTIC):
  consistent with the same book's Ch.12 "Risk and Capital Budgeting — Calculating the Probability of a
  Negative NPV" (book PDF p417) — attach a probability to the unfavorable tail of a cash-flow scenario.
  Evidence `BR-02-fnamslx7-NegNPV-001` (descriptive; Finora hard-codes 80/50/20% per scenario, not a
  fitted probability — documented, no logic change).
- **No formula logic changed** in this trace (evidence-gated, rule 2026-11-04, `CLAUDE.md` §2).
