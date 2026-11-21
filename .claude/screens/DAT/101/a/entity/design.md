# DAT-101 — Entity Design

**Screen:** Kết nối nguồn & lịch nạp
**Bounded Context:** N/A (Data Management — Data Integration sub-domain)
**Spec:** `../SPEC.md` §5 · Domain: `../domain/design.md`

---

## Entity: SourceConnection (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Identity connection | system |
| sourceSystem | SourceSystem | required | Loại hệ thống nguồn | domain |
| displayName | string | required | Tên hiển thị | user |
| status | ChannelStatus | required | ACTIVE / DISABLED / ERROR | system |
| frequency | LoadFrequency | required | MANUAL / DAILY / WEEKLY / MONTHLY / CUSTOM | user |
| cronExpression | string | optional | Cron expression (khi frequency=CUSTOM) | user |
| lastSuccessAt | datetime | optional | Lần nạp thành công cuối | system |
| lastErrorAt | datetime | optional | Lần nạp lỗi cuối | system |
| errorCount | number | auto | Số lỗi liên tiếp | system |
| ownerKTT | string | optional | Người nhận cảnh báo | user |
| allowedSourceSystems | string[] | required, min 1 | Hệ thống nguồn cho phép | user |
| updatedAt | datetime | auto | Thời điểm cập nhật | system |
| updatedBy | string | auto | Người cập nhật | system |

**Invariant:** If frequency != MANUAL then cronExpression must be valid; if LichNhac enabled then ownerKTT is required

---

## Value Objects

### CronExpression

| Field | Type | Description |
|---|---|---|
| expression | string | Cron string (VD: "0 2 * * *" = 2h sáng hàng ngày) |
| nextRun | datetime | Lần chạy tiếp theo |
| hint | string | Gợi ý: "Hàng quý", "Hàng ngày"... |

---

## Enums

### SourceSystem

| Value | i18n | Description |
|---|---|---|
| BCTCInternal | BCTC nội bộ | BCTC từ Excel/manual |
| BankFeed | Open Banking | Feed API ngân hàng |
| ARAPInternal | AR/AP nội bộ | Công nợ từ hệ thống kế toán |
| ExcelImport | Excel Import | Upload Excel bulk |
| ApiPartner | API đối tác | Từ hệ thống bên thứ 3 |

### ChannelStatus

| Value | i18n | Description |
|---|---|---|
| ACTIVE | Hoạt động | Kênh đang chạy |
| DISABLED | Tắt | Kênh tạm dừng |
| ERROR | Lỗi | Kênh lỗi |

### LoadFrequency

| Value | i18n | Description |
|---|---|---|
| MANUAL | Thủ công | Không lên lịch |
| DAILY | Hàng ngày | Mỗi ngày |
| WEEKLY | Hàng tuần | Mỗi tuần |
| MONTHLY | Hàng tháng | Mỗi tháng |
| CUSTOM | Tùy chỉnh | Cron expression tự do |

---

## Relationships

```
SourceConnection (aggregate root)
  ├── CronExpression (value object)
  ├── SourceSystem (enum)
  ├── ChannelStatus (enum)
  └── LoadFrequency (enum)
```

---

## DTOs

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `SourceConnectionDTO` | id, sourceSystem, displayName, status, frequency, cronExpression?, lastSuccessAt?, lastErrorAt?, ownerKTT?, allowedSourceSystems[], updatedAt | SourceConnection |
| `LoadRunDTO` | id, sourceSystem, status, startedAt, completedAt, rowsProcessed, errors | load history |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `UpdateSourceConnectionDTO` | sourceSystem, displayName, frequency, cronExpression?, enabled, ownerKTT?, allowedSourceSystems[] | PUT /data/integration/sources/{id} |
| `TestConnectionDTO` | sourceSystem | POST /data/integration/sources/{id}/test-connection |

---

## Data Source

- **Connection configs**: stored in settings DB, consumed by scheduler and import adapters
- **BC Reference:** BC-1 (Data Sources)
