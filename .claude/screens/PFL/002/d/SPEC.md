# PFL-002d — Transactions Tab

|              |                          |
|--------------|--------------------------|
| **Loại**     | Tab                      |
| **Phân hệ**  | PFL                      |
| **Parent**   | [PFL-002a](../a/SPEC.md) |
| **Priority** | P0                       |
| **Độ chín**  | A                        |

---

## 1. Mục đích

Tab hiển thị lịch sử giao dịch của danh mục.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem lịch sử giao dịch**, để **theo dõi hoạt động của danh mục**.

## 3. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Transactions"                                        │
├─────────────────────────────────────────────────────────────────┤
│ Filters: [Loại ▼] [Từ ngày] [Đến ngày] [Tìm kiếm]      │
├─────────────────────────────────────────────────────────────────┤
│ Table                                                        │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Ngày  │ Loại │ Mã  │ SL   │ Giá    │ Tổng    │ TT      ││
│ ├────────┼───────┼──────┼────────┼──────────┼──────────┼─────────┤│
│ │19/09/26│ Mua  │ VNM │ 100  │ 85.000 │ 8.500.000│ Đã khớp││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 4. Trường & control

| Mã                         | Nhãn         | Kiểu     | BB | Nguồn     |
|----------------------------|--------------|----------|:--:|-----------|
| transactions               | Transactions | Table    |    | API       |
| transactions[].createdAt   | Ngày         | DateTime |    |           |
| transactions[].type        | Loại         | Enum     |    | BUY, SELL |
| transactions[].symbol      | Mã CK        | Text     |    |           |
| transactions[].quantity    | Số lượng     | Number   |    |           |
| transactions[].price       | Giá          | Money    |    |           |
| transactions[].totalAmount | Tổng         | Money    |    |           |
| transactions[].status      | Trạng thái   | Enum     |    |           |

## 5. Hành động

| Nút        | Kết quả    | Quyền |
|------------|------------|-------|
| **Export** | Export CSV | View  |

## 6. API / dữ liệu

| Method | Resource                                   |
|--------|--------------------------------------------|
| GET    | /api/portfolios/:id/transactions           |
| GET    | /api/portfolios/:id/transactions?type=BUY  |
| GET    | /api/portfolios/:id/transactions?type=SELL |

## 7. Liên kết

- Parent: [PFL-002a](../a/SPEC.md)
