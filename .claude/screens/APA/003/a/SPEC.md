# APA-003 — Ghi nhận & Đối soát Thu

|                   |                                                                    |
|-------------------|--------------------------------------------------------------------|
| **Loại**          | S3 — Operational (Write-side)                                     |
| **Phân hệ**       | APAR                                                               |
| **Parent**        | [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)               |
| **Menu**          | Công nợ → Ghi nhận thu                                           |
| **Persona chính** | KTT, QTV                                                           |
| **Priority MVP**  | P1                                                                 |
| **Độ chín**       | B                                                                  |
| **Screen type**   | S3 — Operational                                                   |
| **Pattern**       | R-fin-L-08 (Cash Application / Receipt Recording)                   |
| **Density**       | D2 (Analytical)                                                    |
| **Domain source** | APA-003 domain/design.md                                           |

---

## 1. Mục đích (1–2 câu)

**Để ghi nhận các khoản thanh toán từ khách hàng và đối soát chúng với các hóa đơn phải thu mở**, đồng thời phát hành sự kiện `PaymentReceived` để APA-001 cập nhật aging và ACC-001 ghi nhận dòng tiền vào.

**Một câu:** Để ghi nhận thu tiền, đối soát với hóa đơn, và đồng bộ dữ liệu công nợ phải thu.

---

## 2. User story

> Là **KTT**, tôi muốn **ghi nhận khoản thanh toán 500 triệu từ Công ty ABC** và **tự động khớp với hóa đơn INV-001**, để **APA-001 cập nhật aging và đóng hóa đơn**, đồng thời **ACC-001 ghi nhận dòng tiền vào**.

---

## 3. Điều kiện vào / Deep-link

| Từ              | Điều kiện                                      | Đến tiếp              |
|-----------------|-----------------------------------------------|-----------------------|
| APAR settings   | —                                             | APA-003 (tab Phiếu thu) |
| APA-001 warning | Click "Ghi nhận thu" trên banner nợ quá hạn   | APA-003, tab Đối soát |
| ACC-001 inflow  | Bank receipt recorded → click "Đối soát ngay" | APA-003, tab Đối soát |
| Deep-link       | `/apar/ar/receipts?customerId=`               | Pre-fill customer      |

---

## 4. Bố cục (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| R-fin-L-08 (Cash Application / Receipt Recording)                   |`. Zones: Z-CMD (TOP) + Z-SUB (left) + Z-WORK (center).

```
┌─ Header: Ghi nhận Thu ───────────────────────────────────────────────────────┐
│ [Tạo phiếu thu]  (fn-area)                                                   │
│                                                                              │
│ KPI Strip (4 cards):                                                         │
│ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐ ┌───────────────┐  │
│ │ Tổng thu tháng│ │ Đã đối soát    │ │ Chưa đối soát  │ │ KH có nợ    │  │
│ │ 23.5 tỷ        │ │ 18.2 tỷ (77%)  │ │ 5.3 tỷ (23%)  │ │ 47 KH        │  │
│ └────────────────┘ └────────────────┘ └────────────────┘ └───────────────┘  │
│                                                                              │
│ ┌─ Tab: [Phiếu thu] [Đối soát] [Danh sách KH nợ] ─────────────────────┐   │
│                                                                              │
│ TAB 1 — Phiếu thu:                                                          │
│ ┌─ Card: Danh sách phiếu thu ─────────────────────────────────────────┐   │
│ │ [Search...]            [Filter: Status ▾]                            │   │
│ │                                                                       │   │
│ │ Số phiếu  │ KH          │ Ngày    │ Số tiền  │ CK sớm │ Trạng thái│   │
│ │ ───────────┼────────────┼─────────┼───────────┼────────┼───────────│   │
│ │ PT-20260901│ Công ty ABC │ 01/09   │ 500 triệu│ 2%     │ ✅ Đã soát │   │
│ │ PT-20260902│ Công ty XYZ │ 02/09   │ 120 triệu│ 1.5%   │ ⏳ Chưa soát│   │
│ └───────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ TAB 2 — Đối soát (PRIMARY WORKING AREA):                                   │
│ ┌─ Split Panel ─────────────────────────────────────────────────────────┐   │
│ │ ┌─ Left: Khách hàng ─────┐ ┌─ Right: Chi tiết đối soát ────────┐ │   │
│ │ │ [Search KH...]           │ │ Phiếu: PT-20260901-002           │ │   │
│ │ │                          │ │ KH: Công ty ABC                    │ │   │
│ │ │ ● Công ty ABC   47M ● │ │ Ngày: 2026-09-05                  │ │   │
│ │ │   ○ Công ty XYZ  23M ○ │ │ Tổng tiền: 500M                  │ │   │
│ │ │   ○ Công ty MNO  12M   │ │ Đã soát: 47M                     │ │   │
│ │ │                          │ │ Còn lại: 453M                    │ │   │
│ │ │ ── Customer details ── │ │ ── Hóa đơn mở ──────────────────│ │   │
│ │ │ Nợ: 47M | Hạn: 15/09   │ │ □ INV-001: 45M (due 08/09)  │ │   │
│ │ │ Hạn mức: 500M (9%)     │ │ □ INV-003: 2M (due 15/09)    │ │   │
│ │ │ ⚠️ OVERDUE 5 days       │ │ □ INV-004: 180M (due 30/09)  │ │   │
│ │ │                          │ │ ───────────────────────────────│ │   │
│ │ │ [Chọn KH này]           │ │ Selected: 0M                  │ │   │
│ │ └──────────────────────────┘ │ [Auto Match] [Apply Selected]   │ │   │
│ │                               └───────────────────────────────────┘ │   │
│ └────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ TAB 3 — KH nợ:                                                             │
│ ┌─ Card: Khách hàng có công nợ ────────────────────────────────────────┐   │
│ │ Customer       │ Tổng nợ │ Hạn mức │ % SD │ Trạng thái │ Hành động│   │
│ │ Công ty ABC   │ 47M     │ 500M    │ 9%   │ An toàn    │ [Ghi nhận]│  │
│ └───────────────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────────┘

MODAL — Tạo / Sửa Phiếu thu:
┌─ Phiếu thu: Tạo mới ───────────────────────────────────────────────────────┐
│                                                                              │
│ Khách hàng *      │ Ngày phiếu *          │ Phương thức TT *              │
│ [Chọn KH...    ▾] │ [2026-09-05        ]  │ [Chuyển khoản           ▾]  │
│                                                                              │
│ Số tiền *         │ Tham chiếu            │                              │
│ [500.000.000     ] │ [REF-123456        ]  │                              │
│                                                                              │
│ Hóa đơn đã chọn (0):                                                      │
│ ┌─ Auto Match ──────────────────────────────────────────────────────────┐   │
│ │ [Auto Match — Tự động khớp với hóa đơn mở]                           │   │
│ │ ✓ INV-001  Công ty ABC  45.000.000  đ  Due 08/09                     │   │
│ │ ✓ INV-003  Công ty ABC   2.000.000  đ  Due 15/09                     │   │
│ │ Số tiền khớp: 47.000.000 / 500.000.000                               │   │
│ └────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ Ghi chú:                                                                    │
│ [________________________]                                                  │
│                                                                              │
│                      [Hủy]  [Lưu]                                          │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 5. Trường & Control

### 5.1 KPI Cards
| Mã | Nhãn | Kiểu | DTO | Nguồn |
|---|---|---|---|---|
| totalReceivedMonth | Tổng thu tháng | KPI card | `CashPositionSummaryDto.totalReceived` | API |
| totalApplied | Đã đối soát | KPI card | `CashPositionSummaryDto.totalApplied` | API |
| totalUnapplied | Chưa đối soát | KPI card | `CashPositionSummaryDto.totalUnapplied` | API |
| customerCount | KH có nợ | KPI card | `ARCustomerDto[]` | API |

### 5.2 Tab 1 — Phiếu thu (List)
| Mã | Nhãn | Kiểu | DTO | Ghi chú |
|---|---|---|---|---|
| receiptNumber | Số phiếu | text | `PaymentReceiptDto.receiptNumber` | |
| customerName | Khách hàng | text | `PaymentReceiptDto.customerName` | |
| receiptDate | Ngày | date | `PaymentReceiptDto.receiptDate` | DD/MM/YYYY |
| totalAmount | Số tiền | money | `PaymentReceiptDto.totalAmount` | VND |
| discountTaken | CK sớm | money | Computed | |
| status | Trạng thái | badge | `PaymentReceiptDto.status` | OPEN/FULLY_APPLIED |
| Search | Tìm kiếm | input | `GET /receipts?query=` | Filter |
| StatusFilter | Trạng thái | select | `GET /receipts?status=` | |

### 5.3 Tab 2 — Đối soát (Working Area)
| Mã | Nhãn | Kiểu | DTO | Ghi chú |
|---|---|---|---|---|
| CustomerList | Khách hàng | list + checkbox | `ARCustomerDto[]` | Select customer |
| OpenItemList | Hóa đơn mở | list + checkbox | `AROpenItemDto[]` | |
| AutoMatch | Auto Match | button | `GET /receipts/{id}/auto-match` | |
| ApplySelected | Apply Selected | button | `POST /receipts/{id}/lines` | |

### 5.4 Tab 3 — KH nợ
| Mã | Nhãn | Kiểu | DTO | Ghi chú |
|---|---|---|---|---|
| customer | KH | text | `ARCustomerDto.name` | |
| totalOpenAmount | Tổng nợ | money | `ARCustomerDto.totalOpenAmount` | |
| creditLimit | Hạn mức | money | `ARCustomerDto.creditLimit` | |
| utilizationPct | % SD | pct | `ARCustomerDto.utilizationPct` | |
| warningStatus | Trạng thái | badge | `ARCustomerDto.warningStatus` | WITHIN/NEAR/OVER |
| Action | Hành động | button | — | Ghi nhận thu |

### 5.5 Modal — Tạo/Sửa Phiếu thu
| Mã | Nhãn | Kiểu | BB | Validation |
|---|---|---|---|---|
| customerId | Khách hàng | select | ✅ | required |
| receiptDate | Ngày phiếu | date | ✅ | <= today |
| totalAmount | Số tiền | money | ✅ | > 0 |
| paymentMethod | Phương thức | select | ✅ | required |
| reference | Tham chiếu | text | | nullable |
| AutoMatch | Auto Match | button | | |
| notes | Ghi chú | textarea | | nullable |

---

## 6. Hành động

| Nút | Vị trí | Use Case | Behavior |
|---|---|---|---|
| Tạo phiếu thu | fn-area | UC-002 | Mở modal tạo mới |
| Chi tiết | Table row | UC-006 | Mở modal chi tiết phiếu |
| Đối soát | Customer row | UC-003 | Chuyển sang tab 2, pre-fill |
| Ghi nhận thu | Tab 3 row | UC-002 | Mở modal, pre-fill customer |
| Auto Match | Tab 2 | UC-003 | Gọi API auto-match, populate lines |
| Apply Selected | Tab 2 | UC-003 | Apply selected invoices to receipt |
| Lưu | Modal | UC-002 | POST/PUT, close, refresh |
| Hủy | Modal | UC-002 Cancel | Close without save |

---

## 7. API / DTO

### 7.1 Endpoints

```
GET    /api/apar/ar/receipts                        → PaymentReceiptDto[]
GET    /api/apar/ar/receipts/{id}                   → PaymentReceiptDto
POST   /api/apar/ar/receipts                        → PaymentReceiptDto (create)
PATCH  /api/apar/ar/receipts/{id}                   → PaymentReceiptDto (update)
DELETE /api/apar/ar/receipts/{id}                   → void (cancel, OPEN only)
GET    /api/apar/ar/receipts/{id}/auto-match        → AutoMatchResultDto[]
POST   /api/apar/ar/receipts/{id}/lines             → ReceiptLineDto
DELETE /api/apar/ar/receipts/{id}/lines/{lineId}    → void (undo)
POST   /api/apar/ar/receipts/{id}/lines/{lineId}/write-off → WriteOff
GET    /api/apar/ar/customers                       → ARCustomerDto[]
GET    /api/apar/ar/customers/{id}/open-items        → AROpenItemDto[]
GET    /api/apar/ar/summary/cash-position           → CashPositionSummaryDto
```

### 7.2 TypeScript DTO Definitions

```typescript
// payment_receipt — Aggregate root
interface PaymentReceiptDto {
    id: string;                      // UUID
    receiptNumber: string;          // PT-YYYYMMDD-NNNN
    companyId: string;
    customerId: string;
    customerName: string;           // max 200 chars
    receiptDate: string;            // ISO date
    totalAmount: Money;             // VND
    currency: string;               // 'VND'
    paymentMethod: PaymentMethod;
    reference: string | null;       // bank ref, cheque number
    unappliedAmount: Money;         // total - applied
    status: ReceiptStatus;          // OPEN | FULLY_APPLIED
    notes: string | null;
    createdBy: string;
    createdAt: string;              // ISO datetime
    updatedAt: string;              // ISO datetime
    lines: ReceiptLineDto[];
}

type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CHEQUE' | 'CARD';

type ReceiptStatus = 'OPEN' | 'FULLY_APPLIED';

// receipt_line — links receipt to an invoice
interface ReceiptLineDto {
    id: string;
    receiptId: string;
    invoiceId: string;             // FK to ar_open_item (external)
    invoiceNumber: string;
    invoiceDate: string;           // ISO date
    dueDate: string;              // ISO date
    appliedAmount: Money;         // amount applied to this invoice
    discountTaken: Money;         // discount taken
    writeOffAmount: Money;        // written off
    appliedAt: string;            // ISO datetime
    notes: string | null;
}

// write_off — bad debt / dispute write-off
interface WriteOff {
    id: string;
    receiptLineId: string;
    amount: Money;
    reason: WriteOffReason;
    approvedBy: string;
    createdAt: string;   // ISO datetime
}

type WriteOffReason = 'DISPUTE' | 'BAD_DEBT' | 'COURTESY';

// ar_open_item — read-model consumed from APA-001
interface AROpenItemDto {
    id: string;               // UUID
    customerId: string;
    invoiceNumber: string;
    invoiceDate: string;
    dueDate: string;
    openAmount: Money;
    bucket: AgingBucket;
    status: 'OPEN' | 'PARTIAL' | 'CLOSED';
}

type AgingBucket = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';

// ARCustomerDto — customer with summary
interface ARCustomerDto {
    customerId: string;
    customerName: string;
    totalOpenAmount: Money;
    invoiceCount: number;
    oldestDueDate: string | null;
}

// AutoMatchResultDto — result of auto-match algorithm
interface AutoMatchResultDto {
    invoiceId: string;
    invoiceNumber: string;
    customerId: string;
    customerName: string;
    openAmount: Money;
    matchedAmount: Money;
    confidence: number;   // 0–1
    matchReason: string;
}

// CashPositionSummaryDto — summary for reconciliation
interface CashPositionSummaryDto {
    totalUnapplied: Money;
    receiptCount: number;
    lastUpdated: string;   // ISO datetime
}
```

---

## 8. Trạng thái Empty / Error

---

## 8. Trạng thái Empty / Error

| State | Điều kiện | Message |
|---|---|---|
| Loading | state === LOADING | Skeleton 4 rows |
| Empty receipts | `receipts.length === 0` | `APA003_state_emptyReceipts` |
| Empty customers | `customers.length === 0` | `APA003_state_emptyCustomers` |
| Error | state === ERROR | `APA003_state_error` + Retry |
| No open items | `openItems.length === 0` | `APA003_state_noOpenItems` |

---

## 9. Domain Events Fired

| Event | Trigger | Consumers |
|---|---|---|
| `PaymentReceived` | POST /receipts success | APA-001 (update aging) |
| `ARItemFullySettled` | Applied closes invoice | APA-001 (close item) |
| `ARItemPartiallySettled` | Partial payment | APA-001 (update openAmount) |
| `ReceiptFullyApplied` | All lines applied | ACC-001 (cash inflow) |

---

## 10. i18n Keys

Pattern: `APA003_{section}_{item}`

Sections: `kpi`, `tab`, `table`, `modal`, `form`, `state`, `action`, `status`, `badge`

---

## 11. UAT tối thiểu

| ID | Given | When | Then |
|---|---|---|---|
| UAT-APA003-01 | Mở màn | — | Thấy KPI: Tổng thu, Đã soát, Chưa soát, KH nợ |
| UAT-APA003-02 | Tab Phiếu thu | — | Danh sách phiếu với search + filter status |
| UAT-APA003-03 | Nhấn "Tạo phiếu thu" | — | Modal mở, form trắng |
| UAT-APA003-04 | Chọn KH + nhập số tiền + Auto Match | — | Hóa đơn được khớp tự động |
| UAT-APA003-05 | Submit hợp lệ | — | Modal đóng, list refresh, success message |
| UAT-APA003-06 | Submit với số tiền <= 0 | — | Error: Số tiền phải lớn hơn 0 |
| UAT-APA003-07 | Tab Đối soát | Chọn KH | Hiện KH details + hóa đơn mở |
| UAT-APA003-08 | Auto Match | Receipt có 453M, invoices: 45M+2M+180M | Gợi ý 47M applied |
| UAT-APA003-09 | Tab KH nợ | — | Bảng KH + nợ + hạn mức + trạng thái |
| UAT-APA003-10 | Nhấn "Ghi nhận thu" trên KH | — | Modal pre-filled với KH |
| UAT-APA003-11 | Submit → PaymentReceived event | — | Event fired, APA-001 refreshes |

---

## 12. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- Domain: [domain/design.md](domain/design.md)
- Entity: [entity/design.md](entity/design.md)
- APA-001 (AR Aging): [APA/001/a/apa-001.html](../APA/001/a/apa-001.html) — consumes `PaymentReceived`
- APA-002 (AP Aging): [APA/002/a/apa-002.html](../APA/002/a/apa-002.html) — AP counterpart
- ACC-001 (Cash Flow): [ACC/001/a/acc-001.html](../ACC/001/a/acc-001.html) — receives cash inflow

---

## 14. Cần bổ sung? (review)

| # | Thiếu                              | Mức | Đề xuất                              |
|---|------------------------------------|:---:|---------------------------------------|
| 1 | Import phiếu thu từ file          | P1  | Batch import receipts (CSV/API)       |
| 2 | Ghi nhận thu cho AP (chi)          | P2  | Separate AP payment screen            |
| 3 | Write-off approval workflow        | P2  | Multi-level approval for write-offs   |
| 4 | Reconciliation bank statement match | P2  | Bank statement auto-match             |

**Đã đóng:** Cash application (Phiếu thu / Đối soát) cho AR.

---

## §13 I18N Keys

| Key | Label |
|---|---|
| APA003_1 | Tổng thu tháng |
| APA003_2 | Đã đối soát |
| APA003_3 | Chưa đối soát |
| APA003_4 | KH có nợ |
| APA003_5 | Phiếu thu |
| APA003_6 | Đối soát |
| APA003_7 | Danh sách KH nợ |
| APA003_8 | Số phiếu |
| APA003_9 | Khách hàng |
| APA003_10 | Ngày |
| APA003_11 | Số tiền |
| APA003_12 | CK sớm |
| APA003_13 | Trạng thái |
| APA003_14 | Chưa đối soát |
| APA003_15 | Đã đối soát |
| APA003_16 | Một phần |
| APA003_17 | Đã đóng |
| APA003_18 | Tạo phiếu thu |
| APA003_19 | Tự động khớp |
| APA003_20 | Áp dụng |
| APA003_21 | Hoàn tác |
| APA003_22 | Xóa nợ |
| APA003_23 | Hủy |
| APA003_24 | Hạch toán GL |
| APA003_25 | Tìm kiếm KH... |
| APA003_26 | Số tiền mở |
| APA003_27 | Số tiền áp dụng |
| APA003_28 | Số tiền chưa áp dụng |
| APA003_29 | Phương thức TT |
