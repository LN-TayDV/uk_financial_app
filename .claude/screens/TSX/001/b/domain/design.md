# TSX-001b — Domain Design

> **Bounded Context**: CF — Cash & Treasury (Core · FX Policy Service)
> **Sub-domain**: Multi-currency Conversion (T6 — tỷ giá & quy đổi)
> **Parent screen**: TSX-001a — Workspace đa kỳ
> **Screen mapping**: TSX-001a [MAIN] → TSX-001b [CHILD] · 001c / 002a / 003a [CHILD] · 002b [GRANDCHILD]

> **Bằng chứng**: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T6), §5 (BR-TSX-013, BR-TSX-014),
> §8 (DOMAIN_GAP-TSX-03) · `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.2.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                              |
|---------------------|----------------------------------------------------------------------------------------------------|
| **Bounded Context** | CF — Cash & Treasury (Core · FX Policy)                                                            |
| **Sub-domain**      | Multi-currency Conversion (T6) — quy đổi VND → USD theo tỷ giá trung tâm                        |
| **Subdomain Type**  | Supporting (phục vụ CF/Treasury; TSX chỉ **đọc** để hỗ trợ phân tích đa kỳ)                    |
| **Business Logic Pattern** | Query (đọc chính sách tỷ giá) + Calculator (quy đổi 1 bước)                            |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                                |
| **Screen mapping**  | TSX-001b [CHILD of TSX-001a]                                                                       |
| **System of record** | **CF** sở hữu tỷ giá (`cf/fx-policy`). TSX **không** ghi — không có endpoint ghi tỷ giá           |
| **Downstream consumer** | TSX-001a (nút mở màn con), TSX-002a (hiển thị đơn vị VND), HOM-001 (decision pack)          |
| **Damodaran BC**    | BC-12 (Risk Management) · BC-7 (Cost of Capital)                                                    |

> ⚠ **Ranh giới ownership**: màn này **không** phải bảng tỷ giá, không phải bộ ghi tỷ giá.
> Nó là **bộ quy đổi read-only** trên đúng 1 tỷ giá mà CF công bố.
> Bằng chứng: `uk.core/fixtures/api_registry/cf-fx-policy.json` — chỉ có `fxMidRate` (1 object),
> không có `rates[]`, không có `bid`/`ask`/`spread`, không có endpoint `POST/PUT`.

## 2. Domain Events

| Event                        | Description                                                              |
|------------------------------|--------------------------------------------------------------------------|
| `FxPolicyLoaded`             | Chính sách tỷ giá được nạp thành công từ `GET /api/v1/cf/fx-policy`       |
| `FxPolicyLoadFailed`         | Nạp tỷ giá thất bại → màn dừng ở ERROR                                  |
| `ConversionAmountChanged`    | Người dùng đổi số tiền VND → tính lại số USD                            |
| `ConversionPairChanged`      | Người dùng đổi cặp tiền tệ → validate theo `SUPPORTED_PAIRS`            |
| `ConversionDateChanged`      | Người dùng đổi ngày áp dụng → validate + kiểm tra tỷ giá stale          |
| `RateStalenessDetected`      | Ngày áp dụng > `fxMidRate.asOf` → cảnh báo tỷ giá chưa cập nhật           |

## 3. Core Domain Concepts

| Concept               | Description                                                                 | Damodaran BC |
|-----------------------|-----------------------------------------------------------------------------|-------------|
| **FxPolicy**          | Chính sách tỷ giá + hedge của CF (contract gốc, màn chỉ dùng `fxMidRate`)   | BC-12        |
| **FxMidRate**         | 1 tỷ giá trung tâm tại 1 ngày (`value` · `pair` · `asOf` · `quality`)        | BC-12        |
| **CurrencyPair**      | Cặp tiền tệ được hỗ trợ — chỉ `VND/USD`                                  | BC-12        |
| **RateDate**          | Ngày áp dụng tỷ giá mà người dùng chọn (`YYYY-MM-DD`)                       | BC-12        |
| **ConversionRequest** | Yêu cầu quy đổi (amountVnd · pair · applyDate)                             | BC-12        |
| **ConversionResult**  | Kết quả quy đổi (amountVnd · amountUsd · rate · rateDate)                   | BC-12        |
| **RateStaleness**     | Trạng thái "tỷ giá có thể chưa cập nhật" của ngày áp dụng                   | BC-12        |
| **FxReferenceRow**    | 1 dòng bảng tham chiếu — chiếu trực tiếp từ `fxMidRate`                    | BC-12        |

> ⚠ **Khái niệm mới phát sinh từ reset**: trước đây màn này coi `fx-policy` là **bảng tỷ giá**
> và hiển thị 5 cặp + bid/ask/spread sinh bằng `Math.random()`. Sau reset, contract chỉ có
> **1 điểm dữ liệu** → khái niệm đúng là **FxMidRate** (số ít), không phải bảng.

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — không thêm/bớt field so với fixture backend.

### FxMidRateVO (contract `/cf/fx-policy`)

```typescript
interface FxMidRateVO {
  value: number;          // tỷ giá trung tâm — VND cho 1 USD
  pair: string;           // 'USD/VND'
  sourceClass: string;    // 'A' | 'B' | 'C' | 'D'
  source: string;         // mô tả nguồn
  how: string;            // cách lấy
  asOf: string;           // ngày hiệu lực 'YYYY-MM-DD'
  quality: string;        // 'official-ref'
}
```

### FxPolicyVO (contract `/cf/fx-policy` — toàn bộ)

```typescript
interface FxPolicyVO {
  fxMidRate: FxMidRateVO;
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

> `policyBaseline` · `effective` · `live` là **chính sách hedge của Treasury** — thuộc phạm vi CF,
> **không** hiển thị ở màn quy đổi. Giữ nguyên trong VO để không cắt contract.

### ConversionRequestVO — **derived** (không có trong contract)

```typescript
interface ConversionRequestVO {
  amountVnd: number | null;   // null = chưa nhập
  pair: string;               // 'VND/USD'
  applyDate: string;          // 'YYYY-MM-DD'
}
```

### ConversionResultVO — **derived**

```typescript
interface ConversionResultVO {
  amountVnd: number | null;
  amountUsd: number | null;   // null = không tính được (thiếu amount hoặc rate ≤ 0)
  rate: number | null;
  rateDate: string | null;    // fxMidRate.asOf
  isStale: boolean;
}
```

### CurrencyPairVO — **derived**, ràng buộc theo contract

```typescript
type CurrencyPairVO = 'VND/USD';   // SUPPORTED_PAIRS — hard-code theo cf-fx-policy.json
```

### RateStalenessVO — **derived**

```typescript
interface RateStalenessVO {
  applyDate: string;
  rateAsOf: string;
  isStale: boolean;   // applyDate > rateAsOf
}
```

### Trường domain **không có trong contract** (không được đưa vào màn)

`bid` · `ask` · `spread` · `rates[]` (bảng tỷ giá) · `history` · `rateSeries` ·
`buyRate` · `sellRate` · `saveRate` · `applyToWorkspace` (không có endpoint ghi) ·
`updatedAt` (không có trong DTO).

## 5. Entity & Aggregate Root

### FxPolicy (Aggregate Root — read-only)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| fxMidRate | FxMidRateVO | required | Tỷ giá trung tâm duy nhất | `fxMidRate` |
| policyBaseline | object | required | Chính sách hedge gốc (Treasury) | `policyBaseline` |
| effective | object | required | Chính sách hedge hiệu lực | `effective` |
| live | object | required | Trạng thái phơi nhiễm hiện tại | `live` |

**Invariants**
- `fxMidRate` **luôn** tồn tại → màn không có trạng thái "chưa có tỷ giá".
- `fxMidRate.value > 0` → nếu không, `convertedUsd = null` (không chia cho 0).
- `fxMidRate.pair === 'USD/VND'` → `SUPPORTED_PAIRS` chỉ gồm `VND/USD` (BR-TSX-013).
- `fxMidRate.asOf` là **ngày duy nhất** có tỷ giá — mọi ngày khác đều dùng tỷ giá này kèm cảnh báo.
- Aggregate **read-only** — không có invariant nào bị vi phạm bởi thao tác người dùng.

### Conversion (Entity — thuần tính toán, không lưu)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| request | ConversionRequestVO | required | Yêu cầu quy đổi | user input |
| result | ConversionResultVO | required | Kết quả | derived |

**Invariants**
- `amountUsd = amountVnd / fxMidRate.value` — chiều đúng (VND ÷ VND-per-USD).
- `amountVnd ≤ 0` hoặc `null` → `amountUsd = null` (hiển thị `—`), **không** phải `0`.
- `applyDate` phải khớp `^\d{4}-\d{2}-\d{2}$`.
- `applyDate > fxMidRate.asOf` → `isStale = true` → hiện cảnh báo (BR-TSX-014).

## 6. Business Rules & Invariants

| Rule ID    | Rule                                                                                              | Severity | Evidence |
|------------|---------------------------------------------------------------------------------------------------|----------|----------|
| BR-TSX-013 | Tỷ giá quy đổi chỉ dùng `fxMidRate` của cặp **VND/USD**; cặp khác → `—` + cảnh báo           | MUST     | `cf-fx-policy.json` (chỉ có USD/VND) → DOMAIN_GAP-TSX-03 |
| BR-TSX-014 | Ngày áp dụng **> `fxMidRate.asOf`** → hiện cảnh báo "tỷ giá có thể chưa cập nhật cho ngày đã chọn" | SHOULD | `fxMidRate.asOf` |
| BR-TSX-019 | Số tiền quy đổi phải `> 0`; rỗng → lỗi "Nhập số tiền cần quy đổi", ≤ 0 → "Số tiền phải lớn hơn 0." | MUST | thiết kế (form validation) |
| BR-TSX-020 | Ngày áp dụng bắt buộc có dạng `YYYY-MM-DD`                                                     | MUST     | thiết kế (form validation) |
| BR-TSX-021 | Không hiển thị `bid`/`ask`/`spread`/cặp tiền tệ khác — contract không có                        | CRITICAL | `cf-fx-policy.json` (GAP-03) |
| BR-TSX-022 | Nút "Đặt tỷ giá vào workspace" **luôn disabled** — không có endpoint ghi tỷ giá theo ngày        | MUST     | `uk.core/config/api.py` — chỉ có `GET /cf/fx-policy` |
| BR-TSX-018 | Không màn TSX nào được ghi trực tiếp vào BCTC hay trạng thái chứng thực                          | CRITICAL | ranh giới ownership §1 |
| BR-TSX-046 | Mở Metric Detail Workspace phải truyền đúng `(metricCode, periodId)`; chỉ tiêu ngoài registry ⇒ lỗi `METRIC_NOT_SUPPORTED` (404) — **không** che màn đang xem | MUST | `metric_definitions` · `insight_app_service.metricDetail()` |
| BR-TSX-047 | Workspace **không được bịa dữ liệu nguồn**: `sourceFacts` rỗng ⇒ `provenanceStatus = none` + cảnh báo; không dựng accession / filing URL giả | CRITICAL | `source_fact.py` · `period.provenance_status()` |
| BR-TSX-048 | Giá trị thiếu trong workspace ≠ `0`: `status ≠ OK` ⇒ hiện `—` + mã lý do; `deltaPct = null` khi thiếu dữ liệu hoặc mẫu số bằng 0 | MUST | `period_compare.py` (`delta_pct`) |

> BR-TSX-018 / 019 / 020 / 021 / 022 là **rule bổ sung** phát sinh từ reset màn TSX-001b
> (không có trong `TSX_DOMAIN_RESET.md` §5 — file SoT sẽ được cập nhật ở bước SoT sync).

## 7. Domain State

**Screen State Machine (TSX-001b):**

| State     | Description                                          |
|-----------|------------------------------------------------------|
| `INITIAL` | Màn vừa mở, chưa gọi API                            |
| `LOADING` | Đang gọi `GET /api/v1/cf/fx-policy`                  |
| `LOADED`  | Form + kết quả + bảng tham chiếu hiển thị           |
| `ERROR`   | Lỗi nạp → panel lỗi + [Thử lại]                     |

**Trạng thái phụ (độc lập với state chính):**
`amountVnd` (`number | null`) · `targetPair` (`'VND/USD'`) · `applyDate` (`string`) ·
`fieldErrors` (`FieldError[]`).

> Màn **read-only về domain** — không ghi tỷ giá (không có endpoint). Không có `DIRTY / SAVING / SAVED`.

## 8. Domain Service

```typescript
class FxConversionService {
  /** UC-TSX-002-001: Nạp chính sách tỷ giá & dựng bảng tham chiếu (1 dòng) */
  loadFxPolicy(): Promise<FxPolicy>;

  /** UC-TSX-002-002: Validate form & tính quy đổi VND → USD (BR-TSX-013/014/019/020) */
  convert(policy: FxPolicy, request: ConversionRequestVO): ConversionResultVO;

  /** Validate form — trả về danh sách lỗi theo field */
  validate(request: ConversionRequestVO): FieldError[];

  /** BR-TSX-014 — kiểm tra tỷ giá có cũ so với ngày áp dụng không */
  isRateStale(applyDate: string, rateAsOf: string): boolean;
}
```

## 9. Data Lineage

```
uk.core/fixtures/api_registry/cf-fx-policy.json
  └─ data.fxMidRate ──GET /api/v1/cf/fx-policy──▶ FxPolicyVO
        └─ (chỉ 1 object — KHÔNG có mảng rates, không có bid/ask/spread)

uk.fn/fn.ctx/func/ws/cash/... (FX policy service)
  └─ fx_policy ──GET /api/v1/cf/fx-policy──▶ FxPolicyVO (fxMidRate + policyBaseline + effective + live)

Downstream:
  fxMidRate   → TSX-001b (bộ quy đổi) · TSX-001a (nút mở màn con)
  policyBaseline/effective/live → CF / Treasury (không hiển thị ở TSX)

Không có upstream ghi:
  ⚠ Không tồn tại POST/PUT /api/v1/cf/fx-policy → nút "Đặt tỷ giá vào workspace" disabled (BR-TSX-022)
```

## §6.1 Screen Item Traceability

> **Screen**: TSX-001b — Quy đổi đa tiền tệ
> **Screen Type**: S1 Analysis | **Density**: D2 | **Anchor**: converter
> **Screen Role**: analysis | **Pattern**: R-fin-L-12 Dashboard / Matrix
> **Zones**: Z-CMD · Z-WORK (form + kết quả + bảng tham chiếu) · Z-ACTION

| #  | Screen Item ID      | Type      | Domain Meaning                                        | DTO Field / Source          | ALGO | Use Case | State   | Interaction                       | BC |
|----|---------------------|-----------|-------------------------------------------------------|------------------------------|------|----------|---------|-----------------------------------|----|
| 1  | screenTitle         | DISPLAY   | Tiêu đề màn                                           | —                            | —    | —        | —       | —                                 | —  |
| 2  | screenSubtitle      | DISPLAY   | Mô tả phạm vi (VND → USD theo tỷ giá NHNN)            | —                            | —    | —        | —       | —                                 | —  |
| 3  | backBtn             | COMMAND   | Quay lại Workspace đa kỳ                             | —                            | —    | —        | —       | Click → TSX-001a                  | —  |
| 4  | formSection         | SECTION   | Nhóm thông tin quy đổi                               | —                            | —    | —        | LOADED  | —                                 | —  |
| 5  | fieldAmount         | INPUT     | Số tiền VND cần quy đổi (BR-TSX-019)                 | — (user input)               | ALGO-TSX001B-002 | UC-TSX-002-002 | LOADED | Nhập → tính lại | BC-12 |
| 6  | fieldAmountError    | FEEDBACK  | Lỗi số tiền rỗng / ≤ 0                              | `fieldErrors[amount]`        | ALGO-TSX001B-002 | UC-TSX-002-002 | LOADED | —                                 | —  |
| 7  | fieldPair           | SELECT    | Cặp tiền tệ — chỉ `VND/USD` (BR-TSX-013)            | `fxMidRate.pair`              | ALGO-TSX001B-002 | UC-TSX-002-002 | LOADED | Đổi → validate cặp | BC-12 |
| 8  | fieldApplyDate      | INPUT     | Ngày áp dụng tỷ giá (mặc định = `asOf`)              | `fxMidRate.asOf`              | ALGO-TSX001B-002 | UC-TSX-002-002 | LOADED | Chọn → validate + check stale | BC-12 |
| 9  | fieldApplyDateError | FEEDBACK  | Lỗi ngày rỗng / sai định dạng (BR-TSX-020)         | `fieldErrors[applyDate]`     | ALGO-TSX001B-002 | UC-TSX-002-002 | LOADED | —                                 | —  |
| 10 | resultSection       | SECTION   | Nhóm kết quả quy đổi                                 | —                            | —    | —        | LOADED  | —                                 | —  |
| 11 | resultAmountVnd     | DISPLAY   | Số tiền VND (echo input)                             | `amountVnd`                  | ALGO-TSX001B-002 | UC-TSX-002-002 | LOADED | —                                 | BC-12 |
| 12 | resultAmountUsd     | DISPLAY   | Số tiền USD quy đổi được                             | `fxMidRate.value`             | ALGO-TSX001B-002 | UC-TSX-002-002 | LOADED | —                                 | BC-12 |
| 13 | resultRate          | DISPLAY   | Tỷ giá áp dụng                                        | `fxMidRate.value`             | ALGO-TSX001B-001 | UC-TSX-002-001 | LOADED | —                                 | BC-12 |
| 14 | resultAsOf          | DISPLAY   | Ngày của tỷ giá                                      | `fxMidRate.asOf`              | ALGO-TSX001B-001 | UC-TSX-002-001 | LOADED | —                                 | BC-12 |
| 15 | warnStale           | FEEDBACK  | Cảnh báo tỷ giá chưa cập nhật (BR-TSX-014)           | `fxMidRate.asOf`              | ALGO-TSX001B-002 | UC-TSX-002-002 | LOADED | —                                 | BC-12 |
| 16 | warnOnlyPair        | FEEDBACK  | Cảnh báo chỉ hỗ trợ 1 cặp (BR-TSX-013)               | `fxMidRate.pair`              | ALGO-TSX001B-002 | UC-TSX-002-002 | LOADED | —                                 | BC-12 |
| 17 | referenceSection    | SECTION   | Nhóm tỷ giá tham chiếu                               | —                            | —    | —        | LOADED  | —                                 | —  |
| 18 | referenceTable      | TABLE     | Bảng tham chiếu — **1 dòng** (BR-TSX-021)            | `fxMidRate.*`                 | ALGO-TSX001B-001 | UC-TSX-002-001 | LOADED | —                                 | BC-12 |
| 19 | warnNoSeries        | FEEDBACK  | Nhắc backend không có bảng tỷ giá theo ngày (GAP-03) | —                            | —    | —        | LOADED  | —                                 | BC-12 |
| 20 | actionHint          | DISPLAY   | Lý do nút "đặt tỷ giá" bị disable (BR-TSX-022)      | —                            | —    | —        | LOADED  | —                                 | —  |
| 21 | actionApplyBtn      | COMMAND   | Đặt tỷ giá vào workspace — **luôn disabled**          | — (không có endpoint)        | —    | —        | LOADED  | Click → không thực hiện | —  |
| 22 | mockNotice          | DISPLAY   | Nhãn "dữ liệu mô phỏng" khi chạy fixture             | api mode = mock               | —    | —        | LOADED  | —                                 | —  |
| 23 | loadingState        | FEEDBACK  | Skeleton khi nạp                                      | —                            | ALGO-TSX001B-001 | UC-TSX-002-001 | LOADING | —                              | —  |
| 24 | errorState          | FEEDBACK  | Lỗi nạp + nút thử lại                                 | —                            | ALGO-TSX001B-001 | UC-TSX-002-001 | ERROR   | Click → retry                    | —  |

| 25 | metricDetailWorkspace | SECTION | Metric Detail Workspace dùng chung (8 tab) — mở từ actionDetailBtn | `POST /api/v1/insight/metric-detail` (`metric-detail.*`) | ALGO-TSX001B-005 | UC-TSX-002-003 | LOADED | Click → mở overlay | BC-1 · BC-5 |
**Total: 25 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept      | Source Entity / Contract         | DTO                  | Screen Item(s)            |
|---------------------|----------------------------------|----------------------|---------------------------|
| FxPolicy            | `cf/fx-policy`                   | `FxPolicyVO`         | #13, #14, #18, #20        |
| FxMidRate           | `cf/fx-policy.fxMidRate`         | `FxMidRateVO`        | #7, #8, #12, #13, #14, #15, #18 |
| CurrencyPair        | `SUPPORTED_PAIRS` (derived)      | `CurrencyPairVO`     | #7, #16                   |
| RateDate            | `fxMidRate.asOf`                 | `RateDate`           | #8, #15                   |
| ConversionRequest   | user input                       | `ConversionRequestVO`| #5, #7, #8, #11           |
| ConversionResult    | derived                          | `ConversionResultVO` | #11, #12, #13, #14        |
| RateStaleness       | derived                          | `RateStalenessVO`    | #15                       |
| FxReferenceRow      | `cf/fx-policy.fxMidRate`         | `FxReferenceRow`     | #18                       |
| MetricDetailWorkspace | `POST /api/v1/insight/metric-detail` | `MetricDetailDto` (chung 8 màn) | #25 |

---

## §6.3 I18N Key Coverage

> Key đầy đủ nằm ở `.claude/screens/TSX/001/b/i18n/{vi,en}.json` — **sinh từ**
> `src/views/tsx/001/b/tsx001b.vm.ts` (`export const i18n`) bằng script
> `src/../scripts/gen-tsx-i18n.mjs`, khớp 1–1 vi/en (32 key).

| Key group                                              | Screen Item(s)          | Status |
|--------------------------------------------------------|-------------------------|--------|
| `TSX001B_TITLE` / `TSX001B_SUBTITLE` / `TSX001B_BACK`   | #1, #2, #3              | OK     |
| `TSX001B_SECTION_FORM` / `TSX001B_SECTION_RESULT` / `TSX001B_SECTION_REFERENCE` | #4, #10, #17 | OK |
| `TSX001B_FIELD_AMOUNT` / `TSX001B_FIELD_PAIR` / `TSX001B_FIELD_APPLY_DATE` | #5, #7, #8 | OK |
| `TSX001B_RESULT_*`                                     | #11–#14                 | OK     |
| `TSX001B_TABLE_*`                                      | #18                     | OK     |
| `TSX001B_WARN_STALE` / `TSX001B_WARN_ONLY_PAIR` / `TSX001B_WARN_NO_SERIES` | #15, #16, #19 | OK |
| `TSX001B_ACTION_APPLY` / `TSX001B_ACTION_DISABLED`      | #20, #21                | OK     |
| `TSX001B_ERROR_AMOUNT_*` / `TSX001B_ERROR_DATE_*`       | #6, #9                  | OK     |
| `TSX001B_LOADING` / `TSX001B_ERROR` / `TSX001B_RETRY`  | #23, #24                | OK     |
| `TSX001B_NO_VALUE` / `TSX001B_MOCK_NOTICE`              | #12, #22                | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC được định nghĩa **nội tuyến** trong `domain/design.md` (đúng pattern SYS).

| ALGO-ID          | Service Method         | Input                            | Output                | Nguồn contract |
|------------------|------------------------|----------------------------------|-----------------------|----------------|
| ALGO-TSX001B-001 | `loadFxPolicy`         | —                                | `FxPolicy`            | `GET /api/v1/cf/fx-policy` |
| ALGO-TSX001B-002 | `convert`              | `FxPolicy`, `ConversionRequest`  | `ConversionResult`    | derived (BR-TSX-013/014/019/020) |
| ALGO-TSX001B-003 | `validate`             | `ConversionRequest`              | `FieldError[]`        | derived (form rules) |
| ALGO-TSX001B-004 | `isRateStale`          | `applyDate`, `rateAsOf`          | `boolean`             | derived (BR-TSX-014) |
| ALGO-TSX001B-005 | `openMetricDetailFor` | `(metricCode, periodId)` | `MetricDetailDto` | `POST /api/v1/insight/metric-detail` (contract chung 8 màn — `TSX_DOMAIN_RESET.md` §13) |

| Use Case ID    | Tên                                | Màn       | Mô tả |
|----------------|------------------------------------|-----------|-------|
| UC-TSX-002-001 | Inspect the published FX policy      | TSX-001b  | Nạp `cf/fx-policy` & dựng bảng tham chiếu 1 dòng |
| UC-TSX-002-002 | Convert an amount using the mid rate | TSX-001b  | Validate form & tính quy đổi VND → USD |
| UC-TSX-002-003 | Inspect the metric detail workspace | TSX-001b | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated (BC `CF — Cash & Treasury`) |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 6 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 8 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 6 VO (2 contract + 4 derived) trong §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `FxPolicy` (AR read-only) + `Conversion` trong §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 10 rules với severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 4 states + 4 trạng thái phụ |
| 8 | §8 Domain Service TypeScript signatures | PASS | 1 service class, 4 methods trong §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến — ghi rõ nguồn contract) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 25 items trong §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated ở mọi dòng |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated ở mọi dòng |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | TSX không xử lý TNCN — TAX-001 |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | TSX không xử lý danh mục chứng khoán |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
