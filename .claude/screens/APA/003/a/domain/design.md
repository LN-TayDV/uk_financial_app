# APA-003 — Domain Design

**Screen:** APA-003 — Ghi nhận & Đối soát Thu (AR Receipt Recording)
**Bounded Context:** APAR — Accounts Payable / Receivable
**Screen Type:** S3 — Operational + Write-side
**Pattern:** R-fin-L-08 (Cash Application / Receipt Recording)
**Priority:** P1
**Version:** 1.1 — 2026-10-06 (restructured to canonical template)
**VAS Domain Trace:** VAS §B-5 — aligns with VAS TT 133/2016 cash receipt accounting (VAS 01, VAS 10, VAS 23). Payment receipt triggers GL posting per VAS cash accounting rules.

---

## §1. Bounded Context & Sub-domain

| Thuộc tính | Giá trị |
|---|---|
| **Domain** | Financial Decision Support |
| **Bounded Context** | Accounts Payable / Receivable (APAR) |
| **Sub-domain** | Strategic Finance · Cash Flow & Liquidity Management |
| **Subdomain Type** | Core |
| **Business Logic Pattern** | Domain Model |
| **Architecture** | Layered |
| **Grain** | `PaymentReceipt` / Receipt — aggregate root of cash application |
| **Screen Type** | S3 — Operational + Write-side |
| **Pattern** | R-fin-L-08 (Cash Application / Receipt Recording) |

**Context Map:**
```
APAR (Accounts Payable / Receivable)
├── APA-001  — AR Aging (read-side, analysis)
│              consumes: PaymentReceived events ← APA-003
├── APA-002  — AP Aging + DPO + Payment Schedule (read-side)
├── APA-003  — AR Receipt Recording (THIS SCREEN)
│              publishes: PaymentReceived, ARItemSettled
│              consumes: AROpenItem from APA-001
└── APA-101  — Partner credit/payment terms (config)
```

---

## §2. Domain Events

| Event | Description | Published By | Consumed By |
|---|---|---|---|
| `PaymentReceived` | POST /receipts succeeds — cash received from customer | APA-003 | APA-001 (recalculate aging), ACC-001 (record cash inflow) |
| `ARItemFullySettled` | Last receipt line applied → invoice status = CLOSED | APA-003 | APA-001 (remove from grid) |
| `ARItemPartiallySettled` | Partial payment applied → openAmount updated, bucket recalculated | APA-003 | APA-001 (update row) |
| `ReceiptFullyApplied` | All receipt lines applied → unappliedAmount = 0, status = FULLY_APPLIED | APA-003 | — |
| `UnappliedReceiptCreated` | Receipt recorded with unappliedAmount > 0 | APA-003 | — |
| `WriteOffCreated` | Bad debt write-off recorded against a receipt line | APA-003 | ACC-001 (bad debt expense) |
| `AROpenItemReceived` | APA-001 pushes aging snapshot update | APA-001 | APA-003 (refresh open item list) |
| `PartnerCreated` | New customer created in APA-101 | APA-101 | APA-003 (add to customer selector) |

---

## §3. Core Domain Concepts

| Concept | Description | Consistent with Parent |
|---|---|---|
| `PaymentReceipt` | Một khoản thu từ khách hàng — aggregate root. Một receipt có thể match nhiều invoice (split payment). | Consistent — aligns with APAR BC grain definition |
| `ReceiptLine` | Một dòng trong receipt — được apply cho một AROpenItem. Embedded entity within PaymentReceipt. | Consistent |
| `AROpenItem` | Hóa đơn mở từ APA-001 — dùng để match khi ghi nhận receipt. **Consumed, NOT owned by APA-003.** | Consistent with APA-001 |
| `UnappliedReceipt` | Tiền đã thu nhưng chưa match với bất kỳ invoice nào. | Consistent |
| `ReconciliationStatus` | OPEN (chưa đối soát) / PARTIAL (đối soát một phần) / FULLY_APPLIED (đã đối soát hoàn toàn). | Consistent |
| `CashApplicationService` | Domain service match receipts với open invoices (FIFO by due date). | Consistent |
| `AutoMatchResult` | Kết quả automatic matching: confidence, matchType, suggestedAmount. | Consistent |
| `WriteOff` | Khoản không thể thu — được write-off against bad debt reserve. Entity. | Consistent |
| `WriteOffReason` | DISPUTE / BAD_DEBT / COURTESY | Consistent |

---

## §4. Value Objects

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
    confidence: number;           // 0–100%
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

### Enums

#### PaymentMethod

| Value | Label VN | Label EN |
|---|---|---|
| `CASH` | Tiền mặt | Cash |
| `BANK_TRANSFER` | Chuyển khoản | Bank Transfer |
| `CHEQUE` | Séc | Cheque |
| `CARD` | Thẻ | Card |

#### ReceiptStatus

| Value | Label VN | Label EN | Status color |
|---|---|---|---|
| `OPEN` | Chưa đối soát | Unapplied | Warning |
| `FULLY_APPLIED` | Đã đối soát | Fully Applied | Success |

#### OpenItemStatus

| Value | Label VN | Notes |
|---|---|---|
| `OPEN` | Mở | Awaiting payment |
| `PARTIAL` | Một phần | Partial payment received |
| `CLOSED` | Đã đóng | Fully paid |

#### WriteOffReason

| Value | Label VN | Label EN |
|---|---|---|
| `DISPUTE` | Tranh chấp | Dispute |
| `BAD_DEBT` | Nợ khó đòi | Bad Debt |
| `COURTESY` | Miễn phí | Courtesy |

#### AgingBucket (shared — from APA-101)

| Value | Label VN |
|---|---|
| `CURRENT` | Trong hạn |
| `PD1_30` | 1–30 ngày |
| `PD31_60` | 31–60 ngày |
| `PD61_90` | 61–90 ngày |
| `PD90P` | Trên 90 ngày |

---

## §5. Entity & Aggregate Root

### PaymentReceipt (Aggregate Root)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `receiptNumber` | String | NOT NULL, UNIQUE | Auto-generated: `PT-YYYYMMDD-NNNN` |
| `companyId` | UUID | NOT NULL | |
| `customerId` | UUID | FK → Partner.id (CUSTOMER) | from APA-101 |
| `customerName` | String | NOT NULL | Denormalized from Partner |
| `receiptDate` | LocalDate | NOT NULL | Date cash received |
| `totalAmount` | MonetaryAmount | NOT NULL | Total cash received |
| `currency` | Currency | NOT NULL | VND |
| `paymentMethod` | PaymentMethod | NOT NULL | CASH / BANK_TRANSFER / CHEQUE / CARD |
| `reference` | String | nullable | Bank reference, cheque number |
| `lines` | ReceiptLine[] | NOT NULL | Invoice applications |
| `unappliedAmount` | MonetaryAmount | NOT NULL | totalAmount − Σ lines.appliedAmount |
| `status` | ReceiptStatus | NOT NULL | OPEN / FULLY_APPLIED |
| `notes` | String | nullable | |
| `createdBy` | UUID | NOT NULL | User who recorded |
| `createdAt` | Timestamp | auto | |
| `updatedAt` | Timestamp | auto | |

### ReceiptLine (Entity — embedded in PaymentReceipt)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `invoiceId` | UUID | FK → AROpenItem.id | |
| `invoiceNumber` | String | NOT NULL | Denormalized |
| `appliedAmount` | MonetaryAmount | NOT NULL | Amount applied to this invoice |
| `discountTaken` | MonetaryAmount | default 0 | Early payment discount taken |
| `writeOffAmount` | MonetaryAmount | default 0 | Amount written off |
| `appliedAt` | Timestamp | auto | |
| `notes` | String | nullable | |

### AROpenItem (Consumed from APA-001 — NOT owned by this context)

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | From APA-001 |
| `customerId` | UUID | From APA-001 |
| `invoiceNumber` | String | From APA-001 |
| `invoiceDate` | LocalDate | From APA-001 |
| `dueDate` | LocalDate | From APA-001 |
| `openAmount` | MonetaryAmount | From APA-001 |
| `bucket` | AgingBucket | From APA-001 |
| `status` | OpenItemStatus | OPEN / PARTIAL / CLOSED |

### WriteOff (Entity)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `receiptLineId` | UUID | FK → ReceiptLine.id | |
| `amount` | MonetaryAmount | NOT NULL | Written off amount |
| `reason` | WriteOffReason | NOT NULL | DISPUTE / BAD_DEBT / COURTESY |
| `approvedBy` | UUID | NOT NULL | User who approved |
| `createdAt` | Timestamp | auto | |

---

## §6. Business Rules & Invariants

### §6.1 Core Rules

| ID | Rule | Type |
|---|---|---|
| BR-001 | `totalAmount = Σ lines.appliedAmount + unappliedAmount` | CRITICAL Invariant |
| BR-002 | `lines[i].appliedAmount ≤ AROpenItem.openAmount` | CRITICAL Validation |
| BR-003 | Cannot apply to a CLOSED AROpenItem | CRITICAL Validation |
| BR-004 | `paymentMethod ∈ {CASH, BANK_TRANSFER, CHEQUE, CARD}` | CRITICAL Validation |
| BR-005 | Early payment discount: if `receiptDate < dueDate - discountDays`, apply discount | BUSINESS Rule |
| BR-006 | `unappliedAmount ≥ 0` | CRITICAL Invariant |
| BR-007 | Write-off requires approval if amount > threshold | AUTHORIZATION |
| BR-008 | One receipt can apply to multiple AROpenItems (split payment) | BUSINESS Rule |
| BR-009 | Auto-match: priority to oldest invoice (FIFO) within same customer | BUSINESS Algorithm |
| BR-010 | `receiptNumber` format: `PT-YYYYMMDD-NNNN` | CRITICAL Format |
| BR-011 | `receiptDate ≤ today` (receipt cannot be dated in the future) | CRITICAL Invariant |
| BR-012 | Cannot close receipt with `unappliedAmount > 0` (status ≠ FULLY_APPLIED) | CRITICAL Invariant |
| BR-013 | `writeOff.amount > threshold → writeOff.approvedBy ≠ null` | AUTHORIZATION |
| BR-014 | `lines.every(l → l.invoice.status ≠ CLOSED)` | CRITICAL Invariant |

### §6.2 Cross-Domain Rules (CAS-003)

| ID | Rule | Type | Notes |
|---|---|---|---|
| BR-015 | `PaymentReceived` → record as cash inflow in ACC-001 | CRITICAL Cross-Domain | VAS 01 cash accounting |
| BR-016 | `ReceiptFullyApplied` → reconcile with bank statement in ACC-001 | BUSINESS Cross-Domain | |
| BR-017 | `WriteOffCreated` → record as bad debt expense in ACC-001 | CRITICAL Cross-Domain | VAS 23 / provision rules |

---

## §7. Domain State (LOCKED Scenario)

| State | Trigger | UI Effect |
|---|---|---|
| `INITIAL` | Screen load | Skeleton loaders for KPI strip + tabs |
| `LOADING` | Data request in-flight | Skeleton for receipt list + customer list |
| `LOADED` | Data received | Full content: KPI strip, 3 tabs (Phiếu thu / Đối soát / Danh sách KH) |
| `EMPTY` | No receipts yet | Empty state on Phiếu thu tab |
| `ERROR` | API failure | Error banner + retry |

---

## §8. Domain Service

### CashApplicationService

```typescript
class CashApplicationService {
    /** UC-003: Auto-match receipts to open invoices (FIFO by due date) */
    autoMatch(receiptId: UUID, customerId: UUID): AutoMatchResult[];

    /** UC-003: Manual match receipt line to specific invoice */
    applyToInvoice(receiptId: UUID, invoiceId: UUID, amount: MonetaryAmount): ReceiptLine;

    /** UC-003: Undo an application */
    undoApplication(receiptLineId: UUID): void;

    /** UC-003: Write off uncollectable portion */
    writeOff(receiptLineId: UUID, amount: MonetaryAmount, reason: WriteOffReason): WriteOff;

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
    createReceipt(data: CreateReceiptDto): PaymentReceipt;

    /** UC-003: Update receipt (add/remove lines) */
    updateReceipt(receiptId: UUID, lines: ReceiptLine[]): PaymentReceipt;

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
    getCashPositionSummary(companyId: UUID, asOfDate: LocalDate): CashPositionSummary;

    /** KPI: Total open AR across all customers */
    getTotalOpenAR(companyId: UUID): MonetaryAmount;

    /** KPI: AR aging breakdown by bucket */
    getARAgingSummary(companyId: UUID): Map<AgingBucket, MonetaryAmount>;
}
```

### API Endpoints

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

## §9. Data Lineage

### §6.1 Screen Item Traceability

#### §6.1.1 KPI Strip

| Screen Item | Type | Domain | DTO Field | Use Case | State |
|---|---|---|---|---|---|
| Tổng thu tháng | KPI/card | totalReceived | cashPositionSummaryDto.totalReceived | UC-001 | loaded |
| Đã đối soát | KPI/card | totalApplied | cashPositionSummaryDto.totalApplied | UC-001 | loaded |
| Chưa đối soát | KPI/card | totalUnapplied | cashPositionSummaryDto.totalUnapplied | UC-001 | loaded |
| DS KH nợ | KPI/card | customer count | — | UC-001 | loaded |

#### §6.1.2 Tab: Phiếu thu (Receipt List)

| Screen Item | Type | Domain | DTO Field | Use Case | State |
|---|---|---|---|---|---|
| Receipt number | col | PaymentReceipt.receiptNumber | receiptNumber | UC-002 | loaded |
| Khách hàng | col | PaymentReceipt.customerName | customerName | UC-002 | loaded |
| Ngày | col | PaymentReceipt.receiptDate | receiptDate | UC-002 | loaded |
| Số tiền | col | PaymentReceipt.totalAmount | totalAmount | UC-002 | loaded |
| Trạng thái | col | ReceiptStatus | status | UC-002 | loaded |
| Row action: Chi tiết | NAVIGATION | PaymentReceipt.id | id | UC-002 | loaded | Click → detail |

#### §6.1.3 Tab: Đối soát (Cash Application)

| Screen Item | Type | Domain | DTO Field | Use Case | State |
|---|---|---|---|---|---|
| Customer search | INPUT | Partner.name | query | UC-001 | default/typing |
| Customer list | LIST | ARCustomerDto[] | customers | UC-001 | loaded |
| Customer item: name + total | DISPLAY | ARCustomerDto | name, totalOpenAmount | UC-001 | loaded |
| Receipt # | DISPLAY | PaymentReceipt.receiptNumber | receiptNumber | UC-002 | loaded |
| Receipt date | DISPLAY | PaymentReceipt.receiptDate | receiptDate | UC-002 | loaded |
| Receipt amount | DISPLAY | PaymentReceipt.totalAmount | totalAmount | UC-002 | loaded |
| Unapplied amount | DISPLAY | PaymentReceipt.unappliedAmount | unappliedAmount | UC-002 | loaded |
| Open Invoice list | LIST | AROpenItemDto[] | openItems | UC-003 | loaded |
| Auto Match btn | ACTION | — | — | UC-003 | loaded | Click → auto-match |
| Apply Selected btn | ACTION | — | — | UC-003 | loaded | Click → apply |

#### §6.1.4 Tab: Danh sách KH nợ

| Screen Item | Type | Domain | DTO Field | Use Case | State |
|---|---|---|---|---|---|
| Customer name | col | Partner.name | name | UC-001 | loaded |
| Tổng nợ | col | open amount | totalOpenAmount | UC-001 | loaded |
| Hạn mức | col | CreditLimit | creditLimit | UC-001 | loaded |
| Sử dụng % | col | Utilization | utilizationPct | UC-001 | loaded |
| Trạng thái | col | CreditLimitStatus | warningStatus | UC-001 | loaded |

## §36B Canonical Checklist

| # | Checklist Item | Status |
|---|---|---|
| 1 | Bounded Context — Accounts Payable / Receivable (APAR) | PASS |
| 2 | Sub-domain — Strategic Finance · Cash Flow & Liquidity Management (Core) | PASS |
| 3 | Business Logic Pattern — Domain Model | PASS |
| 4 | Entity & Aggregate Root — PaymentReceipt, ReceiptLine, WriteOff | PASS |
| 5 | Value Objects — MonetaryAmount, AutoMatchResult, CashPositionSummary | PASS |
| 6 | Domain Services — CashApplicationService, ReceiptRecordingService, ARSummaryService | PASS |
| 7 | Domain Events — 8 events defined (PaymentReceived, ARItemFullySettled, ARItemPartiallySettled, ReceiptFullyApplied, UnappliedReceiptCreated, WriteOffCreated, AROpenItemReceived, PartnerCreated) | PASS |
| 8 | Business Rules — BR-001 through BR-017 (cash application, FIFO, write-off, cross-domain) | PASS |
| 9 | Domain State — State machine (INITIAL/LOADING/LOADED/EMPTY/ERROR) | PASS |
| 10 | Data Lineage — consumes APA-001 (AR Aging), APA-101 (Partner); publishes to APA-001, ACC-001 | PASS |
| 11 | Screen Traceability — §6.1 with subsections §6.1.1 through §6.1.4 | PASS |
| 12 | Algorithm Index — §10 with ALGO-APA-008 through ALGO-APA-011 | PASS |
| 13 | I18N — 86 keys `APA003_N`, vi/en parity, aligned to wireframe registry | PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | APA-001 | AROpenItem | — | APA-101 (Partner) |
| Upstream | APA-101 | Partner, Customer | — | — |
| Same | APA-003 | PaymentReceipt, ReceiptLine, WriteOff | AROpenItem, Partner | — |
| Downstream | APA-001 | — | AROpenItem (update/remove) | — |
| Downstream | ACC-001 | — | PaymentReceipt (cash inflow) | — |

## §6.3 I18N Key Coverage

> **Convention (verified against `i18n/vi.json` + `i18n/en.json` and wireframe `apa-003.html`):** flat registry, prefix `APA003_`, numeric suffix `_{N}` — NOT `apa_003_` snake_case. Values aligned to the wireframe embedded registry in the 2026-10-12 rework (previously misaligned).

| Range | Keys | Content | Count |
|---|---|---|---|
| `APA003_1`–`APA003_6` | screen title, Record Receipt tab, New Receipt button, Receipt/Reconciliation/Debtor List tabs | 6 |
| `APA003_7`–`APA003_10` | KPI labels (monthly receipts, applied, unapplied, customers with debt) | 4 |
| `APA003_11`–`APA003_17` | receipts table columns (receipt no, customer, date, amount, early discount, status, actions) | 7 |
| `APA003_18`–`APA003_24` | details button, search placeholder, receipt form labels (date, method, reference, notes) | 7 |
| `APA003_25`–`APA003_29` | receipt form totals (total, applied, remaining, open invoices) + Auto Match button | 5 |
| `APA003_30`–`APA003_36` | debtor list (apply selected, select customer, customer/total debt/credit limit/% used/status) | 7 |
| `APA003_37`–`APA003_41` | receipt actions (record, edit, delete, save, cancel) | 5 |
| `APA003_42`–`APA003_47` | receipt modal titles, selected invoices, auto match subtitle, matched amount | 6 |
| `APA003_48`–`APA003_55` | validation messages (amount>0, customer required, no future date) + success toasts + cancel confirm | 8 |
| `APA003_56`–`APA003_64` | cancel receipt, status enum (applied/unapplied/closed), all/all-customers filters, empty states | 9 |
| `APA003_65`–`APA003_67` | error, retry, loading | 3 |
| `APA003_68`–`APA003_73` | open invoice columns (due date, invoice no, open amount, invoice date, days past due, early discount available) | 6 |
| `APA003_74`–`APA003_76` | credit limit status (within/near/over) | 3 |
| `APA003_77`–`APA003_86` | selected, record, payment methods (cash/bank/cheque/card), processing, match types (exact/partial/applied) | 10 |
| **Total** | | **86 keys** |

---

## §10. Service Algorithm Index

| ALGO-ID | Algorithm | Input | Output | Provenance |
|---|---|---|---|---|
| `ALGO-APA-008` | createReceipt | CreateReceiptDto (customerId, receiptDate, totalAmount, paymentMethod, lines[]) | PaymentReceipt (with receiptNumber auto-generated) | Internal APAR logic |
| `ALGO-APA-009` | autoMatch | receiptId, customerId | AutoMatchResult[] (FIFO by due date within customer) | FIFO matching algorithm (BR-009) |
| `ALGO-APA-010` | applyToInvoice | receiptId, invoiceId, amount | ReceiptLine (appliedAmount, discountTaken) | VAS cash application |
| `ALGO-APA-011` | writeOff | receiptLineId, amount, reason | WriteOff (approvedBy required if threshold exceeded) | VAS 23 bad debt |
