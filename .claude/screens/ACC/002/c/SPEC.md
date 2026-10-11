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

## §2. User Story

> Là **nhà đầu tư**, tôi muốn **rút tiền từ tài khoản**, để **chuyển tiền về tài khoản ngân hàng**.

## §3. Điều kiện vào / Deep-link

| Từ       | Điều kiện                | Đến tiếp |
|----------|--------------------------|----------|
| ACC-001  | Click "Rút tiền"         | ACC-002c |
| ACC-002  | Click [PRI Rút tiền]     | ACC-002c |
| Deep-link| N/A (triggered by parent)| ACC-002c |

## §4. Layout / Wireframe / Detail

### 4.1 SDL Pattern Decision
- **Pattern:** SDL-G / T6 — Setting Dialog (set-modal)
- **Type:** T6
- **Primary Task:** Nhập số tiền rút, chọn ngân hàng nhận, nhập thông tin tài khoản nhận, xem phí, xác nhận rút tiền
- **Why this pattern:** Task là form nhập đơn giản (modal) với các trường (số tiền, ngân hàng, STK, tên chủ TK) + hiển thị phí/số tiền thực nhận tính tự động + 2 nút hành động — khớp SDL-G: Z-DLG-BODY cho form fields, Z-DLG-CMD cho [PRI] [SEC].

### 4.2 Zone Allocation (dialog: đủ 2 zone)
| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-DLG-BODY | Upper | Title + Source account + Available balance + Amount input + Bank select + Bank account number + Account holder name + Fee/Net display + Processing time note | R15 |
| Z-DLG-CMD | Bottom | [Hủy] [PRI Xác nhận rút] | R16 |

### 4.3 ASCII Wireframe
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

### 4.4 Slot Sheet
| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| modalTitle | Z-DLG-BODY | display | ✓ | M | always |
| closeBtn | Z-DLG-BODY | [SEC] | — | S | always |
| sourceAccountDisplay | Z-DLG-BODY | display | — | M | always |
| availableBalanceDisplay | Z-DLG-BODY | display | — | M | always |
| amountInput | Z-DLG-BODY | [__] | ✓ | M | IDLE |
| amountHint | Z-DLG-BODY | hint | — | S | always |
| bankCodeSelect | Z-DLG-BODY | [▼____] | ✓ | M | IDLE |
| bankAccountNumberInput | Z-DLG-BODY | [__] | ✓ | M | IDLE |
| bankAccountNameInput | Z-DLG-BODY | [__] | ✓ | L | IDLE |
| feeDisplay | Z-DLG-BODY | display | — | M | always |
| netAmountDisplay | Z-DLG-BODY | display | — | M | always |
| processingTimeNote | Z-DLG-BODY | display | — | M | always |
| cancelBtn | Z-DLG-CMD | [SEC] | ✓ | S | always |
| confirmBtn | Z-DLG-CMD | [PRI] | ✓ | S | all fields valid + amount ≤ available balance |

### 4.5 Binding Sheet
| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| amountInput | change | validate + compute fee | INV-WIT-001/002/003 + ALGO-003 | IDLE (valid/invalid) | ACC002C_14/15/16 |
| bankCodeSelect | change | validate | — | IDLE | — |
| bankAccountNumberInput | change | validate | INV-WIT-004 | IDLE (valid/invalid) | ACC002C_17 |
| bankAccountNameInput | change | validate | INV-WIT-005 | IDLE (valid/invalid) | ACC002C_18 |
| confirmBtn | click | POST /api/accounts/:id/withdraw | ALGO-007 executeWithdrawal | PROCESSING → SUCCESS/ERROR | ACC002C_21/19/20 |
| cancelBtn / closeBtn | click | close modal | — | CLOSED | — |

### 4.6 Exceptions

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Account source display | ALGO-011 | `AccountSummary.accountNumber` |
| Available balance display | ALGO-001/ALGO-002 | `AccountSummary.availableBalance` |
| Amount input | ALGO-006 | `WithdrawRequestVO.amount` (+ INV-WIT-001, INV-WIT-002, INV-WIT-003) |
| Bank select | ALGO-006 | `WithdrawRequestVO.bankCode` |
| Bank account number input | ALGO-006 | `WithdrawRequestVO.bankAccountNumber` (+ INV-WIT-004) |
| Bank account name input | ALGO-006 | `WithdrawRequestVO.bankAccountName` (+ INV-WIT-005) |
| Fee display (computed) | ALGO-003 | `FeeBreakdown.fee` (0.1%, min 10k, max 50k) |
| Net display (computed) | ALGO-003 | `FeeBreakdown.netAmount` |
| Confirm button | ALGO-007 | `executeWithdrawal → WithdrawResponseVO` |
| Cancel button | — | — (close modal) |

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Account source display | ALGO-011 | `AccountSummary.accountNumber` |
| Available balance display | ALGO-001/ALGO-002 | `AccountSummary.availableBalance` |
| Amount input | ALGO-006 | `WithdrawRequestVO.amount` (+ INV-WIT-001, INV-WIT-002, INV-WIT-003) |
| Bank select | ALGO-006 | `WithdrawRequestVO.bankCode` |
| Bank account number input | ALGO-006 | `WithdrawRequestVO.bankAccountNumber` (+ INV-WIT-004) |
| Bank account name input | ALGO-006 | `WithdrawRequestVO.bankAccountName` (+ INV-WIT-005) |
| Fee display (computed) | ALGO-003 | `FeeBreakdown.fee` (0.1%, min 10k, max 50k) |
| Net display (computed) | ALGO-003 | `FeeBreakdown.netAmount` |
| Confirm button | ALGO-007 | `executeWithdrawal → WithdrawResponseVO` |
| Cancel button | — | — (close modal) |


## §5. Fields & Controls

| Mã | Nhãn UI | Kiểu control | Bắt buộc | Width | Nguồn DTO | Use Case |
|----|---------|--------------|----------|-------|-----------|----------|
| accountId | Tài khoản nguồn | Display (read-only) | — | M | `Account.accountNumber` | — |
| availableBalance | Số dư khả dụng | Display | — | M | `Account.availableBalance` | — |
| amount | Số tiền rút | Input (VND format) | ✓ | M | `WithdrawRequestVO.amount` | UC-ACC-002c |
| bankCode | Ngân hàng nhận | Select | ✓ | M | `WithdrawRequestVO.bankCode` | UC-ACC-002c |
| bankAccountNumber | Số tài khoản | Text | ✓ | M | `WithdrawRequestVO.bankAccountNumber` | UC-ACC-002c |
| bankAccountName | Tên chủ TK | Text | ✓ | L | `WithdrawRequestVO.bankAccountName` | UC-ACC-002c |
| feeDisplay | Phí rút | Display (computed) | — | M | `FeeBreakdown.fee` | — |
| netAmountDisplay | Thực nhận | Display (computed) | — | M | `FeeBreakdown.netAmount` | — |
| processingTime | Thời gian xử lý | Display (info) | — | M | — | — |

### 5.1 Enum — TransactionStatus
| Value | Label VN | Label EN | Notes |
|-------|----------|----------|-------|
| `PENDING` | Đang xử lý | Processing | |
| `PROCESSING` | Đang xử lý | Processing | |
| `COMPLETED` | Hoàn thành | Completed | |
| `FAILED` | Thất bại | Failed | |
| `CANCELLED` | Đã hủy | Cancelled | |

### 5.2 Enum — TransactionType
| Value | Label VN | Label EN | Notes |
|-------|----------|----------|-------|
| `WITHDRAW` | Rút tiền | Withdrawal | |

## §6. Actions

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| confirmWithdraw | Xác nhận rút | PRI | Click | UC-ACC-002c | WithdrawRequestVO | amount > 0, ≤ available balance, ≤ daily limit, bank fields filled | Execute withdrawal, create transaction | SUCCESS state | ERROR state | PROCESSING→SUCCESS/ERROR | ACC002C_12 |
| cancel | Hủy | SEC | Click / Esc | — | — | — | Close modal | CLOSED | — | CLOSED | ACC002C_13 |
| closeModal | Đóng | SEC | Click ✕ | — | — | — | Close modal | CLOSED | — | CLOSED | ACC002C_22 |

**Enable rule (SDL R36):** `[PRI Xác nhận rút]` enabled khi `amount` valid + all bank fields filled (`errors.isEmpty`).
**Enable rule (SDL R26):** Destructive action gated — requires amount ≤ available balance + daily limit (validated before submit).

## §7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO — `WithdrawRequestVO` (ALGO-007 input)
```typescript
interface WithdrawRequestVO {
    accountId: string;
    amount: number;
    bankCode: string;
    bankAccountNumber: string;
    bankAccountName: string;
    reference: string;
}
```

### 7.2 Fee DTO — `FeeBreakdown` (ALGO-003 output)
```typescript
interface FeeBreakdown {
    amount: number;
    fee: number;
    netAmount: number;
}
```

### 7.3 Response DTO — `WithdrawResponseVO` (ALGO-007 output)
```typescript
interface WithdrawResponseVO {
    transactionId: string;
    accountId: string;
    amount: number;
    fee: number;
    netAmount: number;
    reference: string;
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
    availableBalance: number;
    processingTime: string;
    transactionDate: string;
}
```

### 7.4 API Endpoints
| Method | Resource | Purpose |
|--------|----------|---------|
| POST | `/api/accounts/:id/withdraw` | Execute withdrawal (ALGO-007) |

## §8. Empty / Error States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| IDLE | Modal opened | Form pre-filled with account info (ACC002C_1) | Form visible, fields editable |
| Validation error | Invalid amount/bank fields | Inline error below field (ACC002C_14/15/16/17/18) | Field highlighted, confirm disabled |
| PROCESSING | Click [PRI Xác nhận] | Spinner on button, "Đang xử lý..." (ACC002C_21) | Form locked, API in-flight |
| SUCCESS | API returns success | Success view: "Rút tiền thành công" (ACC002C_19) + details | Auto-dismiss → CLOSED |
| ERROR | API fails | Error toast: "Đã xảy ra lỗi khi rút tiền" (ACC002C_20) | Modal stays open, retry enabled |

> **Note:** Modal không có empty state (luôn có form fields). Fee computed live on amount change (INV-FEE-001).

## §9. State Machine

```
INITIAL ──(mount)──► LOADING ──(fetch account summary)──► LOADED ──(open modal)──► IDLE
    │                    │                                  │
    │                    │                                  ├─(validation error)──► IDLE
    │                    │                                  ├─(click Xác nhận)──► PROCESSING
    │                    │                                  └─(click Hủy/✕/Esc)──► CLOSED
    │                    │
    │                    └─(fetch error)──► ERROR ──(retry)──► LOADING
    │
    └─(not opened)─────────────────────────────────────────────► (never rendered)

IDLE ──(click Xác nhận)──► PROCESSING ──(API success)──► SUCCESS ──(auto-dismiss/confirm)──► CLOSED
    │                              │
    │                              └─(API fail)──► ERROR ──(fix/retry)──► IDLE
    │
    └─(validation error)──► IDLE (inline error)

SUCCESS ──(auto-dismiss/confirm)──► CLOSED
ERROR ──(fix input / retry)──► IDLE
CLOSED ──(parent clicks "Rút tiền")──► LOADING
```

**States:**
- `INITIAL`: Modal component mounted, not yet opened
- `LOADING`: Fetching account summary (pre-fill data)
- `LOADED`: Account summary received, modal ready to open
- `IDLE`: Modal opened, form visible, fields editable (may show inline validation errors)
- `PROCESSING`: Spinner on button, form locked, API in-flight
- `SUCCESS`: Success view with transaction details
- `ERROR`: Toast error / inline validation error with [Thử lại] button
- `CLOSED`: Modal not visible

**Transitions:**

| From | Event | To | Side Effects |
|------|-------|----|--------------|
| INITIAL | Component mount | LOADING | Fetch account summary for pre-fill |
| LOADING | Fetch success | LOADED | Store account summary |
| LOADING | Fetch error | ERROR | Show error, allow retry |
| LOADED | Parent opens modal | IDLE | Open modal, pre-fill form with account data |
| IDLE | Click [PRI Xác nhận] | PROCESSING | Validate, fire POST /api/accounts/:id/withdraw |
| IDLE | Click [PRI Xác nhận], invalid | IDLE | Show inline error, confirm disabled |
| IDLE | Click [Hủy] / ✕ / Esc | CLOSED | Close modal |
| PROCESSING | API success | SUCCESS | Show success state with transaction details |
| PROCESSING | API failure | ERROR | Show error toast, keep modal open |
| SUCCESS | Auto-dismiss / confirm | CLOSED | Close modal, refresh parent |
| ERROR | Fix input / retry | IDLE | Clear error, re-enable confirm |
| CLOSED | Parent clicks "Rút tiền" | LOADING | Re-fetch account summary |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 16 items, PASS ≥10).

**§10 items traced:**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | modalTitle | display | Modal title | — | — | IDLE |
| 2 | closeBtn | button [SEC] | Close modal | — | — | IDLE |
| 3 | sourceAccountDisplay | display | Source account | AccountSummary.accountNumber | — | IDLE |
| 4 | availableBalanceDisplay | display | Available balance | AccountSummary.availableBalance | — | IDLE |
| 5 | amountInput | input | Withdrawal amount | WithdrawRequestVO.amount | UC-ACC-002c | IDLE/Invalid |
| 6 | amountHint | hint | Withdrawal limit hint | — | — | IDLE |
| 7 | feeDisplay | display | Fee amount | FeeBreakdown.fee | — | IDLE |
| 8 | netAmountDisplay | display | Net amount | FeeBreakdown.netAmount | — | IDLE |
| 9 | bankCodeSelect | select | Destination bank | WithdrawRequestVO.bankCode | UC-ACC-002c | IDLE/Invalid |
| 10 | bankAccountNumberInput | input | Bank account number | WithdrawRequestVO.bankAccountNumber | UC-ACC-002c | IDLE/Invalid |
| 11 | bankAccountNameInput | input | Account holder name | WithdrawRequestVO.bankAccountName | UC-ACC-002c | IDLE/Invalid |
| 12 | processingTimeNote | display | Processing time info | — | — | IDLE |
| 13 | cancelBtn | button [SEC] | Cancel | — | — | IDLE |
| 14 | confirmBtn | button [PRI] | Confirm withdrawal | — | UC-ACC-002c | IDLE/PROCESSING |
| 15 | processingIndicator | spinner | Processing indicator | — | UC-ACC-002c | PROCESSING |
| 16 | successState | display | Success confirmation | WithdrawResponseVO | — | SUCCESS |
| 17 | errorState | display | Error message | — | UC-ACC-002c | ERROR |

**Total: 17 items. Target: ≥10. Status: PASS.**

## §11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 17 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-002c |
| 4 | §4 SDL Pattern Decision (SDL-G / T6) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-BODY / Z-DLG-CMD) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 5 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 36 keys `ACC002C_N` |
| 12 | §14 Links (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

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

**I18N status:** LEGACY dot-namespace registry (./i18n/vi.json + en.json, 35 keys). Numeric `ACC002C_{N}` migration PENDING per CAS002_19 — do not issue new keys in legacy format; new texts must be registered as `ACC002C_{N}` per G.1.

| Key | Vietnamese | English |
|-----|------------|---------|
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

**Enum labels (included in numeric sequence):**
- `TRANSACTION_STATUS.PENDING` → ACC002C_33: "Đang xử lý" / "Processing"
- `TRANSACTION_STATUS.PROCESSING` → ACC002C_34: "Đang xử lý" / "Processing"
- `TRANSACTION_STATUS.COMPLETED` → ACC002C_35: "Hoàn thành" / "Completed"
- `TRANSACTION_STATUS.FAILED` → ACC002C_36: "Thất bại" / "Failed"
- `TRANSACTION_STATUS.CANCELLED` → ACC002C_37: "Đã hủy" / "Cancelled"

**§13 total: 37 keys. Format: `ACC002C_{N}`. Status: PASS (legacy registry with migration note).**

## §14. Links

- Parent: [ACC-001a](../../001/a/SPEC.md) — Cash Flow List
- Parent: [ACC-002a](../a/SPEC.md) — Account Detail
- Domain Design: [domain/design.md](./domain/design.md)
- Entity Design: [entity/design.md](./entity/design.md)
- Algorithms: [domain/service/ALGO-003](../../a/domain/service/ALGO-003_calculate-withdrawal-fee.md), [domain/service/ALGO-006](../../a/domain/service/ALGO-006_validate-withdrawal.md), [domain/service/ALGO-007](../../a/domain/service/ALGO-007_execute-withdrawal.md)
- Use Case: [UC-ACC-007](../../a/domain/usecase/UC-ACC-007.md) (CreateTransaction)
- Related modal: [ACC-002b](../b/SPEC.md) — Deposit Modal
- SCREEN_DESIGN_LANGUAGE.md: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)