# TSX-003a — Entity Design

**Screen:** TSX-003a — So sánh kỳ (YoY · TTM · CAGR)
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

### ComparisonCellVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| value | number \| null | `null` = không tính được — **không** phải `0` | Giá trị ô | derived |
| reason | string | `''` khi `value !== null` | Lý do không tính được (hiển thị trong `title`) | derived |

**Bảng lý do**

| Reason | Áp dụng cho | Rule |
|--------|-------------|------|
| `Kỳ không có dữ liệu` | base · compare · delta · yoy · ttm · cagr | BR-TSX-004 |
| `Không có kỳ cùng kỳ năm trước` | yoy | BR-TSX-007 |
| `TTM chỉ áp dụng cho chỉ tiêu dòng tiền` | ttm | BR-TSX-009 |
| `Chưa đủ 4 quý liên tiếp` | ttm | BR-TSX-009 |
| `Chưa đủ 2 kỳ để tính CAGR` | cagr | BR-TSX-008 |
| `Giá trị đầu kỳ bằng 0` | cagr | BR-TSX-008 |

### ComparisonRowVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required | Mã chỉ tiêu | `TSX_ROW_DEFS` |
| label | string | required | Nhãn đã dịch | `ROW_LABELS` trong VM |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| scale | number | `> 0` | Hệ số quy đổi thang đo | `TSX_ROW_DEFS` |
| base | ComparisonCellVO | required | Giá trị kỳ cơ sở | derived |
| compare | ComparisonCellVO | required | Giá trị kỳ so sánh | derived |
| delta | ComparisonCellVO | required | Δ% cơ sở/so sánh | derived (BR-TSX-006) |
| yoy | ComparisonCellVO | required | YoY | derived (BR-TSX-007) |
| ttm | ComparisonCellVO | required | TTM 4 quý | derived (BR-TSX-009) |
| cagr | ComparisonCellVO | required | CAGR toàn chuỗi | derived (BR-TSX-008) |

### PeriodSpineVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodId | string | required | Kỳ hiện hành (SYS-105) | `periodId` |
| periodLabel | string | required | Nhãn kỳ | `periodLabel` |
| asOf | string | ISO date | Ngày hiệu lực | `asOf` |
| grain | string | `'M'` \| `'Q'` \| `'Y'` | Đơn vị thời gian gốc (BR-TSX-011) | `grain` |
| compareSpan | string | `'qoq'` \| `'yoy'` \| `'none'` | Kỳ so sánh mặc định (BR-TSX-011) | `compareSpan` |
| dataStatus | string | chỉ `'has_bctc'` | Trạng thái dữ liệu | `dataStatus` |
| availablePeriods | string[] | required | Danh sách kỳ khả dụng (4 kỳ) | `availablePeriods` |

### Trường **không có trong contract** (không đưa vào màn)

`comparisonId` · `ttmSeriesId` · `cagrSeriesId` · `benchmarkId` · `peerDelta` ·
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

### ComparisonMatrix

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodIds | string[] | required, **toàn bộ** kỳ có dữ liệu | Trục kỳ (BR-TSX-031) | derived |
| rows | ComparisonRowVO[] | required, đúng 8 dòng | Các dòng so sánh | derived |
| basePeriodId | string | required | Kỳ cơ sở | user input |
| comparePeriodId | string | required | Kỳ so sánh | user input |

**Invariants**
- Mọi dòng có đủ 6 ô (base · compare · delta · yoy · ttm · cagr).
- `value === null` ⟺ `reason !== ''` — ô không tính được **luôn** kèm lý do (BR-TSX-030).
- `value === null` **không bao giờ** hiển thị thành `0` (BR-TSX-004 + BR-TSX-006).
- Δ% tính trên giá trị **native** — `scale` là hằng số dương theo dòng nên không ảnh hưởng.
- Kỳ `readiness = "Trống"` **không** được đưa vào `periodIds`.
- `periodIds.length ≥ 2` thì mới có bảng; ngược lại màn ở trạng thái EMPTY.

### ComparisonRow (projection của MetricRow)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required | Mã chỉ tiêu | `TSX_ROW_DEFS` |
| label | string | required | Nhãn đã dịch | `ROW_LABELS` trong VM |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| scale | number | `> 0` | Hệ số quy đổi thang đo | `TSX_ROW_DEFS` |
| base | ComparisonCellVO | required | Giá trị kỳ cơ sở | derived |
| compare | ComparisonCellVO | required | Giá trị kỳ so sánh | derived |
| delta | ComparisonCellVO | required | Δ% cơ sở/so sánh | derived (BR-TSX-006) |
| yoy | ComparisonCellVO | required | YoY | derived (BR-TSX-007) |
| ttm | ComparisonCellVO | required | TTM 4 quý | derived (BR-TSX-009) |
| cagr | ComparisonCellVO | required | CAGR toàn chuỗi | derived (BR-TSX-008) |

**Invariants**
- Thứ tự 8 dòng **cố định** — khớp TSX-001a · TSX-002a · TSX-002b.
- `ttm` chỉ có giá trị khi `unit === 'money'` — **quy tắc nghiệp vụ**, không phải thiếu dữ liệu.
- `cagr` chỉ có giá trị khi `nQuarters ≥ 1` **và** `firstValue > 0` **và** `baseValue > 0`.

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

> ⚠ **Không có request DTO ghi** cho màn này — 4 cột so sánh đều **derived**,
> TSX-003a là **read-only** (BR-TSX-018).

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|-------|-----------|----------------|
| `LOADING` | "Đang tải dữ liệu so sánh…" | 5 nguồn đang chạy song song |
| `ERROR` | "Không tải được dữ liệu so sánh" + [Thử lại] | 1 nguồn lỗi → màn dừng ở ERROR |
| `EMPTY` | "Chưa có kỳ nào để so sánh" | `allPeriodIds.length < 2` |
| Ô không có dữ liệu | "—" + tooltip "Kỳ không có dữ liệu" | `value === null` (BR-TSX-004) |
| Ô YoY | "—" + tooltip "Không có kỳ cùng kỳ năm trước" | BR-TSX-007 |
| Ô TTM (không áp dụng) | "—" + tooltip "TTM chỉ áp dụng cho chỉ tiêu dòng tiền" | BR-TSX-009 |
| Ô TTM (thiếu quý) | "—" + tooltip "Chưa đủ 4 quý liên tiếp" | BR-TSX-009 |
| Ô CAGR (< 2 kỳ) | "—" + tooltip "Chưa đủ 2 kỳ để tính CAGR" | BR-TSX-008 |
| Ô CAGR (mẫu số 0) | "—" + tooltip "Giá trị đầu kỳ bằng 0" | BR-TSX-008 |
| Ghi chú cột | "YoY so kỳ cùng quý năm trước. TTM lũy kế 4 quý tính đến kỳ cơ sở. CAGR tính từ kỳ đầu chuỗi tới kỳ cơ sở." | Định nghĩa 3 phép so sánh |
| Nguồn | "Nguồn: /api/v1/insight/dupont · roic · zscore (các cột so sánh tính tại UI)" | Cột so sánh là derived |

---

## Data Source

- **Chuỗi chỉ tiêu:** `POST /api/v1/insight/{periods,dupont,roic,zscore}` + `GET /api/v1/sys/period`.
- **Phép so sánh:** `deltaPctBetween` · `yoyPeriodId` · `cagrPct` · `quarterDistance`
  trong `src/views/tsx/tsxSeries.ts`.
- **Định nghĩa dòng:** `TSX_ROW_DEFS` trong `src/views/tsx/tsxSeries.ts`.
- **BC Reference:** BC-3 (Time Spine) · BC-5 (Performance KPIs).
- **Consumed by:** TSX-001a (điều hướng) · TSX-002a · TSX-002b (cross-link) · HOM-001 (decision pack).
