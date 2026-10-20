# SYS-105 — Entity Design

**Screen:** SYS-105 — Kỳ phân tích
**Bounded Context:** SYS — System Configuration (shared platform)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.core/fixtures/api_registry/sys-period.json`

---

## Value Objects

### PeriodSettingsVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required, phải ∈ `availablePeriods` (BR-SYS105-01) | Kỳ phân tích hiện tại | `periodId` |
| periodLabel | string | required | Nhãn kỳ ("Quý II/2026") | `periodLabel` |
| asOf | string | ISO date | Ngày chốt dữ liệu | `asOf` |
| grain | string | `'Q' \| 'M' \| 'Y'` | Độ mịn kỳ | `grain` |
| compareSpan | string | required | Khoảng so sánh (qoq…) | `compareSpan` |
| dataStatus | string | required | Trạng thái dữ liệu thô | `dataStatus` |
| availablePeriods | string[] | required, có thể rỗng | Danh sách kỳ khả dụng | `availablePeriods[]` |

> ⚠ `availablePeriods` là `string[]` (không phải `PeriodVO[]`) → nhãn được **parse từ id** (GAP-08).

### DataReadinessVO (enum chuẩn hoá)

| Value | Ánh xạ từ `dataStatus` | Nhãn |
|---|---|---|
| `READY` | `has_bctc` | "Đã có BCTC" |
| `INCOMPLETE` | `incomplete` | "Thiếu dữ liệu" |
| `STALE` | `stale` | "Dữ liệu cũ" |
| `UNKNOWN` | bất kỳ giá trị khác | "Chưa xác định" |

> ⚠ **DOMAIN_GAP-05**: contract chỉ có `has_bctc` → 3 trạng thái còn lại chưa kiểm chứng được.

### PeriodLabelVO (parse từ id)

| Id | Nhãn |
|---|---|
| `2026-Q2` | `Q2/2026` |
| `2026-06` | `06/2026` |
| id lạ | trả về nguyên id |

---

## Entity (Aggregate Root)

### CurrentPeriod

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required, FK → `availablePeriods[]` | Kỳ phân tích hiện tại | contract |
| periodLabel | string | required | Nhãn kỳ | contract (kỳ hiện tại) / parse (kỳ khác) |
| asOf | string | ISO date | Ngày chốt dữ liệu | contract |
| grain | string | required | Độ mịn kỳ | contract |
| compareSpan | string | required | Khoảng so sánh | contract |
| dataStatus | string | required | Trạng thái dữ liệu thô | contract |
| availablePeriods | string[] | required | Danh sách kỳ khả dụng | contract |
| updatedAt | string | read-only | Thời điểm sửa | system (chưa có trong contract) |
| updatedBy | string | read-only | Người sửa | system (chưa có trong contract) |

**Invariants**
- `periodId` phải nằm trong `availablePeriods[]` — BR-SYS105-01.
- `annualDeadline` **không có trong contract** → bỏ khỏi form MVP (GAP-06).

---

## DTOs (SPEC §7 — contract thật)

### Response DTO

| DTO | Fields | Source |
|---|---|---|
| `PeriodResponse` | sourceClass, source, how, periodId, periodLabel, asOf, grain, compareSpan, dataStatus, availablePeriods[], links | `GET /api/v1/sys/period` |

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `PeriodUpdateRequest` | periodId, periodLabel | `PUT /api/v1/sys/period` |

> ⚠ `PUT` là fixture passthrough (overlay in-memory, không persist, không validate) — GAP-01.

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|---|---|---|
| `EMPTY` | "Chưa có kỳ phân tích nào trong hệ thống. Hãy import BCTC để tạo kỳ." | `availablePeriods[]` rỗng |
| `ERROR` (load) | "Đã xảy ra lỗi. [Thử lại]" | `GET` thất bại |
| `ERROR` (save) | "Không lưu được kỳ phân tích." | `PUT` thất bại |
| validation | "Vui lòng chọn một kỳ phân tích." / "Kỳ đã chọn không nằm trong danh sách kỳ khả dụng." | BR-SYS105-01 |

---

## Data Source

- **Kỳ hiện tại + danh sách kỳ:** `GET /api/v1/sys/period`.
- **BC Reference:** BC-1 (Data Sources).
- **Consumed by:** HOME / CFO-* / FORM-* / CF-* / APAR-* / DATA-* — tải lại theo `periodId`.
- **Quan hệ:** TSX-102 dùng cùng họ kỳ (period spine) — không phải parent của SYS-105.
