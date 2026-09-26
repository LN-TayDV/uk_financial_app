# TAX-002 — Báo cáo thuế

|              |               |
|--------------|---------------|
| **Loại**     | Main          |
| **Phân hệ**  | TAX           |
| **Menu**     | Tax → Báo cáo |
| **Priority** | P1            |
| **Độ chín**  | A             |

---

## 1. Mục đích (1–2 câu)

Xem báo cáo thuế — tổng hợp thu nhập, thuế phải nộp theo năm.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem báo cáo thuế theo năm**, để **biết thu nhập và thuế phải nộp**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện       | Đến tiếp |
|---------|-----------------|----------|
| Menu    | Có quyền        | TAX-002  |
| TAX-001 | Click "Báo cáo" | TAX-002  |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Báo cáo thuế" + Năm: [2026 ▼] [+ Xuất PDF]     │
├─────────────────────────────────────────────────────────────────┤
│ KPI Summary                                                    │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Tổng thu nhập | Thuế TNCN | Thu nhập ròng | Thuế đã nộp││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Income Summary                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Loại thu nhập       │ Số tiền      │ Thuế              ││
│ ├──────────────────────┼───────────────┼─────────────────────┤│
│ │ Lãi chứng khoán    │ 15.000.000   │ 1.500.000        ││
│ │ Cổ tức             │ 5.000.000    │ 500.000           ││
│ │ Tổng               │ 20.000.000   │ 2.000.000        ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Tax Lots Summary                                              │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Mã | Ngày mua | Giá mua | Ngày bán | Giá bán | Lãi | Thuế││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã             | Nhãn              | Kiểu   | BB | Nguồn |
|----------------|-------------------|--------|:--:|-------|
| taxYear        | Năm thuế          | Select | ✓  |       |
| totalIncome    | Tổng thu nhập     | Money  |    | API   |
| totalTax       | Thuế TNCN         | Money  |    | API   |
| netIncome      | Thu nhập ròng     | Money  |    | API   |
| paidTax        | Thuế đã nộp       | Money  |    | API   |
| outstandingTax | Thuế còn phải nộp | Money  |    | API   |

## 6. Hành động

| Nút            | Kết quả                   | Quyền |
|----------------|---------------------------|-------|
| **Xuất PDF**   | Generate + download PDF   | View  |
| **Xuất Excel** | Generate + download Excel | View  |

## 7. API / dữ liệu

| Method | Resource              |
|--------|-----------------------|
| GET    | /api/tax/report?year= |
| GET    | /api/tax/income?year= |
| GET    | /api/tax/lots?year=   |

## 8. Liên kết

- Parent: [TAX-001a](../001/a/SPEC.md)
