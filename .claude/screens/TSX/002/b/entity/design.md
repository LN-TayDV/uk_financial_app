# TSX-002b — Entity Design

**Screen:** TSX-002b — Biến động theo kỳ
**Bounded Context:** TSX — Time Series Analytics (Core · Analysis Service)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.fn/fn.ctx/func/app/insight/insight_app_service.py` · `uk.core/fixtures/api_registry/sys-period.json`

---

## Value Objects

### InsightPeriodStatusVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodId | string | required | Mã kỳ | `periods[].periodId` |
| readiness | string | `'Trống'` \| `'Đủ'` \| `'Thiếu'` | Mức sẵn sàng dữ liệu | `periods[].readiness` |
| certStatus | string | `'Đã chốt'` \| `'Nháp'` \| `'Mở lại'` | Trạng thái chứng thực | `periods[].certStatus` |
| dupontReady | boolean | — | Có pack DuPont hay không | `periods[].dupontReady` |
| certifiedBy | string \| null | — | Người chứng thực | `periods[].certifiedBy` |
| certifiedAt | string \| null | ISO 8601 | Thời điểm chứng thực | `periods[].certifiedAt` |

### VarianceCellVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| deltaPct | number \| null | `null` khi không tính được (BR-TSX-006) | Δ% kỳ so kỳ trước | derived |
| missing | boolean | `true` ⇒ `deltaPct === null` | Kỳ hiện tại thiếu pack | `pack[].missing` |

**Điều kiện `deltaPct === null` (BR-TSX-006)**

| Điều kiện | Ví dụ |
|-----------|-------|
| `index === 0` (cột đầu) | Không có kỳ trước |
| `values[index] === null` | Kỳ hiện tại thiếu pack |
| `values[index − 1] === null` | Kỳ trước thiếu pack |
| `values[index − 1] === 0` | Mẫu số bằng 0 |

### VarianceRowVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required | Mã chỉ tiêu | `TSX_ROW_DEFS` |
| label | string | required | Nhãn đã dịch | `ROW_LABELS` trong VM |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| scale | number | `> 0` | Hệ số quy đổi thang đo | `TSX_ROW_DEFS` |
| cells | VarianceCellVO[] | cùng độ dài `periodIds` | Các ô Δ% | derived |

### NotableVarianceVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required | Mã chỉ tiêu | `TSX_ROW_DEFS` |
| label | string | required | Nhãn chỉ tiêu | `ROW_LABELS` trong VM |
| periodId | string | required | Kỳ của biến động | `periodId` |
| deltaPct | number | `≠ null` — đã lọc | Biến động | derived |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị của chỉ tiêu | `TSX_ROW_DEFS` |

### VarianceFormulaVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| expression | string | `'(v_t − v_{t−1}) ÷ |v_{t−1}|'` | Biểu thức | derived |
| denominatorRule | `'absolute'` | cố định | Mẫu số lấy trị tuyệt đối | BR-TSX-006 |
| nullOnZeroDenominator | `true` | cố định | Mẫu số 0 → không tính | BR-TSX-006 |
| nullOnMissingData | `true` | cố định | Thiếu dữ liệu → không tính | BR-TSX-004 |

### PeriodSpineVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodId | string | required | Kỳ hiện hành (SYS-105) | `periodId` |
| periodLabel | string | required | Nhãn kỳ | `periodLabel` |
| asOf | string | ISO date | Ngày hiệu lực | `asOf` |
| grain | string | `'M'` \| `'Q'` \| `'Y'` | Đơn vị thời gian gốc | `grain` |
| compareSpan | string | `'qoq'` \| `'yoy'` \| `'none'` | Kỳ so sánh mặc định | `compareSpan` |
| dataStatus | string | chỉ `'has_bctc'` | Trạng thái dữ liệu | `dataStatus` |
| availablePeriods | string[] | required | Danh sách kỳ khả dụng (4 kỳ) | `availablePeriods` |

### Trường **không có trong contract** (không đưa vào màn)

`varianceId` · `varianceSeriesId` · `percentileRank` · `peerBenchmark` ·
`savedViewId` (GAP-01) · `downloadUrl` / `fileSize` / `rowCount` (GAP-04).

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

## Entity (Aggregate Root — read-only projection)

### VarianceMatrix

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodIds | string[] | required, sort theo trục thời gian | Trục kỳ đã lọc | derived |
| rows | VarianceRowVO[] | required, đúng 8 dòng | Các dòng biến động | derived |
| highlights | NotableVarianceVO[] | ≤ 3 | Biến động nổi bật | derived |

**Invariants**
- Mọi dòng có `cells.length === periodIds.length`.
- `cells[0].deltaPct === null` — cột đầu không có kỳ trước để so.
- `cells[i].deltaPct === null` nếu `values[i] === null` **hoặc** `values[i−1] === null`
  **hoặc** `values[i−1] === 0` (BR-TSX-006).
- `deltaPct = (v_t − v_{t−1}) / |v_{t−1}| × 100` — dấu theo mẫu số tuyệt đối.
- Kỳ `missing = true` → `cells[i].missing = true` **và** `deltaPct = null`
  → kỳ kế tiếp cũng `null` (vì mẫu số là `null`).
- `highlights` xếp theo `|deltaPct|` giảm dần, tối đa 3 — dấu âm có thể đứng hạng 1 (BR-TSX-029).
- Kỳ `readiness = "Trống"` **không** được đưa vào `periodIds`.

### VarianceRow (projection của MetricRow)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required | Mã chỉ tiêu | `TSX_ROW_DEFS` |
| label | string | required | Nhãn đã dịch | `ROW_LABELS` trong VM |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| scale | number | `> 0` | Hệ số quy đổi thang đo | `TSX_ROW_DEFS` |
| cells | VarianceCellVO[] | cùng độ dài `periodIds` | Các ô Δ% | derived |

**Invariants**
- Thứ tự 8 dòng **cố định** — khớp TSX-001a · TSX-002a · TSX-003a.
- `scale` không ảnh hưởng tới Δ% (hằng số dương theo dòng) nhưng vẫn giữ để thống nhất với màn khác.

---

## DTOs (SPEC §7 — contract thật)

### Request DTO

| DTO | Fields | Usage |
|-----|--------|-------|
| `InsightRangeRequest` | `orgTaxId: string \| null`, `from: string \| null`, `to: string \| null` | `POST /api/v1/insight/{dupont,roic,zscore}` (gọi không dải) |
| `InsightPeriodsRequest` | `orgTaxId: string \| null` | `POST /api/v1/insight/periods` |
| `MetricDetailRequest` | `orgTaxId: string \| null`, `metricCode: string`, `periodId: string \| null` | `POST /api/v1/insight/metric-detail` (workspace dùng chung) |

### Response DTO

| DTO | Fields | Source |
|-----|--------|--------|
| `InsightPeriodStatus[]` | `periodId, readiness, certStatus, dupontReady, certifiedBy, certifiedAt` | `POST /api/v1/insight/periods` |
| `DupontPoint[]` | `periodId, missing, profitMargin, assetTurnover, equityMultiplier, roe, certStatus` | `POST /api/v1/insight/dupont` |
| `RoicPoint[]` | `periodId, missing, nopat, investedCapital, roicPct, spreadPct, eva, waccPct, certStatus` | `POST /api/v1/insight/roic` |
| `ZScorePoint[]` | `periodId, missing, x1..x5, z, vung, certStatus` | `POST /api/v1/insight/zscore` |
| `PeriodSpine` | `periodId, periodLabel, asOf, grain, compareSpan, dataStatus, availablePeriods` | `GET /api/v1/sys/period` |
| `MetricDetailDto` | `metric, periodId, value, displayValue, dataStatus, provenanceStatus, certStatus, source, history, comparisons, inputs, steps, sourceFacts, matrix, dependencies, consistency, model, warnings` | `POST /api/v1/insight/metric-detail` |
| `MetricDefinitionDto[]` | `code, label, pack, field, unit, scale, displayUnit, modelId, description` | `GET /api/v1/insight/metrics` (registry workspace) |

> ⚠ **Không có request DTO ghi** cho màn này — biến động là **derived**, TSX-002b là **read-only**
> (BR-TSX-018).

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|-------|-----------|----------------|
| `LOADING` | "Đang tải biến động…" | 5 nguồn đang chạy song song |
| `ERROR` | "Không tải được dữ liệu biến động" + [Thử lại] | 1 nguồn lỗi → màn dừng ở ERROR |
| `EMPTY` | "Chưa có kỳ nào trong dải đã chọn" | `visiblePeriods.length === 0` |
| Cột đầu | "—" | Không có kỳ trước để so |
| Mẫu số 0 / thiếu | "—" | `deltaPct === null` (BR-TSX-006) — **không** phải `0%` |
| kỳ thiếu pack | "Kỳ thiếu pack dữ liệu" | `missing = true` (BR-TSX-004) |
| Chưa đủ dữ liệu nổi bật | "Chưa đủ dữ liệu để tính biến động nổi bật." | `highlights.length === 0` |
| Công thức | "Δ% kỳ t = (v_t − v_{t−1}) ÷ \|v_{t−1}\|. Mẫu số bằng 0 hoặc thiếu dữ liệu thì không tính." | BR-TSX-006 |
| Nguồn | "Nguồn: /api/v1/insight/dupont · roic · zscore (biến động tính tại UI)" | Biến động là derived |

---

## Data Source

- **Chuỗi chỉ tiêu:** `POST /api/v1/insight/{periods,dupont,roic,zscore}` + `GET /api/v1/sys/period`.
- **Δ%:** `deltaPctBetween()` trong `src/views/tsx/tsxSeries.ts` (BR-TSX-006).
- **Định nghĩa dòng:** `TSX_ROW_DEFS` trong `src/views/tsx/tsxSeries.ts`.
- **BC Reference:** BC-3 (Time Spine) · BC-5 (Performance KPIs).
- **Consumed by:** TSX-002a (điều hướng) · TSX-003a (so sánh kỳ) · HOM-001 (decision pack).
