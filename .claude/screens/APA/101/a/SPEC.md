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

## §1 Mục đích

**Để cấu hình hạn mức tín dụng, kỳ hạn thanh toán và ngưỡng cảnh báo cho từng đối tác** — phục vụ APAR analytics (aging, utilization, warning) và tuân thủ chính sách tài chính.

**Một câu:** Để quản lý hạn mức tín dụng và kỳ hạn thanh toán theo đối tác.

---

## §2 User story

> Là **KTT**, tôi muốn **thiết lập hạn mức 500 triệu và kỳ hạn 30 ngày cho Khách hàng A**, để **APAR-001 báo cảnh báo khi sử dụng vượt 80%** và **thanh toán đúng hạn được theo dõi**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `KTT` / `CFO` / `QTV`
- Hệ thống đã tải dữ liệu đối tác

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: APA-001 / APA-002 |
| **Điều hướng (Navigation)** | Entry points: APAR settings, APAR-001 warning banner |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, partner context<br>`requiredParams`: —<br>`restoreOnBack`: true — khôi phục tab, filters, form state |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| APAR settings | — | APA-101 (tab 1) |
| APAR-001 warning | Banner | APA-101, sửa partner |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Master-Detail CRUD (Config screen): tab navigation + master table + detail form + batch actions. Phù hợp vì task = quản lý danh sách đối tác với form thêm/sửa; không phải dashboard (SDL-B) hay dialog (SDL-F/G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [Lưu] [Hủy] [Nhập Master] [Xuất Master] + Period/Company selectors | R06 |
| Z-WORK | Center | Tabs {Hạn mức đối tác \| Chuẩn Aging \| Cổ cảnh báo} + Tab content (Table/Form) | R07, R09, R18 |
| Z-AUX | Inside Z-WORK | Search input (Criteria strip) | R12 |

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
- Loai: KH = Khach hang · NCC = Nha cung cap
- 🔴 Han muc ≥ 100% utilization → row highlight red (BR-APA-005)
- 🔴 Canh bao = 100% → cell red (BR-APA-007)
- Han su dung = expiry date; expired → 🔴 warning
- Chuan Aging table = readonly (BR-APA-101-09)
- Import Master: bulk import from Excel (BR-APA-102-13)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tabCreditLimits | Z-CMD | tab | ✓ | M | always |
| tabAgingStandard | Z-CMD | tab | ✓ | M | always |
| tabWarningThresholds | Z-CMD | tab | ✓ | M | always |
| searchInput | Z-AUX | search | — | M | always |
| partnersTable | Z-WORK | table | ✓ | XL | TAB: HAN MUC DOI TAC |
| colName | Z-WORK | column | — | M | — |
| colPartnerType | Z-WORK | column badge | — | S | — |
| colCreditLimit | Z-WORK | column money | — | M | — |
| colPaymentDays | Z-WORK | column | — | M | — |
| colEarlyDiscount | Z-WORK | column pct | — | S | — |
| colWarningPct | Z-WORK | column pct | — | S | — |
| colEditBtn | Z-WORK | [SEC] | ✓ | S | TAB: HAN MUC DOI TAC |
| addPartnerBtn | Z-WORK | [PRI +] | ✓ | S | TAB: HAN MUC DOI TAC |
| importMasterBtn | Z-CMD | [SEC] | — | M | TAB: HAN MUC DOI TAC |
| exportMasterBtn | Z-CMD | [SEC] | — | M | TAB: HAN MUC DOI TAC |
| formName | Z-WORK | input | ✓ | M | FORM_OPEN |
| formPartnerType | Z-WORK | select | ✓ | M | FORM_OPEN |
| formCreditLimit | Z-WORK | money input | ✓ | M | FORM_OPEN |
| formPaymentDays | Z-WORK | number input | — | M | FORM_OPEN |
| formEarlyDiscount | Z-WORK | pct input | — | S | FORM_OPEN |
| formWarningPct | Z-WORK | pct input | — | S | FORM_OPEN |
| formSaveBtn | Z-WORK | [PRI] | ✓ | S | FORM_OPEN |
| formCancelBtn | Z-WORK | [Cancel] | ✓ | S | FORM_OPEN |
| agingTable | Z-WORK | table | ✓ | XL | TAB: CHUAN AGING |
| warningThresholdTable | Z-WORK | table | ✓ | XL | TAB: CO CANH BAO |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| tabCreditLimits | click | switch tab | — | LOADED (tab changed) | APA101_7 |
| tabAgingStandard | click | switch tab | — | LOADED (tab changed) | APA101_5 |
| tabWarningThresholds | click | switch tab | — | LOADED (tab changed) | APA101_5 |
| searchInput | input | debounce filter | ALGO-APA-012 | LOADED (filtered) | — |
| addPartnerBtn | click | open form | — | FORM_OPEN | APA101_2 |
| partnersTable row edit | click | open form with data | — | FORM_OPEN | APA101_16 |
| formSaveBtn | click | POST/PUT /api/partners | ALGO-APA-013 | FORM_SUBMITTING → LOADED | APA101_44/45 |
| formCancelBtn | click | discard form | — | LOADED | APA101_26 |
| importMasterBtn | click | navigate import flow | — | → Import flow | APA101_3 |
| exportMasterBtn | click | export Excel | — | LOADED | — |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T2 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Partners Table | ALGO-APA-012 | `PaginatedPartnerList.items[]` |
| Add/Edit Form | ALGO-APA-013 | `CreatePartnerInput` / `UpdatePartnerInput` |
| Aging Standard Table | ALGO-APA-014 | `AgingBucketDto[]` (shared catalog) |
| Warning Threshold Table | ALGO-APA-014 | `PartnerDto.warningPct` per bucket |

---

## §5 Trường & control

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

---

## §6 Hành động

| Nút | Location | Use Case | Behavior |
|---|---|---|---|
| Thêm đối tác | fn-area | UC-02 Add | Toggle form card, clear fields, set title "Thêm đối tác" |
| Import master | fn-area | UC-03 Import | Navigate to import flow (P1) |
| Sửa | Table row | UC-04 Edit | Toggle form card, populate fields from row, set title "Sửa đối tác" |
| Lưu | Form action-bar | UC-02/UC-04 | POST/PUT, refresh list, clear form, show success |
| Hủy | Form action-bar | UC-04 Cancel | Clear form, hide card |
| Tab: Hạn mức đối tác | Tab strip | UC-01 List | Show primary tab |
| Tab: Chuẩn Aging | Tab strip | UC-05 View Aging | Show aging reference table |

---

## §7 API / Dữ liệu (DTO definitions)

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

---

## §8 Empty / Error States

| State | Điều kiện | UI |
|---|---|---|
| `EMPTY` | No partners yet | Empty state: "Chưa có đối tác nào" |
| `ERROR` | API failure | Error banner + retry button |
| `FORM_ERROR` | Validation failure | Error messages on form fields |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: data success
    LOADING --> ERROR: error
    LOADED --> FORM_OPEN: Thêm / Sửa
    FORM_OPEN --> FORM_SUBMITTING: submit
    FORM_SUBMITTING --> LOADED: success
    FORM_SUBMITTING --> FORM_ERROR: validation failure
    FORM_ERROR --> FORM_SUBMITTING: fix & resubmit
    LOADED --> EMPTY: no records yet
    EMPTY --> FORM_OPEN: Thêm
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen load — skeleton loaders for table + form
- `LOADING`: Data request in-flight — table skeleton + form hidden
- `LOADED`: Partner list received — full table + optional form
- `EMPTY`: No partners yet — empty state: "Chưa có đối tác nào"
- `ERROR`: API failure — error banner + retry button
- `FORM_OPEN`: Click "Thêm đối tác" or "Sửa" — form card shown
- `FORM_SUBMITTING`: Form submit in-flight — form buttons disabled
- `FORM_ERROR`: Validation failure — error messages on form fields

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 26 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI — domain §6.1 canonical):**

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

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 26 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-01..05 |
| 4 | §4 SDL Pattern Decision (SDL-A / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-AUX) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 5 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 53 keys `APA101_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| Screen Item | Damodaran BC | Subdomain | Input Source | Formula |
|---|---|---|---|---|
| Credit Limit | BC-2 | Working Capital / Credit Risk | Partner config | Utilization = Open AR / Credit Limit |
| Payment Days | BC-2 | Working Capital | Partner config | DSO/DPO impact via terms |
| Early Discount Rate | BC-14 | Dividend Policy | Partner config | Savings = Amount × Rate |
| Warning % | BC-2 | Credit Risk | Partner config | Alert at Util% ≥ Warning% |
| Aging Buckets | BC-2 | Working Capital | Shared catalog | 5-bucket by days past due |

> **Note**: APA-101 is a configuration master for credit limits and payment terms. It feeds APA-001 (AR Aging) and APA-002 (AP Aging) for utilization warnings, DSO/DPO calculations, and early payment discount modeling. Primary Damodaran BC: BC-2 (Working Capital) and BC-14 (Dividend Policy / Cost of Capital).

---

## §13 I18N keys

```json
{
  "APA101_1": "Hạn mức tín dụng & Kỳ hạn",
  "APA101_2": "Thêm đối tác",
  "APA101_3": "Nhập danh sách",
  "APA101_4": "Hạn mức đối tác",
  "APA101_5": "Chuẩn Aging",
  "APA101_6": "Tìm kiếm...",
  "APA101_7": "Danh sách đối tác",
  "APA101_8": "Đối tác",
  "APA101_9": "Loại",
  "APA101_10": "Hạn mức",
  "APA101_11": "Kỳ hạn",
  "APA101_12": "ngày",
  "APA101_13": "% CK sớm",
  "APA101_14": "% Cảnh báo",
  "APA101_15": "Thao tác",
  "APA101_16": "Sửa",
  "APA101_17": "Đăng ký",
  "APA101_18": "Cập nhật đối tác",
  "APA101_19": "Tên đối tác",
  "APA101_20": "Loại đối tác",
  "APA101_21": "Hạn mức tín dụng",
  "APA101_22": "Kỳ hạn thanh toán",
  "APA101_23": "% Chiết khấu sớm",
  "APA101_24": "% Cảnh báo",
  "APA101_25": "Lưu",
  "APA101_26": "Hủy",
  "APA101_27": "Trong hạn",
  "APA101_28": "1–30 ngày",
  "APA101_29": "31–60 ngày",
  "APA101_30": "61–90 ngày",
  "APA101_31": "Trên 90 ngày",
  "APA101_32": "Mã bucket",
  "APA101_33": "Nhãn",
  "APA101_34": "Số ngày",
  "APA101_35": "Không thể chỉnh sửa",
  "APA101_36": "Chưa có đối tác nào. Nhấn \"Thêm đối tác\" để bắt đầu.",
  "APA101_37": "Không tải được danh sách đối tác. Thử lại.",
  "APA101_38": "Thử lại",
  "APA101_39": "Tên đối tác không được để trống",
  "APA101_40": "Hạn mức phải lớn hơn 0",
  "APA101_41": "Kỳ hạn phải từ 1 đến 365 ngày",
  "APA101_42": "Tỷ lệ phải từ 0% đến 100%",
  "APA101_43": "Ngưỡng cảnh báo phải từ 50% đến 100%",
  "APA101_44": "Đã thêm đối tác thành công",
  "APA101_45": "Đã cập nhật đối tác thành công",
  "APA101_46": "Khách hàng",
  "APA101_47": "Nhà cung cấp",
  "APA101_48": "Có lỗi xảy ra. Vui lòng thử lại.",
  "APA101_49": "Xóa",
  "APA101_50": "Bạn có chắc chắn muốn xóa đối tác này?",
  "APA101_51": "Đã xóa đối tác",
  "APA101_52": "Tên đối tác đã tồn tại cho loại này",
  "APA101_53": "Đang phát triển"
}
```

**§13 total: 53 keys. Format: `APA101_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- **Domain**: [domain/design.md](./domain/design.md)
- **Entity**: [entity/design.md](./entity/design.md)
- **Algorithm**: [domain/service/](./domain/service/)
- **APA-001 (AR Aging)**: [APA/001/a/SPEC.md](../001/a/SPEC.md) — consumes credit limits and payment terms
- **APA-002 (AP Aging)**: [APA/002/a/SPEC.md](../002/a/SPEC.md) — consumes supplier credit limits
- **APA-003 (Receipt Recording)**: [APA/003/a/SPEC.md](../003/a/SPEC.md) — consumes customer payment terms