# ORD-001 — Danh sách lệnh

|              |      |
|--------------|------|
| **Loại**     | Main |
| **Phân hệ**  | ORD  |
| **Menu**     | Lệnh |
| **Priority** | P0   |
| **Độ chín**  | A    |

---

## 1. Mục đích

Trang quản lý lệnh — hiển thị danh sách lệnh với trạng thái, cho phép tạo lệnh mới và xem chi tiết.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem danh sách lệnh và trạng thái**, để **theo dõi và quản lý giao dịch**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện  | Đến tiếp         |
|---------|------------|------------------|
| Menu    | Có quyền   | ORD-001          |
| HOM-001 | Click Lệnh | ORD-001          |
| ORD-001 | Click lệnh | ORD-002 (Detail) |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Lệnh" + [Mua] [Bán] [+ Lệnh mới]                  │
├─────────────────────────────────────────────────────────────────┤
│ Filters: [Trạng thái ▼] [Từ ngày] [Đến ngày] [Tìm kiếm]   │
├─────────────────────────────────────────────────────────────────┤
│ Bảng lệnh                                                      │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Ngày  │ Mã  │ Loại │ SL  │ Giá   │ TT    │ Trạng thái ││
│ ├───────┼──────┼───────┼──────┼────────┼───────┼────────────┤│
│ │ 19/09 │ VNM │ Mua  │ 100  │ 85.000│ 8.5M │ Đã khớp  ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                   | Nhãn           | Kiểu     | BB | Nguồn                      |
|----------------------|----------------|----------|:--:|----------------------------|
| orders               | Danh sách lệnh | Table    |    | API                        |
| orders[].id          | ID             | Text     |    |                            |
| orders[].createdAt   | Ngày           | DateTime |    |                            |
| orders[].symbol      | Mã CK          | Link     |    |                            |
| orders[].type        | Loại           | Enum     |    | BUY, SELL                  |
| orders[].quantity    | Số lượng       | Number   |    |                            |
| orders[].price       | Giá            | Money    |    |                            |
| orders[].totalAmount | Tổng           | Money    |    |                            |
| orders[].status      | Trạng thái     | Enum     |    | PENDING, FILLED, CANCELLED |
| statusFilter         | Trạng thái     | Select   |    |                            |
| dateFrom             | Từ ngày        | Date     |    |                            |
| dateTo               | Đến ngày       | Date     |    |                            |

## 6. Hành động

| Nút           | Kết quả                    | Quyền |
|---------------|----------------------------|-------|
| **Mua**       | Mở modal ORD-002b (Buy)    | Edit  |
| **Bán**       | Mở modal ORD-002b (Sell)   | Edit  |
| **Lệnh mới**  | Mở modal ORD-002b          | Edit  |
| **Click row** | Navigate ORD-002           | View  |
| **Hủy lệnh**  | PUT /api/orders/:id/cancel | Edit  |

## 7. API / dữ liệu

| Method | Resource               |
|--------|------------------------|
| GET    | /api/orders            |
| GET    | /api/orders/:id        |
| POST   | /api/orders            |
| PUT    | /api/orders/:id/cancel |
| DELETE | /api/orders/:id        |

## 8. Empty / Error

| State        | Copy                               |
|--------------|------------------------------------|
| Chưa có lệnh | "Chưa có lệnh nào. [Tạo lệnh mới]" |
| Lỗi          | "Đã xảy ra lỗi khi tải lệnh"       |
| Loading      | "Đang tải..."                      |

## 9. ENUM

| Field        | Values                                        |
|--------------|-----------------------------------------------|
| ORDER_TYPE   | BUY, SELL                                     |
| ORDER_STATUS | PENDING, PARTIAL, FILLED, CANCELLED, REJECTED |

## 10. Liên kết

- Detail: ORD-002
- Modal: ORD-002b (Create/Edit)
