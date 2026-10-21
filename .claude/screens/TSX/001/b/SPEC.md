# TSX-001b — Quy đổi đa tiền tệ (Multi-currency conversion)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Child Screen (Utility / Calculator)     |
| **Phân hệ**     | TSX — Time Series Analytics (Core)        |
| **Parent**      | TSX-001a — Workspace đa kỳ               |
| **Menu**        | Phân tích đa kỳ → Workspace đa kỳ → Quy đổi đa tiền tệ |
| **Persona chính** | CFO, KTT                              |
| **Priority**    | P1                                       |
| **Độ chín**     | B                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | R-fin-L-12 Dashboard / Matrix             |
| **Bounded Context** | CF — Cash & Treasury (Core · FX Policy Service) |
| **Damodaran BC** | BC-7 (Cost of Capital) · BC-12 (Risk Management) |
| **Route**       | `/view/tsx/001/b`                        |
| **API**         | `GET /api/v1/cf/fx-policy`               |
| **Nguồn SoT**   | `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T6) · §5 (BR-TSX-013, BR-TSX-014) · §8 (GAP-03) |

---

## §1 Mục đích

Cung cấp **máy quy đổi VND → USD** theo **tỷ giá trung tâm do NHNN công bố**, đọc từ
`GET /api/v1/cf/fx-policy`. Màn gồm 3 phần:

1. **Form quy đổi** — số tiền VND · cặp tiền tệ · ngày áp dụng (có validate).
2. **Kết quả** — số tiền VND · số tiền USD quy đổi được · tỷ giá áp dụng · ngày của tỷ giá.
3. **Bảng tỷ giá tham chiếu** — 1 dòng duy nhất (`fxMidRate`).

> ⚠ **DOMAIN_GAP-TSX-03 — giới hạn thật của backend.**
> `cf/fx-policy` chỉ công bố **1 cặp `USD/VND`** và **1 tỷ giá mid** tại **1 ngày**.
> Không có bảng tỷ giá theo ngày, không có cặp khác, không có bid/ask/spread.
> → Màn **chỉ** quy đổi VND → USD (BR-TSX-013) và **không** có nút "đặt tỷ giá vào workspace"
> (backend không có endpoint ghi tỷ giá theo ngày).
> Trước reset, màn này **bịa** 5 cặp + bid/ask/spread bằng `Math.random()` — đã xoá hoàn toàn.

## §2 User story

> Là **CFO**, tôi muốn **quy đổi số tiền VND sang USD theo tỷ giá trung tâm có công bố**,
> để **hiểu quy mô ngoại hối mà không phải tra cức thủ công**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ TSX-001a → nút [Quy đổi đa tiền tệ] (Z-ACTION), hoặc deep-link `/view/tsx/001/b`.
- **Không** yêu cầu tham số bắt buộc — màn deep-link tự đủ.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/tsx/001/b` → TSX-001b (không cần param) |
| **Entry point** | Không — màn con, chỉ mở được từ TSX-001a |
| **Phân cấp** | `parentScreen: 'TSX001A'` — TSX-001a là cha |
| **Ngữ cảnh** | `inherits = []`, `requiredParams = []` |
| **restoreOnBack** | `['tsxRange']` — khi quay lại TSX-001a, giữ dải kỳ đã chọn |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-001a | [Quy đổi đa tiền tệ] | TSX-001b | `router.push({name:'TSX001B', query:{from,to}})` |
| TSX-001b | [Quay lại Workspace đa kỳ] | TSX-001a | `router.push({name:'TSX001A'})` |

## §4 Layout (wireframe)

> **Business Pattern:** R-fin-L-12 Dashboard / Matrix — form + kết quả 2 cột, bảng tham chiếu bên dưới.
> **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-12 Dashboard / Matrix.
**Phù hợp vì:** màn là **máy tính 1 bước** — nhập số tiền, xem kết quả ngay cạnh bên, kèm bảng
tỷ giá tham chiếu để đối chiếu nguồn. Không cần tab vì chỉ có 1 biến độc lập (`số tiền`).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | Note |
|------|--------------|---------|-----------|------|
| Z-CMD | Top | H1 + subtitle + [Quay lại Workspace đa kỳ] | FP-06, FP-07 | 1 `<h1>` duy nhất |
| Z-WORK | Center | grid 2 cột (form + kết quả) · bảng tỷ giá tham chiếu | FP-01, FP-02 | Bảng luôn hiện (dữ liệu tham chiếu) |
| Z-ACTION | Bottom | Hint "chưa hỗ trợ đặt tỷ giá" + [Đặt tỷ giá vào workspace] (**disabled**) | FP-06 | Nút luôn disabled — GAP-03 |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-12 Dashboard / Matrix)
┌─ Z-CMD ─────────────────────────────────────────────────────────────────────────────┐
│ Quy đổi đa tiền tệ                                       [← Quay lại Workspace đa kỳ] │
│ Quy đổi VND sang USD theo tỷ giá trung tâm do NHNN công bố                        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────────┤
│ ┌── Thông tin quy đổi ───────────────────┐ ┌── Kết quả quy đổi ─────────────────┐ │
│ │ Số tiền VND    [ 1,000,000,000       ] │ │ Số tiền VND         1,000,000,000  │ │
│ │ Cặp tiền tệ   [ VND/USD          ▾  ] │ │ Quy đổi được (USD)     39,338.44  │ │
│ │ Ngày áp dụng   [ 2026-07-15       ]   │ │ Tỷ giá áp dụng            25.420  │ │
│ │                                        │ │ Ngày của tỷ giá      2026-07-15  │ │
│ │                                        │ │ ⚠ Tỷ giá có thể chưa cập nhật…     │ │
│ └────────────────────────────────────────┘ └───────────────────────────────────────┘ │
│ ┌── Tỷ giá tham chiếu ────────────────────────────────────────────────────────────┐ │
│ │ Cặp tiền tệ │ Tỷ giá trung tâm │ Hiệu lực từ │ Chất lượng nguồn │ Nguồn         │ │
│ │ USD/VND     │ 25.420          │ 2026-07-15  │ official-ref    │ NHNN …        │ │
│ │ ⚠ Chưa có bảng tỷ giá theo ngày trên backend, nên màn này chỉ dùng 1 tỷ giá …  │ │
│ └──────────────────────────────────────────────────────────────────────────────────┘ │
├─ Z-ACTION ──────────────────────────────────────────────────────────────────────────┤
│ Chưa hỗ trợ đặt tỷ giá — backend chưa có endpoint ghi tỷ giá theo ngày.  [Đặt tỷ giá] │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- `applyDate` **mặc định = `fxMidRate.asOf`** khi nạp thành công → không cảnh báo stale mặc định.
- `applyDate > fxMidRate.asOf` → hiện cảnh báo "Tỷ giá có thể chưa cập nhật cho ngày đã chọn" (BR-TSX-014).
- Cặp tiền tệ **chỉ có 1 option** (`VND/USD`) — option khác không tồn tại trong UI.
- Nút [Đặt tỷ giá vào workspace] **luôn disabled** (`canApplyRate = false`) — không có endpoint ghi.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| backBtn | Z-CMD | [DES] | ✓ | S | always |
| formSection | Z-WORK | section | ✓ | M | LOADED |
| fieldAmount | Z-WORK | input | ✓ | M | LOADED |
| fieldAmountError | Z-WORK | text | — | M | validate lỗi |
| fieldPair | Z-WORK | select | ✓ | S | LOADED · 1 option |
| fieldApplyDate | Z-WORK | input(date) | ✓ | M | LOADED |
| fieldApplyDateError | Z-WORK | text | — | M | validate lỗi |
| resultSection | Z-WORK | section | ✓ | M | LOADED |
| resultAmountVnd | Z-WORK | deflist | ✓ | S | LOADED |
| resultAmountUsd | Z-WORK | deflist | ✓ | S | LOADED |
| resultRate | Z-WORK | deflist | ✓ | S | LOADED |
| resultAsOf | Z-WORK | deflist | ✓ | S | LOADED |
| warnStale | Z-WORK | text | — | M | `applyDate > asOf` |
| warnOnlyPair | Z-WORK | text | — | M | `!isPairSupported` |
| referenceSection | Z-WORK | section | ✓ | L | LOADED |
| referenceTable | Z-WORK | table | ✓ | L | LOADED · 1 dòng |
| warnNoSeries | Z-WORK | text | — | M | always (GAP-03) |
| actionHint | Z-ACTION | hint | — | S | LOADED |
| actionApplyBtn | Z-ACTION | [PRI] | ✓ | S | **luôn disabled** |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | alert | — | L | ERROR |
| metricDetailWorkspace | Z-DLG (overlay) | panel | ✓ | XL | LOADED · mở ở chế độ chọn chỉ tiêu |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| mount | mount | `getFxPolicy()` | ALGO-TSX001B-001 | INITIAL → LOADING → LOADED | TSX001B_LOADING |
| fieldAmount | input | set amount + validate | ALGO-TSX001B-002 | LOADED | TSX001B_ERROR_AMOUNT_* |
| fieldPair | change | set pair + validate | ALGO-TSX001B-002 | LOADED | TSX001B_WARN_ONLY_PAIR |
| fieldApplyDate | input | set date + validate | ALGO-TSX001B-002 | LOADED | TSX001B_ERROR_DATE_* · TSX001B_WARN_STALE |
| backBtn | click | navigate | — | — | — |
| actionApplyBtn | click | — (disabled) | — | — | — |
| retry | click | `getFxPolicy()` | ALGO-TSX001B-001 | LOADING → LOADED | TSX001B_RETRY |
| actionDetailBtn (click) | click | `openMetricPicker()` → `GET /api/v1/insight/metrics` (registry) → `POST /api/v1/insight/metric-detail` | ALGO-TSX001B-005 | mở Metric Detail Workspace (chế độ chọn chỉ tiêu) | TSX001B_DETAIL_HINT |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Không có endpoint ghi tỷ giá | backend chỉ có `GET /cf/fx-policy` | Nút "Đặt tỷ giá vào workspace" disabled | Hiện hint giải thích lý do |
| Chỉ 1 cặp `USD/VND` | contract `fxMidRate.pair` cố định | Select chỉ 1 option | Warn "chỉ 1 cặp" |
| Chỉ 1 tỷ giá tại 1 ngày | không có bảng tỷ giá | `applyDate` chỉ là tham chiếu | Warn "chưa có bảng tỷ giá theo ngày" |
| `applyDate > asOf` | người dùng chọn ngày sau ngày tỷ giá | Cảnh báo tỷ giá có thể chưa cập nhật | BR-TSX-014 |
| `fxMidRate.value ≤ 0` | dữ liệu lỗi | `convertedUsd = null` → hiện `—` | Không chia cho 0 |
| Mở chi tiết chỉ tiêu nhưng chỉ tiêu không có trong registry | `METRIC_NOT_SUPPORTED` (HTTP 404) | Overlay hiện lỗi; màn đang xem **không** bị ảnh hưởng | BR-TSX-046 |
| Workspace mở nhưng kỳ không giữ dòng số liệu gốc | `sourceFacts = []` | Tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*; `provenanceStatus = none` — không dựng filing giả | BR-TSX-047 |
| Workspace hiển thị giá trị thiếu | `status ≠ OK` | Hiện `—` kèm mã lý do ổn định — **không** phải `0` | BR-TSX-048 |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| formSection · referenceTable | ALGO-TSX001B-001 | Nạp `cf/fx-policy` & dựng bảng tham chiếu |
| fieldAmount · fieldPair · fieldApplyDate · resultSection | ALGO-TSX001B-002 | Validate form & tính quy đổi VND → USD |
| actionDetailBtn | ALGO-TSX001B-005 | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Số tiền VND | number input | ✓ | User nhập · validate > 0 |
| F2 | Cặp tiền tệ | select | ✓ | `SUPPORTED_PAIRS = ['VND/USD']` · BR-TSX-013 |
| F3 | Ngày áp dụng | date input | ✓ | Mặc định `fxMidRate.asOf` · validate `YYYY-MM-DD` |
| F4 | Số tiền VND (kết quả) | deflist | — | Echo `F1` |
| F5 | Quy đổi được (USD) | deflist | — | `F1 / fxMidRate.value` |
| F6 | Tỷ giá áp dụng | deflist | — | `fxMidRate.value` |
| F7 | Ngày của tỷ giá | deflist | — | `fxMidRate.asOf` |
| F8 | Cặp tiền tệ (bảng) | table cell | — | `fxMidRate.pair` |
| F9 | Tỷ giá trung tâm | table cell | — | `fxMidRate.value` |
| F10 | Hiệu lực từ | table cell | — | `fxMidRate.asOf` |
| F11 | Chất lượng nguồn | table cell | — | `fxMidRate.quality` |
| F12 | Nguồn | table cell | — | `fxMidRate.source` |

> ⚠ **Không** có trường `bid` / `ask` / `spread` / `history` / `rateSeries` — contract không có
> (GAP-03). Mọi màn hình trước reset hiển thị 5 cặp + bid/ask **bịa** — đã xoá.

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Nạp chính sách tỷ giá | query | `GET /api/v1/cf/fx-policy` | mount / retry | LOADING → LOADED |
| A2 | Nhập số tiền | ui + compute | — | LOADED | Tính lại `convertedUsd` |
| A3 | Đổi cặp tiền tệ | ui + compute | — | LOADED | Validate cặp |
| A4 | Chọn ngày áp dụng | ui | — | LOADED | Validate ngày + cảnh báo stale |
| A5 | Quay lại Workspace đa kỳ | navigation | — | always | `router.push('TSX001A')` |
| A6 | Thử lại | retry | `GET /api/v1/cf/fx-policy` | ERROR | LOADING → LOADED |
| A7 | Đặt tỷ giá vào workspace | — | **không có endpoint** | **disabled** | Không thực hiện |
| A8 | Mở chi tiết chỉ tiêu | query | `POST /api/v1/insight/metric-detail` | LOADED | Mở Metric Detail Workspace (chế độ chọn chỉ tiêu) — BR-TSX-046…048 |

> A7 **không phải** command giả — nút bị disable **vĩnh viễn** và có hint giải thích lý do
> (không có endpoint ghi tỷ giá theo ngày). Đây là ngoại lệ đã được ghi nhận trong
> `TSX_DOMAIN_RESET.md` §8 (GAP-03), không phải "nút không hoạt động".

## §7 API / dữ liệu (DTO definitions)

### 7.1 Request DTO

> Endpoint **không có body** — `GET`.

### 7.2 Result DTO

```typescript
interface FxMidRate {
  value: number;          // tỷ giá trung tâm (VND cho 1 USD)
  pair: string;           // 'USD/VND'
  sourceClass: string;    // 'A' | 'B' | 'C' | 'D'
  source: string;         // mô tả nguồn
  how: string;            // cách lấy
  asOf: string;           // ngày hiệu lực 'YYYY-MM-DD'
  quality: string;        // 'official-ref'
}

interface FxPolicy {
  fxMidRate: FxMidRate;
  policyBaseline: {
    sourceClass: string;
    source: string;
    tradeBandPct: number;
    unhedgedLimitUsd: number;
    minHedgeRatioPct: number;
  };
  effective: {
    tradeBandPct: number;
    unhedgedLimitUsd: number;
    minHedgeRatioPct: number;
    override: unknown;
  };
  live: {
    openExposureUsd: number;
    sourceClass: string;
    source: string;
    asOf: string;
  };
}
```

> `policyBaseline` · `effective` · `live` **không hiển thị** ở màn này — thuộc phạm vi Treasury
> (chính sách hedge), không phải công cụ quy đổi. Giữ trong DTO để không mất contract.

### 7.3 Enums

```typescript
// fxMidRate.sourceClass : 'A' | 'B' | 'C' | 'D'
// fxMidRate.quality     : string (ví dụ 'official-ref')
// SUPPORTED_PAIRS       : ['VND/USD']  — chỉ 1, hard-code theo contract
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
| `LOADING` | đang gọi `cf/fx-policy` | "Đang tải tỷ giá…" | skeleton + `role="status"` |
| `ERROR` | `GET /cf/fx-policy` lỗi | "Không tải được chính sách tỷ giá" + [Thử lại] | `role="alert"`, giữ màn |
| Số tiền rỗng | `amountVnd === null` | "Nhập số tiền cần quy đổi." | `role="alert"` dưới field, `aria-invalid` |
| Số tiền ≤ 0 | `amountVnd <= 0` | "Số tiền phải lớn hơn 0." | `role="alert"` dưới field |
| Ngày rỗng | `applyDate === ''` | "Chọn ngày áp dụng." | `role="alert"` dưới field |
| Ngày sai định dạng | không khớp `^\d{4}-\d{2}-\d{2}$` | "Ngày áp dụng phải có dạng YYYY-MM-DD." | `role="alert"` dưới field |
| Tỷ giá stale | `applyDate > fxMidRate.asOf` | "Tỷ giá có thể chưa cập nhật cho ngày đã chọn." | `role="status"` |
| Cặp không hỗ trợ | `!isPairSupported` | "Hiện backend chỉ công bố 1 cặp USD/VND — các cặp khác chưa được hỗ trợ." | `role="status"` |
| Không có bảng tỷ giá | luôn (GAP-03) | "Chưa có bảng tỷ giá theo ngày trên backend, nên màn này chỉ dùng 1 tỷ giá tại thời điểm gần nhất." | hint dưới bảng |
| Không tính được | `fxMidRate.value ≤ 0` hoặc amount lỗi | "—" (`TSX001B_NO_VALUE`) | `dd` hiện `—`, **không** phải `0` |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ⇄ (nhập/đổi cặp/đổi ngày)
   │                  │                │
   │                  └──error──▶ ERROR ◀──retry──┘
   └──────────────────────────────────────────────┘
```

**Transition table:**

| From | Event / trigger | To | Ghi chú |
|------|-----------------|----|---------|
| `INITIAL` | `onMounted` → gọi `GET /api/v1/cf/fx-policy` | `LOADING` | transition `INITIAL → LOADING` |
| `LOADING` | API trả thành công | `LOADED` | transition `LOADING → LOADED` |
| `LOADING` | API lỗi | `ERROR` | transition `LOADING → ERROR` |
| `LOADED` | người dùng nhập / đổi cặp / đổi ngày | `LOADED` | transition `LOADED → LOADED` (tính lại tại chỗ) |
| `ERROR` | bấm [Thử lại] | `LOADING` | transition `ERROR → LOADING` |

| State | Mô tả |
|-------|-------|
| INITIAL | Màn vừa mở, chưa gọi API |
| LOADING | Đang gọi `cf/fx-policy` |
| LOADED | Form + kết quả + bảng tham chiếu hiển thị |
| ERROR | Lỗi nạp — hiện panel lỗi + [Thử lại] |

> Màn **read-only về domain** — không ghi tỷ giá (không có endpoint). Chỉ có state UI form.
> Không có `DIRTY / SAVING / SAVED`.

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| fieldAmount | — (user input) | ConversionRequest | ALGO-TSX001B-002 | UC-TSX-002-002 |
| fieldPair | `fxMidRate.pair` | CurrencyPair | ALGO-TSX001B-002 | UC-TSX-002-002 |
| fieldApplyDate | `fxMidRate.asOf` | RateDate | ALGO-TSX001B-002 | UC-TSX-002-002 |
| resultAmountVnd | `amountVnd` | ConversionRequest | ALGO-TSX001B-002 | UC-TSX-002-002 |
| resultAmountUsd | `fxMidRate.value` | ConversionResult | ALGO-TSX001B-002 | UC-TSX-002-002 |
| resultRate | `fxMidRate.value` | FxMidRateVO | ALGO-TSX001B-001 | UC-TSX-002-001 |
| resultAsOf | `fxMidRate.asOf` | FxMidRateVO | ALGO-TSX001B-001 | UC-TSX-002-001 |
| referenceTable | `fxMidRate.*` | FxReferenceRow | ALGO-TSX001B-001 | UC-TSX-002-001 |
| warnStale | `fxMidRate.asOf` | RateStaleness | ALGO-TSX001B-002 | UC-TSX-002-002 |
| actionApplyBtn | — | — (không có endpoint) | — | — |
| metricDetailWorkspace | `metric-detail.value` · `.comparisons` · `.history` · `.sourceFacts` | MetricDetailWorkspace | ALGO-TSX001B-005 | UC-TSX-002-003 |

> Chi tiết: `domain/design.md` §6.1 (24 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — hierarchy + context + deep-link |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F12) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A7; A7 disabled có lý do) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (`GET /api/v1/cf/fx-policy`) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (4 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 — prefix `TSX001B_` |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 — nút "đặt tỷ giá" disabled vì không có endpoint (đã ghi nhận GAP-03) |
| 16 | TNCN / portfolio metrics | N/A | TSX không xử lý TNCN / danh mục chứng khoán |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-12 (Risk Management) | Tỷ giá là biến số rủi ro đầu tiên — màn cho biết tỷ giá đang dùng và ngày hiệu lực | `cf-fx-policy.json` (`fxMidRate.asOf`, `quality: 'official-ref'`) |
| BC-7 (Cost of Capital) | Tỷ giá là đầu vào để so sánh ROIC (VND) với WACC (VND) — cùng thang đo | `TSX_DOMAIN_RESET.md` §5 (BR-TSX-013) |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/TSX/001/b/i18n/vi.json` + `en.json` — **sinh từ**
> `src/views/tsx/001/b/tsx001b.vm.ts` (`export const i18n`), khớp 1–1 vi/en.
> Namespace: `TSX001B_*`.

```json
{
  "TSX001B_ACTION_APPLY": "Đặt tỷ giá vào workspace",
  "TSX001B_ACTION_DISABLED": "Chưa hỗ trợ đặt tỷ giá — backend chưa có endpoint ghi tỷ giá theo ngày.",
  "TSX001B_BACK": "Quay lại Workspace đa kỳ",
  "TSX001B_DETAIL_HINT": "Màn này không hiển thị giá trị chỉ tiêu — chọn một chỉ tiêu để mở workspace chi tiết.",
  "TSX001B_DETAIL_OPEN": "Chi tiết chỉ tiêu",
  "TSX001B_ERROR": "Không tải được chính sách tỷ giá",
  "TSX001B_ERROR_AMOUNT_POSITIVE": "Số tiền phải lớn hơn 0.",
  "TSX001B_ERROR_AMOUNT_REQUIRED": "Nhập số tiền cần quy đổi.",
  "TSX001B_ERROR_DATE_FORMAT": "Ngày áp dụng phải có dạng YYYY-MM-DD.",
  "TSX001B_ERROR_DATE_REQUIRED": "Chọn ngày áp dụng.",
  "TSX001B_FIELD_AMOUNT": "Số tiền VND",
  "TSX001B_FIELD_APPLY_DATE": "Ngày áp dụng",
  "TSX001B_FIELD_PAIR": "Cặp tiền tệ",
  "TSX001B_LOADING": "Đang tải tỷ giá…",
  "TSX001B_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture).",
  "TSX001B_NO_VALUE": "—",
  "TSX001B_RESULT_AMOUNT_USD": "Quy đổi được (USD)",
  "TSX001B_RESULT_AMOUNT_VND": "Số tiền VND",
  "TSX001B_RESULT_ASOF": "Ngày của tỷ giá",
  "TSX001B_RESULT_RATE": "Tỷ giá áp dụng",
  "TSX001B_RETRY": "Thử lại",
  "TSX001B_SECTION_FORM": "Thông tin quy đổi",
  "TSX001B_SECTION_REFERENCE": "Tỷ giá tham chiếu",
  "TSX001B_SECTION_RESULT": "Kết quả quy đổi",
  "TSX001B_SUBTITLE": "Quy đổi VND sang USD theo tỷ giá trung tâm do NHNN công bố",
  "TSX001B_TABLE_ASOF": "Hiệu lực từ",
  "TSX001B_TABLE_MID": "Tỷ giá trung tâm",
  "TSX001B_TABLE_PAIR": "Cặp tiền tệ",
  "TSX001B_TABLE_QUALITY": "Chất lượng nguồn",
  "TSX001B_TABLE_SOURCE": "Nguồn",
  "TSX001B_TITLE": "Quy đổi đa tiền tệ",
  "TSX001B_WARN_NO_SERIES": "Chưa có bảng tỷ giá theo ngày trên backend, nên màn này chỉ dùng 1 tỷ giá tại thời điểm gần nhất.",
  "TSX001B_WARN_ONLY_PAIR": "Hiện backend chỉ công bố 1 cặp USD/VND — các cặp khác chưa được hỗ trợ.",
  "TSX001B_WARN_STALE": "Tỷ giá có thể chưa cập nhật cho ngày đã chọn."
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| TSX-001a | **parent (hierarchy)** | Workspace đa kỳ — nút [Quy đổi đa tiền tệ] | `parentScreen: 'TSX001A'` |
| TSX-002a | **cross-link** | Ma trận chỉ tiêu dùng cùng dải kỳ | `router.push('TSX002A', {from,to})` |
| CF / Treasury | **producer** | `fx-policy` (tỷ giá + chính sách hedge) | `GET /api/v1/cf/fx-policy` |
| 8 màn TSX | **shared (component)** | Metric Detail Workspace — mở từ actionDetailBtn, dùng **chung** 1 hợp đồng `metric-detail` | `MetricDetailWorkspace.vue` + `tsxMetricDetailState.ts` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| TSX001A | `[]` | `[]` | `[]` | Entry point — không có cha |
| TSX001B | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX001C | `[]` | `[]` | `['tsxRange','tsxMetrics']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX002A | `[]` | `[]` | `[]` | `TSX_DOMAIN_RESET.md` §6 |
| TSX003A | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |

### 14.3 Acceptance Criteria

#### AC-1: Quy đổi đúng 1 tỷ giá

- **Given** `fxMidRate.value = 25420`, người dùng nhập `1,000,000,000` VND
- **Then** kết quả hiện `39,338.44` USD, tỷ giá `25.420`, ngày `2026-07-15`.

#### AC-2: Không có dữ liệu bịa

- **Given** mở màn
- **Then** bảng tham chiếu có **đúng 1 dòng** (`USD/VND`), **không** có cột bid/ask/spread,
  **không** có cặp tiền tệ khác.

#### AC-3: Nút "Đặt tỷ giá" luôn disabled

- **Given** LOADED
- **Then** nút [Đặt tỷ giá vào workspace] disabled, kèm hint "Chưa hỗ trợ đặt tỷ giá — backend chưa có
  endpoint ghi tỷ giá theo ngày."

#### AC-4: Cảnh báo tỷ giá stale

- **Given** chọn ngày `2026-08-01` (sau `asOf = 2026-07-15`)
- **Then** hiện cảnh báo "Tỷ giá có thể chưa cập nhật cho ngày đã chọn."

#### AC-5: Validate số tiền

- **Given** nhập `0` hoặc bỏ trống
- **Then** hiện lỗi tương ứng dưới field, `aria-invalid="true"`, `role="alert"`.

#### AC-6: Quay lại giữ dải kỳ

- **Given** mở từ TSX-001a với `?from=2025-Q1&to=2025-Q4`
- **When** bấm [Quay lại Workspace đa kỳ]
- **Then** TSX-001a khôi phục dải `2025-Q1 → 2025-Q4`.


#### AC-7: Mở chi tiết chỉ tiêu từ entry point của màn

- **Given** đang ở TSX-001b
- **When** bấm actionDetailBtn (click)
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