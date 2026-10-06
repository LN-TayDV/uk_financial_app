# CFN-002 — Domain Design

> **Bounded Context**: CFO Analytics (BC-3/4/5) — Financial Health / Solvency Analysis
> **Screen mapping**: CFN-001 (Dupont ROE hub) → CFN-002 (Z-Score drill-down) | CFN-102 (Covenant Settings)
> **Damodaran Refs**: BC-6 (#236 Z-Score, #128 ICR, #397 Debt/EBITDA, #399 DSCR)

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| **Bounded Context** | CFO Analytics (BC-3/4/5) — Financial Health & Solvency Analysis |
| **Sub-domain** | Solvency Risk Analytics |
| **Sub-domain Type** | Core |
| **Business Logic Pattern** | Domain Model |
| **Architecture** | Ports & Adapters |
| **Screen mapping** | CFN-001 (parent) → CFN-002 (main) → CFN-102 (covenant settings) |
| **Parent screen** | CFN-001 (Dupont ROE — Financial Health hub) |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `ZScoreComputed` | Z-Score and X1-X5 components calculated for a period range |
| `CovenantHeadroomComputed` | ICR, Debt/EBITDA, DSCR headroom calculated vs SET-CFN-102 thresholds |
| `CovenantBreachDetected` | Covenant metric fell below threshold (WARNING or BREACH) |
| `GaugePeriodSelected` | User selected a specific period for the GaugeZ display |
| `WeightingSchemeChanged` | User switched between ALTMAN_ORIGINAL and ALTMAN_VN_PRIVATE |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with |
|---|---|---|
| **Altman Z-Score** | Composite bankruptcy risk score = w1×X1 + w2×X2 + w3×X3 + w4×X4 + w5×X5 | BC-6 #236 |
| **VungRuiRo** | Risk zone classification: SAFE / GREY / DISTRESS | Altman 1968 |
| **X1 — WC/TA** | Working Capital / Total Assets = (Current Assets - Current Liabilities) / Total Assets | Altman X1 |
| **X2 — RE/TA** | Retained Earnings / Total Assets = Accumulated Net Profit / Total Assets | Altman X2 |
| **X3 — EBIT/TA** | EBIT / Total Assets | Altman X3 |
| **X4 — Equity/TD** | Book Value of Equity / Total Debt = VCSH / Total Liabilities | Altman X4 |
| **X5 — S/TA** | Net Sales / Total Assets | Altman X5 |
| **BoTrongSo** | Weighting scheme selection: ALTMAN_ORIGINAL or ALTMAN_VN_PRIVATE | SPEC §5 |
| **GaugeZ** | Selected-period Z score displayed on a gauge chart with colored zones | SPEC §4 |
| **ICR** | Interest Coverage Ratio = EBIT / Interest Expense | BC-6 #128 |
| **DebtEBITDA** | Net Financial Debt / EBITDA | BC-6 #397 |
| **DSCR** | Debt Service Coverage Ratio | BC-6 #399 |
| **HeadroomPct** | Percentage distance from actual value to covenant threshold | SPEC §5 |
| **CovenantHeadroom** | Covenant metric vs threshold with status OK/WARNING/BREACH | SET-CFN-102 |

---

## 4. Value Objects

### ZScore

| Field | Type | Description |
|---|---|---|
| `value` | `number` | Altman Z-Score value |
| `zone` | `VungRuiRo` | SAFE / GREY / DISTRESS |
| `weightingScheme` | `BoTrongSo` | Which weights were applied |
| `formula` | `string` | w1×X1 + w2×X2 + w3×X3 + w4×X4 + w5×X5 |

### VungRuiRo

| Field | Type | Description |
|---|---|---|
| `value` | `enum` | SAFE / GREY / DISTRESS |
| `label` | `string` | "An toàn" / "Cảnh báo" / "Nguy hiểm" |
| `color` | `string` | Green / Yellow / Red |
| `zThresholds` | `{ safe: 2.99, distress: 1.81 }` | Boundaries |

### X1_WC_TA

| Field | Type | Description |
|---|---|---|
| `value` | `number` | (CurrentAssets - CurrentLiabilities) / TotalAssets |
| `formula` | `string` | WC / TA |
| `dataSource` | `B01` | Current Assets, Current Liabilities, Total Assets |

### X2_RE_TA

| Field | Type | Description |
|---|---|---|
| `value` | `number` | Accumulated Undistributed Net Profit / Total Assets |
| `formula` | `string` | RE / TA |
| `dataSource` | `B02` | Retained Earnings, Total Assets |

### X3_EBIT_TA

| Field | Type | Description |
|---|---|---|
| `value` | `number` | EBIT / Total Assets |
| `formula` | `string` | EBIT / TA |
| `dataSource` | `B02` | EBIT, Total Assets |

### X4_BV_TD

| Field | Type | Description |
|---|---|---|
| `value` | `number` | Book Value of Equity / Total Liabilities |
| `formula` | `string` | Equity / TotalDebt |
| `dataSource` | `B01` | Equity (VCSH), Total Liabilities |

### X5_S_TA

| Field | Type | Description |
|---|---|---|
| `value` | `number` | Net Revenue / Total Assets |
| `formula` | `string` | Sales / TA |
| `dataSource` | `B02` | Net Sales, Total Assets |

### BoTrongSo

| Field | Type | Description |
|---|---|---|
| `value` | `enum` | ALTMAN_ORIGINAL / ALTMAN_VN_PRIVATE |
| `weights` | `[number, number, number, number, number]` | [w1, w2, w3, w4, w5] |
| `label` | `string` | "Altman gốc" / "Điều chỉnh VN chưa niêm yết" |
| `isDefault` | `boolean` | VN private is default |

**Weight values:**

| Scheme | w1 | w2 | w3 | w4 | w5 |
|---|---|---|---|---|---|
| ALTMAN_ORIGINAL | 1.2 | 1.4 | 3.3 | 0.6 | 1.0 |
| ALTMAN_VN_PRIVATE | 0.717 | 0.847 | 3.107 | 0.420 | 0.998 |

### GaugeZ

| Field | Type | Description |
|---|---|---|
| `zValue` | `number` | Z-Score for selected period |
| `zone` | `VungRuiRo` | Risk zone |
| `periodId` | `string` | Selected period ID |
| `xComponents` | `{ x1, x2, x3, x4, x5 }` | Component values for tooltip |

### ICR

| Field | Type | Description |
|---|---|---|
| `value` | `number` | EBIT / Interest Expense (times) |
| `source` | `string` | BC-6 #128 |
| `dataSource` | `B02 + B03` | EBIT, Interest Expense |

### DebtEBITDA

| Field | Type | Description |
|---|---|---|
| `value` | `number` | Net Financial Debt / EBITDA (times) |
| `source` | `string` | BC-6 #397 |
| `dataSource` | `B01 + B02` | Net Debt, EBIT, Depreciation |

### DSCR

| Field | Type | Description |
|---|---|---|
| `value` | `number` | Debt Service Coverage Ratio (times) |
| `source` | `string` | BC-6 #399 |
| `dataSource` | `B01 + B02` | Operating Cash Flow, Total Debt Service |

### HeadroomPct

| Field | Type | Description |
|---|---|---|
| `value` | `number` | (actual - threshold) / threshold × 100 (%) |
| `status` | `CovenantStatus` | OK / WARNING / BREACH |
| `covenantId` | `string` | Reference to SET-CFN-102 covenant |

---

## 5. Entity & Aggregate Root

### ZScoreAnalysis (Aggregate Root)

| Field | Type | Validation | Source |
|---|---|---|---|
| `id` | `UUID` | PK, auto | system |
| `organizationId` | `UUID` | required | system |
| `fromPeriod` | `string` | required, ISO period | user input |
| `toPeriod` | `string` | required, ISO period | user input |
| `grain` | `Grain` | default Q | user input |
| `weightingScheme` | `BoTrongSo` | required, default ALTMAN_VN_PRIVATE | user input |
| `periods` | `string[]` | non-empty | UC-CFO-021 |
| `zRows` | `ZScoreRow[]` | 6 rows (Z + X1..X5) | UC-CFO-021 |
| `zones` | `VungRuiRo[]` | per period | UC-CFO-021 |
| `gaugePeriod` | `string` | nullable, selected period | user selection |
| `gaugeZ` | `number` | nullable, Z value for gauge | computed |
| `covenantHeadrooms` | `CovenantHeadroom[]` | nullable, loaded on tab 2 | UC-CFO-022 |

### ZScoreRow

| Field | Type | Validation | Source |
|---|---|---|---|
| `id` | `UUID` | PK, auto | system |
| `analysisId` | `UUID` | FK to ZScoreAnalysis | FK |
| `metricCode` | `string` | Z / X1 / X2 / X3 / X4 / X5 | UC-CFO-021 |
| `label` | `string` | Vietnamese label | UC-CFO-021 |
| `values` | `(number | null)[]` | per period | UC-CFO-021 |
| `unit` | `string` | "Diem" / "Lần" / "lan" | UC-CFO-021 |
| `certBadge` | `boolean[]` | per period, GOV-001 | GOV-001 |
| `zones` | `VungRuiRo[]` | per period (Z row only) | UC-CFO-021 |

### CovenantHeadroom

| Field | Type | Validation | Source |
|---|---|---|---|
| `id` | `UUID` | PK, auto | system |
| `analysisId` | `UUID` | FK to ZScoreAnalysis | FK |
| `covenantId` | `UUID` | FK, from SET-CFN-102 | SET-CFN-102 |
| `tenNganHangVay` | `string` | Lender name | SET-CFN-102 |
| `metricName` | `string` | ICR / DebtEBITDA / DSCR | UC-CFO-022 |
| `actualValues` | `(number | null)[]` | per period | UC-CFO-022 |
| `threshold` | `number` | from SET-CFN-102 | SET-CFN-102 |
| `headroomPctValues` | `(number | null)[]` | per period | UC-CFO-022 |
| `statusValues` | `CovenantStatus[]` | per period | UC-CFO-022 |
| `sparkData` | `number[]` | per period, for sparkline | UC-CFO-022 |

---

## 6. Business Rules & Invariants

### BR-Z-001: Z-Score calculation (Altman Z)

```
Z = w1 × X1 + w2 × X2 + w3 × X3 + w4 × X4 + w5 × X5

Where:
  X1 = (CurrentAssets - CurrentLiabilities) / TotalAssets       = WC / TA
  X2 = RetainedEarnings / TotalAssets                            = RE / TA
  X3 = EBIT / TotalAssets                                       = EBIT / TA
  X4 = BookValueOfEquity / TotalLiabilities                     = Equity / TD
  X5 = NetSales / TotalAssets                                    = Sales / TA

Default scheme: ALTMAN_VN_PRIVATE
  [w1, w2, w3, w4, w5] = [0.717, 0.847, 3.107, 0.420, 0.998]

Source: Altman (1968), adjusted for VN private companies.
Damodaran: BC-6 #236
```

### BR-Z-002: Risk zone classification

```
if Z > 2.99         → VungRuiRo.SAFE      (An toàn)     — green
else if Z >= 1.81   → VungRuiRo.GREY      (Cảnh báo)    — yellow
else                 → VungRuiRo.DISTRESS  (Nguy hiểm)   — red

Source: Altman (1968) thresholds.
```

### BR-Z-003: ICR calculation

```
ICR = EBIT / InterestExpense

If ICR < covenant.threshold:
  status = (ICR < 0) ? BREACH : WARNING
Else:
  status = OK

Source: Damodaran BC-6 #128
```

### BR-Z-004: Debt/EBITDA calculation

```
EBITDA = EBIT + Depreciation + Amortization
NetFinancialDebt = TotalDebt - CashEquivalents
Debt/EBITDA = NetFinancialDebt / EBITDA

Source: Damodaran BC-6 #397
```

### BR-Z-005: DSCR calculation

```
DSCR = OperatingCashFlow / TotalDebtService
     = CFO / (PrincipalRepayment + InterestExpense)

Source: Damodaran BC-6 #399
```

### BR-Z-006: Headroom percentage

```
HeadroomPct = (actual - threshold) / threshold × 100

If headroomPct > NguongCanhBao (default 90%): status = OK
If headroomPct > 0 but <= 90%:                  status = WARNING
If actual < threshold:                            status = BREACH

NguongCanhBao default = 90% (configurable in SET-CFN-102).
```

### BR-Z-007: Weighting scheme change

```
Changing BoTrongSo MUST recompute Z and all VungRuiRo values.
GaugeZ MUST update if gaugePeriod is set.
Event WeightingSchemeChanged MUST be published.
```

### Invariant: Z-Score components must be non-null for Z calculation

```
If any Xi component is null for a period:
  → Z for that period = null
  → VungRuiRo = null (no zone classification)
  → Display "Thiếu chỉ tiêu BCTC cho Z-Score."
```

### Invariant: Covenant thresholds come from SET-CFN-102

```
CovenantHeadroom.threshold MUST come from SET-CFN-102 configuration.
If SET-CFN-102 has no covenant for a metric:
  → CovenantHeadroom not created for that metric
  → Tab 2 shows empty state with link to SET-CFN-102.
```

---

## 7. Domain State (LOCKED scenario)

**Scenario**: Company ABC, FY2025 — 12 quarters of financial data, Q2 2025 in DISTRESS zone

| Period  | X1 (WC/TA) | X2 (RE/TA) | X3 (EBIT/TA) | X4 (Equity/TD) | X5 (S/TA) | Z (VN Private) | Zone     |
|---------|------------|------------|--------------|----------------|-----------|----------------|----------|
| Q3 2023 | 0.22       | 0.18       | 0.09         | 0.55           | 1.20      | 3.21           | SAFE     |
| Q4 2023 | 0.20       | 0.20       | 0.10         | 0.52           | 1.25      | 3.15           | SAFE     |
| Q1 2024 | 0.18       | 0.21       | 0.08         | 0.48           | 1.18      | 2.87           | GREY     |
| Q2 2024 | 0.15       | 0.19       | 0.06         | 0.44           | 1.10      | 2.52           | GREY     |
| Q3 2024 | 0.12       | 0.18       | 0.05         | 0.41           | 1.05      | 2.31           | GREY     |
| Q4 2024 | 0.08       | 0.16       | 0.03         | 0.38           | 0.98      | 1.95           | GREY     |
| Q1 2025 | 0.05       | 0.14       | 0.02         | 0.35           | 0.92      | 1.72           | DISTRESS |
| Q2 2025 | 0.03       | 0.12       | 0.01         | 0.32           | 0.85      | 1.58           | DISTRESS |

**Covenant headroom (LOCKED)**:

| Covenant          | Metric      | Q2 2025 Actual | Threshold | Headroom % | Status  |
|-------------------|-------------|----------------|-----------|------------|---------|
| VietinBank A-123  | ICR         | 1.8            | 1.5       | 20%        | WARNING |
| VietinBank A-123  | Debt/EBITDA | 4.2            | 4.5       | -7%        | BREACH  |
| VietinBank A-123  | DSCR        | 0.95           | 1.0       | -5%        | BREACH  |

---

## 8. Domain Service

```typescript
class ZScoreAnalysisService {
    /**
     * UC-CFO-021: Run Z-Score analysis for a period range
     * ALGO-CFN-002-01
     */
    runZScoreAnalysis(query: ZScoreQuery): ZScoreMatrixDTO;

    /**
     * UC-CFO-021: Compute X1..X5 components for one period
     * ALGO-CFN-002-02
     */
    computeRatios(periodId: string, b01: B01DTO, b02: B02DTO): X1X5Components;

    /**
     * UC-CFO-021: Classify Z into VungRuiRo
     * ALGO-CFN-002-03
     */
    classifyZone(z: number | null): VungRuiRo | null;

    /**
     * UC-CFO-022: Compute covenant headroom
     * ALGO-CFN-002-04
     */
    computeCovenantHeadroom(
        query: HeadroomQuery,
        covenants: CovenantDTO[],
        b01: B01DTO,
        b02: B02DTO
    ): CovenantHeadroomDTO[];

    /**
     * UC-CFO-022: Compute ICR
     * ALGO-CFN-002-05
     */
    computeICR(ebit: number, interestExpense: number): number;

    /**
     * UC-CFO-022: Compute Debt/EBITDA
     * ALGO-CFN-002-06
     */
    computeDebtEBITDA(netDebt: number, ebit: number, depreciation: number): number;

    /**
     * UC-CFO-022: Compute DSCR
     * ALGO-CFN-002-07
     */
    computeDSCR(cfo: number, principalRepayment: number, interestExpense: number): number;

    /**
     * UC-CFO-022: Compute headroom percentage and status
     * ALGO-CFN-002-08
     */
    computeHeadroom(
        actual: number,
        threshold: number,
        direction: 'higher_is_better' | 'lower_is_better'
    ): { headroomPct: number; status: CovenantStatus };
}

interface X1X5Components {
    x1: number | null;  // WC / TA
    x2: number | null;  // RE / TA
    x3: number | null;  // EBIT / TA
    x4: number | null;  // Equity / TD
    x5: number | null;  // Sales / TA
}
```

---

## 9. Data Lineage

```
B01 BCTC (Balance Sheet)
  → Total Assets        → X1 (denom), X2 (denom), X3 (denom), X5 (denom)
  → Current Assets      → X1 (numerator: CA - CL)
  → Current Liabilities → X1 (numerator: CA - CL)
  → Equity (VCSH)       → X4 (numerator)
  → Total Liabilities   → X4 (denominator)
  → Net Debt (Debt - Cash) → Debt/EBITDA numerator

B02 BCTC (Income Statement)
  → EBIT                → X3 (numerator), ICR (numerator)
  → Net Sales           → X5 (numerator)
  → Retained Earnings   → X2 (numerator) [cumulative]
  → Depreciation/Amortization → Debt/EBITDA denominator
  → Interest Expense    → ICR (denominator)

B03 BCTC (Cash Flow — optional)
  → Operating Cash Flow → DSCR (numerator)
  → Principal Repayment → DSCR (denominator)

SET-CFN-102 (Covenant Configuration)
  → covenantId          → CovenantHeadroom.covenantId
  → threshold           → CovenantHeadroom.threshold
  → metricType          → CovenantHeadroom.metricName

GOV-001 (Certification)
  → certBadge per period → ZScoreRow.certBadge[]

Data flow:
  B01 + B02 → computeRatios() → X1..X5 → runZScoreAnalysis() → ZScoreMatrixDTO
                                                  → classifyZone() → VungRuiRo[]
                                                  → GaugeZ VO
  B01 + B02 + SET-CFN-102 → computeCovenantHeadroom() → CovenantHeadroomDTO[]
                                               → publish CovenantBreachDetected
```

---

## §6.1 Screen Item Traceability

> **Screen**: CFN-002 — Danh gia Suc khoe Tai chinh (Z-Score)
> **Screen Type**: S1 Analytics | **Density**: D2 | **Anchor**: zscoreTable
> **Screen Role**: main | **Pattern**: R-fin-L-03

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | screenTitle | DISPLAY | Page title | screenTitle | — | Static | — |
| 2 | tabZScore | NAVIGATION | Tab 1: Z-Score analysis | — | UC-CFO-021 | Idle/Active (default) | Click → tab 1 |
| 3 | tabCovenant | NAVIGATION | Tab 2: Covenant headroom | — | UC-CFO-022 | Idle | Click → tab 2 |
| 4 | periodRangeSelector | SELECT | Ky bao cao — from/to | ZScoreQuery.from, to | UC-CFO-021 | Idle/Selected | Change → reload |
| 5 | grainSelector | SELECT | Grain: Q/M/Y | ZScoreQuery.grain | UC-CFO-021 | Idle/Selected | Change → reload |
| 6 | weightingSchemeDropdown | SELECT | Bo trong so Altman | ZScoreQuery.weightingScheme | UC-CFO-021 | Idle/Selected | Change → WeightingSchemeChanged + reload |
| 7 | gaugeZ | ANALYSIS | Gauge Z — current period Z | gaugeZ.value | UC-CFO-021 | Loading/Loaded | Display colored zones |
| 8 | gaugeZoneLabel | DISPLAY | Zone name on gauge | gaugeZ.zone | UC-CFO-021 | Loaded | Color coded |
| 9 | gaugePeriodLabel | DISPLAY | Selected period on gauge | gaugePeriod | UC-CFO-021 | Loaded | — |
| 10 | zscoreTable | DISPLAY | Bang X1-X5 + Z per ky | ZScoreMatrixDTO.rows | UC-CFO-021 | Loading/Loaded/Empty/Error | — |
| 11 | colPeriod | DISPLAY | Cot Ky bao cao | periods[] | UC-CFO-021 | Loaded | — |
| 12 | colZ | DISPLAY | Cot Diem Z | rows["Z"].values | UC-CFO-021 | Loaded | Click row → select gauge period |
| 13 | colX1 | DISPLAY | Cot X1 — WC/TA | rows["X1"].values | UC-CFO-021 | Loaded | Tooltip VN |
| 14 | colX2 | DISPLAY | Cot X2 — RE/TA | rows["X2"].values | UC-CFO-021 | Loaded | Tooltip VN |
| 15 | colX3 | DISPLAY | Cot X3 — EBIT/TA | rows["X3"].values | UC-CFO-021 | Loaded | Tooltip VN |
| 16 | colX4 | DISPLAY | Cot X4 — Equity/TD | rows["X4"].values | UC-CFO-021 | Loaded | Tooltip VN |
| 17 | colX5 | DISPLAY | Cot X5 — Sales/TA | rows["X5"].values | UC-CFO-021 | Loaded | Tooltip VN |
| 18 | colZone | DISPLAY | Cot Vung rui ro — color badge | zones[] | UC-CFO-021 | Loaded | Color: green/yellow/red |
| 19 | colCert | DISPLAY | Cot CERT badge | rows[].certBadge | UC-CFO-021 | Loaded | — |
| 20 | zoneBackgroundChart | ANALYSIS | Line Z + band vung tren chart | ZScoreMatrixDTO | UC-CFO-021 | Loading/Loaded | Hover → tooltip |
| 21 | explainBtn | COMMAND | Mo explain dialog | — | UC-CFO-021 | Idle | Click → explain dialog |
| 22 | exportBtn | COMMAND | Xuat Excel | — | UC-CFO-021 | Idle/Active | Click → export |
| 23 | goToTsHub | COMMAND | Di toi TS Hub | — | — | Idle | Click → MAIN-TS-01 |
| 24 | goToCovenantSettings | COMMAND | Di toi SET-CFN-102 | — | UC-CFO-022 | Idle | Click → CFN-102 |
| 25 | covenantTable | DISPLAY | Bang covenant headroom | CovenantHeadroomDTO[] | UC-CFO-022 | Loading/Loaded/Empty | — |
| 26 | colLender | DISPLAY | Cot Ngan hang vay | CovenantHeadroomDTO.tenNganHangVay | UC-CFO-022 | Loaded | — |
| 27 | colMetric | DISPLAY | Cot Chi tieu | CovenantHeadroomDTO.metricName | UC-CFO-022 | Loaded | — |
| 28 | colActual | DISPLAY | Cot Gia tri thuc te | CovenantHeadroomDTO.actualValues | UC-CFO-022 | Loaded | — |
| 29 | colThreshold | DISPLAY | Cot Nguong | CovenantHeadroomDTO.threshold | UC-CFO-022 | Loaded | — |
| 30 | colHeadroom | DISPLAY | Cot Headroom % | CovenantHeadroomDTO.headroomPct | UC-CFO-022 | Loaded | Color: green/yellow/red |
| 31 | colCovenantStatus | STATUS | Cot Trang thai covenant | CovenantHeadroomDTO.status | UC-CFO-022 | Loaded | Badge color |
| 32 | colSparkline | ANALYSIS | Cot sparkline ICR/DebtEBITDA/DSCR | CovenantHeadroomDTO.sparkData | UC-CFO-022 | Loaded | — |
| 33 | covenantLineChart | ANALYSIS | Line chart ICR/DebtEBITDA/DSCR | CovenantHeadroomDTO[] | UC-CFO-022 | Loaded | — |
| 34 | loadingState | FEEDBACK | Skeleton loader | — | — | Loading | Skeleton |
| 35 | emptyState | FEEDBACK | Khong co du lieu | — | — | Empty | Message + link to SET-CFN-102 |
| 36 | errorState | FEEDBACK | Loi tai — retry | — | — | Error | Error message + retry |
| 37 | missingDataWarning | FEEDBACK | Thieu chi tieu BCTC | — | — | Loaded | "Thiếu chỉ tiêu BCTC cho Z-Score." |
| 38 | xComponentTooltip | FEEDBACK | Tooltip X1-X5 VN | ExplainDTO.tooltipText | UC-CFO-021 | Hover | Tooltip VN |
| 39 | explainDialog | DIALOG | Dialog giai thich Z-Score | ExplainDTO | UC-CFO-021 | Idle/Open | — |
| 40 | explainFormula | DISPLAY | Cong thuc Z-Score | ExplainDTO.formula | UC-CFO-021 | Open | — |
| 41 | explainLineage | DISPLAY | Nguon du lieu | ExplainDTO.lineage | UC-CFO-021 | Open | — |

**Total: 41 items. Target: >= 30. Status: PASS.**

### §6.2 Domain Traceability Summary

| Domain Layer | CFN-002 Mapping |
|---|---|
| **Bounded Context** | CFO Analytics (BC-3/4/5) — Financial Health & Solvency |
| **Sub-domain** | Solvency Risk Analytics (Core) |
| **Aggregate Root** | ZScoreAnalysis |
| **Entity** | ZScoreRow, CovenantHeadroom |
| **Value Objects** | ZScore, VungRuiRo, X1-X5, BoTrongSo, GaugeZ, ICR, DebtEBITDA, DSCR, HeadroomPct |
| **Enums** | VungRuiRo (SAFE/GREY/DISTRESS), BoTrongSo (ALTMAN_ORIGINAL/ALTMAN_VN_PRIVATE), CovenantStatus (OK/WARNING/BREACH), Grain (Q/M/Y) |
| **Domain Events** | ZScoreComputed, CovenantHeadroomComputed, CovenantBreachDetected, GaugePeriodSelected, WeightingSchemeChanged |
| **Domain Service** | ZScoreAnalysisService (8 methods) |
| **Business Rules** | BR-Z-001 through BR-Z-007 |
| **Invariants** | Xi components non-null → Z non-null; CovenantHeadroom.threshold from SET-CFN-102 |
| **Data Sources** | B01 (balance sheet), B02 (income statement), B03 (cash flow), SET-CFN-102 (covenant config), GOV-001 (certification) |

### §6.3 I18N Key Coverage

| i18n Key Prefix | Screen Item | Count |
|---|---|---|
| CFN002_1..20 | Header, Tabs, Period/Grain/Scheme selectors, KPI | 20 keys |
| CFN002_21..55 | Table columns (period, Z, X1-X5, zone, CERT), chart | 35 keys |
| CFN002_56..80 | Covenant tab (lender, metric, actual, threshold, headroom, status) | 25 keys |
| CFN002_81..100 | Action buttons, dialogs, empty/error states, tooltips | 20 keys |
| CFN002_ENUM | Enum labels (zone, scheme, covenant status, grain) | 16 keys |
| CFN002_TOOLTIP | X1-X5 tooltip VN descriptions | 5 keys |
| **Total** | | **121 keys** |

---

## 10. Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-CFN-002-01 | runZScoreAnalysis | ZScoreQuery (from, to, grain, weightingScheme) | ZScoreMatrixDTO | domain/service/ALGO-CFN-002-01_run-zscore-analysis.md |
| ALGO-CFN-002-02 | computeRatios | periodId, B01DTO, B02DTO | X1X5Components | domain/service/ALGO-CFN-002-02_compute-ratios.md |
| ALGO-CFN-002-03 | classifyZone | z: number \| null | VungRuiRo \| null | domain/service/ALGO-CFN-002-03_classify-zone.md |
| ALGO-CFN-002-04 | computeCovenantHeadroom | HeadroomQuery, CovenantDTO[], B01DTO, B02DTO | CovenantHeadroomDTO[] | domain/service/ALGO-CFN-002-04_compute-covenant-headroom.md |
| ALGO-CFN-002-05 | computeICR | ebit: number, interestExpense: number | number | domain/service/ALGO-CFN-002-05_compute-icr.md |
| ALGO-CFN-002-06 | computeDebtEBITDA | netDebt: number, ebit: number, depreciation: number | number | domain/service/ALGO-CFN-002-06_compute-debt-ebitda.md |
| ALGO-CFN-002-07 | computeDSCR | cfo: number, principal: number, interest: number | number | domain/service/ALGO-CFN-002-07_compute-dscr.md |
| ALGO-CFN-002-08 | computeHeadroom | actual, threshold, direction | { headroomPct, status } | domain/service/ALGO-CFN-002-08_compute-headroom.md |
