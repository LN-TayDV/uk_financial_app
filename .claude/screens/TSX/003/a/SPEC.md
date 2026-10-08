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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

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
