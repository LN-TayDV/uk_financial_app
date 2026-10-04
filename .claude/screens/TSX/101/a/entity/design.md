# TSX-101 — Entity Design

**Screen:** Bộ metric yêu thích & dải kỳ mặc định
**Bounded Context:** Time Series Settings (Supporting — Generic)
**Spec:** `../SPEC.md` §5, §9

---

## Value Objects

### DefaultGrainVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | 'M' \| 'Q' \| 'Y' | required | Grain mặc định | UI dropdown |
| label | string | computed | Display label | i18n |

### DefaultHorizonBackVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | number | required, <= SET-TS-02 max | Số kỳ lùi | UI dropdown |
| unit | 'Q' \| 'M' \| 'Y' | required | Đơn vị | UI selection |

### OpenModeVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | 'RANGE' \| 'YTD' \| 'QTD' \| 'MTD' \| 'CAGR' | required, default RANGE | Mode mở TS Hub | UI enum |

### FavoriteMetricVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| metricId | string | required | Mã KPI (e.g., "ROE", "DSO") | UI multi-select |
| metricName | string | required | Tên KPI | from metric catalog |
| order | number | computed | Thứ tự hiển thị | position in array |

### PresetPackVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| packId | string | required, unique | ID gói preset | system |
| packName | string | required, unique | Tên gói (e.g., "Sinh lời") | UI |
| metricIds | string[] | required, 1..8 | Danh sách KPI trong gói | UI |
| isDefault | boolean | default false | Gói mặc định? | UI |

### UserWorkspaceSettings (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| userId | string | PK | User identity | system |
| defaultGrain | DefaultGrainVO | required | Grain mặc định | UI |
| defaultHorizonBack | DefaultHorizonBackVO | required | Horizon lùi | UI |
| openMode | OpenModeVO | required, default RANGE | Mode mở | UI |
| favoriteMetricIds | string[] | optional | Metrics yêu thích | UI multi-select |
| presetPacks | PresetPackVO[] | optional | Các gói preset | UI grid/JSON |

**Invariant:** `presetPacks[].packName` must be unique
**Invariant:** `defaultHorizonBack.value` must not exceed SET-TS-02 max

---

## Enums

### GrainEnum

| Value | i18n | Description |
|---|---|---|
| M | Thang | Monthly |
| Q | Quy | Quarterly |
| Y | Nam | Yearly |

### HorizonBackEnum

| Value | i18n | Description |
|---|---|---|
| 12Q | 12Q | 12 Quý (3 năm) |
| 24M | 24M | 24 Tháng (2 năm) |
| 5Y | 5Y | 5 Năm |

### OpenModeEnum

| Value | i18n | Description |
|---|---|---|
| RANGE | Dải | Phân tích theo dải |
| YTD | YTD | Year-to-date |
| QTD | QTD | Quarter-to-date |
| MTD | MTD | Month-to-date |
| CAGR | CAGR | Compound Annual Growth Rate |

---

## DTOs (from SPEC.md §9)

| DTO | Fields | Source |
|---|---|---|
| `UserWorkspaceSettingsDTO` | defaultGrain, defaultHorizonBack, openMode, favoriteMetricIds[], presetPacks[] | GET /settings/ts/views |
| `UpdateWorkspaceSettingsDTO` | defaultGrain?, defaultHorizonBack?, openMode?, favoriteMetricIds[]?, presetPacks[]? | PUT /settings/ts/views |

---

## Data Source

- **Persistence:** User-level settings per org
- **Default values:** 8Q (12Q), RANGE mode
- **BC Reference:** BC-3 (Time Spine) for grain/horizon defaults
- **Consumed by:** TS-01, TS-02 (TSX-001, TSX-002)
