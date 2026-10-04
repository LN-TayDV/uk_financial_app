# UID-002 — Entity Design

**Screen:** Period Selector (Component)
**Bounded Context:** Analytics Intelligence — Time Spine (BC-3)
**Spec:** `../SPEC.md` §4, §12 · Domain: `../domain/design.md`

---

## Value Objects

### GrainVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | 'M' \| 'Q' \| 'Y' | required, in allowedGrains | Độ phân giải | UI selection |
| label | string | computed | "Tháng" / "Quý" / "Năm" | i18n |

### PeriodVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required, in calendar spine | e.g. "2026-Q2" | UI selection |
| year | number | computed | 2026 | parsed from periodId |
| grain | 'M' \| 'Q' \| 'Y' | computed | from grain | periodId format |
| label | string | computed | Display label | parsed |

### HorizonPresetVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| preset | 'YTD' \| 'QTD' \| 'MTD' \| '1Y' \| '3Y' \| '5Y' \| 'CUSTOM' \| 'CAGR' | required | Preset mode | UI selection |
| computedFrom | PeriodId | computed | Kỳ bắt đầu | §4.3 Preset table |
| computedTo | PeriodId | computed | Kỳ kết thúc | §4.3 Preset table |
| grain | GrainVO | computed | Grain after preset | §4.3 Preset table |
| anchorPeriodId | PeriodId | nullable | Kỳ neo (YTD/QTD/MTD) | §4.3 Preset table |

### PeriodNavVO

| Field | Type | Description | Source |
|---|---|---|---|
| periodId | PeriodId | Current period | UI state |
| canGoPrev | boolean | Có kỳ trước trong calendar? | calendar spine check |
| canGoNext | boolean | Có kỳ sau trong calendar? | calendar spine check |

### CompareEnabledVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| enabled | boolean | required | Compare toggle state | UI toggle |
| comparePeriodId | PeriodId | required when enabled | Kỳ so sánh | §4.3: toPeriodId - 1 period |
| sameDurationAsAnchor | boolean | always true | Compare cùng độ dài anchor | invariant |

### ScenarioVO

| Field | Type | Description | Source |
|---|---|---|---|
| value | 'Actual' \| 'Budget' \| 'Forecast' | Kịch bản dữ liệu | UI dropdown |

### PeriodQuery (Emitted to Parent)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| grain | GrainVO | required | Độ phân giải | UI selection |
| fromPeriodId | PeriodId | required | Kỳ bắt đầu | UI/preset |
| toPeriodId | PeriodId | required | Kỳ kết thúc | UI selection |
| analysisMode | 'YTD' \| 'QTD' \| 'MTD' \| 'CUSTOM' \| 'CAGR' | required | Mode phân tích | UI selection |
| anchorPeriodId | PeriodId | nullable | Kỳ neo (YTD/QTD/MTD) | computed |
| comparePeriodId | PeriodId | nullable | Kỳ so sánh | compare toggle |
| horizonPreset | string | nullable | Preset: 1Y/3Y/5Y | preset buttons |
| scenario | ScenarioVO | nullable | Kịch bản | UI dropdown |
| allowedGrains | GrainVO[] | required | Giới hạn grain | parent props |
| allowedModes | string[] | required | Giới hạn mode | parent props |

---

## Enums

### GrainEnum

| Value | i18n | Description |
|---|---|---|
| M | Thang | Monthly |
| Q | Quy | Quarterly |
| Y | Nam | Yearly |

### HorizonPresetEnum

| Value | i18n | Description |
|---|---|---|
| YTD | YTD | Year-to-date |
| QTD | QTD | Quarter-to-date |
| MTD | MTD | Month-to-date |
| 1Y | 1Y | 4 quarters back |
| 3Y | 3Y | 12 quarters back |
| 5Y | 5Y | 5 years back |
| CUSTOM | Custom | User-defined range |
| CAGR | CAGR | CAGR mode |

### AnalysisModeEnum

| Value | i18n | Description |
|---|---|---|
| YTD | YTD | Year-to-date |
| QTD | QTD | Quarter-to-date |
| MTD | MTD | Month-to-date |
| CUSTOM | Custom | User-defined |
| CAGR | CAGR | Compound Annual Growth Rate |

### ScenarioEnum

| Value | i18n | Description |
|---|---|---|
| Actual | Thuc te | Dữ liệu thực tế |
| Budget | Ngan sach | Dữ liệu ngân sách |
| Forecast | Du bao | Dữ liệu dự báo |

---

## Relationships

```
UID-002 (component — no aggregate root)
  ├── GrainVO (value object)
  ├── PeriodVO (value object)
  ├── HorizonPresetVO (value object)
  ├── PeriodNavVO (value object)
  ├── CompareEnabledVO (value object)
  ├── ScenarioVO (enum)
  ├── PeriodQuery (emitted DTO — NOT persisted)
  └── GrainEnum / HorizonPresetEnum / AnalysisModeEnum / ScenarioEnum (enums)

PeriodQuery emitted to parent screen (ANL-001, ANL-002, DAT-001, CFN-001, CFN-002...)
  └── Parent handles data fetching via /analytics/series
```

---

## DTOs

### Input DTOs (Props from parent)

| DTO | Fields | Source |
|---|---|---|
| `PeriodSelectorProps` | modelValue, allowedGrains?, allowedModes?, showScenario?, showCertBadge?, scenario?, compact?, compareEnabled? | Parent component |

### Emitted DTOs

| DTO | Fields | Usage |
|---|---|---|
| `PeriodQuery` | grain, fromPeriodId, toPeriodId, analysisMode, anchorPeriodId?, comparePeriodId?, horizonPreset?, scenario?, allowedGrains, allowedModes | update:modelValue emit |
| `PeriodChangeEvent` | from, to | periodChange emit |
| `ApplyEvent` | PeriodQuery | apply emit |

---

## Preset → Dải Computation (from SPEC §4.3)

| Preset | Grain | fromPeriodId (asOf 2026-09-30) | toPeriodId |
|---|---|---|---|
| YTD | Q | 2026-Q1 (anchor) | 2026-Q3 (current Q) |
| QTD | Q | 2026-Q3 (anchor) | 2026-Q3 |
| MTD | M | 2026-M9 (anchor) | 2026-M9 |
| 1Y | Q | 2025-Q3 | 2026-Q2 |
| 3Y | Q | 2023-Q3 | 2026-Q2 |
| 5Y | Y | 2022 | 2026 |
| CUSTOM | M/Q/Y | user-chosen | user-chosen |
| CAGR | Y | fromYear | toYear |

**BC Reference:** BC-3 (Time Spine)
**Calendar Source:** SET-TS-02 / SET-SYS-05 `analyticCalendar` spine

---

## Data Source

- **Calendar spine**: from SET-TS-02 / SET-SYS-05 `analyticCalendar`
- **PeriodQuery**: emitted to parent, no direct API call
- **BC Reference:** BC-3 (Time Spine) — all period controls
