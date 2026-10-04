# UID-002 — Domain Design

**Screen:** UID-002 — Period Selector (Shared Component)
**Bounded Context:** Analytics Intelligence / UI Components
**Damodaran Refs:** BC-3 (Time Spine)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `PeriodQuery` | Query emit lên parent: grain + dải + mode + scenario |
| `Grain` | Độ mịn kỳ: M / Q / Y |
| `AnalysisMode` | RANGE, YTD, QTD, MTD, CUSTOM, CAGR |
| `HorizonPreset` | YTD, QTD, MTD, 1Y, 3Y, 5Y, Custom |
| `AnchorPeriodId` | Kỳ neo |
| `ComparePeriodId` | Kỳ so sánh |

## Use Cases

### UC-UID-020: Emit PeriodQuery
**Trigger:** Any control change → validate → emit

### UC-UID-021: Preset → Compute Range
**Preset mapping (asOf = 2026-09-30):**

| Preset | Grain | From | To |
|--------|-------|------|----|
| YTD | Q | 2026-Q1 | current Q |
| QTD | Q | current Q | current Q |
| MTD | M | current M | current M |
| 1Y | Q | 2025-Q3 | 2026-Q2 |
| 3Y | Q | 2023-Q3 | 2026-Q2 |
| 5Y | Y | 2022 | 2026 |
| Custom | M/Q/Y | user-chosen | user-chosen |

## API Contract

UID-002 là component, không gọi API. Emit `PeriodQuery` lên parent:

```typescript
enum Grain {
  Month = 1,
  Quarter = 2,
  Year = 3,
}

enum AnalysisMode {
  Range = 1,
  YTD = 2,
  QTD = 3,
  MTD = 4,
  Custom = 5,
  CAGR = 6,
}

enum HorizonPreset {
  YTD = 1, QTD = 2, MTD = 3,
  OneYear = 4, ThreeYears = 5, FiveYears = 6, Custom = 7,
}

enum Scenario {
  Actual = 1,
  Budget = 2,
  Forecast = 3,
}

interface PeriodQuery {
  grain: Grain;
  fromPeriodId: string;
  toPeriodId: string;
  analysisMode: AnalysisMode;
  anchorPeriodId?: string;
  comparePeriodId?: string;
  horizonPreset?: HorizonPreset;
  scenario?: Scenario;
  allowedGrains: Grain[];
  allowedModes: AnalysisMode[];
}
```
