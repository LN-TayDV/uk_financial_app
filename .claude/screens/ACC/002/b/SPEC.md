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

## 10. Liên kết

- Parent: [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md)
