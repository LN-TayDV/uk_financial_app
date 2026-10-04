# CAS-002 — Entity Design

**Screen:** Dự báo Dòng tiền
**Bounded Context:** Cash Flow (CF) — BC-14 (Portfolio NAV / Liquidity)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: CashForecastScenario (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| scenarioId | UUID | PK, auto | Scenario identity | system |
| scenarioName | string | required | Tên kịch bản (nạp từ SET-CF-02) | SET-CF-02 |
| horizonDays | integer | 30/90/180 | Kỳ dự báo (KyDuBao) | SPEC §5 |
| openingBalance | MonetaryAmount | >= 0 | Số dư đầu kỳ = CF-01 balance | CF-01 |
| feedFromApAr | boolean | default false | Dùng lịch AR/AP schedule | SPEC §5 |
| periodId | string | required | Kỳ báo cáo (VD: 2026-Q2) | SPEC §5 |
| hasBreach | boolean | computed | Có breach ngưỡng an toàn? | UC-CF-021 |
| firstBreachDate | date | nullable | Ngày chạm ngưỡng đầu tiên | NgayChamNguong VO |
| maxShortfall | MonetaryAmount | nullable | Thiếu hụt lớn nhất | TienThieuHutToiDa VO |

**Invariant:** `hasBreach = (firstBreachDate != null)` khi `lockStatus = DA_KHOA`.

---

## Entity: ForecastVersion

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| versionId | UUID | PK, auto | Phiên bản identity | system |
| scenarioId | UUID | FK, required | Parent CashForecastScenario | FK |
| scenarioName | string | required | Tên kịch bản snapshot | UC-CF-022 |
| lockStatus | LockStatus | required | DANG_NHAP / DA_LUU / DA_KHOA | UC-CF-022 |
| version | integer | required | Số phiên bản (1, 2, ...) | UC-CF-022 |
| runAt | datetime | required | Thời điểm chạy | UC-CF-022 |
| runBy | string | required | Actor chạy | system |
| runs | integer | default 1 | Số lần chạy cho version này | UC-CF-021 |
| hasBreach | boolean | computed | Breach flag snapshot | UC-CF-022 |
| firstBreachDate | date | nullable | Ngày breach snapshot | UC-CF-022 |
| maxShortfall | MonetaryAmount | nullable | Thiếu hụt snapshot | UC-CF-022 |
| publishToHome | boolean | computed | Đẩy alert HOME | SPEC §5 |
| totalInflows | MonetaryAmount | computed | TongThuDuKien | UC-CF-021 |
| totalOutflows | MonetaryAmount | computed | TongChiDuKien | UC-CF-021 |

**Invariant:** `publishToHome = (lockStatus = DA_KHOA) AND (firstBreachDate != null)`.

---

## Entity: ForecastWeekRow

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Row identity | system |
| versionId | UUID | FK, required | Parent ForecastVersion | FK |
| weekNumber | integer | 1-26 | Tuần thứ N | UC-CF-021 |
| weekStart | date | required | Ngày bắt đầu tuần | UC-CF-021 |
| openingBalance | MonetaryAmount | required | Số dư đầu tuần | UC-CF-021 |
| inflows | MonetaryAmount | >= 0 | Tổng thu tuần | UC-CF-021 |
| outflows | MonetaryAmount | >= 0 | Tổng chi tuần | UC-CF-021 |
| closingBalance | MonetaryAmount | required | Số dư cuối tuần | UC-CF-021 |
| isBreach | boolean | computed | Có chạm ngưỡng? | UC-CF-021 |

---

## Value Objects

### KyDuBao

| Field | Type | Description |
|---|---|---|
| days | integer | 30 / 90 / 180 |
| label | string | Nhãn dropdown |

### KichBan

| Field | Type | Description |
|---|---|---|
| scenarioId | UUID | Mã kịch bản từ SET-CF-02 |
| scenarioName | string | Tên kịch bản |
| heSoGiamDoanhThu | number | 0-100 (%) |
| soNgayTreThu | number | 0-90 (ngày) |
| bienDongLaiSuat | number | -10 to +10 (%) |
| nguongAnToan | MonetaryAmount | Ngưỡng an toàn |

### SoDuDauKy

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | Số dư đầu kỳ = số dư CF-01 |
| date | date | Ngày bắt đầu forecast |

### TongThuDuKien

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | Σ(AR_schedule entries in horizon) x (1 - HeSoGiamDoanhThu) |
| source | string | AR schedule |

### TongChiDuKien

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | Σ(AP Due) + Σ(recurring) + Σ(loan pmt) |
| source | string | AP + DATA-05 |

### SoDuCuoiKyDuKien

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | SoDuDauKy + TongThuDuKien - TongChiDuKien |

### NgayChamNguong

| Field | Type | Description |
|---|---|---|
| date | date | null if no breach |
| value | MonetaryAmount | Giá trị số dư tại ngày breach |

### TienThieuHutToiDa

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | max(shortfall) across horizon |
| date | date | Date of max shortfall |

### NguongAnToan

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | Số tiền tối thiểu từ SET-CF-02 |

### ScenarioRunId

| Field | Type | Description |
|---|---|---|
| id | UUID | Identifier một lần chạy forecast |

### LockStatus

| Field | Type | Description |
|---|---|---|
| value | enum | DANG_NHAP / DA_LUU / DA_KHOA |

### PublishToHome

| Field | Type | Description |
|---|---|---|
| value | boolean | true khi DA_KHOA AND breach |

### FeedFromApAr

| Field | Type | Description |
|---|---|---|
| value | boolean | true khi dùng AR schedule + AP |

### HomeAlertPayload

| Field | Type | Description |
|---|---|---|
| periodId | string | Kỳ báo cáo |
| scenarioVersionId | string | ID phiên bản đã khóa |
| scenarioName | string | Tên kịch bản |
| version | integer | Số phiên bản |
| lockStatus | string | "LOCKED" |
| firstBreachDate | date | Ngày breach |
| maxShortfall | number | Thiếu hụt lớn nhất |
| safetyThreshold | number | NguongAnToan |
| feedFromApAr | boolean | Feed flag |
| href | string | Deep-link về CF-02 |

---

## Enums

### LockStatusEnum

| Value | i18n | Description |
|---|---|---|
| DANG_NHAP | Dang nhap | Đang nhập — editable, chưa lưu |
| DA_LUU | Da luu | Đã lưu snapshot — immutable |
| DA_KHOA | Da khoa | Đã khóa — trigger HOME alert if breach |

---

## Relationships

```
CashForecastScenario (aggregate root)
  1──n ForecastVersion
  1──n ForecastWeekRow
  ├── ScenarioRunId (value object)
  ├── LockStatus (enum)
  ├── NgayChamNguong (value object)
  ├── TienThieuHutToiDa (value object)
  ├── HomeAlertPayload (value object)
  └── MonetaryAmount (shared VO from CAS-001)
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ForecastScenarioQuery` | scenarioId, horizonDays, periodId | POST /cf/forecast/run |
| `HomeAlertQuery` | periodId | GET /cf/forecast/home-alert |
| `CompareQuery` | a=versionId, b=versionId | GET /cf/forecast/compare |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `ForecastRunResult` | scenarioId, versionId, openingBalance, hasBreach, firstBreachDate, maxShortfall, weekRows[] | CashForecastScenario + ForecastWeekRow |
| `ScenarioVersionDTO` | versionId, scenarioId, scenarioName, lockStatus, runAt, runs, hasBreach, firstBreachDate, maxShortfall | ForecastVersion |
| `HomeAlertPayload` | periodId, scenarioVersionId, scenarioName, version, lockStatus, firstBreachDate, maxShortfall, safetyThreshold, feedFromApAr, href | ForecastVersion |
| `CompareResult` | versionA, versionB, weekRowsA[], weekRowsB[], divergence[] | 2x ForecastVersion |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ForecastRunCommand` | scenarioId, horizonDays, openingBalance, feedFromApAr, periodId | POST /cf/forecast/run |
| `SaveVersionCommand` | scenarioId, forecastResult | POST /cf/forecast/versions |
| `LockCommand` | versionId | POST /cf/forecast/versions/{id}/lock |
| `UnlockCommand` | versionId | POST /cf/forecast/versions/{id}/unlock |

---

## Data Source

- **CF-01**: Opening balance seed (SoDuDauKy)
- **AR Schedule**: Cash inflows source (FeedFromApAr=true)
- **AP + DATA-05**: Cash outflows source
- **SET-CF-02**: Scenario parameters (KichBan VO fields)
- **BC Reference:** BC-14 (Portfolio NAV / Liquidity Position / 13-week cash flow projection)
