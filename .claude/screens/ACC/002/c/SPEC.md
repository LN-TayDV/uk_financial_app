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
