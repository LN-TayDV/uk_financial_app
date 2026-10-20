# TSX-002a — Ma trận chỉ tiêu × kỳ (Metric × period matrix)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Child Screen (Dashboard / Matrix)        |
| **Phân hệ**     | TSX — Time Series Analytics (Core)        |
| **Parent**      | TSX-001a — Workspace đa kỳ               |
| **Menu**        | Phân tích đa kỳ → Workspace đa kỳ → Ma trận chỉ tiêu |
| **Persona chính** | CFO, KTT, Chuyên viên phân tích       |
| **Priority**    | P1                                       |
| **Độ chín**     | B                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | R-fin-L-12 Dashboard / Matrix             |
| **Bounded Context** | TSX — Time Series Analytics (Core · Analysis Service) |
| **Damodaran BC** | BC-3 (Time Spine) · BC-5 (Performance KPIs) |
| **Route**       | `/view/tsx/002/a`                        |
| **API**         | `GET /api/v1/sys/period` · `POST /api/v1/insight/{periods,dupont,roic,zscore}` |
| **Nguồn SoT**   | `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1, T2, T3, T8) · §5 (BR-TSX-001…005) |

---

## §1 Mục đích

Trình bày **8 chỉ tiêu × N kỳ** dưới dạng **ma trận heatmap** để đọc **xu hướng từng chỉ tiêu**
trong 1 màn. Ba điểm khác biệt so với TSX-001a (bảng phẳng):

1. **Tô đậm 4 mức (0–3)** — mức tô được chuẩn hoá **trong từng dòng**, vì mỗi chỉ tiêu có thang đo
   riêng (%, hệ số, VND, điểm). Không bao giờ so sánh chéo giữa các dòng khác đơn vị.
2. **Badge chứng thực trên từng cột kỳ** — thấy ngay kỳ nào còn là "Nháp".
3. **Đường dẫn tới biến động** — nút [Xem biến động theo kỳ] mở TSX-002b.

## §2 User story

> Là **chuyên viên phân tích**, tôi muốn **quét nhanh toàn bộ chỉ tiêu theo chuỗi kỳ**,
> để **phát hiện ngay chỉ số nào đang suy giảm mà không phải mở từng bảng**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ TSX-001a → nút [Ma trận chỉ tiêu], hoặc deep-link `/view/tsx/002/a`.
- **Không** yêu cầu tham số bắt buộc — màn deep-link tự đủ.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/tsx/002/a` → TSX-002a (không cần param) |
| **Entry point** | Không — màn con, chỉ mở được từ TSX-001a |
| **Phân cấp** | `parentScreen: 'TSX001A'` — TSX-001a là cha; **TSX-002b là con** của màn này |
| **Ngữ cảnh** | `inherits = []`, `requiredParams = []` |
| **restoreOnBack** | `[]` — màn này không giữ bộ lọc của màn cha |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-001a | [Ma trận chỉ tiêu] | TSX-002a | `router.push({name:'TSX002A', query:{from,to}})` |
| TSX-002a | [Xem biến động theo kỳ] | TSX-002b | `router.push({name:'TSX002B', query:{from,to}})` |
| TSX-002a | [Quay lại Workspace đa kỳ] | TSX-001a | `router.push({name:'TSX001A', query:{from,to}})` |

> `?from=&to=` được TSX-001a truyền xuống; TSX-002a đọc lại qua `applyRangeFromQuery()`
> (`src/views/tsx/tsxSeries.ts`) → ưu tiên giá trị URL, fallback về toàn bộ dải khả dụng.

## §4 Layout (wireframe)

> **Business Pattern:** R-fin-L-12 Dashboard / Matrix — ma trận heatmap là thành phần chính,
> chú giải mức tô đặt ngay bên dưới. **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-12 Dashboard / Matrix.
**Phù hợp vì:** bản chất màn là **ma trận 2 chiều** (`chỉ tiêu × kỳ`) — pattern bảng-ma trận là
đúng bản chất, khác với pattern dashboard cột–biểu đồ.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | Note |
|------|--------------|---------|-----------|------|
| Z-CMD | Top | H1 + subtitle + [Từ kỳ] [Đến kỳ] + [Quay lại] + [Xem biến động theo kỳ] | FP-06, FP-07 | 1 `<h1>` duy nhất |
| Z-WORK | Center | Section ma trận (8 dòng × N cột) · Section chú giải mức tô | FP-01, FP-02 | Ma trận cuộn ngang |
| Z-ACTION | Bottom | Hint nguồn dữ liệu + [Quay lại Workspace đa kỳ] | FP-06 | — |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-12 Dashboard / Matrix)
┌─ Z-CMD ─────────────────────────────────────────────────────────────────────────────┐
│ Ma trận chỉ tiêu × kỳ                              [← Quay lại][Xem biến động theo kỳ]│
│ Đọc nhanh xu hướng từng chỉ tiêu theo chuỗi kỳ                    [Từ ▾][Đến ▾]    │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────────┤
│ Ma trận                                                                              │
│ ┌────────────────────┬─────────┬─────────┬─────────┬─────────┬─────────┐              │
│ │                    │2025-Q1  │2025-Q2  │2025-Q3  │2025-Q4  │2026-Q2  │              │
│ │                    │[Đã chốt]│[Nháp]   │[Nháp]   │[Nháp]   │[Nháp]   │              │
│ │ #30.1 Biên LN ròng │ 10.67%  │ 10.89%  │ 10.91%  │ 11.14%  │ 22.61%  │              │
│ │ #30.2 Vòng quay TS │  0.33×  │  0.34×  │  0.35×  │  0.36×  │  0.36×  │              │
│ │ #30.3 Đòn bẩy TC   │  2.37×  │  2.36×  │  2.35×  │  2.31×  │  2.27×  │              │
│ │ #30   ROE           │  8.42%  │  8.82%  │  9.00%  │  9.29%  │ 18.50%  │              │
│ │ #234  ROIC          │  4.64%  │  4.73%  │  4.81%  │  4.84%  │ 14.27%  │              │
│ │ #233  Spread        │ −6.51%  │ −6.42%  │ −6.34%  │ −6.31%  │  3.12%  │              │
│ │ #141  EVA           │−26,96tr │−27,19tr │−27,41tr │−28,15tr │  4,28tr │              │
│ │ #257  Altman Z″     │  2.54   │  2.49   │  2.45   │  2.42   │  2.33   │              │
│ └────────────────────┴─────────┴─────────┴─────────┴─────────┴─────────┘              │
│ Chú giải mức tô                                                                      │
│ ░ Thấp  ▒ Trung bình thấp  ▓ Trung bình cao  █ Cao                                     │
│ Mức tô được chuẩn hoá trong từng dòng — không so sánh chéo giữa các chỉ tiêu khác  │
│ đơn vị.                                                                               │
├─ Z-ACTION ──────────────────────────────────────────────────────────────────────────┤
│ Nguồn: /api/v1/insight/dupont · roic · zscore                       [← Quay lại]    │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 5 nguồn được gọi **song song** khi mount (`Promise.all`) — lỗi bất kỳ → ERROR.
- Kỳ `readiness = "Trống"` bị loại khỏi ma trận; kỳ `missing = true` giữ cột nhưng ô hiện `—`.
- Mức tô chuẩn hoá **theo từng dòng**: `ratio = (v − min) / (max − min)`;
  `< 0.25` → 0 · `< 0.5` → 1 · `< 0.75` → 2 · `≥ 0.75` → 3.
- Dòng có `max === min` → **tất cả** ô mức 2 (không phân biệt được).
- Cột kỳ hiện badge "Đã chốt" / "Nháp" theo `insight/periods.certStatus`.
- Bảng ma trận cuộn ngang (`overflow-x: auto`) khi nhiều kỳ.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| fromFilter | Z-CMD | select | ✓ | S | LOADED · `availablePeriods` |
| toFilter | Z-CMD | select | ✓ | S | LOADED · `availablePeriods` |
| backBtn | Z-CMD | [DES] | ✓ | S | always |
| actionVarianceBtn | Z-CMD | [PRI] | ✓ | S | LOADED |
| matrixSection | Z-WORK | section | ✓ | L | LOADED + ≥ 1 kỳ |
| matrixHeaderCell | Z-WORK | th | ✓ | S | mỗi cột kỳ |
| matrixPeriodBadge | Z-WORK | badge | ✓ | S | mỗi cột kỳ |
| matrixRowLabel | Z-WORK | th | ✓ | M | mỗi dòng chỉ tiêu |
| matrixCell | Z-WORK | td | ✓ | S | mỗi ô |
| matrixMissingCell | Z-WORK | td | — | S | `missing = true` |
| legendSection | Z-WORK | section | ✓ | M | LOADED |
| legendSwatch | Z-WORK | swatch | ✓ | S | 4 mức |
| legendNote | Z-WORK | hint | ✓ | M | LOADED |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | alert | — | L | ERROR |
| emptyState | Z-WORK | empty | — | M | LOADED + 0 kỳ |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| mount | mount | `getPeriodSpine` + `getInsightPeriods` + `getDupontRange` + `getRoicRange` + `getZScoreRange` (song song) | ALGO-TSX002A-001 | INITIAL → LOADING → LOADED | TSX002A_LOADING |
| fromFilter / toFilter | change | set range | ALGO-TSX002A-002 | LOADED | — |
| matrixCell | render | `fmtValue(value, unit, scale)` | ALGO-TSX002A-002 | LOADED | TSX002A_NO_VALUE |
| matrixPeriodBadge | render | `certLabel(certStatus)` | ALGO-TSX002A-002 | LOADED | TSX002A_CERT_* |
| actionVarianceBtn | click | navigate | — | — | — |
| backBtn | click | navigate | — | — | — |
| retry | click | reload | ALGO-TSX002A-001 | LOADING → LOADED | TSX002A_RETRY |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Kỳ thiếu pack | `missing = true` | Ô hiện `—` + tooltip, **không** phải `0` | BR-TSX-004 |
| Dòng không có biến thiên | `max === min` | Mọi ô cùng mức 2 | Chú giải ghi rõ chuẩn hoá theo dòng |
| Cột kỳ chưa chứng thực | `certStatus ≠ "Đã chốt"` | Badge "Nháp" trên header | BR-TSX-005 |
| Chỉ 3 pack có số liệu | backend chỉ có 3 pack (GAP-07) | 8 dòng cố định lấy từ 3 pack; metric khác không có dòng | DOMAIN_GAP-TSX-07 |
| `sys/period` (4 kỳ) ≠ `insight/periods` (8 kỳ) | 2 nguồn lệch nhau (GAP-09) | Dải kỳ = **hợp nhất** 2 nguồn | DOMAIN_GAP-TSX-09 |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| matrixSection · fromFilter · toFilter | ALGO-TSX002A-001 | Nạp 5 nguồn & dựng tập kỳ khả dụng |
| matrixCell · matrixPeriodBadge · legendSection | ALGO-TSX002A-002 | Chuẩn hoá mức tô theo dòng & định dạng theo thang đo |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Từ kỳ | select | ✓ | `availablePeriods` (hợp nhất spine + insight) |
| F2 | Đến kỳ | select | ✓ | `availablePeriods` · BR-TSX-003 (`from ≤ to`) |
| F3 | #30.1 Biên lợi nhuận ròng | table row | — | `dupont.profitMargin` (phân số → ×100) |
| F4 | #30.2 Vòng quay tài sản | table row | — | `dupont.assetTurnover` (hệ số) |
| F5 | #30.3 Đòn bẩy tài chính | table row | — | `dupont.equityMultiplier` (hệ số) |
| F6 | #30 ROE | table row | — | `dupont.roe` (phân số → ×100) |
| F7 | #234 ROIC | table row | — | `roic.roicPct` (đã là %) |
| F8 | #233 Spread ROIC−WACC | table row | — | `roic.spreadPct` (đã là %) |
| F9 | #141 EVA | table row | — | `roic.eva` (VND) |
| F10 | #257 Altman Z″ | table row | — | `zscore.z` (số thập phân) |
| F11 | Trạng thái chứng thực | badge | — | `insight/periods.certStatus` |
| F12 | Mức tô | swatch | — | derived — chuẩn hoá trong từng dòng |

> ⚠ **Thang đo không thống nhất giữa các pack** — `dupont.roe`/`profitMargin` là **phân số**;
> `roic.roicPct`/`spreadPct` đã là **phần trăm**; `assetTurnover`/`equityMultiplier` là **hệ số**;
> `zscore.z` là **số thập phân**. Mỗi dòng mang `scale` riêng trong `TSX_ROW_DEFS`
> (`src/views/tsx/tsxSeries.ts`).

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Nạp ma trận | query | `GET /api/v1/sys/period` + `POST /api/v1/insight/*` | mount / retry | LOADING → LOADED |
| A2 | Lọc dải kỳ | filter | — (lọc client-side trên tập đã nạp) | LOADED | Đổi tập cột kỳ |
| A3 | Xem biến động theo kỳ | navigation | — | LOADED | `router.push('TSX002B', {from,to})` |
| A4 | Quay lại Workspace đa kỳ | navigation | — | always | `router.push('TSX001A', {from,to})` |
| A5 | Thử lại | retry | 5 nguồn | ERROR | LOADING → LOADED |

## §7 API / dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
interface InsightRangeRequest {
  orgTaxId: string | null;
  from: string | null;
  to: string | null;
}
```

> Màn này gọi `POST /api/v1/insight/*` **không tham số dải** (`{}`) rồi lọc client-side,
> vì bộ lọc có thể đổi nhanh. Lọc dải dùng `comparePeriodIds` — **không** so sánh
> lexicographic thuần (kỳ `YYYY-Qn`).

### 7.2 Result DTO

```typescript
interface InsightPeriodStatus {
  periodId: string;
  readiness: string;        // 'Trống' | 'Đủ' | 'Thiếu'
  certStatus: string;       // 'Đã chốt' | 'Nháp' | 'Mở lại'
  dupontReady: boolean;
  certifiedBy: string | null;
  certifiedAt: string | null;
}

interface DupontPoint {
  periodId: string; missing: boolean;
  profitMargin: number | null;   // phân số
  assetTurnover: number | null;  // hệ số
  equityMultiplier: number | null;// hệ số
  roe: number | null;            // phân số
  certStatus: string;
}

interface RoicPoint {
  periodId: string; missing: boolean;
  nopat: number | null; investedCapital: number | null;
  roicPct: number | null; spreadPct: number | null; waccPct: number | null;
  eva: number | null;            // VND
  certStatus: string;
}

interface ZScorePoint {
  periodId: string; missing: boolean;
  x1: number|null; x2: number|null; x3: number|null; x4: number|null; x5: number|null;
  z: number | null;              // số thập phân
  vung: string | null;
  certStatus: string;
}

interface PeriodSpine {
  periodId: string; periodLabel: string; asOf: string;
  grain: string; compareSpan: string; dataStatus: string;
  availablePeriods: string[];
}
```

### 7.3 Enums

```typescript
// readiness    : 'Trống' | 'Đủ' | 'Thiếu'
// certStatus   : 'Đã chốt' | 'Nháp' | 'Mở lại'
// HeatLevel    : 0 | 1 | 2 | 3
// TsxUnit      : '%' | 'x' | 'money' | 'score'
```

## §8 Empty / Error states

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi 5 nguồn | "Đang tải ma trận…" | skeleton + `role="status"` |
| `ERROR` | 1 nguồn lỗi | "Không tải được ma trận chỉ tiêu" + [Thử lại] | `role="alert"` |
| `EMPTY` | `visiblePeriods.length === 0` | "Chưa có kỳ nào trong dải đã chọn" | ẩn ma trận, hiện empty |
| Ô thiếu pack | `missing = true` | `—` + tooltip "Kỳ thiếu pack dữ liệu" | **không** hiển thị `0` |
| Ô không có giá trị | `null` | `—` | **không** phải `0` |
| Kỳ chưa chứng thực | `certStatus ≠ "Đã chốt"` | badge "Nháp" | BR-TSX-005 |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ⇄ (đổi bộ lọc)
   │                  │                │
   │                  └──error──▶ ERROR ◀──retry──┘
   └──────────────────────────────────────────────┘
```

| State | Mô tả |
|-------|-------|
| INITIAL | Màn vừa mở, chưa gọi API |
| LOADING | 5 nguồn đang chạy song song |
| LOADED | Ma trận + chú giải hiển thị |
| ERROR | Lỗi nạp — panel lỗi + [Thử lại] |

> Màn **read-only** → không có `DIRTY / SAVING / SAVED`.

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| matrixSection | 3 pack `insight/*` | MetricSeries | ALGO-TSX002A-001 | UC-TSX-002-001 |
| matrixCell | `dupont.roe` · `roic.roicPct` · … | MetricRow | ALGO-TSX002A-002 | UC-TSX-002-002 |
| matrixCell (mức tô) | derived | HeatLevel | ALGO-TSX002A-002 | UC-TSX-002-002 |
| matrixMissingCell | `missing = true` | MissingPackMark | ALGO-TSX002A-002 | UC-TSX-002-002 |
| matrixPeriodBadge | `periods[].certStatus` | CertBadge | ALGO-TSX002A-002 | UC-TSX-002-002 |
| matrixRowLabel | `TSX_ROW_DEFS` | MetricRowDefinition | ALGO-TSX002A-001 | UC-TSX-002-001 |
| fromFilter / toFilter | `availablePeriods` | PeriodSpine · PeriodStatus | ALGO-TSX002A-001 | UC-TSX-002-001 |
| legendSection | derived | HeatLegend | ALGO-TSX002A-002 | UC-TSX-002-002 |

> Chi tiết: `domain/design.md` §6.1 (23 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — hierarchy + context + deep-link |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F12) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A5) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (5 contract thật) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (4 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 — prefix `TSX002A_` |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 — 2 nút navigation + 1 retry |
| 16 | TNCN / portfolio metrics | N/A | TSX không xử lý TNCN / danh mục chứng khoán |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-3 (Time Spine) | Trục cột của ma trận là chuỗi kỳ; badge chứng thực cho biết kỳ nào đã khóa số liệu | `sys-period.json` · `insight/periods.certStatus` |
| BC-5 (Performance KPIs) | 8 dòng là 8 chỉ tiêu của 3 pack `insight/*` | `insight_app_service.py` (`_toDupont` · `_toRoic` · `_toZscore`) |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/TSX/002/a/i18n/vi.json` + `en.json` — **sinh từ**
> `src/views/tsx/002/a/tsx002.vm.ts` (`export const i18n`), khớp 1–1 vi/en.
> Namespace: `TSX002A_*`.

```json
{
  "TSX002A_TITLE": "Ma trận chỉ tiêu × kỳ",
  "TSX002A_SUBTITLE": "Đọc nhanh xu hướng từng chỉ tiêu theo chuỗi kỳ",
  "TSX002A_BACK": "Quay lại Workspace đa kỳ",
  "TSX002A_LOADING": "Đang tải ma trận…",
  "TSX002A_ERROR": "Không tải được ma trận chỉ tiêu",
  "TSX002A_RETRY": "Thử lại",
  "TSX002A_FILTER_FROM": "Từ kỳ",
  "TSX002A_FILTER_TO": "Đến kỳ",
  "TSX002A_SECTION_MATRIX": "Ma trận",
  "TSX002A_SECTION_LEGEND": "Chú giải mức tô",
  "TSX002A_LEGEND_LOW": "Thấp",
  "TSX002A_LEGEND_MEDIUM_LOW": "Trung bình thấp",
  "TSX002A_LEGEND_MEDIUM_HIGH": "Trung bình cao",
  "TSX002A_LEGEND_HIGH": "Cao",
  "TSX002A_LEGEND_NOTE": "Mức tô được chuẩn hoá trong từng dòng — không so sánh chéo giữa các chỉ tiêu khác đơn vị.",
  "TSX002A_MISSING": "Kỳ thiếu pack dữ liệu",
  "TSX002A_NO_VALUE": "—",
  "TSX002A_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture).",
  "TSX002A_EMPTY": "Chưa có kỳ nào trong dải đã chọn",
  "TSX002A_ACTION_VARIANCE": "Xem biến động theo kỳ",
  "TSX002A_ACTION_HINT": "Nguồn: /api/v1/insight/dupont · roic · zscore",
  "TSX002A_CERT_DRAFT": "Nháp",
  "TSX002A_CERT_FINAL": "Đã chốt"
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| TSX-001a | **parent (hierarchy)** | Workspace đa kỳ — nút [Ma trận chỉ tiêu] | `parentScreen: 'TSX001A'` |
| TSX-002b | **child (hierarchy)** | Biến động theo kỳ | `parentScreen: 'TSX002A'` |
| TSX-003a | **cross-link** | So sánh kỳ (YoY · TTM · CAGR) — cùng nguồn 3 pack | `router.push('TSX003A', {from,to})` |
| GOV-001 | **producer** | `certStatus` của từng kỳ | `insight/periods.certStatus` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| TSX001A | `[]` | `[]` | `[]` | Entry point — không có cha |
| TSX001B | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX001C | `[]` | `[]` | `['tsxRange','tsxMetrics']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX002A | `[]` | `[]` | `[]` | `TSX_DOMAIN_RESET.md` §6 |
| TSX003A | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |

### 14.3 Acceptance Criteria

#### AC-1: Ma trận đủ 8 dòng

- **Given** mở `/view/tsx/002/a`
- **Then** ma trận có **8 dòng** (`#30.1` `#30.2` `#30.3` `#30` `#234` `#233` `#141` `#257`)
  và N cột kỳ.

#### AC-2: Mức tô chuẩn hoá theo dòng

- **Given** dòng `#234 ROIC` có giá trị 4.64 → 14.27
- **Then** ô 14.27 là mức 3, ô 4.64 là mức 0 — **không** so sánh với dòng `#30 ROE`.

#### AC-3: Thang đo đúng

- **Given** `dupont.roe = 0.0929` và `roic.roicPct = 4.84`
- **Then** hiển thị `9.29%` và `4.84%`.

#### AC-4: Kỳ thiếu pack

- **Given** kỳ `2026-Q1` có `missing = true`
- **Then** ô hiện `—` + tooltip "Kỳ thiếu pack dữ liệu", **không** hiện `0`.

#### AC-5: Badge chứng thực

- **Given** kỳ `2025-Q1` có `certStatus = "Đã chốt"`, các kỳ khác là "Nháp"
- **Then** header hiện badge "Đã chốt" / "Nháp" tương ứng.

#### AC-6: Điều hướng 2 chiều

- **Given** đang ở TSX-002a với dải `2025-Q1 → 2025-Q4`
- **When** bấm [Xem biến động theo kỳ] → TSX-002b nhận `?from=2025-Q1&to=2025-Q4`
- **When** bấm [Quay lại Workspace đa kỳ] → TSX-001a nhận `?from=2025-Q1&to=2025-Q4`.
