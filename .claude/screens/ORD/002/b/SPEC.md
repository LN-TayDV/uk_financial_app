# ORD-002b — Create Order Modal

|              |                                                            |
|--------------|------------------------------------------------------------|
| **Loại**     | Modal                                                      |
| **Phân hệ**  | ORD                                                        |
| **Parent**   | [ORD-001a](../001/a/SPEC.md), [ORD-002a](../002/a/SPEC.md) |
| **Priority** | P0                                                         |
| **Độ chín**  | A                                                          |

---

## 1. Mục đích

Modal tạo lệnh mới — nhập thông tin mua/bán chứng khoán.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **tạo lệnh mua hoặc bán**, để **thực hiện giao dịch**.

## 3. Điều kiện vào

| Từ      | Điều kiện                        |
|---------|----------------------------------|
| ORD-001 | Click "Mua", "Bán", "+ Lệnh mới" |
| ORD-002 | Click "Tạo lệnh mới"             |
| SEC-002 | Click "Mua", "Bán"               |

## 4. Bố cục (wire)

```
┌────────────────────────────────────────┐
│ Tạo lệnh                         ✕ │
├────────────────────────────────────────┤
│ Loại: ( ) Mua  (●) Bán              │
├────────────────────────────────────────┤
│ Mã chứng khoán *                     │
│ [VNM                              ]   │
│                                        │
│ Loại lệnh                            │
│ (●) Thị trường  ( ) Giới hạn        │
│                                        │
│ Số lượng *                           │
│ [100                               ]   │
│                                        │
│ Giá (nếu giới hạn)                   │
│ [85.000                            ]   │
│                                        │
│ ═══════════════════════════════════════ │
│ Tổng: 8.500.000 đ                   │
│ Phí ước tính: ~25.500 đ              │
│                                        │
├────────────────────────────────────────┤
│          [Hủy]  [Đặt lệnh]          │
└────────────────────────────────────────┘
```

## 5. Trường & control

| Mã          | Nhãn       | Kiểu         | BB | Validation              |
|-------------|------------|--------------|:--:|-------------------------|
| side        | Loại       | Radio        | ✓  | BUY hoặc SELL           |
| symbol      | Mã CK      | Autocomplete | ✓  | Required, phải tồn tại  |
| orderType   | Order Type | Radio        | ✓  | MARKET hoặc LIMIT       |
| quantity    | Số lượng   | Number       | ✓  | > 0                     |
| price       | Giá        | Number       |    | Required nếu LIMIT, > 0 |
| portfolioId | Danh mục   | Select       | ✓  | Required                |

## 6. Validation Rules

| Rule                 | Message                        |
|----------------------|--------------------------------|
| symbol required      | "Vui lòng nhập mã chứng khoán" |
| quantity > 0         | "Số lượng phải lớn hơn 0"      |
| price > 0 (LIMIT)    | "Giá phải lớn hơn 0"           |
| enough balance (BUY) | "Số dư không đủ"               |
| enough shares (SELL) | "Không đủ cổ phiếu để bán"     |

## 7. Hành động

| Nút          | Kết quả          |
|--------------|------------------|
| **Đặt lệnh** | POST /api/orders |
| **Hủy**      | Đóng modal       |
| **X**        | Đóng modal       |

## 8. API / dữ liệu

| Method | Resource           |
|--------|--------------------|
| POST   | /api/orders        |
| GET    | /api/securities?q= |
| GET    | /api/portfolios    |

## 9. Order Summary Calculation

```
Total = quantity × price
Fee = Total × fee_rate (0.3%)

Buy: Check available_balance >= Total + Fee
Sell: Check position.quantity >= quantity
```

## 10. Success Flow

1. Validate form
2. POST /api/orders
3. Show success toast
4. Close modal
5. Refresh ORD-001 list

## 11. Liên kết

- Parent: [ORD-001a](../001/a/SPEC.md), [ORD-002a](../002/a/SPEC.md)
