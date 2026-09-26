# TAX-001 — Quản lý thuế

|              |      |
|--------------|------|
| **Loại**     | Main |
| **Phân hệ**  | TAX  |
| **Menu**     | Thuế |
| **Priority** | P1   |
| **Độ chín**  | A    |

---

## 1. Mục đích

Trang quản lý thuế — hiển thị tax lots, wash sales, harvesting opportunities.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem tax lots và cơ hội tax-loss harvesting**, để **tối ưu thuế**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện  | Đến tiếp |
|---------|------------|----------|
| Menu    | Có quyền   | TAX-001  |
| PFL-001 | Click Thuế | TAX-001  |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Quản lý thuế" + [Tạo Tax Report]                   │
├─────────────────────────────────────────────────────────────────┤
│ KPI Summary: [Tax Liabilities] [Realized Gains] [Unrealized]  │
├─────────────────────────────────────────────────────────────────┤
│ Tabs: [Tax Lots] [Wash Sales] [Harvesting] [Reports]         │
├─────────────────────────────────────────────────────────────────┤
│ Tax Lots Table                                                  │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Symbol│ Qty  │ Cost   │ Market │ Gain   │ Term  │ Wash? ││
│ ├───────┼───────┼────────┼────────┼────────┼───────┼───────┤│
│ │ VNM  │ 100  │ 80.000 │ 85.000 │ +5.000│ Long  │ No    ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                      | Nhãn           | Kiểu  | BB | Nguồn |
|-------------------------|----------------|-------|:--:|-------|
| taxLiabilities          | Thuế phải nộp  | Money |    | API   |
| realizedGains           | Đã thực hiện   | Money |    | API   |
| unrealizedGains         | Chưa thực hiện | Money |    | API   |
| taxLots                 | Tax Lots       | Table |    | API   |
| washSales               | Wash Sales     | Table |    | API   |
| harvestingOpportunities | Harvesting     | Table |    | API   |

## 6. Hành động

| Nút            | Kết quả          | Quyền |
|----------------|------------------|-------|
| **Tạo Report** | Navigate TAX-002 | Edit  |
| **Harvest**    | Action harvest   | Edit  |
| **Export**     | Export CSV       | View  |

## 7. API / dữ liệu

| Method | Resource            |
|--------|---------------------|
| GET    | /api/tax/lots       |
| GET    | /api/tax/wash-sales |
| GET    | /api/tax/harvesting |
| GET    | /api/tax/summary    |

## 8. ENUM

| Field        | Values                |
|--------------|-----------------------|
| HOLDING_TERM | SHORT_TERM, LONG_TERM |
| WASH_STATUS  | WASHED, NOT_WASHED    |

## 9. Liên kết

- Reports: TAX-002
