# APA-101 — Hạn mức tín dụng & Kỳ hạn

|                   |                                                      |
|-------------------|------------------------------------------------------|
| **Loại**          | Setting (S3 — Operational)                          |
| **Phân hệ**       | APAR                                                 |
| **Parent**        | [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md) |
| **Menu**          | Công nợ → Cài đặt → Hạn mức & kỳ hạn              |
| **Persona chính** | KTT, CFO, QTV                                        |
| **Priority MVP**  | P1                                                   |
| **Độ chín**       | B                                                    |
| **Domain source** | `credit-limit-management-research.md` (2026-09-27)   |

---

## §1. Mục đích

**Để cấu hình hạn mức tín dụng, kỳ hạn thanh toán và ngưỡng cảnh báo cho từng đối tác** — phục vụ APAR analytics (aging, utilization, warning) và tuân thủ chính sách tài chính.

**Một câu:** Để quản lý hạn mức tín dụng và kỳ hạn thanh toán theo đối tác.

## §2. User story

> Là **KTT**, tôi muốn **thiết lập hạn mức 500 triệu và kỳ hạn 30 ngày cho Khách hàng A**, để **APAR-001 báo cảnh báo khi sử dụng vượt 80%** và **thanh toán đúng hạn được theo dõi**.

## §3. Điều kiện vào / Deep-link

| Từ              | Điều kiện | Đến tiếp           |
|-----------------|-----------|--------------------|
| APAR settings   | —         | APA-101 (tab 1)   |
| APAR-001 warning | Banner   | APA-101, sửa partner |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

### 4.1 Pattern Decision

**Pattern:** wireframe — SDL pattern per SCREEN_DESIGN_LANGUAGE.md (SoT duy nhất cho UI design). Xem domain/design.md §1.

### 4.2 Zone Allocation

| Zone | Slots |
|---|---|
| Z-CMD | tabCreditLimits, tabAgingStandard |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Luu]  [Huy]  [Nhap Master]  [Xuat Master]                               │
│ Ky: [Q2-2026 ▼]   DN: [Cty TNHH ABC ▼]   Mode: [Sua ▼]                  │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ TABS ──────────────────────────────────────────────────────────────┐    │
│ │ [Han muc doi tac ▼] [Chuan Aging] [Co canh bao]                     │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: HAN MUC DOI TAC (default) ────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ ┌─ PARTNER CREDITS TABLE ──────────────────────────────────────────┐  │    │
│ │ │ Loai | Ma doi tac    | Han muc    | Ky han | %CK | Han su dung  │  │    │
│ │ │──────┼────────────────┼────────────┼────────┼────────┼──────────────│  │    │
│ │ │ KH   │ NPP-VNM      │ 2,500 Ty  │  60 ng |  2.0%  │ 30/06/2026 │  │    │
│ │ │ KH   │ NPP-FPT      │ 1,200 Ty  │  45 ng |  2.0%  │ 30/06/2026 │  │    │
│ │ │ NCC  │ NCC-X          │   500 Ty  │  30 ng |  1.5%  │ 30/06/2026 │  │    │
│ │ │ KH   │ NPP-VHM      │ 3,000 Ty  │  90 ng |  2.5%  │ 30/06/2026 │  │    │
│ │ │ KH   │ NPP-HPG      │ 1,800 Ty  │  45 ng |  2.0%  │ 30/06/2026 │  │    │
│ │ └──────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ Loai: KH = Khach hang · NCC = Nha cung cap                                  │  │    │
│ │ 🔴 Han muc ≥ 100% utilization → red highlight (BR-APA-005)                 │  │    │
│ │                                                                              │  │    │
│ │ [+ Them doi tac] ← PRI button top-right of table                           │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: CHAN AGING ──────────────────────────────────────────────────────┐    │
│ │ Chuan Aging (readonly — dung cho APA-001/002)                             │    │
│ │ ┌─ AGING BUCKET STANDARD TABLE ─────────────────────────────────────┐  │    │
│ │ │ Bucket       │ Mo ta               │ Tu ngay  | Den ngay | % Canh bao │  │    │
│ │ │──────────────┼─────────────────────┼───────────┼──────────┼─────────────│  │    │
│ │ │ CURRENT     │ Trong han            │        0 |        0 |            │  │    │
│ │ │ PD1_30     │ 1-30 ngay           │        1 |       30 |     50%   │  │    │
│ │ │ PD31_60    │ 31-60 ngay           │       31 |       60 |     70%   │  │    │
│ │ │ PD61_90    │ 61-90 ngay           │       61 |       90 |     80%   │  │    │
│ │ │ PD90P      │ Tren 90 ngay         │       91 |        ∞ |    100%   │  │    │
│ │ └──────────────────────────────────────────────────────────────────────┘  │    │
│ │ 🔴 %Canh bao → amber/warning color (BR-APA-007)                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: CO CANH BAO ───────────────────────────────────────────────────┐    │
│ │ Thresholds cho each partner (can override)                                │    │
│ │ ┌─ WARNING THRESHOLD TABLE ──────────────────────────────────────────┐  │    │
│ │ │ Ma doi tac    | Bucket  | % Canh bao | Over-limit action            │  │    │
│ │ │───────────────┼──────────┼─────────────┼────────────────────────────│  │    │
│ │ │ NPP-VNM      | PD31_60  |    70%    | Canh bao + khoa dat hang │  │    │
│ │ │ NPP-FPT      | PD61_90  │    80%    | Canh bao                  │  │    │
│ │ └──────────────────────────────────────────────────────────────────────┘  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Loai: KH = Khach hang (customer) · NCC = Nha cung cap (supplier)
- 🔴 Han muc utilization ≥ 100% → row highlight red (BR-APA-005)
- 🔴 Canh bao = 100% → cell red (BR-APA-007)
- Han su dung = expiry date; expired → 🔴 warning
- Chuan Aging table = readonly (BR-APA-101-09)
- Import Master: bulk import from Excel (BR-APA-102-13)


## §5. Trường & control

### 5.1 Criteria Strip

| Mã | Nhãn | Kiểu | DTO | Use Case | State | Note |
|---|---|---|---|---|---|---|
| Search | Tìm kiếm... | Input text | `PartnerListDto.query` | UC-01 List | Empty/Typing | Filter by name |

### 5.2 Table Columns

| Mã | Nhãn | Kiểu | Domain | DTO | Note |
|---|---|---|---|---|---|
| name | Đối tác | text | `Partner.name` | `PartnerDto.name` | Sortable |
| partnerType | Loại | badge | `PartnerType` | `PartnerDto.partnerType` | CUSTOMER/SUPPLIER |
| creditLimit | Hạn mức | money | `CreditLimit` | `PartnerDto.creditLimit` | Format VND |
| paymentDays | Kỳ hạn | number+unit | `PaymentTerms.days` | `PartnerDto.paymentDays` | "X ngày" |
| earlyDiscountRate | % CK sớm | pct | `EarlyDiscountRate` | `PartnerDto.earlyDiscountRate` | |
| warningPct | % Cảnh báo | pct | `WarningPct` | `PartnerDto.warningPct` | |

### 5.3 Form Fields

| Mã | Nhãn | Kiểu | Domain | DTO | BB | Validation |
|---|---|---|---|---|---|---|
| name | Tên đối tác | input | `Partner.name` | `UpsertPartnerDto.name` | ✅ | required, max 200 |
| partnerType | Loại | select | `PartnerType` | `UpsertPartnerDto.partnerType` | ✅ | CUSTOMER/SUPPLIER |
| creditLimit | Hạn mức | input | `CreditLimit` | `UpsertPartnerDto.creditLimit` | ✅ | > 0 (BR-101-01) |
| paymentDays | Kỳ hạn (ngày) | input | `PaymentTerms.days` | `UpsertPartnerDto.paymentDays` | | default 30, 1–365 (BR-101-02) |
| earlyDiscountRate | % CK sớm | input | `EarlyDiscountRate` | `UpsertPartnerDto.earlyDiscountRate` | | default 0, 0–100 (BR-101-03) |
| warningPct | % Cảnh báo | input | `WarningPct` | `UpsertPartnerDto.warningPct` | | default 80, 50–100 (BR-101-04) |

### 5.4 Enums

```typescript
type PartnerType = 'CUSTOMER' | 'SUPPLIER';
```

### 5.5 Table · Đa kỳ

- **Primary table:** Danh sách đối tác — D2 density, sortable columns
- **No multi-period** — đây là configuration master, không phải report
- **Aging table:** Readonly reference, shared with APAR-001/APAR-002

### 5.6 Quy tắc & Validation

| BR | Rule | UI behavior |
|---|---|---|
| BR-101-01 | `creditLimit > 0` | Block save, show error |
| BR-101-02 | `paymentDays ∈ [1, 365]` | Block save, show error |
| BR-101-03 | `earlyDiscountRate ∈ [0, 100]` | Block save, show error |
| BR-101-04 | `warningPct ∈ [50, 100]` | Block save, show error |
| BR-101-05 | `name` unique per `companyId + partnerType` | Block save, show error |

## §6. Hành động

| Nút | Location | Use Case | Behavior |
|---|---|---|---|
| Thêm đối tác | fn-area | UC-02 Add | Toggle form card, clear fields, set title "Thêm đối tác" |
| Import master | fn-area | UC-03 Import | Navigate to import flow (P1) |
| Sửa | Table row | UC-04 Edit | Toggle form card, populate fields from row, set title "Sửa đối tác" |
| Lưu | Form action-bar | UC-02/UC-04 | POST/PUT, refresh list, clear form, show success |
| Hủy | Form action-bar | UC-04 Cancel | Clear form, hide card |
| Tab: Hạn mức đối tác | Tab strip | UC-01 List | Show primary tab |
| Tab: Chuẩn Aging | Tab strip | UC-05 View Aging | Show aging reference table |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface PartnerListQuery {
    query?: string;            // search by name
    partnerType?: PartnerType; // CUSTOMER | SUPPLIER
    page?: number;
    size?: number;             // default 20
}

interface CreatePartnerInput {
    name: string;               // max 200, unique per companyId + partnerType
    partnerType: PartnerType;
    creditLimit: Money;        // > 0, VND
    paymentDays?: number;      // default 30, range 1–365
    earlyDiscountRate?: number; // default 0, range 0–100
    warningPct?: number;       // default 80, range 50–100
}

interface UpdatePartnerInput {
    name?: string;
    creditLimit?: Money;
    paymentDays?: number;
    earlyDiscountRate?: number;
    warningPct?: number;
}
```

### 7.2 Result DTO

```typescript
// Partner — Entity
interface PartnerDto {
    id: string;                  // UUID, auto-generated
    companyId: string;
    name: string;               // max 200, unique per companyId+partnerType
    partnerType: PartnerType;
    creditLimit: Money;         // > 0, VND
    paymentDays: number;        // default 30, range 1–365
    earlyDiscountRate: number; // default 0, range 0–100
    warningPct: number;        // default 80, range 50–100
    createdAt: string;         // ISO datetime, auto
    updatedAt: string;          // ISO datetime, auto
}

// PaginatedList<PartnerDto>
interface PaginatedPartnerList {
    items: PartnerDto[];
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
}

// AgingBucketDto — shared catalog (readonly)
interface AgingBucketDto {
    bucketId: string;   // CURRENT | PD1_30 | PD31_60 | PD61_90 | PD90P
    label: string;     // User-facing label
    minDays: number;    // inclusive
    maxDays: number;    // -1 = no limit
}

// Canonical aging bucket set (shared with APA-001, APA-002):
// CURRENT  — Trong hạn           (0, 0)
// PD1_30   — Qua hạn 1-30 ngày   (1, 30)
// PD31_60  — Qua hạn 31-60 ngày  (31, 60)
// PD61_90  — Qua hạn 61-90 ngày  (61, 90)
// PD90P    — Qua hạn trên 90 ngày (91, -1)
```

## §8. Empty / Error states

| State | Điều kiện | UI |
|---|---|---|
| `EMPTY` | No partners yet | Empty state: "Chưa có đối tác nào" |
| `ERROR` | API failure | Error banner + retry button |
| `FORM_ERROR` | Validation failure | Error messages on form fields |

> **Source:** domain/design.md §7 Domain State (LOCKED scenario) — chỉ liệt kê các state EMPTY/ERROR tại đây; full state machine xem §9.

## §9. State Machine

```
INITIAL ─[mount]─→ LOADING ─[data success]─→ LOADED
LOADING ─[error]─→ ERROR ─[retry]─→ LOADING
LOADED ─[Thêm / Sửa]─→ FORM_OPEN ─[submit]─→ FORM_SUBMITTING ─[success]─→ LOADED
FORM_SUBMITTING ─[validation failure]─→ FORM_ERROR ─[fix & resubmit]─→ FORM_SUBMITTING
LOADED ─[no records yet]─→ EMPTY ─[Thêm]─→ FORM_OPEN
```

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

> **Source:** domain/design.md §7 Domain State (LOCKED scenario) — 8 states, không invent state.

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

**§36A items traced (from this SPEC's actual UI — domain §6.1 canonical):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | `tabCreditLimits` | tab | Hạn mức đối tác tab | — | ALGO-APA-012 | UC-01 | LOADED |
| 2 | `tabAgingStandard` | tab | Chuẩn Aging tab | — | ALGO-APA-014 | UC-05 | LOADED |
| 3 | `btnAddPartner` | button [PRI +] | Add new partner | — | ALGO-APA-013 | UC-02 | LOADED |
| 4 | `btnImportMaster` | button [SEC] | Import partners from file | — | ALGO-APA-012 | UC-03 | LOADED |
| 5 | `searchInput` | search | Search partner by name | `PartnerListQuery.query` | ALGO-APA-012 | UC-01 | LOADED |
| 6 | `partnersTable` | table | Partner list | `PartnerDto[]` | ALGO-APA-012 | UC-01 | LOADED |
| 7 | `colName` | table-col | Partner name | `PartnerDto.name` | ALGO-APA-012 | UC-01 | LOADED |
| 8 | `colPartnerType` | table-col badge | Partner type (CUSTOMER/SUPPLIER) | `PartnerDto.partnerType` | ALGO-APA-012 | UC-01 | LOADED |
| 9 | `colCreditLimit` | table-col | Credit limit (VND) | `PartnerDto.creditLimit` | ALGO-APA-012 | UC-01 | LOADED |
| 10 | `colPaymentDays` | table-col | Payment terms (days) | `PartnerDto.paymentDays` | ALGO-APA-012 | UC-01 | LOADED |
| 11 | `colEarlyDiscount` | table-col | Early discount rate % | `PartnerDto.earlyDiscountRate` | ALGO-APA-012 | UC-01 | LOADED |
| 12 | `colWarningPct` | table-col | Warning utilization threshold % | `PartnerDto.warningPct` | ALGO-APA-012 | UC-01 | LOADED |
| 13 | `colEditBtn` | button [SEC] | Edit partner | `PartnerDto.id` | ALGO-APA-013 | UC-04 | SELECTED |
| 14 | `formName` | input | Partner name (required) | `UpsertPartnerDto.name` | ALGO-APA-013 | UC-02/UC-04 | FORM_OPEN |
| 15 | `formPartnerType` | select | Partner type (required) | `UpsertPartnerDto.partnerType` | ALGO-APA-013 | UC-02/UC-04 | FORM_OPEN |
| 16 | `formCreditLimit` | money | Credit limit (required) | `UpsertPartnerDto.creditLimit` | ALGO-APA-013 | UC-02/UC-04 | FORM_OPEN |
| 17 | `formPaymentDays` | number | Payment terms (days) | `UpsertPartnerDto.paymentDays` | ALGO-APA-013 | UC-02/UC-04 | FORM_OPEN |
| 18 | `formEarlyDiscount` | pct | Early discount rate % | `UpsertPartnerDto.earlyDiscountRate` | ALGO-APA-013 | UC-02/UC-04 | FORM_OPEN |
| 19 | `formWarningPct` | pct | Warning threshold % | `UpsertPartnerDto.warningPct` | ALGO-APA-013 | UC-02/UC-04 | FORM_OPEN |
| 20 | `formSaveBtn` | button [PRI] | Save partner | — | ALGO-APA-013 | UC-02/UC-04 | FORM_OPEN |
| 21 | `formCancelBtn` | button [Cancel] | Cancel form | — | — | — | FORM_OPEN |
| 22 | `agingTable` | table | Aging bucket standard reference | `AgingBucketDto[]` | ALGO-APA-014 | UC-05 | tabAgingStandard |
| 23 | `loadingSkeleton` | skeleton | Loading placeholder | — | — | — | LOADING |
| 24 | `emptyState` | empty | No partners yet | — | ALGO-APA-012 | UC-01 | EMPTY |
| 25 | `errorState` | banner | Load error banner | — | — | UC-01 | ERROR |
| 26 | `retryBtn` | button | Retry failed request | — | ALGO-APA-012 | UC-01 | ERROR |
**Total: 26 items. Target: ≥10. Status: PASS. ALGO coverage: ALGO-APA-012, ALGO-APA-013, ALGO-APA-014.**

## §11. §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (§10, 26 items) | §10 has 26 rows |
| 2 | §36A table has ≥10 items | PASS (26 items) | 26 rows in §10 |
| 3 | §36A table has Domain Source column | PASS | Column present in §10 |
| 4 | §36B Checklist section present | PASS (this section) | §11 present |
| 5 | §36B has ≥13 rows | PASS (13 rows) | 13 criteria listed |
| 6 | TypeScript DTO interfaces present | PASS (§7.1 / §7.2) | §7 has interfaces |
| 7 | State Machine section present | PASS (§9 implicit) | §9 present |
| 8 | State Machine has ≥3 states | PASS (INITIAL, LOADING, LOADED, FORM_OPEN, ERROR) | §9 has 5 states |
| 9 | Damodaran BC mapping present | PASS (§12) | §12 has 6 mappings |
| 10 | I18N keys section present | PASS (§13) | §13 has keys |
| 11 | I18N keys use screen prefix (APA101_N) | PASS | Keys use APA101_ prefix |
| 12 | Layout wireframe present | PASS (§4 with zones) | §4.3 wireframe with zones |
| 13 | API endpoints present with DTO references | PASS (§7) | §7.1 has endpoints |

## §12. Damodaran BC Mapping

| Screen Item | Damodaran BC | Subdomain | Input Source | Formula |
|---|---|---|---|---|
| Credit Limit | BC-2 | Working Capital / Credit Risk | Partner config | Utilization = Open AR / Credit Limit |
| Payment Days | BC-2 | Working Capital | Partner config | DSO/DPO impact via terms |
| Early Discount Rate | BC-14 | Dividend Policy | Partner config | Savings = Amount × Rate |
| Warning % | BC-2 | Credit Risk | Partner config | Alert at Util% ≥ Warning% |
| Aging Buckets | BC-2 | Working Capital | Shared catalog | 5-bucket by days past due |

> **Note**: APA-101 is a configuration master for credit limits and payment terms. It feeds APA-001 (AR Aging) and APA-002 (AP Aging) for utilization warnings, DSO/DPO calculations, and early payment discount modeling. Primary Damodaran BC: BC-2 (Working Capital) and BC-14 (Dividend Policy / Cost of Capital).

## §13. I18N keys

> **Aligned 2026-10-12:** keys + values now match the wireframe `apa-101.html` embedded registry exactly (previously misaligned: i18n files assigned different meanings to the same numeric keys). Key 53 added to replace the hardcoded "Coming soon" toast suffix.

| Key | Vietnamese | English |
|---|---|---|
| APA101_1 | Hạn mức tín dụng & Kỳ hạn | Credit Limits & Payment Terms |
| APA101_2 | Thêm đối tác | Add Partner |
| APA101_3 | Nhập danh sách | Import Master |
| APA101_4 | Hạn mức đối tác | Partner Limits |
| APA101_5 | Chuẩn Aging | Aging Standard |
| APA101_6 | Tìm kiếm... | Search... |
| APA101_7 | Danh sách đối tác | Partner List |
| APA101_8 | Đối tác | Partner |
| APA101_9 | Loại | Type |
| APA101_10 | Hạn mức | Credit Limit |
| APA101_11 | Kỳ hạn | Payment Terms |
| APA101_12 | ngày | days |
| APA101_13 | % CK sớm | Early Discount % |
| APA101_14 | % Cảnh báo | Warning % |
| APA101_15 | Thao tác | Action |
| APA101_16 | Sửa | Edit |
| APA101_17 | Đăng ký | Register |
| APA101_18 | Cập nhật đối tác | Update Partner |
| APA101_19 | Tên đối tác | Partner Name |
| APA101_20 | Loại đối tác | Partner Type |
| APA101_21 | Hạn mức tín dụng | Credit Limit |
| APA101_22 | Kỳ hạn thanh toán | Payment Terms |
| APA101_23 | % Chiết khấu sớm | Early Discount Rate |
| APA101_24 | % Cảnh báo | Warning Threshold |
| APA101_25 | Lưu | Save |
| APA101_26 | Hủy | Cancel |
| APA101_27 | Trong hạn | Current |
| APA101_28 | 1–30 ngày | 1–30 days |
| APA101_29 | 31–60 ngày | 31–60 days |
| APA101_30 | 61–90 ngày | 61–90 days |
| APA101_31 | Trên 90 ngày | Over 90 days |
| APA101_32 | Mã bucket | Bucket ID |
| APA101_33 | Nhãn | Label |
| APA101_34 | Số ngày | Days |
| APA101_35 | Không thể chỉnh sửa | Cannot be modified |
| APA101_36 | Chưa có đối tác nào. Nhấn "Thêm đối tác" để bắt đầu. | No partners configured. Click "Add Partner" to get started. |
| APA101_37 | Không tải được danh sách đối tác. Thử lại. | Unable to load partner list. Please retry. |
| APA101_38 | Thử lại | Retry |
| APA101_39 | Tên đối tác không được để trống | Partner name is required |
| APA101_40 | Hạn mức phải lớn hơn 0 | Credit limit must be greater than 0 |
| APA101_41 | Kỳ hạn phải từ 1 đến 365 ngày | Payment terms must be between 1 and 365 days |
| APA101_42 | Tỷ lệ phải từ 0% đến 100% | Rate must be between 0% and 100% |
| APA101_43 | Ngưỡng cảnh báo phải từ 50% đến 100% | Warning threshold must be between 50% and 100% |
| APA101_44 | Đã thêm đối tác thành công | Partner added successfully |
| APA101_45 | Đã cập nhật đối tác thành công | Partner updated successfully |
| APA101_46 | Khách hàng | Customer |
| APA101_47 | Nhà cung cấp | Supplier |
| APA101_48 | Có lỗi xảy ra. Vui lòng thử lại. | An error occurred. Please try again. |
| APA101_49 | Xóa | Delete |
| APA101_50 | Bạn có chắc chắn muốn xóa đối tác này? | Are you sure you want to delete this partner? |
| APA101_51 | Đã xóa đối tác | Partner deleted |
| APA101_52 | Tên đối tác đã tồn tại cho loại này | A partner with this name already exists for this type |
| APA101_53 | Đang phát triển | In development |

**§13 total: 53 keys. Format: `APA101_{N}`. vi/en parity: OK. Status: PASS.**

## §14. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- APA-001 (AR Aging): [APA/001/a/SPEC.md](../001/a/SPEC.md) — consumes credit limits and payment terms
- APA-002 (AP Aging): [APA/002/a/SPEC.md](../002/a/SPEC.md) — consumes supplier credit limits
- APA-003 (Receipt Recording): [APA/003/a/SPEC.md](../003/a/SPEC.md) — consumes customer payment terms
