# ACC-002b — Nạp tiền (Modal)

|              |                                                           |
|--------------|-----------------------------------------------------------|
| **Loại**     | Modal (SDL-G — Setting Dialog)                           |
| **Phân hệ**  | ACC                                                       |
| **Parent**   | [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md) |
| **Menu**     | Accounts → Chi tiết → [PRI Nạp tiền]                      |
| **Priority** | P0                                                        |
| **Độ chín**  | A                                                         |
| **Pattern**  | SDL-G / T6 (set-modal) · FB-04 Transaction Entry           |
| **Bounded Context** | Account Management (Cash Flow & Liquidity)      |

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern SDL-G (Setting Dialog): `BODY → Fields → [PRI Xác nhận] [Cancel Hủy]`.

---

## §1 Mục đích

Modal nạp tiền vào tài khoản — cho phép người dùng nhập số tiền, chọn phương thức thanh toán, và xác nhận giao dịch nạp tiền. Hệ thống validate hạn mức hàng ngày (mặc định 500 triệu VND), tạo transaction với reference tự động (format: NAP_YYYYMMDD_XXXX), cập nhật số dư khả dụng và emit domain event `CashDeposited`. Modal được mở từ ACC-001 (danh sách dòng tiền) hoặc ACC-002a (chi tiết tài khoản) khi click nút [PRI Nạp tiền].

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **nạp tiền vào tài khoản qua chuyển khoản ngân hàng**, để **bổ sung vốn đầu tư** với reference tự động để hệ thống xử lý tự động.

> Là **nhà đầu tư**, tôi muốn **thấy hạn mức nạp tiền hàng ngày và số dư khả dụng**, để **biết được có thể nạp bao nhiêu**.

> Là **CFO**, tôi muốn **nạp tiền qua thẻ** (nếu được bật), để **có thêm phương thức nạp tiền nhanh**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor` / `Analyst` / `CFO`
- Tài khoản đích tồn tại và đang hoạt động
- Số dư tài khoản thỏa mãn điều kiện nạp tiền

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: ACC-001a, ACC-002a |
| **Điều hướng (Navigation)** | Entry points: ACC-001 [Nạp tiền] click, ACC-002a [PRI Nạp tiền] click |
| **Ngữ cảnh (Context Contract)** | `inherits`: accountId, companyId, periodId, availableBalance, dailyDepositLimit<br>`requiredParams`: `accountId` (UUID)<br>`restoreOnBack`: true — khôi phục form values nếu validation error |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| ACC-001 | Click "Nạp tiền" | ACC-002b |
| ACC-002a | Click [PRI Nạp tiền] | ACC-002b |
| Deep-link | N/A (triggered by parent) | ACC-002b |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Pattern:** SDL-G / T6 — Setting Dialog (set-modal) · **FB-04 Transaction Entry**
- **Type:** T6
- **Primary Task:** Nhập số tiền nạp, chọn phương thức thanh toán, xác nhận nạp tiền
- **Why this pattern:** Task là form nhập đơn giản (modal) với 3 trường chính (số tiền, phương thức, reference) + panel thông tin ngân hàng + 2 nút hành động — khớp SDL-G: Z-DLG-BODY cho form fields, Z-DLG-CMD cho [PRI] [SEC]. **FB-04 zone mapping:** Z-DLG-BODY = form fields (amount, payment method, reference) + bank info panel; Z-DLG-CMD = confirm/cancel actions.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-DLG-BODY | Upper | Title + Account display + Amount input + Payment method + Reference + Bank info panel | R15 |
| Z-DLG-CMD | Bottom | [Hủy] [PRI Xác nhận nạp] | R16 |

### 4.3 ASCII Wireframe

```
┌─ Z-DLG-BODY ─────────────────────────────────────────────────────────┐
│ Nạp tiền                                                              │
│                                                                     │
│ Tài khoản (nhận)                                                    │
│ [1234567890 - VietinBank          ]                                │
│                                                                     │
│ Số tiền nạp *                                                        │
│ [đ ____________________]   [hint: Tối thiểu 10.000 đ • Tối đa 500.000.000 đ/ngày]     │
│                                                                     │
│ Phương thức thanh toán *                                             │
│ [Chuyển khoản ngân hàng    ▼]                                       │
│                                                                     │
│ Nội dung chuyển khoản (tự động tạo)                                  │
│ NAP_20261009_1234                            [Copy]               │
│                                                                     │
│ ─────────────────────────────────────────────────────────────────── │
│ Thông tin chuyển khoản:                                            │
│   Ngân hàng: VietinBank                    [Copy]                  │
│   STK: 1234567890                        [Copy]                  │
│   Nội dung: NAP_20261009_1234           [Copy]                  │
│                                                                     │
│ ⚠ Lưu ý: Vui lòng ghi đúng nội dung để hệ thống tự động xử lý.    │
├─ Z-DLG-CMD ─────────────────────────────────────────────────────────┤
│ [Hủy]  [PRI Xác nhận nạp]                                          │
└─────────────────────────────────────────────────────────────────────┘
```

**Validation Error State (inline):**
```
Số tiền nạp *                                                        
[đ ____________________] ❌ Số tiền phải lớn hơn 0                    
[hint: Tối thiểu 10.000 đ • Tối đa 500.000.000 đ/ngày]              
```

**Error State (API failure - toast + inline):**
```
┌─ Toast ────────────────────────────────────────────────────────────┐
│ ⚠ Đã xảy ra lỗi khi nạp tiền.  [Thử lại]                           │
└────────────────────────────────────────────────────────────────────┘
```

**Success State (user must dismiss):**
```
┌─ Z-DLG-BODY ─────────────────────────────────────────────────────────┐
│ ✅ Nạp tiền thành công                                               │
│                                                                     │
│ Mã giao dịch: TXN_20261009_ABCD                                     │
│ Số tiền: 10.000.000 đ                                               │
│ Phí: 0 đ                                                            │
│ Số dư mới: 150.000.000 đ                                           │
│ Thời gian: 2026-10-09 14:30:25                                      │
│                                                                     │
├─ Z-DLG-CMD ─────────────────────────────────────────────────────────┤
│ [PRI Đóng]                                                          │
└─────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| modalTitle | Z-DLG-BODY | display | ✓ | M | always |
| accountDisplay | Z-DLG-BODY | display | — | M | always |
| amountInput | Z-DLG-BODY | [______] | ✓ | M | IDLE |
| amountHint | Z-DLG-BODY | hint | — | M | always |
| amountError | Z-DLG-BODY | inline error | — | M | Validation fail |
| paymentMethodSelect | Z-DLG-BODY | [▼____] | ✓ | M | IDLE |
| referenceDisplay | Z-DLG-BODY | display (mono) | — | M | always |
| referenceCopyBtn | Z-DLG-BODY | [SEC] | — | S | always |
| bankInfoPanel | Z-DLG-BODY | panel | — | L | always |
| bankNameCopyBtn | Z-DLG-BODY | [SEC] | — | S | always |
| accountNumberCopyBtn | Z-DLG-BODY | [SEC] | — | S | always |
| referenceCopyBtn2 | Z-DLG-BODY | [SEC] | — | S | always |
| noteText | Z-DLG-BODY | display | — | M | always |
| cancelBtn | Z-DLG-CMD | [SEC] | ✓ | S | always |
| confirmBtn | Z-DLG-CMD | [PRI] | ✓ | S | amount valid + paymentMethod selected |
| successState | Z-DLG-BODY | display | — | L | SUCCESS |
| successCloseBtn | Z-DLG-CMD | [PRI] | — | S | SUCCESS |
| errorToast | Z-DLG-BODY | toast | — | L | ERROR |
| errorRetryBtn | errorToast | [SEC] | — | S | ERROR |

> **Rationale (SDL R10/R34):** Amount input dùng `[______]` (MEDIUM) vì số tiền VND có thể lớn (hàng trăm triệu). Reference display là read-only mono text, không phải input. Success state có nút [Đóng] duy nhất (PRI) - user tự quyết định khi đóng (không auto-dismiss), tuân thủ R34 (Setting dialog: BODY → Fields → [PRI Save] [Cancel]). Error toast có nút [Thử lại] để retry mà không đóng modal.

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| amountInput | change | validate | INV-DEP-001, INV-DEP-002 | IDLE (valid/invalid) | ACC002B_13/14 |
| paymentMethodSelect | change | validate | INV-DEP-003 | IDLE (valid/invalid) | ACC002B_15 |
| referenceCopyBtn | click | clipboard | — | IDLE | — |
| bankNameCopyBtn | click | clipboard | — | IDLE | — |
| accountNumberCopyBtn | click | clipboard | — | IDLE | — |
| referenceCopyBtn2 | click | clipboard | — | IDLE | — |
| confirmBtn | click | POST /api/accounts/:id/deposit | ALGO-005 executeDeposit | PROCESSING → SUCCESS/ERROR | ACC002B_18/16/17 |
| cancelBtn | click | close modal | — | CLOSED | — |
| successCloseBtn | click | close modal | — | CLOSED | — |
| errorRetryBtn | click | POST /api/accounts/:id/deposit | ALGO-005 executeDeposit | PROCESSING → SUCCESS/ERROR | ACC002B_18/16/17 |

### 4.6 Exceptions

Không có exception — pattern SDL-G/T6 chuẩn.

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Account display (read-only) | ALGO-011 | `AccountSummary.accountNumber` |
| Amount input | ALGO-004 | `DepositRequestVO.amount` (+ INV-DEP-001, INV-DEP-002) |
| Payment method select | ALGO-004 | `DepositRequestVO.paymentMethod` (+ INV-DEP-003) |
| Reference display | ALGO-005 | `DepositRequestVO.reference` |
| Bank transfer info panel | ALGO-005 | `AccountSummary.bankName`, `AccountSummary.accountNumber` |
| Confirm button | ALGO-005 | `executeDeposit → DepositResponseVO` |
| Cancel button | — | — (close modal) |

---

## §5 Trường & control

| Mã | Nhãn UI | Kiểu control | Bắt buộc | Width | Nguồn DTO | Use Case |
|----|---------|--------------|----------|-------|-----------|----------|
| accountId | Tài khoản | Display (read-only) | — | M | `Account.accountNumber` | — |
| amount | Số tiền nạp | Input (VND format) | ✓ | M | `DepositRequestVO.amount` | UC-ACC-002b |
| paymentMethod | Phương thức TT | Select | ✓ | M | `DepositRequestVO.paymentMethod` | UC-ACC-002b |
| reference | Nội dung CK | Display (auto-copy, mono) | — | M | `DepositRequestVO.reference` | — |
| bankInfo | Thông tin CK | Display panel | — | L | `AccountSummary` | — |

### 5.1 Enum — PaymentMethod

| Value | Label VN | Label EN | Notes |
|-------|----------|----------|-------|
| `BANK_TRANSFER` | Chuyển khoản ngân hàng | Bank Transfer | Default, always available |
| `CARD` | Thẻ | Card | Conditional (feature flag) |

### 5.2 Enum — TransactionStatus

| Value | Label VN | Label EN | Notes |
|-------|----------|----------|-------|
| `PENDING` | Đang xử lý | Pending | Initial state |
| `PROCESSING` | Đang xử lý | Processing | API in-flight |
| `COMPLETED` | Hoàn thành | Completed | Success |
| `FAILED` | Thất bại | Failed | Error |

### 5.3 Enum — TransactionType

| Value | Label VN | Label EN | Notes |
|-------|----------|----------|-------|
| `DEPOSIT` | Nạp tiền | Deposit | Cash inflow |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| confirmDeposit | Xác nhận nạp | PRI | Click | UC-ACC-002b | DepositRequestVO | amount > 0, ≤ daily limit, paymentMethod selected | Execute deposit, create transaction | SUCCESS state | ERROR state | PROCESSING→SUCCESS/ERROR | ACC002B_11 |
| cancel | Hủy | SEC | Click / Esc | — | — | — | Close modal | CLOSED | — | CLOSED | ACC002B_12 |
| copyReference | Copy reference | SEC | Click | — | — | — | Copy to clipboard | — | — | IDLE | ACC002B_27 |
| copyBankInfo | Copy bank info | SEC | Click | — | — | — | Copy to clipboard | — | — | IDLE | ACC002B_27 |
| closeModal | Đóng | SEC | Click ✕ | — | — | — | Close modal | CLOSED | — | CLOSED | ACC002B_19 |

**Enable rule (SDL R36):** `[PRI Xác nhận]` enabled khi `amount` valid + `paymentMethod` selected (`errors.isEmpty`).

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO — `DepositRequestVO` (ALGO-005 input)

```typescript
interface DepositRequestVO {
    accountId: string;
    amount: number;
    paymentMethod: 'BANK_TRANSFER' | 'CARD';
    reference: string;
}
```

### 7.2 Response DTO — `DepositResponseVO` (ALGO-005 output)

```typescript
interface DepositResponseVO {
    transactionId: string;
    accountId: string;
    amount: number;
    fee: number;
    netAmount: number;
    reference: string;
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
    availableBalance: number;
    transactionDate: string;
}
```

### 7.3 Shared Types

```typescript
interface AccountSummary {
    accountNumber: string;
    bankName: string;
    bankAccountName: string;
    availableBalance: number;
    pendingBalance: number;
    totalBalance: number;
    dailyDepositLimit: number;
    todayDepositAmount: number;
}
```

### 7.4 API Endpoints

| Method | Resource | Purpose |
|--------|----------|---------|
| POST | `/api/accounts/:id/deposit` | Execute deposit (ALGO-005) |

---

## §8 Empty / Error States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| IDLE | Modal opened | Form pre-filled with account info (ACC002B_1) | Form visible, fields editable |
| VALIDATION_ERROR | Invalid amount/method | Inline error below field (ACC002B_13/14/15) | Field highlighted, confirm disabled |
| PROCESSING | Click [PRI Xác nhận] | Spinner on button, "Đang xử lý..." (ACC002B_18) | Form locked, API in-flight |
| SUCCESS | API returns success | Success view with transaction details (ACC002B_16) | [Đóng] button (PRI), user must dismiss |
| ERROR | API fails | Toast: "Đã xảy ra lỗi khi nạp tiền" (ACC002B_17) + [Thử lại] | Modal stays open, retry via toast button |

> **Note:** Modal không có empty state (luôn có form fields). Error state = inline validation errors + toast with retry. Success state KHÔNG auto-dismiss (accessibility) - user click [Đóng] để đóng modal.

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: fetch account summary OK
    LOADING --> ERROR: fetch error
    LOADED --> IDLE: open modal
    IDLE --> PROCESSING: click [PRI Xác nhận], valid
    IDLE --> IDLE: validation error (inline)
    IDLE --> CLOSED: click [Hủy] / Esc
    PROCESSING --> SUCCESS: API success
    PROCESSING --> ERROR: API failure
    SUCCESS --> CLOSED: click [Đóng]
    ERROR --> PROCESSING: click [Thử lại]
    ERROR --> IDLE: fix input / close toast
    CLOSED --> LOADING: parent clicks "Nạp tiền"
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Modal component mounted, not yet opened
- `LOADING`: Fetching account summary (pre-fill data)
- `LOADED`: Account summary received, modal ready to open
- `IDLE`: Modal opened, form visible, fields editable (may show inline validation errors)
- `PROCESSING`: Spinner on button, form locked, API in-flight
- `SUCCESS`: Success view with transaction details, [Đóng] button
- `ERROR`: Toast error with [Thử lại] button (not a separate modal state)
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
| 3 | §36A Use Case column filled | PASS | UC-ACC-002b |
| 4 | §4 SDL Pattern Decision (SDL-G / T6) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-BODY / Z-DLG-CMD) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 9 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 32 keys `ACC002B_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| CF | Cash Inflow (Deposit) | `availableBalance + amount` | ALGO-005 | amountInput → availableBalance |
| CF | Cash Flow Classification | Deposit = cash inflow (Operating/CF) | Damodaran BC-08 | paymentMethodSelect |
| CF | Transaction Type | DEPOSIT (cash inflow) | ALGO-005 | modalTitle, referenceDisplay |
| CF | Daily Limit Enforcement | `dailyDepositLimit - todayDepositAmount` | ALGO-004 (INV-DEP-002) | amountInput (limit hint) |
| LIQ | Available Balance | Cash available after pending deductions | ALGO-001/ALGO-002 (ACC-002a) | accountDisplay |
| LIQ | Balance Consistency | `availableBalance + pendingBalance = totalBalance` | ALGO-001 | accountDisplay |
| LIQ | Net Cash Flow | Inflow - Outflow | Damodaran BC-08 | successState (balance update) |
| CF | Free Cash Flow impact | Deposit increases FCF | Damodaran BC-09 | successState |
| CF | Reference Convention | NAP_{date}_{rand4} | ALGO-005 (INV-DEP-003) | referenceDisplay |

> **Note:** ACC-002b maps to Damodaran Cash Flow (BC-08: cash flow statement classification — deposit = inflow) and Liquidity (BC-10: available balance). Daily deposit limit (INV-DEP-002) is a risk control, not a Damodaran standard concept.

---

## §13 I18N keys

> **Namespace:** SPEC và runtime dùng prefix `ACC002B_N` (screen ID = `ACC002B`).
> Validator `.claude/skills/uk-design/scripts/validate_spec_structure.py` đọc prefix từ cấu trúc thư mục SPEC.
>
> **Parity:** vi/en = 32/32. Giá trị dưới đây lấy trực tiếp từ runtime `.claude/screens/prototype/src/views/acc/002/b/acc002b.vm.ts`.

```json
{
  "ACC002B_1": "Nạp tiền",
  "ACC002B_2": "Tài khoản",
  "ACC002B_3": "Số tài khoản",
  "ACC002B_4": "Số tiền nạp",
  "ACC002B_5": "Phương thức thanh toán",
  "ACC002B_6": "Nội dung chuyển khoản",
  "ACC002B_7": "Thông tin chuyển khoản",
  "ACC002B_8": "Ngân hàng",
  "ACC002B_9": "Số tài khoản",
  "ACC002B_10": "Nội dung",
  "ACC002B_11": "Xác nhận nạp",
  "ACC002B_12": "Hủy",
  "ACC002B_13": "Số tiền phải lớn hơn 0",
  "ACC002B_14": "Số tiền vượt quá hạn mức",
  "ACC002B_15": "Vui lòng chọn phương thức",
  "ACC002B_16": "Nạp tiền thành công",
  "ACC002B_17": "Đã xảy ra lỗi khi nạp tiền",
  "ACC002B_18": "Đang xử lý...",
  "ACC002B_19": "Đóng",
  "ACC002B_20": "Số dư khả dụng",
  "ACC002B_21": "Nạp tối thiểu",
  "ACC002B_22": "Nạp tối đa",
  "ACC002B_23": "Đang xác thực...",
  "ACC002B_24": "Tài khoản nhận",
  "ACC002B_25": "Lưu ý",
  "ACC002B_26": "Vui lòng ghi đúng nội dung chuyển khoản để hệ thống tự động xử lý.",
  "ACC002B_27": "Copy",
  "ACC002B_28": "Số dư sau nạp",
  "ACC002B_29": "Mã giao dịch",
  "ACC002B_30": "Ngày giờ",
  "ACC002B_31": "Chuyển khoản ngân hàng",
  "ACC002B_32": "Thẻ"
}
```

**§13 total: 32 keys. Format: `ACC002B_N`. vi/en parity: OK (32/32). Status: PASS.**

## §14 Liên kết

- **Parent**: [ACC-001a](../../001/a/SPEC.md) — Cash Flow List
- **Parent**: [ACC-002a](../a/SPEC.md) — Account Detail
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **Algorithms**: [domain/service/ALGO-004](../../a/domain/service/ALGO-004_validate-deposit.md), [domain/service/ALGO-005](../../a/domain/service/ALGO-005_execute-deposit.md)
- **Use Case**: [UC-ACC-007](../../a/domain/usecase/UC-ACC-007.md) (CreateTransaction)
- **Related modal**: [ACC-002c](../c/SPEC.md) — Withdraw Modal
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)
- **Business Pattern**: [FB-04 Transaction Entry Pattern](../FINANCIAL_PATTERN_CATALOG.md#fb-04)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| ACC-001a | Parent (hierarchy) | inherits: accountId, companyId, periodId, availableBalance, dailyDepositLimit; requiredParams: accountId; restoreOnBack: true |
| ACC-002a | Parent (hierarchy) | inherits: accountId, companyId, periodId, availableBalance, dailyDepositLimit; requiredParams: accountId; restoreOnBack: true |
| ACC-002c | Cross-link (modal) | inherits: accountId, companyId; requiredParams: accountId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Open from ACC-001/ACC-002a

```
Given: User click [Nạp tiền] trên ACC-001 hoặc [PRI Nạp tiền] trên ACC-002a
When:  Mở ACC-002b modal
Then:  Form pre-fill accountDisplay, reference auto-generated (NAP_YYYYMMDD_XXXX)
And:   Amount input empty, paymentMethod = BANK_TRANSFER default
```

#### AC-2: Validation

```
Given: User nhập amount = 0 hoặc > dailyLimit
When:  Input change
Then:  Inline error hiển thị (ACC002B_13/14)
And:   [PRI Xác nhận nạp] disabled
```

#### AC-3: Successful deposit

```
Given: User nhập amount hợp lệ, chọn paymentMethod
When:  Click [PRI Xác nhận nạp]
Then:  PROCESSING state → API call
And:   SUCCESS state hiển thị transactionId, amount, fee, new balance
And:   User click [Đóng] → modal close, parent refresh
```

#### AC-4: Error handling

```
Given: API deposit failed
When:  State = ERROR
Then:  Toast error + [Thử lại]
And:   Click [Thử lại] → PROCESSING → SUCCESS/ERROR
```

#### AC-5: Copy functionality

```
Given: User click [Copy] trên reference/bank info
When:  Clipboard copy
Then:  Toast "Đã copy"
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```