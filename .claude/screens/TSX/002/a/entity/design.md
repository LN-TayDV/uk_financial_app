# TSX-002 — Entity Design

**Screen:** Ma trận chỉ tiêu × kỳ (heatmap)
**Bounded Context:** Time Series Analytics (BC-3, BC-5)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: MetricMatrix (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Matrix identity | system |
| presetPackId | string | required | ID of preset metric pack | SET-TS-01 |
| fromPeriod | PeriodId | required | Kỳ bắt đầu | SPEC §5 |
| toPeriod | PeriodId | required | Kỳ kết thúc | SPEC §5 |
| showHeatmapDelta | boolean | default false | Hiển thị heatmap Δ% | SPEC §5 |
| rows | MatrixRow[] | computed | Metric × Period cells | API response |

**Invariant:** `rows` và `columns` không empty (show empty state if no data)

---

## Entity: MatrixRow

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| metricId | string | PK | Mã KPI | PresetPack |
| metricName | string | required | Tên KPI | PresetPack |
| cells | (number\|null)[] | computed | Giá trị từng kỳ | API |
| deltaCells | (number\|null)[] | computed | Δ% so với kỳ trước | BC-5 |

---

## Entity: HeatmapCell (View Model)

| Field | Type | Description | Source |
|---|---|---|---|
| value | number | Giá trị tuyệt đối | BCTC |
| deltaPercent | number | % thay đổi vs kỳ trước | BC-5 |
| heatColor | string | CSS color class (red/yellow/green) | BR-TSX-002 |
| isCertified | boolean | Kỳ đã CERT | GOV-001 |

---

## Value Objects

### PresetPack

| Field | Type | Description |
|---|---|---|
| id | string | Pack ID (e.g. "sinh-loi", "thanh-khoan") |
| name | string | Tên gói chỉ tiêu |
| metricIds | string[] | Danh sách KPI trong gói |

### PeriodId

| Field | Type | Description |
|---|---|---|
| year | number | 2026 |
| quarter | number | 2 |
| label | string | "2026-Q2" |

---

## Enums

### HeatmapColor

| Value | i18n | Description |
|---|---|---|
| RED | Do | Giảm mạnh |
| YELLOW | Vang | Ổn định |
| GREEN | Xanh | Tang manh |

---

## Relationships

```
MetricMatrix (aggregate root)
  1──n MatrixRow
       1──n HeatmapCell
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `MatrixQuery` | presetPackId, fromPeriod, toPeriod, showHeatmap | GET /analytics/matrix |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `MatrixResponse` | periods[], rows[], heatmapDelta | API |
| `MatrixRow` | metricId, metricName, cells[], deltaCells[] | API |

---

## Data Source

- **Metrics**: from BCTC (B01..B05) via formula_catalog
- **BC Reference:** BC-3 (Time Spine) + BC-5 (Performance KPIs: Δ%)
- **Heatmap colors**: computed from deltaPercent range (e.g., <0 = red, 0-5% = yellow, >5% = green)
