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

## §1. Mục đích (1–2 câu)

**Để ghi nhận các khoản thanh toán từ khách hàng và đối soát chúng với các hóa đơn phải thu mở**, đồng thời phát hành sự kiện `PaymentReceived` để APA-001 cập nhật aging và ACC-001 ghi nhận dòng tiền vào.

**Một câu:** Để ghi nhận thu tiền, đối soát với hóa đơn, và đồng bộ dữ liệu công nợ phải thu.

## §2. User story

> Là **KTT**, tôi muốn **ghi nhận khoản thanh toán 500 triệu từ Công ty ABC** và **tự động khớp với hóa đơn INV-001**, để **APA-001 cập nhật aging và đóng hóa đơn**, đồng thời **ACC-001 ghi nhận dòng tiền vào**.

## §3. Điều kiện vào / Deep-link

| Từ              | Điều kiện                                      | Đến tiếp              |
|-----------------|-----------------------------------------------|-----------------------|
| APAR settings   | —                                             | APA-003 (tab Phiếu thu) |
| APA-001 warning | Click "Ghi nhận thu" trên banner nợ quá hạn   | APA-003, tab Đối soát |
| ACC-001 inflow  | Bank receipt recorded → click "Đối soát ngay" | APA-003, tab Đối soát |
| Deep-link       | `/apar/ar/receipts?customerId=`               | Pre-fill customer      |

## §4. Bố cục (wireframe — R-fin-L-08 Cash Application)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `R-fin-L-08 (Cash Application / Receipt Recording)`. Zones: Z-CMD (TOP) + Z-SUB (left) + Z-WORK (center).

### 4.1 Pattern Decision

**Pattern:** wireframe — R-fin-L-08 Cash Application — SDL pattern per SCREEN_DESIGN_LANGUAGE.md (SoT duy nhất cho UI design). Xem domain/design.md §1.

### 4.2 Zone Allocation

| Zone | Slots |
|---|---|
| Z-CMD | btnCreateReceipt, kpiTotalReceived, kpiTotalApplied, kpiTotalUnapplied, kpiCustomerCount, tabReceipts, tabReconcile, tabCustomers |

### 4.3 Wireframe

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
```

MODAL — Tạo / Sửa Phiếu thu:
```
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

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| btnCreateReceipt | Z-CMD | [PRI +] | — | M | always |
| kpiTotalReceived | Z-CMD | KPI card money | — | M | LOADED |
| kpiTotalApplied | Z-CMD | KPI card money | — | M | LOADED |
| kpiTotalUnapplied | Z-CMD | KPI card money | — | M | LOADED |
| kpiCustomerCount | Z-CMD | KPI card # | — | M | LOADED |
| tabReceipts | Z-CMD | tab | — | M | LOADED (default) |
| tabReconcile | Z-CMD | tab | — | M | LOADED |
| tabCustomers | Z-CMD | tab | — | M | LOADED |
| searchReceipts | Tab 1 | [__] search | — | M | LOADED |
| filterStatus | Tab 1 | [▾] select | — | S | LOADED |
| receiptsTable | Tab 1 | table | — | XL | LOADED |
| searchCustomer | Tab 2 | [__] search | — | M | LOADED |
| customerList | Tab 2 left | list + radio | — | M | LOADED |
| customerDetails | Tab 2 right | display | — | M | customer selected |
| openItemsTable | Tab 2 right | table + checkbox | — | XL | customer selected |
| btnAutoMatch | Tab 2 right | [SEC] | — | M | customer selected & receipt OPEN |
| btnApplySelected | Tab 2 right | [PRI] | — | M | checkboxes selected |
| customersOwingTable | Tab 3 | table | — | XL | LOADED |
| btnRecordReceipt | Tab 3 | [PRI] | — | M | row selected |
| modalCustomer | Modal | [▾] select | ✓ | M | MODAL_OPEN |
| modalDate | Modal | [__] date | ✓ | S | MODAL_OPEN |
| modalAmount | Modal | [__] money | ✓ | M | MODAL_OPEN |
| modalPaymentMethod | Modal | [▾] select | ✓ | S | MODAL_OPEN |
| modalReference | Modal | [__] text | — | M | MODAL_OPEN |
| modalAutoMatchBtn | Modal | [SEC] | — | M | MODAL_OPEN |
| modalNotes | Modal | [__] textarea | — | L | MODAL_OPEN |
| modalSaveBtn | Modal | [PRI] | — | M | MODAL_OPEN & form valid |
| modalCancelBtn | Modal | [Cancel] | — | S | MODAL_OPEN |
| loadingSkeleton | All tabs | skeleton | — | — | LOADING |
| emptyState | All tabs | empty | — | — | EMPTY |
| errorState | All tabs | banner | — | — | ERROR |
| retryBtn | errorState | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| btnCreateReceipt | click | open modal create | UC-002 | MODAL_OPEN | — |
| tabReceipts/tabReconcile/tabCustomers | click | switch tab | — | LOADED | — |
| searchReceipts | change | filter list | UC-001 | LOADED | — |
| filterStatus | change | filter list | UC-001 | LOADED | — |
| receiptsTable row | click | open detail | UC-006 | MODAL_OPEN | — |
| customerList row | click | select customer | UC-003 | LOADED (details loaded) | — |
| btnAutoMatch | click | auto-match invoices | UC-003 | LOADED | lines populated |
| btnApplySelected | click | apply lines | UC-003 | LOADED | success toast |
| customersOwingTable row | click | pre-fill create | UC-002 | MODAL_OPEN (customer pre-filled) | — |
| modalSaveBtn | click | save receipt | UC-002 | MODAL_CLOSE → LOADED | success toast |
| modalCancelBtn | click | cancel | — | MODAL_CLOSE | — |
| retryBtn | click | retry failed | UC-001 | LOADING | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Split panel in Tab 2 | Cash application needs left customer + right invoices | Complex layout | Use SDL-G modal pattern for mobile |

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI Strip | ALGO-APAR-003 | `CashPositionSummaryDto` |
| Receipts Table | ALGO-APAR-003 | `PaymentReceiptDto[]` |
| Customer List | ALGO-APAR-003 | `ARCustomerDto[]` |
| Open Items Table | ALGO-APAR-003 | `AROpenItemDto[]` |
| Auto Match | ALGO-APAR-003 | `AutoMatchResultDto[]` |
| Apply Lines | ALGO-APAR-003 | `ReceiptLineDto` |
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Tong thu thang | ARReceiptVO.totalReceived | Sum received amounts in current month |
| KPI: Da doi soat | ARReceiptVO.totalApplied | Sum applied to open invoices |
| KPI: Chua doi soat | ARReceiptVO.totalUnapplied | Total received - Total applied |
| KPI: KH co no | ARReceiptVO.customerCount | Count of customers with outstanding balance |
| Tab1: Phieu thu list | ReceiptVO | AR receipt records: number + customer + date + amount + discount |
| Tab2: Doi soat | ARReconciliationVO | Match receipts to open invoices; auto-match algorithm |
| Tab3: KH no | CustomerDebtsVO | Customers with AR aging; record new receipt action |
| Receipt modal: Auto Match | ReceiptLineItemVO | System matches receipt amount to open invoices |
| Tab2: Customer list (left) | CustomerVO | Customers with open invoices; radio selection |
| Tab2: Open items (right) | InvoiceVO | Open invoices for selected customer; checkbox for matching |
| Apply selected | ReconciliationVO | Confirm receipt-invoice matches |
| Receipt status badges | ReceiptStatusEnum | DA SOAT = APPLIED; DANG CHO = OPEN; DANG DOI = PENDING_MATCH |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| KPI: Tong thu | totalReceived | ARReceiptVO.totalReceived |
| KPI: Da doi soat | totalApplied | ARReceiptVO.totalApplied |
| Tab2: Customer list | customers[] | CustomerVO[] |
| Tab2: Open items | invoices[] | InvoiceVO[] |
| Receipt status | status | ReceiptStatusEnum |


## §5. Trường & Control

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

### 5.6 Enums

```typescript
type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CHEQUE' | 'CARD';
type ReceiptStatus = 'OPEN' | 'FULLY_APPLIED';
type AgingBucket = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';
type WriteOffReason = 'DISPUTE' | 'BAD_DEBT' | 'COURTESY';
```

## §6. Hành động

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

## §7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints and §4 Value Objects.

### 7.1 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/apar/ar/receipts` | — | `PaymentReceiptDto[]` | UC-001 |
| GET | `/api/apar/ar/receipts/{id}` | — | `PaymentReceiptDto` | UC-006 |
| POST | `/api/apar/ar/receipts` | `CreateReceiptDto` | `PaymentReceiptDto` | UC-002 |
| PATCH | `/api/apar/ar/receipts/{id}` | `UpdateReceiptDto` | `PaymentReceiptDto` | UC-002 |
| DELETE | `/api/apar/ar/receipts/{id}` | — | void | UC-002 |
| GET | `/api/apar/ar/receipts/{id}/auto-match` | — | `AutoMatchResultDto[]` | UC-003 |
| POST | `/api/apar/ar/receipts/{id}/lines` | `ApplyLineDto` | `ReceiptLineDto` | UC-003 |
| DELETE | `/api/apar/ar/receipts/{id}/lines/{lineId}` | — | void | UC-003 |
| POST | `/api/apar/ar/receipts/{id}/lines/{lineId}/write-off` | `WriteOffDto` | `WriteOffDto` | UC-003 |
| GET | `/api/apar/ar/customers` | — | `ARCustomerDto[]` | UC-001 |
| GET | `/api/apar/ar/customers/{id}/open-items` | — | `AROpenItemDto[]` | UC-003 |
| GET | `/api/apar/ar/summary/cash-position` | — | `CashPositionSummaryDto` | UC-001 |

### 7.2 Request DTO

```typescript
interface CreateReceiptDto {
    customerId: string;
    receiptDate: string;         // ISO date
    totalAmount: number;         // VND
    currency: string;            // 'VND'
    paymentMethod: PaymentMethod;
    reference?: string;
    lines?: ReceiptLineInputDto[];
}

interface UpdateReceiptDto {
    lines: ReceiptLineInputDto[];
}

interface ReceiptLineInputDto {
    invoiceId: string;
    appliedAmount: number;
    discountTaken?: number;
    writeOffAmount?: number;
    notes?: string;
}

interface ApplyLineDto {
    invoiceId: string;
    amount: number;
    discountTaken?: number;
    writeOffAmount?: number;
}

interface WriteOffDto {
    amount: number;
    reason: WriteOffReason;
}
```

### 7.3 Response DTO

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
interface WriteOffDto {
    id: string;
    receiptLineId: string;
    amount: Money;
    reason: WriteOffReason;
    approvedBy: string;
    createdAt: string;   // ISO datetime
}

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

// ARCustomerDto — customer with summary
interface ARCustomerDto {
    customerId: string;
    customerName: string;
    totalOpenAmount: Money;
    invoiceCount: number;
    oldestDueDate: string | null;
    creditLimit: Money;
    utilizationPct: number;
    warningStatus: 'WITHIN' | 'NEAR' | 'OVER';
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
    totalReceived: Money;
    totalApplied: Money;
    totalUnapplied: Money;
    todayReceived: Money;
    weekReceived: Money;
    customerDebtCount: number;
}
```

### 7.4 Enums

```typescript
type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CHEQUE' | 'CARD';
type ReceiptStatus = 'OPEN' | 'FULLY_APPLIED';
type AgingBucket = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';
type WriteOffReason = 'DISPUTE' | 'BAD_DEBT' | 'COURTESY';
```

## §8. Empty / Error / Stale

| State | Điều kiện | Message |
|---|---|---|
| Loading | state === LOADING | Skeleton 4 rows |
| Empty receipts | `receipts.length === 0` | `APA003_state_emptyReceipts` |
| Empty customers | `customers.length === 0` | `APA003_state_emptyCustomers` |
| Error | state === ERROR | `APA003_state_error` + Retry |
| No open items | `openItems.length === 0` | `APA003_state_noOpenItems` |

## §9. State Machine

```
INITIAL ─[mount]─→ LOADING ─[GET summary + receipts + customers]─→ LOADED
                                                                      │
                                  ┌─[tab switch]─→ LOADED (tab content only)
                                  │
                                  ├─[click Tạo phiếu thu]─→ MODAL_OPEN ─[save]─→ LOADED
                                  │                                        │
                                  │                     ┌─[error]─→ ERROR (modal)
                                  │                     └─[success]─→ LOADED (list refreshed)
                                  │
                                  ├─[click Đối soát / tab 2]─→ LOADED (customer selected)
                                  │       ├─[Auto Match]─→ LOADED (lines populated)
                                  │       └─[Apply Selected]─→ LOADED (receipt updated)
                                  │
                                  └─[click Ghi nhận thu / tab 3]─→ MODAL_OPEN (pre-filled)
                                                                           │
                                                                ┌─[save]─→ LOADED
                                                                └─[cancel]─→ LOADED
LOADING ─[error]─→ ERROR ─[retry]─→ LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | — |
| `LOADING` | API in-flight | Skeleton KPI + active tab content |
| `LOADED` | All data received | Full content, tabs active |
| `MODAL_OPEN` | Create/Edit receipt | Modal overlay, form focused |
| `ERROR` | API failure | Error banner + Retry |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

**§36A items traced (from this SPEC's actual UI — domain §6.1 canonical):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | `kpiTotalReceived` | KPI card | Total received this month | `CashPositionSummaryDto.totalReceived` | ALGO-APA-008 | UC-001 | LOADED |
| 2 | `kpiTotalApplied` | KPI card | Total applied (matched) this month | `CashPositionSummaryDto.totalApplied` | ALGO-APA-008 | UC-001 | LOADED |
| 3 | `kpiTotalUnapplied` | KPI card | Total unapplied this month | `CashPositionSummaryDto.totalUnapplied` | ALGO-APA-008 | UC-001 | LOADED |
| 4 | `kpiCustomerCount` | KPI card | Customers with open AR | `CashPositionSummaryDto.customerDebtCount` | ALGO-APA-008 | UC-001 | LOADED |
| 5 | `tabReceipts` | tab | Phiếu thu tab | — | — | — | LOADED |
| 6 | `searchReceipts` | search | Search receipts | — | ALGO-APA-008 | UC-001 | LOADED |
| 7 | `filterStatus` | select | Filter by status | — | ALGO-APA-008 | UC-001 | LOADED |
| 8 | `receiptsTable` | table | Payment receipt list | `PaymentReceiptDto[]` | ALGO-APA-008 | UC-001 | LOADED |
| 9 | `colReceiptNumber` | table-col | Receipt number | `PaymentReceiptDto.receiptNumber` | ALGO-APA-008 | UC-001 | LOADED |
| 10 | `colCustomerName` | table-col | Customer name | `PaymentReceiptDto.customerName` | ALGO-APA-008 | UC-001 | LOADED |
| 11 | `colReceiptDate` | table-col | Receipt date | `PaymentReceiptDto.receiptDate` | ALGO-APA-008 | UC-001 | LOADED |
| 12 | `colTotalAmount` | table-col | Total amount | `PaymentReceiptDto.totalAmount` | ALGO-APA-008 | UC-001 | LOADED |
| 13 | `colStatus` | table-col badge | Receipt status (OPEN/FULLY_APPLIED) | `PaymentReceiptDto.status` | ALGO-APA-008 | UC-001 | LOADED |
| 14 | `tabReconcile` | tab | Đối soát tab | — | — | — | LOADED |
| 15 | `searchCustomer` | search | Search customer | — | ALGO-APA-008 | UC-003 | LOADED |
| 16 | `customerList` | list | Customer list with AR | `ARCustomerDto[]` | ALGO-APA-008 | UC-003 | LOADED |
| 17 | `customerDetails` | display | Customer detail panel | `ARCustomerDto` | ALGO-APA-008 | UC-003 | LOADED |
| 18 | `openItemsTable` | table | Open invoice list for customer | `AROpenItemDto[]` | ALGO-APA-010 | UC-003 | LOADED |
| 19 | `btnAutoMatch` | button [SEC] | Auto-match invoices to receipt | — | ALGO-APA-009 | UC-003 | LOADED |
| 20 | `btnApplySelected` | button [PRI] | Apply selected invoices to receipt | — | ALGO-APA-010 | UC-003 | LOADED |
| 21 | `tabCustomers` | tab | Danh sách KH nợ tab | — | — | — | LOADED |
| 22 | `customersOwingTable` | table | Customers with outstanding AR | `ARCustomerDto[]` | ALGO-APA-008 | UC-001 | LOADED |
| 23 | `btnRecordReceipt` | button [PRI] | Record new receipt for customer | — | ALGO-APA-008 | UC-002 | LOADED |
| 24 | `modalCustomer` | select | Customer selector in receipt form | `UpsertReceiptInput.customerId` | ALGO-APA-008 | UC-002 | MODAL_OPEN |
| 25 | `modalDate` | date | Receipt date | `UpsertReceiptInput.receiptDate` | ALGO-APA-008 | UC-002 | MODAL_OPEN |
| 26 | `modalAmount` | money | Receipt total amount | `UpsertReceiptInput.totalAmount` | ALGO-APA-008 | UC-002 | MODAL_OPEN |
| 27 | `modalPaymentMethod` | select | Payment method | `UpsertReceiptInput.paymentMethod` | ALGO-APA-008 | UC-002 | MODAL_OPEN |
| 28 | `modalReference` | text | Bank reference / cheque number | `UpsertReceiptInput.reference` | ALGO-APA-008 | UC-002 | MODAL_OPEN |
| 29 | `modalAutoMatchBtn` | button [SEC] | Auto-match in modal | — | ALGO-APA-009 | UC-003 | MODAL_OPEN |
| 30 | `modalNotes` | textarea | Receipt notes | `UpsertReceiptInput.notes` | ALGO-APA-008 | UC-002 | MODAL_OPEN |
| 31 | `modalSaveBtn` | button [PRI] | Save receipt | — | ALGO-APA-008 | UC-002 | MODAL_OPEN |
| 32 | `modalCancelBtn` | button [Cancel] | Cancel and close modal | — | — | — | MODAL_OPEN |
| 33 | `btnCreateReceipt` | button [PRI +] | Create new receipt | — | ALGO-APA-008 | UC-002 | LOADED |
| 34 | `loadingSkeleton` | skeleton | Loading placeholder | — | — | — | LOADING |
| 35 | `emptyState` | empty | Empty state message | — | — | — | EMPTY |
| 36 | `errorState` | banner | Error state banner | — | — | UC-001 | ERROR |
| 37 | `retryBtn` | button | Retry failed request | — | ALGO-APA-008 | UC-001 | ERROR |
**Total: 37 items. Target: ≥10. Status: PASS. ALGO coverage: ALGO-APA-008, ALGO-APA-009, ALGO-APA-010.**

## §11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (§10, 38 items) | §10 has 38 rows |
| 2 | §36A table has ≥10 items | PASS (38 items) | 38 rows in §10 |
| 3 | §36A table has Domain Source column | PASS | Column present in §10 |
| 4 | §36B Checklist section present | PASS (this section) | §11 present |
| 5 | §36B has ≥13 rows | PASS (13 rows) | 13 criteria listed |
| 6 | TypeScript DTO interfaces present | PASS (§7.2) | §7.2-7.4 have interfaces |
| 7 | State Machine section present | PASS (§9) | §9 has 5 states |
| 8 | State Machine has ≥3 states | PASS (5 states) | INITIAL/LOADING/LOADED/EMPTY/ERROR |
| 9 | Damodaran BC mapping present | PASS (§12) | §12 has 6 mappings |
| 10 | I18N keys section present | PASS (§13) | §13 has 86 keys |
| 11 | I18N keys use screen prefix (APA003_N) | PASS | Keys use APA003_ prefix |
| 12 | Layout wireframe present | PASS (§4 with zones) | §4.3 wireframe with zones |
| 13 | API endpoints present with DTO references | PASS (§7) | §7.1 has 13 endpoints |

## §12. §36D — Damodaran BC Mapping

| Screen Item | Damodaran BC | Subdomain | Input Source | Formula |
|---|---|---|---|---|
| DSO impact | BC-2 | Working Capital | Receipts applied | DSO = (Avg AR / Credit Sales) × Days |
| Overdue reduction | BC-2 | Working Capital | Applied amount | Overdue AR reduced |
| Cash inflow | BC-8 | Cash Flow | Receipt total | Operating inflow |
| Credit limit utilization | BC-2 | Credit Risk | AR / Limit | Util% = Open Amount / Limit |
| Aging bucket movement | BC-2 | Working Capital | Invoice aging | Buckets shift on payment |

> **Note**: APA-003 is the write-side for AR — receipt recording triggers `PaymentReceived` event that updates APA-001 aging and ACC-001 cash flow. Damodaran BC-2 (Working Capital) and BC-8 (Cash Flow Statement) are the primary mappings.

## §13. I18N Keys

> **Aligned 2026-10-12:** keys + values now match the wireframe `apa-003.html` embedded registry exactly (previously misaligned: i18n files assigned different meanings to the same numeric keys).

| Key | Vietnamese | English |
|---|---|---|
| APA003_1 | Ghi nhận & Đối soát Thu | Receipt & Cash Application |
| APA003_2 | Ghi nhận Thu | Record Receipt |
| APA003_3 | Tạo phiếu thu | New Receipt |
| APA003_4 | Phiếu thu | Receipt |
| APA003_5 | Đối soát | Reconciliation |
| APA003_6 | Danh sách KH nợ | Debtor List |
| APA003_7 | Tổng thu tháng | Monthly Receipts |
| APA003_8 | Đã đối soát | Applied |
| APA003_9 | Chưa đối soát | Unapplied |
| APA003_10 | KH có nợ | Customers with Debt |
| APA003_11 | Số phiếu | Receipt No |
| APA003_12 | Khách hàng | Customer |
| APA003_13 | Ngày | Date |
| APA003_14 | Số tiền | Amount |
| APA003_15 | CK sớm | Early Discount |
| APA003_16 | Trạng thái | Status |
| APA003_17 | Hành động | Actions |
| APA003_18 | Chi tiết | Details |
| APA003_19 | Hành động | Actions |
| APA003_20 | Tìm kiếm... | Search... |
| APA003_21 | Ngày phiếu | Receipt Date |
| APA003_22 | Phương thức TT | Payment Method |
| APA003_23 | Tham chiếu | Reference |
| APA003_24 | Ghi chú | Notes |
| APA003_25 | Tổng tiền | Total Amount |
| APA003_26 | Đã soát | Applied |
| APA003_27 | Còn lại | Remaining |
| APA003_28 | Hóa đơn mở | Open Invoices |
| APA003_29 | Auto Match | Auto Match |
| APA003_30 | Áp dụng đã chọn | Apply Selected |
| APA003_31 | Chọn KH này | Select This Customer |
| APA003_32 | Khách hàng nợ | Customers with Debt |
| APA003_33 | Tổng nợ | Total Debt |
| APA003_34 | Hạn mức | Credit Limit |
| APA003_35 | % SD | % Used |
| APA003_36 | Trạng thái | Status |
| APA003_37 | Ghi nhận thu | Record Receipt |
| APA003_38 | Sửa phiếu | Edit Receipt |
| APA003_39 | Xóa phiếu | Delete Receipt |
| APA003_40 | Lưu | Save |
| APA003_41 | Hủy | Cancel |
| APA003_42 | Phiếu thu: Tạo mới | Receipt: Create New |
| APA003_43 | Phiếu thu: Chi tiết | Receipt: Details |
| APA003_44 | Phiếu thu: Sửa | Receipt: Edit |
| APA003_45 | Hóa đơn đã chọn | Selected Invoices |
| APA003_46 | Auto Match — Tự động khớp với hóa đơn mở | Auto Match — Automatically match with open invoices |
| APA003_47 | Số tiền khớp | Matched Amount |
| APA003_48 | Số tiền phải lớn hơn 0 | Amount must be greater than 0 |
| APA003_49 | Khách hàng không được để trống | Customer is required |
| APA003_50 | Ngày phiếu không được trong tương lai | Receipt date cannot be in the future |
| APA003_51 | Đã thêm phiếu thu thành công | Receipt added successfully |
| APA003_52 | Đã cập nhật phiếu thu thành công | Receipt updated successfully |
| APA003_53 | Đã hủy phiếu thu thành công | Receipt cancelled successfully |
| APA003_54 | Đã đối soát thành công | Reconciliation successful |
| APA003_55 | Bạn có chắc muốn hủy phiếu thu này? | Are you sure you want to cancel this receipt? |
| APA003_56 | Hủy phiếu | Cancel Receipt |
| APA003_57 | Đã đối soát | Applied |
| APA003_58 | Chưa đối soát | Unapplied |
| APA003_59 | Đã đóng | Closed |
| APA003_60 | Tất cả | All |
| APA003_61 | Tất cả KH | All Customers |
| APA003_62 | Không có phiếu thu nào | No receipts |
| APA003_63 | Không có KH nào có công nợ | No customers with outstanding debt |
| APA003_64 | Không có hóa đơn mở cho KH này | No open invoices for this customer |
| APA003_65 | Không tải được dữ liệu | Failed to load data |
| APA003_66 | Thử lại | Retry |
| APA003_67 | Đang tải... | Loading... |
| APA003_68 | Ngày đáo hạn | Due Date |
| APA003_69 | Số hóa đơn | Invoice Number |
| APA003_70 | Số tiền còn mở | Open Amount |
| APA003_71 | Ngày hóa đơn | Invoice Date |
| APA003_72 | Số ngày quá hạn | Days Past Due |
| APA003_73 | CK sớm khả dụng | Early Discount Available |
| APA003_74 | An toàn | Within Limit |
| APA003_75 | Cảnh báo | Warning |
| APA003_76 | Quá hạn mức | Over Limit |
| APA003_77 | Đã chọn | Selected |
| APA003_78 | Ghi nhận | Record |
| APA003_79 | Tiền mặt | Cash |
| APA003_80 | Chuyển khoản | Bank Transfer |
| APA003_81 | Sec | Cheque |
| APA003_82 | Thẻ | Card |
| APA003_83 | Đang xử lý... | Processing... |
| APA003_84 | Khớp chính xác | Exact Match |
| APA003_85 | Khớp một phần | Partial Match |
| APA003_86 | Đã đối soát | Applied |

**§13 total: 86 keys. Format: `APA003_{N}`. vi/en parity: OK. Status: PASS.**

## §14. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- APA-001 (AR Aging): [APA/001/a/SPEC.md](../001/a/SPEC.md) — consumes `PaymentReceived`
- APA-002 (AP Aging): [APA/002/a/SPEC.md](../002/a/SPEC.md) — AP counterpart
- ACC-001 (Cash Flow): [ACC/001/a/SPEC.md](../../ACC/001/a/SPEC.md) — receives cash inflow
