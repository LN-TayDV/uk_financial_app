# ACC-002c — Rút tiền Modal

|              |                                                           |
|--------------|-----------------------------------------------------------|
| **Loại**     | Modal                                                     |
| **Phân hệ**  | ACC                                                       |
| **Parent**   | [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md) |
| **Priority** | P0                                                        |
| **Độ chín**  | A                                                         |

---

## 1. Mục đích

Modal rút tiền từ tài khoản.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **rút tiền từ tài khoản**, để **chuyển tiền về tài khoản ngân hàng**.

## 3. Điều kiện vào

| Từ      | Điều kiện        |
|---------|------------------|
| ACC-001 | Click "Rút tiền" |
| ACC-002 | Click "Rút tiền" |

## 4. Bố cục (wire)

```
┌────────────────────────────────────────┐
│ Rút tiền                          ✕ │
├────────────────────────────────────────┤
│ Số tài khoản                         │
│ [1234567890 - VietinBank]           │
│                                        │
│ Số tiền rút *                        │
│ [5.000.000                           ]   đ
│                                        │
│ Khả dụng: 50.000.000 đ             │
│                                        │
│ Ngân hàng nhận *                     │
│ [VietinBank                    ▼]   │
│                                        │
│ Số tài khoản *                       │
│ [9876543210                          ]   │
│                                        │
│ Tên chủ tài khoản                    │
│ [Nguyễn Văn A                       ]   │
│                                        │
│ Phí rút tiền: 11.000 đ              │
│ Thực nhận: 4.989.000 đ              │
│                                        │
│ Thời gian xử lý: 1-3 ngày làm việc│
│                                        │
├────────────────────────────────────────┤
│          [Hủy]  [Xác nhận rút]     │
└────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                | Nhãn       | Kiểu    | BB | Validation                               |
|-------------------|------------|---------|:--:|------------------------------------------|
| accountId         | Tài khoản  | Display |    | Read-only                                |
| availableBalance  | Khả dụng   | Display |    | Read-only                                |
| amount            | Số tiền    | Number  | ✓  | > 0, ≤ available_balance, ≤ max_withdraw |
| bankCode          | Ngân hàng  | Select  | ✓  | Required                                 |
| bankAccountNumber | STK        | Text    | ✓  | Required, valid bank account             |
| bankAccountName   | Tên chủ TK | Text    | ✓  | Required                                 |

## 6. Validation Rules

| Rule                        | Message                           |
|-----------------------------|-----------------------------------|
| amount > 0                  | "Số tiền phải lớn hơn 0"          |
| amount <= available_balance | "Số tiền vượt quá số dư khả dụng" |
| amount <= max_withdraw      | "Số tiền vượt quá hạn mức rút"    |
| bankAccountNumber required  | "Vui lòng nhập số tài khoản"      |
| bankAccountName required    | "Vui lòng nhập tên chủ tài khoản" |

## 7. Hành động

| Nút              | Kết quả                         |
|------------------|---------------------------------|
| **Xác nhận rút** | POST /api/accounts/:id/withdraw |
| **Hủy**          | Đóng modal                      |

## 8. API / dữ liệu

| Method | Resource                   |
|--------|----------------------------|
| POST   | /api/accounts/:id/withdraw |

## 9. Withdrawal Summary Calculation

```
Fee = amount × fee_rate (0.1%, min 10.000, max 50.000)
Net = amount - fee
Processing time: 1-3 business days
```

## 10. Success Flow

1. Validate form
2. POST /api/accounts/:id/withdraw
3. Show success with processing time
4. Close modal after confirmation
5. Refresh ACC-001/ACC-002

## 11. Liên kết

- Parent: [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md)

---

## 12. Dữ liệu bổ sung

### 12.1 Screen Item Traceability

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | modalTitle | display | "Rút tiền" | — | — | LOADED | — |
| 2 | accountInfo | display | Tài khoản pre-fill | WithdrawRequest.accountId | UC-ACC-002c | LOADED | Read-only |
| 3 | availableBalanceDisplay | display | Khả dụng hiện tại | WithdrawRequest (computed) | — | LOADED | Read-only |
| 4 | amountInput | input | Số tiền rút | WithdrawRequest.amount | UC-ACC-002c | IDLE/INVALID | Input |
| 5 | bankCodeSelect | select | Mã ngân hàng | WithdrawRequest.bankCode | UC-ACC-002c | IDLE/INVALID | Change |
| 6 | bankAccountNumberInput | input | Số tài khoản | WithdrawRequest.bankAccountNumber | UC-ACC-002c | IDLE/INVALID | Input |
| 7 | bankAccountNameInput | input | Tên chủ TK | WithdrawRequest.bankAccountName | UC-ACC-002c | IDLE/INVALID | Input |
| 8 | feeDisplay | display | Phí rút tiền | Fee computed | — | LOADED | Computed |
| 9 | netDisplay | display | Thực nhận | Net computed | — | LOADED | Computed |
| 10 | processingTimeNote | display | Thời gian xử lý | — | — | LOADED | — |
| 11 | amountError | error | Lỗi số tiền | — | ALGO-006 | INVALID | Inline |
| 12 | bankError | error | Lỗi thông tin ngân hàng | — | ALGO-006 | INVALID | Inline |
| 13 | btnCancel | button | Đóng modal | — | — | LOADED | Click → close |
| 14 | btnConfirm | button | Xác nhận rút | — | ALGO-007 | IDLE/PROCESSING | Click → submit |
| 15 | successMessage | feedback | Thành công | Transaction | ALGO-007 | SUCCESS | Auto-dismiss |

**Total: 15 items. Target: >= 10. Status: PASS.**

### 12.2 Domain Events

| Event | Trigger | Consumers |
|---|---|---|
| `WithdrawalRequested` | User submits form | ACC-002a (refresh) |
| `WithdrawalCompleted` | Bank confirms | ACC-001, ACC-002a (refresh balance) |
| `WithdrawalFailed` | Validation/limit breach | — (show error) |

### 12.3 State Machine

```
CLOSED ──(open from parent)──► IDLE ──(click Xác nhận)──► PROCESSING
                                                              │
                                          ┌───────────────────┘
                                          ▼
                                   SUCCESS ──(confirm)──► CLOSED
                                   ERROR ◄────────────────────┘
```

### 12.4 Business Rules (from domain/design.md)

| Rule | ID | Error |
|---|---|---|
| amount > 0 | INV-WIT-001 | "Số tiền phải lớn hơn 0" |
| amount <= availableBalance | INV-WIT-002 | "Số tiền vượt quá số dư khả dụng" |
| amount <= dailyWithdrawLimit - todayWithdrawAmount | INV-WIT-003 | "Số tiền vượt quá hạn mức rút" |
| Bank account fields required | INV-WIT-004 | "Vui lòng nhập đầy đủ thông tin" |
| Fee = amount × 0.001, min 10,000, max 50,000 | INV-FEE-001 | — (computed, not user input) |

---

## 13. I18N Keys

| Key | Vietnamese | English |
|---|---|---|
| ACC002C_title | Rút tiền | Withdraw |
| ACC002C_account | Số tài khoản | Account |
| ACC002C_availableBalance | Khả dụng | Available |
| ACC002C_amount | Số tiền rút | Withdrawal Amount |
| ACC002C_bankCode | Ngân hàng nhận | Receiving Bank |
| ACC002C_bankAccountNumber | Số tài khoản | Account Number |
| ACC002C_bankAccountName | Tên chủ tài khoản | Account Holder Name |
| ACC002C_fee | Phí rút tiền | Withdrawal Fee |
| ACC002C_net | Thực nhận | Net Received |
| ACC002C_processingTime | Thời gian xử lý: 1-3 ngày làm việc | Processing time: 1-3 business days |
| ACC002C_btn_cancel | Hủy | Cancel |
| ACC002C_btn_confirm | Xác nhận rút | Confirm Withdrawal |
| ACC002C_err_amount_positive | Số tiền phải lớn hơn 0 | Amount must be greater than 0 |
| ACC002C_err_amount_balance | Số tiền vượt quá số dư khả dụng | Amount exceeds available balance |
| ACC002C_err_amount_limit | Số tiền vượt quá hạn mức rút | Amount exceeds daily withdrawal limit |
| ACC002C_err_bank_required | Vui lòng nhập số tài khoản | Please enter account number |
| ACC002C_err_name_required | Vui lòng nhập tên chủ tài khoản | Please enter account holder name |
| ACC002C_success | Yêu cầu rút tiền đã được gửi | Withdrawal request submitted |

---

## 14. §36B Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | Modal header: title + close | PASS |
| 2 | Account info + available balance display | PASS |
| 3 | Amount input with 3-level validation | PASS |
| 4 | Bank selection + account number + name | PASS |
| 5 | Real-time fee + net calculation display | PASS |
| 6 | Processing time notice | PASS |
| 7 | Cancel + Confirm buttons | PASS |
| 8 | Success state | PASS |
| 9 | Liên kết section present | PASS |
| 10 | Screen item traceability ≥ 10 items | PASS (15 items) |

---

## 15. Visual / Responsive

| Thuộc tính | Giá trị |
|---|---|
| Modal width | `max-width: 480px` |
| Card radius | `var(--uk-app-radius-lg)` = 10px |
| Card padding | `var(--uk-app-card-pad)` = 16px |
| Input height | `var(--uk-app-action-height)` = 36px |
| Button height | `var(--uk-app-action-height)` = 36px |
| Fee display | Computed in real-time on amount change |

---

## 16. Liên kết

- Parent: [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
