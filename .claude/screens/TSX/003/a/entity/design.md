# TSX-003 — Entity Design

**Screen:** So sánh kỳ & YoY / TTM / CAGR
**Bounded Context:** Time Series Analytics (BC-3, BC-5)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: PeriodComparison (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Comparison identity | system |
| analysisMode | CompareMode | required | So 2 kỳ / YoY / TTM / CAGR | UI selection |
| grain | Grain | required | Tháng/Quý/Năm | UI selection |
| kyA | PeriodId | required (COMPARE_2) | Kỳ A | UI selection |
| kyB | PeriodId | required (COMPARE_2) | Kỳ B | UI selection |
| fromPeriod | PeriodId | required (YOY/CAGR) | Kỳ bắt đầu dải | UI selection |
| toPeriod | PeriodId | required (YOY/CAGR) | Kỳ kết thúc dải | UI selection |
| metricIds | string[] | required, 1..8 | Danh sách metric | UI multi-select |

**Invariant:** COMPARE_2 → kyA < kyB
**Invariant:** TTM → grain = M only (BR-TSX-003)
**Invariant:** CAGR → dải ≥ 3 kỳ (BR-TSX-002)

---

## Entity: ComparisonResult (View Model)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| metricId | string | PK | Mã KPI | API |
| valueA | number | nullable | Giá trị kỳ A | API |
| valueB | number | nullable | Giá trị kỳ B | API |
| delta | number | nullable | B - A | BC-5 |
| deltaPct | number | nullable | (B-A)/|A| × 100 | BC-5 |
| cagr | number | nullable | CAGR dải | BC-3 |
| ttm | number | nullable | Trailing 12M | BC-3 |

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
| quarter | number | 2 |
| label | string | "2026-Q2" |

---

## Enums

### CompareMode

| Value | i18n | Description |
|---|---|---|
| COMPARE_2 | So 2 ky | So sánh hai kỳ cụ thể |
| YOY | YoY | Year-over-year comparison |
| TTM | TTM | Trailing Twelve Months |
| CAGR | CAGR | Compound Annual Growth Rate |

---

## Relationships

```
PeriodComparison (aggregate root)
  1──n ComparisonResult
  ├── CompareMode (enum)
  ├── Grain (value object)
  └── PeriodId (value object)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `CompareQuery` | mode, metrics[], kyA?, kyB?, from?, to?, grain | GET /analytics/compare |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `CompareResult[]` | metricId, valueA?, valueB?, delta?, deltaPct?, cagr?, ttm? | API |

---

## Data Source

- **Metrics**: from BCTC (B01..B05) + VAS 10/2006-BTC
- **BC Reference:** BC-3 (Time Spine, CAGR, TTM) + BC-5 (Performance KPIs: Δ, Δ%)
- **CAGR formula:** `(Vf/Vi)^(1/n) - 1` (n = số kỳ trong dải)
- **TTM formula:** Σ(monthly_value) for i = -11 to 0 (only grain M)
