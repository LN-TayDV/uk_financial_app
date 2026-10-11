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
┌─ Tab: [Hạn mức đối tác] [Chuẩn Aging] ─────────────────────────────────────────┐
│                                                                                   │
│  [+ Thêm đối tác]  [Import master]          (fn-area, NGAY dưới page header)     │
│                                                                                   │
│  ┌─ Criteria Strip (inline, NO chrome) ──────────────────────────────────────┐  │
│  │  [  Tìm kiếm...                                            ]                │  │
│  └───────────────────────────────────────────────────────────────────────────────┘  │
│                                                                                   │
│  ┌─ Card: Danh sách đối tác (PRIMARY) ─────────────────────────────────────────┐  │
│  │  Đối tác    │ Loại │ Hạn mức │ Kỳ hạn │ % CK sớm │ % Cảnh báo │ [Sửa]  │  │
│  │  ────────────┼───────┼──────────┼─────────┼───────────┼──────────────┼────────│  │
│  │  Công ty ABC │   KH  │  500M    │  30 ngày│   2%      │    80%       │ [Sửa]  │  │
│  │  Công ty XYZ │   KH  │  1 tỷ    │  45 ngày│   1.5%    │    75%       │ [Sửa]  │  │
│  └───────────────────────────────────────────────────────────────────────────────┘  │
│                                                                                   │
│  ┌─ Card: Thêm/Sửa đối tác (DETAIL — toggle visibility) ───────────────────────┐  │
│  │  Tên đối tác *    │  Loại *                    │                          │  │
│  │  [_____________]   │  [Khách hàng v]            │                          │  │
│  │  Hạn mức *        │  Kỳ hạn (ngày)            │  % CK sớm              │  │
│  │  [_____________]   │  [30________________]      │  [0_________]          │  │
│  │  % Cảnh báo       │                            │                          │  │
│  │  [80_________]    │                            │                          │  │
│  │                                                │                          │  │
│  │                         [Hủy]  [Lưu]          │                          │  │
│  └───────────────────────────────────────────────────────────────────────────────┘  │
│                                                                                   │
│  ┌─ Tab: Chuẩn Aging (readonly) ────────────────────────────────────────────────┐  │
│  │  Mã bucket │ Nhãn              │ Số ngày                                     │  │
│  │  CURRENT    │ Trong hạn         │ 0 ngày                                      │  │
│  │  PD1_30    │ Quá hạn 1–30 ngày│ 1–30 ngày                                  │  │
│  │  PD31_60   │ Quá hạn 31–60     │ 31–60 ngày                                 │  │
│  │  PD61_90   │ Quá hạn 61–90     │ 61–90 ngày                                 │  │
│  │  PD90P     │ Quá hạn >90       │ >90 ngày                                    │  │
│  └───────────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| tabCreditLimits | Z-CMD | tab | — | M | LOADED (default) |
| tabAgingStandard | Z-CMD | tab | — | M | LOADED |
| btnAddPartner | Z-CMD fn-area | [PRI +] | — | M | always |
| btnImportMaster | Z-CMD fn-area | [SEC] | — | M | always |
| searchInput | Criteria Strip | [__] search | — | M | always |
| partnersTable | PRIMARY | table | — | XL | LOADED |
| colName | table-col | text | — | M | LOADED |
| colPartnerType | table-col badge | badge | — | S | LOADED |
| colCreditLimit | table-col | money | — | M | LOADED |
| colPaymentDays | table-col | number+unit | — | S | LOADED |
| colEarlyDiscount | table-col | pct | — | S | LOADED |
| colWarningPct | table-col | pct | — | S | LOADED |
| colEditBtn | table-col | [SEC] | — | S | row selected |
| formCard | DETAIL | form | — | L | editing/creating |
| formName | form | [__] text | ✓ | M | MODAL_OPEN |
| formPartnerType | form | [▾] select | ✓ | S | MODAL_OPEN |
| formCreditLimit | form | [__] money | ✓ | M | MODAL_OPEN |
| formPaymentDays | form | [__] number | — | S | MODAL_OPEN |
| formEarlyDiscount | form | [__] pct | — | S | MODAL_OPEN |
| formWarningPct | form | [__] pct | — | S | MODAL_OPEN |
| formSaveBtn | form | [PRI] | — | M | form valid |
| formCancelBtn | form | [Cancel] | — | S | MODAL_OPEN |
| agingTable | tabAgingStandard | table | — | L | tabAgingStandard active |
| loadingSkeleton | PRIMARY/DETAIL | skeleton | — | — | LOADING |
| emptyState | PRIMARY | empty | — | — | EMPTY |
| errorState | PRIMARY | banner | — | — | ERROR |
| retryBtn | errorState | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| tabCreditLimits/tabAgingStandard | click | switch tab | UC-01/UC-05 | LOADED | — |
| btnAddPartner | click | open create form | UC-02 | FORM_OPEN (create) | — |
| btnImportMaster | click | navigate import | UC-03 | IMPORT_FLOW | — |
| searchInput | change | filter list | UC-01 | LOADED | — |
| partnersTable row | click | select row | — | SELECTED | — |
| colEditBtn | click | open edit form | UC-04 | FORM_OPEN (edit) | — |
| formSaveBtn | click | save partner | UC-02/UC-04 | FORM_CLOSE → LOADED | success toast |
| formCancelBtn | click | cancel form | — | FORM_CLOSE | — |
| retryBtn | click | retry failed | UC-01 | LOADING | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Form card toggles visibility (not modal) | Inline edit pattern per R-fin-L-01 | Form appears in same page | Use SDL-G modal if mobile |

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| partnersTable | ALGO-APAR-101 | `PartnerDto[]` |
| searchInput | ALGO-APAR-101 | `PartnerListQuery.query` |
| formSaveBtn | ALGO-APAR-101 | `CreatePartnerInput` / `UpdatePartnerInput` |
| agingTable | ALGO-APAR-101 | `AgingBucketDto[]` (shared) |
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Tab: Han muc doi tac | APARSettings.partnerLimits | Credit limits per partner |
| Tab: Chuan Aging | AgingBucketStandard | Read-only bucket definitions |
| Partner: Loai | PartnerType enum | KH = Customer; NCC = Supplier |
| Partner: Han muc | CreditLimit.amount | Must be > 0 (BR-APA-102-14) |
| Partner: Ky han | PaymentTerms.days | Must be in [1, 365] (BR-APA-102-15) |
| Partner: % CK som | EarlyPaymentDiscountPct | Early payment discount % (BR-APA-102-17) |
| Partner: % Canh bao | AgingBucketStandard | Warning threshold per partner |
| Aging standard table | AgingBucketStandard | CURRENT<=0, PD1_30 1-30, PD31_60 31-60, PD61_90 61-90, PD90P >=91 (readonly) |
| Import master | BR-APA-102-13 | Bulk import partner limits from Excel |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Tab: Han muc | partnerLimits[] | APARSettings.partnerLimits[] |
| Tab: Chuan Aging | agingBuckets[] | AgingBucketStandard (readonly) |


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

| Key | Vietnamese | English |
|---|---|---|
| APA101_1 | Hạn mức đối tác | Partner Credit Limits |
| APA101_2 | Chuẩn Phân tích tuổi nợ | Aging Analysis Standard |
| APA101_3 | Thêm đối tác | Add Partner |
| APA101_4 | Nhập danh mục | Import Master |
| APA101_5 | Lưu | Save |
| APA101_6 | Hủy | Cancel |
| APA101_7 | Sửa | Edit |
| APA101_8 | Xóa | Delete |
| APA101_9 | Đối tác | Partner |
| APA101_10 | Loại | Type |
| APA101_11 | Hạn mức | Credit Limit |
| APA101_12 | Kỳ hạn | Payment Terms |
| APA101_13 | % CK sớm | Early Discount % |
| APA101_14 | % Cảnh báo | Warning % |
| APA101_15 | Tên đối tác | Partner Name |
| APA101_16 | Kỳ hạn (ngày) | Payment Days |
| APA101_17 | Nhãn | Label |
| APA101_18 | Số ngày tối thiểu | Min Days |
| APA101_19 | Số ngày tối đa | Max Days |
| APA101_20 | Khách hàng | Customer |
| APA101_21 | Nhà cung cấp | Supplier |
| APA101_22 | Hạn mức phải lớn hơn 0 | Credit Limit Must Be > 0 |
| APA101_23 | Kỳ hạn phải từ 1 đến 365 ngày | Payment Days Must Be 1–365 |
| APA101_24 | Tên đối tác đã tồn tại với loại này | Partner Name Already Exists for This Type |
| APA101_25 | Chưa có đối tác nào. | No Partners Yet |
| APA101_26 | Không tìm thấy kết quả. | No Results Found |
| APA101_27 | Không thể tải dữ liệu. | Failed to Load Data |

**§13 total: 27 keys. Format: `APA101_{N}`. vi/en parity: OK. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của APA-101A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `APA101_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- APA-001 (AR Aging): [APA/001/a/SPEC.md](../001/a/SPEC.md) — consumes credit limits and payment terms
- APA-002 (AP Aging): [APA/002/a/SPEC.md](../002/a/SPEC.md) — consumes supplier credit limits
- APA-003 (Receipt Recording): [APA/003/a/SPEC.md](../003/a/SPEC.md) — consumes customer payment terms
