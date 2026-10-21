# TSX-001a — Entity Design

**Screen:** TSX-001a — Workspace đa kỳ (entry point của nhóm TSX)
**Bounded Context:** TSX — Time Series Analytics (Core · Analysis Service)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.fn/fn.ctx/func/app/insight/insight_app_service.py` ·
`uk.fn/fn.ctx/func/ws/formula/formula_web_service.py` · `uk.core/fixtures/api_registry/sys-period.json`

---

## Value Objects

### InsightPeriodStatusVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required, `YYYY-Qn` \| `YYYY-MM` \| `YYYY` | Mã kỳ | `periods[].periodId` |
| readiness | string | `'Trống'` \| `'Đủ'` \| `'Thiếu'` | Mức sẵn sàng dữ liệu | `periods[].readiness` |
| certStatus | string | `'Đã chốt'` \| `'Nháp'` \| `'Mở lại'` | Trạng thái chứng thực | `periods[].certStatus` |
| dupontReady | boolean | — | Có pack DuPont hay không | `periods[].dupontReady` |
| certifiedBy | string \| null | — | Người chứng thực | `periods[].certifiedBy` |
| certifiedAt | string \| null | ISO 8601 | Thời điểm chứng thực | `periods[].certifiedAt` |

### MetricSeriesVO (3 pack — shape khác nhau)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required | Mã kỳ | `pack[].periodId` |
| missing | boolean | `true` ⇒ mọi số đo = `null` (BR-TSX-004) | Kỳ thiếu pack | `pack[].missing` |
| certStatus | string | — | Trạng thái chứng thực | `pack[].certStatus` |

**Field theo từng pack:**

| Pack | Field | Unit native | `scale` khi hiển thị | Ghi chú |
|------|-------|-------------|----------------------|---------|
| `dupont` | `profitMargin` | phân số | ×100 → `%` | — |
| `dupont` | `assetTurnover` | hệ số | ×1 → `×` | — |
| `dupont` | `equityMultiplier` | hệ số | ×1 → `×` | — |
| `dupont` | `roe` | phân số | ×100 → `%` | `#30` trả thẳng tích, **không** nhân 100 ở backend (`native/ratios.py:83`) |
| `roic` | `nopat` | VND | ×1 | — |
| `roic` | `investedCapital` | VND | ×1 | — |
| `roic` | `roicPct` | **%** | ×1 | backend đã nhân 100 (`insight_app_service.py:586`) |
| `roic` | `spreadPct` | **%** | ×1 | như trên |
| `roic` | `waccPct` | **%** | ×1 | như trên |
| `roic` | `eva` | VND | ×1 | — |
| `zscore` | `x1`…`x5` | phân số | ×1 | `x5` **không** tham gia công thức (`insight_app_service.py:518`) |
| `zscore` | `z` | số thập phân | ×1 | `z = 6.56·x1 + 3.26·x2 + 6.72·x3 + 1.05·x4` |
| `zscore` | `vung` | `'An toàn'` \| `'Cảnh báo'` \| `'Nguy hiểm'` | — | ngưỡng 2.9 / 1.1 |

### MetricDefinitionVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | number | required | Id registry | `catalog.metrics[].id` |
| code | string | required, dạng `#n` | Mã chỉ tiêu | `catalog.metrics[].code` |
| name | string | required | Tên chỉ tiêu | `catalog.metrics[].name` |
| group | string | required | Nhóm chỉ tiêu | `catalog.metrics[].group` |
| phase | string | required | Phase triển khai | `catalog.metrics[].phase` |
| status | string | `'active'` \| `'frozen'` \| `'draft'` (BR-TSX-001/002) | Trạng thái chỉ tiêu | `catalog.metrics[].status` |
| version | string | required | Phiên bản công thức | `catalog.metrics[].version` |
| feeds | string[] \| undefined | — | Decision pack dùng chỉ tiêu này | `catalog.metrics[].feeds` |

### PeriodSpineVO (dùng chung SYS-105)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required | Kỳ hiện hành — **thuộc SYS-105**, TSX không ghi | `periodId` |
| periodLabel | string | required | Nhãn kỳ hiện hành | `periodLabel` |
| asOf | string | ISO date | Ngày hiệu lực | `asOf` |
| grain | string | `'M'` \| `'Q'` \| `'Y'` (BR-TSX-011) | Đơn vị thời gian gốc | `grain` |
| compareSpan | string | `'qoq'` \| `'yoy'` \| `'none'` (BR-TSX-011) | Kỳ so sánh mặc định | `compareSpan` |
| dataStatus | string | chỉ `'has_bctc'` (GAP-08) | Trạng thái dữ liệu | `dataStatus` |
| availablePeriods | string[] | required | Danh sách kỳ khả dụng (4 kỳ) | `availablePeriods` |

### ExplainCardVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| formulaCode | string | required, trong {`30`,`234`,`233`,`141`,`11`,`12`} | Mã công thức | `formulaCode` |
| title | string | required | Tên chỉ tiêu | `title` |
| decisionLine | string | required | Câu quyết định | `decisionLine` |
| formula | string | required | Biểu thức công thức | `formula` |
| inputs | `{code,label,value}[]` | value có thể `null` | Đầu vào | `inputs` |
| note | string | required | Ghi chú lineage | `note` |
| stubApp | boolean | `true` ⇒ hiện badge "số liệu mô phỏng" (BR-TSX-017) | Cờ stub | `stubApp` |

### MetricScaleVO — **derived**, không có trong contract

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| code | string | required | Mã dòng | `TSX_ROW_DEFS` |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| scale | number | `100` cho phân số · `1` cho phần trăm sẵn có | Hệ số quy đổi | `TSX_ROW_DEFS` |

### Trường **không có trong contract** (không đưa vào màn)

`downloadUrl` · `fileSize` · `rowCount` (GAP-04) · `bid`/`ask`/`spread` (GAP-03) ·
`savedViewId` (GAP-01) · `chartSeriesId` (không có endpoint metric series tổng quát — GAP-07).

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

### MetricSeries

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodIds | string[] | required, sort theo trục thời gian | Trục kỳ đã lọc | derived |
| rows | MetricRow[] | required, 8 dòng cố định | Các dòng chỉ tiêu | derived |

### MetricRow

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| code | string | required | Mã dòng | `TSX_ROW_DEFS` |
| label | string | required | Nhãn đã dịch | i18n |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị | `TSX_ROW_DEFS` |
| scale | number | `> 0` | Hệ số quy đổi thang đo | `TSX_ROW_DEFS` |
| values | (number \| null)[] | cùng độ dài `periodIds` | Giá trị theo kỳ | 3 pack `insight/*` |
| latest | number \| null | `null` nếu không kỳ nào có dữ liệu | Cột cuối có dữ liệu | derived |
| deltaPct | number \| null | `null` nếu mẫu số = 0 hoặc thiếu (BR-TSX-006) | Δ% kỳ trước | derived |
| explainCode | string | `''` nếu chưa có thẻ | Mã công thức để mở thẻ Explain | `TSX_ROW_DEFS` |

**Invariants**
- `values.length === periodIds.length` — mọi dòng phải cùng độ dài với trục kỳ.
- `values[i] === null` ⟺ pack của kỳ `i` thiếu → **không** quy đổi thành `0` (BR-TSX-004).
- `deltaPct` chỉ có giá trị khi mẫu số ≠ `0` và mẫu số tồn tại (BR-TSX-006).
- `deltaPct = (latest − prev) / |prev| × 100` — dấu theo mẫu số tuyệt đối.
- `explainCode` chỉ được gán cho mã có thẻ thật: `30 · 234 · 233 · 141` (GAP-05).
- `scale` phải khớp với đơn vị native của pack (xem bảng ở trên) — nếu không số hiện sai 100 lần.
- Kỳ `readiness = "Trống"` **không** được đưa vào `periodIds` (không có pack nào).

---

## DTOs (SPEC §7 — contract thật)

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `InsightRangeRequest` | `orgTaxId: string \| null`, `from: string \| null`, `to: string \| null` | `POST /api/v1/insight/{dupont,roic,zscore}` |
| `InsightPeriodsRequest` | `orgTaxId: string \| null` | `POST /api/v1/insight/periods` |
| `ExplainRequest` | `orgTaxId: string \| null`, `formulaCode: string`, `periodId: string \| null` | `POST /api/v1/insight/explain` |
| `MetricCatalogRequest` | `{}` | `POST /api/v1/formulas/catalog` |
| `MetricDetailRequest` | `orgTaxId: string \| null`, `metricCode: string`, `periodId: string \| null` | `POST /api/v1/insight/metric-detail` (workspace dùng chung) |

### Response DTO

| DTO | Fields | Source |
|---|---|---|
| `InsightPeriodStatusVO[]` | `periodId, readiness, certStatus, dupontReady, certifiedBy, certifiedAt` | `POST /api/v1/insight/periods` |
| `DupontPoint[]` | `periodId, missing, profitMargin, assetTurnover, equityMultiplier, roe, certStatus` | `POST /api/v1/insight/dupont` |
| `RoicPoint[]` | `periodId, missing, nopat, investedCapital, roicPct, spreadPct, eva, waccPct, certStatus` | `POST /api/v1/insight/roic` |
| `ZScorePoint[]` | `periodId, missing, x1..x5, z, vung, certStatus` | `POST /api/v1/insight/zscore` |
| `ExplainCardVO` | `formulaCode, title, decisionLine, formula, inputs[], note, stubApp` | `POST /api/v1/insight/explain` |
| `MetricCatalogVO` | `totalSlots, activeCount, metrics[], links` | `POST /api/v1/formulas/catalog` |
| `PeriodSpineVO` | `periodId, periodLabel, asOf, grain, compareSpan, dataStatus, availablePeriods[]` | `GET /api/v1/sys/period` |
| `MetricDetailDto` | `metric, periodId, value, displayValue, dataStatus, provenanceStatus, certStatus, source, history, comparisons, inputs, steps, sourceFacts, matrix, dependencies, consistency, model, warnings` | `POST /api/v1/insight/metric-detail` |
| `MetricDefinitionDto[]` | `code, label, pack, field, unit, scale, displayUnit, modelId, description` | `GET /api/v1/insight/metrics` (registry workspace) |

> ⚠ **Không có request DTO ghi** cho màn này — TSX-001a là **read-only** (BR-TSX-018).

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|---|---|---|
| `LOADING` | "Đang tải dữ liệu…" | 6 nguồn đang chạy song song |
| `ERROR` (load) | "Không tải được chuỗi chỉ tiêu" + [Thử lại] | 1 nguồn lỗi → màn dừng ở ERROR |
| `EMPTY` | "Chưa có kỳ dữ liệu trong dải đã chọn" | `visiblePeriods.length === 0` |
| ô thiếu pack | "Kỳ thiếu pack dữ liệu" | `missing = true` → `—` (BR-TSX-004) |
| ô không có giá trị | "—" | `null` → không phải `0` |
| chưa có thẻ Explain | "Chỉ số này chưa có thẻ giải thích trong InsightStore" | `explainCode = ''` (GAP-05) |
| lỗi thẻ Explain | "Không tải được thẻ giải thích" | `POST /explain` lỗi |
| dải kỳ đảo | "Không tải được chuỗi chỉ tiêu" | validate `from ≤ to` (BR-TSX-003) |
| catalog rỗng | "Chưa có chỉ tiêu khả dụng trong catalog" | không có metric `active` (BR-TSX-001) |

---

## Data Source

- **Chuỗi chỉ tiêu:** `POST /api/v1/insight/{periods,dupont,roic,zscore}` (3 pack) + `POST /api/v1/formulas/catalog`.
- **Trục kỳ:** `GET /api/v1/sys/period` (`availablePeriods`) — **hợp nhất** với `insight/periods` (GAP-09).
- **Thẻ Explain:** `POST /api/v1/insight/explain`.
- **BC Reference:** BC-3 (Time Spine) · BC-5 (Performance KPIs).
- **Consumed by:** TSX-002a · TSX-002b · TSX-003a (cùng nguồn, cùng thang đo) ·
  UID-002 (panel Explain) · HOM-001 (decision pack) · GOV-001 (đọc `certStatus`).
