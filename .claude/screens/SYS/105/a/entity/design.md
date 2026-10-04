# SYS-105 — Entity Design

**Screen:** Kỳ phân tích & báo cáo
**Bounded Context:** Settings (Supporting — Generic)
**Spec:** `../SPEC.md` §5, §7

---

## Value Objects

### CurrentPeriodVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required, in spine | e.g., "2026-Q2" | UI dropdown |
| periodLabel | string | computed | e.g., "Q2/2026" | from periodDTO |
| year | number | computed | 2026 | parsed |
| quarter | number | nullable | 1-4 | parsed |

### DataReadinessVO

| Field | Type | Description | Source |
|---|---|---|---|
| status | DataStatusEnum | Trạng thái dữ liệu | GET /data/readiness/summary |
| lastUpdated | date | Last data update | API |
| completenessPercent | number | % complete | API |

### AnnualDeadlineVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| deadline | date | optional | Hạn nộp BCTC năm | UI date picker |
| reminderEnabled | boolean | computed | Has deadline? | deadline != null |

### CurrentPeriodSettings (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| settingsId | string | PK | Settings identity | system |
| currentPeriodId | CurrentPeriodVO | required | Kỳ phân tích hiện tại | UI dropdown |
| annualDeadline | AnnualDeadlineVO | nullable | Hạn nộp BCTC | UI |
| updatedAt | date | required | Last modified | system |

**Invariant:** `currentPeriodId` must exist in period spine
**Side effect:** Saving `currentPeriodId` broadcasts to HOME, CFO, all dashboard screens

---

## Enums

### DataStatusEnum

| Value | i18n | Badge color | Description |
|---|---|---|---|
| READY | Co BCTC | green | BCTC available for period |
| INCOMPLETE | Thieu | amber | BCTC incomplete |
| STALE | Stale | red | Data stale |

---

## DTOs (from SPEC.md §7)

| DTO | Fields | Source |
|---|---|---|
| `CurrentPeriodSettingsDTO` | currentPeriodId, currentPeriodLabel, annualDeadline?, updatedAt | GET /settings/sys/current-period |
| `UpdateCurrentPeriodSettingsDTO` | currentPeriodId?, annualDeadline? | PUT /settings/sys/current-period |
| `DataReadinessDTO` | periodId, status, lastUpdated, completenessPercent? | GET /data/readiness/summary |
| `PeriodDTO[]` | id, label, year, quarter?, month?, type | GET /data/periods |

---

## Data Source

- **Period spine:** from DAT domain (GET /data/periods)
- **Data readiness:** from DAT domain (GET /data/readiness/summary)
- **BC Reference:** BC-3 (Time Spine) for periodId; DAT domain for readiness
- **Side effects:** Global periodId change propagates to all screens consuming it
