# TSX-001b — Entity Design

**Screen:** TSX-001b — Quy đổi đa tiền tệ
**Bounded Context:** CF — Cash & Treasury (Core · FX Policy Service)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.fn/fn.ctx/func/ws/cash/…` · `uk.core/fixtures/api_registry/cf-fx-policy.json`

---

## Value Objects

### FxMidRateVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| value | number | `> 0` để tính được USD | Tỷ giá trung tâm (VND cho 1 USD) | `fxMidRate.value` |
| pair | string | `'USD/VND'` | Cặp tiền tệ | `fxMidRate.pair` |
| sourceClass | string | `'A'` \| `'B'` \| `'C'` \| `'D'` | Lớp nguồn | `fxMidRate.sourceClass` |
| source | string | required | Mô tả nguồn | `fxMidRate.source` |
| how | string | required | Cách lấy tỷ giá | `fxMidRate.how` |
| asOf | string | ISO date `YYYY-MM-DD` | Ngày hiệu lực | `fxMidRate.asOf` |
| quality | string | required | Chất lượng nguồn (`official-ref`) | `fxMidRate.quality` |

### FxPolicyVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| fxMidRate | FxMidRateVO | required | Tỷ giá trung tâm duy nhất | `fxMidRate` |
| policyBaseline | object | required | Chính sách hedge gốc | `policyBaseline` |
| effective | object | required | Chính sách hedge hiệu lực | `effective` |
| live | object | required | Phơi nhiễm ngoại hối hiện tại | `live` |

### ConversionRequestVO — **derived** (không có trong contract)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| amountVnd | number \| null | `null` hoặc `> 0` | Số tiền VND | user input |
| pair | string | ∈ `SUPPORTED_PAIRS` | Cặp tiền tệ | user input |
| applyDate | string | `^\d{4}-\d{2}-\d{2}$` | Ngày áp dụng | user input |

### ConversionResultVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| amountVnd | number \| null | `null` nếu chưa nhập | Số tiền VND | derived |
| amountUsd | number \| null | `null` nếu rate ≤ 0 hoặc amount lỗi | Số tiền USD | derived |
| rate | number \| null | `null` nếu chưa nạp được policy | Tỷ giá áp dụng | `fxMidRate.value` |
| rateDate | string \| null | — | Ngày của tỷ giá | `fxMidRate.asOf` |
| isStale | boolean | — | Ngày áp dụng > `rateDate` | derived |

### CurrencyPairVO — **derived**, ràng buộc theo contract

| Value | Direction | Support |
|-------|-----------|---------|
| `'VND/USD'` | VND → USD | ✅ (BR-TSX-013) |

### RateStalenessVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| applyDate | string | ISO date | Ngày người dùng chọn | user input |
| rateAsOf | string | ISO date | Ngày tỷ giá | `fxMidRate.asOf` |
| isStale | boolean | `applyDate > rateAsOf` | Tỷ giá có thể chưa cập nhật | derived |

### Trường **không có trong contract** (không đưa vào màn)

`bid` · `ask` · `spread` · `rates[]` · `history` · `rateSeries` · `buyRate` · `sellRate` ·
`updatedAt` · `applyToWorkspace` (không có endpoint ghi — BR-TSX-022).

---

### MetricDetailVO — **contract dùng chung 8 màn TSX** (`POST /api/v1/insight/metric-detail`)

> Nguồn chuẩn: `uk.fn/fn.ctx/func/dom/insight/metric_detail.py` (`MetricDetail.as_dict()`)
> · mô tả đầy đủ: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §13.2
> · bản chi tiết đầy đủ: `.claude/screens/TSX/002/a/entity/design.md`.

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| metric | `{code, label, pack, field, unit, scale, displayUnit, modelId, description}` | required | Định danh chỉ tiêu | `metric_definitions` |
| periodId | string | required | Kỳ đang xem | `period` |
| value | `{value, status, reason, unit, scale, method}` | `status ≠ OK` ⇒ `reason` bắt buộc | Giá trị + trạng thái + lý do | `metric_result` |
| displayValue | number \| null | `= value.value × value.scale` | Giá trị đã nhân thang đo | derived |
| dataStatus | `'real'` \| `'fixture'` \| `'partial'` \| `'empty'` | required | Trạng thái dữ liệu của kỳ | `period.data_status` |
| provenanceStatus | `'verified'` \| `'partial'` \| `'none'` | required | Mức độ truy vết được (BR-TSX-047) | `period.provenance_status` |
| certStatus | string | required | Trạng thái chứng thực của kỳ | `insight/periods.certStatus` |
| source | TsxSourceRefVO \| null | required | Nguồn của kỳ | `insight/periods.source` |
| history | `{periodId, value, status, reason, unit, scale, dataStatus, grain}[]` | required | Chuỗi lịch sử cùng grain | `metric_detail.build_history` |
| comparisons | `{kind: 'PREVIOUS' \| 'YOY', value, delta, deltaPct, status, reason}[]` | `deltaPct = null` khi mẫu số 0/thiếu | So sánh cùng grain | `period_compare` |
| inputs | `{code, label, role, unit, value, sourceTag, accession, derived}[]` | required | Dòng đầu vào | `metric_definitions` |
| steps | `{expression, value, unit, scale}[]` | required | Bước tính — **Domain tính sẵn**, UI không tính lại | `metric_detail.build_steps` |
| sourceFacts | `{tag, unit, value, accession, filed, filingUrl, derived}[]` | **có thể rỗng** | Dòng số liệu GỐC | `source_fact` |
| matrix | `{columns[], rows[], cells[]}` | required | Chỉ tiêu × kỳ rút gọn | `metric_detail.build_matrix` |
| dependencies | `{dependsOn[], dependents[]}` | DAG — không vòng | Quan hệ phụ thuộc | `metric_definitions.dependency_graph` |
| consistency | `{checkId, label, status: 'PASS'\|'FAIL'\|'SKIPPED', expected, actual}[]` | required | Kiểm chứng nội tại | `metric_detail.build_consistency` |
| model | ModelProvenanceVO | required | Mô hình · công thức · tài liệu gốc · giới hạn | `model_provenance` |
| warnings | string[] | required | Cảnh báo (VD: kỳ không giữ dòng số liệu gốc) | `insight_app_service._detailWarnings` |

**Invariants**
- `value.status ≠ OK` ⇒ `displayValue = null` và bắt buộc có `reason` mã ổn định (BR-TSX-048).
- `sourceFacts` rỗng ⇒ `provenanceStatus = "none"` + có `warning`; **không** dựng accession/URL giả (BR-TSX-047).
- `dataStatus = "real"` **chỉ** khi có bằng chứng filing (`accessionNumbers` / `accession` / `facts[].accession`).
- So sánh chỉ trong **cùng grain**; khác grain ⇒ `status = NOT_COMPARABLE`.
- `deltaPct = (v_t − v_{t−1}) / |v_{t−1}| × 100`; mẫu số 0 hoặc thiếu ⇒ `null`.
- `steps[].value` và `consistency[].actual` do Domain tính — UI chỉ hiển thị.

---

## Entity (Aggregate Root — read-only)

### FxPolicy

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| fxMidRate | FxMidRateVO | required | Tỷ giá trung tâm duy nhất | `fxMidRate` |
| policyBaseline | FxBaselineVO | required | Chính sách hedge gốc (Treasury) | `policyBaseline` |
| effective | FxEffectiveVO | required | Chính sách hedge hiệu lực | `effective` |
| live | FxLiveVO | required | Phơi nhiễm hiện tại | `live` |

#### FxBaselineVO / FxEffectiveVO / FxLiveVO

| Field | Type | Description |
|-------|------|-------------|
| sourceClass | string | Lớp nguồn chính sách |
| source | string | Nguồn chính sách |
| tradeBandPct | number | Dao động cho phép (%) |
| unhedgedLimitUsd | number | Hạn mức phơi nhiễm USD chưa hedge |
| minHedgeRatioPct | number | Tỷ lệ hedge tối thiểu (%) |
| openExposureUsd | number | Phơi nhiễm đang mở (USD) — chỉ `live` |
| asOf | string | Ngày của trạng thái live |
| override | unknown | Ghi đè thủ công — chỉ `effective` |

> 3 nhóm này **không hiển thị** ở màn TSX-001b — thuộc phạm vi CF/Treasury.

**Invariants**
- `fxMidRate` **luôn** tồn tại → màn không có trạng thái "chưa có tỷ giá".
- `fxMidRate.value > 0` → nếu không, `convertedUsd = null` (không chia cho 0).
- `fxMidRate.pair === 'USD/VND'` → `SUPPORTED_PAIRS = ['VND/USD']` (BR-TSX-013).
- `fxMidRate.asOf` là **ngày duy nhất** có tỷ giá — mọi ngày khác dùng tỷ giá này kèm cảnh báo.
- Aggregate **read-only** — không có thao tác nào sửa trạng thái server-side.

### Conversion (Entity — thuần tính toán, không lưu trữ)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| request | ConversionRequestVO | required | Yêu cầu quy đổi | user input |
| result | ConversionResultVO | required | Kết quả quy đổi | derived |

**Invariants**
- `amountUsd = amountVnd / fxMidRate.value` — chiều đúng (VND ÷ VND-per-USD).
- `amountVnd ≤ 0` hoặc `null` → `amountUsd = null` (hiển thị `—`), **không** phải `0`.
- `applyDate` phải khớp `^\d{4}-\d{2}-\d{2}$` (BR-TSX-020).
- `applyDate > fxMidRate.asOf` → `isStale = true` (BR-TSX-014).
- Cặp ngoài `SUPPORTED_PAIRS` → `amountUsd = null` + cảnh báo (BR-TSX-013).
- Không có endpoint ghi → `canApplyRate === false` **vĩnh viễn** (BR-TSX-022).

---

## DTOs (SPEC §7 — contract thật)

### Request DTO

| DTO | Fields | Usage |
|-----|--------|-------|
| *(không có)* | — | `GET /api/v1/cf/fx-policy` — không có body |
| `MetricDetailRequest` | `orgTaxId: string \| null`, `metricCode: string`, `periodId: string \| null` | `POST /api/v1/insight/metric-detail` (workspace dùng chung) |

### Response DTO

| DTO | Fields | Source |
|-----|--------|--------|
| `FxPolicyVO` | `fxMidRate, policyBaseline, effective, live` | `GET /api/v1/cf/fx-policy` |
| `MetricDetailDto` | `metric, periodId, value, displayValue, dataStatus, provenanceStatus, certStatus, source, history, comparisons, inputs, steps, sourceFacts, matrix, dependencies, consistency, model, warnings` | `POST /api/v1/insight/metric-detail` |
| `MetricDefinitionDto[]` | `code, label, pack, field, unit, scale, displayUnit, modelId, description` | `GET /api/v1/insight/metrics` (registry workspace) |

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|-------|-----------|----------------|
| `LOADING` | "Đang tải tỷ giá…" | Đang gọi `cf/fx-policy` |
| `ERROR` | "Không tải được chính sách tỷ giá" + [Thử lại] | `GET` lỗi → màn dừng ở ERROR |
| amount rỗng | "Nhập số tiền cần quy đổi." | `amountVnd === null` (BR-TSX-019) |
| amount ≤ 0 | "Số tiền phải lớn hơn 0." | `amountVnd <= 0` (BR-TSX-019) |
| ngày rỗng | "Chọn ngày áp dụng." | `applyDate === ''` (BR-TSX-020) |
| ngày sai format | "Ngày áp dụng phải có dạng YYYY-MM-DD." | không khớp regex (BR-TSX-020) |
| tỷ giá stale | "Tỷ giá có thể chưa cập nhật cho ngày đã chọn." | `applyDate > asOf` (BR-TSX-014) |
| cặp không hỗ trợ | "Hiện backend chỉ công bố 1 cặp USD/VND — các cặp khác chưa được hỗ trợ." | `!isPairSupported` (BR-TSX-013) |
| không có bảng tỷ giá | "Chưa có bảng tỷ giá theo ngày trên backend, nên màn này chỉ dùng 1 tỷ giá tại thời điểm gần nhất." | GAP-03 — luôn hiện |
| không tính được | "—" (`TSX001B_NO_VALUE`) | `amountUsd === null` — **không** phải `0` |
| nút bị disable | "Chưa hỗ trợ đặt tỷ giá — backend chưa có endpoint ghi tỷ giá theo ngày." | BR-TSX-022 |
| mock | "Dữ liệu mô phỏng theo contract backend (fixture)." | api mode = mock |

---

## Data Source

- **Chính sách tỷ giá:** `GET /api/v1/cf/fx-policy` → `uk.core/fixtures/api_registry/cf-fx-policy.json`.
- **Không có upstream ghi** — không tồn tại `POST/PUT /api/v1/cf/fx-policy`.
- **BC Reference:** BC-12 (Risk Management) · BC-7 (Cost of Capital).
- **Consumed by:** TSX-001a (nút mở màn con) · TSX-002a (đơn vị VND của ma trận).
