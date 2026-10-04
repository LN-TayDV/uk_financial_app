# DAT-005 — Entity Design

**Screen:** Giả định vận hành dự báo
**Bounded Context:** N/A (Data Management — Forecast Assumptions sub-domain)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: ForecastDriver (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| driverId | UUID | PK, auto | Identity driver | system |
| type | DriverType | required | LOAN / RECURRING | user selection |
| status | CertificationStatus | required | DRAFT / CERTIFIED | GOV-001 |
| currency | string | required, default VND | Tiền tệ | domain |
| itemCount | number | computed | Số dòng (loan + recurring) | UC-DAT-051 |
| preview13w | Preview13W | optional | Preview 13 tuần | UC-DAT-051 |
| importedAt | datetime | auto | Thời điểm import | system |
| importedBy | string | auto | Người import | system |

---

## Entity: LoanDriver (Entity, owned by ForecastDriver)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Identity loan record | system |
| driverId | UUID | FK, required | Parent driver | ForecastDriver |
| loanId | string | required, unique with dueDate | Hợp đồng vay | import |
| bankName | string | required | Ngân hàng | import |
| dueDate | date | required | Ngày đến hạn | import |
| principal | MonetaryAmount | required | Gốc | import |
| interest | MonetaryAmount | required | Lãi (có thể 0) | import |
| status | LoanStatus | required | Due / Paid | import |

---

## Entity: RecurringDriver (Entity, owned by ForecastDriver)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Identity recurring record | system |
| driverId | UUID | FK, required | Parent driver | ForecastDriver |
| name | string | required, unique when active | Tên khoản chi | import |
| amount | MonetaryAmount | required | Số tiền | import |
| dayOfMonth | number | required, 1-28 | Ngày trong tháng | import |
| active | boolean | required | Bật/tắt | import |

---

## Value Objects

### MonetaryAmount

| Field | Type | Description |
|---|---|---|
| value | number | Giá trị VND |
| currency | string | VND |

### Preview13W

| Field | Type | Description |
|---|---|---|
| weekStart | date | Ngày bắt đầu tuần |
| totalChiChan | MonetaryAmount | Tổng chi chắc tuần này |
| tuVay | MonetaryAmount | Từ vay đến hạn |
| tuDinKy | MonetaryAmount | Từ chi định kỳ |
| horizon | number | 13 (tuần) |

---

## Enums

### DriverType

| Value | i18n | Description |
|---|---|---|
| LOAN | Lịch vay | Hợp đồng vay + lãi đến hạn |
| RECURRING | Chi định kỳ | Chi phí cố định hàng tháng |

### LoanStatus

| Value | i18n | Description |
|---|---|---|
| Due | Đến hạn | Còn phải trả |
| Paid | Đã trả | Đã thanh toán |

### CertificationStatus

| Value | i18n | Description |
|---|---|---|
| DRAFT | Nháp | Chưa chốt |
| CERTIFIED | Đã chốt | Đã CERT |

---

## Relationships

```
ForecastDriver (aggregate root)
  1──n LoanDriver
  │    └── MonetaryAmount (value object)
  └── 1──n RecurringDriver
       └── MonetaryAmount (value object)
  ├── Preview13W (value object)
  ├── DriverType (enum)
  ├── LoanStatus (enum)
  └── CertificationStatus (enum)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `DriverQuery` | type (LOAN/RECURRING) | GET /data/drivers/loans or /data/drivers/recurring |
| `Preview13WQuery` | asOf | GET /data/drivers/preview-13w |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `LoanDriverDTO` | loanId, bankName, dueDate, principal, interest, status | LoanDriver |
| `RecurringDriverDTO` | name, amount, dayOfMonth, active | RecurringDriver |
| `Preview13WDTO` | weeks[], totalChiChan, tuVay, tuDinKy | Preview13W |
| `DriverSummaryDTO` | driverId, type, itemCount, preview13w | ForecastDriver |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ImportDriverCommand` | fileContent, fileType | POST /data/drivers/import |
| `UpdateLoanCommand` | loanId, status | PUT /data/drivers/loans |
| `UpdateRecurringCommand` | name, active | PUT /data/drivers/recurring |
| `PublishDraftCommand` | driverId | POST /data/drivers/publish-draft |

---

## Data Source

- **Loan schedule**: from accounting/treasury system or manual import
- **Recurring expenses**: from fixed cost register or manual import
- **Feed target**: CF-02 (13-week cash forecast) consumes these drivers
- **BC Reference:** BC-3 (debt/EBITDA, growth rate assumptions for forecasting)
