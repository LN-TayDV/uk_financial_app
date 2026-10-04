# DAT-004 — Entity Design

**Screen:** Công nợ mở (Phải thu / Phải trả)
**Bounded Context:** N/A (Data Management — Receivables/Payables sub-domain)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: ARAPSnapshot (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Identity snapshot | system |
| loaiCongNo | LoaiCongNo | PK part, required | AR / AP | user selection |
| asOf | date | required | Ngày snapshot | user / EOM |
| status | CertificationStatus | required | DRAFT / CERTIFIED | GOV-001 |
| itemCount | number | computed | Số dòng open items | UC-DAT-043 |
| totalOutstanding | MonetaryAmount | computed | Σ SoTienConNo | UC-DAT-043 |
| importedAt | datetime | auto | Thời điểm import | system |
| importedBy | string | auto | Người import | system |

---

## Entity: OpenItem (Entity, owned by ARAPSnapshot)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Mã công nợ mở | system |
| snapshotId | UUID | FK, required | Parent snapshot | ARAPSnapshot |
| maKhachHang | string | required | Mã KH/NCC | import |
| tenDoiTuong | string | required | Tên đối tượng | import / SET-SYS-04 |
| invoiceId | string | required | Mã hóa đơn | import |
| ngayPhatHanh | date | required | Ngày phát hành | import |
| hanThanhToan | date | required | Hạn thanh toán | import |
| soTienGoc | MonetaryAmount | required, >= 0 | Số tiền gốc | import |
| soTienConNo | MonetaryAmount | required, >= 0 | Còn nợ | import |
| soNgayQuaHan | number | computed | today - HanThanhToan | UC-DAT-041 |
| bucket | AgingBucket | computed | CURRENT / 1-30 / 31-60 / 61-90 / >90 | UC-DAT-041 |
| earTag | EARTag | computed | ON_TIME / WARNING / OVERDUE | UC-DAT-041 |
| nguonLoai | NguonLoai | required | Invoice / Manual / Import | import |
| loiValidate | string | optional | Mã lỗi V-ARAP-* | validation |

**Invariant:** soTienConNo <= soTienGoc

---

## Value Objects

### MonetaryAmount

| Field | Type | Description |
|---|---|---|
| value | number | Giá trị VND |
| currency | string | VND |

### AgingBucket

| Field | Type | Description |
|---|---|---|
| bucket | string | CURRENT / 1-30 / 31-60 / 61-90 / >90 |
| label | string | Nhãn VN |

### EARTag

| Field | Type | Description |
|---|---|---|
| tag | string | ON_TIME / WARNING / OVERDUE |
| color | string | Green / Yellow / Red |

---

## Enums

### LoaiCongNo

| Value | i18n | Description |
|---|---|---|
| AR | Phải thu | Phải thu khách hàng |
| AP | Phải trả | Phải trả nhà cung cấp |

### AgingBucket

| Value | i18n | Description |
|---|---|---|
| CURRENT | Hiện tại | <= 0 ngày quá hạn |
| BUCKET_1_30 | 1-30 ngày | 1-30 ngày quá hạn |
| BUCKET_31_60 | 31-60 ngày | 31-60 ngày quá hạn |
| BUCKET_61_90 | 61-90 ngày | 61-90 ngày quá hạn |
| BUCKET_90P | >90 ngày | > 90 ngày quá hạn |

### EARTag

| Value | i18n | Description |
|---|---|---|
| ON_TIME | Đúng hạn | Xanh, <= 0 ngày quá hạn |
| WARNING | Cảnh báo | Vàng, 1-30 ngày quá hạn |
| OVERDUE | Quá hạn | Đỏ, > 30 ngày quá hạn |

### NguonLoai

| Value | i18n | Description |
|---|---|---|
| Invoice | Hóa đơn | Từ hệ thống kế toán |
| Manual | Nhập tay | Thêm thủ công |
| Import | Import file | Upload CSV/JSON |

### CertificationStatus

| Value | i18n | Description |
|---|---|---|
| DRAFT | Nháp | Chưa chốt |
| CERTIFIED | Đã chốt | Đã CERT |

---

## Relationships

```
ARAPSnapshot (aggregate root)
  1──n OpenItem
  ├── LoaiCongNo (enum — part of snapshot identity)
  ├── AgingBucket (enum — per item)
  ├── EARTag (enum — per item)
  ├── NguonLoai (enum — per item)
  ├── MonetaryAmount (value object — per item)
  └── CertificationStatus (enum)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ARAPQuery` | type (AR/AP), asOf | GET /data/arap |
| `SummaryQuery` | type (AR/AP) | GET /data/arap/summary-by-bucket |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `OpenItemDTO` | openItemId, loaiCongNo, maKhachHang, tenDoiTuong, soTienConNo, hanTra, soNgayQuaHan, bucket, earTag, nguonLoai | OpenItem |
| `ARAPSummaryDTO` | loaiCongNo, itemCount, totalOutstanding, bucketBreakdown[] | ARAPSnapshot |
| `BucketSummaryDTO` | loaiCongNo, bucket, totalOutstanding, itemCount | bucket aggregation |
| `ARAPValidationErrorDTO[]` | row, field, errorCode, message | per-item validation |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ImportARAPCommand` | type (AR/AP), fileContent, fileType | POST /data/arap/import |
| `AddOpenItemCommand` | maKhachHang, soTienConNo, hanTra | POST /data/arap/open-items |
| `PublishDraftCommand` | type (AR/AP), asOf | POST /data/arap/publish-draft |

---

## Data Source

- **Open items**: from accounting system export or manual upload
- **Counterparty master**: from SET-SYS-04 (danh mục đối tượng)
- **Stale threshold**: from DAT-103 (default 3 days for AR/AP)
- **BC Reference:** BC-14 (AR aging buckets for cash forecasting)
