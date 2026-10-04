# TSX-001 — Entity Design

**Screen:** Workspace Đa kỳ (bảng × chart)
**Bounded Context:** Time Series Analytics (BC-3, BC-5)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: AnalysisWorkspace (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Workspace identity | system |
| grain | Grain | required | Tháng/Quý/Năm | UI selection |
| fromPeriod | PeriodId | required | Kỳ bắt đầu | SET-TS-01 |
| toPeriod | PeriodId | required | Kỳ kết thúc | SET-TS-01 |
| analysisMode | AnalysisMode | required, default RANGE | Mode phân tích | SPEC §6 |
| metricIds | string[] | required, 1..8 | Danh sách metric | UI multi-select |
| onlyCertified | boolean | default false | Chỉ kỳ CERT | SPEC §5 |
| scenario | Scenario | default Actual | Kịch bản | SPEC §5 |
| brushRange | PeriodRange | nullable | Lọc brush chart | UI interaction |

**Invariant:** `metricIds.length` ≤ 8 (BR-TSX-001)
**Invariant:** `fromPeriod` ≤ `toPeriod`

---

## Entity: MetricRow (View Model)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| metricId | string | PK | Mã KPI (#CT30) | SET-TS-01 |
| metricName | string | required | Tên KPI | SET-TS-01 |
| values | (number|null)[] | computed | Giá trị từng kỳ | API response |
| deltaQoQ | (number|null)[] | computed | Δ quarter-over-quarter | BC-5 |
| deltaYoY | (number|null)[] | computed | Δ year-over-year | BC-5 |
| certified | string[] | from response | Kỳ đã CERT | GOV-001 |

---

## Entity: KPIHeadline (View Model)

| Field | Type | Description | Source |
|---|---|---|---|
| latest | number | Giá trị kỳ cuối | BC-5 |
| deltaQoQ | number | Δ so với kỳ trước | BC-5 |
| deltaYoY | number | Δ so với cùng kỳ năm trước | BC-5 |
| cagr | number | CAGR dải (n≥3 kỳ) | BC-3 |
| ttm | number | Trailing 12M (grain M) | BC-3 |

---

## Value Objects

### Grain

| Field | Type | Description |
|---|---|---|
| value | 'M' \| 'Q' \| 'Y' | Month/Quarter/Year |

### PeriodId

| Field | Type | Description |
|---|---|---|
| year | number | 2026 |
| grain | 'M' \| 'Q' \| 'Y' | 2026-Q2 |
| label | string | Label for display |

### PeriodRange

| Field | Type | Description |
|---|---|---|
| from | PeriodId | Kỳ bắt đầu brush |
| to | PeriodId | Kỳ kết thúc brush |

---

## Enums

### AnalysisMode

| Value | i18n | Description |
|---|---|---|
| RANGE | Dải | Phân tích theo dải kỳ (default) |
| YTD | YTD | Year-to-date |
| QTD | QTD | Quarter-to-date |
| CAGR | CAGR | Compound Annual Growth Rate |

### Scenario

| Value | i18n | Description |
|---|---|---|
| Actual | Thực tế | Dữ liệu đã chốt |
| Budget | Ngân sách | Dữ liệu budget |
| Forecast | Dự báo | Dữ liệu forecast |

---

## Relationships

```
AnalysisWorkspace (aggregate root)
  1──n MetricRow
  1──n KPIHeadline
  ├── Grain (value object)
  ├── PeriodId (value object)
  ├── AnalysisMode (enum)
  └── Scenario (enum)
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `MatrixQuery` | metrics[], grain, fromPeriodId, toPeriodId, certifiedOnly, scenario | GET /analytics/matrix |
| `SeriesQuery` | series_id[], fromPeriodId, toPeriodId | GET /analytics/series |
| `FormulaRangeRequest` | formulaId, fromPeriodId, toPeriodId | POST /formulas/evaluate-range |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `MatrixResponse` | periods[], rows[], certified{} | API |
| `MetricRow` | metricId, metricName, values[], deltaQoQ[], deltaYoY[] | API |
| `SeriesResponse` | seriesId, points[] | API |
| `FormulaRangeResponse` | values[] | API |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `SaveViewRequest` | workspace config | PUT /settings/ts/views |

---

## Data Source

- **Metrics**: from BCTC (B01..B05) + VAS 10/2006-BTC + manual entries
- **BC Reference:** BC-3 (Time Spine, CAGR, TTM) + BC-5 (Performance KPIs: Δ QoQ, Δ YoY)
- **Governance:** OnlyCertified respects GOV-001 KPI freeze
- **CAGR formula:** `(end/start)^(1/n) - 1` (n ≥ 3 kỳ)
