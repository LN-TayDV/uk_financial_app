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

## 1. Mục đích (1–2 câu)

**Để cấu hình hạn mức tín dụng, kỳ hạn thanh toán và ngưỡng cảnh báo cho từng đối tác** — phục vụ APAR analytics (aging, utilization, warning) và tuân thủ chính sách tài chính.

**Một câu:** Để quản lý hạn mức tín dụng và kỳ hạn thanh toán theo đối tác.

---

## 2. User story

> Là **KTT**, tôi muốn **thiết lập hạn mức 500 triệu và kỳ hạn 30 ngày cho Khách hàng A**, để **APAR-001 báo cảnh báo khi sử dụng vượt 80%** và **thanh toán đúng hạn được theo dõi**.

---

## 3. Điều kiện vào / Deep-link

| Từ              | Điều kiện | Đến tiếp           |
|-----------------|-----------|--------------------|
| APAR settings   | —         | APA-101 (tab 1)   |
| APAR-001 warning | Banner   | APA-101, sửa partner |

---

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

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

---

## 5. Trường & control

### 5.1 Criteria Strip
| Mã | Nhãn | Kiểu | DTO | Use Case | State | Note |
|---|---|---|---|---|---|---|
| Search | Tìm kiếm... | Input text | `PartnerSearchDto.query` | UC-01 List | Empty/Typing | Filter by name |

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

---

## 6. Table · Đa kỳ

- **Primary table:** Danh sách đối tác — D2 density, sortable columns
- **No multi-period** — đây là configuration master, không phải report
- **Aging table:** Readonly reference, shared with APAR-001/APAR-002

---

## 7. API / DTO

### 7.1 Request DTO

```typescript
interface PartnerListQuery {
    query?: string;            // search by name
    partnerType?: PartnerType; // CUSTOMER | SUPPLIER
    page?: number;
    size?: number;             // default 20
}

type PartnerType = 'CUSTOMER' | 'SUPPLIER';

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

## 8. Actions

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

## 9. Quy tắc & Validation (per domain/design.md)

| BR | Rule | UI behavior |
|---|---|---|
| BR-101-01 | `creditLimit > 0` | Block save, show error |
| BR-101-02 | `paymentDays ∈ [1, 365]` | Block save, show error |
| BR-101-03 | `earlyDiscountRate ∈ [0, 100]` | Block save, show error |
| BR-101-04 | `warningPct ∈ [50, 100]` | Block save, show error |
| BR-101-05 | `name` unique per `companyId + partnerType` | Block save, show error |

---

## 9. API / DTO

### 9.1 Request DTO

```typescript
interface PartnerListQuery {
    query?: string;            // search by name
    partnerType?: PartnerType; // CUSTOMER | SUPPLIER
    page?: number;
    size?: number;             // default 20
}

type PartnerType = 'CUSTOMER' | 'SUPPLIER';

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

### 9.2 Result DTO

```typescript
// Partner — Entity
interface PartnerDto {
    id: string;                  // UUID, auto-generated
    companyId: string;
    name: string;               // max 200, unique per companyId+partnerType
    partnerType: PartnerType;
    creditLimit: Money;         // > 0, VND
    paymentDays: number;        // default 30, range 1–365
    earlyDiscountRate: number;  // default 0, range 0–100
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

## 10. API / dữ liệu (endpoint summary)

```
GET    /api/v1/partners?query=&partnerType=&page=&size=   → PaginatedList<PartnerDto>
POST   /api/v1/partners                                  → PartnerDto (create)
PUT    /api/v1/partners/{id}                            → PartnerDto (update)
GET    /api/v1/aging-buckets                            → AgingBucketDto[] (readonly)
```

**Mock data consistent với APA-001/APA-002:** Cùng công ty `ABC` (Công ty ABC).

---

## 10. Empty / Error / Stale

| State | Condition | Message (i18n key) |
|---|---|---|
| Loading | `state === 'LOADING'` | Skeleton 4 rows |
| Empty | `partners.length === 0` | `APA101_state_empty` |
| No results | `query` filter returns 0 | `APA101_state_noResults` |
| Error | `state === 'ERROR'` | `APA101_state_error` + Retry btn |

---

## 11. I18N Keys

Xem `i18n/vi.json` + `i18n/en.json`.

---

## 12. Visual / Responsive

- Container: `max-width: 1400px`, padding `24px`
- Font: Noto Sans
- Tokens: `--uk-app-*` canonical
- Card radius: `10px`
- Table density: D2 (`10px 14px` cells)
- Form: 2-column grid
- Responsive: tablet (1024px) → single column form

---

## 13. UAT tối thiểu

| ID | Given | When | Then |
|---|---|---|---|
| UAT-APA101-01 | Mở màn | — | Thấy danh sách 3 đối tác |
| UAT-APA101-02 | Nhấn "Chuẩn Aging" | — | Tab switched, thấy bảng 5 bucket readonly |
| UAT-APA101-03 | Nhấn "+ Thêm đối tác" | — | Form hiện, title "Thêm đối tác" |
| UAT-APA101-04 | Nhấn "Sửa" row 1 | — | Form điền sẵn dữ liệu, title "Sửa đối tác" |
| UAT-APA101-05 | Gõ search "ABC" | — | List filter, chỉ hiện "Công ty ABC" |
| UAT-APA101-06 | Để trống name, nhấn Lưu | — | Error: "Tên đối tác không được để trống" |
| UAT-APA101-07 | Nhấn Lưu hợp lệ | — | Form ẩn, list refresh, success message |
| UAT-APA101-08 | Nhấn Hủy | — | Form ẩn, không thay đổi |
| UAT-APA101-09 | API error | — | Error state + Retry button |

---

## 14. Review gaps

| # | Thiếu | Mức | Ghi chú |
|---|---|---|---|
| 1 | Import master flow | P1 | File format, validation, error handling |
| 2 | Sửa cutoffs aging bucket | Out (P2) | Cross-screen coordination với APAR-001/002 |
| 3 | Temporary credit limit | Out (P2) | Per research CL-05 |
| 4 | Group/shared limit | Out (P2) | Per research CL-06 |

---

## 15. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- Domain research: [credit-limit-management-research.md](../docs/credit-limit-management-research.md)
- APAR-001: [APA/001/a/apa-001.html](../APA/001/a/apa-001.html) (shared AgingBucketStandard)
- APAR-002: [APA/002/a/apa-002.html](../APA/002/a/apa-002.html) (shared AgingBucketStandard)

---

## §13 I18N Keys

| Key | Label |
|---|---|
| APA101_1 | Hạn mức đối tác |
|APA101_2|Chuẩn Phân tích tuổi nợ|
| APA101_3 | Thêm đối tác |
|APA101_4|Nhập danh mục|
| APA101_5 | Lưu |
| APA101_6 | Hủy |
| APA101_7 | Sửa |
| APA101_8 | Xóa |
| APA101_9 | Đối tác |
| APA101_10 | Loại |
| APA101_11 | Hạn mức |
| APA101_12 | Kỳ hạn |
| APA101_13 | % CK sớm |
| APA101_14 | % Cảnh báo |
| APA101_15 | Tên đối tác |
| APA101_16 | Kỳ hạn (ngày) |
| APA101_17 | Nhãn |
| APA101_18 | Số ngày tối thiểu |
| APA101_19 | Số ngày tối đa |
| APA101_20 | Khách hàng |
| APA101_21 | Nhà cung cấp |
| APA101_22 | Hạn mức phải lớn hơn 0 |
| APA101_23 | Kỳ hạn phải từ 1 đến 365 ngày |
| APA101_24 | Tên đối tác đã tồn tại với loại này |
| APA101_25 | Chưa có đối tác nào. |
| APA101_26 | Không tìm thấy kết quả. |
| APA101_27 | Không thể tải dữ liệu. |

---

## §16. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- APA-001 (AR Aging): [APA/001/a/SPEC.md](../001/a/SPEC.md) — consumes credit limits and payment terms
- APA-002 (AP Aging): [APA/002/a/SPEC.md](../002/a/SPEC.md) — consumes supplier credit limits
- APA-003 (Receipt Recording): [APA/003/a/SPEC.md](../003/a/SPEC.md) — consumes customer payment terms
