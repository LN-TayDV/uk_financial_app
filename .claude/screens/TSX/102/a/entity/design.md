# TSX-102 — Entity Design

**Screen:** Period spine & horizon hệ thống
**Bounded Context:** Time Series Settings (Supporting — Generic)
**Spec:** `../SPEC.md` §5, §9

---

## Value Objects

### MaxHistoryVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| months | number | required, 1..120 | Max tháng giữ lại | UI number input |
| quarters | number | computed | ≈ months/3 | computed |
| years | number | required, 1..20 | Max năm giữ lại | UI number input |

### FiscalYearConfigVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| startMonth | number | 1..12, from SYS-01 | Tháng bắt đầu năm TC | SYS-01 sync |
| label | string | computed | e.g., "T1 (Jan)" | computed |

### SpineDisplayRulesVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| allowFutureActual | boolean | default false | Cho phép actual future? | UI checkbox |
| showUncertified | boolean | default true | Hiện bản nháp? | UI checkbox + badge |

### SystemSpineConfig (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| configId | string | PK | Spine config identity | system |
| maxHistoryMonths | number | required, 1..120 | Max tháng | UI |
| maxHistoryYears | number | required, 1..20 | Max năm | UI |
| fiscalYearStartMonth | number | from SYS-01 | Tháng NT | SYS-01 sync |
| displayRules | SpineDisplayRulesVO | required | Quy tắc hiển thị | UI |
| updatedAt | date | required | Last modified | system |
| updatedBy | string | required | Last modifier | system |

**Invariant:** `maxHistoryMonths >= maxHistoryYears * 12`
**Invariant:** `maxHistoryMonths >= 3` (minimum 1 quarter)
**Warning:** Reducing max below existing data → warn user

---

## DTOs (from SPEC.md §9)

| DTO | Fields | Source |
|---|---|---|
| `SystemSpineConfigDTO` | maxHistoryMonths, maxHistoryYears, fiscalYearStartMonth, displayRules, updatedAt, updatedBy | GET /settings/ts/spine |
| `UpdateSpineConfigDTO` | maxHistoryMonths?, maxHistoryYears?, fiscalYearStartMonth?, displayRules? | PUT /settings/ts/spine |

---

## Validation Rules (from SPEC.md §8)

1. **BR-TSX-102-01:** `maxHistoryMonths / 3 >= maxHistoryQuarters` (derived)
2. **BR-TSX-102-02:** Reducing max below existing data → show warning *"Một số view có thể cắt dải"*
3. **BR-TSX-102-03:** `fiscalYearStartMonth` synced from SYS-01 (read-only if SYS-01 locked)

---

## Data Source

- **Calendar spine:** derived from maxHistory + fiscalYearStartMonth
- **BC Reference:** BC-3 (Time Spine)
- **Consumed by:** DATA-06 (H-03), TS-01, TS-02, UID-002
- **Sync:** fiscalYearStartMonth from SET-SYS-01
