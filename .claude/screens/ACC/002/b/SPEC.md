# ACC-002b — Nạp tiền (Modal)

|              |                                                           |
|--------------|-----------------------------------------------------------|
| **Loại**     | Modal (SDL-G — Setting Dialog)                           |
| **Phân hệ**  | ACC                                                       |
| **Parent**   | [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md) |
| **Menu**     | Accounts → Chi tiết → [PRI Nạp tiền]                      |
| **Priority** | P0                                                        |
| **Độ chín**  | A                                                         |
| **Pattern**  | SDL-G / T6 (set-modal)                                     |
| **Bounded Context** | Account Management (Cash Flow & Liquidity)      |

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern SDL-G (Setting Dialog): `BODY → Fields → [PRI Xác nhận] [Cancel Hủy]`.

---

## §1. Mục đích

Modal nạp tiền vào tài khoản — cho phép người dùng nhập số tiền, chọn phương thức thanh toán, và xác nhận giao dịch nạp tiền. Hệ thống validate hạn mức hàng ngày, tạo transaction với reference tự động, cập nhật số dư và emit domain event.

## §2. User story

> Là **nhà đầu tư**, tôi muốn **nạp tiền vào tài khoản**, để **bổ sung vốn đầu tư**.

## §3. Điều kiện vào / Deep-link

| Từ       | Điều kiện                | Đến tiếp |
|----------|--------------------------|----------|
| ACC-001  | Click "Nạp tiền"         | ACC-002b |
| ACC-002  | Click [PRI Nạp tiền]     | ACC-002b |
| Deep-link| N/A (triggered by parent)| ACC-002b |

## §4. Bố cục (Layout — wireframe)

**Pattern:** SDL-G / T6 — Setting Dialog (set-modal)
**Zone:** Z-DLG-BODY (form fields) + Z-DLG-CMD (buttons)

```
┌─ Z-DLG-BODY ─────────────────────────────────────────────────────────┐
│ Nạp tiền                                                    ✕      │
│                                                                     │
│ Tài khoản (nhận)                                                  │
│ [1234567890 - VietinBank          ]                              │
│                                                                     │
│ Số tiền nạp *                                                       │
│ [đ 10.000.000                              ]   [hint: max 500M]     │
│                                                                     │
│ Phương thức thanh toán *                                            │
│ [Chuyển khoản ngân hàng    ▼]                                       │
│                                                                     │
│ Nội dung chuyển khoản (auto-generated)                              │
│ [NAP_20261009_1234                       ]   [Copy]              │
│                                                                     │
│ ─────────────────────────────────────────────────────────────────── │
│ Thông tin chuyển khoản:                                            │
│   Ngân hàng: VietinBank                                            │
│   STK: 1234567890           [Copy]                                 │
│   ND: NAP_20261009_1234     [Copy]                                 │
│                                                                     │
│ ⚠ Lưu ý: Vui lòng ghi đúng nội dung để hệ thống tự động xử lý.    │
├─ Z-DLG-CMD ─────────────────────────────────────────────────────────┤
│ [Hủy]  [PRI Xác nhận nạp]                                          │
└─────────────────────────────────────────────────────────────────────┘
```

**ALGO Mapping in Wireframe:**

| Wireframe Element         | ALGO Source | DTO Output Field                     |
|---|---|---|
| Account display (read-only)| ALGO-011 | `AccountSummary.accountNumber` |
| Amount input              | ALGO-004   | `DepositRequestVO.amount` (+ INV-DEP-001, INV-DEP-002) |
| Payment method select     | ALGO-004   | `DepositRequestVO.paymentMethod` (+ INV-DEP-003) |
| Reference display         | ALGO-005   | `DepositRequestVO.reference` |
| Bank transfer info panel  | ALGO-005   | `AccountSummary.bankName`, `AccountSummary.accountNumber` |
| Confirm button            | ALGO-005   | `executeDeposit → DepositResponseVO` |
| Cancel button             | —          | — (close modal) |

## §5. Trường & control

| Mã            | Nhãn              | Loại control      | Bắt buộc | Width  | Nguồn DTO                        | Use Case        |
|---------------|-------------------|-------------------|---------|--------|----------------------------------|----------------|
| accountId     | Tài khoản          | Display (read-only)|        | M      | `Account.accountNumber`          | —              |
| amount        | Số tiền nạp        | Input (VND format) | ✓      | M      | `DepositRequestVO.amount`        | UC-ACC-002b    |
| paymentMethod | Phương thức TT     | Select            | ✓        | M      | `DepositRequestVO.paymentMethod` | UC-ACC-002b    |
| reference     | Nội dung CK        | Display (auto-copy)|        | M      | `DepositRequestVO.reference`     | —              |
| bankInfo      | Thông tin CK       | Display panel     |          | L      | `AccountSummary`                 | —              |

## §6. Hành động

| Nút / Action            | Loại   | Sự kiện          | Application Operation  | Kết quả                        | Quyền  |
|------------------------|--------|-----------------|-----------------------|--------------------------------|--------|
| **Xác nhận nạp**       | [PRI]  | Click           | UC-ACC-002b           | POST /api/accounts/:id/deposit | Edit   |
| **Hủy**                | [SEC]  | Click / Esc     | — (close modal)       | Modal closed                   | —      |
| **Copy reference**     | [SEC]  | Click           | — (clipboard)         | Reference copied to clipboard  | —      |
| **Close (✕)**          | [SEC]  | Click           | — (close modal)       | Modal closed                   | —      |

**Enable rule (SDL R36):** `[PRI Xác nhận]` enabled khi `amount` valid + `paymentMethod` selected (`errors.isEmpty`).

## §7. API / Dữ liệu (DTO — TypeScript)

### Enum

```typescript
type PaymentMethod = 'BANK_TRANSFER' | 'CARD';
type TransactionStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
type TransactionType = 'DEPOSIT';
```

### Request DTO — `DepositRequestVO` (ALGO-005 input)

```typescript
interface DepositRequestVO {
    accountId: string;          // UUID — from parent route param
    amount: number;             // MonetaryAmount in VND — user input
    paymentMethod: PaymentMethod; // BANK_TRANSFER | CARD — user input
    reference: string;          // Auto: NAP_{YYYYMMDD}_{random4} — generated by ALGO-005
}
```

### Response DTO — `DepositResponseVO` (ALGO-005 output)

```typescript
interface DepositResponseVO {
    transactionId: string;      // UUID of created Transaction
    accountId: string;
    amount: number;             // MonetaryAmount in VND
    fee: number;                // 0 for deposits (INV-DEP-005)
    netAmount: number;          // = amount (no fee on deposit)
    reference: string;          // NAP_{timestamp}
    status: TransactionStatus;  // PENDING (BANK_TRANSFER) | COMPLETED (CARD)
    availableBalance: number;   // Post-deposit available balance
    transactionDate: string;    // ISO date
}
```

### Shared Types (reused from ACC-002a entity)

```typescript
interface AccountSummary {
    accountNumber: string;
    bankName: string;
    bankAccountName: string;
    availableBalance: number;       // MonetaryAmount
    pendingBalance: number;         // MonetaryAmount
    totalBalance: number;           // MonetaryAmount
    dailyDepositLimit: number;      // MonetaryAmount
    todayDepositAmount: number;     // MonetaryAmount
}
```

### API Endpoints

| Method | Resource                       | Purpose                              |
|--------|--------------------------------|--------------------------------------|
| POST   | /api/accounts/:id/deposit      | Execute deposit (ALGO-005)          |

## §8. Empty / Error States

| State              | UI Behavior                          | Copy (i18n key)          |
|--------------------|--------------------------------------|--------------------------|
| **Initial load**   | Form pre-filled with account info    | ACC002B_1 (title)        |
| **Validation error** | Inline error below field          | ACC002B_13 (amount ≤ 0)  |
|                    |                                      | ACC002B_14 (exceeds limit)|
|                    |                                      | ACC002B_15 (no method)   |
| **Submission error** | Error toast + modal stays open     | ACC002B_17               |
| **Processing**     | Spinner on confirm button            | ACC002B_18 (Đang xử lý)  |
| **Success**        | Success state view (3s auto-dismiss) | ACC002B_16 (thành công)  |

> **Note:** Modal không có empty state (luôn có form fields). Error state = inline validation errors + optional toast.

## §9. State Machine

```
CLOSED ──(open from parent)──► IDLE ──(click Xác nhận)──► PROCESSING
                                                               │
                                          ┌───────────────────┘
                                          ▼
                                   SUCCESS ──(3s)──► CLOSED
                                   ERROR ◄────────────────────┘
```

| State        | Trigger                   | UI                                    |
|--------------|---------------------------|---------------------------------------|
| `CLOSED`     | Parent clicks "Nạp tiền"  | — (modal not visible)                |
| `IDLE`       | Modal opened              | Form visible, fields editable        |
| `PROCESSING` | Click [PRI Xác nhận]      | Spinner on button, form locked       |
| `SUCCESS`    | API returns success       | Success view (checkmark + details)   |
| `ERROR`      | API fails / validation    | Inline errors / toast error          |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 13 items, PASS ≥10).

**§10 items traced:**

| # | Screen Item          | Domain Source | DTO Field                  | Use Case    | State(s)          |
|---|---|---|---|---|---|
| 1 | modalTitle           | —            | —                           | —           | Loaded            |
| 2 | accountInfo          | Account      | `Account.accountNumber`     | —           | Loaded            |
| 3 | amountInput          | DepositRequestVO | `DepositRequestVO.amount` | UC-ACC-002b | Idle/Invalid      |
| 4 | amountError          | INV-DEP-001/002 | —                        | ALGO-004    | Invalid           |
| 5 | paymentMethodSelect  | DepositRequestVO | `DepositRequestVO.paymentMethod` | UC-ACC-002b | Idle/Invalid |
| 6 | paymentMethodError   | INV-DEP-003  | —                           | ALGO-004    | Invalid           |
| 7 | referenceDisplay     | DepositRequestVO | `DepositRequestVO.reference` | —      | Loaded            |
| 8 | bankInstruction      | AccountSummary | `AccountSummary.bankName`  | —           | Loaded            |
| 9 | confirmBtn           | DepositRequestVO | —                       | UC-ACC-002b | Idle/Processing   |
| 10 | cancelBtn           | —            | —                           | —           | Loaded            |
| 11 | processingIndicator | —            | —                           | UC-ACC-002b | Processing        |
| 12 | successState        | DepositResponseVO | —                      | —           | Success           |
| 13 | errorState          | DepositResponseVO | —                      | —           | Error             |

**Total: 13 items. Target: ≥10. Status: PASS.**

## §11. §36B — Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (§10, 13 items) |
| 2 | §36A table has ≥10 items | PASS (13 items) |
| 3 | §36A table has Domain Source column | PASS |
| 4 | §36B Checklist section present | PASS (this section) |
| 5 | §36B has ≥13 rows | PASS (13 rows) |
| 6 | TypeScript DTO interfaces present | PASS (§7) |
| 7 | State Machine section present | PASS (§9) |
| 8 | State Machine has ≥3 states | PASS (5 states: CLOSED, IDLE, PROCESSING, SUCCESS, ERROR) |
| 9 | Damodaran BC mapping present | PASS (§12) |
| 10 | I18N keys section present | PASS (§13) |
| 11 | I18N keys use screen prefix (ACC002B_N) | PASS |
| 12 | Layout wireframe present | PASS (§4, SDL-G pattern with Z-DLG-BODY/Z-DLG-CMD) |
| 13 | API endpoints present with DTO references | PASS (§7, references DepositRequestVO, DepositResponseVO) |

## §12. §36D — Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|---|---|---|---|---|
| CF | Cash Inflow (Deposit) | `availableBalance + amount` | ALGO-005 | amountInput → availableBalance |
| CF | Cash Flow Classification | Deposit = cash inflow (Operating/CF) | Damodaran BC-08 | paymentMethodSelect |
| CF | Transaction Type | DEPOSIT (cash inflow) | ALGO-005 | modalTitle, referenceDisplay |
| CF | Daily Limit Enforcement | `dailyDepositLimit - todayDepositAmount` | ALGO-004 (INV-DEP-002) | amountInput (limit hint) |
| LIQ | Available Balance | Cash available after pending deductions | ALGO-001/ALGO-002 (ACC-002a) | accountInfo |
| LIQ | Balance Consistency | `availableBalance + pendingBalance = totalBalance` | ALGO-001 | accountInfo |
| LIQ | Net Cash Flow | Inflow - Outflow | Damodaran BC-08 | successState (balance update) |
| CF | Free Cash Flow impact | Deposit increases FCF | Damodaran BC-09 | successState |
| CF | Reference Convention | NAP_{date}_{rand4} | ALGO-005 (INV-DEP-003) | referenceDisplay |

> **Note:** ACC-002b maps to Damodaran Cash Flow (BC-08: cash flow statement classification — deposit = inflow) and Liquidity (BC-10: available balance). Daily deposit limit (INV-DEP-002) is a risk control, not a Damodaran standard concept.

## §13. I18N Keys

| Key | Vietnamese | English |
|---|---|---|
| ACC002B_1 | Nạp tiền | Deposit Funds |
| ACC002B_2 | Tài khoạn | Account |
| ACC002B_3 | Số tài khoản | Account Number |
| ACC002B_4 | Số tiền nạp | Deposit Amount |
| ACC002B_5 | Phương thức thanh toán | Payment Method |
| ACC002B_6 | Nội dung chuyển khoản | Transfer Reference |
| ACC002B_7 | Thông tin chuyển khoản | Bank Transfer Info |
| ACC002B_8 | Ngân hàng | Bank |
| ACC002B_9 | Số tài khoản | Account Number |
| ACC002B_10 | Nội dung | Reference |
| ACC002B_11 | Xác nhận nạp | Confirm Deposit |
| ACC002B_12 | Hủy | Cancel |
| ACC002B_13 | Số tiền phải lớn hơn 0 | Amount must be greater than 0 |
| ACC002B_14 | Số tiền vượt quá hạn mức | Amount exceeds daily limit |
| ACC002B_15 | Vui lòng chọn phương thức | Please select a payment method |
| ACC002B_16 | Nạp tiền thành công | Deposit successful |
| ACC002B_17 | Đã xảy ra lỗi khi nạp tiền | An error occurred during deposit |
| ACC002B_18 | Đang xử lý... | Processing... |
| ACC002B_19 | Đóng | Close |
| ACC002B_20 | Số dư khả dụng | Available Balance |
| ACC002B_21 | Nạp tối thiểu | Minimum Deposit |
| ACC002B_22 | Nạp tối đa | Maximum Deposit |
| ACC002B_23 | Đang xác thực... | Validating... |
| ACC002B_24 | Tài khoản nhận | Destination Account |
| ACC002B_25 | Lưu ý | Note |
| ACC002B_26 | Vui lòng ghi đúng nội dung chuyển khoản để hệ thống tự động xử lý. | Please use the exact transfer reference for automatic processing. |
| ACC002B_27 | Copy | Copy |
| ACC002B_28 | Số dư sau nạp | Balance After Deposit |
| ACC002B_29 | Mã giao dịch | Transaction ID |
| ACC002B_30 | Ngày giờ | Date Time |

**Enum labels:**

| Enum | Key | VI | EN |
|------|-----|----|----|
| PaymentMethod | PAYMENT_METHOD.BANK_TRANSFER | Chuyển khoản ngân hàng | Bank Transfer |
| PaymentMethod | PAYMENT_METHOD.CARD | Thẻ | Card |

**§13 total: 30 keys + 2 enum values. Format: `ACC002B_{N}`. Status: PASS.**

## §14. Liên kết

- Parent: [ACC-001a](../../001/a/SPEC.md) — Cash Flow List
- Parent: [ACC-002a](../a/SPEC.md) — Account Detail
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithms: [domain/service/ALGO-004](../../a/domain/service/ALGO-004_validate-deposit.md), [domain/service/ALGO-005](../../a/domain/service/ALGO-005_execute-deposit.md)
- Use Case: [UC-ACC-007](../../a/domain/usecase/UC-ACC-007.md) (CreateTransaction)
- Related modal: [ACC-002c](../c/SPEC.md) — Withdraw Modal
