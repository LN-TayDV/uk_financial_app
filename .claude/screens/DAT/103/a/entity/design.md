# DAT-103 — Entity Design

**Screen:** Ngưỡng stale & cảnh báo thiếu field
**Bounded Context:** N/A (Data Management — Data Monitoring sub-domain)
**Spec:** `../SPEC.md` §5 · Domain: `../domain/design.md`

---

## Entity: StaleThresholdSettings (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| settingsId | UUID | PK, auto | Identity settings | system |
| soNgayStaleBCTC | number | required, >= 1 | Stale BCTC (ngày) | user |
| soNgayStaleBANK | number | required, >= 1 | Stale NH (ngày) | user |
| soNgayStaleARAP | number | required, >= 1 | Stale AR/AP (ngày) | user |
| nguongLechTienBctcNh | number | required, >= 0 | Lệch BCTC-NH (%) | user |
| emailCanhBao | string[] | required | Danh sách email nhận cảnh báo | user |
| kenhCanhBao | KenhCanhBao[] | required, min 1 | Kênh cảnh báo | user |
| updatedAt | datetime | auto | Thời điểm cập nhật | system |
| updatedBy | string | auto | Người cập nhật | system |

**Defaults:** BCTC=45, BANK=2, ARAP=3, Lệch=2%

---

## Value Objects

### StaleNgay

| Field | Type | Description |
|---|---|---|
| nguon | string | BCTC / NH / AR / AP |
| soNgay | number | Số ngày stale |
| default | number | Giá trị mặc định |

### EmailCanhBao

| Field | Type | Description |
|---|---|---|
| email | string | Địa chỉ email |
| role | string | Vai trò người nhận |

---

## Enums

### KenhCanhBao

| Value | i18n | Description |
|---|---|---|
| EMAIL | Email | Gửi email |
| IN_APP | Trong ứng dụng | Thông báo in-app |
| SMS | SMS | Tin nhắn SMS |

---

## Relationships

```
StaleThresholdSettings (aggregate root)
  ├── EmailCanhBao (value object)
  └── KenhCanhBao (enum[])
```

---

## DTOs

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `StaleThresholdDTO` | soNgayStaleBCTC, soNgayStaleBANK, soNgayStaleARAP, nguongLechTienBctcNh, emailCanhBao[], kenhCanhBao[], updatedAt, updatedBy | StaleThresholdSettings |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `UpdateStaleThresholdDTO` | soNgayStaleBCTC?, soNgayStaleBANK?, soNgayStaleARAP?, nguongLechTienBctcNh?, emailCanhBao[]?, kenhCanhBao[]? | PUT /settings/data/stale-thresholds |
| `TestNotificationDTO` | email?, kenh | POST /settings/data/stale-thresholds/test |

---

## Data Source

- **Stale thresholds**: consumed by DATA-01 matrix, DAT-003 NH, DAT-004 AR/AP validation
- **Lệch threshold**: consumed by DAT-003 reconciliation check (LechBctcNh)
- **Email list**: consumed by notification service for stale/missing data alerts
- **BC Reference:** BC-1 (Data Sources)
