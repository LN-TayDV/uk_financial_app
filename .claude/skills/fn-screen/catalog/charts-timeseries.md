# Catalog — Charts & Time-series

> Chọn **đúng loại chart** và **đặt tên series** trước khi vẽ UI.  
> **Rule sản phẩm:** mọi insight = **Bảng + Time-series + Đa kỳ** — [00-quy-tac-bang…](../../financial-screens/00-quy-tac-bang-time-series-da-ky.md) · Hub [09](../../financial-screens/TS/README.md).

---

## 1. Quy ước series (bắt buộc)

Mỗi điểm dữ liệu theo schema trong [../05-huong-dan-prototype.md](../05-huong-dan-prototype.md) + contract đa kỳ:

`series_id` · `period_id` · `grain` · `value` · `scenario` · `certification_id?` · `quality_flag`

### 1.1 Danh mục series toàn hệ thống

| series_id | Grain | Horizon mặc định | Max hỗ trợ | Phân hệ | Mục đích |
|-----------|-------|------------------|------------|---------|----------|
| `cash.balance` | D | 90D | 365D | CF-01, HOME | Số dư thực |
| `cash.in_out` | D/W | 13W | 26W | CF-01/02 | Thu/chi |
| `cash.fcf` | M/Q/Y | 12–36M / 5Y | 60M / 10Y | CF-03, TS | FCF |
| `cash.forecast_accuracy` | W | 13W | 26W | CF-02 | MAPE mock |
| `ar.aging_snapshot` | D (EOD) | kỳ mới nhất | — | APAR-01 | Buckets (không TS dài) |
| `ap.aging_snapshot` | D (EOD) | kỳ mới nhất | — | APAR-02 | Buckets |
| `ar.dso` | M | **24M** | 60M | APAR, CFO, HOME, TS | Xu hướng |
| `ap.dpo` | M | **24M** | 60M | APAR, CFO, TS | Xu hướng |
| `ccc` | M | 24M | 60M | CF/APAR/TS | CCC |
| `cfo.roe` | Q/M | **8–12Q** | 20Q / 60M | CFO-01, TS | ROE |
| `cfo.dupont_parts` | Q/M | 8Q | 20Q | CFO-01 | Biên · VQ · Đòn bẩy |
| `cfo.zscore` | Q | **12Q** | 20Q | CFO-02, TS | Z |
| `cfo.project_cf` | Y | Life dự án | 30Y | CFO-03 | CF dự án |
| `cfo.fcfe` | M/Q | 12–24M | 60M | CFO-04 | FCFE Base/Sim |
| `covenant.headroom` | M | 12M | 60M | HOME, CFO | % ngưỡng |
| `mkt.rf` | D/M | 3Y | 10Y | SET-CFO | Rf |
| `mkt.erp` | M | 10Y | 20Y | SET-CFO | ERP |
| `mkt.fx_usdvnd` | D | 1–3Y | 10Y | CF đa tiền | FX |
| `ind.dso_median` | Y | 5Y | 10Y | APAR/CFO | Peer |
| `bctc.dt` / `bctc.lnst` / … | Q/M/Y | theo pack | 10Y | DATA→TS | Fact thô |
| `ts.custom` | any | user | spine | TS Hub | Metric FORM evaluate-range |

**Đã loại khỏi catalog (Out of scope):** `exp.*`, `gl.*`, `bank.rec_match_rate`.

---

## 2. Catalog loại chart

| Chart | Dùng khi | Tránh khi |
|-------|----------|-----------|
| Line | 1–3 chuỗi xu hướng đa kỳ | >5 series chồng |
| Column / Bar | So kỳ, thu vs chi | Quá nhiều category — Top N |
| Stacked column | Aging, cơ cấu | Cần absolute rõ → grouped |
| 100% stacked | Tỷ trọng | |
| Area / stacked area | Scenario thanh khoản | |
| Waterfall | Cầu nối ROE/FCF/WC | |
| Tree / cascade | Dupont (1 kỳ) | Thay thế bảng RANGE |
| Donut | ≤5 phần (NH) | Nhiều slice |
| Bullet | Hạn mức / target | |
| Gauge | Z-zone, headroom (kỳ cuối) | Nhiều gauge/trang |
| Heatmap | **Metric × kỳ**, BP×tháng | Thay số gốc trên bảng |
| Scatter | Biên × vòng quay | |
| Tornado | Sensitivity NPV | |
| Fan / ribbon | P10–P90 forecast | |
| Gantt / calendar | Lịch AP due | |
| Sparkline | KPI card / lưới | Chart chính |
| Slope | So 2 kỳ nhiều metric | RANGE dài |
| Small multiples | 1 metric × nhiều năm | |

---

## 3. Ma trận Chart × Màn (bắt buộc + Table)

| Màn | Bảng đa kỳ | Chart chính | Chart phụ | series_id | Mode mặc định |
|-----|:----------:|-------------|-----------|------------|---------------|
| HOME-00 | Spark+12M top | Line 12–24M KPI | — | `cash.*`, `ar.dso`, `cfo.roe` | RANGE |
| CF-01 | Ngày/tuần | Column thu/chi; Donut NH | Line số dư | `cash.in_out`, `cash.balance` | RANGE 30–90D |
| CF-02 | 13W × scenario + Actual 12M cạnh | Area 3 scenario | Gap bar | `cash.in_out` | RANGE+Fwd |
| CF-03 | Năm/quý B03 (5Y) | Waterfall LCTT | Line FCF | `cash.fcf` | RANGE 5Y |
| APAR-01 | DSO 24M | Stacked aging | Line DSO | `ar.*` | RANGE |
| APAR-02 | DPO 24M | Calendar AP | Stacked AP | `ap.*` | RANGE |
| CFO-01 | **Kỳ × ROE + 3 nhân tố** | Line ROE dải | Tree+Waterfall Δ (kỳ chọn) | `cfo.roe`, `cfo.dupont_parts` | **RANGE 8Q** |
| CFO-02 | Z theo quý | Line Z + band | Gauge kỳ cuối | `cfo.zscore` | **RANGE 12Q** |
| CFO-03 | CF theo năm dự án | Bar NPV/IRR | Tornado | `cfo.project_cf` | RANGE Y |
| CFO-04 | Base vs Sim theo kỳ | Area FCFE | Heatmap ±10% | `cfo.fcfe` | COMPARE/RANGE |
| HOME-00 `#home00-multiseries` | User pivot | Multi-line | Brush | bất kỳ | RANGE |
| HOME-00 `#home00-matrix` | Metric × kỳ | Heatmap Δ% | — | pack | RANGE |
| HOME-00 `#home00-compare2` | A/B/Δ/YoY/CAGR | Slope / YoY% | — | chọn | COMPARE/YOY |
| FORM | — | Optional spark sau Evaluate | — | OUT | — |

---

## 4. Encoding màu

| Ý nghĩa | Encoding |
|---------|----------|
| Thu / dương | Xanh |
| Chi / âm | Đỏ hoặc xám đậm |
| Cảnh báo | Vàng |
| Nguy hiểm | Đỏ |
| Mục tiêu / covenant | Nét đứt |
| Forecast | Nét đứt + fill mờ |
| Actual | Nét liền đậm |
| Kỳ chưa CERT | Nét chấm / hatch trên chart + badge bảng |

---

## 5. Acceptance chart (copy vào prototype)

| ID | Điều kiện đạt |
|----|----------------|
| CH-01 | Legend tiếng Việt |
| CH-02 | Tooltip có đơn vị ₫ / % / ngày + `periodId` |
| CH-03 | Click / brush → lọc **bảng** (TC-02) |
| CH-04 | Empty / gap khi kỳ thiếu — không nội suy trên bảng |
| CH-05 | Aging: Σ bucket = tổng còn nợ (±1₫) |
| CH-06 | Scenario đổi → line/area đổi (CF-02, CFO-04) |
| CH-07 | Horizon đổi (12↔24↔36M) → table+chart cùng query |
| CH-08 | YoY/QoQ/TTM/CAGR cột bảng khớp công thức catalog |

---

## 6. Pattern chuỗi thời gian hay dùng

| Pattern | Mô tả | Chart | Bảng cột |
|---------|-------|-------|----------|
| Level | Số dư, ROE | Line | Giá trị |
| Flow | Thu/chi kỳ | Column | Giá trị |
| Cumulative | Σ net | Area | Cumul |
| YoY/QoQ | % đổi | Bar % | Δ% · YoY% |
| Gap | Actual − Forecast | Variance bar | Gap |
| Band | P10–P90 | Fan | — |
| MA / TTM | 12M lăn | Line overlay | TTM |
| CAGR | Dải ≥3 kỳ | Annotation | CAGR |

---

## 7. Period spine — grain & horizon (SSOT số)

| Grain | Default view | Prefets nhanh | Hard max |
|-------|--------------|---------------|----------|
| D | 30 / 90 | 7, 30, 90, 365 | 365 |
| W | 13 | 4, 13, 26 | 52 |
| M | **24** | 12, 24, 36, 60 | 60 |
| Q | **8–12** | 4, 8, 12, 20 | 20 |
| Y | **5** | 3, 5, 10 | 10 |

---

*Khi thêm màn mới: cập nhật §1 và §3 cùng lúc. Không thêm series EXP/ACC.*
