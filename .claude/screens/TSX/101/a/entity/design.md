# TSX-101a — Entity Design

**Screen:** TSX-101a — Metric yêu thích & dải kỳ mặc định
**Bounded Context:** TSX — Time Series Analytics (Core · Analysis Service)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.fn/fn.ctx/func/ws/formula/formula_web_service.py` (`POST /api/v1/formulas/catalog`) ·
`uk.core/fixtures/api_registry/sys-period.json` (`GET /api/v1/sys/period`)

> ⚠ **Không có endpoint saved view** (GAP-01) — phần ghi của màn là **client-side**
> (`localStorage['finora.tsx.views']`), không phải system of record của backend.

---

## Value Objects

### MetricDefinitionVO (contract `POST /api/v1/formulas/catalog`)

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

### MetricCatalogVO (contract `POST /api/v1/formulas/catalog`)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| totalSlots | number | — | Tổng số slot công thức | `totalSlots` |
| activeCount | number | — | Số chỉ tiêu đang dùng | `activeCount` |
| metrics | MetricDefinitionVO[] | required | Danh sách chỉ tiêu | `metrics` |
| links | — | — | Liên kết phân trang/liên quan | `links` |

### PeriodSpineVO (contract `GET /api/v1/sys/period`)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| periodId | string | required | Kỳ hiện hành — thuộc SYS-105, màn này **không** ghi | `periodId` |
| periodLabel | string | required | Nhãn kỳ hiện hành | `periodLabel` |
| asOf | string | ISO date | Ngày hiệu lực | `asOf` |
| grain | string | `'M'` \| `'Q'` \| `'Y'` | Đơn vị thời gian gốc | `grain` |
| compareSpan | string | `'qoq'` \| `'yoy'` \| `'none'` | Kỳ so sánh mặc định | `compareSpan` |
| dataStatus | string | chỉ `'has_bctc'` (GAP-08) | Trạng thái dữ liệu | `dataStatus` |
| availablePeriods | string[] | required | Trục kỳ cho dải mặc định | `availablePeriods` |

### SavedViewVO — **client-side, không có endpoint**

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| metricCodes | string[] | required, `1 ≤ len ≤ 8` (BR-TSX-012/032) | Tập mã chỉ tiêu được chọn | user input |
| from | string | required, ∈ `availablePeriods` | Kỳ bắt đầu | user input |
| to | string | required, ∈ `availablePeriods`, `from ≤ to` | Kỳ kết thúc | user input |
| savedAt | string | ISO 8601 | Thời điểm lưu trên máy | client clock |

**Nơi lưu:** `localStorage['finora.tsx.views']` — giá trị là **JSON** của `SavedViewVO`.
Không đồng bộ giữa các thiết bị; UI nói rõ ("Lưu trên máy này").

### MetricSelectabilityVO — **derived**, không có trong contract

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| code | string | required | Mã chỉ tiêu | `metric.code` |
| selectable | boolean | `status === 'active'` | Có được chọn hay không | derived (BR-TSX-001/002) |
| statusLabel | string | required | Nhãn trạng thái đã dịch | i18n |
| reason | string | `''` khi selectable | Lý do không chọn được | i18n |

### Trường **không có trong contract** (không đưa vào màn)

`savedViewId` · `viewName` · `owner` · `updatedAt` (server) ·
`downloadUrl`/`fileSize`/`rowCount` (GAP-04) · `bid`/`ask`/`spread` (GAP-03).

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

## Entity (Aggregate Root — client-side)

### SavedView

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| metricCodes | string[] | required, `1 ≤ len ≤ 8`; mọi mã ∈ catalog & `active` | Tập chỉ tiêu | user input |
| from | string | required, ∈ `availablePeriods` | Kỳ bắt đầu | user input |
| to | string | required, ∈ `availablePeriods` | Kỳ kết thúc | user input |
| savedAt | string | ISO 8601 | Thời điểm lưu | client clock |

**Invariants**
- `metricCodes` **không** chứa mã không còn `active` (BR-TSX-001/002 · BR-TSX-034).
- `metricCodes.length ≤ 8` (BR-TSX-012 · BR-TSX-032).
- `from ≤ to` theo trục thời gian (so sánh bằng `comparePeriodIds`) — BR-TSX-003.
- `from` và `to` ∈ `availablePeriods` — không sinh kỳ ngoài trục.
- `from` và `to` đều rỗng **không** được coi là hợp lệ → form báo lỗi dải kỳ.
- View là **client-side**: không có `id` server, không đồng bộ nhiều thiết bị (BR-TSX-033).

### MetricCatalogSelection

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| metrics | MetricDefinitionVO[] | required, giữ thứ tự server | Danh sách chỉ tiêu | `catalog.metrics` |
| selectedCodes | string[] | subset của `metrics`, chỉ `active` | Tập đang chọn | user input |
| maxSelected | number | `= 8` (BR-TSX-012) | Trần số chỉ tiêu | hằng số màn |
| availablePeriods | string[] | required, sort theo trục thời gian | Trục kỳ | `spine.availablePeriods` |

**Invariants**
- Mọi `code` trong `selectedCodes` phải tồn tại trong `metrics`.
- Metric `frozen` / `draft` **không bao giờ** vào `selectedCodes` — checkbox disabled + `title` lý do.
- Thêm khi đã đủ 8 → **từ chối** (không thêm, không cắt bớt) và ghi lỗi (BR-TSX-032).
- Thứ tự `availablePeriods` là thứ tự thời gian tăng dần — dùng `comparePeriodIds` để sort.

---

## DTOs (SPEC §7 — contract thật)

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `MetricCatalogRequest` | `{}` | `POST /api/v1/formulas/catalog` |
| `MetricDetailRequest` | `orgTaxId: string \| null`, `metricCode: string`, `periodId: string \| null` | `POST /api/v1/insight/metric-detail` (workspace dùng chung) |

> ⚠ Màn này **không** có request DTO ghi — lệnh lưu là **client-side** (`localStorage`).

### Response DTO

| DTO | Fields | Source |
|---|---|---|
| `MetricCatalogVO` | `totalSlots, activeCount, metrics[], links` | `POST /api/v1/formulas/catalog` |
| `PeriodSpineVO` | `periodId, periodLabel, asOf, grain, compareSpan, dataStatus, availablePeriods[]` | `GET /api/v1/sys/period` |
| `SavedViewVO` | `metricCodes[], from, to, savedAt` | client-side — `localStorage['finora.tsx.views']` |
| `MetricDetailDto` | `metric, periodId, value, displayValue, dataStatus, provenanceStatus, certStatus, source, history, comparisons, inputs, steps, sourceFacts, matrix, dependencies, consistency, model, warnings` | `POST /api/v1/insight/metric-detail` |
| `MetricDefinitionDto[]` | `code, label, pack, field, unit, scale, displayUnit, modelId, description` | `GET /api/v1/insight/metrics` (registry workspace) |

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|---|---|---|
| `LOADING` | "Đang tải catalog chỉ tiêu…" | 2 nguồn đang chạy song song |
| `ERROR` (load) | "Không tải được catalog chỉ tiêu" + [Thử lại] | 1 nguồn lỗi → màn dừng ở ERROR |
| Chưa chọn metric | "Chọn ít nhất một chỉ tiêu." | `selectedCodes.length === 0` → nút [Lưu] disabled |
| Chọn quá 8 | "Chỉ chọn tối đa 8 chỉ tiêu." | `selectedCodes.length === 8` → toggle tiếp bị từ chối (BR-TSX-032) |
| Dải kỳ đảo | "Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc." | `comparePeriodIds(from, to) > 0` (BR-TSX-003) |
| View hỏng | "Dữ liệu lưu trên máy bị lỗi — đã đặt lại về mặc định." | JSON sai / thiếu `metricCodes` (BR-TSX-035) |
| Lưu xong | "Đã lưu lựa chọn trên máy này" | `writeSavedView` thành công (BR-TSX-033) |
| Đặt lại xong | "Đã đặt lại về mặc định" | `clearSavedView` + dựng mặc định |
| Nơi lưu | "Lưu trên máy này (không có máy chủ lưu view)." + "Khoá lưu trên máy: finora.tsx.views" | Luôn hiển thị (BR-TSX-033) |
| Metric không chọn được | "Chỉ tiêu đã khoá — không dùng được cho phân tích." / "Chỉ tiêu còn bản nháp — chưa dùng được cho phân tích." | `status = frozen` / `draft` (BR-TSX-002) |

---

## Data Source

- **Catalog chỉ tiêu:** `POST /api/v1/formulas/catalog` — quyết định chỉ tiêu nào chọn được (`status`).
- **Trục kỳ:** `GET /api/v1/sys/period` (`availablePeriods`) — dải mặc định.
- **Nơi lưu view:** `localStorage['finora.tsx.views']` — client-side, không có server (GAP-01).
- **BC Reference:** BC-5 (Performance KPIs) · BC-3 (Time Spine).
- **Consumed by:** TSX-001a (áp dụng mặc định khi mở workspace) ·
  TSX-002a · TSX-002b · TSX-003a (cùng tập chỉ tiêu & dải kỳ).
