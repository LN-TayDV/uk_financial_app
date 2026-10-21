# TSX-002b — Biến động theo kỳ (Period-over-period variance)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Grandchild Screen (Analysis Table)      |
| **Phân hệ**     | TSX — Time Series Analytics (Core)        |
| **Parent**      | TSX-002a — Ma trận chỉ tiêu × kỳ         |
| **Menu**        | Phân tích đa kỳ → Workspace đa kỳ → Ma trận → Biến động theo kỳ |
| **Persona chính** | CFO, Chuyên viên phân tích              |
| **Priority**    | P1                                       |
| **Độ chín**     | B                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | R-fin-L-12 Dashboard / Matrix             |
| **Bounded Context** | TSX — Time Series Analytics (Core · Analysis Service) |
| **Damodaran BC** | BC-3 (Time Spine) · BC-5 (Performance KPIs) |
| **Route**       | `/view/tsx/002/b`                        |
| **API**         | `GET /api/v1/sys/period` · `POST /api/v1/insight/{periods,dupont,roic,zscore}` |
| **Nguồn SoT**   | `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T2, T3) · §5 (BR-TSX-006) |

---

## §1 Mục đích

Biểu diễn **Δ% của từng chỉ tiêu so với kỳ liền trước** trong chuỗi kỳ, theo đúng công thức:

```
Δ% kỳ t = (v_t − v_{t−1}) ÷ |v_{t−1}|
```

Màn gồm 2 phần:

1. **Bảng biến động** — 8 dòng chỉ tiêu × N cột kỳ, mỗi ô là Δ% (màu tăng / giảm / đứng yên).
2. **Biến động nổi bật** — **3 biến động lớn nhất** theo **trị tuyệt đối**, xuyên cả dòng.

> ⚠ **Biến động là dữ liệu derived** — không có endpoint riêng. Màn tính tại UI từ đúng 3 pack
> `insight/*` mà TSX-002a dùng.
> ⚠ **Mẫu số = 0 hoặc thiếu dữ liệu → `null` → hiển thị `—`**, không phải `0`
> (BR-TSX-006). Kỳ thiếu pack **không** được coi là `0` — sẽ sinh Δ% sai.

## §2 User story

> Là **CFO**, tôi muốn **thấy chỉ tiêu nào vừa biến động mạnh nhất**,
> để **biết cần điều tra gì trước khi họp HĐQT**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ TSX-002a → nút [Xem biến động theo kỳ], hoặc deep-link `/view/tsx/002/b`.
- **Không** yêu cầu tham số bắt buộc — màn deep-link tự đủ.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/tsx/002/b` → TSX-002b (không cần param) |
| **Entry point** | Không — màn cháu, chỉ mở được từ TSX-002a |
| **Phân cấp** | `parentScreen: 'TSX002A'` — TSX-002a là cha (TSX-001a là ông) |
| **Ngữ cảnh** | `inherits = []`, `requiredParams = []` |
| **restoreOnBack** | `[]` |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-002a | [Xem biến động theo kỳ] | TSX-002b | `router.push({name:'TSX002B', query:{from,to}})` |
| TSX-002b | [Quay lại Ma trận chỉ tiêu] | TSX-002a | `router.push({name:'TSX002A', query:{from,to}})` |

## §4 Layout (wireframe)

> **Business Pattern:** R-fin-L-12 Dashboard / Matrix — bảng biến động (chính) + bảng nổi bật (phụ).
> **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-12 Dashboard / Matrix.
**Phù hợp vì:** màn có 2 bảng cùng cấu trúc (`chỉ tiêu × kỳ` và `hạng × chỉ tiêu`) — 1 pattern
bảng là đủ, không cần tab.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | Note |
|------|--------------|---------|-----------|------|
| Z-CMD | Top | H1 + subtitle + [Từ kỳ] [Đến kỳ] + [Quay lại Ma trận chỉ tiêu] | FP-06, FP-07 | 1 `<h1>` duy nhất |
| Z-WORK | Center | Section bảng biến động (+ hint công thức) · Section biến động nổi bật | FP-01, FP-02 | Bảng cuộn ngang |
| Z-ACTION | Bottom | Hint nguồn dữ liệu + [Quay lại Ma trận chỉ tiêu] | FP-06 | — |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-12 Dashboard / Matrix)
┌─ Z-CMD ─────────────────────────────────────────────────────────────────────────────┐
│ Biến động theo kỳ                                        [← Quay lại Ma trận chỉ tiêu]│
│ Mức thay đổi % của từng chỉ tiêu so với kỳ liền trước             [Từ ▾][Đến ▾]     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────────┤
│ Bảng biến động                                                                         │
│ ┌────────────────────┬─────────┬─────────┬─────────┬─────────┬─────────┐              │
│ │                    │2025-Q1  │2025-Q2  │2025-Q3  │2025-Q4  │2026-Q2  │              │
│ │ #30.1 Biên LN ròng │   —     │ +2.06%  │ +0.18%  │ +2.11%  │+103.05% │              │
│ │ #30   ROE           │   —     │ +4.75%  │ +2.04%  │ +3.22%  │ +99.14% │              │
│ │ #234  ROIC          │   —     │ +1.94%  │ +1.69%  │ +0.62%  │+209.50% │              │
│ │ #233  Spread        │   —     │ +1.38%  │ +1.25%  │ +0.47%  │+147.44% │              │
│ │ #257  Altman Z″     │   —     │ −1.97%  │ −1.61%  │ −1.22%  │ −3.72%  │              │
│ └────────────────────┴─────────┴─────────┴─────────┴─────────┴─────────┘              │
│ Công thức: Δ% kỳ t = (v_t − v_{t−1}) ÷ |v_{t−1}|. Mẫu số bằng 0 hoặc thiếu dữ liệu  │
│ thì không tính.                                                                       │
│ Biến động nổi bật                                                                      │
│ ┌──────┬────────────────────┬────────┬────────────┐                                  │
│ │ Hạng │ Chỉ tiêu           │ Kỳ     │ Biến động  │                                  │
│ │  1   │ Biên lợi nhuận ròng│2026-Q2 │ +103.05%  │                                  │
│ │  2   │ ROIC               │2026-Q2 │+209.50%   │                                  │
│ │  3   │ ROE                │2026-Q2 │ +99.14%   │                                  │
│ └──────┴────────────────────┴────────┴────────────┘                                  │
├─ Z-ACTION ──────────────────────────────────────────────────────────────────────────┤
│ Nguồn: /api/v1/insight/dupont · roic · zscore (biến động tính tại UI)  [← Quay lại]   │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 5 nguồn được gọi **song song** khi mount (`Promise.all`) — lỗi bất kỳ → ERROR.
- **Cột đầu tiên luôn `—`** — không có kỳ trước để so (mẫu số `null`).
- Kỳ thiếu pack → ô `—` + tooltip "Kỳ thiếu pack dữ liệu"; **không** thay bằng `0`.
- Màu Δ%: `> 0` xanh · `< 0` đỏ · `= 0` xám · `null` xám.
- **Nổi bật xếp theo trị tuyệt đối** `|Δ%|` giảm dần, lấy 3 — dùng Δ% dương và âm cùng hệng.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| fromFilter | Z-CMD | select | ✓ | S | LOADED · `availablePeriods` |
| toFilter | Z-CMD | select | ✓ | S | LOADED · `availablePeriods` |
| backBtn | Z-CMD | [DES] | ✓ | S | always |
| varianceSection | Z-WORK | section | ✓ | L | LOADED + ≥ 1 kỳ |
| varianceHeaderCell | Z-WORK | th | ✓ | S | mỗi cột kỳ |
| varianceRowLabel | Z-WORK | th | ✓ | M | mỗi dòng chỉ tiêu |
| varianceCell | Z-WORK | td | ✓ | S | mỗi ô Δ% |
| varianceMissingCell | Z-WORK | td | — | S | kỳ thiếu pack |
| methodHint | Z-WORK | hint | ✓ | M | LOADED — công thức Δ% |
| highlightSection | Z-WORK | section | ✓ | M | LOADED |
| highlightTable | Z-WORK | table | — | M | `highlights.length > 0` |
| highlightEmpty | Z-WORK | text | — | M | `highlights.length === 0` |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | alert | — | L | ERROR |
| emptyState | Z-WORK | empty | — | M | LOADED + 0 kỳ |
| metricDetailWorkspace | Z-DLG (overlay) | panel | ✓ | XL | LOADED · mã có trong registry workspace |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| mount | mount | `getPeriodSpine` + `getInsightPeriods` + `getDupontRange` + `getRoicRange` + `getZScoreRange` (song song) | ALGO-TSX002B-001 | INITIAL → LOADING → LOADED | TSX002B_LOADING |
| fromFilter / toFilter | change | set range | ALGO-TSX002B-002 | LOADED | — |
| varianceCell | render | `deltaPctBetween(v_t, v_{t−1})` | ALGO-TSX002B-002 | LOADED | TSX002B_NO_VALUE |
| highlightTable | render | sort `|Δ%|` desc · slice(0, 3) | ALGO-TSX002B-003 | LOADED | TSX002B_HIGHLIGHT_EMPTY |
| backBtn | click | navigate | — | — | — |
| retry | click | reload | ALGO-TSX002B-001 | LOADING → LOADED | TSX002B_RETRY |
| metricCode / metricLabel (click) | click | `openMetricDetailFor(metricCode, periodId)` → `POST /api/v1/insight/metric-detail` | ALGO-TSX002B-004 | mở Metric Detail Workspace (overlay) | TSX002B_DETAIL_HINT |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Kỳ đầu tiên | không có kỳ trước | Δ% = `null` → `—` | BR-TSX-006 |
| Mẫu số = 0 | `v_{t−1} = 0` | Δ% = `null` → `—` (không chia cho 0) | BR-TSX-006 |
| Kỳ trước thiếu pack | `v_{t−1} = null` | Δ% = `null` → `—` | BR-TSX-006 + BR-TSX-004 |
| Không đủ dữ liệu | không ô nào có Δ% | "Chưa đủ dữ liệu để tính biến động nổi bật." | ẩn bảng nổi bật |
| Δ% âm & dương | khác đơn vị | Xếp hạng theo `|Δ%|` — có thể trộn `%`, `×`, `VND` | Ghi rõ "3 biến động lớn nhất theo trị tuyệt đối" |
| Mở chi tiết chỉ tiêu nhưng chỉ tiêu không có trong registry | `METRIC_NOT_SUPPORTED` (HTTP 404) | Overlay hiện lỗi; màn đang xem **không** bị ảnh hưởng | BR-TSX-046 |
| Workspace mở nhưng kỳ không giữ dòng số liệu gốc | `sourceFacts = []` | Tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*; `provenanceStatus = none` — không dựng filing giả | BR-TSX-047 |
| Workspace hiển thị giá trị thiếu | `status ≠ OK` | Hiện `—` kèm mã lý do ổn định — **không** phải `0` | BR-TSX-048 |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| varianceSection · fromFilter · toFilter | ALGO-TSX002B-001 | Nạp 5 nguồn & dựng chuỗi kỳ |
| varianceCell · methodHint | ALGO-TSX002B-002 | Tính Δ% kỳ so kỳ trước (BR-TSX-006) |
| highlightTable | ALGO-TSX002B-003 | Xếp hạng 3 biến động lớn nhất theo trị tuyệt đối |
| metricCode · metricLabel nổi bật | ALGO-TSX002B-004 | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Từ kỳ | select | ✓ | `availablePeriods` |
| F2 | Đến kỳ | select | ✓ | `availablePeriods` · BR-TSX-003 |
| F3 | Δ% kỳ trước | table cell | — | `(v_t − v_{t−1}) / |v_{t−1}| × 100` (BR-TSX-006) |
| F4 | Hạng | table cell | — | 1–3 (thứ tự `|Δ%|` desc) |
| F5 | Chỉ tiêu | table cell | — | `TSX_ROW_DEFS` |
| F6 | Kỳ | table cell | — | `periodId` |
| F7 | Biến động | table cell | — | Δ% đã format `+x.xx%` |

> ⚠ **Biến động là % của giá trị native** — công thức dùng giá trị **chưa scale**
> (`dupont.roe = 0.0929`), nhưng vì `scale` là hằng số dương theo dòng nên Δ% **như nhau**
> dù scale trước hay sau. Màn hiển thị Δ% (đơn vị %) — không hiển thị giá trị gốc.

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Nạp chuỗi chỉ tiêu | query | `GET /api/v1/sys/period` + `POST /api/v1/insight/*` | mount / retry | LOADING → LOADED |
| A2 | Lọc dải kỳ | filter | — (lọc client-side trên tập đã nạp) | LOADED | Đổi tập cột kỳ |
| A3 | Quay lại Ma trận chỉ tiêu | navigation | — | always | `router.push('TSX002A', {from,to})` |
| A4 | Thử lại | retry | 5 nguồn | ERROR | LOADING → LOADED |
| A5 | Mở chi tiết chỉ tiêu | query | `POST /api/v1/insight/metric-detail` | LOADED | Mở Metric Detail Workspace dùng chung 8 màn — BR-TSX-046…048 |

## §7 API / dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
interface InsightRangeRequest {
  orgTaxId: string | null;
  from: string | null;
  to: string | null;
}
```

> Gọi `POST /api/v1/insight/*` **không tham số dải** rồi lọc client-side.

### 7.2 Result DTO

```typescript
interface InsightPeriodStatus {
  periodId: string; readiness: string; certStatus: string;
  dupontReady: boolean; certifiedBy: string | null; certifiedAt: string | null;
}
interface DupontPoint {
  periodId: string; missing: boolean;
  profitMargin: number | null; assetTurnover: number | null;
  equityMultiplier: number | null; roe: number | null; certStatus: string;
}
interface RoicPoint {
  periodId: string; missing: boolean; nopat: number | null; investedCapital: number | null;
  roicPct: number | null; spreadPct: number | null; eva: number | null; waccPct: number | null;
  certStatus: string;
}
interface ZScorePoint {
  periodId: string; missing: boolean; x1: number|null; x2: number|null; x3: number|null;
  x4: number|null; x5: number|null; z: number|null; vung: string|null; certStatus: string;
}
interface PeriodSpine {
  periodId: string; periodLabel: string; asOf: string; grain: string;
  compareSpan: string; dataStatus: string; availablePeriods: string[];
}
```

### 7.3 Enums

```typescript
// readiness : 'Trống' | 'Đủ' | 'Thiếu'
// certStatus: 'Đã chốt' | 'Nháp' | 'Mở lại'
// deltaClass : 'is-up' | 'is-down' | 'is-flat'
```


> **Metric Detail Workspace (dùng chung 8 màn TSX)** — hợp đồng đầy đủ:
> `POST /api/v1/insight/metric-detail` body `{orgTaxId, metricCode, periodId}` ⇒ `MetricDetailDto`
> (`metric` · `value` · `displayValue` · `dataStatus` · `provenanceStatus` · `certStatus` · `source` ·
> `history` · `comparisons` · `inputs` · `steps` · `sourceFacts` · `matrix` · `dependencies` ·
> `consistency` · `model` · `warnings`); registry chỉ tiêu: `GET /api/v1/insight/metrics`.
> Mã lỗi ổn định (HTTP 404): `METRIC_NOT_SUPPORTED` · `NO_DATA` · `PERIOD_NOT_FOUND`.
> 8 tab: Tổng quan · Lịch sử · **Biểu đồ** · Bảng đầu vào · Ma trận · Công thức · Dữ liệu nguồn · Provenance.
> Nhãn nằm ở bundle chung `.claude/screens/TSX/_shared/i18n/{vi,en}.json` (namespace `TSXMD_`) —
> chi tiết: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §13.
## §8 Empty / Error states

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi 5 nguồn | "Đang tải biến động…" | skeleton + `role="status"` |
| `ERROR` | 1 nguồn lỗi | "Không tải được dữ liệu biến động" + [Thử lại] | `role="alert"` |
| `EMPTY` | `visiblePeriods.length === 0` | "Chưa có kỳ nào trong dải đã chọn" | ẩn bảng |
| Kỳ đầu tiên | `index === 0` | `—` | không có kỳ trước để so |
| Mẫu số = 0 / thiếu | `v_{t−1}` null hoặc 0 | `—` | **không** phải `0%` |
| Kỳ thiếu pack | `missing = true` | `—` + tooltip "Kỳ thiếu pack dữ liệu" | BR-TSX-004 |
| Chưa đủ dữ liệu nổi bật | `highlights.length === 0` | "Chưa đủ dữ liệu để tính biến động nổi bật." | ẩn bảng nổi bật |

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
| LOADED | Bảng biến động + bảng nổi bật hiển thị |
| ERROR | Lỗi nạp — panel lỗi + [Thử lại] |

> Màn **read-only** → không có `DIRTY / SAVING / SAVED`.

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| varianceSection | 3 pack `insight/*` | MetricSeries | ALGO-TSX002B-001 | UC-TSX-003-001 |
| varianceCell | `dupont.roe` · `roic.roicPct` · … | VarianceCell | ALGO-TSX002B-002 | UC-TSX-003-002 |
| varianceMissingCell | `missing = true` | MissingPackMark | ALGO-TSX002B-002 | UC-TSX-003-002 |
| varianceRowLabel | `TSX_ROW_DEFS` | MetricRowDefinition | ALGO-TSX002B-001 | UC-TSX-003-001 |
| fromFilter / toFilter | `availablePeriods` | PeriodSpine · PeriodStatus | ALGO-TSX002B-001 | UC-TSX-003-001 |
| highlightTable | derived (`|Δ%|` desc) | VarianceHighlight | ALGO-TSX002B-003 | UC-TSX-003-003 |
| methodHint | — | VarianceFormula | ALGO-TSX002B-002 | UC-TSX-003-002 |
| metricDetailWorkspace | `metric-detail.value` · `.comparisons` · `.history` · `.sourceFacts` | MetricDetailWorkspace | ALGO-TSX002B-004 | UC-TSX-003-004 |

> Chi tiết: `domain/design.md` §6.1 (22 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — hierarchy + context + deep-link |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F7) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A5) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (5 contract thật) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (4 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 — prefix `TSX002B_` |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 — 1 nút navigation + 1 retry |
| 16 | TNCN / portfolio metrics | N/A | TSX không xử lý TNCN / danh mục chứng khoán |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-3 (Time Spine) | Δ% chỉ có nghĩa khi có **kỳ trước liền kề** trong cùng trục thời gian | `sys-period.json` · `comparePeriodIds` |
| BC-5 (Performance KPIs) | 8 dòng biến động là 8 chỉ tiêu của 3 pack `insight/*` | `insight_app_service.py` |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/TSX/002/b/i18n/vi.json` + `en.json` — **sinh từ**
> `src/views/tsx/002/b/tsx002b.vm.ts` (`export const i18n`), khớp 1–1 vi/en.
> Namespace: `TSX002B_*`.

```json
{
  "TSX002B_ACTION_HINT": "Nguồn: /api/v1/insight/dupont · roic · zscore (biến động tính tại UI)",
  "TSX002B_BACK": "Quay lại Ma trận chỉ tiêu",
  "TSX002B_DETAIL_HINT": "Mở workspace chi tiết của chỉ tiêu tại kỳ đang xem.",
  "TSX002B_DETAIL_OPEN": "Chi tiết chỉ tiêu",
  "TSX002B_EMPTY": "Chưa có kỳ nào trong dải đã chọn",
  "TSX002B_ERROR": "Không tải được dữ liệu biến động",
  "TSX002B_FILTER_FROM": "Từ kỳ",
  "TSX002B_FILTER_TO": "Đến kỳ",
  "TSX002B_HIGHLIGHT_DELTA": "Biến động",
  "TSX002B_HIGHLIGHT_EMPTY": "Chưa đủ dữ liệu để tính biến động nổi bật.",
  "TSX002B_HIGHLIGHT_METRIC": "Chỉ tiêu",
  "TSX002B_HIGHLIGHT_PERIOD": "Kỳ",
  "TSX002B_HIGHLIGHT_RANK": "Hạng",
  "TSX002B_LOADING": "Đang tải biến động…",
  "TSX002B_METHOD": "Công thức: Δ% kỳ t = (v_t − v_{t−1}) ÷ |v_{t−1}|. Mẫu số bằng 0 hoặc thiếu dữ liệu thì không tính.",
  "TSX002B_MISSING": "Kỳ thiếu pack dữ liệu",
  "TSX002B_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture).",
  "TSX002B_NO_VALUE": "—",
  "TSX002B_RETRY": "Thử lại",
  "TSX002B_SECTION_HIGHLIGHT": "Biến động nổi bật",
  "TSX002B_SECTION_VARIANCE": "Bảng biến động",
  "TSX002B_SUBTITLE": "Mức thay đổi % của từng chỉ tiêu so với kỳ liền trước",
  "TSX002B_TITLE": "Biến động theo kỳ"
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| TSX-002a | **parent (hierarchy)** | Ma trận chỉ tiêu — nút [Xem biến động theo kỳ] | `parentScreen: 'TSX002A'` |
| TSX-003a | **cross-link** | So sánh kỳ (YoY · TTM · CAGR) — cùng nguồn 3 pack | `router.push('TSX003A', {from,to})` |
| TSX-001a | **grandparent (hierarchy)** | Workspace đa kỳ — entry point của nhóm | `router.push('TSX001A')` |
| 8 màn TSX | **shared (component)** | Metric Detail Workspace — mở từ metricCode · metricLabel nổi bật, dùng **chung** 1 hợp đồng `metric-detail` | `MetricDetailWorkspace.vue` + `tsxMetricDetailState.ts` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| TSX001A | `[]` | `[]` | `[]` | Entry point — không có cha |
| TSX001B | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX001C | `[]` | `[]` | `['tsxRange','tsxMetrics']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX002A | `[]` | `[]` | `[]` | `TSX_DOMAIN_RESET.md` §6 |
| TSX003A | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |

### 14.3 Acceptance Criteria

#### AC-1: Cột đầu luôn `—`

- **Given** dải 5 kỳ
- **Then** cột kỳ đầu tiên hiện `—` ở **mọi** dòng (không có kỳ trước).

#### AC-2: Công thức đúng

- **Given** `v_{t−1} = 8.42%`, `v_t = 8.82%`
- **Then** Δ% hiển thị `+4.75%` (= `(8.82 − 8.42) / 8.42 × 100`).

#### AC-3: Mẫu số bằng 0

- **Given** `v_{t−1} = 0`
- **Then** Δ% = `null` → hiện `—`, **không** phải `0%` hay `Infinity`.

#### AC-4: Kỳ thiếu pack không sinh Δ% sai

- **Given** kỳ `2026-Q1` thiếu pack
- **Then** Δ% của `2026-Q1` **và** `2026-Q2` đều `—` (vì `2026-Q1` là mẫu số của `2026-Q2`).

#### AC-5: Nổi bật theo trị tuyệt đối

- **Given** có Δ% `+103.05%` và `−120.40%`
- **Then** hạng 1 là `−120.40%` (trị tuyệt đối lớn hơn), không phải giá trị dương.

#### AC-6: Quay lại giữ dải

- **Given** đang ở TSX-002b với dải `2025-Q1 → 2025-Q4`
- **When** bấm [Quay lại Ma trận chỉ tiêu]
- **Then** TSX-002a nhận `?from=2025-Q1&to=2025-Q4`.


#### AC-7: Mở chi tiết chỉ tiêu từ entry point của màn

- **Given** đang ở TSX-002b
- **When** bấm metricCode / metricLabel (click)
- **Then** mở Metric Detail Workspace với đúng `(metricCode, periodId)` của entry point;
  tab "Tổng quan" hiện giá trị + so sánh (kỳ trước · cùng kỳ năm trước) + trạng thái dữ liệu
  (hợp đồng chung `metric-detail` — dùng chung 8 màn TSX).

#### AC-8: Thiếu dữ liệu trong workspace ≠ 0

- **Given** kỳ thiếu pack dữ liệu
- **When** mở chi tiết chỉ tiêu của kỳ đó
- **Then** ô giá trị hiện `—` kèm lý do ổn định, **không** hiện `0`; Δ% hiện `—` khi
  mẫu số bằng 0 hoặc thiếu dữ liệu (BR-TSX-048).

#### AC-9: Không bịa dữ liệu nguồn

- **Given** kỳ **không** giữ dòng số liệu gốc (`sourceFacts = []`)
- **Then** tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*, badge provenance = `none`,
  và **không** hiện accession / filing URL giả (BR-TSX-047).