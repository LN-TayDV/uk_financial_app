# ACC-002b — Domain Design

> **Bounded Context**: Account Management (within Financial Operations)
> **Screen mapping**: ACC-002a (Account Detail) → ACC-002b (Deposit Modal)
> **Parent domain**: ACC-002/a/domain/design.md

---

## 1. Bounded Context

| Field             | Value                                      |
|-------------------|--------------------------------------------|
| **Bounded Context** | Account Management                          |
| **Sub-domain**    | Account Operations (Deposit Sub-flow)        |
| **Parent screen** | ACC-002a (Account Detail)                   |
| **Child modal**   | ACC-002b (Deposit — set-modal)              |

---

## 2. Domain Events

| Event               | Description                                   |
|---------------------|-----------------------------------------------|
| `DepositRequested`  | Deposit initiated, transaction created        |
| `DepositCompleted`  | Bank confirms transfer, balance updated       |
| `DepositFailed`     | Deposit rejected (validation / limit breach) |

**Event consumers**: ACC-001 (cash inflow), ACC-002a (balance refresh).

---

## 3. Core Domain Concepts

| Concept              | Description                              | Consistent with ACC-002/a |
|----------------------|------------------------------------------|--------------------------|
| **DepositRequest**   | Command to add funds to account          | `DepositRequest` VO      |
| **Transaction**      | Result entity after deposit              | `Transaction` entity     |
| **Account**          | Target account (pre-filled from parent)  | `Account` aggregate      |
| **PaymentMethod**    | BANK_TRANSFER \| CARD                     | `PaymentMethod` enum     |
| **TransactionStatus**| PENDING \| PROCESSING \| COMPLETED \| FAILED | `TransactionStatus` enum |

---

## 4. Value Objects

```typescript
type PaymentMethod = 'BANK_TRANSFER' | 'CARD';
type TransactionStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
type TransactionType = 'DEPOSIT';

interface DepositRequestVO {
    accountId: string;
    amount: number;
    paymentMethod: PaymentMethod;
    reference: string;         // Auto: NAP_{YYYYMMDD}_{random4}
}

interface DepositResponseVO {
    transactionId: string;
    accountId: string;
    amount: number;
    fee: number;               // 0 for deposits
    netAmount: number;
    reference: string;
    status: TransactionStatus;
    availableBalance: number;
    transactionDate: string;   // ISO date
}
```

---

## 5. Entity & Aggregate Root

> **Reuses** `Account` (Aggregate Root) and `Transaction` (Entity) from ACC-002/a.
> No new entity defined in ACC-002b — this is a command modal.

| Concept | Source | Role |
|---|---|---|
| **Account** | ACC-002a (pre-filled via route param) | Aggregate Root — read-only, used for limit check |
| **Transaction** | ACC-002a (created here) | Result Entity — created in PENDING state |
| **DepositRequest** | This screen | Command VO — not persisted |

---

## 6. Business Rules & Invariants

| ID | Rule | Constraint | Error |
|---|---|---|---|
| INV-DEP-001 | `amount > 0` | Deposit rejected | "Số tiền phải lớn hơn 0" |
| INV-DEP-002 | `amount <= dailyDepositLimit - todayDepositAmount` | Deposit rejected | "Số tiền vượt quá hạn mức" |
| INV-DEP-003 | `paymentMethod` required | Deposit rejected | "Vui lòng chọn phương thức" |
| INV-DEP-004 | `reference` unique (NAP_xxx format) | Deposit rejected | "Mã tham chiếu đã tồn tại" |
| INV-DEP-005 | Fee = 0 for deposit | — | No fee on incoming transfer |
| INV-DEP-006 | Account status = ACTIVE | Modal blocked | "Tài khoản không hoạt động" |

---

## 7. Domain State (LOCKED scenario)

> **Not applicable** — ACC-002b is a modal interaction screen, not a locked analytical scenario.
> Domain state is derived from the parent Account aggregate (balance, limits).

---

## 8. Domain Service

```typescript
class DepositService {
    /**
     * ACC-002b: Create deposit request
     * UC-ACC-002b
     * Validates amount against daily limit, generates reference, creates Transaction entity
     * Fires DepositRequested event
     */
    deposit(request: DepositRequestVO): DepositResponseVO;

    /**
     * Validate deposit without creating transaction
     * Used for real-time validation (VALIDATING state)
     */
    validateDeposit(request: DepositRequestVO): ValidationResult;
}
```

---

## 9. Data Lineage

```
ACC-002a: Account.id (pre-filled via route param)
    ↓
ACC-002b: DepositRequest (accountId, amount, paymentMethod)
    ↓
ALGO-005: executeDeposit → Transaction (PENDING)
    ↓
DepositRequested event fires
    → ACC-001 receives CashPositionUpdated (inflow)
    → ACC-002a receives balance refresh (via DepositCompleted event)
```

### §6.1 Screen Item Traceability

> **Screen**: ACC-002b — Deposit Modal
> **Screen Type**: S6 Modal (set-modal) | **Density**: D3 | **Anchor**: depositForm
> **Screen Role**: modal | **Pattern**: R-fin-M-01

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | modalTitle | DISPLAY | "Nạp tiền" — header | — | — | Loaded | — |
| 2 | accountInfo | DISPLAY | Tài khoản nguồn (readonly) | Account.accountNumber | — | Loaded | — |
| 3 | amountInput | INPUT | Số tiền nạp > 0 | DepositRequestVO.amount | INV-DEP-001, INV-DEP-002 | Idle/Invalid | Input (VND format) |
| 4 | amountError | VALIDATION | Lỗi số tiền | — | INV-DEP-001, INV-DEP-002 | Invalid | Inline error |
| 5 | paymentMethodSelect | INPUT | Phương thức thanh toán | DepositRequestVO.paymentMethod | INV-DEP-003 | Idle/Invalid | Change |
| 6 | paymentMethodError | VALIDATION | Lỗi phương thức | — | INV-DEP-003 | Invalid | Inline error |
| 7 | referenceDisplay | DISPLAY | Mã tham chiếu tự động | DepositRequestVO.reference | — | Loaded | Copyable chip |
| 8 | bankInstruction | DISPLAY | Hướng dẫn chuyển khoản | — | — | Loaded | — |
| 9 | confirmBtn | COMMAND | Xác nhận nạp tiền | DepositRequestVO | UC-ACC-002b | Idle/Processing | Click → deposit |
| 10 | cancelBtn | COMMAND | Huỷ bỏ | — | — | Loaded | Click / Esc |
| 11 | processingIndicator | FEEDBACK | Đang xử lý | — | UC-ACC-002b | Processing | Spinner on button |
| 12 | successState | FEEDBACK | Nạp tiền thành công | DepositResponseVO | — | Success | Auto-close + toast |
| 13 | errorState | FEEDBACK | Lỗi nạp tiền | DepositResponseVO | — | Error | Error message + retry |

**Total: 13 items. Target: >= 10. Status: PASS.**

## §36B Canonical Checklist

| Domain Layer | ACC-002b Mapping | Status |
|---|---|---|
| **Bounded Context** | Account Management | :white_check_mark: PASS |
| **Entity** | Transaction (result, from ACC-002a) | :white_check_mark: PASS |
| **Value Object** | DepositRequestVO, DepositResponseVO, PaymentMethod | :white_check_mark: PASS |
| **Aggregate Root** | Account (ACC-002a, read-only for limit check) | :white_check_mark: PASS |
| **Service** | DepositService.deposit() · validateDeposit() | :white_check_mark: PASS |
| **Domain Event** | DepositRequested, DepositCompleted, DepositFailed | :white_check_mark: PASS |
| **Invariant** | INV-DEP-001..006 | :white_check_mark: PASS |
| **External Dependency** | ACC-002a (parent), ACC-001 (cash inflow event consumer) | :white_check_mark: PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | ACC-002a | Account (read-only) | — | — |
| Same | ACC-002b | Transaction, DepositResponseVO | DepositRequestVO | — |
| Downstream | ACC-001 | — | Transaction (cash inflow) | — |

## §6.3 I18N Key Coverage

| i18n Key Prefix | Screen Item | Count |
|---|---|---|
| ACC002B_1..20 | Modal title, labels, buttons, instructions | 20 keys |
| ACC002B_ENUM | PaymentMethod labels | 4 keys |
| **Total** | | **24+ keys** |

---

## §10 Service Algorithm Index

| ALGO-ID | Method | Input | Output | Status |
|---|---|---|---|---|
| ALGO-004 | validateDeposit | DepositRequestVO | ValidationResult | :white_check_mark: PASS |
| ALGO-005 | executeDeposit | DepositRequestVO | DepositResponseVO | :white_check_mark: PASS |
