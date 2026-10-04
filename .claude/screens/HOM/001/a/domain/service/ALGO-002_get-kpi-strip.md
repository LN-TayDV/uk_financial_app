# ALGO-002 — getKPIStrip

**Service:** HomeDecisionService
**File:** domain/service/ALGO-002_get-kpi-strip.md
**Screen:** HOM-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| periodId | string | HOM-001 period selector | required, format "YYYY-QN" |
| companyId | string | Current user session | required, UUID format |

## Output

```typescript
interface KPIStripResponse {
    kpis: Array<{
        id: string;
        label: string;
        value: string;
        detail: string;
        trend: number[];
        status: 'ok' | 'warn' | 'danger' | 'neutral';
        tooltip: string;
        domainField: string;
    }>;
}
```

## Algorithm

```
FUNCTION getKPIStrip(input: KPIRequest): KPIStripResponse

1. LOAD financial ratios from CFO-001:
   ratios = CFO_DATA.getFinancialRatios(periodId, companyId)

2. LOAD cash position from CF-002:
   cashPos = CF_DATA.getCashPosition(periodId, companyId)

3. LOAD quarterly trend data (4 quarters):
   FOR each quarter IN [Q-3, Q-2, Q-1, current]:
       trendData[quarter] = CFO_DATA.getFinancialRatios(quarter, companyId)

4. BUILD KPI cards (6 total):
   4a. KPI-1: Tiền mặt (Liquidity)
         domainField = "liquidityAmount"
         label = "Tiền mặt"
         value = formatCurrency(cashPos.liquidityAmount)  // "154.23 tỷ"
         detail = status description based on safety threshold
         trend = [q-3.cash, q-2.cash, q-1.cash, current.cash]
         status = IF cashPos.isSafe THEN 'ok' ELSE 'danger'
         tooltip = "Số tiền khả dụng / Ngưỡng: {amount} / 120 tỷ"

   4b. KPI-2: PT quá hạn (DSO / Past-due AR)
         domainField = "dsoDays"
         label = "PT quá hạn"
         value = formatDays(ratios.dso)  // "25 ngày"
         detail = status description based on BR-HOM-002
         trend = [q-3.dso, q-2.dso, q-1.dso, current.dso]
         status = IF ratios.dso <= 20 THEN 'ok'
                 ELSE IF ratios.dso <= 25 THEN 'warn'
                 ELSE 'danger'
         tooltip = "DSO: {dso} ngày | Target: <= 20 ngày"

   4c. KPI-3: AP 7 ngày (7-day payables)
         domainField = "plannedSpending7d"
         label = "AP 7 ngày"
         value = formatCurrency(ratios.plannedSpending7d)
         detail = status description
         trend = [q-3.ap7d, q-2.ap7d, q-1.ap7d, current.ap7d]
         status = IF ratio <= 0.9 THEN 'ok' ELSE 'warn'
         tooltip = "AP planned 0-7 days: {amount}"

   4d. KPI-4: Current Ratio
         domainField = "currentRatio"
         label = "Current ratio"
         value = formatRatio(ratios.currentRatio)  // "1.82"
         detail = status description based on BR-HOM-003
         trend = [q-3.cr, q-2.cr, q-1.cr, current.cr]
         status = IF ratios.currentRatio >= 1.5 THEN 'ok'
                 ELSE IF ratios.currentRatio >= 1.2 THEN 'warn'
                 ELSE 'danger'
         tooltip = "Current ratio: {cr} | Target: >= 1.5"

   4e. KPI-5: CCC (Cash Conversion Cycle)
         domainField = "cccDays"
         label = "CCC"
         value = formatDays(ratios.ccc)  // "45 ngày"
         detail = status description based on BR-HOM-004
         trend = [q-3.ccc, q-2.ccc, q-1.ccc, current.ccc]
         status = IF ratios.ccc <= 45 THEN 'ok'
                 ELSE IF ratios.ccc <= 60 THEN 'warn'
                 ELSE 'danger'
         tooltip = "CCC = DSO + DIO - DPO: {ccc} ngày | Target: <= 45 ngày"

   4f. KPI-6: Headroom (Covenant headroom)
         domainField = "headroomPercentage"
         label = "Headroom"
         value = formatPercentage(ratios.headroom)  // "22%"
         detail = status description based on BR-HOM-005
         trend = [q-3.headroom, q-2.headroom, q-1.headroom, current.headroom]
         status = IF ratios.headroom >= 25 THEN 'ok'
                 ELSE IF ratios.headroom >= 10 THEN 'warn'
                 ELSE 'danger'
         tooltip = "ICR headroom: {h}% | Threshold: 25%"

5. EXCLUDE KPI where ratio data is null:
   FOR each kpi IN kpis:
       IF kpi.value = null OR kpi.value = undefined
         THEN EXCLUDE from response

6. RETURN KPIStripResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Missing ratio data (null) | KPI excluded from strip (not shown as empty) |
| All KPIs missing | Return empty kpis[], screen shows skeleton |
| cashPos.isSafe = false | KPI-1 status = 'danger' with red color |
| DSO > 25 days | KPI-2 status = 'danger' per BR-HOM-002 |
| Current ratio < 1.5 | KPI-4 status = 'warn' per BR-HOM-003 |
| CCC > 60 days | KPI-5 status = 'danger' per BR-HOM-004 |
| Headroom < 10% | KPI-6 status = 'danger' per BR-HOM-005 |
| Stale data (> 3 days) | Each KPI gets INFO tooltip "Data may be stale" |

## Invariants

```
INV-001: kpis.length <= 6  (always, 6 predefined KPIs)
INV-002: Each kpi.trend.length = 4  (exactly 4 quarters of history)
INV-003: kpi.status ∈ {ok, warn, danger, neutral}
INV-004: Missing ratio → KPI not present in array (not null entry)
```

## Data Lineage

```
Input:  HOM-001 → periodId, companyId
Source: CFO-001 → financial ratios (dso, currentRatio, ccc, headroom)
        CF-002 → cash position (liquidityAmount)
Output: KPIStripResponse → HOM-001 KPI strip (6 cards)
```
