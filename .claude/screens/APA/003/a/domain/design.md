# Domain — APA-003 (AR Receipt Recording)

**Screen:** APA-003 — Ghi nhận & Đối soát Thu (AR Payment Recording)
**Bounded Context:** APAR — Accounts Payable / Receivable
**Screen Type:** S3 — Operational + Write-side
**Pattern:** R-fin-L-08 (Cash Application / Receipt Recording)
**Priority:** P1
**Version:** 1.0 — 2026-09-29

---

## 1. Bounded Context & Positioning

```
APAR (Accounts Payable / Receivable)
├── APA-001  — AR Aging (read-side, analysis)
│              consumes: PaymentReceived events ← APA-003
├── APA-002  — AP Aging + DPO + Payment Schedule (write-side)
├── APA-003  — AR Receipt Recording (THIS SCREEN)
│              publishes: PaymentReceived, ARItemSettled
│              consumes: AROpenItem from APA-001
└── APA-101  — Partner credit/payment terms (config)
```

### Domain Flow

```
APA-003 (receipt entry)
  → PaymentReceived (domain event)
    → APA-001 (recalculate aging, close open items)
    → ACC-001 (cash inflow recorded)

APA-001 (aging analysis)
  ← AROpenItem (read model)
    ← PaymentReceived (event handler)
```

---

## 2. Ubiquitous Language

| Term | Definition | Source |
|---|---|---|
| `PaymentReceipt` | A payment received from a customer — one receipt can match multiple invoices | Core aggregate |
| `ReceiptLine` | One line in a receipt — applied to one AROpenItem | Embedded entity |
| `AROpenItem` | Open invoice from APA-001 — matched against when recording receipt | Cross-domain (consumed) |
| `UnappliedReceipt` | Cash received but not yet matched to any invoice | VO |
| `ReconciliationStatus` | OPEN / PARTIAL / FULLY_APPLIED | Enum |
| `CashApplicationService` | Domain service that matches receipts to open invoices | Core service |
| `AutoMatchResult` | Result of automatic matching algorithm | VO |
| `WriteOff` | Uncollectable amount written off against bad debt reserve | Entity |

---

## 3. Core Domain Entities

### 3.1 PaymentReceipt (Aggregate Root)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| id | UUID | PK | |
| receiptNumber | String | NOT NULL, UNIQUE | Auto-generated: "PT-YYYYMMDD-NNNN |
| companyId | UUID | NOT NULL | |
| customerId | UUID | FK → Partner.id (CUSTOMER) | from APA-101 |
| customerName | String | NOT NULL | Denormalized from Partner |
| receiptDate | LocalDate | NOT NULL | Date cash received |
| totalAmount | MonetaryAmount | NOT NULL | Total cash received |
| currency | Currency | NOT NULL | VND |
| paymentMethod | PaymentMethod | NOT NULL | CASH / BANK_TRANSFER / CHEQUE / CARD |
| reference | String | nullable | Bank reference, cheque number |
| lines | ReceiptLine[] | NOT NULL | Invoice applications |
| unappliedAmount | MonetaryAmount | NOT NULL | totalAmount - Σ lines.amount |
| status | ReceiptStatus | NOT NULL | OPEN / FULLY_APPLIED |
| notes | String | nullable | |
| createdBy | UUID | NOT NULL | User who recorded |
| createdAt | Timestamp | auto | |
| updatedAt | Timestamp | auto | |

### 3.2 ReceiptLine (Entity — embedded in PaymentReceipt)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| id | UUID | PK | |
| invoiceId | UUID | FK → AROpenItem.id | |
| invoiceNumber | String | NOT NULL | Denormalized |
| appliedAmount | MonetaryAmount | NOT NULL | Amount applied to this invoice |
| discountTaken | MonetaryAmount | default 0 | Early payment discount taken |
| writeOffAmount | MonetaryAmount | default 0 | Amount written off |
| appliedAt | Timestamp | auto | |
| notes | String | nullable | |

### 3.3 AROpenItem (Consumed from APA-001 — NOT owned by this context)

| Field | Type | Notes |
|---|---|---|
| id | UUID | From APA-001 |
| customerId | UUID | From APA-001 |
| invoiceNumber | String | From APA-001 |
| invoiceDate | LocalDate | From APA-001 |
| dueDate | LocalDate | From APA-001 |
| openAmount | MonetaryAmount | From APA-001 |
| bucket | AgingBucket | From APA-001 |
| status | OpenItemStatus | OPEN / PARTIAL / CLOSED |

### 3.4 WriteOff (Entity)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| id | UUID | PK | |
| receiptLineId | UUID | FK → ReceiptLine.id | |
| amount | MonetaryAmount | NOT NULL | Written off amount |
| reason | WriteOffReason | NOT NULL | DISPUTE / BAD_DEBT / COURTESY |
| approvedBy | UUID | NOT NULL | User who approved |
| createdAt | Timestamp | auto | |

---

## 4. Value Objects

### MonetaryAmount (shared with all APAR screens)

```typescript
class MonetaryAmount {
    amount: Decimal(18, 2);   // in VND
    currency: Currency;        // VND
}
```

### AutoMatchResult

```typescript
class AutoMatchResult {
    invoiceId: UUID;
    confidence: number;       // 0-100%
    matchType: 'EXACT' | 'PARTIAL' | 'ROUNDED';  // EXACT = amount matches
    suggestedAmount: MonetaryAmount;
    hasDiscrepancy: boolean;
    discrepancyReason?: string;
}
```

### CashPositionSummary

```typescript
class CashPositionSummary {
    totalReceived: MonetaryAmount;
    totalApplied: MonetaryAmount;
    totalUnapplied: MonetaryAmount;
    todayReceived: MonetaryAmount;
    weekReceived: MonetaryAmount;
}
```

---

## 5. Enums

### PaymentMethod

| Value | Label VN | Label EN |
|---|---|---|
| CASH | Tiền mặt | Cash |
| BANK_TRANSFER | Chuyển khoản | Bank Transfer |
| CHEQUE | Sec | Cheque |
| CARD | Thẻ | Card |

### ReceiptStatus

| Value | Label VN | Status color |
|---|---|---|
| OPEN | Chưa đối soát | Warning |
| FULLY_APPLIED | Đã đối soát | Success |

### OpenItemStatus

| Value | Label VN | Notes |
|---|---|---|
| OPEN | Mở | Awaiting payment |
| PARTIAL | Một phần | Partial payment received |
| CLOSED | Đã đóng | Fully paid |

### WriteOffReason

| Value | Label VN | Label EN |
|---|---|---|
| DISPUTE | Tranh chấp | Dispute |
| BAD_DEBT | Nợ khó đòi | Bad Debt |
| COURTESY | Miễn phí | Courtesy |

### AgingBucket (shared — from APA-101)

| Value | Label VN |
|---|---|
| CURRENT | Trong hạn |
| PD1_30 | 1–30 ngày |
| PD31_60 | 31–60 ngày |
| PD61_90 | 61–90 ngày |
| PD90P | Trên 90 ngày |

---

## 6. Business Rules

| ID | Rule | Type |
|---|---|---|
| BR-001 | `totalAmount = Σ lines.appliedAmount + unappliedAmount` | Invariant |
| BR-002 | `lines[i].appliedAmount <= AROpenItem.openAmount` | Validation |
| BR-003 | Cannot apply to a CLOSED AROpenItem | Validation |
| BR-004 | `paymentMethod ∈ {CASH, BANK_TRANSFER, CHEQUE, CARD}` | Validation |
| BR-005 | Early payment discount: if `receiptDate < dueDate - discountDays`, apply discount | Business rule |
| BR-006 | `unappliedAmount >= 0` | Invariant |
| BR-007 | Write-off requires approval if amount > threshold | Authorization |
| BR-008 | One receipt can apply to multiple AROpenItems (split payment) | Business rule |
| BR-009 | Auto-match: priority to oldest invoice (FIFO) within same customer | Algorithm |
| BR-010 | `receiptNumber` format: `PT-YYYYMMDD-NNNN` | Format |

---

## 7. Domain Events

| Event | Trigger | Published By | Consumed By |
|---|---|---|---|
| `PaymentReceived` | POST /receipts success | APA-003 | APA-001 (recalculate aging) |
| `ARItemFullySettled` | Last receipt line applied to invoice | APA-003 | APA-001 (close item) |
| `ARItemPartiallySettled` | Partial payment applied | APA-003 | APA-001 (update amount) |
| `ReceiptFullyApplied` | All lines applied | APA-003 | — |
| `UnappliedReceiptCreated` | Receipt with unapplied amount | APA-003 | — |
| `WriteOffCreated` | Write-off recorded | APA-003 | — |
| `AROpenItemReceived` | APA-001 pushes aging snapshot | APA-001 | APA-003 (refresh list) |
| `PartnerCreated` | New customer from APA-101 | APA-101 | APA-003 (add to customer list) |

---

## 8. Domain Services

### CashApplicationService

```typescript
class CashApplicationService {
    /** UC-003: Auto-match receipts to open invoices (FIFO by due date) */
    autoMatch(
        receiptId: UUID,
        customerId: UUID
    ): AutoMatchResult[];

    /** UC-003: Manual match receipt line to specific invoice */
    applyToInvoice(
        receiptId: UUID,
        invoiceId: UUID,
        amount: MonetaryAmount
    ): ReceiptLine;

    /** UC-003: Undo an application */
    undoApplication(receiptLineId: UUID): void;

    /** UC-003: Write off uncollectable portion */
    writeOff(
        receiptLineId: UUID,
        amount: MonetaryAmount,
        reason: WriteOffReason
    ): WriteOff;

    /** UC-003: Recalculate unapplied amount */
    recalculateUnapplied(receiptId: UUID): MonetaryAmount;

    /** UC-003: Validate before saving */
    validateReceipt(receipt: PaymentReceipt): ValidationResult;
}
```

### ReceiptRecordingService

```typescript
class ReceiptRecordingService {
    /** UC-002: Create new receipt */
    createReceipt(
        data: CreateReceiptDto
    ): PaymentReceipt;

    /** UC-003: Update receipt (add/remove lines) */
    updateReceipt(
        receiptId: UUID,
        lines: ReceiptLine[]
    ): PaymentReceipt;

    /** UC-004: Cancel receipt (only if OPEN status) */
    cancelReceipt(receiptId: UUID): void;

    /** UC-005: Post to GL (trigger accounting entry) */
    postToGL(receiptId: UUID): void;
}
```

### ARSummaryService

```typescript
class ARSummaryService {
    /** KPI: AR position summary for this screen */
    getCashPositionSummary(
        companyId: UUID,
        asOfDate: LocalDate
    ): CashPositionSummary;

    /** KPI: Total open AR across all customers */
    getTotalOpenAR(companyId: UUID): MonetaryAmount;

    /** KPI: AR aging breakdown by bucket */
    getARAgingSummary(
        companyId: UUID
    ): Map<AgingBucket, MonetaryAmount>;
}
```

---

## 9. API Contract

### Request DTOs

```typescript
// UC-001: Search customers
interface SearchCustomersDto {
    query?: string;        // filter by name
    hasOpenItems?: boolean; // only customers with open invoices
}

// UC-002: Create receipt
interface CreateReceiptDto {
    customerId: string;
    receiptDate: string;        // YYYY-MM-DD
    totalAmount: number;         // VND
    paymentMethod: PaymentMethod;
    reference?: string;
    lines: ApplyToInvoiceDto[];
    notes?: string;
}

interface ApplyToInvoiceDto {
    invoiceId: string;
    appliedAmount: number;
    discountTaken?: number;
}

// UC-003: Auto-match
interface AutoMatchDto {
    receiptId: string;
    customerId: string;
}

// UC-003: Manual apply line
interface ApplyLineDto {
    receiptId: string;
    invoiceId: string;
    appliedAmount: number;
    discountTaken?: number;
}

// UC-003: Undo line
interface UndoLineDto {
    receiptLineId: string;
}

// UC-003: Write-off
interface WriteOffDto {
    receiptLineId: string;
    amount: number;
    reason: WriteOffReason;
}

// UC-004: Cancel receipt
interface CancelReceiptDto {
    receiptId: string;
    reason: string;
}
```

### Result DTOs

```typescript
interface PaymentReceiptDto {
    id: string;
    receiptNumber: string;
    customerId: string;
    customerName: string;
    receiptDate: string;
    totalAmount: number;
    paymentMethod: PaymentMethod;
    reference?: string;
    lines: ReceiptLineDto[];
    unappliedAmount: number;
    status: ReceiptStatus;
    notes?: string;
    createdBy: string;
    createdAt: string;
    updatedAt: string;
}

interface ReceiptLineDto {
    id: string;
    invoiceId: string;
    invoiceNumber: string;
    invoiceDate: string;
    dueDate: string;
    invoiceOpenAmount: number;   // before this application
    appliedAmount: number;
    discountTaken: number;
    writeOffAmount: number;
    appliedAt: string;
}

interface ARCustomerDto {
    id: string;
    name: string;
    totalOpenAmount: number;
    oldestInvoiceDate: string;
    oldestDueDate: string;
    openItemCount: number;
    overdueAmount: number;
    creditLimit: number;
    utilizationPct: number;
    warningStatus: CreditLimitStatus;
}

interface AROpenItemDto {
    id: string;
    customerId: string;
    invoiceNumber: string;
    invoiceDate: string;
    dueDate: string;
    openAmount: number;
    bucket: AgingBucket;
    daysPastDue: number | null;
    earlyDiscountAvailable: boolean;
    discountPct: number;
    status: OpenItemStatus;
}

interface CashPositionSummaryDto {
    totalReceived: number;
    totalApplied: number;
    totalUnapplied: number;
    todayReceived: number;
    weekReceived: number;
}

interface AutoMatchResultDto {
    invoiceId: string;
    invoiceNumber: string;
    confidence: number;
    matchType: 'EXACT' | 'PARTIAL' | 'ROUNDED';
    suggestedAmount: number;
    hasDiscrepancy: boolean;
    discrepancyReason?: string;
}
```

### Endpoints

```
GET  /api/apar/ar/receipts
     ?customerId=  → PaymentReceiptDto[]
     &status=     → filter OPEN/FULLY_APPLIED
     &fromDate=   → start date
     &toDate=     → end date
     &page=&size= → paginated

GET  /api/apar/ar/receipts/{id}  → PaymentReceiptDto

POST /api/apar/ar/receipts       → PaymentReceiptDto (create)

PATCH /api/apar/ar/receipts/{id} → PaymentReceiptDto (update lines)

DELETE /api/apar/ar/receipts/{id} → void (cancel, only OPEN)

GET  /api/apar/ar/receipts/{id}/auto-match
                                 → AutoMatchResultDto[]

POST /api/apar/ar/receipts/{id}/lines
     body: ApplyLineDto           → ReceiptLineDto

DELETE /api/apar/ar/receipts/{id}/lines/{lineId}
                                 → void (undo application)

POST /api/apar/ar/receipts/{id}/lines/{lineId}/write-off
     body: WriteOffDto            → WriteOffDto

GET  /api/apar/ar/customers
     ?query=      → ARCustomerDto[]
     &hasOpenItems=

GET  /api/apar/ar/customers/{id}/open-items
                                 → AROpenItemDto[]

GET  /api/apar/ar/open-items
     ?customerId=  → AROpenItemDto[]
     &bucket=
     &asOfDate=

GET  /api/apar/ar/summary/cash-position
                                 → CashPositionSummaryDto

GET  /api/apar/ar/summary/aging  → Map<AgingBucket, number>
```

---

## 10. Screen Layout (Wireframe)

```
┌─ Header: Ghi nhận Thu | [Tạo phiếu thu] ──────────────────────────────────┐
│                                                                              │
│  KPI Strip (4 cards):                                                        │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐ ┌─────────────┐ │
│  │ Tổng thu tháng │ │ Đã đối soát    │ │ Chưa đối soát  │ │ DS KH nợ  │ │
│  │ 23.5 tỷ        │ │ 18.2 tỷ       │ │ 5.3 tỷ        │ │ 47 KH      │ │
│  └────────────────┘ └────────────────┘ └────────────────┘ └─────────────┘ │
│                                                                              │
│  ┌─ Tabs: [Phiếu thu] [Đối soát] [Danh sách KH] ────────────────────────┐   │
│  │                                                                       │   │
│  │  TAB 1: Phiếu thu (list)                                            │   │
│  │  ┌───────────────────────────────────────────────────────────────┐   │   │
│  │  │ Số phiếu │ KH │ Ngày │ Số tiền │ Trạng thái │ [Sửa]  │   │   │
│  │  │ PT-20260901-001│ Công ty ABC│ 01/09 │ 500M │ FULLY_APPLIED│[Chi tiết]│ │ │
│  │  └───────────────────────────────────────────────────────────────┘   │   │
│  │                                                                       │   │
│  │  TAB 2: Đối soát (main working area)                                │   │
│  │  ┌─ Left Panel: Khách hàng ──┐ ┌─ Right Panel: Chi tiết ──────┐   │   │
│  │  │ [Search customer...]      │ │ Receipt #PT-20260901-001     │   │   │
│  │  │                            │ │ Customer: Công ty ABC         │   │   │
│  │  │ □ Công ty ABC      47M    │ │ Date: 2026-09-01             │   │   │
│  │  │ □ Công ty XYZ      23M    │ │ Amount: 500M                │   │   │
│  │  │                            │ │ Unapplied: 453M             │   │   │
│  │  └────────────────────────────┘ │                               │   │   │
│  │                                   │ Open Invoices:               │   │   │
│  │                                   │ □ INV-001: 45M (due 08/09)  │   │   │
│  │                                   │ □ INV-002: 2M (due 15/09)   │   │   │
│  │                                   │ [Auto Match] [Apply Selected]│  │   │
│  │                                   └───────────────────────────────┘   │   │
│  │                                                                       │   │
│  │  TAB 3: Danh sách KH nợ                                           │   │
│  │  ┌───────────────────────────────────────────────────────────────┐   │   │
│  │  │ KH │ Tổng nợ │ Hạn mức │ Sử dụng % │ Trạng thái          │   │   │
│  │  └───────────────────────────────────────────────────────────────┘   │   │
│  └───────────────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 11. Cross-Domain Contracts

### APA-003 ← APA-001

| APA-001 Entity | Direction | Usage |
|---|---|---|
| `AROpenItem` | ← Consumer | To match against |
| `DataFreshness` | ← Consumer | Show stale warning if aging too old |
| `DSOSeries` | ← Consumer | Show DSO trend in KPI |

### APA-003 → APA-001

| APA-003 Event | Effect on APA-001 |
|---|---|
| `PaymentReceived` | Recalculate openAmount for affected invoices |
| `ARItemFullySettled` | Change invoice status → CLOSED |
| `ARItemPartiallySettled` | Update openAmount, recalculate bucket |
| `WriteOffCreated` | Mark portion as written off |

### APA-003 → ACC-001

| APA-003 Event | Effect on ACC-001 |
|---|---|
| `PaymentReceived` | Record as cash inflow |
| `ReceiptFullyApplied` | Reconcile with bank statement |

---

## 12. Domain Invariants

```typescript
// Invariant 1: Total receipt = sum of applied + unapplied
assert(receipt.totalAmount === receipt.lines.sum(l => l.appliedAmount) + receipt.unappliedAmount);

// Invariant 2: Cannot close receipt with unapplied amount > 0
assert(receipt.status === 'FULLY_APPLIED' => receipt.unappliedAmount === 0);

// Invariant 3: Cannot apply to closed invoice
assert(receipt.lines.every(l => l.invoice.status !== 'CLOSED'));

// Invariant 4: Write-off requires approval if amount > threshold
assert(writeOff.amount > WRITE_OFF_THRESHOLD => writeOff.approvedBy !== null);

// Invariant 5: Receipt date cannot be in future
assert(receipt.receiptDate <= today);
```
