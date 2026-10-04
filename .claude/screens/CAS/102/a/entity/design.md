# CAS-102 — Entity Design

**Screen:** Kịch bản Dự báo Dòng tiền
**Bounded Context:** Cash Flow (CF) — BC-14 (Portfolio NAV / Liquidity)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: ForecastScenario (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| scenarioId | UUID | PK, auto | Scenario identity | system |
| organizationId | UUID | required, FK | Tổ chức sở hữu | system |
| tenKichBan | string | required, unique/org | Tên kịch bản | user input |
| heSoGiamDoanhThu | number | 0-100 (%) | Hệ số giảm doanh thu | user input |
| soNgayTreThu | number | 0-90 (ngày) | Trễ thu thêm | user input |
| bienDongLaiSuat | number | -10 to +10 (%) | Biến động lãi vay | user input |
| nguongTienMatAnToan | MonetaryAmount | > 0 | Ngưỡng TM an toàn | user input |
| heSoThanCao | number | default 1.0 | Hệ số thận trọng bổ sung | user input |
| macDinh | boolean | default false | Là kịch bản mặc định? | user input |
| createdAt | datetime | required | Ngày tạo | system |
| updatedAt | datetime | required | Ngày cập nhật | system |
| createdBy | UUID | required | Actor | system |

**Invariant:** Exactly 1 `macDinh = true` per organization. `nguongTienMatAnToan > 0`. `tenKichBan` unique per org.

---

## Value Objects

### TenKichBan

| Field | Type | Description |
|---|---|---|
| value | string | VD: "Cơ sở", "Thận trọng Q3", "Lạc quan" |
| uniquenessScope | string | Per organization |

### HeSoGiamDoanhThu

| Field | Type | Description |
|---|---|---|
| value | number | 0-100 (%) |
| label | string | "Giảm doanh thu %" |
| effect | string | DT thuần = DT_kh_hoach × (1 - value/100) |

### SoNgayTreThu

| Field | Type | Description |
|---|---|---|
| value | number | 0-90 (ngày) |
| label | string | "Trễ thu thêm (ngày)" |
| effectiveDelay | number | soNgayTreThu × heSoThanCao |

### BienDongLaiSuat

| Field | Type | Description |
|---|---|---|
| value | number | -10 to +10 (%) |
| label | string | "Biến động lãi vay %" |
| effect | string | Δ Chi phí lãi vay = Δ rate × D |

### NguongTienMatAnToan

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | > 0 bắt buộc |
| label | string | "Ngưỡng TM an toàn" |
| usage | string | Breach threshold cho CF-02 |

### MacDinh

| Field | Type | Description |
|---|---|---|
| value | boolean | true = prefill CF-02 |

### HeSoThanCao

| Field | Type | Description |
|---|---|---|
| value | number | Default 1.0 |
| label | string | "Hệ số thận trọng" |
| usage | string | Multiplier cho soNgayTreThu |

### scenarioId

| Field | Type | Description |
|---|---|---|
| id | UUID | Dùng trong CF-02 gọi /cf/forecast/run |

---

## Enums

### ScenarioStatus

| Value | i18n | Description |
|---|---|---|
| ACTIVE | Hoat dong | Kịch bản đang dùng |
| INACTIVE | Khong hoat dong | Kịch bản tạm dừng |

---

## Relationships

```
ForecastScenario (aggregate root)
  ├── NguongTienMatAnToan (value object)
  ├── HeSoGiamDoanhThu (value object)
  ├── SoNgayTreThu (value object)
  ├── BienDongLaiSuat (value object)
  ├── HeSoThanCao (value object)
  └── Triggers → ForecastScenarioCreated/Updated event → CashForecastScenario (CAS-002)
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ScenarioQuery` | organizationId | GET /settings/cf/scenarios |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `ForecastScenarioDTO` | scenarioId, tenKichBan, heSoGiamDoanhThu, soNgayTreThu, bienDongLaiSuat, nguongTienMatAnToan, macDinh, createdAt, updatedAt | ForecastScenario |
| `ScenarioListDTO` | ForecastScenarioDTO[] | GET /settings/cf/scenarios |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `UpdateScenariosCommand` | scenarios[] (full list replace) | PUT /settings/cf/scenarios |
| `CreateScenarioCommand` | tenKichBan, heSoGiamDoanhThu, soNgayTreThu, bienDongLaiSuat, nguongTienMatAnToan, macDinh | POST /settings/cf/scenarios |
| `DeleteScenarioCommand` | scenarioId | DELETE /settings/cf/scenarios/{id} |

---

## Data Source

- **SET-CF-02**: All fields are user-configured parameters for CF-02
- **CF-02**: Consumes ForecastScenario via GET /settings/cf/scenarios
- **BC Reference:** BC-14 (13-week cash flow projection — scenario stress-testing)
