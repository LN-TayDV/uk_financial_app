# PFL-002c — Positions Tab

|              |                          |
|--------------|--------------------------|
| **Loại**     | Tab                      |
| **Phân hệ**  | PFL                      |
| **Parent**   | [PFL-002a](../a/SPEC.md) |
| **Priority** | P0                       |
| **Độ chín**  | A                        |

---

## 1. Mục đích

Tab hiển thị danh sách positions (chứng khoán đang nắm giữ) trong danh mục.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem positions với giá mua, giá hiện tại và lãi/lỗ**, để **đánh giá hiệu suất từng
position**.

## 3. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Positions" [+ Thêm Position]                        │
├─────────────────────────────────────────────────────────────────┤
│ Filters: [Mã] [Sắp xếp ▼]                                 │
├─────────────────────────────────────────────────────────────────┤
│ Table                                                        │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Mã  │ Tên      │ SL   │ Giá mua │ Giá hiện │ Lãi/Lỗ │ % ││
│ ├──────┼───────────┼───────┼───────────┼────────────┼──────────┼──┤│
│ │ VNM │ Vinamilk │ 100  │ 80.000  │ 85.000   │ +5.000  │+6%││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 4. Trường & control

| Mã                          | Nhãn         | Kiểu       | BB | Nguồn |
|-----------------------------|--------------|------------|:--:|-------|
| positions                   | Danh sách    | Table      |    | API   |
| positions[].securityId      | Mã CK        | Link       |    |       |
| positions[].securityName    | Tên          | Text       |    |       |
| positions[].quantity        | Số lượng     | Number     |    |       |
| positions[].averageCost     | Giá mua TB   | Money      |    |       |
| positions[].currentPrice    | Giá hiện tại | Money      |    |       |
| positions[].marketValue     | Giá trị      | Money      |    |       |
| positions[].gainLoss        | Lãi/Lỗ       | Money      |    |       |
| positions[].gainLossPercent | %            | Percentage |    |       |

## 5. Hành động

| Nút               | Kết quả          | Quyền |
|-------------------|------------------|-------|
| **Thêm Position** | Mở modal thêm    | Edit  |
| **Edit**          | Mở modal sửa     | Edit  |
| **Delete**        | Confirm + DELETE | Edit  |

## 6. API / dữ liệu

| Method | Resource                                  |
|--------|-------------------------------------------|
| GET    | /api/portfolios/:id/positions             |
| POST   | /api/portfolios/:id/positions             |
| PUT    | /api/portfolios/:id/positions/:positionId |
| DELETE | /api/portfolios/:id/positions/:positionId |

## 7. Liên kết

- Parent: [PFL-002a](../a/SPEC.md)
