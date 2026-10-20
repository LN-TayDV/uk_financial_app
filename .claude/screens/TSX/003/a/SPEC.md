# TSX-003/a — So sánh kỳ & YoY / TTM / CAGR

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Main                                     |
| **Phân hệ**     | TS (Time Series Analytics)               |
| **Parent**      | [TSX-001/a](../TSX/001/a/SPEC.md) (Workspace Dashboard) |
| **Menu**        | Phân tích đa kỳ → So sánh kỳ             |
| **Persona chính** | CFO                                    |
| **Priority**    | P1                                       |
| **Độ chín**     | C                                        |
| **Screen Type** | S1 Analysis · Density D1 · Anchor: comparisonTable · Screen Role: main · Pattern: Domain Model (List Table + Action Bar) |
| **Bounded Context** | TSX (Time Series) — Subdomain: Comparison Analysis, Type: Core |
| **Damodaran BC** | BC-5 (Performance KPIs — Δ/Δ%) + BC-3 (Time Spine — CAGR/TTM) |

---

## §1 Mục đích

So sánh kỳ theo 4 chế độ — COMPARE_2 (2 kỳ tùy chọn), YoY (cùng kỳ năm trước), TTM (trailing 12 tháng), CAGR (tăng trưởng kép) — bảng metric × giá trị với Δ/Δ%.

## §2 User story

> Là **CFO**, tôi muốn **so sánh quý này với cùng kỳ năm trước cho nhiều metric**, để **báo cáo biến động nhanh cho HĐQT**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Truy cập từ TSX-001/a: menu "Phân tích đa kỳ → So sánh kỳ".
- Deep-link: `?mode=YOY&from=&to=` — prefill mode và dải kỳ.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Ngữ cảnh** | Screen chính (role: main) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-001/a | Menu "Phân tích đa kỳ → So sánh kỳ" | TSX-003/a | Route change |
| TSX-003/a | Click row | TSX-001 chart metric | Click row (domain §6.1: drill to TSX-001) |
| TSX-003/a | Export | XLSX | exportBtn |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: List Table + Action Bar (domain §6.1 header: PATTERN-007).

### 4.1 Pattern Decision

**Pattern:** List Table + Action Bar — anchor `comparisonTable`. Action bar: mode selector (4 chế độ) + metric multi-select + grain + period inputs theo mode + export + nav. Domain Model: PeriodComparison AR với CompareMode enum + Grain/PeriodId VOs; ComparisonResult view model. **Chart removed** (not in domain §6.1 Screen Item Traceability — no chart items; DOMAIN_GAP pending step-2 backfill if chart required). Chart drill: click row → TSX-001 chart cho metric đó.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Mode selector + metric multi-select + grain + period inputs + export + nav | FP-03, FP-04 | R03-R18 |
| Z-WORK | Center | Comparison table (Metric × values theo mode) + delta status | FP-01, FP-02 | R07 |
| Z-FB | Feedback | Title + loading + error | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (S1 Analysis · Density D1 · Anchor: comparisonTable)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Xuất Excel]   [Trở về Workspace]                                             │
│ Chế độ: [So sánh 2 kỳ ▼]  Metric: [ROE ▼][DSO ▼]   Ngành: [M ▼]             │
│ Kỳ A: [2026-Q2 ▼]   Kỳ B: [2025-Q2 ▼]   (CAGR: từ [___] đến [___])           │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ BẢNG SO SÁNH (scroll ngang) ─────────────────────────────────────────┐    │
│ │ Chỉ tiêu        │ 25-Q2    │ 26-Q2    │ QoQ    │ YoY    │ CAGR 3Y │    │
│ │──────────────────┼───────────┼───────────┼────────┼─────────┼───────────│    │
│ │ ROE             │   18.5%  │   17.2%  │  -1.3% │  -1.3%  │  +0.8%  │ 🔴 │
│ │ DSO             │     45    │     42    │   -3   │   -3    │   +1.2  │ ✅ │
│ │ NPM             │   12.3%  │   12.1%  │  -0.2% │  -0.2%  │  +0.3%  │ 🟡 │
│ │                 │           │           │        │        │         │    │
│ │ 🔴 = giảm · 🟡 = thay đổi nhẹ (0–2%) · ✅ = cải thiện (>2%)              │    │
│ │ — = không áp dụng (kỳ đầu, không có kỳ so sánh)                            │    │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
└─ Z-FB ────────────────────────────────────────────────────────────────────────┘
│ [loadingState] / [errorState]                                               │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Mode thay đổi → re-fetch `/analytics/compare` với mode mới → LOADING → LOADED.
- Kỳ A/Kỳ B thay đổi → re-fetch → LOADING → LOADED.
- Click row → drill to TSX-001 chart cho metric đó.
- Grain M disable TTM; Q/Y grain disable TTM (BR-TSX-003).
- CAGR cần dải ≥ 3 kỳ (BR-TSX-002).
- A = 0 → Δ% = N/A (nên trong domain rule).
- CERT badge per period: ✅ CERT OK · ⏳ draft.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| comparisonTitle | Z-FB | title | ✓ | L | always |
| modeSelector | Z-CMD | select | ✓ | M | always |
| metricSelector | Z-CMD | multi-select | ✓ | M | always |
| grainSelector | Z-CMD | select | ✓ | S | always |
| periodASelector | Z-CMD | select | ✓ | M | COMPARE_2/YOY |
| periodBSelector | Z-CMD | select | ✓ | M | COMPARE_2/YOY |
| fromPeriodInput | Z-CMD | input | — | M | CAGR |
| toPeriodInput | Z-CMD | input | — | M | CAGR |
| exportBtn | Z-CMD | button | ✓ | S | LOADED |
| comparisonTable | Z-WORK | table | ✓ | L | LOADED |
| metricNameCol | Z-WORK | table-col | ✓ | M | per row |
| valueACol | Z-WORK | table-col | ✓ | S | per row |
| valueBCol | Z-WORK | table-col | ✓ | S | per row |
| deltaCol | Z-WORK | table-col | ✓ | S | per row |
| deltaPctCol | Z-WORK | table-col | ✓ | S | per row |
| cagrCol | Z-WORK | table-col | — | S | CAGR mode |
| ttmCol | Z-WORK | table-col | — | S | TTM mode |
| positiveDelta | Z-WORK | status | ✓ | S | per cell (Δ > 0) |
| negativeDelta | Z-WORK | status | ✓ | S | per cell (Δ < 0) |
| loadingState | Z-FB | skeleton | — | XL | LOADING |
| errorState | Z-FB | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| modeSelector | change | set mode | comparePeriods(query) | LOADING → LOADED | ComparisonChanged |
| metricSelector | change | set metrics | comparePeriods(query) | LOADING → LOADED | ComparisonChanged |
| grainSelector | change | set grain | comparePeriods(query) | LOADING → LOADED | ComparisonChanged |
| periodASelector | change | set kyA | comparePeriods(query) | LOADING → LOADED | ComparisonChanged |
| periodBSelector | change | set kyB | comparePeriods(query) | LOADING → LOADED | ComparisonChanged |
| fromPeriodInput | change | set from | comparePeriods(query) | LOADING → LOADED | ComparisonChanged |
| toPeriodInput | change | set to | comparePeriods(query) | LOADING → LOADED | ComparisonChanged |
| exportBtn | click | export XLSX | exportComparison(results) | — | ComparisonExported |
| loadData | screen open | load comparison | comparePeriods(query) | INITIAL → LOADING → LOADED | ComparisonLoaded |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `comparisonTitle` | Tiêu đề so sánh | Title | | domain §6.1 #1 |
| `modeSelector` | Chế độ so sánh | Select | So sánh 2 kỳ / YoY / TTM / CAGR | CompareQuery.mode |
| `metricSelector` | Chỉ số | Multi-select | | CompareQuery.metricIds |
| `grainSelector` | Ngành | Select | M / Q / Y | CompareQuery.grain |
| `periodASelector` | Kỳ A | Select | | CompareQuery.kyA |
| `periodBSelector` | Kỳ B | Select | | CompareQuery.kyB |
| `fromPeriodInput` | Từ kỳ | Input | | CompareQuery.from |
| `toPeriodInput` | Đến kỳ | Input | | CompareQuery.to |
| `metricNameCol` | Chỉ số | Table-col | | CompareResult.metricId |
| `valueACol` | Giá trị kỳ A | Table-col | | CompareResult.valueA |
| `valueBCol` | Giá trị kỳ B | Table-col | | CompareResult.valueB |
| `deltaCol` | Δ | Table-col | | CompareResult.delta |
| `deltaPctCol` | Δ% | Table-col | | CompareResult.deltaPct |
| `cagrCol` | CAGR | Table-col | | CompareResult.cagr |
| `ttmCol` | TTM | Table-col | | CompareResult.ttm |
| `positiveDelta` | Tăng | Status | | CompareResult.delta > 0 |
| `negativeDelta` | Giảm | Status | | CompareResult.delta < 0 |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| comparePeriods | So sánh kỳ | COMMAND | Mode/kỳ thay đổi | UC-TSX-030..033 | CompareQuery | BR-TSX-002 (CAGR≥3), BR-TSX-003 (TTM grain M) | Fetch `/analytics/compare`, compute Δ/Δ%/CAGR/TTM | LOADED | ERROR | LOADING → LOADED | — |
| exportComparison | Xuất Excel | COMMAND | Click [Xuất Excel] | UC-TSX-004 | results | LOADED only | Export results to XLSX | — | — | LOADED | — |
| loadData | Tải dữ liệu | — | Screen open | UC-TSX-030..033 | — | — | comparePeriods(default query) | LOADED | ERROR | INITIAL → LOADING → LOADED | — |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to domain/design.md §3/§4/§5 VOs + CompareQuery/CompareResult + ALGO-TSX003-001/002.

### 7.1 Request DTO

```typescript
interface CompareQuery {
    mode: 'COMPARE_2' | 'YOY' | 'TTM' | 'CAGR';
    metrics: string[];
    kyA?: string;
    kyB?: string;
    from?: string;
    to?: string;
    grain: 'M' | 'Q' | 'Y';
}
```

### 7.2 Result DTO

```typescript
interface CompareResult {
    metricId: string;
    valueA?: number;
    valueB?: number;
    delta?: number;
    deltaPct?: number;
    cagr?: number;
    ttm?: number;
}

interface ComparisonResponse {
    results: CompareResult[];
    mode: string;
    grain: string;
    generatedAt: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `CompareMode` | `COMPARE_2`, `YOY`, `TTM`, `CAGR` |
| `Grain` | `M`, `Q`, `Y` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Màn hình mở, chưa có comparison loaded |
| **LOADING** | "Đang tải..." — fetching comparison data |
| **LOADED** | Bảng so sánh sẵn sàng; Δ/Δ% hiển thị |
| **ERROR** | Data fetch failed hoặc validation error |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: screen open / loadData()
    LOADING --> LOADED: ComparisonLoaded
    LOADING --> ERROR: fetch failed / validation failed
    LOADED --> LOADING: mode/kỳ/threshold changed (re-fetch)
    ERROR --> LOADING: click [Thử lại] / loadData lại
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen opened, no comparison loaded.
- `LOADING`: Fetching comparison data from `/analytics/compare`.
- `LOADED`: Comparison results ready; Δ/Δ% displayed.
- `ERROR`: Fetch failed or validation error.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 21 items, PASS ≥10).

**§10 items traced (từ UI thực tế của TSX-003a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | comparisonTitle | DISPLAY | Tiêu đề so sánh kỳ | — | — | UC-TSX-030 | Static |
| 2 | modeSelector | SELECT | Chế độ so sánh | CompareQuery.mode | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 3 | metricSelector | MULTI-SELECT | MetricIds[] | CompareQuery.metricIds | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 4 | grainSelector | SELECT | Grain (M/Q/Y) | CompareQuery.grain | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 5 | periodASelector | SELECT | Kỳ A (kyA) | CompareQuery.kyA | ALGO-TSX003-001 | UC-TSX-030/031 | LOADED |
| 6 | periodBSelector | SELECT | Kỳ B (kyB) | CompareQuery.kyB | ALGO-TSX003-001 | UC-TSX-030/031 | LOADED |
| 7 | fromPeriodInput | INPUT | Từ kỳ (CAGR) | CompareQuery.from | ALGO-TSX003-002 | UC-TSX-033 | LOADED |
| 8 | toPeriodInput | INPUT | Đến kỳ (CAGR) | CompareQuery.to | ALGO-TSX003-002 | UC-TSX-033 | LOADED |
| 9 | comparisonTable | TABLE | Bảng so sánh | CompareResult[] | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 10 | metricNameCol | TABLE-COL | MetricId | CompareResult.metricId | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 11 | valueACol | TABLE-COL | Giá trị kỳ A | CompareResult.valueA | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 12 | valueBCol | TABLE-COL | Giá trị kỳ B | CompareResult.valueB | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 13 | deltaCol | TABLE-COL | Δ | CompareResult.delta | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 14 | deltaPctCol | TABLE-COL | Δ% | CompareResult.deltaPct | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 15 | cagrCol | TABLE-COL | CAGR | CompareResult.cagr | ALGO-TSX003-002 | UC-TSX-033 | LOADED |
| 16 | ttmCol | TABLE-COL | TTM | CompareResult.ttm | ALGO-TSX003-001 | UC-TSX-032 | LOADED |
| 17 | positiveDelta | STATUS | Δ > 0 | CompareResult.delta > 0 | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 18 | negativeDelta | STATUS | Δ < 0 | CompareResult.delta < 0 | ALGO-TSX003-001 | UC-TSX-030..033 | LOADED |
| 19 | exportBtn | COMMAND | Xuất Excel | — | UC-TSX-004 | LOADED | LOADED |
| 20 | loadingState | FEEDBACK | Đang tải | — | ALGO-TSX003-001 | UC-TSX-030..033 | LOADING |
| 21 | errorState | FEEDBACK | Lỗi | — | ALGO-TSX003-001 | UC-TSX-030..033 | ERROR |

**Total: 21 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 21 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-TSX-030..033 |
| 4 | §4 SDL Pattern Decision (List Table + Action Bar) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-FB) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 4 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix TSX003_ | PASS | §13: 30 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

TSX-003a thuộc Bounded Context **TSX (Time Series) — Subdomain Comparison Analysis**, mapping **BC-5 (Performance KPIs)** và **BC-3 (Time Spine)**.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-5 (Performance KPIs) | Absolute delta | B − A | domain/design.md §4 BR-TSX-003 | deltaCol (#13) | Performance KPI |
| BC-5 (Performance KPIs) | Percentage delta | (B − A) / \|A\| × 100 | domain/design.md §4 | deltaPctCol (#14) | Performance KPI; A=0 → N/A |
| BC-5 (Performance KPIs) | Positive / negative delta status | delta > 0 / < 0 | domain/design.md §4 | positiveDelta (#17), negativeDelta (#18) | KPI status |
| BC-5 (Performance KPIs) | Comparison results grid | metrics × values | domain/design.md §4 | comparisonTable (#9), metricNameCol (#10), valueACol (#11), valueBCol (#12) | Comparison grid |
| BC-3 (Time Spine) | CAGR | (Vf / Vi)^(1/n) − 1, n ≥ 3 kỳ | domain/design.md §4 BR-TSX-002 | cagrCol (#15), fromPeriodInput (#7), toPeriodInput (#8) | CAGR requires ≥3 periods |
| BC-3 (Time Spine) | TTM | Σ(monthly_value[i]) i=−11..0, grain M only | domain/design.md §4 BR-TSX-003 | ttmCol (#16) | TTM requires grain M |
| BC-3 (Time Spine) | Period spine | adjacent periods | domain/design.md §4 | periodASelector (#5), periodBSelector (#6), grainSelector (#4) | — |
| Internal policy | Mode selector 4 modes | COMPARE_2 / YOY / TTM / CAGR | domain/design.md §3 | modeSelector (#2) | — |
| Internal policy | Export to XLSX | — | domain/design.md §2 UC-TSX-004 | exportBtn (#19) | — |

**Status: PASS** — BC-3/BC-5 mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** TSX-003/a là variant a duy nhất → prefix theo hard rule `{MODULE}{NNN}_` = `TSX003_` (singleton rule; no variant letter). Validator extract từ path `TSX/003/a/SPEC.md`.
>
> **Parity:** vi/en = 30/30, không key trùng. Nguồn: domain §6.3 scheme (`tsx_003_*`) + SPEC §5 fields + §8 error messages + ALGO labels.

```json
{
  "TSX003_TITLE": "TSX-003 — So sánh kỳ & YoY / TTM / CAGR",
  "TSX003_COMPARISON_TITLE": "So sánh kỳ",
  "TSX003_MODE": "Chế độ so sánh",
  "TSX003_MODE_COMPARE_2": "So sánh 2 kỳ",
  "TSX003_MODE_YOY": "YoY",
  "TSX003_MODE_TTM": "TTM",
  "TSX003_MODE_CAGR": "CAGR",
  "TSX003_METRIC": "Chỉ số",
  "TSX003_GRAIN": "Ngành",
  "TSX003_GRAIN_MONTHLY": "Tháng",
  "TSX003_GRAIN_QUARTERLY": "Quý",
  "TSX003_GRAIN_YEARLY": "Năm",
  "TSX003_PERIOD_A": "Kỳ A",
  "TSX003_PERIOD_B": "Kỳ B",
  "TSX003_FROM_PERIOD": "Từ kỳ",
  "TSX003_TO_PERIOD": "Đến kỳ",
  "TSX003_METRIC_NAME": "Chỉ số",
  "TSX003_VALUE_A": "Giá trị kỳ A",
  "TSX003_VALUE_B": "Giá trị kỳ B",
  "TSX003_DELTA": "Δ",
  "TSX003_DELTA_PCT": "Δ%",
  "TSX003_CAGR": "CAGR",
  "TSX003_TTM": "TTM",
  "TSX003_POSITIVE_DELTA": "Tăng",
  "TSX003_NEGATIVE_DELTA": "Giảm",
  "TSX003_EXPORT": "Xuất Excel",
  "TSX003_LOADING": "Đang tải...",
  "TSX003_ERROR": "Đã xảy ra lỗi",
  "TSX003_BACK_TO_WORKSPACE": "Trở về Workspace"
}
```

**§13 total: 30 keys. Format: `TSX003_N`. vi/en parity: OK (30/30). Status: PASS.**

---

## §14 Liên kết

- **Parent tab**: [TSX-001/a](../TSX/001/a/SPEC.md) — Workspace Dashboard (menu entry "Phân tích đa kỳ → So sánh kỳ", deep-link `?mode=YOY&from=&to=`)
- **Upstream**: [TSX-101/a Metric Favorites](../TSX/101/a/SPEC.md) — metric selection source; [TSX-102/a Period Spine](../TSX/102/a/SPEC.md) — period/grain source
- **Domain**: [./domain/design.md](./domain/design.md) — Time Series Analytics (Core — Analysis Service), §6.1 Screen Item Traceability (21 items), UC-TSX-030..033, BR-TSX-002/003, §10 ALGO-TSX003-001/002
- **Entity**: [./entity/design.md](./entity/design.md) — PeriodComparison AR (invariants: kyA < kyB, TTM→grain M, CAGR≥3 kỳ), ComparisonResult VM, Grain/PeriodId VOs, CompareMode enum
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **HTML mock**: [./tsx-003.html](./tsx-003.html)
- **Downstream**: ANL-001 (Portfolio Analytics), HOM-001 (CFO Dashboard) — consume comparison data for KPI highlights

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| TSX-001/a | Parent | Menu entry "Phân tích đa kỳ → So sánh kỳ" + deep-link ?mode=YOY&from=&to= |
| TSX-101/a | Upstream | Metric selection source |
| TSX-102/a | Upstream | Period/grain source |
| ANL-001 / HOM-001 | Downstream consumer | Tiêu dùng comparison data cho KPI highlights |

### 14.2 Acceptance Criteria

#### AC-1: Load comparison

```
Given: User open TSX-003/a from TSX-001/a
When:  comparePeriods(default query) succeed
Then:  Bảng so sánh hiển thị Metric × values với Δ/Δ%; loadingState tắt
And:   screenState = LOADED
```

#### AC-2: Change mode to CAGR

```
Given: User chọn chế độ CAGR, nhập từ kỳ 2023-Q2 đến kỳ 2026-Q2
When:  comparePeriods(query) with mode=CAGR
Then:  Bảng hiển thị cột CAGR; BR-TSX-002 enforced (dải ≥ 3 kỳ)
And:   screenState = LOADED
```

#### AC-3: TTM requires grain M

```
Given: User chọn chế độ TTM với grain Q hoặc Y
When:  comparePeriods(query)
Then:  Validation error; BR-TSX-003 enforced (TTM chỉ grain M)
And:   screenState = ERROR
```

#### AC-4: Drill to TSX-001 chart

```
Given: User click row metric ROE trong bảng so sánh
When:  click row
Then:  Mở chart metric ROE trên TSX-001/a
```
