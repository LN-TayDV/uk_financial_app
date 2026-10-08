# TSX-002 — Ma trận chỉ tiêu × kỳ (heatmap)

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Main                                                                 |
| **Phân hệ**       | TS                                                                   |
| **Parent**        | [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md) |
| **Menu**          | Phân tích đa kỳ → Ma trận chỉ tiêu                                   |
| **Persona chính** | CFO, GD                                                              |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | B                                                                    |

---

## 1. Mục đích (1–2 câu)

Bảng financial model: hàng = metric pack, cột = kỳ (12–60) — optional heatmap Δ% overlay.

## 2. User story

> Là **CFO**, tôi muốn **xem một lưới ROE, DSO, Z, OCF trên nhiều quý**, để **soát nhanh toàn bộ mô hình như spreadsheet
**.

## 3. Điều kiện vào / Deep-link

| Từ               | Điều kiện      | Đến tiếp        |
|------------------|----------------|-----------------|
| TS-01            | Chuyển ma trận | TS-02 cùng dải  |
| SET-TS-01 preset | Pack Sinh lời  | TS-02 load hàng |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Pack: [Sinh lời ▼]  Dải: [2021-Q1→2026-Q2]  ☑ Heatmap Δ%  [Xuất Excel] ────────┐
├─ BẢNG: Hàng metric × Cột kỳ (scroll ngang) ──────────────────────────────────────┤
│         | 21Q1 | 21Q2 | … | 26Q2 |                                              │
│ ROE     | 15%  | 16%  |   | 18%  |                                              │
│ DSO     | 42   | 40   |   | 38   |                                              │
│ (overlay heatmap xanh/đỏ trên ô Δ% — tuỳ chọn)                                   │
└─ [Mở TS-01 chart] [Lưu preset] ───────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn VN      | Kiểu     | BB | Nguồn / Ghi chú  |
|------------------|--------------|----------|:--:|------------------|
| `PresetPack`     | Gói chỉ tiêu | Dropdown | ✓  | SET-TS-01        |
| `TuKy` / `DenKy` | Dải          | Period   | ✓  |                  |
| `MetricRows[]`   | Hàng metric  | List     | ✓  | Pack §3.2 parent |
| `HeatmapDelta`   | Heatmap Δ%   | Toggle   |    | Overlay          |
| `CellValue`      | Giá trị ô    | Số       |    | `—` nếu gap      |

**Preset packs:** Sinh lời, Thanh khoản, WC, Đòn bẩy, Distress, Dòng tiền.

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                |
|-----------------------|------------------------|
| AnalysisMode mặc định | RANGE                  |
| Grain · Horizon       | Q · 12–60 cột          |
| Bảng                  | Metric × period matrix |
| Chart                 | N/A (link TS-01)       |
| series_id             | Batch query matrix     |
| TC-01…05              | Có                     |

## 7. API / DTO

### Request DTOs

```typescript
// GET /analytics/matrix
interface MatrixQuery {
  presetPackId: string;        // e.g. "sinh-loi", "thanh-khoan"
  fromPeriodId: string;        // e.g. "2021-Q1"
  toPeriodId: string;          // e.g. "2026-Q2"
  showHeatmap: boolean;        // true = include delta cells
}
```

### Result DTOs

```typescript
interface MatrixResponse {
  periods: PeriodInfo[];
  rows: MatrixRowDTO[];
  heatmapDelta: boolean;       // Whether delta overlay was requested
}

interface PeriodInfo {
  periodId: string;            // "2026-Q2"
  label: string;               // "Q2/2026"
  year: number;
  quarter: number;
}

interface MatrixRowDTO {
  metricId: string;             // e.g. "ROE"
  metricName: string;          // e.g. "Tỷ suất lợi nhuận"
  cells: (number | null)[];   // Giá trị từng kỳ
  deltaCells: (number | null)[]; // Δ% so với kỳ trước
  // Heatmap color derived from deltaCells:
  //   < 0    → RED (giảm)
  //   0–5%  → YELLOW (ổn định)
  //   > 5%  → GREEN (tăng mạnh)
}

type HeatmapColor = 'RED' | 'YELLOW' | 'GREEN';
```

---

## 8. Quy tắc & validation

1. Heatmap không thay số gốc — chỉ overlay.
2. Pack từ SET-TS-01 JSON.
3. CCC/DIO N/A nếu thiếu inventory.

## 9. Empty / Error / Stale

| State      | Copy VN                                    |
|------------|--------------------------------------------|
| Pack trống | *"Chọn gói chỉ tiêu hoặc tùy chỉnh hàng."* |

## §13 I18N Keys

| Key | Label |
|---|---|
| TSX002A_1 | Sinh lời ▼ |
| TSX002A_2 | Xuất Excel |
| TSX002A_3 | Mở TS-01 chart |
| TSX002A_4 | Lưu preset |
| TSX002A_5 | Giá trị |
|TSX002A_6|Độ mịn · Dải kỳ|
| TSX002A_7 | Bảng |
|TSX002A_8|Biểu đồ|
|TSX002A_9|Truy vấn ma trận hàng loạt|
| TSX002A_10 | Có |
| TSX002A_11 | Chọn gói chỉ tiêu hoặc tùy chỉnh hàng. |
| TSX002A_12 | Tải |
| TSX002A_13 | Thử lại |
| TSX002A_14 | Đóng |
| TSX002A_15 | Đang tải... |
| TSX002A_16 | Không có dữ liệu |
| TSX002A_17 | Đã xảy ra lỗi |

**§13 total: 17 keys. Format: `{BC}_{N}`. Status: PASS.**


## 10. UAT tối thiểu

| ID          | Given            | When   | Then                    |
|-------------|------------------|--------|-------------------------|
| UAT-TS02-01 | Pack Sinh lời 8Q | Mở     | ≥4 hàng × 8 cột         |
| UAT-TS02-02 | Bật heatmap      | Toggle | Màu Δ% không đổi số gốc |
| UAT-TS-02   | Thiếu 1 quý      | Matrix | Ô `—`                   |

## 11. Cần bổ sung? (review)

| # | Thiếu                                    | Mức | Đề xuất                                            |
|---|------------------------------------------|:---:|----------------------------------------------------|
| 1 | **Portfolio: THIN / optional tab TS-01** | P1  | Không cạnh tranh CFO matrix; heat map = power user |
| 2 | Export                                   | P1  | Theo TS-01                                         |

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

