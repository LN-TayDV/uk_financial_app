# PFL-002 — Chi tiết danh mục đầu tư

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | PFL                          |
| **Parent**   | [PFL-001a](../001/a/SPEC.md) |
| **Menu**     | Portfolio → Chi tiết         |
| **Priority** | P0                           |
| **Độ chín**  | A                            |

---

## 1. Mục đích (1–2 câu)

Xem chi tiết một danh mục đầu tư — hiệu suất, positions, transactions, allocation.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết danh mục với positions và lịch sử**, để **quản lý và đánh giá danh mục**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện          | Đến tiếp |
|-----------|--------------------|----------|
| PFL-001   | Click vào danh mục | PFL-002  |
| Deep-link | `/portfolios/:id`  | PFL-002  |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: [← Back] "Danh mục chính" + [Sửa] [Xóa]          │
├─────────────────────────────────────────────────────────────────┤
│ KPI Summary: [Tổng giá trị] [Lãi/Lỗ] [Lợi nhuận] [%]    │
├─────────────────────────────────────────────────────────────────┤
│ Tabs: [Tổng quan] [Positions] [Transactions] [Allocation]    │
├─────────────────────────────────────────────────────────────────┤
│ Tab Content Area                                                │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │                                                             ││
│ │  [Tab content based on selected tab]                          ││
│ │                                                             ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Tabs

### 5.1 Tab Tổng quan (PFL-002a)

```
┌─────────────────────────────────────────────────────────────┐
│ Performance KPIs                                            │
│ [Total Return] [YTD] [1Y] [3Y] [Alpha] [Beta]          │
│                                                             │
│ [Line Chart - Performance over time]                        │
│                                                             │
│ [Recent Activity]                                          │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Ngày | Loại | Mã | SL | Giá | Trạng thái            ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Tab Positions (PFL-002c)

```
┌─────────────────────────────────────────────────────────────┐
│ Positions                                                   │
│ [+ Thêm Position]                                         │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Mã | SL | Giá mua | Giá hiện | Lãi/Lỗ | %    | Hành động│
│ ├─────────────────────────────────────────────────────────┤│
│ │ VNM | 100 | 80.000 | 85.000 | +5.000 | +6.25% | Sửa Xóa│
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

### 5.3 Tab Transactions (PFL-002d)

```
┌─────────────────────────────────────────────────────────────┐
│ Transactions                                               │
│ [Filter: All | Buy | Sell | Dividend | Fee]              │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Ngày | Loại | Mã | SL | Giá | Tổng | Trạng thái     ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ 19/09 | Mua | VNM | 100 | 85.000 | 8.5M | Đã khớp  ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

## 6. Trường & control

| Mã                   | Nhãn         | Kiểu       | BB | Nguồn     |
|----------------------|--------------|------------|:--:|-----------|
| portfolioId          | Portfolio ID | UUID       | ✓  | URL param |
| name                 | Tên danh mục | Text       |    |           |
| totalValue           | Tổng giá trị | Money      |    | API       |
| totalGainLoss        | Tổng lãi/lỗ  | Money      |    | API       |
| totalGainLossPercent | % Lãi/Lỗ     | Percentage |    | API       |
| positions            | Positions    | Table      |    | API       |
| transactions         | Transactions | Table      |    | API       |
| performance          | Performance  | Object     |    | API       |

## 7. Hành động

| Nút                 | Kết quả           | Quyền |
|---------------------|-------------------|-------|
| **Sửa**             | Mở modal PFL-002b | Edit  |
| **Xóa**             | Confirm + DELETE  | Edit  |
| **Thêm Position**   | Mở modal          | Edit  |
| **Edit Position**   | Mở modal          | Edit  |
| **Delete Position** | Confirm + DELETE  | Edit  |

## 8. API / dữ liệu

| Method | Resource                                  |
|--------|-------------------------------------------|
| GET    | /api/portfolios/:id                       |
| PUT    | /api/portfolios/:id                       |
| DELETE | /api/portfolios/:id                       |
| GET    | /api/portfolios/:id/positions             |
| POST   | /api/portfolios/:id/positions             |
| PUT    | /api/portfolios/:id/positions/:positionId |
| DELETE | /api/portfolios/:id/positions/:positionId |
| GET    | /api/portfolios/:id/transactions          |
| GET    | /api/portfolios/:id/performance           |

## 9. Empty / Error

| State                 | Copy                                    |
|-----------------------|-----------------------------------------|
| Không có positions    | "Chưa có position nào. [Thêm position]" |
| Không có transactions | "Chưa có giao dịch nào"                 |
| Lỗi                   | "Đã xảy ra lỗi khi tải dữ liệu"         |

## 10. Liên kết

- Parent: [PFL-001a](../001/a/SPEC.md)
- Edit Modal: [PFL-002b](../002/b/SPEC.md)
- Positions Tab: [PFL-002c](./c/SPEC.md)
- Transactions Tab: [PFL-002d](./d/SPEC.md)
