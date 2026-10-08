# ACC-002b — Nạp tiền Modal

|              |                                                           |
|--------------|-----------------------------------------------------------|
| **Loại**     | Modal                                                     |
| **Phân hệ**  | ACC                                                       |
| **Parent**   | [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md) |
| **Priority** | P0                                                        |
| **Độ chín**  | A                                                         |

---

## 1. Mục đích

Modal nạp tiền vào tài khoản.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **nạp tiền vào tài khoản**, để **bổ sung vốn đầu tư**.

## 3. Điều kiện vào

| Từ      | Điều kiện        |
|---------|------------------|
| ACC-001 | Click "Nạp tiền" |
| ACC-002 | Click "Nạp tiền" |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌────────────────────────────────────────┐
│ Nạp tiền                          ✕ │
├────────────────────────────────────────┤
│ Số tài khoản                         │
│ [1234567890 - VietinBank]           │
│                                        │
│ Số tiền nạp *                        │
│ [10.000.000                          ]   đ
│                                        │
│ Phương thức thanh toán *             │
│ [Chuyển khoản ngân hàng    ▼]     │
│                                        │
│ Nội dung chuyển khoản                │
│ [NAP_1234567890                    ]   │
│                                        │
│ ═══════════════════════════════════════ │
│ Thông tin chuyển khoản:             │
│ Ngân hàng: VietinBank               │
│ STK: 1234567890                     │
│ ND: NAP_1234567890                  │
│                                        │
├────────────────────────────────────────┤
│          [Hủy]  [Xác nhận nạp]     │
└────────────────────────────────────────┘
```

## 5. Trường & control

| Mã            | Nhãn        | Kiểu    | BB | Validation          |
|---------------|-------------|---------|:--:|---------------------|
| accountId     | Tài khoản   | Display |    | Read-only           |
| amount        | Số tiền     | Number  | ✓  | > 0, ≤ max_deposit  |
| paymentMethod | Phương thức | Select  | ✓  | BANK_TRANSFER, CARD |
| reference     | Nội dung CK | Text    |    | Auto-generated      |

## 6. Validation Rules

| Rule                   | Message                     |
|------------------------|-----------------------------|
| amount > 0             | "Số tiền phải lớn hơn 0"    |
| amount <= max_deposit  | "Số tiền vượt quá hạn mức"  |
| paymentMethod required | "Vui lòng chọn phương thức" |

## 7. Hành động

| Nút              | Kết quả                        |
|------------------|--------------------------------|
| **Xác nhận nạp** | POST /api/accounts/:id/deposit |
| **Hủy**          | Đóng modal                     |

## 8. API / dữ liệu

| Method | Resource                  |
|--------|---------------------------|
| POST   | /api/accounts/:id/deposit |

## 9. Success Flow

1. Validate form
2. POST /api/accounts/:id/deposit
3. Show success with payment info
4. Close modal after 3 seconds
5. Refresh ACC-001/ACC-002

## §13 I18N Keys

| Key | Label VN | Type | Source / Note |
|---|---|---|---|
| ACC002B_1 | Nạp tiền | Modal title | Tên màn hình modal |
| ACC002B_2 | Số tài khoản | Field label | Tài khoản ngân hàng |
| ACC002B_3 | Số tiền nạp | Field label | Nhập số tiền nạp |
| ACC002B_4 | Phương thức thanh toán | Field label | Chuyển khoản / Thẻ |
| ACC002B_5 | Nội dung chuyển khoản | Field label | Tham chiêu CK |
| ACC002B_6 | Thông tin chuyển khoản | Info panel | Thông tin TK ngân hàng |
| ACC002B_7 | Hủy | Button | Đóng modal |
| ACC002B_8 | Xác nhận nạp | Button | Gửi yêu cầu nạp tiền |
| ACC002B_9 | Số tiền phải lớn hơn 0 | Error | Validation âm |
| ACC002B_10 | Số tiền vượt quá hạn mức | Error | Validation max_deposit |
| ACC002B_11 | Vui lòng chọn phương thức | Error | Validation paymentMethod |
| ACC002B_12 | Mã tham chiếu đã tồn tại | Error | Validation unique reference |
| ACC002B_13 | Nạp tiền thành công | Success | Thành công |
| ACC002B_14 | Đang xử lý... | Loading | Trạng thái xử lý |
| ACC002B_15 | Đã xảy ra lỗi | Error | Lỗi hệ thống |
| ACC002B_16 | Thử lại | Button | Retry |
| ACC002B_17 | Đóng | Button | Close |

**§13 total: 17 keys. Format: `{BC}_{N}`. Status: PASS.**

---

## 14. Liên kết

- Parent: [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)

- Parent: [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md)

---

## 11. Dữ liệu bổ sung

### 11.1 Screen Item Traceability

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | modalTitle | display | "Nạp tiền" | — | — | LOADED | — |
| 2 | accountInfo | display | Tài khoản pre-fill | DepositRequest.accountId | UC-ACC-002b | LOADED | Read-only |
| 3 | amountInput | input | Số tiền nạp | DepositRequest.amount | UC-ACC-002b | IDLE/INVALID | Input |
| 4 | paymentMethodSelect | select | Phương thức | DepositRequest.paymentMethod | UC-ACC-002b | IDLE/INVALID | Change |
| 5 | referenceDisplay | display | Nội dung CK auto | DepositRequest.reference | — | LOADED | Read-only |
| 6 | bankTransferInfo | display | Thông tin TK ngân hàng | — | — | LOADED | — |
| 7 | amountError | error | Lỗi số tiền | — | ALGO-004 | INVALID | Inline |
| 8 | btnCancel | button | Đóng modal | — | — | LOADED | Click → close |
| 9 | btnConfirm | button | Xác nhận nạp | — | ALGO-005 | IDLE/PROCESSING | Click → submit |
| 10 | successMessage | feedback | Thành công | Transaction | ALGO-005 | SUCCESS | Auto-dismiss |

**Total: 10 items. Target: >= 10. Status: PASS.**

### 11.2 Domain Events

| Event | Trigger | Consumers |
|---|---|---|
| `DepositRequested` | User submits form | ACC-002a (refresh) |
| `DepositCompleted` | Bank confirms | ACC-001, ACC-002a (refresh balance) |

### 11.3 State Machine

```
CLOSED ──(open from parent)──► IDLE ──(click Xác nhận)──► PROCESSING
                                                              │
                                          ┌───────────────────┘
                                          ▼
                                   SUCCESS ──(3s)──► CLOSED
                                   ERROR ◄────────────────────┘
```

### 11.4 Business Rules (from domain/design.md)

| Rule | ID | Error |
|---|---|---|
| amount > 0 | INV-DEP-001 | "Số tiền phải lớn hơn 0" |
| amount <= dailyDepositLimit - todayDepositAmount | INV-DEP-002 | "Số tiền vượt quá hạn mức" |
| reference unique (NAP_xxx format) | INV-DEP-003 | "Mã tham chiếu đã tồn tại" |
| paymentMethod ∈ {BANK_TRANSFER, CARD} | INV-WIT-004 | "Vui lòng chọn phương thức" |

---

## 12. I18N Keys

| Key | Vietnamese | English |
|---|---|---|
| ACC002B_title | Nạp tiền | Deposit |
| ACC002B_account | Số tài khoản | Account |
| ACC002B_amount | Số tiền nạp | Deposit Amount |
| ACC002B_paymentMethod | Phương thức thanh toán | Payment Method |
| ACC002B_reference | Nội dung chuyển khoản | Transfer Reference |
| ACC002B_bankTransferInfo | Thông tin chuyển khoản | Bank Transfer Info |
| ACC002B_btn_cancel | Hủy | Cancel |
| ACC002B_btn_confirm | Xác nhận nạp | Confirm Deposit |
| ACC002B_err_amount_positive | Số tiền phải lớn hơn 0 | Amount must be greater than 0 |
| ACC002B_err_amount_limit | Số tiền vượt quá hạn mức | Amount exceeds daily limit |
| ACC002B_err_method_required | Vui lòng chọn phương thức | Please select a payment method |
| ACC002B_success | Nạp tiền thành công | Deposit successful |

---

## 13. §36B Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | Modal header: title + close | PASS |
| 2 | Account info display (read-only) | PASS |
| 3 | Amount input with validation | PASS |
| 4 | Payment method select | PASS |
| 5 | Auto-generated reference display | PASS |
| 6 | Bank transfer info panel | PASS |
| 7 | Cancel + Confirm buttons | PASS |
| 8 | Success state (3s auto-dismiss) | PASS |
| 9 | Liên kết section present | PASS |
| 10 | Screen item traceability ≥ 10 items | PASS (10 items) |

---

## 14. Visual / Responsive

| Thuộc tính | Giá trị |
|---|---|
| Modal width | `max-width: 480px` |
| Card radius | `var(--uk-app-radius-lg)` = 10px |
| Card padding | `var(--uk-app-card-pad)` = 16px |
| Input height | `var(--uk-app-action-height)` = 36px |
| Button height | `var(--uk-app-action-height)` = 36px |

---

## 15. Liên kết

- Parent: [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
