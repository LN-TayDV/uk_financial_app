# TSX-003a — So sánh kỳ (YoY · TTM · CAGR)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Child Screen (Comparison Table)          |
| **Phân hệ**     | TSX — Time Series Analytics (Core)        |
| **Parent**      | TSX-001a — Workspace đa kỳ               |
| **Menu**        | Phân tích đa kỳ → Workspace đa kỳ → So sánh kỳ |
| **Persona chính** | CFO, KTT, Chuyên viên phân tích       |
| **Priority**    | P1                                       |
| **Độ chín**     | B                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | R-fin-L-12 Dashboard / Matrix             |
| **Bounded Context** | TSX — Time Series Analytics (Core · Analysis Service) |
| **Damodaran BC** | BC-3 (Time Spine) · BC-5 (Performance KPIs) |
| **Route**       | `/view/tsx/003/a`                        |
| **API**         | `GET /api/v1/sys/period` · `POST /api/v1/insight/{periods,dupont,roic,zscore}` |
| **Nguồn SoT**   | `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T2, T3) · §5 (BR-TSX-006…009) |

---

## §1 Mục đích

So sánh **8 chỉ tiêu** giữa các mốc thời gian khác nhau trong **1 bảng 7 cột**:

| Cột | Ý nghĩa | Quy tắc |
|-----|----------|---------|
| **Kỳ cơ sở** | Giá trị của chỉ tiêu tại kỳ người dùng chọn | — |
| **Kỳ so sánh** | Giá trị tại kỳ thứ 2 người dùng chọn | — |
| **Δ% cơ sở/so sánh** | `(base − compare) / |compare|` | BR-TSX-006 |
| **YoY** | Kỳ cơ sở so **cùng kỳ năm trước** | BR-TSX-007 |
| **TTM (4 quý)** | Lũy kế 4 quý tính đến kỳ cơ sở | BR-TSX-009 |
| **CAGR toàn chuỗi** | `(v_end/v_start)^(1/n) − 1` từ kỳ đầu chuỗi tới kỳ cơ sở | BR-TSX-008 |

> ⚠ **Mọi cột so sánh đều là derived** — backend **không** có endpoint so sánh / TTM / CAGR.
> Ô không tính được phải hiện `—` **kèm lý do** (tooltip), **không** được điền `0`.

## §2 User story

> Là **KTT**, tôi muốn **đối chiếu chỉ tiêu giữa kỳ này, kỳ cùng kỳ năm trước và lũy kế 4 quý**,
> để **thấy xu hướng dài hạn chứ không chỉ một quý**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ TSX-001a → nút [So sánh kỳ], hoặc deep-link `/view/tsx/003/a`.
- **Không** yêu cầu tham số bắt buộc — màn deep-link tự đủ.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/tsx/003/a` → TSX-003a (không cần param) |
| **Entry point** | Không — màn con, chỉ mở được từ TSX-001a |
| **Phân cấp** | `parentScreen: 'TSX001A'` — TSX-001a là cha |
| **Ngữ cảnh** | `inherits = []`, `requiredParams = []` |
| **restoreOnBack** | `['tsxRange']` — khi quay lại TSX-001a, giữ dải kỳ đã chọn |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-001a | [So sánh kỳ] | TSX-003a | `router.push({name:'TSX003A', query:{from,to}})` |
| TSX-003a | [Quay lại Workspace đa kỳ] | TSX-001a | `router.push({name:'TSX001A'})` |

> ⚠ **Quy ước deep-link riêng của màn này**: màn cha gửi `?from=&to=` theo nghĩa **dải kỳ**
> (from = kỳ đầu, to = kỳ cuối). Màn so sánh **đảo chiều**: `to` → **kỳ cơ sở**,
> `from` → **kỳ so sánh**. Xem `tsx003.vm.ts` (`loadData`).

## §4 Layout (wireframe)

> **Business Pattern:** R-fin-L-12 Dashboard / Matrix — 1 bảng so sánh 7 cột + ghi chú công thức.
> **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-12 Dashboard / Matrix.
**Phù hợp vì:** màn là **1 bảng so sánh** — các cột là các "góc nhìn" khác nhau trên cùng 1 chỉ tiêu.
Tách tab sẽ làm mất khả năng so trực tiếp giữa Δ% · YoY · TTM · CAGR.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | Note |
|------|--------------|---------|-----------|------|
| Z-CMD | Top | H1 + subtitle + [Kỳ cơ sở] [Kỳ so sánh] + [Quay lại Workspace đa kỳ] | FP-06, FP-07 | 1 `<h1>` duy nhất |
| Z-WORK | Center | Section bảng so sánh (8 dòng × 6 cột số) + ghi chú định nghĩa cột | FP-01, FP-02 | Bảng cuộn ngang |
| Z-ACTION | Bottom | Hint nguồn dữ liệu + [Quay lại Workspace đa kỳ] | FP-06 | — |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-12 Dashboard / Matrix)
┌─ Z-CMD ─────────────────────────────────────────────────────────────────────────────┐
│ So sánh kỳ (YoY · TTM · CAGR)                        [← Quay lại Workspace đa kỳ]     │
│ Đối chiếu chỉ tiêu giữa 2 kỳ, cùng kỳ năm trước, lũy kế 4 quý và tăng trưởng kép    │
│                                              [Kỳ cơ sở ▾][Kỳ so sánh ▾]            │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────────┤
│ Bảng so sánh                                                                              │
│ ┌────────────────────┬─────────┬─────────┬──────────┬──────────┬──────────┬────────┐│
│ │ Chỉ tiêu           │Kỳ cơ sở │Kỳ so   │Δ% cơ sở/ │  YoY     │TTM (4 quý)│ CAGR   ││
│ │                    │2026-Q2  │sánh    │so sánh   │          │          │        ││
│ │                    │         │2026-Q1  │          │          │          │        ││
│ │ #30   ROE           │ 18.50%  │  —      │   —      │   —      │   —      │+2.10% ││
│ │ #234  ROIC          │ 14.27%  │ 4.61%   │+209.50%  │+168.22%  │   —      │+7.42% ││
│ │ #233  Spread        │  3.12%  │−6.54%   │+147.44%  │+120.19%  │   —      │+8.91% ││
│ │ #141  EVA           │  4,28tr │−29,46tr │+114.69%  │+109.85%  │−77,13tr  │ —     ││
│ │ #257  Altman Z″     │  2.33   │  2.41   │  −3.32%  │  −3.94%  │   —      │ −1.21%││
│ └────────────────────┴─────────┴─────────┴──────────┴──────────┴──────────┴────────┘│
│ YoY so kỳ cùng quý năm trước. TTM lũy kế 4 quý tính đến kỳ cơ sở. CAGR tính từ kỳ  │
│ đầu chuỗi tới kỳ cơ sở.                                                             │
├─ Z-ACTION ──────────────────────────────────────────────────────────────────────────┤
│ Nguồn: /api/v1/insight/dupont · roic · zscore (các cột so sánh tính tại UI)          │
│                                                       [← Quay lại Workspace đa kỳ]   │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 5 nguồn được gọi **song song** khi mount (`Promise.all`) — lỗi bất kỳ → ERROR.
- Màn dùng **toàn bộ** kỳ có dữ liệu (không lọc dải) — YoY/TTM/CAGR cần kỳ ngoài dải đang xem.
- Mỗi ô có `title` = **lý do** không tính được (VD: "Không có kỳ cùng kỳ năm trước").
- **TTM** chỉ tính cho dòng `unit === 'money'` (chỉ tiêu dòng tiền) → các dòng khác hiện
  `—` với lý do "TTM chỉ áp dụng cho chỉ tiêu dòng tiền".
- **TTM** cần **4 quý liên tiếp** tính đến kỳ cơ sở → thiếu 1 quý là `—` ("Chưa đủ 4 quý liên tiếp").
- **CAGR** cần ≥ 2 kỳ và giá trị đầu > 0 → thiếu là `—` ("Chưa đủ 2 kỳ để tính CAGR").
- Mặc định: kỳ cơ sở = kỳ cuối chuỗi, kỳ so sánh = kỳ kế trước.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| fieldBase | Z-CMD | select | ✓ | S | LOADED · `allPeriodIds` |
| fieldCompare | Z-CMD | select | ✓ | S | LOADED · `allPeriodIds` |
| backBtn | Z-CMD | [DES] | ✓ | S | always |
| comparisonSection | Z-WORK | section | ✓ | L | LOADED + ≥ 2 kỳ |
| comparisonHeaderCell | Z-WORK | th | ✓ | S | 7 cột |
| comparisonRowLabel | Z-WORK | th | ✓ | M | 8 dòng |
| baseCell | Z-WORK | td | ✓ | S | mỗi dòng |
| compareCell | Z-WORK | td | ✓ | S | mỗi dòng |
| deltaCell | Z-WORK | td | ✓ | S | BR-TSX-006 |
| yoyCell | Z-WORK | td | ✓ | S | BR-TSX-007 |
| ttmCell | Z-WORK | td | ✓ | S | BR-TSX-009 |
| cagrCell | Z-WORK | td | ✓ | S | BR-TSX-008 |
| cellReason | Z-WORK | tooltip | — | S | mỗi ô `null` |
| noteHint | Z-WORK | hint | ✓ | M | LOADED — định nghĩa cột |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | alert | — | L | ERROR |
| emptyState | Z-WORK | empty | — | M | LOADED + < 2 kỳ |
| metricDetailWorkspace | Z-DLG (overlay) | panel | ✓ | XL | LOADED · mã có trong registry workspace |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| mount | mount | `getPeriodSpine` + `getInsightPeriods` + `getDupontRange` + `getRoicRange` + `getZScoreRange` (song par) | ALGO-TSX003-001 | INITIAL → LOADING → LOADED | TSX003_LOADING |
| fieldBase | change | set base period | ALGO-TSX003-002 | LOADED | — |
| fieldCompare | change | set compare period | ALGO-TSX003-002 | LOADED | — |
| deltaCell | render | `deltaPctBetween(base, compare)` | ALGO-TSX003-002 | LOADED | TSX003_NO_VALUE |
| yoyCell | render | `yoyPeriodId(base)` + `deltaPctBetween` | ALGO-TSX003-003 | LOADED | TSX003_REASON_NO_YOY |
| ttmCell | render | cộng 4 quý liên tiếp (chỉ dòng `money`) | ALGO-TSX003-004 | LOADED | TSX003_REASON_NO_TTM / _TTM_INCOMPLETE |
| cagrCell | render | `cagrPct(first, base, nQuarters)` | ALGO-TSX003-005 | LOADED | TSX003_REASON_NO_CAGR / _ZERO_BASE |
| backBtn | click | navigate | — | — | — |
| retry | click | reload | ALGO-TSX003-001 | LOADING → LOADED | TSX003_RETRY |
| metricCode (click) | click | `openMetricDetailFor(metricCode, periodId)` → `POST /api/v1/insight/metric-detail` | ALGO-TSX003-006 | mở Metric Detail Workspace (overlay) | TSX003A_DETAIL_HINT |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Không có kỳ cùng kỳ năm trước | `yoyPeriodId(base)` không có trong chuỗi | YoY = `—` + lý do | BR-TSX-007 |
| Chỉ tiêu không phải dòng tiền | `unit ≠ 'money'` | TTM = `—` + lý do | BR-TSX-009 |
| Chưa đủ 4 quý liên tiếp | `baseIdx < 3` hoặc thiếu 1 quý | TTM = `—` + lý do | BR-TSX-009 |
| Chưa đủ 2 kỳ để tính CAGR | `nQuarters ≤ 0` | CAGR = `—` + lý do | BR-TSX-008 |
| Giá trị đầu kỳ = 0 | `firstValue = 0` → `(0)^(1/n)` | CAGR = `—` + lý do | BR-TSX-008 |
| Kỳ thiếu pack | `values[i] === null` | Ô = `—` + lý do "Kỳ không có dữ liệu" | BR-TSX-004 |
| < 2 kỳ có dữ liệu | `allPeriodIds.length < 2` | Màn hiện empty | — |
| Mở chi tiết chỉ tiêu nhưng chỉ tiêu không có trong registry | `METRIC_NOT_SUPPORTED` (HTTP 404) | Overlay hiện lỗi; màn đang xem **không** bị ảnh hưởng | BR-TSX-046 |
| Workspace mở nhưng kỳ không giữ dòng số liệu gốc | `sourceFacts = []` | Tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*; `provenanceStatus = none` — không dựng filing giả | BR-TSX-047 |
| Workspace hiển thị giá trị thiếu | `status ≠ OK` | Hiện `—` kèm mã lý do ổn định — **không** phải `0` | BR-TSX-048 |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| comparisonSection · fieldBase · fieldCompare | ALGO-TSX003-001 | Nạp 5 nguồn & dựng toàn bộ chuỗi kỳ |
| baseCell · compareCell · deltaCell | ALGO-TSX003-002 | Lấy giá trị 2 kỳ & tính Δ% (BR-TSX-006) |
| yoyCell | ALGO-TSX003-003 | So cùng kỳ năm trước (BR-TSX-007) |
| ttmCell | ALGO-TSX003-004 | Lũy kế 4 quý (BR-TSX-009) |
| cagrCell | ALGO-TSX003-005 | Tăng trưởng kép toàn chuỗi (BR-TSX-008) |
| metricCode (mở tại kỳ gốc) | ALGO-TSX003-006 | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Kỳ cơ sở | select | ✓ | `allPeriodIds` · mặc định = kỳ cuối chuỗi |
| F2 | Kỳ so sánh | select | ✓ | `allPeriodIds` · mặc định = kỳ kế trước |
| F3 | Kỳ cơ sở (giá trị) | table cell | — | `valueAt(row, basePeriod)` |
| F4 | Kỳ so sánh (giá trị) | table cell | — | `valueAt(row, comparePeriod)` |
| F5 | Δ% cơ sở/so sánh | table cell | — | `(base − compare) / |compare| × 100` (BR-TSX-006) |
| F6 | YoY | table cell | — | `(base − base_năm_trước) / |base_năm_trước| × 100` (BR-TSX-007) |
| F7 | TTM (4 quý) | table cell | — | Tổng 4 quý liên tiếp tính đến kỳ cơ sở (BR-TSX-009) |
| F8 | CAGR toàn chuỗi | table cell | — | `(v_base/v_first)^(1/n) − 1` (BR-TSX-008) |

> ⚠ **Cột TTM** chỉ có dữ liệu cho dòng `#141 EVA` (`unit = 'money'`) — đây là **quy tắc nghiệp vụ**
> (BR-TSX-009), không phải thiếu dữ liệu. Các dòng khác hiện `—` kèm lý do tương ứng.

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Nạp chuỗi chỉ tiêu | query | `GET /api/v1/sys/period` + `POST /api/v1/insight/*` | mount / retry | LOADING → LOADED |
| A2 | Đổi kỳ cơ sở | filter | — | LOADED | Tính lại 4 cột so sánh |
| A3 | Đổi kỳ so sánh | filter | — | LOADED | Tính lại Δ% |
| A4 | Quay lại Workspace đa kỳ | navigation | — | always | `router.push('TSX001A')` |
| A5 | Thử lại | retry | 5 nguồn | ERROR | LOADING → LOADED |
| A6 | Mở chi tiết chỉ tiêu | query | `POST /api/v1/insight/metric-detail` | LOADED | Mở Metric Detail Workspace dùng chung 8 màn — BR-TSX-046…048 |

## §7 API / dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
interface InsightRangeRequest {
  orgTaxId: string | null;
  from: string | null;
  to: string | null;
}
```

> Gọi `POST /api/v1/insight/*` **không tham số dải** — màn cần **toàn bộ** chuỗi kỳ.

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
// ComparisonReason:
 //   'Kỳ không có dữ liệu'
 //   'Không có kỳ cùng kỳ năm trước'
 //   'TTM chỉ áp dụng cho chỉ tiêu dòng tiền'
 //   'Chưa đủ 4 quý liên tiếp'
 //   'Chưa đủ 2 kỳ để tính CAGR'
 //   'Giá trị đầu kỳ bằng 0'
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
| `LOADING` | đang gọi 5 nguồn | "Đang tải dữ liệu so sánh…" | skeleton + `role="status"` |
| `ERROR` | 1 nguồn lỗi | "Không tải được dữ liệu so sánh" + [Thử lại] | `role="alert"` |
| `EMPTY` | `allPeriodIds.length < 2` | "Chưa có kỳ nào để so sánh" | ẩn bảng |
| Ô không có dữ liệu | giá trị `null` | "—" + tooltip "Kỳ không có dữ liệu" | **không** phải `0` |
| Ô YoY không tính được | không có kỳ cùng kỳ năm trước | "—" + tooltip "Không có kỳ cùng kỳ năm trước" | BR-TSX-007 |
| Ô TTM không áp dụng | dòng không phải dòng tiền | "—" + tooltip "TTM chỉ áp dụng cho chỉ tiêu dòng tiền" | BR-TSX-009 |
| Ô TTM thiếu quý | chưa đủ 4 quý liên tiếp | "—" + tooltip "Chưa đủ 4 quý liên tiếp" | BR-TSX-009 |
| Ô CAGR không tính được | < 2 kỳ | "—" + tooltip "Chưa đủ 2 kỳ để tính CAGR" | BR-TSX-008 |
| Ô CAGR mẫu số 0 | `firstValue = 0` | "—" + tooltip "Giá trị đầu kỳ bằng 0" | BR-TSX-008 |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ⇄ (đổi kỳ cơ sở / kỳ so sánh)
   │                  │                │
   │                  └──error──▶ ERROR ◀──retry──┘
   └──────────────────────────────────────────────┘
```

| State | Mô tả |
|-------|-------|
| INITIAL | Màn vừa mở, chưa gọi API |
| LOADING | 5 nguồn đang chạy song song |
| LOADED | Bảng so sánh hiển thị |
| ERROR | Lỗi nạp — panel lỗi + [Thử lại] |

> Màn **read-only** → không có `DIRTY / SAVING / SAVED`.

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| comparisonSection | 3 pack `insight/*` | MetricSeries | ALGO-TSX003-001 | UC-TSX-004-001 |
| comparisonRowLabel | `TSX_ROW_DEFS` | MetricRowDefinition | ALGO-TSX003-001 | UC-TSX-004-001 |
| baseCell | `valueAt(row, basePeriod)` | ComparisonCell | ALGO-TSX003-002 | UC-TSX-004-002 |
| compareCell | `valueAt(row, comparePeriod)` | ComparisonCell | ALGO-TSX003-002 | UC-TSX-004-002 |
| deltaCell | derived | DeltaComparison | ALGO-TSX003-002 | UC-TSX-004-002 |
| yoyCell | derived (`yoyPeriodId`) | YearOverYearComparison | ALGO-TSX003-003 | UC-TSX-004-003 |
| ttmCell | derived (4 quý) | TrailingTwelveMonthValue | ALGO-TSX003-004 | UC-TSX-004-004 |
| cagrCell | derived (`cagrPct`) | CompoundGrowthRate | ALGO-TSX003-005 | UC-TSX-004-005 |
| cellReason | derived | ComparisonReason | ALGO-TSX003-002…005 | UC-TSX-004-002…005 |
| fieldBase / fieldCompare | `allPeriodIds` | PeriodStatus | ALGO-TSX003-001 | UC-TSX-004-001 |
| metricDetailWorkspace | `metric-detail.value` · `.comparisons` · `.history` · `.sourceFacts` | MetricDetailWorkspace | ALGO-TSX003-006 | UC-TSX-004-006 |

> Chi tiết: `domain/design.md` §6.1 (26 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — hierarchy + context + deep-link |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F8) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A6) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (5 contract thật) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (4 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 — prefix `TSX003_` (singleton → không kèm variant) |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 — 1 nút navigation + 1 retry |
| 16 | TNCN / portfolio metrics | N/A | TSX không xử lý TNCN / danh mục chứng khoán |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-3 (Time Spine) | YoY/TTM/CAGR đều là phép tính trên **trục thời gian** — cần grain & kỳ so sánh | `sys-period.json` (`grain: 'Q'`, `compareSpan`) · `yoyPeriodId` · `quarterDistance` |
| BC-5 (Performance KPIs) | 8 dòng là 8 chỉ tiêu của 3 pack `insight/*`; TTM chỉ áp dụng cho chỉ tiêu dòng tiền | `insight_app_service.py` · BR-TSX-009 |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/TSX/003/a/i18n/vi.json` + `en.json` — **sinh từ**
> `src/views/tsx/003/a/tsx003.vm.ts` (`export const i18n`), khớp 1–1 vi/en.
> Namespace: `TSX003_*` — màn **singleton** trong nhóm nên **không** kèm hậu tố variant.

```json
{
  "TSX003_ACTION_HINT": "Nguồn: /api/v1/insight/dupont · roic · zscore (các cột so sánh tính tại UI)",
  "TSX003_BACK": "Quay lại Workspace đa kỳ",
  "TSX003_COL_BASE": "Kỳ cơ sở",
  "TSX003_COL_CAGR": "CAGR toàn chuỗi",
  "TSX003_COL_COMPARE": "Kỳ so sánh",
  "TSX003_COL_DELTA": "Δ% cơ sở/so sánh",
  "TSX003_COL_METRIC": "Chỉ tiêu",
  "TSX003_COL_TTM": "TTM (4 quý)",
  "TSX003_COL_YOY": "YoY",
  "TSX003_DETAIL_HINT": "Mở workspace chi tiết của chỉ tiêu tại kỳ gốc đang so sánh.",
  "TSX003_DETAIL_OPEN": "Chi tiết chỉ tiêu",
  "TSX003_EMPTY": "Chưa có kỳ nào để so sánh",
  "TSX003_ERROR": "Không tải được dữ liệu so sánh",
  "TSX003_FIELD_BASE": "Kỳ cơ sở",
  "TSX003_FIELD_COMPARE": "Kỳ so sánh",
  "TSX003_LOADING": "Đang tải dữ liệu so sánh…",
  "TSX003_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture).",
  "TSX003_NOTE": "YoY so kỳ cùng quý năm trước. TTM lũy kế 4 quý tính đến kỳ cơ sở. CAGR tính từ kỳ đầu chuỗi tới kỳ cơ sở.",
  "TSX003_NO_VALUE": "—",
  "TSX003_REASON_NO_CAGR": "Chưa đủ 2 kỳ để tính CAGR",
  "TSX003_REASON_NO_DATA": "Kỳ không có dữ liệu",
  "TSX003_REASON_NO_TTM": "TTM chỉ áp dụng cho chỉ tiêu dòng tiền",
  "TSX003_REASON_NO_YOY": "Không có kỳ cùng kỳ năm trước",
  "TSX003_REASON_TTM_INCOMPLETE": "Chưa đủ 4 quý liên tiếp",
  "TSX003_REASON_ZERO_BASE": "Giá trị đầu kỳ bằng 0",
  "TSX003_RETRY": "Thử lại",
  "TSX003_SECTION_TABLE": "Bảng so sánh",
  "TSX003_SUBTITLE": "Đối chiếu chỉ tiêu giữa 2 kỳ, cùng kỳ năm trước, lũy kế 4 quý và tăng trưởng kép",
  "TSX003_TITLE": "So sánh kỳ (YoY · TTM · CAGR)"
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| TSX-001a | **parent (hierarchy)** | Workspace đa kỳ — nút [So sánh kỳ] | `parentScreen: 'TSX001A'` |
| TSX-002a | **cross-link** | Ma trận chỉ tiêu — cùng nguồn 3 pack | `router.push('TSX002A', {from,to})` |
| TSX-002b | **cross-link** | Biến động theo kỳ — Δ% cùng công thức BR-TSX-006 | `router.push('TSX002B', {from,to})` |
| 8 màn TSX | **shared (component)** | Metric Detail Workspace — mở từ metricCode (mở tại kỳ gốc), dùng **chung** 1 hợp đồng `metric-detail` | `MetricDetailWorkspace.vue` + `tsxMetricDetailState.ts` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| TSX001A | `[]` | `[]` | `[]` | Entry point — không có cha |
| TSX001B | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX001C | `[]` | `[]` | `['tsxRange','tsxMetrics']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX002A | `[]` | `[]` | `[]` | `TSX_DOMAIN_RESET.md` §6 |
| TSX003A | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |

### 14.3 Acceptance Criteria

#### AC-1: YoY đúng cùng kỳ năm trước

- **Given** kỳ cơ sở `2026-Q2`, kỳ cùng kỳ năm trước `2025-Q2`
- **Then** YoY = `(v_2026Q2 − v_2025Q2) / |v_2025Q2| × 100`.

#### AC-2: TTM chỉ cho chỉ tiêu dòng tiền

- **Given** dòng `#30 ROE` (unit `%`)
- **Then** ô TTM hiện `—` với lý do "TTM chỉ áp dụng cho chỉ tiêu dòng tiền".

#### AC-3: TTM cần 4 quý liên tiếp

- **Given** kỳ cơ sở là quý thứ 3 của chuỗi
- **Then** ô TTM hiện `—` với lý do "Chưa đủ 4 quý liên tiếp".

#### AC-4: CAGR cần ≥ 2 kỳ

- **Given** chỉ có 1 kỳ có dữ liệu
- **Then** ô CAGR hiện `—` với lý do "Chưa đủ 2 kỳ để tính CAGR"; nếu chuỗi < 2 kỳ thì màn hiện empty.

#### AC-5: Không điền 0

- **Given** bất kỳ ô nào không tính được
- **Then** hiện `—` kèm tooltip lý do, **không** hiển thị `0` hay `0.00%`.

#### AC-6: Deep-link đảo chiều

- **Given** mở từ TSX-001a với `?from=2025-Q1&to=2025-Q4`
- **Then** kỳ cơ sở = `2025-Q4`, kỳ so sánh = `2025-Q1`.


#### AC-7: Mở chi tiết chỉ tiêu từ entry point của màn

- **Given** đang ở TSX-003a
- **When** bấm metricCode (click)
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