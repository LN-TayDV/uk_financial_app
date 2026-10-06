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

## 10. §36A Domain Traceability

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | varianceTitle | "Phân tích Biến động" | Tiêu đề tab phân tích biến động |
| 2 | thresholdLabel | Threshold — ngưỡng biến động | Ngưỡng % để phân biệt màu (default 5%) |
| 3 | thresholdInput | ThresholdPct — giá trị ngưỡng | Input số ngưỡng (0–100%) |
| 4 | colorSchemeSelector | ColorScheme — bảng màu | Chọn bảng màu (Đỏ-Xanh / Xanh Dương-Cam / Đơn sắc) |
| 5 | colorLegend | Color legend — chú giải màu | Thang màu + ngưỡng hiển thị |
| 6 | varianceTable | VarianceMatrix — bảng biến động | Ma trận Δ% (hàng=metric, cột=kỳ) |
| 7 | varianceRow | VarianceRow — dòng metric | Một dòng metric trên bảng |
| 8 | varianceCol | PeriodId — cột kỳ | Tiêu đề cột mỗi kỳ |
| 9 | varianceCell | VarianceCellVO — ô biến động | Giá trị Δ% tại ô |
| 10 | positiveCell | VarianceVO.isPositive — dương | Ô màu xanh: tăng trưởng |
| 11 | negativeCell | VarianceVO.isNegative — âm | Ô màu đỏ: giảm |
| 12 | neutralCell | VarianceVO.isZero — bằng 0 | Ô trung tính (trắng) |
| 13 | naCell | VarianceVO.isNull — N/A | Ô xám: không có dữ liệu hoặc prior=0 |
| 14 | colorIntensity | Intensity 1-5 — cường độ màu | Màu đậm hơn = biến động lớn hơn |
| 15 | drillDownBtn | DrilldownCell — xem chi tiết | Click ô để xem breakdown |
| 16 | currentValueDisplay | VarianceVO.currentValue — GT hiện tại | Giá trị kỳ hiện tại |
| 17 | priorValueDisplay | VarianceVO.priorValue — GT kỳ trước | Giá trị kỳ trước |
| 18 | absoluteChangeDisplay | VarianceVO.absoluteChange — Δ tuyệt đối | Chênh lệch tuyệt đối |
| 19 | percentageChangeDisplay | VarianceVO.percentageChange — Δ% | Chênh lệch phần trăm |
| 20 | drillDownModal | VarianceBreakdown — chi tiết biến động | Modal breakdown từng ô |
| 21 | applyThresholdBtn | Threshold thay đổi | Áp dụng ngưỡng mới |
| 22 | loadingState | Variance loading | Skeleton loading |
| 23 | errorState | Error state | Thông báo lỗi |

**§36A total: 23 rows. Status: PASS (>= 20).**

---

## 11. §36B Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: Time Series Analytics (Core — Analysis Service) defined | PASS | Header: Phân hệ TS |
| 2 | §36A Domain Traceability present (>= 20 rows) | PASS | §10: 23 rows |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 23 rows |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All 23 rows |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All 23 rows |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 10 PASS |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: BC-5 |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 20 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain |

---

## 12. §12 Damodaran BC Mapping

| Damodaran BC | TSX-002/b Mapping | Notes |
|---|---|---|
| BC-5: Performance KPIs | Variance, PercentageChange, Heatmap | Ma trận biến động KPI trên period spine |
| BC-3: Time Spine | PeriodId, Period comparison | Adjacent period-over-period comparison |

**TSX-002/b là tab phân tích biến động (variance analysis) của ma trận chỉ tiêu. BC-5 (Performance KPIs) cho KPI × kỳ; BC-3 (Time Spine) cho adjacent period comparison.**

---

## 13. §13 I18N Keys

| Key | Label |
|---|---|
| TSX002B_1 | Phân Tích Biến Động |
| TSX002B_2 | Biến động |
| TSX002B_3 | Thay đổi tuyệt đối |
| TSX002B_4 | Thay đổi phần trăm |
| TSX002B_5 | Ngưỡng |
| TSX002B_6 | Ngưỡng biến động (%) |
| TSX002B_7 | Tích cực |
| TSX002B_8 | Tiêu cực |
| TSX002B_9 | Trung lập |
| TSX002B_10 | N/A |
| TSX002B_11 | Bảng màu |
| TSX002B_12 | Đỏ-Xanh |
| TSX002B_13 | Xanh Dương-Cam |
| TSX002B_14 | Đơn sắc |
| TSX002B_15 | Xem chi tiết |
| TSX002B_16 | Giá trị hiện tại |
| TSX002B_17 | Giá trị kỳ trước |
| TSX002B_18 | Kỳ |
| TSX002B_19 | Chỉ số |
| TSX002B_20 | Không có dữ liệu |

**§13 total: 20 keys. Format: `{BC}_{N}`. Status: PASS (>= 15).**

---

## 14. Liên kết

- Parent: [TSX-002/a](./a/SPEC.md)
- Domain: [TSX-002/b/domain/design.md](./domain/design.md)
- Upstream: TSX-002/a (metric grid data, period list)
- Downstream: ANL, HOM (consume variance matrix data for KPI highlights)
