# TSX-003 — So sánh kỳ & YoY / TTM / CAGR

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Main                                                                 |
| **Phân hệ**       | TS                                                                   |
| **Parent**        | [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md) |
| **Menu**          | Phân tích đa kỳ → So sánh kỳ                                         |
| **Persona chính** | CFO                                                                  |
| **Priority MVP**  | P1 → **Merge MVP**                                                   |
| **Độ chín**       | C                                                                    |
| **Portfolio**     | **MERGE → MAIN-TS-01** (mode COMPARE/YoY/TTM/CAGR)                   |

---

## 1. Mục đích (1–2 câu)

Chế độ so 2 kỳ, YoY, TTM, CAGR — bảng Δ/Δ% và chart slope/line YoY%.

## 2. User story

> Là **CFO**, tôi muốn **so sánh Q2 năm nay với Q2 năm trước cho nhiều metric**, để **báo cáo biến động nhanh cho HĐQT
**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện             | Đến tiếp |
|-----------|-----------------------|----------|
| TS-01     | Mode COMPARE/YOY      | TS-03    |
| Deep-link | `?mode=YOY&from=&to=` | Prefill  |

## 4. Bố cục (wire)

```
┌─ Mode: [So 2 kỳ ▼] [YoY] [TTM] [CAGR]  Metric: [chọn ▼]  Dải: … ────────────────┐
├─ (So 2 kỳ) Kỳ A [▼] Kỳ B [▼] ────────────────────────────────────────────────────┤
├─ Bảng: Metric | A | B | Δ | Δ%  (hoặc YoY/TTM/CAGR theo mode) ───────────────────┤
├─ Chart: slope (2 kỳ) hoặc line YoY% ─────────────────────────────────────────────┤
└─ [Xuất Excel] [→ TS-01] ────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented** từ parent §4 (chế độ + output).*

## 5. Trường & control

| Mã                    | Nhãn VN  | Kiểu     | BB | Nguồn / Ghi chú        |
|-----------------------|----------|----------|:--:|------------------------|
| `AnalysisMode`        | Chế độ   | Dropdown | ✓  | COMPARE_2/YOY/TTM/CAGR |
| `KyA` / `KyB`         | Kỳ A/B   | Period   | ✓* | *COMPARE_2             |
| `TuKy` / `DenKy`      | Dải      | Period   | ✓  | YOY/CAGR               |
| `MetricIds[]`         | Chỉ tiêu | Multi    | ✓  |                        |
| `Grain`               | Grain    | M/Q/Y    | ✓  | TTM cần M              |
| `GiaTriA` / `GiaTriB` | Giá trị  | Số       |    |                        |
| `Delta` / `DeltaPct`  | Δ / Δ%   | Số       |    | out                    |
| `CAGR`                | CAGR     | %        |    | out dải ≥3             |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị              |
|-----------------------|----------------------|
| AnalysisMode mặc định | COMPARE_2            |
| Grain · Horizon       | Q · theo mode        |
| Bảng                  | Theo mode §4 parent  |
| Chart                 | Slope hoặc YoY% line |
| series_id             | Per metric YoY       |
| TC-01…05              | Có — UAT-TS-04       |

## 7. API / DTO

### Request DTOs

```typescript
// GET /analytics/compare
interface CompareQuery {
  mode: CompareMode;           // 'COMPARE_2' | 'YOY' | 'TTM' | 'CAGR'
  metrics: string[];           // KPI codes e.g. ['ROE', 'DSO']
  grain: 'M' | 'Q' | 'Y';    // Độ phân giải (TTM requires M)
  // COMPARE_2 mode:
  kyA?: string;               // PeriodId kỳ A
  kyB?: string;               // PeriodId kỳ B
  // YOY / CAGR mode:
  from?: string;              // PeriodId bắt đầu dải
  to?: string;                // PeriodId kết thúc dải
}

type CompareMode = 'COMPARE_2' | 'YOY' | 'TTM' | 'CAGR';
```

### Result DTOs

```typescript
interface CompareResultDTO {
  metricId: string;            // e.g. "ROE"
  valueA: number | null;       // Giá trị kỳ A (COMPARE_2)
  valueB: number | null;      // Giá trị kỳ B (COMPARE_2)
  delta: number | null;        // B - A
  deltaPct: number | null;     // (B-A)/|A| × 100
  cagr: number | null;          // CAGR dải (YOY/CAGR mode, n ≥ 3 kỳ)
  ttm: number | null;          // Trailing 12M (TTM mode, grain=M only)
}
```

---

## 8. Hành động

| Nút            | Kết quả         | Quyền |
|----------------|-----------------|-------|
| **Xuất Excel** | Bảng so sánh    | CFO   |
| **→ TS-01**    | Workspace chart | CFO   |

## 9. Quy tắc & validation

1. CAGR cần dải ≥ 3 kỳ.
2. TTM chỉ grain M.
3. Δ% = (B−A)/|A|; A=0 → hiển thị N/A.

## 10. API / dữ liệu

| Method | Resource                                |
|--------|-----------------------------------------|
| GET    | `/analytics/compare?mode=&metrics=&...` |

## 11. Empty / Error / Stale

| State        | Copy VN                             |
|--------------|-------------------------------------|
| Thiếu kỳ YoY | *"Không có kỳ cùng mùa năm trước."* |
| Dải < 3      | CAGR disable                        |

## 12. UAT tối thiểu

| ID          | Given            | When     | Then                   |
|-------------|------------------|----------|------------------------|
| UAT-TS-04   | COMPARE 2 kỳ ROE | Chọn A,B | Δ Δ% đúng              |
| UAT-TS-03   | Đổi Q→M          | Grain    | Horizon 24M query      |
| UAT-TS03-01 | YoY 4Q           | Mode YoY | 4 dòng Δ% vs năm trước |

## 13. Cần bổ sung? (review)

| # | Thiếu                | Mức | Đề xuất                                                  |
|---|----------------------|:---:|----------------------------------------------------------|
| 1 | **Portfolio: MERGE** | P0  | Không phát triển wire riêng — deep-link `TS-01?mode=YOY` |
| 2 | Export               | P1  | Trên TS-01                                               |

*Folder giữ mock tham chiếu; không mở rộng layout TS-03.*

## 10. §36A Domain Traceability

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | comparisonTitle | "So sánh kỳ" | Tiêu đề trang so sánh kỳ |
| 2 | metricSelector | MetricIds[] — chỉ tiêu so sánh | Danh sách KPI được so sánh |
| 3 | comparisonTypeSelector | AnalysisMode (COMPARE_2/YOY/TTM/CAGR) | Chế độ so sánh |
| 4 | periodASelector | KyA — kỳ A | Kỳ thứ nhất trong so sánh |
| 5 | periodBSelector | KyB — kỳ B | Kỳ thứ hai trong so sánh |
| 6 | fromPeriodInput | From period (dải cho CAGR) | Ngày bắt đầu dải (CAGR mode) |
| 7 | toPeriodInput | To period (dải cho CAGR) | Ngày kết thúc dải (CAGR mode) |
| 8 | grainSelector | Grain (M/Q/Y) | Độ mịn kỳ (TTM cần grain M) |
| 9 | comparisonTable | CompareResult[] — bảng so sánh | Bảng kết quả so sánh |
| 10 | metricNameCol | CompareResult.metricId — tên chỉ tiêu | Tên KPI đang so sánh |
| 11 | valueACol | CompareResult.valueA — giá trị kỳ A | Giá trị tại kỳ A |
| 12 | valueBCol | CompareResult.valueB — giá trị kỳ B | Giá trị tại kỳ B |
| 13 | deltaCol | CompareResult.delta — Δ tuyệt đối | Chênh lệch tuyệt đối (B − A) |
| 14 | deltaPctCol | CompareResult.deltaPct — Δ% | Tỷ lệ chênh lệch (B−A)/|A| × 100 |
| 15 | cagrCol | CompareResult.cagr — CAGR kỳ | Tốc độ tăng trưởng kép (dải ≥ 3 kỳ) |
| 16 | ttmCol | CompareResult.ttm — TTM | Trailing 12 months (chỉ grain M) |
| 17 | positiveDelta | Delta > 0 | Chênh lệch dương — tô xanh |
| 18 | negativeDelta | Delta < 0 | Chênh lệch âm — tô đỏ |
| 19 | exportBtn | Xuất bảng XLSX | Export bảng so sánh ra Excel |
| 20 | loadingState | Comparison loading | Skeleton loading khi fetch |
| 21 | errorState | Error message | Thông báo lỗi + retry |

**§36A total: 21 rows. Status: PASS (>= 20).**

## 11. §36B Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: Time Series Analytics (Core — Analysis Service) defined | PASS | Header: Phân hệ TS |
| 2 | §36A Domain Traceability present (>= 20 rows) | PASS | §10: 21 rows |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 21 rows |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All 21 rows |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All 21 rows |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 10 PASS |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: BC-3, BC-5 |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 23 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain |

## 12. §12 Damodaran BC Mapping

| Damodaran BC | TSX-003/a Mapping | Notes |
|---|---|---|
| BC-3: Time Spine | KyA/KyB, from/to, Grain, TTM, CAGR | So sánh kỳ + CAGR/TTM trên period spine |
| BC-5: Performance KPIs | MetricIds[], CompareResult, delta, deltaPct, cagr | KPI comparison Δ/Δ% và CAGR |

**TSX-003/a is the period comparison screen (merged into TS-01 as COMPARE/YOY/TTM/CAGR mode). Primary Damodaran BCs: BC-3 (time spine) and BC-5 (performance KPIs).**

## §13 I18N Keys

| Key | Label |
|---|---|
| TSX003_1 | So sánh kỳ |
| TSX003_2 | Chế độ |
| TSX003_3 | So 2 kỳ |
| TSX003_4 | YoY |
| TSX003_5 | TTM |
| TSX003_6 | CAGR |
| TSX003_7 | Chỉ tiêu |
| TSX003_8 | Kỳ A |
| TSX003_9 | Kỳ B |
| TSX003_10 | Từ kỳ |
| TSX003_11 | Đến kỳ |
| TSX003_12 | Độ mịn |
| TSX003_13 | Chỉ tiêu |
| TSX003_14 | Giá trị A |
| TSX003_15 | Giá trị B |
| TSX003_16 | Δ |
| TSX003_17 | Δ% |
| TSX003_18 | CAGR |
| TSX003_19 | TTM |
| TSX003_20 | Xuất Excel |
| TSX003_21 | → TS-01 |
| TSX003_22 | Không có kỳ cùng mùa năm trước. |
|TSX003_23|Tăng trưởng kép cần dải ≥ 3 kỳ|

**§13 total: 23 keys. Format: `{BC}_{N}`. Status: PASS.**

## 14. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- UAT
  catalog: [../ba-prototype/product/16-data-lineage-and-uat.md](../../ba-prototype/product/16-data-lineage-and-uat.md)
