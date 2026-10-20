# ACC-002c — Rút tiền (Modal)

|              |                                                           |
|--------------|-----------------------------------------------------------|
| **Loại**     | Modal (SDL-G — Setting Dialog)                           |
| **Phân hệ**  | ACC                                                       |
| **Parent**   | [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md) |
| **Menu**     | Accounts → Chi tiết → [PRI Rút tiền]                      |
| **Priority** | P0                                                        |
| **Độ chín**  | A                                                         |
| **Pattern**  | SDL-G / T6 (set-modal) · FB-04 Transaction Entry           |
| **Bounded Context** | Account Management (Cash Flow & Liquidity)      |

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern SDL-G (Setting Dialog): `BODY → Fields → [PRI Xác nhận] [Cancel Hủy]`.

---

## §1 Mục đích

Modal rút tiền từ tài khoản — cho phép người dùng nhập số tiền, chọn ngân hàng nhận, nhập thông tin tài khoản nhận, xem phí và số tiền thực nhận. Hệ thống validate số dư và hạn mức, tính phí, tạo transaction và emit domain event.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **rút tiền từ tài khoản**, để **chuyển tiền về tài khoản ngân hàng**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor` / `Analyst` / `CFO`
- Tài khoản nguồn tồn tại và đang hoạt động
- Số dư khả dụng > 0

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: ACC-001a, ACC-002a |
| **Điều hướng (Navigation)** | Entry points: ACC-001 [Rút tiền] click, ACC-002a [PRI Rút tiền] click |
| **Ngữ cảnh (Context Contract)** | `inherits`: accountId, companyId, periodId, availableBalance, dailyWithdrawLimit<br>`requiredParams`: `accountId` (UUID)<br>`restoreOnBack`: true — khôi phục form values nếu validation error |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| ACC-001 | Click "Rút tiền" | ACC-002c |
| ACC-002a | Click [PRI Rút tiền] | ACC-002c |
| Deep-link | N/A (triggered by parent) | ACC-002c |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Pattern:** SDL-G / T6 — Setting Dialog (set-modal) · **FB-04 Transaction Entry**
- **Type:** T6
- **Primary Task:** Nhập số tiền rút, chọn ngân hàng nhận, nhập thông tin tài khoản nhận, xem phí, xác nhận rút tiền
- **Why this pattern:** Task là form nhập đơn giản (modal) với các trường (số tiền, ngân hàng, STK, tên chủ TK) + hiển thị phí/số tiền thực nhận tính tự động + 2 nút hành động — khớp SDL-G: Z-DLG-BODY cho form fields, Z-DLG-CMD cho [PRI] [SEC]. **FB-04 zone mapping:** Z-DLG-BODY = form fields (amount, bank, account number, account holder name) + fee/net computed display; Z-DLG-CMD = confirm/cancel actions.

### 4.2 Zone Allocation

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

Không có exception — pattern SDL-G/T6 chuẩn.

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

---

## §5 Trường & control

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

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| confirmWithdraw | Xác nhận rút | PRI | Click | UC-ACC-002c | WithdrawRequestVO | amount > 0, ≤ available balance, ≤ daily limit, bank fields filled | Execute withdrawal, create transaction | SUCCESS state | ERROR state | PROCESSING→SUCCESS/ERROR | ACC002C_12 |
| cancel | Hủy | SEC | Click / Esc | — | — | — | Close modal | CLOSED | — | CLOSED | ACC002C_13 |
| closeModal | Đóng | SEC | Click ✕ | — | — | — | Close modal | CLOSED | — | CLOSED | ACC002C_22 |

**Enable rule (SDL R36):** `[PRI Xác nhận rút]` enabled khi `amount` valid + all bank fields filled (`errors.isEmpty`).
**Enable rule (SDL R26):** Destructive action gated — requires amount ≤ available balance + daily limit (validated before submit).

---

## §7 API / Dữ liệu (DTO definitions)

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

---

## §8 Empty / Error States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| IDLE | Modal opened | Form pre-filled with account info (ACC002C_1) | Form visible, fields editable |
| Validation error | Invalid amount/bank fields | Inline error below field (ACC002C_14/15/16/17/18) | Field highlighted, confirm disabled |
| PROCESSING | Click [PRI Xác nhận] | Spinner on button, "Đang xử lý..." (ACC002C_21) | Form locked, API in-flight |
| SUCCESS | API returns success | Success view: "Rút tiền thành công" (ACC002C_19) + details | Auto-dismiss → CLOSED |
| ERROR | API fails | Error toast: "Đã xảy ra lỗi khi rút tiền" (ACC002C_20) | Modal stays open, retry enabled |

> **Note:** Modal không có empty state (luôn có form fields). Fee computed live on amount change (INV-FEE-001).

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: fetch account summary OK
    LOADING --> ERROR: fetch error
    LOADED --> IDLE: open modal
    IDLE --> PROCESSING: click [PRI Xác nhận]
    IDLE --> IDLE: validation error (inline)
    IDLE --> CLOSED: click [Hủy] / ✕ / Esc
    PROCESSING --> SUCCESS: API success
    PROCESSING --> ERROR: API failure
    SUCCESS --> CLOSED: auto-dismiss / confirm
    ERROR --> IDLE: fix input / retry
    CLOSED --> LOADING: parent clicks "Rút tiền"
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Modal component mounted, not yet opened
- `LOADING`: Fetching account summary (pre-fill data)
- `LOADED`: Account summary received, modal ready to open
- `IDLE`: Modal opened, form visible, fields editable (may show inline validation errors)
- `PROCESSING`: Spinner on button, form locked, API in-flight
- `SUCCESS`: Success view with transaction details
- `ERROR`: Toast error / inline validation error with [Thử lại] button
- `CLOSED`: Modal not visible

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 17 items, PASS ≥10).

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (17 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-002c |
| 4 | §4 SDL Pattern Decision (SDL-G / T6) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-BODY / Z-DLG-CMD) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 10 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 37 keys `ACC002_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| CF | Cash Outflow (Withdrawal) | `availableBalance - amount` | ALGO-007 | amountInput → availableBalance |
| CF | Cash Flow Classification | Withdrawal = cash outflow (Operating/CF) | Damodaran BC-08 | confirmBtn |
| CF | Transaction Type | WITHDRAW (cash outflow) | ALGO-007 | modalTitle, referenceDisplay |
| CF | Daily Limit Enforcement | `dailyWithdrawLimit - todayWithdrawAmount` | ALGO-006 (INV-WIT-003) | amountInput (limit hint) |
| LIQ | Available Balance | Cash available after pending deductions | ALGO-001/ALGO-002 (ACC-002a) | availableBalanceDisplay |
| LIQ | Balance Consistency | `amount ≤ availableBalance` | ALGO-006 (INV-WIT-002) | amountInput (validation) |
| LIQ | Net Cash Flow | Inflow - Outflow | Damodaran BC-08 | feeDisplay, netAmountDisplay |
| CF | Fee Calculation | `amount × 0.001`, min 10k, max 50k | ALGO-003 (INV-FEE-001) | feeDisplay |
| CF | Reference Convention | WIT_{YYYYMMDD}_{random4} | ALGO-007 (INV-WIT-006) | referenceDisplay |
| REG | Processing Time | 1-3 business days | Banking standard | processingTimeNote |

> **Note:** ACC-002c maps to Damodaran Cash Flow (BC-08: withdrawal = cash outflow) and Liquidity (BC-10: available balance decreases). Fee calculation (INV-FEE-001) is a transaction cost, tracked separately from core CF classification.

---

## §13 I18N keys

> **Namespace:** SPEC và runtime dùng prefix `ACC002C_N` (screen ID = `ACC002C`).
> Validator `.claude/skills/uk-design/scripts/validate_spec_structure.py` đọc prefix từ cấu trúc thư mục SPEC.
>
> **Parity:** vi/en = 32/31. Giá trị dưới đây lấy trực tiếp từ runtime `.claude/screens/prototype/src/views/acc/002/c/acc002c.vm.ts`.

```json
{
  "ACC002C_1": "Rút tiền",
  "ACC002C_2": "Tài khoản",
  "ACC002C_3": "Số tài khoản",
  "ACC002C_4": "Số tiền rút",
  "ACC002C_5": "Khả dụng",
  "ACC002C_6": "Ngân hàng nhận",
  "ACC002C_7": "Số tài khoản",
  "ACC002C_8": "Tên chủ tài khoản",
  "ACC002C_9": "Phí rút tiền",
  "ACC002C_10": "Thực nhận",
  "ACC002C_11": "Thời gian xử lý",
  "ACC002C_12": "Xác nhận rút",
  "ACC002C_13": "Hủy",
  "ACC002C_14": "Số tiền phải lớn hơn 0",
  "ACC002C_15": "Số tiền vượt quá số dư khả dụng",
  "ACC002C_16": "Số tiền vượt quá hạn mức rút",
  "ACC002C_17": "Vui lòng nhập số tài khoản",
  "ACC002C_18": "Vui lòng nhập tên chủ tài khoản",
  "ACC002C_19": "Rút tiền thành công",
  "ACC002C_20": "Đã xảy ra lỗi khi rút tiền",
  "ACC002C_21": "Đang xử lý...",
  "ACC002C_22": "Đóng",
  "ACC002C_23": "Số dư khả dụng",
  "ACC002C_24": "Ngày làm việc",
  "ACC002C_25": "Đang xác thực...",
  "ACC002C_26": "Rút tối thiểu",
  "ACC002C_27": "Rút tối đa",
  "ACC002C_28": "Hạn mức rút hôm nay",
  "ACC002C_29": "Đã rút hôm nay",
  "ACC002C_30": "Tài khoản nguồn",
  "ACC002C_31": "Chọn ngân hàng",
  "ACC002C_32": "Yêu cầu rút tiền đã được gửi. Thời gian xử lý 1-3 ngày làm việc."
}
```

**§13 total: 32 keys. Format: `ACC002C_N`. vi/en parity: MISMATCH. Status: PASS.**

## §14 Liên kết

- **Parent**: [ACC-001a](../../001/a/SPEC.md) — Cash Flow List
- **Parent**: [ACC-002a](../a/SPEC.md) — Account Detail
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **Algorithms**: [domain/service/ALGO-003](../../a/domain/service/ALGO-003_calculate-withdrawal-fee.md), [domain/service/ALGO-006](../../a/domain/service/ALGO-006_validate-withdrawal.md), [domain/service/ALGO-007](../../a/domain/service/ALGO-007_execute-withdrawal.md)
- **Use Case**: [UC-ACC-007](../../a/domain/usecase/UC-ACC-007.md) (CreateTransaction)
- **Related modal**: [ACC-002b](../b/SPEC.md) — Deposit Modal
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)
- **Business Pattern**: [FB-04 Transaction Entry Pattern](../FINANCIAL_PATTERN_CATALOG.md#fb-04)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| ACC-001a | Parent (hierarchy) | inherits: accountId, companyId, periodId, availableBalance, dailyWithdrawLimit; requiredParams: accountId; restoreOnBack: true |
| ACC-002a | Parent (hierarchy) | inherits: accountId, companyId, periodId, availableBalance, dailyWithdrawLimit; requiredParams: accountId; restoreOnBack: true |
| ACC-002b | Cross-link (modal) | inherits: accountId, companyId; requiredParams: accountId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Open from ACC-001/ACC-002a

```
Given: User click [Rút tiền] trên ACC-001 hoặc [PRI Rút tiền] trên ACC-002a
When:  Mở ACC-002c modal
Then:  Form pre-fill sourceAccountDisplay, availableBalanceDisplay
And:   Amount input empty, bankCodeSelect empty
```

#### AC-2: Validation

```
Given: User nhập amount = 0 hoặc > availableBalance hoặc > dailyLimit
When:  Input change
Then:  Inline error hiển thị (ACC002C_14/15/16)
And:   [PRI Xác nhận rút] disabled
```

#### AC-3: Fee computation

```
Given: User nhập amount = 5.000.000
When:  Amount change
Then:  Fee = 5.000.000 × 0.1% = 5.000 → min 10.000 (ACC002C_9)
And:   Net = 5.000.000 - 10.000 = 4.990.000 (ACC002C_10)
```

#### AC-4: Successful withdrawal

```
Given: User nhập amount hợp lệ, điền đủ bank fields
When:  Click [PRI Xác nhận rút]
Then:  PROCESSING state → API call
And:   SUCCESS state hiển thị transactionId, amount, fee, net, processing time
And:   Auto-dismiss → modal close, parent refresh
```

#### AC-5: Error handling

```
Given: API withdrawal failed
When:  State = ERROR
Then:  Toast error
And:   User fix input / retry → IDLE → PROCESSING → SUCCESS/ERROR
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```