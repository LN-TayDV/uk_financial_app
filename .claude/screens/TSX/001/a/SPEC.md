# TSX-001 — Workspace Đa kỳ (bảng × chart)

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Main                                                                 |
| **Phân hệ**       | TS                                                                   |
| **Parent**        | [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md) |
| **Menu**          | Phân tích đa kỳ → Workspace                                          |
| **Persona chính** | CFO, KTT, GD                                                         |
| **Priority MVP**  | P0                                                                   |
| **Độ chín**       | A                                                                    |

---

## 1. Mục đích (1–2 câu)

Workspace chọn metric + dải kỳ — bảng cột=kỳ đồng bộ chart line/area; trái tim trải nghiệm table & time-series.

## 2. User story

> Là **CFO**, tôi muốn **chọn ROE và 2 metric khác trên 8 quý**, để **phân tích linh hoạt như Excel model có governance
**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện                | Đến tiếp      |
|-----------|--------------------------|---------------|
| CFO-01    | Mở TS cùng dải           | TS-01 prefill |
| HOME      | Lối tắt Đa kỳ            | TS-01         |
| Deep-link | `?metrics=ROE&from=&to=` | Prefill       |

## 4. Bố cục (wire)

```
┌─ Grain: ( ) Tháng (•) Quý ( ) Năm   Dải: [2023-Q1] → [2026-Q2]   Mode: RANGE ▼ ─┐
│ Metric: [ROE #30 ▼] [+ Thêm series]   Scenario: Actual ▼   Chỉ CERT: ☑          │
├─ KPI tóm tắt: Kỳ cuối | Δ QoQ | Δ YoY | CAGR dải | TTM (nếu M) ────────────────┤
├────────────────────────────┬────────────────────────────────────────────────────┤
│ BẢNG (cột = từng kỳ)       │ CHART line/area đa series                          │
├────────────────────────────┴────────────────────────────────────────────────────┤
│ [Xuất Excel] [Mở Explain] [Lưu view] [Gửi sang CFO-01]                          │
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn VN       | Kiểu        | BB | Nguồn / Ghi chú |
|------------------|---------------|-------------|:--:|-----------------|
| `Grain`          | Tháng/Quý/Năm | Radio       | ✓  |                 |
| `TuKy` / `DenKy` | Dải           | Period      | ✓  | SET-TS-02 max   |
| `AnalysisMode`   | Mode          | Enum        | ✓  | RANGE default   |
| `MetricIds[]`    | Metric        | Multi       | ✓  | `#CT` / kpiCode |
| `OnlyCertified`  | Chỉ CERT      | Checkbox    |    |                 |
| `Scenario`       | Kịch bản      | Dropdown    |    | Actual          |
| `TablePivot`     | Pivot         | Enum        |    | Kỳ=cột default  |
| `KpiTomTat`      | KPI tóm tắt   | Label group |    | Cuối, Δ, CAGR   |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                                |
|-----------------------|----------------------------------------|
| AnalysisMode mặc định | RANGE                                  |
| Grain · Horizon       | Q · SET-TS-01 default 12Q              |
| Bảng                  | Cột=kỳ, hàng=metric + Δ/CERT           |
| Chart                 | Line/area max 8 series; brush lọc bảng |
| series_id             | Dynamic per metric                     |
| TC-01…05              | Có                                     |

## 7. Hành động

| Nút                 | Kết quả            | Quyền |
|---------------------|--------------------|-------|
| **Xuất Excel**      | = bảng hiển thị    | CFO   |
| **Mở Explain**      | UI-EXPLAIN ô chọn  | Xem   |
| **Lưu view**        | SET-TS-01 favorite | CFO   |
| **Gửi sang CFO-01** | Deep-link cùng dải | CFO   |

## 8. Quy tắc & validation

1. Max 8 series/chart.
2. Kỳ thiếu: `—`; chart gap.
3. Brush chart → lọc cột bảng.

## 9. API / dữ liệu

| Method | Resource                                                     |
|--------|--------------------------------------------------------------|
| GET    | `/analytics/matrix?metrics=&grain=&from=&to=&certifiedOnly=` |
| GET    | `/analytics/series?series_id=&from=&to=`                     |
| POST   | `/formulas/evaluate-range`                                   |

## 10. Empty / Error / Stale

| State        | Copy VN                                       |
|--------------|-----------------------------------------------|
| Không metric | *"Chọn ít nhất một chỉ tiêu."*                |
| Dải trống    | *"Không có dữ liệu trên dải — [Nạp lịch sử]"* |

## 11. UAT tối thiểu

| ID        | Given       | When   | Then                     |
|-----------|-------------|--------|--------------------------|
| UAT-TS-01 | 8Q ROE CERT | RANGE  | Bảng 8 cột + line 8 điểm |
| UAT-TS-05 | Brush 4 quý | Chart  | Bảng lọc 4 cột           |
| UAT-TS-06 | Only CERT   | Toggle | Ẩn quý nháp              |
| UAT-TS-07 | Export      | Excel  | Khớp bảng                |

## 12. Cần bổ sung? (review)

| # | Thiếu                | Mức | Đề xuất |
|---|----------------------|:---:|---------|
| 1 | UI-PERIOD-BAR shared | P0  | G1      |

## 13. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](../../00-quy-tac-bang-time-series-da-ky.md)
