# PFL-001 — Danh sách danh mục đầu tư

|              |           |
|--------------|-----------|
| **Loại**     | Main      |
| **Phân hệ**  | PFL       |
| **Menu**     | Portfolio |
| **Priority** | P0        |
| **Độ chín**  | A         |

---

## 1. Mục đích (1–2 câu)

Trang tổng quan các danh mục đầu tư — hiển thị danh sách danh mục với KPI tổng quan, cho phép xem chi tiết và tạo danh
mục mới.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem danh sách danh mục và KPI tổng quan**, để **quản lý danh mục hiệu quả**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện       | Đến tiếp         |
|---------|-----------------|------------------|
| Menu    | Có quyền        | PFL-001          |
| HOM-001 | Click Portfolio | PFL-001          |
| PFL-001 | Click danh mục  | PFL-002 (Detail) |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: Logo + "Danh mục đầu tư" + [+ Tạo mới]              │
├─────────────────────────────────────────────────────────────────┤
│ KPI Tổng quan (4 cards)                                        │
│ ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐      │
│ │Tổng giá  │ │Tổng lãi  │ │Số danh   │ │Lệnh chờ  │      │
│ │trị       │ │lỗ        │ │mục       │ │          │      │
│ └───────────┘ └───────────┘ └───────────┘ └───────────┘      │
├─────────────────────────────────────────────────────────────────┤
│ Bảng danh sách danh mục                                        │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Tên │ Giá trị │ Lãi/Lỗ │ % │ Trạng thái │ Hành động ││
│ ├─────┼──────────┼──────────┼───┼────────────┼─────────────┤│
│ │ ... │ ...      │ ...      │...│ ...        │ Xem Sửa   ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                           | Nhãn         | Kiểu       | BB | Nguồn |
|------------------------------|--------------|------------|:--:|-------|
| totalValue                   | Tổng giá trị | Money      |    | API   |
| totalGainLoss                | Tổng lãi/lỗ  | Money      |    | API   |
| totalPortfolioCount          | Số danh mục  | Number     |    | API   |
| pendingOrderCount            | Lệnh chờ     | Number     |    | API   |
| portfolios                   | Danh sách    | Table      |    | API   |
| portfolios[].name            | Tên          | Text       |    |       |
| portfolios[].totalValue      | Giá trị      | Money      |    |       |
| portfolios[].gainLoss        | Lãi/Lỗ       | Money      |    |       |
| portfolios[].gainLossPercent | %            | Percentage |    |       |
| portfolios[].status          | Trạng thái   | Enum       |    |       |

## 6. Hành động

| Nút         | Kết quả           | Quyền |
|-------------|-------------------|-------|
| **Tạo mới** | Mở modal PFL-002b | Edit  |
| **Xem**     | Navigate PFL-002  | View  |
| **Sửa**     | Mở modal PFL-002b | Edit  |
| **Làm mới** | Reload data       | View  |

## 7. API / dữ liệu

| Method | Resource                |
|--------|-------------------------|
| GET    | /api/portfolios         |
| GET    | /api/portfolios/summary |
| POST   | /api/portfolios         |
| PUT    | /api/portfolios/:id     |
| DELETE | /api/portfolios/:id     |

## 8. Empty / Error

| State            | Copy                                            |
|------------------|-------------------------------------------------|
| Chưa có danh mục | "Chưa có danh mục nào. [Tạo danh mục đầu tiên]" |
| Lỗi              | "Không thể tải danh sách danh mục"              |
| Loading          | "Đang tải..."                                   |

## 9. ENUM

| Field            | Values                     |
|------------------|----------------------------|
| PORTFOLIO_STATUS | ACTIVE, INACTIVE, ARCHIVED |

## 10. Liên kết

- Parent: [00-home.md](../../00-home.md)
- Modal: PFL-002b (Create/Edit)
- Detail: PFL-002
