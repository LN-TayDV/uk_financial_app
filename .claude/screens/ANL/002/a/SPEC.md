# ANL-002 — Cân bằng danh mục

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | ANL                          |
| **Parent**   | [ANL-001a](../001/a/SPEC.md) |
| **Menu**     | Analytics → Rebalance        |
| **Priority** | P1                           |
| **Độ chín**  | A                            |

---

## 1. Mục đích (1–2 câu)

Tái cân bằng danh mục — so sánh target allocation với actual, đề xuất trades để rebalance.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem đề xuất rebalance**, để **đưa danh mục về đúng target allocation**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện         | Đến tiếp |
|---------|-------------------|----------|
| ANL-001 | Click "Rebalance" | ANL-002  |
| Menu    | Có quyền          | ANL-002  |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Cân bằng danh mục" + Portfolio: [Danh mục ▼]     │
├─────────────────────────────────────────────────────────────────┤
│ Drift Summary                                                  │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Max Drift: 5% | Trades Needed: 3 | Est. Fee: 75.000 đ ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Allocation Comparison                                          │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Sector     │ Target │ Actual │ Drift │ Action │ Amount   ││
│ ├────────────┼────────┼────────┼───────┼────────┼──────────┤│
│ │ Technology │ 30%   │ 35%   │ +5%  │ Sell   │ -2.5M   ││
│ │ Finance    │ 20%   │ 15%   │ -5%  │ Buy    │ +2.5M   ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Proposed Trades                                               │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Mã  │ Hành động │ SL   │ Giá    │ Giá trị   │        ││
│ ├──────┼────────────┼──────┼────────┼────────────┼─────────┤│
│ │ TECH │ Bán       │ 50   │100.000 │ 5.000.000 │        ││
│ │ FINA │ Mua       │ 100  │ 25.000 │ 2.500.000 │        ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│                            [Thực hiện Rebalance]            │
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn           | Kiểu       | BB | Nguồn      |
|------------------|----------------|------------|:--:|------------|
| portfolioId      | Danh mục       | Select     | ✓  |            |
| targetAllocation | Target         | Table      |    | SET-ANL    |
| actualAllocation | Actual         | Table      |    | API        |
| drift            | Drift          | Percentage |    | Calculated |
| proposedTrades   | Trades đề xuất | Table      |    | Calculated |
| estimatedFee     | Phí ước tính   | Money      |    | Calculated |

## 6. Hành động

| Nút                     | Kết quả          | Quyền |
|-------------------------|------------------|-------|
| **Thực hiện Rebalance** | Tạo orders       | Edit  |
| **Cập nhật Target**     | Mở modal SET-ANL | Edit  |

## 7. API / dữ liệu

| Method | Resource                                  |
|--------|-------------------------------------------|
| GET    | /api/portfolios/:id/rebalance?threshold=5 |
| POST   | /api/portfolios/:id/rebalance             |

## 8. Rebalance Rules

```
drift = actual_allocation - target_allocation
threshold = 5% (configurable)

If |drift| > threshold → trade needed
Sell: drift > threshold (overweight)
Buy: drift < -threshold (underweight)
```

## 9. Liên kết

- Parent: [ANL-001a](../001/a/SPEC.md)
