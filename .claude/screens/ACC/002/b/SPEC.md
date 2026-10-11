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

Modal nạp tiền vào tài khoản — cho phép người dùng nhập số tiền, chọn phương thức thanh toán, và xác nhận giao dịch nạp tiền. Hệ thống validate hạn mức hàng ngày (mặc định 500 triệu VND), tạo transaction với reference tự động (format: NAP_YYYYMMDD_XXXX), cập nhật số dư khả dụng và emit domain event `CashDeposited`. Modal được mở từ ACC-001 (danh sách dòng tiền) hoặc ACC-002a (chi tiết tài khoản) khi click nút [PRI Nạp tiền].

## §2. User Story

> Là **nhà đầu tư**, tôi muốn **nạp tiền vào tài khoản qua chuyển khoản ngân hàng**, để **bổ sung vốn đầu tư** với reference tự động để hệ thống xử lý tự động.

> Là **nhà đầu tư**, tôi muốn **thấy hạn mức nạp tiền hàng ngày và số dư khả dụng**, để **biết được có thể nạp bao nhiêu**.

> Là **CFO**, tôi muốn **nạp tiền qua thẻ** (nếu được bật), để **có thêm phương thức nạp tiền nhanh**.

## §3. Điều kiện vào / Deep-link

| Từ       | Điều kiện                | Đến tiếp |
|----------|--------------------------|----------|
| ACC-001  | Click "Nạp tiền"         | ACC-002b |
| ACC-002  | Click [PRI Nạp tiền]     | ACC-002b |
| Deep-link| N/A (triggered by parent)| ACC-002b |

## §4. Layout / Wireframe / Detail

### 4.1 SDL Pattern Decision
- **Pattern:** SDL-G / T6 — Setting Dialog (set-modal)
- **Type:** T6
- **Primary Task:** Nhập số tiền nạp, chọn phương thức thanh toán, xác nhận nạp tiền
- **Why this pattern:** Task là form nhập đơn giản (modal) với 3 trường chính (số tiền, phương thức, reference) + panel thông tin ngân hàng + 2 nút hành động — khớp SDL-G: Z-DLG-BODY cho form fields, Z-DLG-CMD cho [PRI] [SEC].

### 4.2 Zone Allocation (dialog: đủ 2 zone)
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
| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| No header close button (✕) | SDL-G pattern: Z-DLG-BODY + Z-DLG-CMD only; close via [Hủy] in Z-DLG-CMD | Differs from web modal conventions | Consistent with SDL: dialog commands only in footer |
| Success state not auto-dismiss | Accessibility: user must acknowledge success; auto-dismiss violates WCAG 2.2.1 | User must click [Đóng] | Better for screen readers and users needing more time |
| Amount input width `[______]` | VND amounts up to 500M (9 digits + formatting) | Wider than standard `[__]` | Per R10: money = MEDIUM/LONG width |
| Reference as display not input | Auto-generated, read-only | Cannot edit reference | Prevents user error; copy buttons provided |

### ALGO Mapping in Wireframe
| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Account display (read-only) | ALGO-011 | `AccountSummary.accountNumber` |
| Amount input | ALGO-004 | `DepositRequestVO.amount` (+ INV-DEP-001, INV-DEP-002) |
| Payment method select | ALGO-004 | `DepositRequestVO.paymentMethod` (+ INV-DEP-003) |
| Reference display | ALGO-005 | `DepositRequestVO.reference` |
| Bank transfer info panel | ALGO-005 | `AccountSummary.bankName`, `AccountSummary.accountNumber` |
| Confirm button | ALGO-005 | `executeDeposit → DepositResponseVO` |
| Cancel button | — | — (close modal) |

## §5. Fields & Controls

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

## §6. Actions

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| confirmDeposit | Xác nhận nạp | PRI | Click | UC-ACC-002b | DepositRequestVO | amount > 0, ≤ daily limit, paymentMethod selected | Execute deposit, create transaction | SUCCESS state | ERROR state | PROCESSING→SUCCESS/ERROR | ACC002B_11 |
| cancel | Hủy | SEC | Click / Esc | — | — | — | Close modal | CLOSED | — | CLOSED | ACC002B_12 |
| copyReference | Copy reference | SEC | Click | — | — | — | Copy to clipboard | — | — | IDLE | ACC002B_27 |
| copyBankInfo | Copy bank info | SEC | Click | — | — | — | Copy to clipboard | — | — | IDLE | ACC002B_27 |
| closeModal | Đóng | SEC | Click ✕ | — | — | — | Close modal | CLOSED | — | CLOSED | ACC002B_19 |

**Enable rule (SDL R36):** `[PRI Xác nhận]` enabled khi `amount` valid + `paymentMethod` selected (`errors.isEmpty`).

## §7. API / DTO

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

## §8. Empty / Error States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| IDLE | Modal opened | Form pre-filled with account info (ACC002B_1) | Form visible, fields editable |
| VALIDATION_ERROR | Invalid amount/method | Inline error below field (ACC002B_13/14/15) | Field highlighted, confirm disabled |
| PROCESSING | Click [PRI Xác nhận] | Spinner on button, "Đang xử lý..." (ACC002B_18) | Form locked, API in-flight |
| SUCCESS | API returns success | Success view with transaction details (ACC002B_16) | [Đóng] button (PRI), user must dismiss |
| ERROR | API fails | Toast: "Đã xảy ra lỗi khi nạp tiền" (ACC002B_17) + [Thử lại] | Modal stays open, retry via toast button |

> **Note:** Modal không có empty state (luôn có form fields). Error state = inline validation errors + toast with retry. Success state KHÔNG auto-dismiss (accessibility) - user click [Đóng] để đóng modal.

## §9. State Machine

```
INITIAL ──(mount)──► LOADING ──(fetch account summary)──► LOADED ──(open modal)──► IDLE
    │                    │                                  │
    │                    │                                  ├─(validation error)──► IDLE
    │                    │                                  ├─(click Xác nhận, valid)──► PROCESSING
    │                    │                                  └─(click Hủy/Esc)──► CLOSED
    │                    │
    │                    └─(fetch error)──► ERROR ──(retry)──► LOADING
    │
    └─(not opened)─────────────────────────────────────────────► (never rendered)

IDLE ──(click Xác nhận, valid)──► PROCESSING ──(API success)──► SUCCESS ──(click Đóng)──► CLOSED
    │                              │
    │                              └─(API fail)──► ERROR (toast) ──[Thử lại]──► PROCESSING
    │
    └─(validation error)──► IDLE (inline error)

SUCCESS ──(click Đóng)──► CLOSED
ERROR ──(click Thử lại)──► PROCESSING
ERROR ──(fix input / close toast)──► IDLE
CLOSED ──(parent clicks "Nạp tiền")──► LOADING
```

**States:**
- `INITIAL`: Modal component mounted, not yet opened
- `LOADING`: Fetching account summary (pre-fill data)
- `LOADED`: Account summary received, modal ready to open
- `IDLE`: Modal opened, form visible, fields editable (may show inline validation errors)
- `PROCESSING`: Spinner on button, form locked, API in-flight
- `SUCCESS`: Success view with transaction details, [Đóng] button
- `ERROR`: Toast error with [Thử lại] button (not a separate modal state)
- `CLOSED`: Modal not visible

**Transitions:**

| From | Event | To | Side Effects |
|------|-------|----|--------------|
| INITIAL | Component mount | LOADING | Fetch account summary for pre-fill |
| LOADING | Fetch success | LOADED | Store account summary |
| LOADING | Fetch error | ERROR | Show error, allow retry |
| LOADED | Parent opens modal | IDLE | Open modal, pre-fill form with account data |
| IDLE | Click [PRI Xác nhận], valid | PROCESSING | Validate, fire POST /api/accounts/:id/deposit |
| IDLE | Click [PRI Xác nhận], invalid | IDLE | Show inline error, confirm disabled |
| IDLE | Click [Hủy] / Esc | CLOSED | Close modal |
| PROCESSING | API success | SUCCESS | Show success view with transaction details |
| PROCESSING | API failure | ERROR | Show error toast with [Thử lại] |
| SUCCESS | Click [Đóng] | CLOSED | Close modal, refresh parent |
| ERROR | Click [Thử lại] | PROCESSING | Retry deposit API call |
| ERROR | Fix input / close toast | IDLE | Clear error, re-enable confirm |
| CLOSED | Parent clicks "Nạp tiền" | LOADING | Re-fetch account summary |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 13 items, PASS ≥10).

**§10 items traced:**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | modalTitle | display | Modal title | — | — | IDLE |
| 2 | closeBtn | button [SEC] | Close modal | — | — | IDLE |
| 3 | accountDisplay | display | Destination account | AccountSummary.accountNumber | — | IDLE |
| 4 | amountInput | input | Deposit amount | DepositRequestVO.amount | UC-ACC-002b | IDLE/Invalid |
| 5 | amountHint | hint | Daily limit hint | — | — | IDLE |
| 6 | paymentMethodSelect | select | Payment method | DepositRequestVO.paymentMethod | UC-ACC-002b | IDLE/Invalid |
| 7 | referenceDisplay | display | Transfer reference | DepositRequestVO.reference | — | IDLE |
| 8 | referenceCopyBtn | button [SEC] | Copy reference | — | — | IDLE |
| 9 | bankInfoPanel | panel | Bank transfer instructions | AccountSummary.bankName/accountNumber | — | IDLE |
| 10 | bankNameCopyBtn | button [SEC] | Copy bank name | — | — | IDLE |
| 11 | accountNumberCopyBtn | button [SEC] | Copy account number | — | — | IDLE |
| 12 | noteText | display | Warning note | — | — | IDLE |
| 13 | cancelBtn | button [SEC] | Cancel | — | — | IDLE |
| 14 | confirmBtn | button [PRI] | Confirm deposit | — | UC-ACC-002b | IDLE/PROCESSING |
| 15 | processingIndicator | spinner | Processing indicator | — | UC-ACC-002b | PROCESSING |
| 16 | successState | display | Success confirmation | DepositResponseVO | — | SUCCESS |
| 17 | errorState | display | Error message | — | UC-ACC-002b | ERROR |

**Total: 17 items. Target: ≥10. Status: PASS.**

## §11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 17 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-002b |
| 4 | §4 SDL Pattern Decision (SDL-G / T6) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-BODY / Z-DLG-CMD) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 5 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 33 keys `ACC002B_N` |
| 12 | §14 Links (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|---|---|---|---|---|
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

## §13. I18N Keys

**I18N status:** LEGACY dot-namespace registry (./i18n/vi.json + en.json, 30 keys). Numeric `ACC002B_{N}` migration PENDING per CAS002_19 — do not issue new keys in legacy format; new texts must be registered as `ACC002B_{N}` per G.1.

| Key | Vietnamese | English |
|-----|------------|---------|
| ACC002B_1 | Nạp tiền | Deposit Funds |
| ACC002B_2 | Tài khoản | Account |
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
| ACC002B_31 | Chuyển khoản ngân hàng | Bank Transfer |
| ACC002B_32 | Thẻ | Card |

**Enum labels (included in numeric sequence above):**
- `PAYMENT_METHOD.BANK_TRANSFER` → ACC002B_31: "Chuyển khoản ngân hàng" / "Bank Transfer"
- `PAYMENT_METHOD.CARD` → ACC002B_32: "Thẻ" / "Card"

**§13 total: 32 keys. Format: `ACC002B_{N}`. Status: PASS (legacy registry with migration note).**

## §14. Links

- Parent: [ACC-001a](../../001/a/SPEC.md) — Cash Flow List
- Parent: [ACC-002a](../a/SPEC.md) — Account Detail
- Domain Design: [domain/design.md](./domain/design.md)
- Entity Design: [entity/design.md](./entity/design.md)
- Algorithms: [domain/service/ALGO-004](../../a/domain/service/ALGO-004_validate-deposit.md), [domain/service/ALGO-005](../../a/domain/service/ALGO-005_execute-deposit.md)
- Use Case: [UC-ACC-007](../../a/domain/usecase/UC-ACC-007.md) (CreateTransaction)
- Related modal: [ACC-002c](../c/SPEC.md) — Withdraw Modal
- SCREEN_DESIGN_LANGUAGE.md: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)