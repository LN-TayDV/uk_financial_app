# Entity — APA-101

**Screen:** APA-101 — Hạn mức tín dụng & kỳ hạn

## Entity: Partner

| Attribute | Type | Required | Validation | Note |
|---|---|---|---|---|
| `id` | UUID | Auto | — | Generated on create |
| `companyId` | UUID | ✅ | — | From session context |
| `name` | String | ✅ | max 200, unique per companyId+type | Partner name |
| `partnerType` | Enum | ✅ | CUSTOMER \| SUPPLIER | From domain |
| `creditLimit` | Money | ✅ | > 0 | VND |
| `paymentDays` | Integer | | default 30 | 1–365 |
| `earlyDiscountRate` | Percentage | | default 0 | 0–100 |
| `warningPct` | Percentage | | default 80 | 50–100 |
| `createdAt` | DateTime | Auto | — | |
| `updatedAt` | DateTime | Auto | — | |

## Entity: AgingBucketStandard (Value Object — Shared)

| Attribute | Type | Required | Validation | Note |
|---|---|---|---|---|
| `bucketId` | String | ✅ | CURRENT \| PD1_30 \| PD31_60 \| PD61_90 \| PD90P | Fixed catalog |
| `label` | String | ✅ | — | User-facing label |
| `minDays` | Integer | ✅ | — | Inclusive |
| `maxDays` | Integer | ✅ | -1 = no limit | Inclusive |

**Canonical set (shared with APAR-001, APAR-002):**

| bucketId | label | minDays | maxDays |
|---|---|---|---|
| CURRENT | Trong hạn | 0 | 0 |
| PD1_30 | Quá hạn 1–30 ngày | 1 | 30 |
| PD31_60 | Quá hạn 31–60 ngày | 31 | 60 |
| PD61_90 | Quá hạn 61–90 ngày | 61 | 90 |
| PD90P | Quá hạn trên 90 ngày | 91 | -1 |

## Enum: PartnerType

| Value | Label (VI) | Label (EN) | Domain meaning |
|---|---|---|---|
| `CUSTOMER` | Khách hàng | Customer | Receivable counterparty |
| `SUPPLIER` | Nhà cung cấp | Supplier | Payable counterparty |

## Relationships

```
Partner (Entity)
  └── belongs to → Company
  └── participates in → AgingBucket classification (via invoice aging calc)

AgingBucketStandard (VO — READONLY)
  └── shared by → APAR-001 (AR aging)
  └── shared by → APAR-002 (AP aging)
  └── NOT editable on APA-101
```

## Validation Rules (per domain/design.md BR-*)

| BR | Field | Rule | Error message |
|---|---|---|---|
| BR-101-01 | creditLimit | > 0 | "Hạn mức phải lớn hơn 0" |
| BR-101-02 | paymentDays | 1–365 | "Kỳ hạn phải từ 1 đến 365 ngày" |
| BR-101-03 | earlyDiscountRate | 0–100 | "Tỷ lệ phải từ 0% đến 100%" |
| BR-101-04 | warningPct | 50–100 | "Ngưỡng cảnh báo phải từ 50% đến 100%" |
| BR-101-05 | name | unique per companyId+partnerType | "Tên đối tác đã tồn tại với loại này" |
