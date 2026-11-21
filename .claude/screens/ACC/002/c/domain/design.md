# ACC-002c — Domain Design

> **Bounded Context**: Account Management (within Financial Operations)
> **Screen mapping**: ACC-002a (Account Detail) → ACC-002c (Withdraw Modal)
> **Parent domain**: ACC-002/a/domain/design.md

---

## 1. Bounded Context

| Field             | Value                                      |
|-------------------|--------------------------------------------|
| **Bounded Context** | Account Management                          |
| **Sub-domain**    | Account Operations (Withdraw Sub-flow)         |
| **Parent screen** | ACC-002a (Account Detail)                   |
| **Child modal**   | ACC-002c (Withdraw — set-modal)             |

---

## 2. Domain Events

| Event                   | Description                                   |
|-------------------------|-----------------------------------------------|
| `WithdrawalRequested`    | Withdrawal initiated, transaction created      |
| `WithdrawalCompleted`    | Bank confirms, funds transferred out            |
| `WithdrawalFailed`       | Withdrawal rejected (balance / limit breach)   |

**Event consumers**: ACC-001 (cash outflow), ACC-002a (balance refresh).

---

## 3. Core Domain Concepts

| Concept              | Description                              | Consistent with ACC-002/a |
|----------------------|------------------------------------------|--------------------------|
| **WithdrawRequest**   | Command to remove funds from account     | `WithdrawRequest` VO     |
| **Transaction**       | Result entity after withdrawal           | `Transaction` entity     |
| **Account**           | Source account (pre-filled from parent)   | `Account` aggregate      |
| **BankAccount**       | Destination bank account info            | `BankAccount` VO         |

---

## 4. Value Objects

```typescript
interface BankAccountVO {
    bankCode: string;
    bankAccountNumber: string;
    bankAccountName: string;
}

interface FeeBreakdown {
    amount: number;    // user-entered amount
    fee: number;       // 0.1%, min 10.000, max 50.000 VND
    netAmount: number; // amount - fee
}

interface WithdrawRequestVO {
    accountId: string;          // from parent (ACC-002a)
    amount: number;             // > 0, ≤ availableBalance, ≤ dailyWithdrawLimit
    bankCode: string;
    bankAccountNumber: string;
    bankAccountName: string;
    reference: string;          // Auto: WIT_{YYYYMMDD}_{random4}
}

interface WithdrawResponseVO {
    transactionId: string;
    accountId: string;
    amount: number;
    fee: number;               // 0.1%, min 10.000, max 50.000 VND
    netAmount: number;         // amount - fee
    reference: string;
    status: TransactionStatus; // PENDING
    availableBalance: number;   // after withdrawal
    processingTime: string;    // "1-3 ngày làm việc"
    transactionDate: string;   // ISO date
}
```

---

## 5. Entity & Aggregate Root

> **Reuses** `Account` (Aggregate Root) and `Transaction` (Entity) from ACC-002/a.
> No new entity defined in ACC-002c — this is a command modal.

| Concept | Source | Role |
|---|---|---|
| **Account** | ACC-002a (pre-filled via route param) | Aggregate Root — read-only, used for balance/limit check |
| **Transaction** | ACC-002a (created here) | Result Entity — created in PENDING state |
| **WithdrawRequest** | This screen | Command VO — not persisted |
| **BankAccount** | This screen | Embedded VO — destination for withdrawal |

---

## 6. Business Rules & Invariants

| ID | Rule | Constraint | Error |
|---|---|---|---|
| INV-WIT-001 | `amount > 0` | Withdrawal rejected | "Số tiền phải lớn hơn 0" |
| INV-WIT-002 | `amount <= availableBalance` | Withdrawal rejected | "Số tiền vượt quá số dư khả dụng" |
| INV-WIT-003 | `amount <= dailyWithdrawLimit - todayWithdrawAmount` | Withdrawal rejected | "Số tiền vượt quá hạn mức rút" |
| INV-WIT-004 | `bankAccountNumber` required | Withdrawal rejected | "Vui lòng nhập số tài khoản" |
| INV-WIT-005 | `bankAccountName` required | Withdrawal rejected | "Vui lòng nhập tên chủ tài khoản" |
| INV-WIT-006 | `reference` unique (WIT_xxx format) | Withdrawal rejected | "Mã tham chiếu đã tồn tại" |
| INV-FEE-001 | `fee = amount × 0.001`, min 10,000, max 50,000 VND | Computed | Displayed to user before confirm |
| INV-FEE-002 | `netAmount = amount - fee` | Computed | Displayed to user |
| INV-TXN-001 | Processing time = "1-3 ngày làm việc" | Displayed | Info text |
| INV-WIT-007 | Account status = ACTIVE | Modal blocked | "Tài khoản không hoạt động" |

---

## 7. Domain State (LOCKED scenario)

> **Not applicable** — ACC-002c is a modal interaction screen, not a locked analytical scenario.
> Domain state is derived from the parent Account aggregate (balance, limits).

---

## 8. Domain Service

```typescript
class WithdrawService {
    /**
     * ACC-002c: Create withdrawal request
     * UC-ACC-002c
     * Validates amount against balance + limit, computes fee (INV-FEE-001), creates Transaction entity
     * Fires WithdrawalRequested event
     */
    withdraw(request: WithdrawRequestVO): WithdrawResponseVO;

    /**
     * Validate withdrawal without creating transaction
     * Used for real-time validation
     */
    validateWithdrawal(request: WithdrawRequestVO): ValidationResult;

    /**
     * Compute fee breakdown
     */
    computeFee(amount: number): FeeBreakdown;
}
```

---

## 9. Data Lineage

```
ACC-002a: Account.id (pre-filled via route param)
    ↓
ACC-002c: WithdrawRequestVO (accountId, amount, bankAccount)
    ↓
ALGO-007: executeWithdrawal → Transaction (PENDING)
    ↓
WithdrawalRequested event fires
    → ACC-001 receives CashPositionUpdated (outflow)
    → ACC-002a receives balance refresh (via WithdrawalCompleted event)
```

### §6.1 Screen Item Traceability

> **Screen**: ACC-002c — Withdraw Modal
> **Screen Type**: S6 Modal (set-modal) | **Density**: D3 | **Anchor**: withdrawForm
> **Screen Role**: modal | **Pattern**: R-fin-M-02

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | modalTitle | DISPLAY | "Rút tiền" — header | — | — | Loaded | — |
| 2 | accountInfo | DISPLAY | Tài khoản nguồn (readonly) | Account.accountNumber | — | Loaded | — |
| 3 | availableBalanceDisplay | DISPLAY | Số dư khả dụng | Account.availableBalance | — | Loaded | Formatted VND |
| 4 | amountInput | INPUT | Số tiền rút > 0 | WithdrawRequestVO.amount | INV-WIT-001, INV-WIT-002, INV-WIT-003 | Idle/Invalid | Input (VND format) |
| 5 | amountError | VALIDATION | Lỗi số tiền | — | INV-WIT-001, INV-WIT-002, INV-WIT-003 | Invalid | Inline error |
| 6 | feeDisplay | DISPLAY | Phí rút = amount × 0.001, min 10k, max 50k | FeeBreakdown.fee | INV-FEE-001 | Loaded | Computed on amount change |
| 7 | netAmountDisplay | DISPLAY | Số tiền thực nhận = amount - fee | FeeBreakdown.netAmount | INV-FEE-002 | Loaded | Computed |
| 8 | processingTimeInfo | DISPLAY | Thời gian xử lý 1-3 ngày | — | INV-TXN-001 | Loaded | Info text |
| 9 | bankAccountNumberInput | INPUT | Số tài khoản ngân hàng | WithdrawRequestVO.bankAccountNumber | INV-WIT-004 | Idle/Invalid | Input |
| 10 | bankAccountNameInput | INPUT | Tên chủ tài khoản | WithdrawRequestVO.bankAccountName | INV-WIT-005 | Idle/Invalid | Input |
| 11 | bankAccountError | VALIDATION | Lỗi thông tin ngân hàng | — | INV-WIT-004, INV-WIT-005 | Invalid | Inline error |
| 12 | confirmBtn | COMMAND | Xác nhận rút tiền | WithdrawRequestVO | UC-ACC-002c | Idle/Processing | Click → withdraw |
| 13 | cancelBtn | COMMAND | Huỷ bỏ | — | — | Loaded | Click / Esc |
| 14 | processingIndicator | FEEDBACK | Đang xử lý | — | UC-ACC-002c | Processing | Spinner on button |
| 15 | successState | FEEDBACK | Rút tiền thành công | WithdrawResponseVO | — | Success | Auto-close + toast |
| 16 | errorState | FEEDBACK | Lỗi rút tiền | WithdrawResponseVO | — | Error | Error message + retry |

**Total: 16 items. Target: >= 10. Status: PASS.**

## §36B Canonical Checklist

| Domain Layer | ACC-002c Mapping | Status |
|---|---|---|
| **Bounded Context** | Account Management | :white_check_mark: PASS |
| **Entity** | Transaction (result, from ACC-002a) | :white_check_mark: PASS |
| **Value Object** | WithdrawRequestVO, WithdrawResponseVO, FeeBreakdown, BankAccountVO | :white_check_mark: PASS |
| **Aggregate Root** | Account (ACC-002a, read-only for balance/limit check) | :white_check_mark: PASS |
| **Service** | WithdrawService.withdraw() · validateWithdrawal() · computeFee() | :white_check_mark: PASS |
| **Domain Event** | WithdrawalRequested, WithdrawalCompleted, WithdrawalFailed | :white_check_mark: PASS |
| **Invariant** | INV-WIT-001..007, INV-FEE-001..002 | :white_check_mark: PASS |
| **External Dependency** | ACC-002a (parent), ACC-001 (cash outflow event consumer) | :white_check_mark: PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | ACC-002a | Account (read-only) | — | — |
| Same | ACC-002c | Transaction, WithdrawResponseVO | WithdrawRequestVO | — |
| Downstream | ACC-001 | — | Transaction (cash outflow) | — |

## §6.3 I18N Key Coverage

| i18n Key Prefix | Screen Item | Count |
|---|---|---|
| ACC002C_1..30 | Modal title, labels, buttons, fee info | 30 keys |
| ACC002C_ENUM | Fee, processing time labels | 6 keys |
| **Total** | | **36+ keys** |

---

## §10 Service Algorithm Index

| ALGO-ID | Method | Input | Output | Status |
|---|---|---|---|---|
| ALGO-003 | calculateWithdrawalFee | amount | fee | :white_check_mark: PASS |
| ALGO-006 | validateWithdrawal | WithdrawRequestVO | ValidationResult | :white_check_mark: PASS |
| ALGO-007 | executeWithdrawal | WithdrawRequestVO | WithdrawResponseVO | :white_check_mark: PASS |
