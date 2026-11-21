# CFN-002 — Entity Design

**Screen:** Đánh giá Sức khỏe Tài chính (Z-Score)
**Bounded Context:** CFO Analytics — BC-6 (Solvency: Altman Z, ICR, Debt/EBITDA, DSCR)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: ZScoreAnalysis (Aggregate Root / View Model)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Analysis identity | system |
| organizationId | UUID | required | Tổ chức | system |
| fromPeriod | string | required | Bắt đầu dải 12Q | user input |
| toPeriod | string | required | Kết thúc dải | user input |
| grain | Grain | default Q | Q / M / Y | user input |
| weightingScheme | BoTrongSo | required | Bộ trọng số Altman | user input |
| periods | string[] | required | Danh sách kỳ | UC-CFO-021 |
| rows | ZScoreRow[] | per metric | Bảng X1-X5 + Z + Vùng | UC-CFO-021 |
| gaugePeriod | string | nullable | Kỳ được chọn cho GaugeZ | user selection |
| gaugeZ | number | nullable | Giá trị Z kỳ chọn | UC-CFO-021 |

---

## Entity: ZScoreRow

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Row identity | system |
| analysisId | UUID | FK, required | Parent ZScoreAnalysis | FK |
| metricCode | string | required | Z / X1 / X2 / X3 / X4 / X5 | UC-CFO-021 |
| label | string | required | Nhãn tiếng Việt | UC-CFO-021 |
| values | (number/null)[] | per period | Giá trị theo kỳ | UC-CFO-021 |
| unit | string | Điểm / Lần | Đơn vị | UC-CFO-021 |
| certBadge | boolean[] | per period | Kỳ CERT? | GOV-001 |
| zones | (VungRuiRo)[] | per period | Vùng rủi ro | UC-CFO-021 |

---

## Entity: CovenantHeadroom

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Headroom identity | system |
| analysisId | UUID | FK, required | Parent ZScoreAnalysis | FK |
| covenantId | UUID | FK, nullable | Liên kết SET-CFN-102 | SET-CFN-102 |
| metricName | string | required | ICR / DebtEBITDA / DSCR | UC-CFO-022 |
| actualValues | (number/null)[] | per period | Giá trị thực tế | UC-CFO-022 |
| threshold | number | from SET-CFN-102 | Ngưỡng covenant | SET-CFN-102 |
| headroomPctValues | (number/null)[] | per period | % còn tới ngưỡng | UC-CFO-022 |
| statusValues | (CovenantStatus)[] | per period | OK / WARNING / BREACH | UC-CFO-022 |
| sparkData | number[] | per period | Spark line data | UC-CFO-022 |

---

## Value Objects

### ZScore

| Field | Type | Description |
|---|---|---|
| value | number | Altman Z-Score điểm số |
| source | string | BC-6 #236 |
| formula | string | w1×X1 + w2×X2 + w3×X3 + w4×X4 + w5×X5 |

### VungRuiRo

| Field | Type | Description |
|---|---|---|
| value | enum | SAFE / GREY / DISTRESS |
| label | string | "An toàn" / "Cảnh báo" / "Nguy hiểm" |
| color | string | xanh / vang / do |
| thresholds | object | Z > 2.99 / 1.81-2.99 / < 1.81 — cutoffs **UNVERIFIED** (VN calibration nội bộ; không khớp cutoff sách public 1.81/2.675 · private 1.21/2.90 — `BR-02-wp5-EXCEL-ZCutoff-001`; user decision 2026-11-12: giữ hiện tại) |

### X1_WC_TA

| Field | Type | Description |
|---|---|---|
| value | number | (Tài sản lưu động - Nợ ngắn hạn) / Tổng tài sản |
| formula | string | WC/TA |

### X2_RE_TA

| Field | Type | Description |
|---|---|---|
| value | number | LNST lũy kế / Tổng tài sản |
| formula | string | RE/TA |

### X3_EBIT_TA

| Field | Type | Description |
|---|---|---|
| value | number | EBIT / Tổng tài sản |
| formula | string | EBIT/TA |

### X4_BV_TD

| Field | Type | Description |
|---|---|---|
| value | number | VCSH / Tổng nợ phải trả |
| formula | string | Equity/TotalLiabilities |

### X5_S_TA

| Field | Type | Description |
|---|---|---|
| value | number | DoanhThuThuan / Tổng tài sản |
| formula | string | Sales/TA |

### BoTrongSo

| Field | Type | Description |
|---|---|---|
| value | enum | ALTMAN_ORIGINAL / ALTMAN_VN_PRIVATE |
| weights | number[] | [w1, w2, w3, w4, w5] |
| label | string | Altman gốc / Điều chỉnh VN chưa niêm yết |

### GaugeZ

| Field | Type | Description |
|---|---|---|
| value | number | Z kỳ chọn |
| zone | VungRuiRo | Vùng rủi ro |
| period | string | Kỳ được chọn |

### ICR

| Field | Type | Description |
|---|---|---|
| value | number | EBIT / ChiPhiLaiVay (lần) |
| source | string | BC-6 #128 |

### DebtEBITDA

| Field | Type | Description |
|---|---|---|
| value | number | Net Financial Debt / EBITDA (lần) |
| source | string | BC-6 #397 |

### DSCR

| Field | Type | Description |
|---|---|---|
| value | number | Debt Service Coverage Ratio (lần) |
| source | string | BC-6 #399 |

### HeadroomPct

| Field | Type | Description |
|---|---|---|
| value | number | (actual - threshold) / threshold × 100% |
| status | enum | OK / WARNING / BREACH |

---

## Enums

### VungRuiRoEnum

| Value | i18n | Color | Z Threshold | Description |
|---|---|---|---|---|
| SAFE | An toan | xanh | Z > 2.99 | Low bankruptcy risk |
| GREY | Canh bao | vang | 1.81 <= Z <= 2.99 | Uncertainty zone |
| DISTRESS | Nguy hiem | do | Z < 1.81 | High bankruptcy risk |

> **Caveat:** thresholds là **UNVERIFIED** (VN calibration nội bộ — không khớp cutoff sách: public 1.81/2.675, private 1.21/2.90 — `BR-02-wp5-EXCEL-ZCutoff-001`). User decision 2026-11-12: giữ giá trị hiện tại, label UNVERIFIED cho đến khi có evidence calibration.

### BoTrongSoEnum

| Value | Weights | Description |
|---|---|---|
| ALTMAN_ORIGINAL | [1.2, 1.4, 3.3, 0.6, 1.0] | Altman 1968 for public companies |
| ALTMAN_VN_PRIVATE | [0.717, 0.847, 3.107, 0.420, 0.998] | Altman adjusted for VN private companies (default) |

### CovenantStatusEnum

| Value | i18n | Description |
|---|---|---|
| OK | Tot | Headroom > NguongCanhBao |
| WARNING | Canh bao | 0 < Headroom <= NguongCanhBao |
| BREACH | Vi pham | actual < threshold |

### GrainEnum

| Value | i18n | Description |
|---|---|---|
| Q | Quy | Quarterly |
| M | Thang | Monthly |
| Y | Nam | Yearly |

---

## Relationships

```
ZScoreAnalysis (aggregate root / view model)
  1──n ZScoreRow
  1──n CovenantHeadroom
  ├── ZScore, X1-X5, VungRuiRo (value objects)
  ├── ICR, DebtEBITDA, DSCR, HeadroomPct (value objects)
  ├── GaugeZ (value object — bound to selected period)
  ├── BoTrongSo (enum — selects weighting scheme)
  └── B01 (WC, TA, Equity, Debt) + B02 (EBIT, Revenue, LNST) data sources
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ZScoreQuery` | metrics[], grain, from, to, weightingScheme | GET /analytics/matrix |
| `ExplainQuery` | kpiCode, periodId | GET /explain |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `ZScoreMatrixDTO` | periods, rows[], zones[] | ZScoreAnalysis + ZScoreRow |
| `ZScoreRowDTO` | metric, label, values[], unit, certBadge[] | ZScoreRow |
| `CovenantHeadroomDTO` | covenantId, metricName, actual, threshold, headroomPct, status | CovenantHeadroom |
| `ExplainDTO` | kpiCode, formula, lineage[], tooltipText | UI-EXPLAIN |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `RunZScoreAnalysisCommand` | from, to, grain, weightingScheme | POST /analytics/zscore/run |
| `SelectGaugePeriodCommand` | periodId | UI interaction — update gauge |

---

## Data Source

- **B01 BCTC**: Total Assets, Working Capital, Total Debt, Equity, Current Liabilities → X1, X2, X4
- **B02 BCTC**: EBIT, Revenue, Retained Earnings → X3, X5, Z
- **B03 BCTC**: Interest expense → ICR (#128)
- **SET-CFN-102**: Covenant thresholds (ICR min, Debt/EBITDA max, DSCR min)
- **BC Reference:** BC-6 (Altman Z-Score #236, ICR #128, Debt/EBITDA #397, DSCR #399)
