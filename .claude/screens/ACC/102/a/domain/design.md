# ACC-102 — Domain Design

> **Bounded Context**: Account Management
> **Screen mapping**: ACC-002a (Account Detail) → ACC-102a (Transaction Detail)
> **Parent domain**: ACC-002/a (Account Detail)

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | Account Management |
| Sub-domain | Account Operations |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Domain Model (Entity read) |
| Architecture | Layered |
| Screen mapping | ACC-002a (parent) → ACC-102a (Transaction Detail) |
| Parent screen | ACC-002a (Account Detail — source of transactionId) |
| Purpose | View full detail of a single transaction (deposit/withdrawal/trade) |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `TransactionViewed` | Transaction detail viewed (for audit log) |

> **Note**: No write events — ACC-102a is a read-only detail screen.
> Cancelled transactions can be flagged, but cancellation is handled in ACC-002a.

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with |
|---|---|---|
| **Transaction** | Individual account event (deposit/withdrawal/trade/dividend/fee/interest) | ACC-002a `Transaction` entity |
| **Account** | Parent aggregate (source account for this transaction) | ACC-002a |
| **TransactionStatus** | PENDING / PROCESSING / COMPLETED / FAILED / CANCELLED | ACC-002a |
| **TransactionType** | DEPOSIT / WITHDRAW / TRADE / DIVIDEND / FEE / INTEREST | ACC-002a |

---

## 4. Value Objects

```typescript
interface TransactionDetailVM {
    transactionId: string;
    accountId: string;
    accountNumber: string;
    type: TransactionType;
    amount: number;             // VND
    fee: number;               // VND
    netAmount: number;         // amount - fee
    balanceBefore: number;      // VND
    balanceAfter: number;       // VND
    status: TransactionStatus;
    reference: string;          // NAP_xxx / WIT_xxx
    bankTransactionId: string;
    bankCode: string;
    bankAccountNumber: string;
    bankAccountName: string;
    paymentMethod: PaymentMethod;
    description: string;
    createdAt: string;         // ISO datetime
    processedAt: string;        // ISO datetime (nullable)
    completedAt: string;        // ISO datetime (nullable)
    // Computed
    processingDuration?: string; // e.g., "2 ngày 4 giờ" — computed from timestamps
}

type TransactionType = 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'DIVIDEND' | 'FEE' | 'INTEREST';
type TransactionStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
type PaymentMethod = 'BANK_TRANSFER' | 'CARD';
```

---

## 5. Entity & Aggregate Root

> **Reuses** `Account` (Aggregate Root) and `Transaction` (Entity) from ACC-002/a.
> ACC-102a is a read-only projection of the Transaction entity.

| Concept | Source | Role |
|---|---|---|
| **Account** | ACC-002a | Aggregate Root — read-only, provides account context |
| **Transaction** | ACC-002a | Entity — read-only detail view |

---

## 6. Business Rules & Invariants

| ID | Rule | Constraint | Note |
|---|---|---|---|
| INV-TXN-V-001 | Transaction must exist in database | 404 if not found | — |
| INV-TXN-V-002 | User must own the account (accountId → userId match) | 403 if unauthorized | Authorization |
| INV-TXN-V-003 | `netAmount = amount - fee` | Displayed | Computed VO field |
| INV-TXN-V-004 | `balanceAfter = balanceBefore + amount` (deposit) or `- amount` (withdrawal) | Displayed | Balance reconciliation check |

---

## 7. Domain State (LOCKED scenario)

> **Not applicable** — ACC-102a is a read-only operational detail screen, not a locked analytical scenario.
> Domain state is the single `Transaction` entity resolved by `transactionId` from route.

---

## 8. Domain Service

```typescript
class TransactionDetailService {
    /**
     * ACC-102: Get full transaction detail
     * UC-ACC-102
     * Reads Transaction entity + enriches with account general-info
     * Fires TransactionViewed event for audit
     */
    getTransactionDetail(transactionId: string, accountId: string): TransactionDetailVM;

    /**
     * Check if user is authorized to view this transaction
     */
    authorizeView(transactionId: string, userId: string): boolean;
}
```

---

## 9. Data Lineage

```
ACC-002a: Transaction.id (route param: /acc/102/:transactionId)
    ↓
TransactionDetailService.getTransactionDetail(transactionId)
    ↓
Transaction entity + Account (enrich) → TransactionDetailVM
    ↓
TransactionViewed event → audit log
```

### §6.1 Screen Item Traceability

> **Screen**: ACC-102a — Transaction Detail
> **Screen Type**: S3 Detail | **Density**: D2 | **Anchor**: transactionDetailCard
> **Screen Role**: main | **Pattern**: R-fin-R-03

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) | Interaction |
|---|---|---|---|---|---|---|---|---|
| 1 | pageTitle | DISPLAY | "Chi tiết giao dịch" | — | — | — | Loaded | — |
| 2 | transactionId | DISPLAY | Mã giao dịch hệ thống | TransactionDetailVM.transactionId | ALGO-001 | — | Loaded | Copyable |
| 3 | reference | DISPLAY | Mã tham chiếu (NAP/WIT) | .reference | ALGO-001 | — | Loaded | Copyable chip |
| 4 | statusBadge | STATUS | Trạng thái giao dịch | .status | ALGO-001 | — | Loaded | Color-coded badge |
| 5 | typeBadge | DISPLAY | Loại giao dịch | .type | ALGO-001 | — | Loaded | Icon + label |
| 6 | accountInfo | DISPLAY | Tài khoản thực hiện | .accountNumber | ALGO-001 | — | Loaded | — |
| 7 | amountCard | KPI | Số tiền gốc | .amount | ALGO-001 | — | Loaded | Formatted VND |
| 8 | feeCard | DISPLAY | Phí giao dịch | .fee | ALGO-001 | — | Loaded | Formatted VND |
| 9 | netAmountCard | KPI | Số tiền thực nhận | .netAmount | ALGO-001 | — | Loaded | Formatted VND (signed +/-) |
| 10 | balanceBeforeCard | DISPLAY | Số dư trước | .balanceBefore | ALGO-001 | — | Loaded | Formatted VND |
| 11 | balanceAfterCard | DISPLAY | Số dư sau | .balanceAfter | ALGO-001 | — | Loaded | Formatted VND |
| 12 | bankInfoSection | DISPLAY | Thông tin ngân hàng (for withdrawals) | — | ALGO-001 | — | Loaded | Conditional |
| 13 | bankTransactionId | DISPLAY | Mã giao dịch ngân hàng | .bankTransactionId | ALGO-001 | — | Loaded | Copyable |
| 14 | bankCode | DISPLAY | Mã ngân hàng | .bankCode | ALGO-001 | — | Loaded | — |
| 15 | bankAccountNumber | DISPLAY | Số tài khoản người nhận | .bankAccountNumber | ALGO-001 | — | Loaded | Masked (partial) |
| 16 | bankAccountName | DISPLAY | Tên chủ tài khoản | .bankAccountName | ALGO-001 | — | Loaded | — |
| 17 | paymentMethod | DISPLAY | Phương thức thanh toán | .paymentMethod | ALGO-001 | — | Loaded | — |
| 18 | description | DISPLAY | Mô tả giao dịch | .description | ALGO-001 | — | Loaded | — |
| 19 | timelineSection | DISPLAY | Timeline xử lý giao dịch | — | ALGO-001 | — | Loaded | — |
| 20 | createdAt | DISPLAY | Thời điểm tạo | .createdAt | ALGO-001 | — | Loaded | Formatted datetime |
| 21 | processedAt | DISPLAY | Thời điểm xử lý | .processedAt | ALGO-001 | — | Loaded | Formatted datetime (nullable) |
| 22 | completedAt | DISPLAY | Thời điểm hoàn thành | .completedAt | ALGO-001 | — | Loaded | Formatted datetime (nullable) |
| 23 | processingDuration | DISPLAY | Thời gian xử lý | .processingDuration | ALGO-001 | — | Loaded | Computed |
| 24 | balanceCheck | ANALYSIS | Kiểm tra số dư: balanceBefore → balanceAfter | .balanceBefore, .balanceAfter | ALGO-001 | INV-TXN-V-004 | Loaded | Visual diff |
| 25 | breadcrumb | NAVIGATION | Quay lại ACC-002a | — | — | — | Loaded | Click → ACC-002a |
| 26 | notFoundState | FEEDBACK | Không tìm thấy giao dịch | — | — | INV-TXN-V-001 | Error | Message + back button |
| 27 | unauthorizedState | FEEDBACK | Không có quyền xem | — | — | INV-TXN-V-002 | Error | Message + redirect |

**Total: 27 items. Target: >= 20. Status: PASS.**

## §36B Canonical Checklist

| Domain Layer | ACC-102a Mapping | Status |
|---|---|---|
| **Bounded Context** | Account Management | :white_check_mark: PASS |
| **Entity** | Transaction (read-only projection) | :white_check_mark: PASS |
| **Value Object** | TransactionDetailVM, TransactionType, TransactionStatus, PaymentMethod | :white_check_mark: PASS |
| **Aggregate Root** | Account (ACC-002a, read-only context) | :white_check_mark: PASS |
| **Service** | TransactionDetailService.getTransactionDetail() | :white_check_mark: PASS |
| **Domain Event** | TransactionViewed (audit) | :white_check_mark: PASS |
| **Invariant** | INV-TXN-V-001..004 | :white_check_mark: PASS |
| **External Dependency** | ACC-002a (Transaction.id source) | :white_check_mark: PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | ACC-002a | Account (read-only) | — | — |
| Same | ACC-102 | TransactionDetailVM | Transaction, Account | — |
| Downstream | — | — | — | — |

## §6.3 I18N Key Coverage

| i18n Key Prefix | Screen Item | Count |
|---|---|---|
| ACC102_1..40 | Page title, labels, timeline, amounts | 40 keys |
| ACC102_ENUM | TransactionType, TransactionStatus, PaymentMethod labels | 18 keys |
| **Total** | | **58+ keys** |

---

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | File | Status |
|---|---|---|---|---|---|
| ALGO-001 | getTransactionDetail | transactionId, accountId | TransactionDetailVM | domain/service/ALGO-001_get-transaction-detail.md | :white_check_mark: PASS |
| ALGO-002 | authorizeView | transactionId, userId | boolean | domain/service/ALGO-002_authorize-view.md | :white_check_mark: PASS |
