# DAT-001 — Entity Design

**Screen:** Trung tâm & Ma trận sẵn sàng dữ liệu
**Bounded Context:** N/A (Data Management — Data Readiness sub-domain)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: ReadinessMatrix (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | PK, required | Kỳ phân tích | SET-SYS-05 |
| overallReadyPct | number | computed, 0-100 | % pack Đủ trên tổng | UC-DAT-011 |
| certificationStatus | CertificationStatus | required | Nháp / Đã chốt | GOV-001 |
| updatedAt | date | auto | Thời điểm tính ma trận | system |
| updatedBy | string | auto | Người tính | system |

**Invariant:** overallReadyPct = (pack có mọi source Đủ) / Tổng pack × 100%

---

## Entity: PackReadiness (Entity, owned by ReadinessMatrix)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| packId | string | PK, required | Dupont, ZScore, CF, TS_RANGE, APAR | domain |
| label | string | required | Nhãn hiển thị | domain |
| overallStatus | PackStatus | required | READY / WARNING / MISSING / ERROR | UC-DAT-011 |
| sources | SourceReadiness[] | required, min 1 | Danh sách nguồn | UC-DAT-011 |

---

## Entity: SourceReadiness (Entity, owned by PackReadiness)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| sourceId | string | PK, required | BCTC, NH, AR, AP, Vay | domain |
| status | SourceStatus | required | OK / STALE / MISSING / ERROR | UC-DAT-011 |
| asOf | date | optional | Ngày cập nhật cuối | source record |
| errorCount | number | optional, >=0 | Số lỗi validate | source record |
| deepLink | string | optional | URL tới DATA screen tương ứng | domain |

---

## Value Objects

### CertificationBadge

| Field | Type | Description |
|---|---|---|
| value | string | "Nháp" hoặc "Đã chốt" |
| color | string | Amber cho Nháp, Green cho Đã chốt |

### TrangThaiO

| Field | Type | Description |
|---|---|---|
| status | string | Đủ / Thiếu / Stale / Lỗi / Thiếu kỳ |
| badgeColor | string | Green / Red / Yellow / Red / Gray |
| tooltip | string | Lý do chi tiết |

### DanhSachViecThieu

| Field | Type | Description |
|---|---|---|
| action | string | Hành động cần làm |
| deepLink | string | URL tới DATA screen |
| priority | string | HIGH / MEDIUM |

### BangSanSang (Grid VO)

| Field | Type | Description |
|---|---|---|
| rows | PackReadiness[] | Các pack (Dupont, Z, CF, TS RANGE, APAR) |
| cols | string[] | Các nguồn (BCTC, NH, AR, AP, Vay) |
| cells | TrangThaiO[][] | Ma trận trạng thái ô |

### TabLichSu

| Field | Type | Description |
|---|---|---|
| fromPeriod | string | Kỳ bắt đầu dải |
| toPeriod | string | Kỳ kết thúc dải |
| grain | string | Q / M / Y |
| spine | SpineRow[] | Mỗi kỳ × % pack Đủ |

---

## Enums

### CertificationStatus

| Value | i18n | Description |
|---|---|---|
| DRAFT | Nháp | Kỳ chưa CERT |
| CERTIFIED | Đã chốt | Kỳ đã CERT qua GOV-001 |

### PackStatus

| Value | i18n | Description |
|---|---|---|
| READY | Đủ | Tất cả source OK |
| WARNING | Cảnh báo | Có source Stale |
| MISSING | Thiếu | Thiếu source bắt buộc |
| ERROR | Lỗi | Source có lỗi validate |

### SourceStatus

| Value | i18n | Description |
|---|---|---|
| OK | Đủ | Source tồn tại, dữ liệu tươi |
| STALE | Stale | asOf > ngưỡng DAT-103 |
| MISSING | Thiếu | Chưa nạp |
| ERROR | Lỗi | Validate fail |

---

## Relationships

```
ReadinessMatrix (aggregate root)
  1──n PackReadiness
       1──n SourceReadiness
  ├── CertificationBadge (value object)
  ├── TrangThaiO (value object per cell)
  ├── DanhSachViecThieu (value object list)
  ├── BangSanSang (grid value object)
  ├── TabLichSu (value object)
  ├── CertificationStatus (enum)
  ├── PackStatus (enum)
  └── SourceStatus (enum)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ReadinessMatrixQuery` | periodId | GET /data/readiness/matrix |
| `ReadinessHistoryQuery` | from, to, grain | GET /data/readiness/history |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `ReadinessMatrixDTO` | periodId, packs[], overallReadyPct, certificationStatus, todoList[] | ReadinessMatrix |
| `PackReadinessDTO` | packId, label, sources[], overallStatus | PackReadiness |
| `SourceReadinessDTO` | sourceId, status, asOf?, errorCount?, deepLink? | SourceReadiness |
| `ReadinessHistoryDTO[]` | periodId, bctc, arAp, nh, pctReady | TabLichSu spine |
| `TodoItemDTO` | action, deepLink, priority | DanhSachViecThieu |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `RefreshCommand` | periodId | POST /data/readiness/refresh |
| `PublishDraftCommand` | periodId | POST /data/publish-draft |
| `PublishResult` | success, certificationId | Command result |

---

## Data Source

- **Ma trận**: computed from DATA layer — each pack × source cell queries existence and freshness
- **TrangThaiO**: derived from source status (BCTC, NH, AR, AP, Vay)
- **CertificationStatus**: from GOV-001 certification record
- **TabLichSu**: spine from SET-TS-02, enriched with per-period readiness
- **BC Reference:** N/A (data management context)
