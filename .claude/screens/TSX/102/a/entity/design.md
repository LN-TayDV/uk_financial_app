# TSX-102a — Entity Design

**Screen:** TSX-102a — Period spine & kỳ so sánh mặc định
**Bounded Context:** SYS — System Settings (Core · Period Spine) — *co-owner với SYS-105*
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.core/fixtures/api_registry/sys-period.json` (`GET/PUT /api/v1/sys/period`) ·
`uk.fn/fn.ctx/func/app/insight/insight_app_service.py` (`POST /api/v1/insight/periods`)

> ⚠ `sys/period` là **system of record dùng chung** (GAP-02).
> TSX-102 ghi `grain` + `compareSpan`; SYS-105 ghi `periodId` + `periodLabel`.

---

## Value Objects

### PeriodSpineVO (contract `GET/PUT /api/v1/sys/period`)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required | Kỳ hiện hành — **thuộc SYS-105**, TSX-102 **không ghi** | `periodId` |
| periodLabel | string | required | Nhãn kỳ hiện hành — **thuộc SYS-105** | `periodLabel` |
| asOf | string | ISO date | Ngày hiệu lực — read-only | `asOf` |
| grain | string | `'M'` \| `'Q'` \| `'Y'` (BR-TSX-011) | Đơn vị thời gian gốc — **TSX-102 sở hữu** | `grain` |
| compareSpan | string | `'qoq'` \| `'yoy'` \| `'none'` (BR-TSX-011) | Kỳ so sánh mặc định — **TSX-102 sở hữu** | `compareSpan` |
| dataStatus | string | chỉ `'has_bctc'` (GAP-08) | Trạng thái dữ liệu — **không** dùng làm nguồn trạng thái | `dataStatus` |
| availablePeriods | string[] | required, 4 kỳ (GAP-09) | Trục kỳ của spine — read-only | `availablePeriods` |

### InsightPeriodStatusVO (contract `POST /api/v1/insight/periods`)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required | Mã kỳ | `periods[].periodId` |
| readiness | string | `'Trống'` \| `'Đủ'` \| `'Thiếu'` | Mức sẵn sàng dữ liệu — **nguồn trạng thái chính** (BR-TSX-037) | `periods[].readiness` |
| certStatus | string | `'Đã chốt'` \| `'Nháp'` \| `'Mở lại'` | Trạng thái chứng thực | `periods[].certStatus` |
| dupontReady | boolean | — | Có pack DuPont hay không | `periods[].dupontReady` |
| certifiedBy | string \| null | — | Người chứng thực | `periods[].certifiedBy` |
| certifiedAt | string \| null | ISO 8601 | Thời điểm chứng thực | `periods[].certifiedAt` |

### UpdatePeriodSpineRequestVO — **command DTO chỉ 2 field** (BR-TSX-010)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| grain | string | `'M'` \| `'Q'` \| `'Y'` | Đơn vị thời gian gốc | user input |
| compareSpan | string | `'qoq'` \| `'yoy'` \| `'none'` | Kỳ so sánh mặc định | user input |

> ⚠ **KHÔNG** có `periodId` · `periodLabel` · `asOf` · `dataStatus` · `availablePeriods` trong body `PUT`.

### SpinePeriodRowVO — **derived**

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required | Mã kỳ | `periods[].periodId` |
| readiness | string | required | Mức sẵn sàng | `periods[].readiness` |
| certStatus | string | required | Trạng thái chứng thực | `periods[].certStatus` |

### Trường **không có trong contract** (không đưa vào màn)

`spineId` · `owner` · `revision` · `updatedAt` (server) ·
`dataStatus` dạng READY/INCOMPLETE/STALE (GAP-08) ·
`downloadUrl`/`fileSize`/`rowCount` (GAP-04).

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

## Entity (Aggregate Root — shared resource)

### PeriodSpine

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required | Kỳ hiện hành — SYS-105 sở hữu | `periodId` |
| periodLabel | string | required | Nhãn kỳ hiện hành — SYS-105 sở hữu | `periodLabel` |
| asOf | string | ISO date | Ngày hiệu lực | `asOf` |
| grain | string | `'M'` \| `'Q'` \| `'Y'` | Đơn vị thời gian gốc — TSX-102 sở hữu | `grain` |
| compareSpan | string | `'qoq'` \| `'yoy'` \| `'none'` | Kỳ so sánh mặc định — TSX-102 sở hữu | `compareSpan` |
| dataStatus | string | chỉ `'has_bctc'` | Trạng thái dữ liệu | `dataStatus` |
| availablePeriods | string[] | required | Trục kỳ của spine (4 kỳ) | `availablePeriods` |

**Invariants**
- Màn này **ghi đúng 2 field**: `grain` + `compareSpan` (BR-TSX-010).
- `periodId` / `periodLabel` **không bao giờ** nằm trong body `PUT` (BR-TSX-010).
- `grain` ∈ `GRAINS`; `compareSpan` ∈ `COMPARE_SPANS`; ngoài tập → fallback `'Q'` / `'qoq'` (BR-TSX-036).
- `dataStatus` chỉ có 1 giá trị → **không** dùng làm nguồn trạng thái (GAP-08 · BR-TSX-037).
- `availablePeriods` (4 kỳ) ≠ `insight/periods` (8 kỳ) → phải hiện cảnh báo (GAP-09 · BR-TSX-038).
- `asOf` không hiển thị tại màn này — không thuộc 2 field được ghi và không phục vụ quyết định.

### SpinePeriodRow

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required | Mã kỳ | `periods[].periodId` |
| readiness | string | `'Trống'` \| `'Đủ'` \| `'Thiếu'` | Mức sẵn sàng dữ liệu | `periods[].readiness` |
| certStatus | string | `'Đã chốt'` \| `'Nháp'` \| `'Mở lại'` | Trạng thái chứng thực | `periods[].certStatus` |

**Invariants**
- Bảng lấy từ `insight/periods` (**8** kỳ) — nguồn trạng thái chính.
- Thứ tự giữ nguyên như server trả về (thời gian tăng dần).
- `certStatus = "Đã chốt"` → badge màu ok; còn lại → màu cảnh báo.

---

## DTOs (SPEC §7 — contract thật)

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `InsightPeriodsRequest` | `orgTaxId: string \| null` | `POST /api/v1/insight/periods` |
| `UpdatePeriodSpineRequest` | `grain: string`, `compareSpan: string` | `PUT /api/v1/sys/period` — **chỉ 2 field** (BR-TSX-010) |
| `MetricDetailRequest` | `orgTaxId: string \| null`, `metricCode: string`, `periodId: string \| null` | `POST /api/v1/insight/metric-detail` (workspace dùng chung) |

### Response DTO

| DTO | Fields | Source |
|---|---|---|
| `PeriodSpineVO` | `periodId, periodLabel, asOf, grain, compareSpan, dataStatus, availablePeriods[]` | `GET /api/v1/sys/period` |
| `InsightPeriodStatusVO[]` | `periodId, readiness, certStatus, dupontReady, certifiedBy, certifiedAt` | `POST /api/v1/insight/periods` |
| `SpinePeriodRowVO[]` | `periodId, readiness, certStatus` | derived (projection) |
| `MetricDetailDto` | `metric, periodId, value, displayValue, dataStatus, provenanceStatus, certStatus, source, history, comparisons, inputs, steps, sourceFacts, matrix, dependencies, consistency, model, warnings` | `POST /api/v1/insight/metric-detail` |
| `MetricDefinitionDto[]` | `code, label, pack, field, unit, scale, displayUnit, modelId, description` | `GET /api/v1/insight/metrics` (registry workspace) |

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|---|---|---|
| `LOADING` | "Đang tải period spine…" | 2 nguồn đang chạy song song |
| `ERROR` (load) | "Không tải được period spine" + [Thử lại] | 1 nguồn lỗi → màn dừng ở ERROR |
| `ERROR` (save) | "Không lưu được period spine." | `PUT` lỗi → giữ nguyên giá trị form |
| Grain không hợp lệ | "Đơn vị thời gian gốc không hợp lệ." | `grain ∉ {M,Q,Y}` → nút [Lưu] disabled |
| Span không hợp lệ | "Kỳ so sánh mặc định không hợp lệ." | `compareSpan ∉ {qoq,yoy,none}` → nút [Lưu] disabled |
| Sai lệch danh sách kỳ | "Danh sách kỳ của period spine khác danh sách kỳ có dữ liệu chỉ tiêu — màn phân tích dùng hợp nhất hai nguồn." | GAP-09 · BR-TSX-038 |
| Ownership note | "Màn này chỉ ghi 2 trường: … Kỳ hiện hành do SYS-105 quản lý nên không sửa được ở đây." | BR-TSX-010 |
| Ownership warning | "Hai màn dùng chung một tài nguyên — khi lưu, chỉ 2 trường của TSX-102 được ghi, các trường của SYS-105 được giữ nguyên." | GAP-02 |
| Không có giá trị | "—" | `periodId` / `periodLabel` rỗng |
| Lưu xong | "Đã lưu đơn vị thời gian gốc và kỳ so sánh" | `PUT` thành công |

---

## Data Source

- **Spine (đọc & ghi 2 field):** `GET/PUT /api/v1/sys/period` — **co-owner** với SYS-105 (GAP-02).
- **Trạng thái kỳ:** `POST /api/v1/insight/periods` — nguồn trạng thái chính (GAP-08).
- **BC Reference:** BC-3 (Time Spine).
- **Consumed by:** TSX-001a (trục kỳ & kỳ so sánh) · TSX-002a · TSX-002b · TSX-003a.
- **Co-owner:** SYS-105 (ghi `periodId` / `periodLabel` trên cùng 1 resource).
