# TSX-002a — Entity Design

**Screen:** TSX-002a — Ma trận chỉ tiêu × kỳ
**Bounded Context:** TSX — Time Series Analytics (Core · Analysis Service)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.fn/fn.ctx/func/app/insight/insight_app_service.py` · `uk.core/fixtures/api_registry/sys-period.json`

---

## Value Objects

### InsightPeriodStatusVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodId | string | required, `YYYY-Qn` \| `YYYY-MM` \| `YYYY` | Mã kỳ | `periods[].periodId` |
| readiness | string | `'Trống'` \| `'Đủ'` \| `'Thiếu'` | Mức sẵn sàng dữ liệu | `periods[].readiness` |
| certStatus | string | `'Đã chốt'` \| `'Nháp'` \| `'Mở lại'` | Trạng thái chứng thực | `periods[].certStatus` |
| dupontReady | boolean | — | Có pack DuPont hay không | `periods[].dupontReady` |
| certifiedBy | string \| null | — | Người chứng thực | `periods[].certifiedBy` |
| certifiedAt | string \| null | ISO 8601 | Thời điểm chứng thực | `periods[].certifiedAt` |
| dataStatus | `'real'` \| `'fixture'` \| `'partial'` \| `'empty'` | required | Trạng thái dữ liệu của kỳ (BR-TSX-039) | `periods[].dataStatus` |
| source | TsxSourceRefVO \| null | — | Nguồn của kỳ (BR-TSX-040) | `periods[].source` |

### TsxSourceRefVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| sourceId | string | required | Mã nguồn (`SEC_EDGAR_XBRL`) | `source.sourceId` |
| sourceLabel | string | required | Tên nguồn hiển thị | `source.sourceLabel` |
| taxonomy | string | — | Không phân loại (XBRL) | `source.taxonomy` |
| accountingStandard | string | — | Chuẩn kế toán (`US GAAP`) | `source.accountingStandard` |
| currency | string | — | Đơn vị tiền tệ (`USD`) | `source.currency` |
| periodGrain | string | `'Y'` \| `'Q'` \| `'M'` | Grain kỳ | `source.periodGrain` |
| periodEnd | string | ISO date | Ngày kết thúc kỳ báo cáo | `source.periodEnd` |
| fiscalYearLabel | string | — | Nhãn năm tài chính (`FY2024`) | `source.fiscalYearLabel` |
| filedAt | string \| null | ISO 8601 | Ngày công bố | `source.filedAt` |
| latestFiledAt | string \| null | ISO 8601 | Ngày công bố mới nhất | `source.latestFiledAt` |
| accessionNumbers | string[] | — | Số hồ sơ nộp | `source.accessionNumbers` |
| entityName | string | — | Tên doanh nghiệp (`Alphabet Inc.`) | `source.entityName` |
| cik | string | — | Mã CIK | `source.cik` |
| tagMap | Record<string, string> | — | Ánh xạ tag XBRL → chỉ tiêu | `source.tagMap` |
| valueBasis | string | — | Cơ sở giá trị (duration / instant) | `source.valueBasis` |

### MetricDetailVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| value | number \| null | `value` **bằng đúng** giá trị khoá phẳng (BR-TSX-043) | Giá trị native | `metrics[field].value` |
| status | `'OK'` \| `'NOT_APPLICABLE'` \| `'MISSING_INPUT'` \| `'ZERO_DENOMINATOR'` | required | Trạng thái tính | `metrics[field].status` |
| reason | string \| null | mã lý do ổn định (BR-TSX-042) | Lý do không có giá trị | `metrics[field].reason` |
| unit | `'ratio'` \| `'percent'` \| `'money'` \| `'score'` | required | Đơn vị native | `metrics[field].unit` |
| scale | number | `> 0` | Hệ số nhân **khi hiển thị** | `metrics[field].scale` |
| method | string \| null | — | Ghi chú phương pháp | `metrics[field].method` |

### ModelProvenanceVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| modelId | string | required | `DUPONT_3STEP` · `ROIC_DAMODARAN_2007` · `ALTMAN_Z_DOUBLE_PRIME_1995` | `provenance.modelId` |
| label | string | required | Nhãn mô hình | `provenance.label` |
| formula | string | required | Công thức dạng text | `provenance.formula` |
| source | string | required | Tài liệu gốc | `provenance.source` |
| scope | string | required | Phạm vi áp dụng | `provenance.scope` |
| limitations | string | required | Giới hạn diễn giải | `provenance.limitations` |

### MetricRowDefinitionVO — **derived** (`TSX_ROW_DEFS`)

| code | unit | scale | source | field | explainCode | Nhãn |
|------|------|-------|--------|-------|-------------|------|
| `#30.1` | `%` | **100** | `dupont` | `profitMargin` | `''` | Biên lợi nhuận ròng |
| `#30.2` | `x` | 1 | `dupont` | `assetTurnover` | `''` | Vòng quay tài sản |
| `#30.3` | `x` | 1 | `dupont` | `equityMultiplier` | `''` | Đòn bẩy tài chính |
| `#30` | `%` | **100** | `dupont` | `roe` | `30` | ROE |
| `#234` | `%` | 1 | `roic` | `roicPct` | `234` | ROIC |
| `#233` | `%` | 1 | `roic` | `spreadPct` | `233` | Spread ROIC−WACC |
| `#141` | `money` | 1 | `roic` | `eva` | `141` | EVA |
| `#257` | `score` | 1 | `zscore` | `z` | `''` | Altman Z″ |

> ⚠ `scale = 100` cho `#30.1` và `#30` vì `dupont.profitMargin` / `dupont.roe` là **phân số**.
> `#234` / `#233` có `scale = 1` vì `roic.roicPct` / `roic.spreadPct` **đã là %**.

### MatrixCellVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| value | number \| null | `null` = kỳ thiếu pack | Giá trị native (chưa scale) | 3 pack `insight/*` |
| level | `0` \| `1` \| `2` \| `3` | chuẩn hoá trong dòng | Mức tô | derived |
| missing | boolean | `true` ⇒ `value === null` | Kỳ thiếu pack | `pack[].missing` |
| status | MetricStatus | mặc định `'OK'` | Trạng thái tính của chỉ tiêu | `metrics[field].status` |
| reason | string \| null | mã lý do ổn định | Lý do ô rỗng (BR-TSX-042) | `metrics[field].reason` |
| dataStatus | `'real'` \| `'fixture'` \| `'partial'` \| `'empty'` | required | Trạng thái dữ liệu của kỳ | `periods[].dataStatus` |

### MetricMatrixRowVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required | Mã dòng | `TSX_ROW_DEFS` |
| label | string | required | Nhãn đã dịch | `ROW_LABELS` trong VM |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| cells | MatrixCellVO[] | cùng độ dài `periodIds` | Các ô theo kỳ | derived |
| modelLabel | string | required | Nhãn mô hình của dòng (BR-TSX-041) | `provenance.label` |
| pack | `'dupont'` \| `'roic'` \| `'zscore'` | required | Pack nguồn | `TSX_ROW_DEFS` |
| provenance | ModelProvenanceVO | required | Provenance của pack | `pack[].provenance` |

### HeatLegendVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| levels | `{level, label}[]` | đúng 4 mức 0–3 | Chú giải mức tô | derived |
| note | string | required | "Chuẩn hoá trong từng dòng — không so sánh chéo" | derived |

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

`heatmapScale` · `colorMap` · `metricSeriesId` · `savedViewId` (GAP-01) ·
`downloadUrl` / `fileSize` / `rowCount` (GAP-04).

### MetricDetailVO — **contract dùng chung 8 màn TSX** (`POST /api/v1/insight/metric-detail`)

> Nguồn chuẩn: `uk.fn/fn.ctx/func/dom/insight/metric_detail.py` (`MetricDetail.as_dict()`)
> · mô tả đầy đủ: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §13.2

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| metric | `{code, label, pack, field, unit, scale, displayUnit, modelId, description}` | required | Định danh chỉ tiêu | `metric_definitions` |
| periodId | string | required | Kỳ đang xem | `period` |
| value | `{value, status, reason, unit, scale, method}` | `status ≠ OK` ⇒ `reason` bắt buộc | Giá trị + trạng thái + lý do | `metric_result` |
| displayValue | number \| null | `= value.value × value.scale` | Giá trị đã nhân thang đo | derived |
| dataStatus | `'real' \| 'fixture' \| 'partial' \| 'empty'` | required | Trạng thái dữ liệu của kỳ | `period.data_status` |
| provenanceStatus | `'verified' \| 'partial' \| 'none'` | required | Mức độ truy vết được (BR-TSX-047) | `period.provenance_status` |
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
- `displayValue` **không** được tự tính lại ở UI từ `scale` khác — `scale` do Domain quyết định.
- `steps[].value` và `consistency[].actual` do Domain tính — UI chỉ hiển thị (không tính lại).

---

## Entity (Aggregate Root — read-only projection)

### MetricMatrix

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodIds | string[] | required, sort theo trục thời gian | Trục kỳ đã lọc | derived |
| rows | MetricMatrixRowVO[] | required, đúng 8 dòng | Các dòng chỉ tiêu | derived |
| certStatusByPeriod | Map<string, string> | required | Badge chứng thực mỗi cột | `insight/periods.certStatus` |
| dataStatusByPeriod | Map<string, DataStatus> | required | Badge trạng thái dữ liệu mỗi cột (BR-TSX-039) | `insight/periods.dataStatus` |
| periodSources | Map<string, TsxSourceRefVO \| null> | required | Nguồn của từng kỳ (BR-TSX-040) | `insight/periods.source` |
| packProvenance | Map<'dupont'\|'roic'\|'zscore', ModelProvenanceVO> | required | Provenance của 3 pack (BR-TSX-041) | `insight/*[].provenance` |

**Invariants**
- Mọi dòng có `cells.length === periodIds.length`.
- `cells[i].value === null` ⟺ pack của kỳ `i` thiếu → **không** quy đổi thành `0` (BR-TSX-004).
- Mức tô chuẩn hoá **theo từng dòng** (BR-TSX-026):
  `ratio = (v − min) / (max − min)`; `< 0.25` → 0 · `< 0.5` → 1 · `< 0.75` → 2 · `≥ 0.75` → 3.
- `span === 0` (dòng không biến thiên) → **mọi** ô mức 2 (BR-TSX-027).
- Kỳ `readiness = "Trống"` **không** được đưa vào `periodIds`.
- `scale` phải khớp đơn vị native của pack — nếu không số hiện sai 100 lần.
- `metrics[x].value` **bằng đúng** giá trị khoá phẳng; `scale` chỉ là hệ số nhân khi hiển thị (BR-TSX-043).
- Ô không có giá trị phải có `status ≠ OK` **và** `reason` mã ổn định (BR-TSX-042) — không dùng `0`.
- Vùng Altman chỉ tra bằng mã `SAFE`/`GREY`/`DISTRESS`/`UNDEFINED` (BR-TSX-045).

### MetricRowDefinition (Entity — cấu hình dòng, dùng chung 4 màn)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required, unique | Mã chỉ tiêu | `TSX_ROW_DEFS` |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| scale | number | `> 0` | Hệ số quy đổi thang đo | `TSX_ROW_DEFS` |
| source | `'dupont'` \| `'roic'` \| `'zscore'` | required | Pack nguồn | `TSX_ROW_DEFS` |
| field | string | required | Tên field trong pack | `TSX_ROW_DEFS` |
| explainCode | string | `''` nếu chưa có thẻ | Mã công thức cho thẻ Explain | `TSX_ROW_DEFS` |

**Invariants**
- Thứ tự 8 dòng **cố định** cho TSX-001a · TSX-002a · TSX-002b · TSX-003a.
- `code` duy nhất trong danh sách.
- `explainCode` chỉ gán cho mã có thẻ thật: `30 · 234 · 233 · 141` (GAP-05).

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
| `InsightPeriodStatus[]` | `periodId, readiness, certStatus, dupontReady, certifiedBy, certifiedAt, dataStatus, source` | `POST /api/v1/insight/periods` |
| `DupontPoint[]` | `periodId, missing, profitMargin, assetTurnover, equityMultiplier, roe, certStatus, metrics, provenance, dataStatus, source` | `POST /api/v1/insight/dupont` |
| `RoicPoint[]` | `periodId, missing, nopat, investedCapital, roicPct, spreadPct, eva, waccPct, certStatus, metrics, provenance, dataStatus, source` | `POST /api/v1/insight/roic` |
| `ZScorePoint[]` | `periodId, missing, x1..x5, z, vung, zone, certStatus, metrics, provenance, dataStatus, source` | `POST /api/v1/insight/zscore` |
| `PeriodSpine` | `periodId, periodLabel, asOf, grain, compareSpan, dataStatus, availablePeriods` | `GET /api/v1/sys/period` |
| `SourceDescriptor[]` | `sourceId, sourceLabel, taxonomy, accountingStandard, currency, periodGrain, …` | `GET /api/v1/insight/sources` |
| `MetricDetailDto` | `metric, periodId, value, displayValue, dataStatus, provenanceStatus, certStatus, source, history, comparisons, inputs, steps, sourceFacts, matrix, dependencies, consistency, model, warnings` | `POST /api/v1/insight/metric-detail` |
| `MetricDefinitionDto[]` | `code, label, pack, field, unit, scale, displayUnit, modelId, description` | `GET /api/v1/insight/metrics` (registry workspace) |

> ⚠ **Không có request DTO ghi** cho màn này — TSX-002a là **read-only** (BR-TSX-018).
> `GET /api/v1/insight/sources` là **query read-only** (danh mục nguồn), không phải lệnh nạp dữ liệu.

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|-------|-----------|----------------|
| `LOADING` | "Đang tải ma trận…" | 5 nguồn đang chạy song song |
| `ERROR` | "Không tải được ma trận chỉ tiêu" + [Thử lại] | 1 nguồn lỗi → màn dừng ở ERROR |
| `EMPTY` | "Chưa có kỳ nào trong dải đã chọn" | `visiblePeriods.length === 0` |
| ô thiếu pack | "Kỳ thiếu pack dữ liệu" | `missing = true` → `—` (BR-TSX-004) |
| ô không có giá trị | "—" | `null` → không phải `0` |
| kỳ chưa chứng thực | "Nháp" | `certStatus ≠ "Đã chốt"` (BR-TSX-005) |
| kỳ đã chứng thực | "Đã chốt" | `certStatus = "Đã chốt"` |
| dữ liệu thật | "Dữ liệu thật" + nguồn/ngày công bố/chuẩn kế toán/đơn vị | `dataStatus = "real"` (BR-TSX-039/040) |
| dữ liệu mô phỏng | "Số liệu là dữ liệu mô phỏng nội bộ — không phải số liệu thật" | `dataStatus = "fixture"` (BR-TSX-039) |
| thiếu pack ở một kỳ | "Thiếu pack dữ liệu" | `dataStatus = "partial"` (BR-TSX-039) |
| kỳ chưa có dữ liệu | "Chưa có dữ liệu" | `dataStatus = "empty"` (BR-TSX-039) |
| ô không có giá trị | "—" + lý do cụ thể | `metrics[x].status ≠ OK` → `reason` (BR-TSX-042) |
| workspace: chỉ tiêu ngoài registry | "Chỉ tiêu này chưa có workspace chi tiết" | `METRIC_NOT_SUPPORTED` (BR-TSX-046) |
| workspace: kỳ không có dữ liệu | "Kỳ này không có dữ liệu" | `NO_DATA` (BR-TSX-046) |
| workspace: không có dòng số liệu gốc | "Kỳ này không giữ dòng số liệu gốc — không hiển thị filing" | `sourceFacts = []` → `provenanceStatus = "none"` (BR-TSX-047) |

---

## Data Source

- **Ma trận:** `POST /api/v1/insight/{periods,dupont,roic,zscore}` (3 pack).
- **Danh mục nguồn:** `GET /api/v1/insight/sources` — read-only, dùng cho section "Nguồn của kỳ".
- **Metric Detail Workspace:** `POST /api/v1/insight/metric-detail` + `GET /api/v1/insight/metrics` —
  hợp đồng dùng chung 8 màn TSX (`TSX_DOMAIN_RESET.md` §13); component
  `src/components/tsx/MetricDetailWorkspace.vue`, state `src/views/tsx/tsxMetricDetailState.ts`.
- **Trục kỳ:** `GET /api/v1/sys/period` — **hợp nhất** với `insight/periods` (GAP-09).
- **Định nghĩa dòng & thang đo:** `src/views/tsx/tsxSeries.ts` (`TSX_ROW_DEFS` · `buildTsxMetricRows`).
- **Provenance mô hình:** `uk.fn/fn.ctx/func/dom/insight/model_provenance.py` (`DUPONT_3STEP` · `ROIC_DAMODARAN_2007` · `ALTMAN_Z_DOUBLE_PRIME_1995`).
- **BC Reference:** BC-3 (Time Spine) · BC-5 (Performance KPIs) · BC-1 (Financials — nguồn dữ liệu).
- **Consumed by:** TSX-002b (biến động) · TSX-003a (so sánh kỳ) · TSX-001a (bảng phẳng) · GOV-001 (`certStatus`).
