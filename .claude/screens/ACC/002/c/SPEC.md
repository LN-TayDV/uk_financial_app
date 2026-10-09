# ACC-002c — Rút tiền (Modal)

|              |                                                           |
|--------------|-----------------------------------------------------------|
| **Loại**     | Modal (SDL-G — Setting Dialog)                           |
| **Phân hệ**  | ACC                                                       |
| **Parent**   | [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md) |
| **Menu**     | Accounts → Chi tiết → [PRI Rút tiền]                      |
| **Priority** | P0                                                        |
| **Độ chín**  | A                                                         |
| **Pattern**  | SDL-G / T6 (set-modal)                                     |
| **Bounded Context** | Account Management (Cash Flow & Liquidity)      |

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern SDL-G (Setting Dialog): `BODY → Fields → [PRI Xác nhận] [Cancel Hủy]`.

---

## §1. Mục đích

Modal rút tiền từ tài khoản — cho phép người dùng nhập số tiền, chọn ngân hàng nhận, nhập thông tin tài khoản nhận, xem phí và số tiền thực nhận. Hệ thống validate số dư và hạn mức, tính phí, tạo transaction và emit domain event.

## §2. User story

> Là **nhà đầu tư**, tôi muốn **rút tiền từ tài khoản**, để **chuyển tiền về tài khoản ngân hàng**.

## §3. Điều kiện vào / Deep-link

| Từ       | Điều kiện                | Đến tiếp |
|----------|--------------------------|----------|
| ACC-001  | Click "Rút tiền"         | ACC-002c |
| ACC-002  | Click [PRI Rút tiền]     | ACC-002c |
| Deep-link| N/A (triggered by parent)| ACC-002c |

## §4. Bố cục (Layout — wireframe)

**Pattern:** SDL-G / T6 — Setting Dialog (set-modal)
**Zone:** Z-DLG-BODY (form fields) + Z-DLG-CMD (buttons)

```
┌─ Z-DLG-BODY ─────────────────────────────────────────────────────────┐
│ Rút tiền                                                      ✕      │
│                                                                     │
│ Tài khoản nguồn                                                     │
│ [1234567890 - VietinBank          ]                              │
│                                                                     │
│ [Số dư khả dụng: 50.000.000 đ]                                    │
│                                                                     │
│ Số tiền rút *                                                       │
│ [đ 5.000.000                               ]   [hint: rút tối đa]  │
│                                                                     │
│ Ngân hàng nhận *                                                   │
│ [Chọn ngân hàng                    ▼]                               │
│                                                                     │
│ Số tài khoản *                                                     │
│ [9876543210                          ]                           │
│                                                                     │
│ Tên chủ tài khoản *                                                │
│ [Nguyễn Văn A                       ]                           │
│                                                                     │
│ ─────────────────────────────────────────────────────────────────── │
│ Phí rút tiền: 11.000 đ                                              │
│ Thực nhận: 4.989.000 đ                                              │
│                                                                     │
│ ⚠ Thời gian xử lý: 1-3 ngày làm việc                              │
├─ Z-DLG-CMD ─────────────────────────────────────────────────────────┤
│ [Hủy]  [PRI Xác nhận rút]                                          │
└─────────────────────────────────────────────────────────────────────┘
```

**ALGO Mapping in Wireframe:**

| Wireframe Element          | ALGO Source | DTO Output Field                   |
|---|---|---|
| Account source display     | ALGO-011  | `AccountSummary.accountNumber` |
| Available balance display  | ALGO-001/ALGO-002 | `AccountSummary.availableBalance` |
| Amount input               | ALGO-006  | `WithdrawRequestVO.amount` (+ INV-WIT-001, INV-WIT-002, INV-WIT-003) |
| Bank select                | ALGO-006  | `WithdrawRequestVO.bankCode` |
| Bank account number input  | ALGO-006  | `WithdrawRequestVO.bankAccountNumber` (+ INV-WIT-004) |
| Bank account name input    | ALGO-006  | `WithdrawRequestVO.bankAccountName` (+ INV-WIT-005) |
| Fee display (computed)     | ALGO-003  | `FeeBreakdown.fee` (0.1%, min 10k, max 50k) |
| Net display (computed)      | ALGO-003  | `FeeBreakdown.netAmount` |
| Confirm button             | ALGO-007  | `executeWithdrawal → WithdrawResponseVO` |
| Cancel button              | —         | — (close modal) |

## §5. Trường & control

| Mã                | Nhãn          | Loại control      | Bắt buộc | Width  | Nguồn DTO                        | Use Case      |
|-------------------|---------------|-------------------|---------|--------|----------------------------------|---------------|
| accountId         | Tài khoản nguồn | Display (read-only) |        | M      | `Account.accountNumber`          | —             |
| availableBalance  | Số dư khả dụng | Display           |        | M      | `Account.availableBalance`       | —             |
| amount            | Số tiền rút   | Input (VND format) | ✓      | M      | `WithdrawRequestVO.amount`     | UC-ACC-002c   |
| bankCode          | Ngân hàng nhận | Select            | ✓        | M      | `WithdrawRequestVO.bankCode`   | UC-ACC-002c   |
| bankAccountNumber | Số tài khoản  | Text              | ✓        | M      | `WithdrawRequestVO.bankAccountNumber` | UC-ACC-002c |
| bankAccountName   | Tên chủ TK    | Text              | ✓        | L      | `WithdrawRequestVO.bankAccountName` | UC-ACC-002c |
| feeDisplay        | Phí rút       | Display (computed)|        | M      | `FeeBreakdown.fee`             | —             |
| netAmountDisplay  | Thực nhận    | Display (computed)|        | M      | `FeeBreakdown.netAmount`       | —             |
| processingTime    | Thời gian xử lý | Display (info)  |        | M      | —                              | —             |

## §6. Hành động

| Nút / Action            | Loại   | Sự kiện          | Application Operation  | Kết quả                        | Quyền  |
|------------------------|--------|-----------------|-----------------------|--------------------------------|--------|
| **Xác nhận rút**       | [DES]  | Click           | UC-ACC-002c           | POST /api/accounts/:id/withdraw | Edit   |
| **Hủy**                | [SEC]  | Click / Esc     | — (close modal)       | Modal closed                   | —      |
| **Close (✕)**          | [SEC]  | Click           | — (close modal)       | Modal closed                   | —      |

**Enable rule (SDL R36):** `[PRI Xác nhận rút]` enabled khi `amount` valid + all bank fields filled (`errors.isEmpty`).
**Enable rule (SDL R26):** Destructive action gated — requires amount ≤ available balance + daily limit (validated before submit).

## §7. API / Dữ liệu (DTO — TypeScript)

### Enum

```typescript
type TransactionStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
type TransactionType = 'WITHDRAW';
```

### Request DTO — `WithdrawRequestVO` (ALGO-007 input)

```typescript
interface WithdrawRequestVO {
    accountId: string;          // UUID — from parent route param
    amount: number;             // MonetaryAmount in VND — user input
    bankCode: string;           // e.g. VTB, VCB, BIDV — user select
    bankAccountNumber: string;  // Destination bank account — user input
    bankAccountName: string;    // Account holder name — user input
    reference: string;          // Auto: WIT_{YYYYMMDD}_{random4}
}
```

### Fee DTO — `FeeBreakdown` (ALGO-003 output)

```typescript
interface FeeBreakdown {
    amount: number;      // User-entered amount
    fee: number;         // 0.1% of amount, min 10,000, max 50,000 VND (INV-FEE-001)
    netAmount: number;   // amount - fee (INV-FEE-002)
}
```

### Response DTO — `WithdrawResponseVO` (ALGO-007 output)

```typescript
interface WithdrawResponseVO {
    transactionId: string;
    accountId: string;
    amount: number;
    fee: number;           // Computed by ALGO-003
    netAmount: number;     // Computed by ALGO-003
    reference: string;     // WIT_{timestamp}
    status: TransactionStatus;  // PENDING
    availableBalance: number;   // Post-withdrawal available balance
    processingTime: string;     // "1-3 ngày làm việc"
    transactionDate: string;    // ISO date
}
```

### API Endpoints

| Method | Resource                     | Purpose                              |
|--------|------------------------------|--------------------------------------|
| POST   | /api/accounts/:id/withdraw   | Execute withdrawal (ALGO-007)       |

## §8. Empty / Error States

| State              | UI Behavior                          | Copy (i18n key)          |
|--------------------|--------------------------------------|--------------------------|
| **Initial load**   | Form pre-filled with account info    | ACC002C_1 (title)        |
| **Validation error** | Inline error below field          | ACC002C_14 (amount ≤ 0) |
|                    |                                      | ACC002C_15 (exceeds available) |
|                    |                                      | ACC002C_16 (exceeds withdraw limit) |
|                    |                                      | ACC002C_17 (bank account required) |
|                    |                                      | ACC002C_18 (account name required) |
| **Submission error** | Error toast + modal stays open     | ACC002C_20               |
| **Processing**     | Spinner on confirm button            | ACC002C_21 (Đang xử lý)  |
| **Success**        | Success state view (auto-dismiss)    | ACC002C_19 (thành công)  |

> **Note:** Modal không có empty state (luôn có form fields). Fee computed live on amount change (INV-FEE-001).

## §9. State Machine

```
CLOSED ──(open from parent)──► IDLE ──(click Xác nhận)──► PROCESSING
                                                               │
                                          ┌───────────────────┘
                                          ▼
                                   SUCCESS ──(confirm)──► CLOSED
                                   ERROR ◄────────────────────┘
```

| State        | Trigger              | UI                                    |
|--------------|----------------------|---------------------------------------|
| `CLOSED`     | Parent clicks "Rút tiền"| — (modal not visible)               |
| `IDLE`       | Modal opened         | Form visible, fields editable         |
| `PROCESSING` | Click [PRI Xác nhận] | Spinner on button, form locked      |
| `SUCCESS`    | API returns success  | Success view (checkmark + details)  |
| `ERROR`      | API fails / validation | Inline errors / toast error         |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 16 items, PASS ≥10).

**§10 items traced:**

| # | Screen Item          | Domain Source | DTO Field                  | Use Case    | State(s)          |
|---|---|---|---|---|---|
| 1 | modalTitle           | —            | —                           | —           | Loaded            |
| 2 | accountInfo          | Account      | `Account.accountNumber`     | —           | Loaded            |
| 3 | availableBalanceDisplay | Account   | `Account.availableBalance`  | —           | Loaded            |
| 4 | amountInput          | WithdrawRequestVO | `WithdrawRequestVO.amount` | UC-ACC-002c | Idle/Invalid    |
| 5 | amountError          | INV-WIT-001/002/003 | —                    | ALGO-006    | Invalid           |
| 6 | feeDisplay           | FeeBreakdown | `FeeBreakdown.fee`          | —           | Loaded            |
| 7 | netAmountDisplay     | FeeBreakdown | `FeeBreakdown.netAmount`    | —           | Loaded            |
| 8 | bankCodeSelect       | WithdrawRequestVO | `WithdrawRequestVO.bankCode` | UC-ACC-002c | Idle/Invalid |
| 9 | bankAccountNumberInput | WithdrawRequestVO | `WithdrawRequestVO.bankAccountNumber` | UC-ACC-002c | Idle/Invalid |
| 10 | bankAccountNameInput | WithdrawRequestVO | `WithdrawRequestVO.bankAccountName` | UC-ACC-002c | Idle/Invalid |
| 11 | bankAccountError     | INV-WIT-004/005 | —                      | ALGO-006    | Invalid           |
| 12 | confirmBtn           | WithdrawRequestVO | —                     | UC-ACC-002c | Idle/Processing   |
| 13 | cancelBtn           | —            | —                           | —           | Loaded            |
| 14 | processingIndicator | —            | —                           | UC-ACC-002c | Processing        |
| 15 | successState        | WithdrawResponseVO | —                    | —           | Success           |
| 16 | errorState          | WithdrawResponseVO | —                    | —           | Error             |

**Total: 16 items. Target: ≥10. Status: PASS.**

## §11. §36B — Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (§10, 16 items) |
| 2 | §36A table has ≥10 items | PASS (16 items) |
| 3 | §36A table has Domain Source column | PASS |
| 4 | §36B Checklist section present | PASS (this section) |
| 5 | §36B has ≥13 rows | PASS (13 rows) |
| 6 | TypeScript DTO interfaces present | PASS (§7) |
| 7 | State Machine section present | PASS (§9) |
| 8 | State Machine has ≥3 states | PASS (5 states: CLOSED, IDLE, PROCESSING, SUCCESS, ERROR) |
| 9 | Damodaran BC mapping present | PASS (§12) |
| 10 | I18N keys section present | PASS (§13) |
| 11 | I18N keys use screen prefix (ACC002C_N) | PASS |
| 12 | Layout wireframe present | PASS (§4, SDL-G pattern with Z-DLG-BODY/Z-DLG-CMD) |
| 13 | API endpoints present with DTO references | PASS (§7, references WithdrawRequestVO, WithdrawResponseVO) |

## §12. §36D — Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|---|---|---|---|---|
| CF | Cash Outflow (Withdrawal) | `availableBalance - amount` | ALGO-007 | amountInput → availableBalance |
| CF | Cash Flow Classification | Withdrawal = cash outflow (Operating/CF) | Damodaran BC-08 | confirmBtn |
| CF | Transaction Type | WITHDRAW (cash outflow) | ALGO-007 | modalTitle, referenceDisplay |
| CF | Daily Limit Enforcement | `dailyWithdrawLimit - todayWithdrawAmount` | ALGO-006 (INV-WIT-003) | amountInput (limit hint) |
| LIQ | Available Balance | Cash available after pending deductions | ALGO-001/ALGO-002 (ACC-002a) | availableBalanceDisplay |
| LIQ | Balance Consistency | `amount ≤ availableBalance` | ALGO-006 (INV-WIT-002) | amountInput (validation) |
| LIQ | Net Cash Flow | Inflow - Outflow | Damodaran BC-08 | feeDisplay, netAmountDisplay |
| CF | Fee Calculation | `amount × 0.001`, min 10k, max 50k | ALGO-003 (INV-FEE-001) | feeDisplay |
| CF | Reference Convention | WIT_{YYYYMMDD}_{random4} | ALGO-007 (INV-WIT-006) | referenceDisplay |

> **Note:** ACC-002c maps to Damodaran Cash Flow (BC-08: withdrawal = cash outflow) and Liquidity (BC-10: available balance decreases). Fee calculation (INV-FEE-001) is a transaction cost, tracked separately from core CF classification.

## §13. I18N Keys

| Key | Vietnamese | English |
|---|---|---|
| ACC002C_1 | Rút tiền | Withdraw Funds |
| ACC002C_2 | Tài khoản | Account |
| ACC002C_3 | Số tài khoản | Account Number |
| ACC002C_4 | Số tiền rút | Withdrawal Amount |
| ACC002C_5 | Khả dụng | Available |
| ACC002C_6 | Ngân hàng nhận | Destination Bank |
| ACC002C_7 | Số tài khoản | Account Number |
| ACC002C_8 | Tên chủ tài khoản | Account Holder Name |
| ACC002C_9 | Phí rút tiền | Withdrawal Fee |
| ACC002C_10 | Thực nhận | Net Amount |
| ACC002C_11 | Thời gian xử lý | Processing Time |
| ACC002C_12 | Xác nhận rút | Confirm Withdrawal |
| ACC002C_13 | Hủy | Cancel |
| ACC002C_14 | Số tiền phải lớn hơn 0 | Amount must be greater than 0 |
| ACC002C_15 | Số tiền vượt quá số dư khả dụng | Amount exceeds available balance |
| ACC002C_16 | Số tiền vượt quá hạn mức rút | Amount exceeds withdrawal limit |
| ACC002C_17 | Vui lòng nhập số tài khoản | Please enter account number |
| ACC002C_18 | Vui lòng nhập tên chủ tài khoản | Please enter account holder name |
| ACC002C_19 | Rút tiền thành công | Withdrawal successful |
| ACC002C_20 | Đã xảy ra lỗi khi rút tiền | An error occurred during withdrawal |
| ACC002C_21 | Đang xử lý... | Processing... |
| ACC002C_22 | Đóng | Close |
| ACC002C_23 | Số dư khả dụng | Available Balance |
| ACC002C_24 | Ngày làm việc | Business Days |
| ACC002C_25 | Đang xác thực... | Validating... |
| ACC002C_26 | Rút tối thiểu | Minimum Withdrawal |
| ACC002C_27 | Rút tối đa | Maximum Withdrawal |
| ACC002C_28 | Hạn mức rút hôm nay | Today's Withdrawal Limit |
| ACC002C_29 | Đã rút hôm nay | Withdrawn Today |
| ACC002C_30 | Tài khoản nguồn | Source Account |
| ACC002C_31 | Chọn ngân hàng | Select Bank |
| ACC002C_32 | Yêu cầu rút tiền đã được gửi. Thời gian xử lý 1-3 ngày làm việc. | Withdrawal request submitted. Processing time: 1-3 business days. |

**Enum labels:**

| Enum | Key | VI | EN |
|------|-----|----|----|
| TransactionStatus | TRANSACTION_STATUS.PENDING | Đang xử lý | Processing |
| TransactionStatus | TRANSACTION_STATUS.COMPLETED | Hoàn thành | Completed |
| TransactionStatus | TRANSACTION_STATUS.FAILED | Thất bại | Failed |
| TransactionStatus | TRANSACTION_STATUS.CANCELLED | Đã hủy | Cancelled |

**§13 total: 32 keys + 4 enum values. Format: `ACC002C_{N}`. Status: PASS.**

## §14. Liên kết

- Parent: [ACC-001a](../../001/a/SPEC.md) — Cash Flow List
- Parent: [ACC-002a](../a/SPEC.md) — Account Detail
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithms: [domain/service/ALGO-003](../../a/domain/service/ALGO-003_calculate-withdrawal-fee.md), [domain/service/ALGO-006](../../a/domain/service/ALGO-006_validate-withdrawal.md), [domain/service/ALGO-007](../../a/domain/service/ALGO-007_execute-withdrawal.md)
- Use Case: [UC-ACC-007](../../a/domain/usecase/UC-ACC-007.md) (CreateTransaction)
- Related modal: [ACC-002b](../b/SPEC.md) — Deposit Modal
