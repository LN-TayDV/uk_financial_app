# ANL-001 — Phân tích danh mục

|              |           |
|--------------|-----------|
| **Loại**     | Main      |
| **Phân hệ**  | ANL       |
| **Menu**     | Phân tích |
| **Priority** | P1        |
| **Độ chín**  | A         |

---

## 1. Mục đích

Trang phân tích toàn diện — hiển thị performance, allocation, risk metrics, charts.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem phân tích chi tiết danh mục**, để **đánh giá hiệu suất và đưa ra quyết định**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện         | Đến tiếp |
|---------|-------------------|----------|
| Menu    | Có quyền          | ANL-001  |
| PFL-001 | Click "Phân tích" | ANL-001  |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Phân tích" + [Portfolio ▼]                        │
├─────────────────────────────────────────────────────────────────┤
│ Tabs: [Performance] [Allocation] [Risk] [Rebalance]        │
├─────────────────────────────────────────────────────────────────┤
│ Performance Section                                             │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ KPI: Total Return | YTD | 1Y | 3Y | Alpha | Beta         ││
│ │                                                             ││
│ │ [Line Chart - Performance over time]                        ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Allocation Section                                              │
│ ┌────────────────────┬────────────────────────────────────────┐│
│ │ [Pie Chart]       │ [Holdings Table]                      ││
│ │ Sector Allocation │ Symbol | % | Value | Gain/Loss          ││
│ └────────────────────┴────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn               | Kiểu       | BB | Nguồn |
|------------------|--------------------|------------|:--:|-------|
| portfolioId      | Danh mục           | Select     | ✓  |       |
| totalReturn      | Tổng lợi nhuận     | Percentage |    | API   |
| ytdReturn        | Lợi nhuận YTD      | Percentage |    | API   |
| year1Return      | 1 năm              | Percentage |    | API   |
| year3Return      | 3 năm              | Percentage |    | API   |
| alpha            | Alpha              | Number     |    |       |
| beta             | Beta               | Number     |    |       |
| performanceChart | Chart performance  | Chart      |    | API   |
| allocationChart  | Chart allocation   | Chart      |    | API   |
| holdings         | Danh sách holdings | Table      |    | API   |

## 6. Hành động

| Nút           | Kết quả            | Quyền |
|---------------|--------------------|-------|
| **Export**    | Export PDF/Excel   | View  |
| **Compare**   | Compare portfolios | View  |
| **Rebalance** | Navigate ANL-002   | Edit  |

## 7. API / dữ liệu

| Method | Resource                                |
|--------|-----------------------------------------|
| GET    | /api/analytics/performance/:portfolioId |
| GET    | /api/analytics/allocation/:portfolioId  |
| GET    | /api/analytics/risk/:portfolioId        |
| GET    | /api/portfolios                         |

## 8. Empty / Error

| State   | Copy                        |
|---------|-----------------------------|
| No data | "Chưa có dữ liệu phân tích" |
| Loading | "Đang tính toán..."         |

## 9. Liên kết

- Rebalance: ANL-002
