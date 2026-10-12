# APA-101 — Domain Design

**Screen:** APA-101 — Hạn mức tín dụng & kỳ hạn (Partner Credit Limit & Payment Terms)
**Bounded Context:** APAR — Accounts Payable / Receivable
**Screen Type:** S4 — Settings / Config
**Pattern:** R-fin-L-09 (Master Data / Reference Data)
**Research source:** `credit-limit-management-research.md` (2026-09-27)
**VAS Domain Trace:** VAS §B-5 — Partner credit limits align with VAS TT 133/2016 receivable/payable accounting. Utilization calculation feeds BR-004/BR-005 of APA-001.

---

## §1. Bounded Context & Sub-domain

| Thuộc tính | Giá trị |
|---|---|
| **Domain** | Financial Decision Support |
| **Bounded Context** | Partner Credit Limit & Payment Terms (APAR sub-context) |
| **Sub-domain** | Strategic Finance · Cash Flow & Liquidity Management |
| **Subdomain Type** | Supporting |
| **Business Logic Pattern** | Domain Model |
| **Architecture** | Layered |
| **Grain** | `Partner` — counterparty entity (customer or supplier) with credit/payment configuration |
| **Screen Type** | S4 — Settings / Config |
| **Pattern** | R-fin-L-09 (Master Data / Reference Data) |

**Context Map:**
```
APAR
├── APA-001  — AR Aging (receivables analysis)
│              consumes: Partner.creditLimit, Partner.warningPct → utilization
├── APA-002  — DPO Analysis (payables analysis)
│              consumes: Partner.earlyDiscountRate, Partner.paymentDays
├── APA-003  — AR Receipt Recording (write-side)
│              consumes: Partner.id, Partner.name → customer selector
└── APA-101  — Credit Limit & Payment Terms (partner-level config — THIS SCREEN)
```

---

## §2. Domain Events

| Event | Description | Published By | Consumed By |
|---|---|---|---|
| `PartnerCreated` | POST /partners succeeds | APA-101 | APA-001 (for utilization calc), APA-002, APA-003 (add to customer/supplier list) |
| `PartnerUpdated` | PUT /partners succeeds | APA-101 | APA-001 (for utilization calc), APA-002, APA-003 |
| `PartnerDeleted` | DELETE /partners succeeds | APA-101 | APA-001, APA-002, APA-003 (remove from lists) |
| `CreditLimitChanged` | PUT creditLimit value changed | APA-101 | APA-001 (update warning threshold recalculation) |
| `APARSettingsUpdated` | APAR configuration updated (ageing buckets, stale thresholds) | APA-101 | APA-001, APA-002 (reload configuration) |

---

## §3. Core Domain Concepts

| Concept | Description | Consistent with Parent |
|---|---|---|
| `Partner` | Đối tác — counterparty là CUSTOMER (receivable) hoặc SUPPLIER (payable). Aggregate root của APA-101. | Consistent with APAR bounded context |
| `PartnerType` | Enum: CUSTOMER (Khách hàng) / SUPPLIER (Nhà cung cấp). Distinguishes receivable vs payable direction. | Consistent |
| `CreditLimit` | Hạn mức tín dụng tối đa cho một đối tác. > 0, in VND. | Consistent — consumed by APA-001/APA-002 |
| `EffectiveCreditLimit` | Hạn mức hiện đang có hiệu lực (có thể khác CreditLimit nếu có temporary adjustments). | Consistent |
| `PaymentTerms` | Kỳ hạn thanh toán mặc định với đối tác. days ∈ [1, 365], default 30. | Consistent — consumed by APA-002 |
| `EarlyDiscountRate` | % chiết khấu thanh toán sớm nếu thanh toán trước kỳ hạn. ∈ [0, 100]. | Consistent — consumed by APA-002 |
| `WarningPct` | Ngưỡng % sử dụng hạn mức để trigger warning. ∈ [50, 100], default 80. | Consistent — consumed by APA-001 |
| `Utilization` | Tỷ lệ phần hạn mức đang được sử dụng = openAmount / effectiveCreditLimit × 100. | Consistent — computed in APA-001 |
| `AvailableCredit` | Hạn mức còn khả dụng = effectiveCreditLimit − utilization. | Consistent — computed in APA-001 |
| `AgingBucket` | Phân loại aging: CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P. Shared across APAR. | Consistent — shared with APA-001, APA-002 |
| `AgingBucketStandard` | System-defined bucket cutoffs — READONLY, shared across APAR module. Không thể modify trên màn hình này. | Consistent — consumed by APA-001, APA-002 |

---

## §4. Value Objects

### CreditLimit (Value Object)

| Field | Type | Constraints |
|---|---|---|
| `amount` | Decimal(18,0) | > 0, in VND |
| `currency` | Currency | VND |

### PaymentTerms (Value Object)

| Field | Type | Constraints |
|---|---|---|
| `days` | Integer | ∈ [1, 365], default 30 |

### EarlyDiscountRate (Value Object)

| Field | Type | Constraints |
|---|---|---|
| `rate` | Decimal(5,2) | ∈ [0, 100] (%) |

### WarningPct (Value Object)

| Field | Type | Constraints |
|---|---|---|
| `pct` | Decimal(5,2) | ∈ [50, 100], default 80 |

### PartnerType (Enum)

| Value | Label VN | Label EN |
|---|---|---|
| `CUSTOMER` | Khách hàng | Customer |
| `SUPPLIER` | Nhà cung cấp | Supplier |

### AgingBucketStandard (Enum — READONLY)

| Value | Label VN | Min DPD | Max DPD | Notes |
|---|---|---|---|---|
| `CURRENT` | Trong hạn | −∞ | 0 | READONLY |
| `PD1_30` | 1–30 ngày | 1 | 30 | READONLY |
| `PD31_60` | 31–60 ngày | 31 | 60 | READONLY |
| `PD61_90` | 61–90 ngày | 61 | 90 | READONLY |
| `PD90P` | Trên 90 ngày | 91 | +∞ | READONLY |

---

## §5. Entity & Aggregate Root

### Partner (Aggregate Root)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `companyId` | UUID | FK → Company | |
| `name` | String | NOT NULL, max 200 | Đối tác phải có tên |
| `partnerType` | PartnerType | NOT NULL | CUSTOMER or SUPPLIER |
| `creditLimit` | CreditLimit | NOT NULL, > 0 | BR-101-01 |
| `effectiveCreditLimit` | CreditLimit | NOT NULL | Thực tế đang áp dụng |
| `paymentDays` | PaymentTerms | default 30, ∈ [1, 365] | BR-101-02 |
| `earlyDiscountRate` | EarlyDiscountRate | default 0, ∈ [0, 100] | BR-101-03 |
| `warningPct` | WarningPct | default 80, ∈ [50, 100] | BR-101-04 |
| `createdAt` | Timestamp | auto | |
| `updatedAt` | Timestamp | auto | |

**Invariant:** Partner name unique per `companyId + partnerType` (BR-101-05).

### AgingBucketStandard (Value Object — Shared READONLY Catalog)

| Field | Type | Notes |
|---|---|---|
| `bucketId` | AgingBucket | CURRENT, PD1_30, PD31_60, PD61_90, PD90P |
| `label` | String | User-facing label |
| `minDays` | number | Minimum days past due |
| `maxDays` | number | Maximum days past due (−1 = no limit) |

---

## §6. Business Rules & Invariants

### §6.1 Partner Rules

| ID | Rule | Type |
|---|---|---|
| BR-101-01 | `creditLimit.amount > 0` | CRITICAL Invariant |
| BR-101-02 | `paymentDays ∈ [1, 365]` | CRITICAL Invariant |
| BR-101-03 | `earlyDiscountRate ∈ [0, 100]` | CRITICAL Invariant |
| BR-101-04 | `warningPct ∈ [50, 100]` | CRITICAL Invariant |
| BR-101-05 | Partner name unique per `companyId + partnerType` | CRITICAL Invariant |
| BR-101-06 | Aging bucket cutoffs sourced from `AgingBucketStandard` — cannot be modified on this screen | BUSINESS Rule |

### §6.2 Derived Rules (Consumed by APA-001/APA-002)

| ID | Rule | Type |
|---|---|---|
| BR-101-07 | `utilization = openAmount / effectiveCreditLimit × 100` — computed in APA-001 | BUSINESS Calculation |
| BR-101-08 | `availableCredit = effectiveCreditLimit − utilization` — computed in APA-001 | BUSINESS Calculation |
| BR-101-09 | `creditLimitStatus = OVER_LIMIT` when `utilization ≥ 100` — computed in APA-001 | BUSINESS Calculation |
| BR-101-10 | `creditLimitStatus = NEAR_LIMIT` when `utilization ≥ warningPct && < 100` — computed in APA-001 | BUSINESS Calculation |

---

## §7. Domain State (LOCKED Scenario)

| State | Trigger | UI Effect |
|---|---|---|
| `INITIAL` | Screen load | Skeleton loaders for table + form |
| `LOADING` | Data request in-flight | Table skeleton + form hidden |
| `LOADED` | Partner list received | Full table + optional form |
| `EMPTY` | No partners yet | Empty state: "Chưa có đối tác nào" |
| `ERROR` | API failure | Error banner + retry button |
| `FORM_OPEN` | Click "Thêm đối tác" or "Sửa" | Form card shown |
| `FORM_SUBMITTING` | Form submit in-flight | Form buttons disabled |
| `FORM_ERROR` | Validation failure | Error messages on form fields |

---

## §8. Domain Service

### PartnerManagementService

```typescript
class PartnerManagementService {
    /** UC-01: Search/list partners */
    listPartners(query?: PartnerSearchDto): PaginatedList<PartnerDto>;

    /** UC-02: Create new partner */
    createPartner(data: UpsertPartnerDto): PartnerDto;

    /** UC-04: Update existing partner */
    updatePartner(id: UUID, data: UpsertPartnerDto): PartnerDto;

    /** UC-06: Delete partner (soft delete) */
    deletePartner(id: UUID): void;

    /** UC-05: View aging bucket standards (READONLY) */
    getAgingBuckets(): AgingBucketDto[];

    /** UC-03: Import partners from file */
    importPartners(file: File): ImportResult;
}

interface PartnerSearchDto {
    query?: string;              // filter by partner name
    partnerType?: PartnerType;  // optional filter
    page?: number;
    size?: number;
}

interface UpsertPartnerDto {
    id?: string;               // undefined for create
    name: string;              // required, max 200
    partnerType: PartnerType;  // required
    creditLimit: number;       // required, > 0
    paymentDays: number;       // optional, default 30, range 1–365
    earlyDiscountRate: number; // optional, default 0, range 0–100
    warningPct: number;        // optional, default 80, range 50–100
}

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
    label: string;       // user-facing label
    minDays: number;    // minimum days past due
    maxDays: number;    // maximum days past due (-1 = no limit)
}

interface PaginatedList<T> {
    items: T[];
    total: number;
    page: number;
    size: number;
}
```

### API Endpoints

```
GET  /api/v1/partners
     ?query=       → filter by name
     &partnerType= → filter by type
     &page=        → pagination
     &size=        → page size

POST /api/v1/partners         → PartnerDto (create)

PUT  /api/v1/partners/{id}   → PartnerDto (update)

DELETE /api/v1/partners/{id} → void (soft delete)

GET  /api/v1/aging-buckets   → AgingBucketDto[] (readonly catalog)
```

---

## §9. Data Lineage

### §6.1 Screen Item Traceability

#### §6.1.1 Page Header

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Page title | DISPLAY | — | — | UC-00 | Loaded | — |
| "Thêm đối tác" btn | ACTION | — | — | UC-02 | Default/Hover | Click → show form |
| "Import master" btn | NAVIGATION | — | — | UC-03 | Default/Hover | Click → navigate |
| Tab: Hạn mức đối tác | NAVIGATION | — | — | UC-01 | Active/Inactive | Click → switch |
| Tab: Chuẩn Aging | NAVIGATION | `AgingBucketStandard` | — | UC-05 | Inactive | Click → switch |

#### §6.1.2 Partner Table

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Search input | FILTER | `Partner.name` | `query` | UC-01 | Empty/Typing | Type → filter |
| Table: Đối tác | DISPLAY | `Partner[]` | `PartnerDto[]` | UC-01 | Loading/Loaded/Empty/Error | — |
| Table col: Đối tác | DISPLAY | `Partner.name` | `PartnerDto.name` | UC-01 | — | — |
| Table col: Loại | STATUS | `PartnerType` | `PartnerDto.partnerType` | UC-01 | — | Badge |
| Table col: Hạn mức | DISPLAY | `CreditLimit` | `PartnerDto.creditLimit` | UC-01 | — | Sortable |
| Table col: Kỳ hạn | DISPLAY | `PaymentTerms.days` | `PartnerDto.paymentDays` | UC-01 | — | — |
| Table col: % CK sớm | DISPLAY | `EarlyDiscountRate` | `PartnerDto.earlyDiscountRate` | UC-01 | — | — |
| Table col: % Cảnh báo | DISPLAY | `WarningPct` | `PartnerDto.warningPct` | UC-01 | — | — |
| Row action: Sửa | ACTION | — | `PartnerDto.id` | UC-04 | Default/Hover | Click → populate form |
| Row action: Xóa | ACTION | — | `PartnerDto.id` | UC-06 | Default/Hover | Click → confirm delete |

#### §6.1.3 Partner Form (Create / Edit)

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Form card | DISPLAY/INPUT | `Partner` | `UpsertPartnerDto` | UC-02/UC-04 | Hidden/Shown | — |
| Form: Tên đối tác | INPUT | `Partner.name` | `UpsertPartnerDto.name` | UC-02/UC-04 | Empty/Filled/Error | Type |
| Form: Loại | SELECT | `PartnerType` | `UpsertPartnerDto.partnerType` | UC-02/UC-04 | Default/Selected | Change |
| Form: Hạn mức | INPUT | `CreditLimit` | `UpsertPartnerDto.creditLimit` | UC-02/UC-04 | Empty/Filled/Error | Type |
| Form: Kỳ hạn | INPUT | `PaymentTerms.days` | `UpsertPartnerDto.paymentDays` | UC-02/UC-04 | Default/Filled | Type |
| Form: % CK sớm | INPUT | `EarlyDiscountRate` | `UpsertPartnerDto.earlyDiscountRate` | UC-02/UC-04 | Default/Filled | Type |
| Form: % Cảnh báo | INPUT | `WarningPct` | `UpsertPartnerDto.warningPct` | UC-02/UC-04 | Default/Filled | Type |
| Form btn: Lưu | COMMAND | — | `UpsertPartnerDto` | UC-02/UC-04 | Default/Loading/Disabled | Click → persist |
| Form btn: Hủy | COMMAND | — | — | UC-04 Cancel | Default | Click → clear/hide |

#### §6.1.4 Aging Bucket Standard Table

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Bucket table | DISPLAY | `AgingBucketStandard[]` | `AgingBucketDto[]` | UC-05 | Loaded | — |
| Bucket label | col | AgingBucket.label | `AgingBucketDto.label` | UC-05 | — | — |
| Min days | col | AgingBucket.minDays | `AgingBucketDto.minDays` | UC-05 | — | READONLY badge |
| Max days | col | AgingBucket.maxDays | `AgingBucketDto.maxDays` | UC-05 | — | READONLY badge |

#### §6.1.5 Feedback States

| Screen Item | Type | Domain | State |
|---|---|---|---|
| Empty state | FEEDBACK | `Partner[]` | EMPTY |
| Error state | FEEDBACK | — | ERROR |
| Loading state | FEEDBACK | — | LOADING |

## §36B Canonical Checklist

| # | Checklist Item | Status |
|---|---|---|
| 1 | Bounded Context — Partner Credit Limit & Payment Terms (APAR sub-context) | PASS |
| 2 | Sub-domain — Strategic Finance · Cash Flow & Liquidity Management (Supporting) | PASS |
| 3 | Business Logic Pattern — Domain Model | PASS |
| 4 | Entity & Aggregate Root — Partner | PASS |
| 5 | Value Objects — CreditLimit, PaymentTerms, EarlyDiscountRate, WarningPct | PASS |
| 6 | Domain Services — PartnerManagementService | PASS |
| 7 | Domain Events — 5 events defined (PartnerCreated, PartnerUpdated, PartnerDeleted, CreditLimitChanged, APARSettingsUpdated) | PASS |
| 8 | Business Rules — BR-101-01 through BR-101-10 | PASS |
| 9 | Domain State — State machine (INITIAL/LOADING/LOADED/EMPTY/ERROR/FORM_OPEN/FORM_SUBMITTING/FORM_ERROR) | PASS |
| 10 | Data Lineage — produces for APA-001, APA-002, APA-003 (no upstream dependencies) | PASS |
| 11 | Screen Traceability — §6.1 with subsections §6.1.1 through §6.1.5 | PASS |
| 12 | Algorithm Index — §10 with ALGO-APA-012 through ALGO-APA-014 | PASS |
| 13 | I18N — 53 keys `APA101_N`, vi/en parity, aligned to wireframe registry | PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | — | — | — | — |
| Same | APA-101 | Partner | — | — |
| Downstream | APA-001 | Partner, CreditLimit | — | APA-002, APA-003 |

## §6.3 I18N Key Coverage

> **Convention (verified against `i18n/vi.json` + `i18n/en.json` and wireframe `apa-101.html`):** flat registry, prefix `APA101_`, numeric suffix `_{N}` — NOT `apa_101_` snake_case. Values aligned to the wireframe embedded registry in the 2026-10-12 rework (previously misaligned).

| Range | Keys | Content | Count |
|---|---|---|---|
| `APA101_1`–`APA101_6` | screen title, Add Partner / Import Master / Partner Limits / Aging Standard tabs, search placeholder | 6 |
| `APA101_7`–`APA101_15` | partner list title + table columns (partner, type, credit limit, payment terms, days unit, early discount %, warning %, action) | 9 |
| `APA101_16`–`APA101_17` | row actions (edit, register) | 2 |
| `APA101_18`–`APA101_26` | partner form (title, name, type, credit limit, payment terms, early discount rate, warning threshold, save, cancel) | 9 |
| `APA101_27`–`APA101_31` | aging bucket chips (current, 1–30, 31–60, 61–90, 90+) | 5 |
| `APA101_32`–`APA101_35` | aging standard columns (bucket id, label, days, readonly notice) | 4 |
| `APA101_36`–`APA101_38` | empty state, load error, retry | 3 |
| `APA101_39`–`APA101_43` | validation messages (name required, limit>0, terms 1–365, rate 0–100%, warning 50–100%) | 5 |
| `APA101_44`–`APA101_48` | success toasts (added, updated), partner types (customer, supplier), generic error | 5 |
| `APA101_49`–`APA101_52` | delete flow (delete, confirm, deleted toast, unique name error) | 4 |
| `APA101_53` | in-development notice (Import Master toast) | 1 |
| **Total** | | **53 keys** |

## §6.3 ORD Fee Calculation Verification

> Cross-screen consistency check: ORD-002 §36B fee calculation must align with APAR credit limit logic.

**ORD fee calculation verified:**
- SELL order fee: GrossProceeds × 0.1% (TNCN per STEP1_MASTER.md §B-3, TT 111/2013 Điều 11.b.2) ✅
- BUY order fee: 0 (no fee on buy)
- Total = quantity × price ± fee (BUY add, SELL subtract)
- APAR impact: fee on SELL orders reduces net proceeds, which flows into cash/payment recording (APA-003)

---

### §6.3 I18N Key Coverage

| Screen Item | i18n Key (suggested) |
|---|---|
| Page title | `apa.101.title` — "Hạn mức tín dụng & kỳ hạn" |
| Tab: Hạn mức đối tác | `apa.101.tab.partnerLimits` |
| Tab: Chuẩn Aging | `apa.101.tab.agingStandard` |
| Button: Thêm đối tác | `apa.101.btn.addPartner` |
| Button: Import master | `apa.101.btn.import` |
| Button: Lưu | `apa.101.btn.save` |
| Button: Hủy | `apa.101.btn.cancel` |
| PartnerType CUSTOMER | `apa.101.partnerType.customer` |
| PartnerType SUPPLIER | `apa.101.partnerType.supplier` |
| Field: Tên đối tác | `apa.101.field.name` |
| Field: Hạn mức | `apa.101.field.creditLimit` |
| Field: Kỳ hạn | `apa.101.field.paymentDays` |
| Field: % CK sớm | `apa.101.field.earlyDiscountRate` |
| Field: % Cảnh báo | `apa.101.field.warningPct` |
| Empty state | `apa.101.empty` |
| Validation: creditLimit > 0 | `apa.101.validation.creditLimitPositive` |
| Validation: paymentDays range | `apa.101.validation.paymentDaysRange` |
| Validation: name unique | `apa.101.validation.nameUnique` |

---

## §10. Service Algorithm Index

| ALGO-ID | Algorithm | Input | Output | Provenance |
|---|---|---|---|---|
| `ALGO-APA-012` | listPartners | PartnerSearchDto (query, partnerType, page, size) | PaginatedList<PartnerDto> (items, total, page, size) | Internal APAR |
| `ALGO-APA-013` | upsertPartner | UpsertPartnerDto (name, partnerType, creditLimit, paymentDays, earlyDiscountRate, warningPct) | PartnerDto (created/updated) | Internal APAR + BR-101-01 through BR-101-06 |
| `ALGO-APA-014` | getAgingBuckets | — (no input) | AgingBucketDto[] (5 buckets: CURRENT, PD1_30, PD31_60, PD61_90, PD90P — READONLY) | Internal APAR shared catalog |
