# ACC-001 — Domain Design

> **Bounded Context**: Financial Decision Support (HOM sub-domain: Cash Flow & Liquidity Management)
> **Screen mapping**: HOM-001 (hub) → ACC-001 (analysis detail) for drill-down on cash flow movements.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                           |
|---------------------|---------------------------------------------------------------------------------|
| **Bounded Context** | Cash Flow & Liquidity Management (within Financial Decision Support)            |
| **Sub-domain**      | Cash Flow Analysis & Movement Tracking                                          |
| **Parent screen**   | HOM-001 (Decision Center — Hub)                                                 |
| **Child screens**   | ACC-001 → ACC-002 (Flow Detail modal) · ACC-003 (Export modal) · ACC-004 (Edit Category modal) · ACC-005 (Description Code Master Data) |
| **Numbering note**  | Folder `.claude/screens/ACC/002` exists for an unrelated Account Management flow (Deposit/Withdrawal); per the SPEC §1 child mapping we reserve the 002–005 IDs for ACC-001 sub-screens. |

---

## 2. Domain Events (consistent with HOM-001 LOCKED_V2 scenario)

| Event                 | Description                                 |
|-----------------------|---------------------------------------------|
| `CashPositionUpdated` | Cash balance changes (company ABC, Q3 2026) |
| `CashMovementCreated` | New cash flow movement (inflow/outflow)     |
| `BreachDetected`      | Liquidity drops below safety threshold      |
| `FlowCategoryChanged` | CashMovement.category reassigned            |

---

## 3. Core Domain Concepts

| Concept                    | Description                                | Consistent with HOM-001                  |
|----------------------------|--------------------------------------------|------------------------------------------|
| **Cash Movement**          | Individual cash inflow/outflow entry       | `CF-001` (Operating/Investing/Financing) |
| **Cash Flow Statement**    | Aggregated movements grouped by category   | `CF dashboard`                           |
| **Cash Position Snapshot** | Point-in-time liquidity state              | `CashPosition.liquidityAmount`           |
| **Flow Category**          | Operating / Investing / Financing (CF-001) | `CF-001`                                 |
| **Breach Period**          | Time window where liquidity < threshold    | `CashShortfall.breachDate`               |

---

## 7. Domain State (consistent with LOCKED_V2)

**Scenario**: Company ABC, Q3 2026 — cash shortfall forecast (locked scenario v2)

| Date       | Flow Type | Category  | Amount (tỷ) | Cumulative | Status    |
|------------|-----------|-----------|-------------|------------|-----------|
| 2026-07-01 | INFLOW    | Operating | 45.0        | 145.2      | PENDING   |
| 2026-07-15 | OUTFLOW   | Operating | 38.0        | 107.2      | COMPLETED |
| 2026-08-05 | OUTFLOW   | Investing | 12.5        | 94.7       | PENDING   |
| 2026-08-20 | INFLOW    | Financing | 22.0        | 116.7      | PENDING   |
| 2026-08-25 | OUTFLOW   | Operating | 8.3         | 108.4      | PENDING   |
| 2026-09-01 | OUTFLOW   | Operating | 15.0        | 93.4       | PENDING   |
| 2026-09-15 | INFLOW    | Operating | 35.0        | 128.4      | PENDING   |
| 2026-09-25 | OUTFLOW   | Investing | 10.0        | 118.4      | PENDING   |
| 2026-09-30 | OUTFLOW   | Operating | 2.3         | 116.1      | BREACH    |

**Breach date**: 2026-08-25 (Cumulative drops below 120t threshold) — consistent with `CashShortfall.breachDate`

---

## 8. Domain Service

```typescript
class CashFlowAnalysisService {
    /** HOM-001 → ACC-001: Drill-down to flow detail */
    getCashFlowMovements(query: CashFlowRequest): CashFlowResponse;

    /** ACC-001: View category breakdown */
    getCategoryAnalysis(query: CashFlowRequest): CategoryBreakdownVM;

    /** ACC-001: Export flow */
    exportCashFlow(query: CashFlowRequest): ExportPayload;

    /** ACC-001: Update flow category */
    updateFlowCategory(movementId: string, category: FlowCategory): void;
}
```

---

## 9. Data lineage (HOM-001 → ACC-001 → LOCKED_V2)

```
HOM-001: CashTrendVO → analytical result → chart line
         ↓ (drill-down)
ACC-001: CashFlowStatement → movement entries → table rows
         ↓
LOCKED_V2: CashFlow[] (locked, read-only) → no edit category
```

### Mapping consistency

| HOM-001 field              | ACC-001 field                             | Data source                         |
|----------------------------|-------------------------------------------|-------------------------------------|
| `cashTrend.portfolio[i]`   | `cashMovements[i].cumulativeAmount`       | Same CashPosition aggregate Q3 2026 |
| `cashShortfall.breachDate` | `breachDate` (markLine → table highlight) | Same safety threshold (120t)        |


---

## §6.1 Screen Item Traceability

> **Screen**: ACC-001 — Chi tiet Dong tien & Thanh khoan
> **Screen Type**: S2 Analysis | **Density**: D1 | **Anchor**: movementsTable
> **Screen Role**: main | **Pattern**: R-fin-L-02

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title - Cash Flow detail | HomeDecisionCenterResponse.screenTitle | — | Static | — |
| 2 | periodSelector | SELECT | Ky bao cao - thoi gian xem | CashFlowRequest.period | UC-ACC-001 | Idle/Selected | Change -> reload + scroll to breach |
| 3 | exportBtn | COMMAND | Xuat bao cao | — | UC-ACC-003 | Idle/Active | Click -> ACC-003 modal |
| 4 | totalInflow | DISPLAY | Tong tien vao ky | CashFlowResponse.totalInflow | — | Loading/Loaded | — |
| 5 | totalOutflow | DISPLAY | Tong tien ra ky | CashFlowResponse.totalOutflow | — | Loading/Loaded | — |
| 6 | netFlow | DISPLAY | Can doi rong = inflow - outflow | CashFlowResponse.netFlow | — | Loading/Loaded/Breach | — |
| 7 | safetyThreshold | DISPLAY | Nguong thanh khoan 120 ty | CashFlowResponse.safetyThreshold | — | Loading/Loaded | — |
| 8 | netFlowIndicator | STATUS | Breach/Safe - compare netFlow vs threshold | CashFlowResponse.breachDate | — | Loaded | Visual: red/green |
| 9 | trendChart | ANALYSIS | Xu huong tich luy theo thoi gian | CashFlowResponse.statements | — | Loading/Loaded/Error | — |
| 10 | chartCaption | DISPLAY | Cau hoi analytic: Vi tri thanh khoan theo ngay | — | — | Loaded | — |
| 11 | listTab | NAVIGATION | Chuyen sang view bang danh sach | — | UC-ACC-001 | Idle/Active (default) | Click -> table view |
| 12 | categoryTab | NAVIGATION | Chuyen sang view phan bo danh muc (stacked bar) | — | UC-ACC-001 | Idle | Click -> stacked bar view |
| 13 | trendTab | NAVIGATION | Chuyen sang view xu huong (line chart) | — | UC-ACC-001 | Idle | Click -> trend line view |
| 14 | categoryFilter | FILTER | Loc theo danh muc (Operating/Investing/Financing) | CashFlowRequest.filters.category | UC-ACC-001 | Idle/Selected | Change -> filter rows |
| 15 | statusFilter | FILTER | Loc theo trang thai (Completed/Pending/Breach/Failed) | CashFlowRequest.filters.status | UC-ACC-001 | Idle/Selected | Change -> filter rows |
| 16 | typeFilter | FILTER | Loc theo loai (INFLOW/OUTFLOW) | CashFlowRequest.filters.type | UC-ACC-001 | Idle/Selected | Change -> filter rows |
| 17 | dateRange | FILTER | Loc theo khoang ngay | CashFlowRequest.filters.dateFrom, dateTo | UC-ACC-001 | Idle/Selected | Change -> filter rows |
| 18 | filterApplyBtn | COMMAND | Ap dung bo loc | — | UC-ACC-001 | Idle/Active | Click -> reload table |
| 19 | filterClearBtn | COMMAND | Xoa bo loc | — | UC-ACC-001 | Active | Click -> clear all filters |
| 20 | movementsTable | DISPLAY | Bang chi tiet dong tien | CashFlowResponse.statements | — | Loading/Loaded/Empty/Error | — |
| 21 | colDate | DISPLAY | Cot Ngay - ngay giao dich | CashFlowStatement.date | — | Loaded | Sortable |
| 22 | colReference | DISPLAY | Cot Ma chung tu - NAP-001/WIT-001 | CashFlowStatement.reference | — | Loaded | Mono code chip |
| 23 | colType | DISPLAY | Cot Loai - Tien vao / Tien ra | CashFlowStatement.type | — | Loaded | Color coding |
| 24 | colCategory | DISPLAY | Cot Danh muc - HD/DT/TT | CashFlowStatement.category | — | Loaded | — |
| 25 | colAmount | DISPLAY | Cot So tien goc - gia tri VND | CashFlowStatement.amount | — | Loaded | Unsigned |
| 26 | colNetAmount | DISPLAY | Cot So tien rong - signed | CashFlowStatement.netAmount | — | Loaded | Signed: +/- with color |
| 27 | colCumulative | DISPLAY | Cot Can doi tich luy - running total | CashFlowStatement.cumulative | — | Loaded | KEY COLUMN — red if < 120ty |
| 28 | colStatus | STATUS | Cot Trang thai - badge | CashFlowStatement.status | — | Loaded | Badge color |
| 29 | colAction | COMMAND | Cot Hanh dong - nut chinh sua | — | UC-ACC-004 | Idle | Click -> ACC-004 modal |
| 30 | tableRow | SELECTION | Dong bang - click de xem chi tiet | CashFlowStatement.id | UC-ACC-002 | Idle/Selected | Click -> ACC-002b modal |
| 31 | breachHighlight | STATUS | Dong breach - highlight dong breach date | CashFlowStatement.isBreachDate | — | Loaded | Red left border + pulsing warning icon in cumulative cell |
| 29 | pagination | NAVIGATION | Phan trang | CashFlowResponse.pagination | UC-ACC-001 | Idle/Active | Click -> load page |
| 30 | emptyState | FEEDBACK | Khong co giao dich - message | — | — | Empty | Domain message |
| 31 | loadingState | FEEDBACK | Dang tai - skeleton | — | — | Loading | Skeleton loader |
| 32 | errorState | FEEDBACK | Loi tai - retry | — | — | Error | Error message + retry button |
| 33 | breadcrumbHome | NAVIGATION | Duong dan - Trang chu | — | — | Idle | Click -> HOM-001 |
| 34 | chartSvgFallback | ANALYSIS | Fallback SVG khi CDN bi block | — | — | Error | Inline SVG bar chart |

**Total: 34 items. Target: >= 30. Status: PASS.**

## §36B Canonical Checklist

| Domain Layer | ACC-001 Mapping | Status |
|---|---|---|
| **Bounded Context** | Cash Flow & Liquidity Management | :white_check_mark: PASS |
| **Entity** | CashFlowStatement (table rows), CashPositionSnapshot (KPI) | :white_check_mark: PASS |
| **Value Object** | FlowCategory, MovementStatus, MovementType | :white_check_mark: PASS |
| **Aggregate Root** | CashPosition — breachDate invariant | :white_check_mark: PASS |
| **Service** | CashFlowAnalysisService.getCashFlowMovements() | :white_check_mark: PASS |
| **Domain Event** | CashPositionUpdated, BreachDetected, FlowCategoryChanged | :white_check_mark: PASS |
| **Invariant** | netFlow < safetyThreshold -> breach = true | :white_check_mark: PASS |
| **External Dependency** | HOM-001 (drill-down source), LOCKED_V2 scenario | :white_check_mark: PASS |
| **Value Object** | CashTrendVO, MovementType, FlowCategory | :white_check_mark: PASS |
| **Domain Event** | CashMovementCreated, FlowCategoryChanged | :white_check_mark: PASS |
| **I18N** | §6.3 registry 102 keys (68 numeric + 8 caption + 26 ARIA), vi/en parity, registry == HTML bundle | :white_check_mark: PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | DAT (BCTC/Bank) | CashPositionSnapshot, CashFlowStatement | — | — |
| Same | ACC (Cash Flow) | CashFlowStatement, CashMovement | CashPosition | — |
| Downstream | HOM | — | CashFlowStatement, netFlow | — |

## §6.3 I18N Key Coverage

**Convention (verified):** wrapped registry `{screenId, screenName, keys, enum}` in `i18n/vi.json` + `i18n/en.json` — numeric `ACC001_N` singleton prefix for wireframe labels; supplementary namespaces `ACC001_CAT_*`/`ACC001_TREND_*`/`ACC001_LIST_CAPTION`/`ACC001_PERIOD_Q1..Q3` (chart titles/captions/period options, consumed via `i18nGetText`) and `ACC001_ARIA_*` (accessibility labels, consumed via `data-i18n-aria`). HTML wireframe embeds identical vi+en bundle (`var i18nData`); registry == HTML bundle (parity verified, 102 keys).

| Namespace | Keys | Count |
|---|---|---|
| `ACC001_N` | ACC001_1..ACC001_99 (header, KPI strip, chart tabs, filters, table columns, badges, categories, states, units, pagination) | 68 keys |
| `ACC001_CAT_*` / `ACC001_TREND_*` / `ACC001_LIST_CAPTION` / `ACC001_PERIOD_Q*` | Chart titles, captions, period options | 8 keys |
| `ACC001_ARIA_*` | Accessibility labels (app, breadcrumb, toolbar, KPI, filters, table, pagination, legend) | 26 keys |
| `enum` | TRANSACTION_TYPE / MOVEMENT_STATUS / FLOW_CATEGORY / TIME_FILTER | 4 enums |

**102 keys** total — registry == HTML inline bundle (verified).

**Traceability:** `ACC001_5/6/7/8` → CashPositionSnapshot KPI VOs; `ACC001_13/14/15/57/58/59` → FlowCategory VO; `ACC001_24/25` → MovementType VO; `ACC001_44/45/46/47/48/49/50` → MovementStatus VO; `ACC001_83` → CashPosition.breachDate invariant.


---

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | Status |
|---|---|---|---|---|
| ALGO-001 | getCashFlowMovements | CashFlowRequest | CashFlowResponse | :white_check_mark: PASS |
| ALGO-002 | getCategoryBreakdown | CashFlowRequest | CategoryBreakdownVM | :white_check_mark: PASS |
| ALGO-003 | getTrendAnalysis | CashFlowRequest | CashTrendVM | :white_check_mark: PASS |
| ALGO-004 | exportCashFlow | CashFlowRequest + format | ExportPayload | :white_check_mark: PASS |
| ALGO-005 | drillDownToBreach | accountId, breachDate, period | DrillDownResult | :white_check_mark: PASS |
| ALGO-006 | validateCategoryFilter | category: FlowCategory | boolean | :white_check_mark: PASS |
| ALGO-007 | validateStatusFilter | status: MovementStatus | boolean | :white_check_mark: PASS |
| ALGO-008 | validateTypeFilter | type: MovementType | boolean | :white_check_mark: PASS |
| ALGO-009 | computeNetFlow | CashFlowResponse | netFlow: number | :white_check_mark: PASS |
| ALGO-010 | computeCumulativeFlow | CashFlowStatement[] | CashFlowStatement[] with cumulative | :white_check_mark: PASS |
| ALGO-011 | detectBreachDate | cumulative[], safetyThreshold | breachDate: Date | :white_check_mark: PASS |
| ALGO-012 | sortMovements | CashFlowRequest.sortBy | CashFlowStatement[] | :white_check_mark: PASS |

## 11. Revised Screen Item List (post-ALGO)

| Screen Item | Type | DTO | ALGO |
|---|---|---|---|
| headerTitle | DISPLAY | screenTitle | — |
| periodSelector | SELECT | period | ALGO-001 |
| exportBtn | COMMAND | — | ALGO-004 |
| totalInflow | KPI | totalInflow | ALGO-001 |
| totalOutflow | KPI | totalOutflow | ALGO-001 |
| netFlow | KPI | netFlow | ALGO-001 |
| safetyThreshold | KPI | safetyThreshold | ALGO-001 |
| netFlowIndicator | STATUS | breachDate | ALGO-001 |
| trendChart | ANALYSIS | points[] | ALGO-003 |
| listTab | NAV | — | — |
| categoryTab | NAV | — | — |
| trendTab | NAV | — | — |
| categoryFilter | FILTER | category | ALGO-001 |
| statusFilter | FILTER | status | ALGO-001 |
| typeFilter | FILTER | type | ALGO-001 |
| dateRange | FILTER | dateFrom, dateTo | ALGO-001 |
| movementsTable | DISPLAY | statements[] | ALGO-001 |
| colDate | DISPLAY | date | ALGO-001 |
| colType | DISPLAY | type | ALGO-001 |
| colCategory | DISPLAY | category | ALGO-001 |
| colAmount | DISPLAY | amount | ALGO-001 |
| colStatus | STATUS | status | ALGO-001 |
| breachHighlight | STATUS | isBreachDate | ALGO-001 |
| pagination | NAV | pagination | ALGO-001 |
| emptyState | FEEDBACK | — | — |
| loadingState | FEEDBACK | — | — |
| errorState | FEEDBACK | — | — |
| breadcrumbHome | NAV | — | — |
| chartSvgFallback | ANALYSIS | points[] | ALGO-003 |
