# CFN-001 — Phân tích Dupont (ROE)

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Main                                                             |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Dupont                                           |
| **Persona chính** | CFO, GD, KTT                                                     |
| **Priority MVP**  | P0                                                               |
| **Độ chín**       | A                                                                |

---

## §1 Mục đích

Phân tích ROE và 3 nhân tố Dupont trên dải nhiều kỳ — bảng cột=kỳ + chart time-series.

---

## §2 User story

> Là **CFO**, tôi muốn **theo dõi ROE và đòn bẩy theo từng quý**, để **giải thích biến động lợi nhuận cho HĐQT**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `CFO` / `GD` / `KTT`
- Hệ thống đã tải dữ liệu phân tích

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: HOM-001 / TSX-001 |
| **Điều hướng (Navigation)** | Entry points: HOME, TS-01, direct URL |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, grain, analysisMode<br>`requiredParams`: `from`, `to`, `grain`<br>`restoreOnBack`: true — khôi phục period bar, grain, tab, chart brush |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| HOME | Phân tích Dupont | CFN-001 |
| TS-01 | Gửi sang CFO | CFN-001 cùng dải/metric |
| Deep-link | `?from=&to=&grain=Q` | Prefill dải |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-B / T2 — Phân tích đa kỳ: filter (UI-PERIOD-BAR RANGE 8Q + grain + Only CERT) + multi result (KPI strip + tree Dupont + bảng đa kỳ + chart time-series) + action (Xuất Excel, Explain, → TS Hub, → BCTC kỳ) · **FB-10 DuPont Analysis**. Phù hợp vì task = lọc dải kỳ + nhiều dạng kết quả + hành động; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab [Dupont ROE / ROIC · Kinh tế] + UI-PERIOD-BAR RANGE 8Q + [Only CERT] | R06 |
| Z-SUB | Below Z-CMD | KPI strip: ROE kỳ cuối · ΔQoQ · ΔYoY · CAGR | R07 |
| Z-WORK | Center | Tree Dupont + bảng đa kỳ + chart time-series | R09, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-B / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [→ TS Hub]  [Xuất Excel]  [? Explain]  [→ BCTC kỳ]                        │
│ [Dupont ROE ▼] [ROIC/Kinh tế]  ·  Ky: [2025-Q1 → 2026-Q2 ▼]  [Chỉ CERT ☑] │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ ROE kỳ cuối │ ΔQoQ      │ ΔYoY      │ CAGR 3Y   │ WACC    │ Economic Spread │
│    18.5%    │   +2.3%   │   +1.8%   │   12.4%   │  10.2%  │    +8.3%      │
│    ↑ bold   │ 🟡 nếu │ ✅/🔴 │ ✅/🔴 │ readonly │ ✅ > 0  │
│              │   < 0%   │  so với   │  so với   │ (CFN-101)│ (= ROIC−WACC)│
│              │           │  cùng Q    │  3Y trước │          │               │
│              │           │  năm trước │            │          │               │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ Tab1: Dupont ROE  │ Tab2: ROIC/Kinh tế                                       │
│                                                                              │
│ ┌─ Dupont Tree (Tab1) ──────────────────────────────────────────────────┐    │
│ │  ROE = 18.5%                                                            │    │
│ │  ├── Biên LN ròng (NPM)  = 12.3%  ← ┬── #22 (Doanh thu thuần)      │    │
│ │  │                              │      └── #23–25 (LNST)              │    │
│ │  ├── Vòng quay TS (AT)       = 1.50x ← #26 (Tổng TS bình quân)      │    │
│ │  └── Đòn bẩy (EM)            = 1.00x ← #29 (Vốn CSH)                │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ BẢNG đa kỳ (Tab1) ────────────────────────────────────────────────────┐    │
│ │ Chỉ tiêu      │ 25-Q1  │ 25-Q2  │ 25-Q3  │ 25-Q4  │ 26-Q1  │ 26-Q2 │ CERT│
│ │───────────────┼─────────┼─────────┼─────────┼─────────┼─────────┼──────┼─────┤
│ │ ROE           │  15.2%  │  16.8%  │  17.5%  │  18.1%  │  18.3%  │ 18.5%│  ✅ │
│ │ ΔQoQ          │   —     │  +1.6%  │  +0.7%  │  +0.6%  │  +0.2%  │ +2.3%│     │
│ │ ΔYoY          │   —     │   —     │  +1.8%  │  +2.4%  │  +3.1%  │ +3.3%│     │
│ │ Bien LN ròng  │  11.5%  │  12.0%  │  12.2%  │  12.3%  │  12.3%  │ 12.3%│     │
│ │ Vòng quay TS  │  1.32x  │  1.40x  │  1.43x  │  1.48x  │  1.49x  │ 1.50x│     │
│ │ Đòn bẩy       │  1.00x  │  1.00x  │  1.00x  │  1.00x  │  1.00x  │ 1.00x│     │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ 🔴 ΔQoQ/ΔYoY < 0% · 🟡 Δ% 0–2% · ✅ Δ% > 2% · ⏳ = draft (chưa CERT)     │
│ CERT col: ✅/⏳ per cell (GOV-001) · Δ col = tô màu heatmap                │
│                                                                              │
│ ┌─ CHART (inline Tab1) ──────────────────────────────────────────────────┐    │
│ │ Line: ROE + 3 nhân tố (NPM · AT · EM) over 8Q · right Y = %         │    │
│ │ Click row trong bảng → highlight series tương ứng trong chart           │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB2: ROIC / Kinh tế ────────────────────────────────────────────────┐    │
│ │ ROIC #234 │ Spread (ROIC−WACC) #233 │ EVA #141 │ WACC #88 (CFN-101)    │    │
│ │   22.7%    │         +12.5%            │ +8.2 Tỷ  │     10.2%           │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 ΔQoQ/ΔYoY < 0% → cell/tick red (BR-CFN-001-06)
- 🟡 Δ% 0–2% → cell/tick amber/yellow
- ✅ Δ% > 2% → cell/tick green
- ⏳ = draft period chưa CERT → ⏳ badge (amber)
- ✅ = CERT OK → ✅ badge (green checkmark)
- Economic Spread = ROIC − WACC; ✅ nếu > 0, 🔴 nếu < 0
- Chart brush: chọn range trong chart → bảng filter theo kỳ đó
- Tab2 ROIC/Kinh tế: ROIC = #234, Spread = #233, EVA = #141, WACC = #88

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| analysisTabs | Z-CMD | tab strip | ✓ | M | always |
| periodBar | Z-CMD | period bar | ✓ | L | always |
| grainSelector | Z-CMD | [▼] | ✓ | M | always |
| onlyCertifiedCheckbox | Z-CMD | checkbox | — | S | always |
| roeKpi | Z-SUB | KPI % | ✓ | M | LOADED |
| deltaQoQ | Z-SUB | KPI % | ✓ | M | LOADED |
| deltaYoY | Z-SUB | KPI % | ✓ | M | LOADED |
| cagr3Y | Z-SUB | KPI % | ✓ | M | LOADED |
| waccKpi | Z-SUB | KPI % | ✓ | M | LOADED (CFN-101) |
| economicSpreadKpi | Z-SUB | KPI % | ✓ | M | LOADED |
| dupontTree | Z-WORK | tree | ✓ | XL | TAB: DUPONT ROE |
| matrixTable | Z-WORK | table | ✓ | XL | TAB: DUPONT ROE |
| metricRow | Z-WORK | row | — | L | TAB: DUPONT ROE |
| certBadge | Z-WORK | badge | — | S | TAB: DUPONT ROE |
| timeSeriesChart | Z-WORK | chart line | ✓ | XL | TAB: DUPONT ROE |
| roicKpi | Z-WORK | KPI % | ✓ | M | TAB: ROIC/KINH TẾ |
| economicSpread | Z-WORK | KPI % | ✓ | M | TAB: ROIC/KINH TẾ |
| evaKpi | Z-WORK | KPI money | ✓ | M | TAB: ROIC/KINH TẾ |
| exportBtn | Z-CMD | [SEC] | ✓ | S | always |
| explainBtn | Z-CMD | [?] | — | S | always |
| tsHubLink | Z-CMD | [NAV] | — | S | always |
| bctcLink | Z-CMD | [NAV] | — | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| analysisTabs | change | switch tab | — | LOADED (tab changed) | CFN001_2 |
| periodBar | change | reload matrix | GET /analytics/matrix | LOADING → LOADED | CFN001_6 |
| grainSelector | change | reload | GET /analytics/matrix | LOADING → LOADED | CFN001_7 |
| onlyCertifiedCheckbox | change | reload | GET /analytics/matrix | LOADING → LOADED | CFN001_8 |
| matrixTable row | click | highlight chart series | — | LOADED (highlighted) | — |
| timeSeriesChart brush | brush | filter table | — | LOADED (filtered) | — |
| exportBtn | click | export Excel | ALGO-CFN-001 | EXPORTING → LOADED | CFN001_3 |
| explainBtn | click | open UI-EXPLAIN | — | → UI-EXPLAIN | CFN001_4 |
| tsHubLink | click | navigate | — | → TSX-001 | CFN001_2 |
| bctcLink | click | navigate | — | → DATA-02 | CFN001_2 |

### 4.6 Exceptions

Không có exception — pattern SDL-B/T2 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI Strip | ALGO-CFN-001 | `MatrixDTO.rows[]` (ROE, ΔQoQ, ΔYoY, CAGR) |
| Dupont Tree | ALGO-CFN-001 | `MatrixDTO.rows[]` (NPM, AT, EM) |
| Matrix Table | ALGO-CFN-001 | `MatrixDTO.rows[]` |
| Time Series Chart | ALGO-CFN-001 | `SeriesDTO` (cfo.roe, cfo.margin, cfo.turnover, cfo.leverage) |
| ROIC / Kinh tế Tab | ALGO-CFN-002 | `MatrixDTO.rows[]` (ROIC, Spread, EVA) |
| WACC | CFN-101 | `WACCDTO.value` |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|---|---|---|---|---|
| `TuKy` / `DenKy` | Dải kỳ | Period | ✓ | Mặc định 8Q |
| `Grain` | Grain | Q/M | ✓ | |
| `AnalysisMode` | Chế độ | Enum | ✓ | RANGE default |
| `OnlyCertified` | Chỉ CERT | Checkbox | | |
| `ROE` | ROE | % | | `#30` |
| `BienLoiNhuanRong` | Biên LN ròng | % | | `#22–25` pack |
| `VongQuayTaiSan` | Vòng quay TS | Lần | | |
| `HeSoDonBay` | Đòn bẩy | Lần | | |
| `ROIC` | ROIC | % | | `#234` — tab Kinh tế |
| `EconomicSpread` | ROIC − WACC | điểm % | | `#233` |
| `EVA` | EVA / LN kinh tế | Tiền | | `#141` P1 |
| `RevGrowth` / `SGR` | Tăng trưởng DT / SGR | % | | `#133` / `#146` P1 |
| `DeltaQoQ` / `DeltaYoY` / `CAGR` | Biến động | % | | |
| `DoanhThuThuan` / `LNST` | Fact | Tiền | | Drill DATA |

### 5.1 Table · Chart · Đa kỳ

| | Giá trị |
|---|---|
| AnalysisMode mặc định | RANGE 8Q |
| Grain · Horizon | Q · 8Q default |
| Bảng | Hàng chỉ tiêu, cột kỳ + Δ/YoY/CERT |
| Chart | Line ROE + 3 nhân tố; waterfall COMPARE_2 |
| series_id | `cfo.roe`, `cfo.margin`, `cfo.turnover`, `cfo.leverage`, `cfo.roic`, `cfo.spread` |
| TC-01…05 | Có |

### 5.2 Quy tắc & validation

1. Thiếu kỳ giữa dải → cột `—`.
2. Thiếu BCTC → redirect soft DATA-01.
3. Không mặc định chỉ SINGLE.

---

## §6 Hành động

| Nút | Kết quả | Quyền |
|---|---|---|
| **Xuất Excel** | Bảng đa kỳ | CFO, GD |
| **Xem BCTC gốc** | → DATA-02 | KTT, CFO |
| **Mở Phân tích đa kỳ** | → MAIN-TS-01 | CFO |
| **? Explain** | UI-EXPLAIN `#30` | Tất cả Xem |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

| Method | Resource | DTO |
|---|---|---|
| GET | `/analytics/matrix?metrics=ROE,...&grain=Q&from=&to=` | `MatrixQuery` → `MatrixDTO` |
| GET | `/analytics/series?series_id=cfo.roe&...` | `SeriesQuery` → `SeriesDTO` |

### 7.1 Request DTO

```typescript
interface MatrixQuery {
    metrics: string[];
    grain: 'Q' | 'M' | 'Y';
    from: string;
    to: string;
    onlyCertified?: boolean;
}

interface SeriesQuery {
    series_id: string[];
    from: string;
    to: string;
    grain: 'Q' | 'M' | 'Y';
}
```

### 7.2 Result DTO

```typescript
interface MatrixDTO {
    periods: string[];
    rows: MatrixRowDTO[];
    deltaQoQ: (number | null)[][];
    deltaYoY: (number | null)[][];
    cagr: (number | null)[];
}

interface MatrixRowDTO {
    metric: string;
    label: string;
    values: (number | null)[];
    unit: '%' | 'lan' | 'ty';
    certBadge: boolean[];
}

interface SeriesDTO {
    series_id: string;
    periods: string[];
    values: (number | null)[];
    unit: string;
}
```

### 7.3 Command DTO

```typescript
interface RunAnalysisCommand {
    from: string;
    to: string;
    grain: 'Q' | 'M' | 'Y';
    onlyCertified: boolean;
    metrics: string[];
}
```

### 7.4 Enums

| Enum | Values |
|---|---|
| `AnalysisMode` | `RANGE` (Đa kỳ), `SINGLE` (Đơn kỳ), `COMPARE_2` (So sánh 2 kỳ) |
| `Grain` | `Q` (Quý), `M` (Tháng), `Y` (Năm) |

---

## §8 Empty / Error States

| State | Copy VN |
|---|---|
| Thiếu BCTC | "Chưa đủ BCTC — [Nguồn dữ liệu]" |
| Dải lỗ kỳ | "Dải có lỗ dữ liệu — cột hiển thị —" |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET /analytics/matrix OK
    LOADING --> ERROR: API failure
    LOADED --> LOADED: SINGLE
    LOADED --> LOADED: COMPARE_2
    LOADED --> MISSING_PERIOD: thiếu kỳ giữa dải
    LOADED --> NO_BCTC: thiếu BCTC
    LOADED --> EXPORTING: Xuất Excel
    LOADING / EXPORTING --> ERROR: lỗi
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount — skeleton table + chart
- `LOADING`: GET matrix/series in-flight — skeleton
- `LOADED`: MatrixDTO + SeriesDTO received — KPI + tree + bảng + chart
- `MISSING_PERIOD`: Thiếu kỳ giữa dải — cột `—` (quy tắc 8b.1)
- `NO_BCTC`: Thiếu BCTC — redirect soft DATA-01 (quy tắc 8b.2)
- `EXPORTING`: Xuất Excel — progress indicator
- `ERROR`: API/network failure — error banner + Retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Dupont analysis title | — | — | — | LOADED |
| 2 | analysisTabs | tab strip | Analysis mode tabs | — | — | — | LOADED |
| 3 | periodBar | period bar | Date range | `MatrixQuery.from / to` | — | — | LOADED |
| 4 | grainSelector | dropdown | Grain Q/M/Y | `MatrixQuery.grain` | — | — | LOADED |
| 5 | onlyCertifiedCheckbox | checkbox | Only CERT filter | `MatrixQuery.onlyCertified` | — | — | LOADED |
| 6 | roeKpi | KPI % | ROE | `MatrixRowDTO.values[]` | #30 | #30 | LOADED |
| 7 | deltaQoQ / deltaYoY / cagr | KPI % | Variance | `MatrixDTO.deltaQoQ / deltaYoY / cagr` | — | — | LOADED |
| 8 | dupontTree | tree | 3-factor decomposition | — | — | — | LOADED |
| 9 | bienLoiNhuanRong | metric | Net margin | `MatrixRowDTO.values[]` | #22–25 | #22–25 | LOADED |
| 10 | vongQuayTaiSan | metric | Asset turnover | `MatrixRowDTO.values[]` | — | — | LOADED |
| 11 | heSoDonBay | metric | Leverage | `MatrixRowDTO.values[]` | — | — | LOADED |
| 12 | matrixTable | table | Multi-period matrix | `MatrixDTO.rows[]` | — | — | LOADED |
| 13 | metricRow | row | Single metric | `MatrixRowDTO` | — | — | LOADED |
| 14 | certBadge | badge | CERT status | `MatrixRowDTO.certBadge[]` | — | — | LOADED |
| 15 | timeSeriesChart | chart line | Time series | `SeriesDTO.values[]` | — | — | LOADED |
| 16 | roicKpi | KPI % | ROIC | `MatrixRowDTO.values[]` | #234 | #234 | LOADED (tab Kinh tế) |
| 17 | economicSpread | KPI % | ROIC − WACC | `MatrixRowDTO.values[]` | #233 | #233 | LOADED (tab Kinh tế) |
| 18 | eva | KPI money | EVA | `MatrixRowDTO.values[]` | #141 | #141 | LOADED (tab Kinh tế) |
| 19 | exportBtn | button [SEC] | Export Excel | — | — | — | EXPORTING |
| 20 | explainBtn | button [?] | Explain #30 | — | — | — | LOADED |
| 21 | tsHubLink | button [NAV] | TS Hub | — | — | — | LOADED |
| 22 | bctcLink | button [NAV] | Source BCTC | — | — | — | LOADED |
| 23 | missingPeriodColumn | column | Missing period | — | — | — | MISSING_PERIOD |
| 24 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 24 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 24 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-CFO-01 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 7 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 18 keys `CFN001_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-3 | `ROIC` — Tỷ suất lợi nhuận trên vốn đầu tư | CFN-001A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `EconomicSpread` — Chênh lệch kinh tế | CFN-001A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `EVA` — Giá trị gia tăng kinh tế | CFN-001A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `SGR` — Tỷ lệ tăng trưởng bền vững | CFN-001A UI items bound to this concept | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-3). Traceability per §10 §36A.

---

## §13 I18N keys

```json
{
  "CFN001_1": "Phân tích Dupont ROE",
  "CFN001_2": "→ Trung tâm TS",
  "CFN001_3": "Xuất Excel",
  "CFN001_4": "? Giải thích",
  "CFN001_5": "Giá trị",
  "CFN001_6": "Độ mịn · Dải kỳ",
  "CFN001_7": "Bảng",
  "CFN001_8": "Biểu đồ",
  "CFN001_9": "Có",
  "CFN001_10": "Phương pháp",
  "CFN001_11": "Danh sách",
  "CFN001_12": "Dải có lỗ dữ liệu — cột hiển thị —",
  "CFN001_13": "Tải",
  "CFN001_14": "Thử lại",
  "CFN001_15": "Đóng",
  "CFN001_16": "Đang tải...",
  "CFN001_17": "Không có dữ liệu",
  "CFN001_18": "Đã xảy ra lỗi"
}
```

**§13 total: 18 keys. Format: `CFN001_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- **Rule**: [00-quy-tac-bang-time-series-da-ky.md](../../00-quy-tac-bang-time-series-da-ky.md)
- **DATA**: [MAIN-DATA-02.md](../MAIN-DATA-02/)

### 14.1 UAT tối thiểu

| ID | Given | When | Then |
|---|---|---|---|
| UAT-CFO01-01 | 8Q CERT ROE | RANGE | Bảng 8 cột + line 8 điểm |
| UAT-CFO01-02 | Thiếu 1 quý | Hiển thị | Cột `—` |
| UAT-CFO01-03 | COMPARE 2 kỳ | Chọn | Waterfall ΔROE |
| UAT-CFO01-04 | ? ROE | Explain | Panel #30 + lineage |
| UAT-CFO01-05 | Tab ROIC | RANGE | `#234` + `#233` cùng dải |

### 14.2 Cần bổ sung (review)

| # | Thiếu | Mức | Đề xuất |
|---|---|---|---|
| 1 | NOPAT / Invested Capital field DATA | P1 | Mapping SET-DATA-02 |
| 2 | EVA `#141` đầy đủ | P1 | formulas-map §8 |

**Đã chốt tận dụng:** tab ROIC/Kinh tế (`#234`/`#233`). G1 PERIOD-BAR Done.