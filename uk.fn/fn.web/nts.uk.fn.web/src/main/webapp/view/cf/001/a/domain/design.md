# CFN-001 — Domain Design

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | CFN (CFO Analytics / Cash Flow / Financial Analysis) |
| Sub-domain | Core (competitive analytics algorithms) |
| Sub-domain Type | Core |
| Business Logic Pattern | Domain Model |
| Architecture | Ports & Adapters |
| Screen mapping | HOM-001 → CFN-001 → CFN-002 (Z-Score) / CFN-003 (Capital Budgeting) / CFN-004 (Strategy) |

## 2. Domain Events

| Event | Description |
|---|---|
| `PeriodROECalculated` | ROE computed for a reporting period |
| `DupontAnalysisRun` | Multi-period Dupont analysis loaded |
| `ROICComputed` | ROIC, EconomicSpread, EVA computed for a period |
| `EVAComputed` | Economic Value Added computed and published |

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| ROE | Return on Equity = LNST / VCSH | fn-formula.md #30 |
| DupontFactors | 3-factor decomposition: Margin × Turnover × Leverage | Standard Altman/Dupont |
| ROIC | Return on Invested Capital = NOPAT / CI_prev | fn-formula.md #234 |
| EconomicSpread | ROIC − WACC | fn-formula.md #233 |
| EVA | Economic Value Added = NOPAT − WACC × CI | fn-formula.md #141 |
| NOPAT | Net Operating Profit After Tax = EBIT × (1 − T) | fn-formula.md §3; STEP1_MASTER.md §B-1 |
| WACC | Weighted Average Cost of Capital = We×Ke + Wd×Kd×(1−T) | fn-formula.md #147; STEP1_MASTER.md §B-1 |
| EconomicSpread | ROIC − WACC — positive means value creation | fn-formula.md #233 |
| EVA | Economic Value Added = (ROIC − WACC) × CI | fn-formula.md #141 |
| CAGR | Compound Annual Growth Rate = (End/Begin)^(1/Years) − 1 | fn-formula.md §1 (#159) |
| SGR | Sustainable Growth Rate = ROE × (1 − DividendPayoutRatio) | BC-3 #146 |
| AnalysisMode | Operating mode: RANGE (multi-period), SINGLE (one period), COMPARE_2 (waterfall) | Screen control |
| Grain | Period grain: Q (quarterly), M (monthly), Y (yearly) | Screen control |
| OnlyCertified | Filter — if true, display only periods with CERT badge | GOV-001 |

## 4. Value Objects

### ROE

| Field | Type | Description |
|---|---|---|
| value | number | LNST / VCSH (%) |
| source | string | B02 (LNST) + B01 (VCSH) |
| formula | string | fn-formula.md #30 |
| period | string | ISO period label |
| certBadge | boolean | Period certified on GOV-001 |

### BienLoiNhuanRong (Net Profit Margin)

| Field | Type | Description |
|---|---|---|
| value | number | LNST / DoanhThuThuan (%) |
| source | string | B02 (LNST, DoanhThuThuan) |
| formula | string | fn-formula.md #22-25 |
| period | string | ISO period label |

### VongQuayTaiSan (Asset Turnover)

| Field | Type | Description |
|---|---|---|
| value | number | DoanhThuThuan / TongTaiSan (lần) |
| source | string | B02 (DoanhThuThuan) + B01 (TongTaiSan) |
| period | string | ISO period label |

### HeSoDonBay (Financial Leverage)

| Field | Type | Description |
|---|---|---|
| value | number | TongTaiSan / VCSH (lần) |
| source | string | B01 (TongTaiSan + VCSH) |
| period | string | ISO period label |
| interpretation | string | > 1 means using debt financing |

### ROIC

| Field | Type | Description |
|---|---|---|
| value | number | NOPAT / InvestedCapital (%) |
| source | string | BC-3 fn-formula.md #234 |
| nopat | MonetaryAmount | EBIT × (1 − CITRate) |
| investedCapital | MonetaryAmount | Prior-year Capital Invested |
| period | string | ISO period label |

### EconomicSpread

| Field | Type | Description |
|---|---|---|
| value | number | ROIC − WACC (điểm %) |
| source | string | fn-formula.md #233 |
| interpretation | string | > 0: tạo giá trị; < 0: phá hủy giá trị |
| wacc | number | From SET-CFN-101 |

### EVA

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | (ROIC − WACC) × InvestedCapital |
| source | string | fn-formula.md #141 |
| interpretation | string | > 0 tạo giá trị cho cổ đông |

### RevGrowth

| Field | Type | Description |
|---|---|---|
| value | number | YoY revenue growth (%) |
| source | string | BC-3 fn-formula.md §1 |

### SGR

| Field | Type | Description |
|---|---|---|
| value | number | ROE × (1 − DividendPayoutRatio) (%) |
| source | string | BC-3 #146 |

### DeltaQoQ

| Field | Type | Description |
|---|---|---|
| value | number | % change vs previous period |
| direction | string | up / down / neutral |

### DeltaYoY

| Field | Type | Description |
|---|---|---|
| value | number | % change vs same period prior year |
| direction | string | up / down / neutral |

### CAGR

| Field | Type | Description |
|---|---|---|
| value | number | (Ending / Beginning)^(1/n) − 1 (%) |
| periods | integer | Number of years in range |
| beginValue | number | Starting value |
| endValue | number | Ending value |

### NOPAT

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | EBIT × (1 − CITRate) |
| source | string | fn-formula.md §3; STEP1_MASTER.md §B-1 |
| taxRate | number | CIT rate (standard 20% per VBHN_2015 Điều 10) |

### WACC

| Field | Type | Description |
|---|---|---|
| value | number | We×Ke + Wd×Kd×(1−T) (%) |
| source | string | fn-formula.md #147; STEP1_MASTER.md §B-1 |
| ke | number | Cost of equity from CAPM |
| kd | number | Pre-tax cost of debt from synthetic rating |
| weights | {we: number, wd: number} | Capital structure weights |
| taxRate | number | CIT rate 20% per VBHN_2015 |

### AnalysisMode

| Value | i18n | Description |
|---|---|---|
| RANGE | Da ky | Multi-period analysis (default) |
| SINGLE | Don ky | Single period |
| COMPARE_2 | So sanh 2 ky | Waterfall comparison of 2 periods |

### Grain

| Value | i18n | Description |
|---|---|---|
| Q | Quy | Quarterly |
| M | Thang | Monthly |
| Y | Nam | Yearly |

### OnlyCertified

| Field | Type | Description |
|---|---|---|
| value | boolean | Nếu true, filter chỉ kỳ đã CERT trên GOV-001 |

## 5. Entity & Aggregate Root

### DupontAnalysis (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Analysis identity | system |
| organizationId | UUID | required | Tổ chức | system |
| fromPeriod | string | required | Bắt đầu dải kỳ | user input |
| toPeriod | string | required | Kết thúc dải kỳ | user input |
| grain | Grain | required | Q / M / Y | user input |
| analysisMode | AnalysisMode | required | RANGE / SINGLE / COMPARE_2 | user input |
| onlyCertified | boolean | default false | Chỉ hiển thị kỳ CERT | user input |
| metrics | MetricRow[] | computed | Các metric theo kỳ | UC-CFO-011 |
| roicAnalysis | ROICAnalysis | optional | Tab ROIC / Kinh tế | UC-CFO-013 |

### MetricRow

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Row identity | system |
| analysisId | UUID | FK, required | Parent DupontAnalysis | FK |
| metricCode | string | required | VD: ROE, margin, turnover, leverage | UC-CFO-011 |
| label | string | required | Nhãn tiếng Việt | UC-CFO-011 |
| unit | string | % / lan / ty | Đơn vị | UC-CFO-011 |
| values | (number/null)[] | per period | Giá trị từng kỳ | UC-CFO-011 |
| certBadge | boolean[] | per period | Kỳ đã CERT? | GOV-001 |
| deltaQoQ | (number/null)[] | per period | Δ theo quý | UC-CFO-011 |
| deltaYoY | (number/null)[] | per period | Δ theo năm | UC-CFO-011 |
| cagr | number/null | single | CAGR trên dải | UC-CFO-011 |

### ROICAnalysis

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Analysis identity | system |
| analysisId | UUID | FK, required | Parent DupontAnalysis | FK |
| periods | string[] | required | Dải kỳ | UC-CFO-013 |
| nopatValues | (number/null)[] | per period | NOPAT per kỳ | UC-CFO-013 |
| investedCapitalValues | (number/null)[] | per period | Invested Capital per kỳ | UC-CFO-013 |
| roicValues | (number/null)[] | per period | ROIC = NOPAT/IC per kỳ | UC-CFO-013 |
| waccValues | number[] | per period | WACC per kỳ (from SET-CFN-101) | UC-CFO-013 |
| spreadValues | (number/null)[] | per period | EconomicSpread = ROIC − WACC | UC-CFO-013 |
| evaValues | (number/null)[] | per period | EVA = Spread × IC | UC-CFO-013 |
| sgrValues | (number/null)[] | per period | SGR per kỳ | UC-CFO-013 |

## 6. Business Rules & Invariants

### BR-CFN-001-A: Three-Factor Dupont Decomposition

```
ROE = LNST / VCSH
     = (LNST / DT) × (DT / TA) × (TA / VCSH)
     = BienLoiNhuanRong × VongQuayTaiSan × HeSoDonBay

Trong đó:
  BienLoiNhuanRong = LNST / DoanhThuThuan         (fn-formula.md #22-25)
  VongQuayTaiSan   = DoanhThuThuan / TongTaiSan
  HeSoDonBay       = TongTaiSan / VCSH
                   = 1 / (1 − Nợ/VCSH)
```

**Invariant:** ROE = BienLoiNhuanRong × VongQuayTaiSan × HeSoDonBay (within floating-point tolerance).

### BR-CFN-001-B: ROIC Calculation

```
NOPAT = EBIT × (1 − T)                          fn-formula.md §3
ROIC  = NOPAT / CI_prev                         fn-formula.md #234
T     = 20% standard CIT rate                    VBHN_2015 Điều 10

CI_prev = Capital Invested (prior year)
```

### BR-CFN-001-C: Economic Value Added

```
EconomicSpread = ROIC − WACC                    fn-formula.md #233
EVA            = NOPAT − WACC × CI_prev         fn-formula.md #141
WACC           = We×Ke + Wd×Kd×(1−T)           fn-formula.md #147; STEP1_MASTER.md §B-1

EVA > 0 → tạo giá trị cho cổ đông
EVA < 0 → tiêu tốn giá trị cổ đông
```

### BR-CFN-001-D: Sustainable Growth Rate

```
SGR = ROE × (1 − DividendPayoutRatio)          BC-3 #146
    = ROE × RetentionRatio
```

### BR-CFN-001-E: CAGR

```
CAGR = (Giá trị_cuối / Giá trị_đầu)^(1/số_năm) − 1    fn-formula.md §1 (#159)
Years = (end − begin) / 365.25
```

### BR-CFN-001-F: ΔQoQ / ΔYoY Interpretation

```
ΔQoQ = (value_t − value_{t−1}) / value_{t−1} × 100
ΔYoY = (value_t − value_{t−n}) / value_{t−n} × 100    (n = grain-dependent)
direction = 'up' if Δ > 0, 'down' if Δ < 0, 'neutral' if Δ ≈ 0
```

### BR-CFN-001-G: WACC Chain (SET-CFN-101 prerequisite)

```
Rf   → Treasury yield / Damodaran ERP website
ERP  → Damodaran ERP website
CRP  → wacccalc "Country risk" (Damodaran)
β_U  → wacccalc "Global industry averages"
ICR  → EBIT / Interest Expense
Kd   → Rf + Spread (synthetic rating)
Ke   → Rf + β_L × (ERP + CRP)
WACC → We×Ke + Wd×Kd×(1−T)                        fn-formula.md #147

WACC must be configured in SET-CFN-101 before ROIC / EconomicSpread / EVA tab is active.
```

## 7. Domain State (LOCKED scenario)

**Scenario: CFN-001 opened with 8 quarters of data (Q1/2024–Q4/2025), WACC pre-configured, all periods certified.**

```
DupontAnalysis {
  id: uuid-001
  organizationId: org-001
  fromPeriod: "2024-Q1"
  toPeriod: "2025-Q4"
  grain: Q
  analysisMode: RANGE
  onlyCertified: false
  metrics: [
    MetricRow { metricCode: "ROE",       label: "ROE",       unit: "%",   values: [12.4, 13.1, 11.8, 14.2, 13.9, 15.1, 14.8, 16.2], certBadge: [T,T,T,T,T,T,T,T], cagr: 3.4 },
    MetricRow { metricCode: "margin",    label: "Biên LN ròng", unit: "%", values: [8.2, 8.5, 7.9, 9.1, 8.7, 9.4, 9.0, 9.8], certBadge: [...], cagr: 2.2 },
    MetricRow { metricCode: "turnover",  label: "Vòng quay TS", unit: "lan", values: [0.85, 0.88, 0.82, 0.91, 0.89, 0.93, 0.91, 0.95], certBadge: [...], cagr: 1.4 },
    MetricRow { metricCode: "leverage",  label: "Đòn bẩy", unit: "lan", values: [1.78, 1.76, 1.81, 1.74, 1.77, 1.72, 1.74, 1.70], certBadge: [...], cagr: -0.6 },
  ]
  roicAnalysis: ROICAnalysis {
    periods: ["2024-Q1", ..., "2025-Q4"]
    nopatValues: [85.2, 89.1, ...]
    investedCapitalValues: [620.0, 635.0, ...]
    roicValues: [13.7, 14.0, ...]
    waccValues: [10.2, 10.2, ...]
    spreadValues: [3.5, 3.8, ...]
    evaValues: [21.7, 24.1, ...]
    sgrValues: [9.9, 10.5, ...]
  }
}
```

## 8. Domain Service

```typescript
// ── TypeScript signatures ──────────────────────────────────────────────

// Query / Command DTOs
interface MatrixQuery {
  metrics: (
    | 'ROE' | 'margin' | 'turnover' | 'leverage'
    | 'ROIC' | 'spread' | 'EVA' | 'SGR' | 'revGrowth'
  )[]
  grain: Grain
  from: string
  to: string
  onlyCertified: boolean
}

interface SeriesQuery {
  series_id: string[]
  from: string
  to: string
  grain: Grain
}

interface RunAnalysisCommand {
  from: string
  to: string
  grain: Grain
  analysisMode: AnalysisMode
  onlyCertified: boolean
  metrics: string[]
}

// Result DTOs
interface MatrixDTO {
  periods: string[]
  rows: MatrixRowDTO[]
  deltaQoQ: Record<string, Record<string, number | null>>
  deltaYoY: Record<string, Record<string, number | null>>
  cagr: Record<string, number | null>
}

interface MatrixRowDTO {
  metric: string
  label: string
  values: (number | null)[]
  unit: '%' | 'lần' | 'tỷ'
  certBadge: boolean[]
}

interface SeriesDTO {
  series_id: string
  periods: string[]
  values: (number | null)[]
  unit: '%' | 'lần' | 'tỷ'
}

interface ROICResultDTO {
  periods: string[]
  nopat: (number | null)[]
  investedCapital: (number | null)[]
  roic: (number | null)[]
  wacc: number[]
  spread: (number | null)[]
  eva: (number | null)[]
  sgr: (number | null)[]
}

// ── Service interface ─────────────────────────────────────────────────

interface IDupontAnalysisService {
  /** UC-CFO-011: Phân tích ROE đa kỳ */
  runMultiPeriodAnalysis(cmd: RunAnalysisCommand): Promise<MatrixDTO>

  /** UC-CFO-012: So sánh 2 kỳ (waterfall decomposition) */
  compareTwoPeriods(
    periodA: string,
    periodB: string,
    grain: Grain
  ): Promise<WaterfallDecompositionDTO>

  /** UC-CFO-013: Tab ROIC / Kinh tế */
  computeROICAnalysis(
    from: string,
    to: string,
    grain: Grain,
    wacc: number
  ): Promise<ROICResultDTO>

  /** Get time series for chart rendering */
  getSeriesData(query: SeriesQuery): Promise<SeriesDTO[]>
}

interface WaterfallDecompositionDTO {
  periodA: string
  periodB: string
  roeA: number
  roeB: number
  deltaRoe: number
  contributions: {
    label: string
    deltaValue: number   // positive contribution to ΔROE
    fromValue: number    // component value at period A
    toValue: number      // component value at period B
  }[]
  waterfallSteps: {
    label: string
    cumulativeFrom: number
    cumulativeTo: number
    delta: number
  }[]
}

// ── Algorithm references ──────────────────────────────────────────────

// ALGO-CFN-001-A: Dupont decomposition
//   ROE = LNST/VCSH = margin × turnover × leverage
//   File: fn.ctx/.../dom/dupont/dupont_service.py
//   Inputs: LNST (B02), DoanhThuThuan (B02), TongTaiSan (B01), VCSH (B01)
//   Output: ROE + 3 factors per period

// ALGO-CFN-001-B: ROIC / EVA
//   NOPAT = EBIT × (1 − T)
//   ROIC = NOPAT / CI_prev
//   Spread = ROIC − WACC
//   EVA = NOPAT − WACC × CI_prev
//   File: fn.ctx/.../dom/roic/roic_service.py
//   Inputs: EBIT (B02), CITRate (sys-tax-params.json), CI_prev (B01), WACC (SET-CFN-101)

// ALGO-CFN-001-C: CAGR
//   CAGR = (End/Begin)^(1/Years) − 1
//   File: fn.ctx/.../dom/formula/formula_catalog.py (#159)
//   Inputs: begin value, end value, number of years

// ALGO-CFN-001-D: ΔQoQ / ΔYoY
//   ΔQoQ = (v_t − v_{t−1}) / v_{t−1}
//   ΔYoY = (v_t − v_{t−n}) / v_{t−n}  (n = 4 for Q, 12 for M, 1 for Y)
//   File: fn.ctx/.../dom/analytics/delta_service.py
```

## 9. Data Lineage

### §6.1 Screen Item Traceability

| Screen Item | Data Source | API / Formula | Lineage |
|---|---|---|---|
| ROE column per period | B02 (LNST) + B01 (VCSH) | MatrixDTO.rows[ROE] | B02:LNST, B01:VCSH |
| Biên LN ròng per period | B02 (LNST, DoanhThuThuan) | MatrixDTO.rows[margin] | B02:LNST, B02:DoanhThuThuan |
| Vòng quay TS per period | B02 (DoanhThuThuan) + B01 (TongTaiSan) | MatrixDTO.rows[turnover] | B02:DoanhThuThuan, B01:TongTaiSan |
| Đòn bẩy per period | B01 (TongTaiSan, VCSH) | MatrixDTO.rows[leverage] | B01:TongTaiSan, B01:VCSH |
| ΔQoQ / ΔYoQ | Computed from values | MatrixDTO.deltaQoQ / deltaYoY | Derived from above |
| CAGR row | Computed from first/last values | MatrixDTO.cagr | fn-formula.md #159 |
| ROIC per period | B02 (EBIT) + SET-CFN-101 (WACC) + B01 (CI) | ROICResultDTO.roic | fn-formula.md #234 |
| EconomicSpread per period | ROIC − WACC | ROICResultDTO.spread | fn-formula.md #233 |
| EVA per period | NOPAT − WACC × CI | ROICResultDTO.eva | fn-formula.md #141 |
| WACC | SET-CFN-101 (WACC) | ROICResultDTO.wacc | fn-formula.md #147; STEP1_MASTER.md §B-1 |
| SGR per period | ROE × (1 − PayoutRatio) | ROICResultDTO.sgr | BC-3 #146 |
| CERT badge | GOV-001 | MatrixDTO.rows[].certBadge | GOV-001 |
| Chart series (4 lines) | SeriesDTO[] | GET /analytics/series | SeriesDTO series_id: cfo.roe, cfo.margin, cfo.turnover, cfo.leverage |

### §6.2 Domain Traceability Summary

| Domain | Policy Source | Status |
|---|---|---|
| ROE / Dupont | fn-formula.md #30, #22-25 | SOUND |
| ROIC / EVA / Spread | fn-formula.md #234, #233, #141 | SOUND |
| WACC chain | fn-formula.md #147, STEP1_MASTER.md §B-1 | SOUND — B-1 READY FOR STEP-2 |
| CIT rate | VBHN_2015 Điều 10 (TNDN 20%) | SOUND |
| VAS/IFRS BCTC | TT 133/2016 (VAS), TT 99/2025 (IFRS) | SOUND — STEP1_MASTER.md §B-5 |

### §6.3 I18N Key Coverage

| Key | VN | EN | Used In |
|---|---|---|---|
| CFN001.title | Phân tích Dupont | Dupont Analysis | Screen header |
| CFN001.tab.roe | ROE | ROE | Tab label |
| CFN001.tab.roic | ROIC / Kinh tế | ROIC / Economic | Tab label |
| CFN001.metric.roe | ROE | Return on Equity | Table row label |
| CFN001.metric.margin | Biên LN ròng | Net Profit Margin | Table row label |
| CFN001.metric.turnover | Vòng quay TS | Asset Turnover | Table row label |
| CFN001.metric.leverage | Đòn bẩy | Financial Leverage | Table row label |
| CFN001.metric.roic | ROIC | ROIC | Table row label |
| CFN001.metric.spread | Chênh lệch kinh tế | Economic Spread | Table row label |
| CFN001.metric.eva | EVA | Economic Value Added | Table row label |
| CFN001.metric.sgr | Tỷ lệ tăng trưởng bền vững | Sustainable Growth Rate | Table row label |
| CFN001.dupont.formula | ROE = Biên × Vòng quay × Đòn bẩy | ROE = Margin × Turnover × Leverage | Tooltip |
| CFN001.mode.range | Đa kỳ | Multi-period | Mode selector |
| CFN001.mode.single | Đơn kỳ | Single period | Mode selector |
| CFN001.mode.compare2 | So sánh 2 kỳ | Compare 2 periods | Mode selector |
| CFN001.grain.Q | Quý | Quarter | Grain selector |
| CFN001.grain.M | Tháng | Month | Grain selector |
| CFN001.grain.Y | Năm | Year | Grain selector |
| CFN001.cert.certified | Đã CERT | Certified | Badge |
| CFN001.wacc.required | Cần thiết lập WACC tại Cài đặt CFN-101 | WACC required — set in CFN-101 Settings | ROIC tab banner |
| CFN001.eva.positive | Tạo giá trị | Value created | Interpretation |
| CFN001.eva.negative | Phá hủy giá trị | Value destroyed | Interpretation |

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-CFN-001-A | dupontDecomposition | LNST, DoanhThuThuan, TongTaiSan, VCSH per period | ROE, BienLoiNhuanRong, VongQuayTaiSan, HeSoDonBay | fn.ctx/.../dom/dupont/dupont_service.py |
| ALGO-CFN-001-B | computeROIC | EBIT[], CITRate, CI_prev[], WACC[] | ROIC[], Spread[], EVA[], NOPAT[] | fn.ctx/.../dom/roic/roic_service.py |
| ALGO-CFN-001-C | computeDelta | value series | ΔQoQ[], ΔYoY[] | fn.ctx/.../dom/analytics/delta_service.py |
| ALGO-CFN-001-D | computeCAGR | beginValue, endValue, years | CAGR | fn.ctx/.../dom/formula/formula_catalog.py (#159) |
| ALGO-CFN-001-E | computeSGR | ROE[], DividendPayoutRatio[] | SGR[] | fn.ctx/.../dom/sgr/sgr_service.py |
| ALGO-CFN-001-F | waterfallDecomposition | periodA metrics, periodB metrics | waterfallSteps[] | fn.ctx/.../dom/dupont/waterfall_service.py |
