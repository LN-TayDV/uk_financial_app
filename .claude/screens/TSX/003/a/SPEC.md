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

## 14. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- UAT
  catalog: [../ba-prototype/product/16-data-lineage-and-uat.md](../../ba-prototype/product/16-data-lineage-and-uat.md)
