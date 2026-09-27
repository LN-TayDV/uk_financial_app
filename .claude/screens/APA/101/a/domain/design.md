# Domain — APA-101

**Screen:** APA-101 — Hạn mức tín dụng & kỳ hạn
**Bounded Context:** APAR (Accounts Payable / Receivable)
**Research source:** `credit-limit-management-research.md` (2026-09-27)

## Ubiquitous Language

| Term | Definition | Source |
|---|---|---|
| `Partner` (Đối tác) | Counterparty — either CUSTOMER (receivable) or SUPPLIER (payable) | SPEC |
| `PartnerType` (Loại) | Enum: `CUSTOMER` (Khách hàng) / `SUPPLIER` (Nhà cung cấp) | SPEC |
| `CreditLimit` (Hạn mức) | Maximum credit extended to a partner | Research CL-§4.1 |
| `EffectiveCreditLimit` (Hạn mức hiệu lực) | Credit limit currently in effect | Research CL-§4.1 |
| `PaymentTerms.days` (Kỳ hạn) | Number of days until payment is due (default: 30) | SPEC |
| `EarlyDiscountRate` (% CK sớm) | % discount if paid within early payment window | SPEC |
| `WarningPct` (% cảnh báo) | Utilization % threshold that triggers warning | SPEC |
| `Utilization` | Portion of credit limit currently used | Research CL-§4.1 |
| `AvailableCredit` | Credit limit minus utilization | Research CL-§4.1 |
| `AgingBucket` | Bucket classification for AR/AP aging: CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P | APA-001 shared |
| `AgingBucketStandard` (Chuẩn Aging) | System-defined bucket cutoffs — READONLY, shared across APAR | APA-001 shared |

## Bounded Context

```
APAR
├── APA-001  — AR Aging (receivables analysis)
├── APA-002  — DPO Analysis (payables analysis)
└── APA-101  — Credit Limit & Payment Terms (partner-level config)
```

## §6. Screen Item Traceability

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Page title | DISPLAY | — | — | UC-00 | Loaded | — |
| "Thêm đối tác" btn | ACTION | — | — | UC-02 Add | Default/Hover | Click → show form |
| "Import master" btn | NAVIGATION | — | — | UC-03 Import | Default/Hover | Click → navigate |
| Tab: Hạn mức đối tác | NAVIGATION | — | — | UC-01 List | Active/Inactive | Click → switch |
| Tab: Chuẩn Aging | NAVIGATION | `AgingBucketStandard` | — | UC-05 View Aging | Inactive | Click → switch |
| Search input | FILTER | `Partner.name` | `query` | UC-01 List | Empty/Typing | Type → filter |
| Table: Đối tác | DISPLAY | `Partner[]` | `PartnerDto[]` | UC-01 List | Loading/Loaded/Empty/Error | — |
| Table col: Đối tác | DISPLAY | `Partner.name` | `PartnerDto.name` | UC-01 List | — | — |
| Table col: Loại | STATUS | `PartnerType` | `PartnerDto.type` | UC-01 List | — | — |
| Table col: Hạn mức | DISPLAY | `CreditLimit` | `PartnerDto.creditLimit` | UC-01 List | — | Sortable |
| Table col: Kỳ hạn | DISPLAY | `PaymentTerms.days` | `PartnerDto.paymentDays` | UC-01 List | — | — |
| Table col: % CK sớm | DISPLAY | `EarlyDiscountRate` | `PartnerDto.earlyDiscountRate` | UC-01 List | — | — |
| Table col: % Cảnh báo | DISPLAY | `WarningPct` | `PartnerDto.warningPct` | UC-01 List | — | — |
| Row action: Sửa | ACTION | — | `PartnerDto.id` | UC-04 Edit | Default/Hover | Click → populate form |
| Form card | DISPLAY/INPUT | `Partner` | `UpsertPartnerDto` | UC-02/UC-04 | Hidden/Shown | — |
| Form: Tên đối tác | INPUT | `Partner.name` | `UpsertPartnerDto.name` | UC-02/UC-04 | Empty/Filled/Error | Type |
| Form: Loại | SELECT | `PartnerType` | `UpsertPartnerDto.type` | UC-02/UC-04 | Default/Selected | Change |
| Form: Hạn mức | INPUT | `CreditLimit` | `UpsertPartnerDto.creditLimit` | UC-02/UC-04 | Empty/Filled/Error | Type |
| Form: Kỳ hạn | INPUT | `PaymentTerms.days` | `UpsertPartnerDto.paymentDays` | UC-02/UC-04 | Default/Filled | Type |
| Form: % CK sớm | INPUT | `EarlyDiscountRate` | `UpsertPartnerDto.earlyDiscountRate` | UC-02/UC-04 | Default/Filled | Type |
| Form: % Cảnh báo | INPUT | `WarningPct` | `UpsertPartnerDto.warningPct` | UC-02/UC-04 | Default/Filled | Type |
| Form btn: Lưu | COMMAND | — | `UpsertPartnerDto` | UC-02/UC-04 | Default/Loading/Disabled | Click → persist |
| Form btn: Hủy | COMMAND | — | — | UC-04 Cancel | Default | Click → clear/hide |
| Aging bucket table | DISPLAY | `AgingBucketStandard[]` | `AgingBucketDto[]` | UC-05 View | Loaded | — |
| Empty state | FEEDBACK | `Partner[]` | — | UC-01 | Empty | — |
| Error state | FEEDBACK | — | — | UC-01 | Error | Click retry |
| Loading state | FEEDBACK | — | — | UC-01 | Loading | Skeleton |

## Business Rules

| ID | Rule | Type |
|---|---|---|
| BR-101-01 | `creditLimit > 0` | Invariant |
| BR-101-02 | `paymentDays ∈ [1, 365]` | Invariant |
| BR-101-03 | `earlyDiscountRate ∈ [0, 100]` | Invariant |
| BR-101-04 | `warningPct ∈ [50, 100]` | Invariant |
| BR-101-05 | Partner name unique per `companyId + partnerType` | Invariant |
| BR-101-06 | Aging bucket cutoffs sourced from `AgingBucketStandard` — cannot be modified on this screen | Business Rule |

## Domain Events

| Event | Trigger | Consumer |
|---|---|---|
| `PartnerCreated` | POST /partners success | APAR-001 (utilization calc) |
| `PartnerUpdated` | PUT /partners success | APAR-001 (utilization calc) |
| `CreditLimitChanged` | PUT creditLimit changed | APAR-001 (warning threshold) |

## Value Objects

```
CreditLimit           — amount (VND), > 0
PaymentTerms         — days (1–365), default 30
EarlyDiscountRate    — percentage (0–100)
WarningPct           — percentage (50–100), default 80
PartnerType          — CUSTOMER | SUPPLIER
AgingBucketStandard  — readonly catalog: CURRENT | PD1_30 | PD31_60 | PD61_90 | PD90P
```

## API Contract

### Request DTOs

```typescript
// UC-01 Search
interface PartnerSearchDto {
  query?: string;          // filter by partner name
  partnerType?: PartnerType; // optional filter
}

// UC-02/UC-04 Upsert
interface UpsertPartnerDto {
  id?: string;             // undefined for create
  name: string;            // required, max 200
  partnerType: PartnerType; // required
  creditLimit: number;     // required, > 0
  paymentDays: number;     // optional, default 30, range 1–365
  earlyDiscountRate: number; // optional, default 0, range 0–100
  warningPct: number;      // optional, default 80, range 50–100
}
```

### Result DTOs

```typescript
interface PartnerDto {
  id: string;
  name: string;
  partnerType: PartnerType;
  creditLimit: number;
  paymentDays: number;
  earlyDiscountRate: number;
  warningPct: number;
  createdAt: string;
  updatedAt: string;
}

interface AgingBucketDto {
  bucketId: string;   // CURRENT, PD1_30, etc.
  label: string;        // user-facing label
  minDays: number;     // minimum days past due
  maxDays: number;     // maximum days past due (-1 = no limit)
}

interface PaginatedList<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
}
```

### Endpoints

```
GET  /api/v1/partners
     ?query=       → filter by name
     &partnerType= → filter by type
     &page=        → pagination
     &size=        → page size

POST /api/v1/partners         → PartnerDto (create)

PUT  /api/v1/partners/{id}   → PartnerDto (update)

GET  /api/v1/aging-buckets   → AgingBucketDto[] (readonly catalog)
```

## Relationships

```
Company (root context)
  └── PARTNER_SET (aggregate)
        ├── Partner (entity)
        │     ├── PartnerType (enum)
        │     ├── CreditLimit (VO)
        │     ├── PaymentTerms (VO)
        │     ├── EarlyDiscountRate (VO)
        │     └── WarningPct (VO)
        │
        └── AgingBucketStandard (value object, shared with APAR-001/APAR-002)
              ├── CURRENT (≤ 0 days)
              ├── PD1_30 (1–30 days)
              ├── PD31_60 (31–60 days)
              ├── PD61_90 (61–90 days)
              └── PD90P (> 90 days)
```
