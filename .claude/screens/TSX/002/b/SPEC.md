# TSX-002/b — Heatmap Variance Tab

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Tab (sub-variant)                                                     |
| **Phân hệ**       | TS                                                                   |
| **Parent**        | [TSX-002/a](./a/SPEC.md)                                             |
| **Menu**          | (Tab trên TS-002/a ma trận)                                          |
| **Persona chính** | CFO, GD                                                              |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | B                                                                    |

---

## 1. Mục đích (1–2 câu)

Tab phân tích biến động trên ma trận chỉ tiêu — hiển thị Δ% so với kỳ trước với heatmap màu, cho phép điều chỉnh ngưỡng và drill-down từng ô.

## 2. User story

> Là **CFO**, tôi muốn **xem biến động Δ% của ROE qua các quý** với màu sắc rõ ràng, để **nhanh chóng phát hiện bất thường trong mô hình tài chính**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện                    | Đến tiếp         |
|-----------|-------------------------------|-------------------|
| TSX-002/a | Click tab "Phân tích Biến động" | TSX-002/b (tab)  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Ngưỡng biến động: [5% ▼]  Bảng màu: [Đỏ-Xanh ▼] ───────────────────────────┐
│ Chú giải: ■ >+5% ■ +2~5% ■ +1~2% ■ 0% ■ -1~-2% ■ -2~-5% ■ <-5% ─────────────┤
├─ BẢNG BIẾN ĐỘNG: Hàng = Metric, Cột = Kỳ (Δ%) ─────────────────────────────────┤
│            | 21Q2 | 21Q3 | 21Q4 | ... | 26Q2 |                                    │
│ ROE        | +3.2% | -1.1% | +5.8% |    | -2.3% |                                │
│ DSO        | -2.1% | +0.5% | -4.2% |    | +8.1% |                                │
│ (heatmap gradient màu từ đỏ → xanh theo ngưỡng)                                    │
├─ [Xem chi tiết] [Tùy chỉnh ngưỡng] ─────────────────────────────────────────────┤
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                    | Nhãn VN          | Kiểu    | BB | Nguồn / Ghi chú             |
|-----------------------|------------------|---------|:--:|----------------------------|
| `thresholdInput`      | Ngưỡng Δ%        | Input   | ✓  | Default 5%                   |
| `colorSchemeSelector` | Bảng màu        | Dropdown|    | Đỏ-Xanh / Xanh Dương-Cam   |
| `varianceTable`       | Bảng biến động   | Table   | ✓  | Metric × Period             |
| `drillDownCell`       | Drill-down ô      | Click   |    | Mở breakdown chi tiết       |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                            |
|-----------------------|------------------------------------|
| Bảng                  | Variance matrix (Δ% từng ô)       |
| Color                 | Gradient theo ngưỡng (default 5%) |
| Chart                 | N/A (số liệu bảng)               |

## 7. API / DTO

### Result DTOs

```typescript
interface VarianceCellVO {
  currentValue: Decimal;
  priorValue: Decimal;
  absoluteChange: Decimal;     // current - prior
  percentageChange: Decimal;   // (current/prior - 1) * 100
  isPositive: boolean;
  isNegative: boolean;
  isZero: boolean;
  isNull: boolean;            // N/A when missing
}

interface VarianceMatrixVO {
  periods: string[];
  metrics: MetricRef[];
  cells: VarianceCellVO[][];  // [metricIdx][periodIdx]
  thresholdPct: Decimal;       // default 5%
  colorScheme: ColorScheme;
}
```

## 8. Hành động

| Nút                 | Kết quả              | Quyền |
|--------------------|----------------------|-------|
| **Xem chi tiết**   | Drill-down vào ô     | CFO   |
| **Tùy chỉnh ngưỡng** | Thay đổi threshold | CFO   |

## 9. Quy tắc & validation

1. Threshold mặc định: 5%.
2. Null values: hiển thị "N/A" (xám).
3. Zero change: trung tính (trắng).
4. Infinity (prior=0): hiển thị "N/A".
5. Color intensity: 1-5 theo độ lớn.
6. Threshold đối xứng: ±ngưỡng.

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

