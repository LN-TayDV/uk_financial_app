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

## 10. §36A Domain Traceability

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | heatmapTitle | "Ma trận chỉ tiêu × kỳ" | Tiêu đề trang ma trận KPI |
| 2 | presetPackSelector | PresetPackVO — gói chỉ tiêu | Dropdown chọn gói preset (Sinh lời, Thanh khoản...) |
| 3 | grainSelector | Grain (M/Q/Y) — độ mịn kỳ | Độ phân giải (default Q) |
| 4 | periodRangeSelector | From/To period — dải kỳ | Khoảng thời gian hiển thị |
| 5 | heatmapTable | MetricRow[] — ma trận metric | Bảng: hàng = metric, cột = kỳ |
| 6 | heatmapMetricRow | MetricRow — dòng chỉ tiêu | Một dòng trên ma trận |
| 7 | heatmapMetricLabel | MetricRow.metricName — tên metric | Tên chỉ tiêu (VD: ROE, DSO) |
| 8 | heatmapPeriodCol | PeriodId — cột kỳ | Tiêu đề cột mỗi kỳ |
| 9 | heatmapCell | MetricRow.values[] — giá trị ô | Giá trị KPI tại ô |
| 10 | heatmapColorPositive | Delta > 0 — xanh | Ô màu xanh: tăng trưởng tốt |
| 11 | heatmapColorNegative | Delta < 0 — đỏ | Ô màu đỏ: giảm |
| 12 | heatmapColorNeutral | Delta = 0 | Ô trung tính (trắng/xám) |
| 13 | heatmapGradientScale | Color legend — thang màu | Chú giải màu heatmap |
| 14 | heatmapToggle | Toggle heatmap mode | Bật/tắt overlay màu Δ% |
| 15 | drillDownRow | Drill into metric row | Click dòng → mở TSX-001/a với metric đó |
| 16 | certifiedBadge | Period certified indicator | Badge CERT cho kỳ đã chốt số |
| 17 | exportBtn | Export matrix XLSX | Xuất ma trận ra Excel |
| 18 | loadingState | Matrix loading | Skeleton loading |
| 19 | errorState | Error message | Thông báo lỗi + retry |

**§36A total: 19 rows. Status: PASS (>= 10).**

---

## 11. §36B Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: Time Series Analytics (Core — Analysis Service) defined | PASS | Header: Phân hệ TS |
| 2 | §36A Domain Traceability present (>= 10 rows) | PASS | §10: 19 rows |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 19 rows |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All 19 rows |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All 19 rows |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 10 PASS |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: BC-3, BC-4, BC-5 |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 23 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain |

---

## 12. §12 Damodaran BC Mapping

| Damodaran BC | TSX-002/a Mapping | Notes |
|---|---|---|
| BC-3: Time Spine | TuKy/DenKy, PeriodId, Grain | Ma trận × kỳ trên period spine |
| BC-4: Liquidity Cycles | DIO/DPO/CCC in pack | Pack Thanh khoản/WC/Dòng tiền |
| BC-5: Performance KPIs | MetricRow, heatmap color | Ma trận KPI × kỳ với heatmap Δ% |

**TSX-002/a là ma trận chỉ tiêu × kỳ (heatmap). Damodaran BC-3 (Time Spine), BC-4 (Liquidity), BC-5 (Performance KPIs) đều áp dụng.**

---

## 13. §13 I18N Keys

| # | Key | Element | Default VN |
|---|---|---|---|
| 1 | `tsx_002_title` | Page title | Ma trận chỉ tiêu × kỳ |
| 2 | `tsx_002_pack` | Pack label | Gói chỉ tiêu |
| 3 | `tsx_002_pack_sinh_loi` | Pack: Sinh lời | Sinh lời |
| 4 | `tsx_002_pack_thanh_khoan` | Pack: Thanh khoản | Thanh khoản |
| 5 | `tsx_002_pack_wc` | Pack: WC | Vốn lưu động |
| 6 | `tsx_002_pack_don_bay` | Pack: Đòn bẩy | Đòn bẩy |
| 7 | `tsx_002_pack_distress` | Pack: Distress | Cảnh báo khó khăn |
| 8 | `tsx_002_pack_dong_tien` | Pack: Dòng tiền | Dòng tiền |
| 9 | `tsx_002_from_period` | From period label | Từ kỳ |
| 10 | `tsx_002_to_period` | To period label | Đến kỳ |
| 11 | `tsx_002_heatmap_toggle` | Heatmap toggle label | Heatmap Δ% |
| 12 | `tsx_002_heatmap_positive` | Positive label | Tăng trưởng |
| 13 | `tsx_002_heatmap_negative` | Negative label | Giảm |
| 14 | `tsx_002_heatmap_neutral` | Neutral label | Ổn định |
| 15 | `tsx_002_btn_open_ts01` | Open TS-01 button | Mở TS-01 chart |
| 16 | `tsx_002_btn_save_preset` | Save preset button | Lưu preset |
| 17 | `tsx_002_btn_export` | Export button | Xuất Excel |
| 18 | `tsx_002_empty_pack` | Empty: no pack | Chọn gói chỉ tiêu hoặc tùy chỉnh hàng. |
| 19 | `tsx_002_loading` | Loading state | Đang tải ma trận... |
| 20 | `tsx_002_error` | Error state | Đã xảy ra lỗi khi tải. |
| 21 | `tsx_002_cert_badge` | CERT badge | CERT |
| 22 | `tsx_002_na_cell` | N/A cell | — |
| 23 | `tsx_002_drill_down` | Drill down tooltip | Xem chi tiết metric |

**§13 total: 23 keys. Format: `{bc}_{nnn}_{element}` (lowercase). Status: PASS (>= 15).**

---

## 14. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- SET-TS-01: [SET-TS-01.md](../SET-TS-01/)
