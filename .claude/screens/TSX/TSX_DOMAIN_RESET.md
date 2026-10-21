# TSX Domain Reset — Nhóm "Phân tích đa kỳ" (Time Series Analytics)

> **Scope:** toàn bộ 8 màn của nhóm TSX: `TSX-001a`, `TSX-001b`, `TSX-001c`, `TSX-002a`, `TSX-002b`,
> `TSX-003a`, `TSX-101a`, `TSX-102a`.
> **Vai trò:** SoT domain **cấp nhóm**. Mỗi màn vẫn giữ `domain/design.md` riêng; file này là tầng trên,
> quyết định **bounded context, capability, ownership, system of record, context contract** cho cả nhóm.
> **Đối chiếu:** `TSX_SCREEN_SYSTEM_DESIGN.md` (cùng thư mục) là SoT cho **screen system** (IA / layout / interaction).
> **Ngày reset:** 2026-10-20.
> **Kết quả:** 8/8 màn giữ nguyên (không loại màn nào).

---

## §1. Tóm tắt điều tra

| Hạng mục | Kết quả |
|----------|---------|
| Số màn trong nhóm | **8** (`TSX001A/B/C`, `TSX002A/B`, `TSX003A`, `TSX101A`, `TSX102A`) |
| Backend router riêng | **KHÔNG có** `/api/v1/tsx` — nhóm **tiêu thụ** 5 hệ thống có sẵn |
| Hệ thống backend được dùng | `/api/v1/insight/*` · `/api/v1/formulas/*` · `/api/v1/sys/period` · `/api/v1/jobs/*` · `/api/v1/cf/fx-policy` |
| Hình thức endpoint | **POST** (body JSON) cho insight/formulas/jobs; **GET/PUT** cho sys/cf |
| Trạng thái trước reset | 5/8 màn là **stub** (dữ liệu hardcode trong VM, không gọi API) · 3/8 màn có logic nhưng **tự chế dữ liệu** (FX board giả, export giả) |
| i18n | 5/8 màn dùng key shorthand `TSX001A_1`, `TSX003_TITLE` → đã đổi sang key mô tả |
| Vấn đề IA | Sidebar gọi nhóm này là **"Giao dịch"** nhưng domain là **Time Series Analytics** → đã sửa nhãn (xem §7) |

### 1.1 Bằng chứng backend (đã đọc code)

| Hạng mục | Bằng chứng |
|----------|-----------|
| Prefix insight | `uk.core/config/api.py:82` → `api.add_router("/api/v1/insight", insight_router)` |
| Prefix formulas | `uk.core/config/api.py:83` → `/api/v1/formulas` |
| Prefix jobs | `uk.core/config/api.py:86` → `/api/v1/jobs` |
| Prefix sys | `uk.core/config/api.py:77` → `/api/v1/sys` |
| Prefix cf | `uk.core/config/api.py:78` → `/api/v1/cf` |
| Route insight | `uk.fn/fn.ctx/func/ws/insight/insight_web_service.py:57-124` — 16 route, **tất cả là POST** |
| Shape insight | `uk.fn/fn.ctx/func/app/insight/insight_app_service.py` — `_toStatus` (617) · `_toDupont` (465) · `_toZscore` (498) · `_toRoic` (545) · `_explainRoe` (715) · `explain` (431) |
| Route catalog | `uk.fn/fn.ctx/func/ws/formula/formula_web_service.py:194` — `POST /catalog` → `{**base, "metrics": fixtureData("form-metric-catalog")}` |
| Route jobs | `uk.core/application/web/api/jobs_router.py:89` (`POST /enqueue`) · `:95` (`GET /{job_id}`) |
| Fixture FX | `uk.core/fixtures/api_registry/cf-fx-policy.json` — `fxMidRate.value = 25420`, `pair = "USD/VND"`, `asOf = 2026-07-15"` |
| Fixture period | `uk.core/fixtures/api_registry/sys-period.json` — `grain: "Q"`, `compareSpan: "qoq"`, `availablePeriods[]` |

---

## §2. Bounded Context

| Thuộc tính | Giá trị |
|------------|---------|
| **Tên BC** | `TSX — Time Series Analytics` (Core · Analysis) |
| **Phân hệ** | Phân tích đa kỳ (Time-series analysis) |
| **Feature id** | `analysis` (không dùng `transactions` / `analytics` — xem §7) |
| **Mode** | SHARED (hiển thị ở cả INVESTMENT và CORPORATE) |
| **Entry point** | `TSX-001a` — Workspace Đa kỳ · `TSX-101a` · `TSX-102a` (2 màn settings **độc lập**, `isMainEntry: true`) |
| **System of record** | **Không có endpoint riêng** → TSX là **consumer** của INSIGHT / FORMULAS / SYS / JOBS |
| **Đặc tính** | Read-heavy · 1 write-only screen (`TSX-102a`) + 1 job-only write (`TSX-001c`) + 1 màn lưu client-side (`TSX-101a`) |

> ⚠ **Định nghĩa**: TSX là **tầng trình bày + phân tích trên dữ liệu đã chuẩn hoá**. Nó **không**
> sở hữu số liệu nào — mọi số đo đều đến từ BCTC (DATA) đã được `CERT` (GOV) và tính bằng
> formula registry (FRM).

---

## §3. Capability registry

| ID | Capability | Màn | System of record | Bằng chứng |
|----|-----------|-----|------------------|------------|
| **T1** | Catalog chỉ tiêu (metric registry) | TSX-001a, TSX-002a, TSX-101a | **FRM** (`/api/v1/formulas/catalog`) | `form-metric-catalog.json` — 510 slot, 18 active |
| **T2** | Chuỗi chỉ tiêu theo kỳ (DuPont · ROIC · Z) | TSX-001a, TSX-002a, TSX-002b, TSX-003a | **INS** (`/api/v1/insight/dupont·roic·zscore`) | `_toDupont` / `_toRoic` / `_toZscore` |
| **T3** | Period spine & horizon | TSX-102a, TSX-101a, TSX-001a | **SYS** (`/api/v1/sys/period`) — *dùng chung SYS-105* | `sys-period.json` (`grain`, `compareSpan`) |
| **T4** | Thẻ giải thích chỉ tiêu (Explain card) | TSX-001a | **INS** (`/api/v1/insight/explain`) | `explain` (431) → `#30` ROE, `#234` ROIC, `#233` SPREAD, `#141` EVA, `#11/#12` thanh khoản |
| **T5** | View & metric yêu thích (saved view) | TSX-101a, TSX-001a | **KHÔNG có** → user preference client-side | `SET-TS-01` chỉ tồn tại trong SPEC cũ, không có endpoint → **DOMAIN_GAP-TSX-01** |
| **T6** | Tỷ giá & quy đổi đa tiền tệ | TSX-001b | **CF** (`/api/v1/cf/fx-policy`) — chỉ 1 cặp USD/VND | `fxMidRate` → **DOMAIN_GAP-TSX-03** |
| **T7** | Xuất dữ liệu (export job) | TSX-001c | **JOBS** (`/api/v1/jobs/enqueue` + `GET /jobs/{id}`) | `jobs_router.py` → **DOMAIN_GAP-TSX-04** (job chạy nhưng không sinh file thật) |
| **T8** | Trạng thái chứng thực kỳ (cert status) | TSX-001a, TSX-002a, TSX-102a | **GOV-001** (ghi) · **INS** (đọc) | `_primaryDecision` trỏ `GOV001_A` khi kỳ còn "Nháp" |

> ⚠ **T8 — TSX chỉ ĐỌC `certStatus`.** Lệnh `certify`/`reopen` thuộc `POST /api/v1/insight/certify|reopen`
> nhưng **chủ sở hữu nghiệp vụ là GOV-001** (đóng kỳ) → TSX không đưa nút chứng thực vào màn.

| **T9** | Nguồn dữ liệu ngoài (nạp BCTC từ nguồn) | TSX-002a (đọc danh mục nguồn) | **INS** (`GET /api/v1/insight/sources` + `POST /api/v1/insight/bctc/import` với khối `source`) | `func.app.insight.sources.registry` · `list_sources()` · `build_source_payload()` — xem §12 |

> ⚠ **T9 — mở rộng payload, không tạo API riêng.** `POST /api/v1/insight/bctc/import` vốn đã tồn tại
> (nhận `{periods:[…]}`); nay nhận thêm khối `source` → server tự tải dữ liệu, chuẩn hoá về internal
> code rồi import qua **đúng** `importBulk`. Không tạo `/api/v1/tsx/*`.

---

## §4. Entity / VO / Aggregate Root — system of record

| Entity / VO | Màn sử dụng | Nguồn dữ liệu | System of record |
|--------------|--------------|---------------|------------------|
| `MetricSeries` (periodId × metricCode → value) | TSX-001a, TSX-002a | `insight/dupont·roic·zscore` | INS |
| `PeriodStatus` (readiness · certStatus) | TSX-001a, TSX-002a, TSX-102a | `insight/periods` | INS |
| `MetricDefinition` (code · name · group · status) | TSX-001a, TSX-002a, TSX-101a | `formulas/catalog` | FRM |
| `PeriodSpine` (grain · compareSpan · availablePeriods) | TSX-001a, TSX-101a, TSX-102a | `sys/period` | SYS |
| `ExplainCard` (formulaCode · inputs · note) | TSX-001a | `insight/explain` | INS |
| `VariancePoint` (Δ% giữa 2 kỳ) | TSX-002b, TSX-003a | **derived** từ T2 | TSX (derived, không lưu) |
| `ComparisonRow` (YoY · TTM · CAGR) | TSX-003a | **derived** từ T2 | TSX (derived, không lưu) |
| `FxRate` (pair · value · asOf) | TSX-001b | `cf/fx-policy` | CF |
| `SavedView` (metrics · range · grain) | TSX-101a | **user preference client-side** (`localStorage['finora.tsx.views']`) | **KHÔNG có** → DOMAIN_GAP-TSX-01 |
| `ExportJob` (id · status · progress) | TSX-001c | `jobs/enqueue` + `jobs/{id}` | JOBS |
| `PeriodFact` (kỳ · statements · source · dataStatus) | TSX-002a | `insight/periods` · `insight/dupont·roic·zscore` | INS (`func.dom.insight.period`) |
| `MetricValue` (value · status · reason · unit · scale · method) | TSX-002a, TSX-002b, TSX-003a | `metrics[...]` trong 3 pack | INS (`func.dom.insight.metric_result`) |
| `ModelProvenance` (modelId · formula · source · scope · limitations) | TSX-002a | `provenance` trong 3 pack | INS (`func.dom.insight.model_provenance`) |
| `SourceDescriptor` (sourceId · taxonomy · standard · requiredParams · limitations) | TSX-002a | `GET /api/v1/insight/sources` | INS (`func.app.insight.sources.registry`) |

---

## §5. Business rules

| Mã | Quy tắc | Mức | Nguồn |
|----|---------|-----|-------|
| BR-TSX-001 | Chỉ hiển thị metric có `status = "active"` trong catalog | MUST | `form-metric-catalog.json` (`ERR_METRIC_FROZEN`) |
| BR-TSX-002 | Metric `frozen` / `draft` không được chọn → hiện kèm lý do | MUST | `form-metric-catalog.json` |
| BR-TSX-003 | Dải kỳ `from ≤ to`; kỳ ngoài `availablePeriods` không được chọn | MUST | `sys-period.json` + `insight/_inRange` |
| BR-TSX-004 | Kỳ `missing = true` (thiếu pack Dupont) → ô hiển thị "—", **không** coi là 0 | MUST | `_toDupont` trả `null` |
| BR-TSX-005 | Hiển thị mặc định: chỉ kỳ `certStatus = "Đã chốt"`; kỳ "Nháp" hiện badge riêng | SHOULD | `_toStatus.certStatus` |
| BR-TSX-006 | Δ% kỳ trước = `(v_t − v_{t−1}) / |v_{t−1}|`; nếu `v_{t−1} = 0` hoặc null → "—" | MUST | derived |
| BR-TSX-007 | YoY so kỳ cùng quý năm trước; không có kỳ tương ứng → "—" | MUST | derived |
| BR-TSX-008 | CAGR chỉ tính khi có ≥ 2 kỳ liên tiếp và cùng grain; `(v_end/v_start)^(1/n) − 1` | MUST | derived |
| BR-TSX-009 | TTM chỉ tính khi grain = Q, có đủ 4 quý liên tiếp **và** chỉ áp dụng cho **chỉ tiêu dòng tiền** (`unit = money`) | MUST | derived |
| BR-TSX-010 | `TSX-102a` chỉ được ghi `grain` + `compareSpan`; **không** ghi `periodId`/`periodLabel` (của SYS-105) | CRITICAL | DOMAIN_GAP-TSX-02 |
| BR-TSX-011 | `grain` ∈ {M, Q, Y}; `compareSpan` ∈ {qoq, yoy, none} | MUST | `sys-period.json` |
| BR-TSX-012 | Saved view lưu **tối đa 8 metric** + 1 dải kỳ | MUST | thiết kế |
| BR-TSX-013 | Tỷ giá quy đổi chỉ dùng `fxMidRate` của cặp **VND/USD**; cặp khác → "—" + cảnh báo | MUST | `cf-fx-policy.json` (chỉ có USD/VND) → DOMAIN_GAP-TSX-03 |
| BR-TSX-014 | `applyDate > fxMidRate.asOf` → hiện cảnh báo "tỷ giá có thể chưa cập nhật cho ngày đã chọn" | SHOULD | `fxMidRate.asOf` |
| BR-TSX-015 | Export phải có ≥ 1 cột và dải kỳ hợp lệ | MUST | thiết kế |
| BR-TSX-016 | Export chỉ chạm được khi backend trả `status = "DONE"`; `FAILED` → hiện lỗi + [Thử lại] | MUST | `jobs_router.toDto` |
| BR-TSX-017 | Explain card gắn cờ `stubApp` → hiển thị nhãn "số liệu mô phỏng" | MUST | `explain` trả `stubApp: true` |
| BR-TSX-018 | Không màn TSX nào được ghi trực tiếp vào BCTC hay trạng thái chứng thực | CRITICAL | ranh giới ownership §3 |

### 5.1 BR bổ sung phát sinh từ rebuild (2026-10-20)

> Các rule dưới đây **không** có trong SPEC cũ — chúng sinh ra khi đối chiếu từng màn với
> contract backend thật. Mỗi rule đã được ghi lại trong `domain/design.md` §6 của màn tương ứng.

| Mã | Quy tắc | Mức | Nguồn | Màn |
|----|---------|-----|-------|-----|
| BR-TSX-019 | Số tiền quy đổi phải `> 0`; rỗng → "Nhập số tiền cần quy đổi", ≤ 0 → "Số tiền phải lớn hơn 0." | MUST | thiết kế (form validation) | 001b |
| BR-TSX-020 | Ngày áp dụng bắt buộc có dạng `YYYY-MM-DD` | MUST | thiết kế (form validation) | 001b |
| BR-TSX-021 | Không hiển thị `bid`/`ask`/`spread`/cặp tiền tệ khác — contract không có | CRITICAL | `cf-fx-policy.json` (GAP-03) | 001b |
| BR-TSX-022 | Nút "Đặt tỷ giá vào workspace" **luôn disabled** — không có endpoint ghi tỷ giá theo ngày | MUST | `uk.core/config/api.py` — chỉ có `GET /cf/fx-policy` | 001b |
| BR-TSX-023 | Tệp xuất được dựng **client-side**; nhãn nút phải ghi rõ "(bản cục bộ)" + hint giải thích | MUST | DOMAIN_GAP-TSX-04 | 001c |
| BR-TSX-024 | Không hiển thị `downloadUrl` / `fileSize` / `rowCount` — contract không có | CRITICAL | `JobDtoVO` (GAP-04) | 001c |
| BR-TSX-025 | Lịch sử xuất lưu **client-side** (`localStorage`), tối đa 20 bản ghi | SHOULD | DOMAIN_GAP-TSX-01 (không có endpoint saved view) | 001c |
| BR-TSX-026 | Mức tô heatmap **chỉ** chuẩn hoá trong từng dòng — không so sánh chéo khác đơn vị | MUST | thiết kế (mới từ reset) | 002a |
| BR-TSX-027 | Dòng có `max === min` → mọi ô cùng mức trung bình cao (2) — không phân biệt được | MUST | thiết kế (mới từ reset) | 002a |
| BR-TSX-028 | Δ% tính trên giá trị **native** (chưa scale) — kết quả không đổi vì `scale` là hằng số dương theo dòng | MUST | thiết kế (mới từ reset) | 002b |
| BR-TSX-029 | Xếp hạng "biến động nổi bật" theo **trị tuyệt đối** `\|Δ%\|` giảm dần, tối đa 3 bản ghi | MUST | thiết kế (mới từ reset) | 002b |
| BR-TSX-030 | Ô không tính được **luôn** phải có `reason` — tooltip hiển thị lý do; **không** điền `0` | MUST | thiết kế (mới từ reset) | 003a |
| BR-TSX-031 | Màn so sánh dùng **toàn bộ** chuỗi kỳ có dữ liệu (không lọc theo dải) — YoY/TTM/CAGR cần kỳ ngoài dải đang xem | MUST | thiết kế (mới từ reset) | 003a |
| BR-TSX-032 | Vượt 8 chỉ tiêu → **từ chối ngay khi toggle** (không thêm, không cắt), kèm thông báo lỗi | MUST | thiết kế (mới từ reset) | 101a |
| BR-TSX-033 | Saved view lưu **client-side** tại `localStorage['finora.tsx.views']`; **không** có endpoint server; UI phải nêu rõ | MUST | DOMAIN_GAP-TSX-01 | 101a |
| BR-TSX-034 | Khôi phục view: mã không còn `active` bị **lọc bỏ**; kỳ không còn trong `availablePeriods` bị thay bằng mặc định | MUST | thiết kế (mới từ reset) | 101a |
| BR-TSX-035 | View lưu hỏng (JSON sai / thiếu `metricCodes`) → coi như **chưa có** view, dùng mặc định + thông báo | MUST | thiết kế (mới từ reset) | 101a |
| BR-TSX-036 | Giá trị `grain` / `compareSpan` từ server không hợp lệ → **fallback** `'Q'` / `'qoq'`, không lỗi | MUST | thiết kế (mới từ reset) | 102a |
| BR-TSX-037 | Bảng trạng thái kỳ lấy từ `insight/periods` — **không** dùng `dataStatus` (chỉ có `has_bctc`) | MUST | DOMAIN_GAP-TSX-08 | 102a |
| BR-TSX-038 | Phát hiện sai lệch giữa `availablePeriods` và tập kỳ của `insight/periods` → **cảnh báo** bắt buộc | MUST | DOMAIN_GAP-TSX-09 | 102a |

### 5.2 BR phát sinh từ luồng dữ liệu thật (2026-10-20 · vertical slice TSX-002a)

> Các rule này sinh ra khi nối **nguồn ngoài thật** (SEC EDGAR XBRL) vào chuỗi
> `nguồn → domain → app → API → UI`. Chúng áp dụng cho **mọi** màn đọc chỉ tiêu.

| Mã | Quy tắc | Mức | Nguồn | Màn |
|----|---------|-----|-------|-----|
| BR-TSX-039 | Mỗi kỳ phải mang `dataStatus`: `real` (nguồn ngoài đã xác minh) · `fixture` (demo nội bộ) · `partial` (có số nhưng thiếu pack) · `empty` (chưa có số) | MUST | `func.dom.insight.period.DATA_STATUS_*` | 002a |
| BR-TSX-040 | Màn phải **công bố** `dataStatus` và nguồn của kỳ (nguồn, ngày công bố, chuẩn kế toán, đơn vị tiền tệ) — không được hiển thị số mà giấu nguồn | MUST | BR-TSX-039 + `TsxSourceRef` | 002a |
| BR-TSX-041 | Mỗi pack phải công bố **provenance mô hình**: modelId · công thức · tài liệu gốc · phạm vi áp dụng · giới hạn diễn giải | MUST | `func.dom.insight.model_provenance` | 002a |
| BR-TSX-042 | Chỉ tiêu không tính được phải trả `status` + `reason` (mã ổn định) — UI dịch theo mã, **không** nhúng chuỗi tự do | MUST | `func.dom.insight.metric_result` | 002a, 002b, 003a |
| BR-TSX-043 | Quy ước thang đo: `metrics[x].value` **bằng đúng** giá trị khoá phẳng; `metrics[x].scale` là hệ số nhân **khi hiển thị**. UI không được tự đoán quy ước của từng pack | CRITICAL | `metric_result.MetricValue` + `tsxSeries.TSX_ROW_DEFS` | 002a, 002b, 003a |
| BR-TSX-044 | Kỳ có grain `YYYY-FY` (năm tài chính) phải sắp xếp ở **cuối năm**; kỳ `YYYY-MM` phải giữ đúng tháng — không gộp mọi tháng trong năm về `01` | MUST | `tsxApi.periodSortKey` | 002a, 002b, 003a, 001a |
| BR-TSX-045 | Vùng Altman phải trả **mã ổn định** (`SAFE`/`GREY`/`DISTRESS`/`UNDEFINED`) để frontend dịch; nhãn tiếng Việt (`vung`) giữ để tương thích contract cũ | MUST | `_toZscore` + `ZONE_LABEL_VI` | 002a |
| BR-TSX-046 | Mở Metric Detail Workspace phải truyền đúng `(metricCode, periodId)`; chỉ tiêu ngoài registry ⇒ lỗi `METRIC_NOT_SUPPORTED` (404) — **không** che màn đang xem | MUST | `metric_definitions` + `insight_app_service.metricDetail()` | 001a, 001b, 001c, 002a, 002b, 003a, 101a, 102a |
| BR-TSX-047 | Workspace **không được bịa dữ liệu nguồn**: `sourceFacts` rỗng ⇒ `provenanceStatus = "none"` + cảnh báo; không dựng accession / filing URL giả | CRITICAL | `func.dom.insight.source_fact` + `period.provenance_status()` | 001a, 002a, 002b, 003a, 101a |
| BR-TSX-048 | Giá trị thiếu trong workspace ≠ `0`: `status ≠ OK` ⇒ hiện `—` + mã lý do; `deltaPct = null` khi thiếu dữ liệu hoặc mẫu số bằng 0 | MUST | `func.dom.insight.period_compare.delta_pct` | 001a, 002a, 002b, 003a, 101a |

---

## §6. Context map & context contract

```
        ┌─────────────┐        ┌──────────────┐
        │ FRM         │        │ INS (Insight)│
        │ formulas/   │        │ dupont·roic· │
        │ catalog     │        │ zscore·explain│
        └──────┬──────┘        └───────┬──────┘
               │ T1                     │ T2 · T4 · T8
               ▼                        ▼
        ┌──────────────────────────────────────┐
        │  TSX — Time Series Analytics         │
        │  TSX-001a → 001b/001c/002a/003a     │
        │  TSX-002a → 002b                     │
        │  TSX-101a · TSX-102a                │
        └───────┬──────────────────┬───────────┘
                │ T3 (grain,        │ T7 (enqueue)
                │ compareSpan)      ▼
                ▼              ┌──────────┐
        ┌──────────────┐      │  JOBS    │
        │ SYS          │      └──────────┘
        │ period       │
        │ (chung với  │
        │  SYS-105)    │
        └──────────────┘
                ▲
        ┌──────────────┐
        │ CF           │  T6 (chỉ USD/VND)
        │ fx-policy    │
        └──────────────┘
```

| Màn | `inherits` | `requiredParams` | `restoreOnBack` | Ghi chú |
|-----|-----------|------------------|---------------|---------|
| TSX001A | `[]` | `[]` | `[]` | Entry point — deep-link `?metrics=&from=&to=` |
| TSX001B | `[]` | `[]` | `['tsxRange']` | Màn con của TSX-001a |
| TSX001C | `[]` | `[]` | `['tsxRange', 'tsxMetrics']` | Màn con của TSX-001a |
| TSX002A | `[]` | `[]` | `[]` | Màn con của TSX-001a |
| TSX002B | `[]` | `[]` | `['tsxRange']` | Màn con của TSX-002a |
| TSX003A | `[]` | `[]` | `['tsxRange']` | Màn con của TSX-001a |
| TSX101A | `[]` | `[]` | `[]` | Độc lập (settings) — main entry, lưu client-side |
| TSX102A | `[]` | `[]` | `[]` | Độc lập (settings) — main entry, **ghi chung resource với SYS-105** |

> `restoreOnBack` chỉ giữ lọc khi quay lại màn cha — không tự động ghi.

---

## §7. Quyết định IA

| Vấn đề | Quyết định | Lý do |
|--------|-----------|-------|
| Sidebar gọi nhóm là **"Giao dịch"** | **Đổi thành "Phân tích đa kỳ"** | 8 màn đều là time-series analytics; "giao dịch" thật là `ORD` (feature `orders`, mode INVESTMENT) — đã tách khỏi nhóm này |
| `NAV_TSX_FX / MATCH / RECON / RULES / AUDIT` | **xoá** | 5 key i18n không có màn nào dùng (mảnh sót của module "giao dịch" chưa xây) |
| `NAV_TSX_WORKSPACE` = "Không gian giao dịch" | → "**Workspace đa kỳ**" | đúng domain |
| `NAV_TSX_PERIODS` = "Kỳ giao dịch" | → "**Period spine**" | đúng domain |
| `NAV_TSX_FAVORITES` | → "**Metric yêu thích**" | đúng domain |
| 3 màn con (001b · 001c · 002b) là "Tab" | **Giữ nguyên là màn con có route riêng** | chúng đã có route + SPEC riêng; chuyển thành tab thật sẽ phá context contract |
| Entry point | `TSX-001a` là entry chính của nhóm; `TSX-101a` + `TSX-102a` là **2 main entry độc lập** (settings) | khớp `parentScreen` / `isMainEntry` đã khai báo trong router (`router/index.ts`) |
| Feature id của nhóm | **`analysis`** (đổi từ `transactions`) | "giao dịch" thật là nhóm ORD (feature `orders`) — TSX là time-series analytics |
| Prefix i18n của 3 màn singleton | `TSX003_` · `TSX101_` · `TSX102_` (bỏ hậu tố `A`) | 3 màn này không có biến thể — hậu tố là thừa |

---

## §8. DOMAIN_GAP register

| ID | Mô tả | Mức | Xử lý tạm thời | Hướng backend |
|----|-------|-----|----------------|---------------|
| **DOMAIN_GAP-TSX-01** | **Không có endpoint saved view / metric yêu thích.** `SET-TS-01` chỉ tồn tại trong SPEC cũ | Cao | Lưu **user preference client-side** (`localStorage`, khoá `finora.tsx.views`), gắn nhãn "Lưu trên máy này" | Thêm `GET/PUT /api/v1/tsx/views` hoặc gắn vào `/api/v1/sys/...` |
| **DOMAIN_GAP-TSX-02** | `sys/period` là **system of record dùng chung** SYS-105 ↔ TSX-102 → 2 writer, 1 resource | Cao | Phân tách **tập field rời nhau**: SYS-105 ghi `periodId`/`periodLabel`; TSX-102 ghi `grain`/`compareSpan`; `updatePeriodSpine()` chỉ ghi 2 field của mình (BR-TSX-010) | Tách 2 resource hoặc thêm `PATCH` theo field |
| **DOMAIN_GAP-TSX-03** | `cf/fx-policy` chỉ có **1 cặp** `USD/VND` + 1 tỷ giá mid tại 1 ngày — không có bảng tỷ giá, không có cặp khác, không có lịch sử | Cao | TSX-001b chỉ hỗ trợ quy đổi **VND → USD** bằng `fxMidRate`; cặp khác hiện "—" + cảnh báo (BR-TSX-013) | Bổ sung `GET /api/v1/cf/fx-rates?pair=&from=&to=` |
| **DOMAIN_GAP-TSX-04** | `POST /jobs/enqueue` chạy được nhưng handler mặc định chỉ `{"ok": true, "echo": body}` — **không sinh file** | Trung bình | TSX-001c theo dõi `status`/`progress` thật; tải file **client-side** từ dữ liệu đang có trong bộ nhớ | Thêm handler `tsx.export` thật + `downloadUrl` |
| **DOMAIN_GAP-TSX-05** | `insight/explain` chỉ có thẻ cho `#30` `#234` `#233` `#141` `#11` `#12`; còn lại trả "Chưa có thẻ Explain" | Trung bình | Hiển thị đúng nội dung backend trả về kèm badge "stubApp" | Bổ sung thẻ cho các metric còn lại |
| **DOMAIN_GAP-TSX-06** | `insight/*` luôn gắn `stubApp: true` | Trung bình | Hiện nhãn "số liệu mô phỏng theo contract backend" ở mọi màn có số đo | Tắt cờ khi backend chuyển sang đọc dữ liệu thật |
| **DOMAIN_GAP-TSX-07** | Không có endpoint `metric series` tổng quát — chỉ có 3 pack cố định (DuPont · ROIC · Z) | Trung bình | Metric picker chỉ cho chọn 3 pack có backend (BR-TSX-001) + các metric `active` nhưng ghi rõ "chưa có pack dữ liệu" | Thêm `POST /api/v1/insight/series` |
| **DOMAIN_GAP-TSX-08** | `sys/period.dataStatus` chỉ có giá trị `has_bctc` — không phân biệt READY/INCOMPLETE/STALE | Thấp | Dùng `readiness` của `insight/periods` (Trống/Đủ/Thiếu) làm nguồn trạng thái chính (BR-TSX-037) | Bổ sung enum đầy đủ ở backend |
| **DOMAIN_GAP-TSX-09** | `sys/period.availablePeriods` chỉ có **4** kỳ (`2026-Q1`, `2026-Q2`, `2026-Q3`, `2026-06`) trong khi `insight/periods` có **8** kỳ (`2024-Q3`…`2026-Q2`) | Trung bình | TSX-102a hiện cảnh báo sai lệch (BR-TSX-038); màn phân tích dùng **hợp nhất** 2 nguồn để lọc kỳ | Đồng bộ `availablePeriods` với tập kỳ có dữ liệu |
| **DOMAIN_GAP-TSX-10** | **Catalog `#257` không phải Altman Z″.** `form-metric-catalog.json` khai `#257` là *Altman Z-Score (Emerging Market)* — đó là **EM Score** (3.25 / 0.66 / 6.72 / 1.05 · X4 = **giá trị thị trường** của vốn chủ), **khác** Z″ (3.25 / 6.56 / 3.26 / 6.72 / 1.05 · X4 = **sổ sách**). Backend đang tính **Z″** ⇒ mã hiển thị `#257` **không** khớp công thức catalog | Cao | Màn 002a đổi nhãn dòng thành **"Altman Z″"** (đúng công thức đang dùng) và hiển thị `modelId = ALTMAN_Z_DOUBLE_PRIME_1995` trong panel provenance; **không** dùng số `#257` làm nhãn mô hình | Sửa catalog `#257` thành *Altman Z″ (1995)* **hoặc** tách mã riêng cho EM Score; đồng thời thêm biến thể EM Score (cần giá trị thị trường của vốn chủ) nếu nghiệp vụ cần |
| **DOMAIN_GAP-TSX-11** | **Chưa có màn TSX nào nạp nguồn ngoài từ UI.** Backend đã có `GET /insight/sources` + `POST /insight/bctc/import` (khối `source`), nhưng nạp dữ liệu thật là thao tác **ghi** (import BCTC) → thuộc **DATA/GOV**, không thuộc TSX (consumer) | Trung bình | TSX-002a **đọc** danh mục nguồn (`GET /insight/sources`) và hiển thị provenance; việc **gọi import** để ở tầng DATA (màn nạp dữ liệu) | Thêm màn "Nạp dữ liệu nguồn" ở nhóm DATA, hoặc công bố rõ trong IA rằng nạp nguồn là thao tác ngoài TSX |

---

## §9. Lỗi artifact đã phát hiện (trước reset)

| # | Lỗi | Màn | Mức | Xử lý |
|---|-----|-----|-----|-------|
| 1 | Dữ liệu **hardcode** trong VM, không gọi API | 001a, 002a, 003a, 101a, 102a | Cao | Viết lại VM dùng `tsxApi` |
| 2 | Key i18n shorthand `TSX001A_1`, `TSX003_TITLE` (title còn chứa "TSX003") | 001a, 002a, 003a, 101a, 102a | Trung bình | Đổi sang key mô tả |
| 3 | **FX board bịa** — 5 cặp + bid/ask/spread không có trong bất kỳ contract nào | 001b | Cao | Reset về `cf/fx-policy` (1 cặp USD/VND) + DOMAIN_GAP-TSX-03 |
| 4 | `Math.random()` sinh giá trị → **không tái lập được**, không test được | 001b | Cao | Bỏ hoàn toàn |
| 5 | Export **bịa** progress/blob/downloadUrl/fileSize/rowCount | 001c | Cao | Reset về `jobs/enqueue` + `jobs/{id}` + DOMAIN_GAP-TSX-04 |
| 6 | `PUT /settings/ts/views` được nhắc trong SPEC nhưng **không tồn tại** | 001a | Cao | Xoá khỏi SPEC; TSX-101 dùng client preference |
| 7 | 5 key nav `NAV_TSX_FX/MATCH/RECON/RULES/AUDIT` không màn nào dùng | nhóm | Thấp | Xoá |
| 8 | Nhãn nav "Giao dịch" / "Không gian giao dịch" / "Kỳ giao dịch" — sai domain | nhóm | Trung bình | Đổi theo §7 |
| 9 | 3 màn được gọi là "Tab" nhưng có route riêng | 001b, 001c, 002b | Trung bình | Gọi là **màn con** (child screen) |
| 10 | File `domain/service/` + `domain/usecase/` mô tả domain khác hẳn (tax report · api keys · scheduled jobs · preset packs · "validate horizon reduction") | 001a, 002a, 003a, 101a, 102a | Cao | **Đã xoá toàn bộ**; ALGO/UC nội tuyến trong `domain/design.md` §10 |

---

## §10. Invariant (không được vi phạm)

1. Không màn TSX nào **ghi** vào BCTC, formula registry hay trạng thái chứng thực.
2. Mọi số đo hiển thị đều **trace được** về 1 endpoint thật (`insight/*`, `formulas/catalog`).
3. Số `null` / kỳ `missing` **không** được hiển thị thành `0` (BR-TSX-004).
4. Mọi hành động ghi đều có **command thật** — không có nút chỉ đổi trạng thái UI.
   *Ngoại lệ đã khai báo:* `TSX-101a` (saved view) và `TSX-001c` (lịch sử export) là **client-side** —
   2 màn này **phải** nói rõ trên UI rằng dữ liệu nằm trên máy này (BR-TSX-033 · BR-TSX-025).
5. `TSX-102a` không được ghi field của `SYS-105` (BR-TSX-010).
6. Mọi khoảng/mốc thời gian phải là `periodId` dạng `YYYY-Qn` / `YYYY-MM` / `YYYY` — không dùng nhãn tự do.
7. Không hiển thị field không tồn tại trong contract: `bid`/`ask`/`spread` (BR-TSX-021) ·
   `downloadUrl`/`fileSize`/`rowCount` (BR-TSX-024) · `savedViewId` · `bid/ask` ở TSX-003a.
8. Mọi ô "không tính được" **luôn** phải kèm lý do — không được điền `0` (BR-TSX-030).
9. Tập chỉ tiêu của 1 view không vượt quá **8** (BR-TSX-012 · BR-TSX-032).
10. Mọi màn singleton dùng prefix i18n **không hậu tố variant**: `TSX003_` · `TSX101_` · `TSX102_`.

---

## §11. Điều kiện đủ điều kiện cho vertical slice

- [x] 8/8 màn có contract thật hoặc gap đã đăng ký
- [x] SoT cấp nhóm + SoT screen system
- [x] SPEC 14 section cho 8/8 màn
- [x] `domain/design.md` + `entity/design.md` cho 8/8 màn (ALGO/UC nội tuyến — đã xoá `domain/service/` + `domain/usecase/` legacy)
- [x] i18n vi/en parity 1–1 sinh từ VM (54 · 34 · 39 · **69** · 23 · 29 · 36 · 33 key) + bundle chung `TSXMD_` (99 key)
- [x] HTML mock khớp layout (8/8)
- [x] Prototype: VM + view + css + test cho 8/8 màn
- [x] `vue-tsc --noEmit` pass
- [x] `vitest run` pass — **61 file / 1055 test**
- [x] `vite build` pass
- [x] `validate_spec_structure.py` pass — **8/8 SPEC OVERALL PASS**
- [x] **Vertical slice dữ liệu thật** (TSX-002a): nguồn ngoài → domain → app → API → UI (xem §12)
- [x] **Metric Detail Workspace** dùng chung 8 màn TSX (xem §13)
- [x] Workspace có **8 tab** (thêm tab "Biểu đồ" — cùng chuỗi kỳ với tab "Lịch sử", bấm 1 điểm để mở kỳ)
- [x] Tài liệu workspace đồng bộ 8/8 màn: SPEC §4.4–4.7 · §6 · §7 · §10 · §14 + `domain/design.md` + `entity/design.md`
- [ ] **Backend đóng DOMAIN_GAP-TSX-01/02/03/04** — điều kiện để gọi là "đã implement" thật

### 11.1 Kết quả verify (2026-10-20)

| Hạng mục | Lệnh | Kết quả |
|----------|------|---------|
| Type check | `npm run type-check` (`vue-tsc --noEmit`) | PASS — 0 error |
| Unit test | `npx vitest run --reporter=basic` | PASS — 61 file / 1055 test |
| Build | `npm run build` (`vue-tsc && vite build`) | PASS — built in ~4.3s |
| SPEC validator | `python .claude/skills/uk-design/scripts/validate_spec_structure.py <SPEC.md>` | PASS — 8/8 |
| i18n parity | so `i18n.vi` trong VM ↔ `i18n/{vi,en}.json` | PASS — 0 thiếu / 0 thừa / vi≡en |
| Mock notice (GAP-06) | `isTsxApiMock()` → `*_MOCK_NOTICE` trong VM + view + HTML mock | PASS — 8/8 màn (54 · 34 · 39 · **69** · 23 · 29 · 36 · 33 key) |
| SPEC §13 ↔ bundle | so JSON trong `SPEC.md §13` ↔ `i18n/{vi,en}.json` | PASS — 8/8, 0 thiếu / 0 thừa |
| HTML mock ↔ i18n | `data-i18n` trong `tsx-*.html` ⊂ bundle vi/en | PASS — 8/8, 0 thiếu (002a: 59 key) |
| HTML tag balance | cân bằng thẻ mở/đóng trong 8 mock | PASS — 8/8 |
| Tài liệu 8 màn (idempotent) | `node scripts/patch-tsx-workspace-docs.cjs --check` | PASS — 24/24 file SKIP (đã có marker) |
| Backend test | `pytest uk.core/tests/test_insight_real_data.py uk.core/tests/test_insight_metric_detail.py -q` | PASS — **57 test** (24 + 33) |
| Registry `GET /insight/metrics` | `test_api_metrics_*` (3 test mới) | PASS — 8 mã registry khớp SSOT domain |

> ⚠ Validator in **warning** §13 ("expected prefix 'TSX001A_'" / "'TSX003_'") — đây là thông báo
> nhắc quy tắc canonical, **không phải lỗi**: prefix đang dùng khớp đúng quy tắc
> (sibling group → `TSX001A_`; singleton group → `TSX003_` · `TSX101_` · `TSX102_`).

---

## §12. Vertical slice dữ liệu thật (TSX-002a) — 2026-10-20

> Mục tiêu: chứng minh **một luồng E2E** từ dữ liệu thật của doanh nghiệp thật tới màn hình,
> kèm provenance công khai — thay cho prototype dựa trên số tự chế.

### 12.1 Nguồn thật đã dùng

| Hạng mục | Giá trị |
|----------|---------|
| Nguồn | **SEC EDGAR — XBRL company facts** (`https://data.sec.gov/api/xbrl/companyfacts/CIK{cik10}.json`) |
| Doanh nghiệp | **Alphabet Inc.** — CIK `0001652044` |
| Chuẩn kế toán | **US GAAP** (taxonomy `us-gaap`) · đơn vị **USD** |
| Kỳ | **năm tài chính** → `periodId = YYYY-FY` (grain `Y`) |
| Bộ dữ liệu dùng trong test | `uk.core/tests/fixtures/sec_edgar_companyfacts_sample.json` — 17 tag · FY2023–FY2025 · **chỉ 10-K** |

> ⚠ **Phạm vi:** số liệu **US GAAP của Alphabet** — dùng để chứng minh luồng và kiểm chứng
> công thức, **không** phải số liệu của doanh nghiệp Việt Nam và **không** phải TT99.
> Mô hình Altman Z″ ước lượng cho **thị trường mới nổi / phi sản xuất** ⇒ áp dụng cho Alphabet
> là **ngoài phạm vi ước lượng gốc** — điều này được công bố trong `limitations` của provenance
> và hiển thị trên màn.

### 12.2 Chuỗi dữ liệu

```
SEC EDGAR (JSON XBRL)
  └─ func.app.insight.sources.sec_edgar      → chuẩn hoá về internal code (TT99) + provenance kỳ
      └─ func.dom.insight.statement_map      → schema ánh xạ (mã nội bộ ↔ tag XBRL)
          └─ POST /api/v1/insight/bctc/import (khối `source`)
              └─ InsightService.importBulk   → PeriodFact (kỳ + statements + source + dataStatus)
                  └─ func.dom.insight.calculators  → DuPont · ROIC/EVA · Z″ (pure, kèm provenance)
                      └─ func.app.insight.insight_app_service → pack phẳng + metrics[] + provenance
                          └─ GET /api/v1/insight/sources     → danh mục nguồn + tham số + giới hạn
                              └─ prototype TSX-002a          → ma trận + panel provenance + dataStatus
```

### 12.3 Quy ước thang đo (đã chốt — BR-TSX-043)

| Khoá phẳng | Giá trị (bộ mô phỏng) | `unit` | `scale` (khi hiển thị) |
|-------------|------------------------|--------|-----------------------|
| `dupont.profitMargin` | 0.2261 (**phân số**) | `ratio` | **100** → 22.61% |
| `dupont.roe` | 0.1850 (**phân số**) | `ratio` | **100** → 18.50% |
| `dupont.assetTurnover` · `equityMultiplier` | 0.36 · 2.27 (hệ số) | `ratio` | 1 |
| `roic.roicPct` · `spreadPct` · `waccPct` | 14.27 (**phần trăm**) | `percent` | 1 |
| `roic.nopat` · `investedCapital` · `eva` | VND | `money` | 1 |
| `zscore.z` | 5.65 (điểm) | `score` | 1 |

> Giá trị cột 2 lấy từ **bộ mô phỏng** (fixture) để mô tả quy ước; giá trị **thật** của
> Alphabet FY2024 nằm ở §12.5 (Z″ = 10.5156, ROIC = 29.9565%, ROE = 30.7976%).

> `metrics[x].value` **bằng đúng** giá trị khoá phẳng → UI dùng được cả hai, không phải đoán.
> `metrics[x].scale` là nơi **duy nhất** ghi "nhân 100 khi hiển thị".

### 12.4 Mô hình + provenance (đăng ký ở `func.dom.insight.model_provenance`)

| Mã dòng | `modelId` | Công thức | Tài liệu gốc | Giới hạn đã công bố |
|---------|-----------|-----------|--------------|--------------------|
| `#30` | `DUPONT_3STEP` | ROE = Biên LN ròng × Vòng quay TS × Đòn bẩy | Subramanyam 11th ed. · Robinson 3rd ed. | Cấu trúc phân tích (không phải chuẩn kế toán) · vốn chủ ≤ 0 ⇒ **không áp dụng** |
| `#234` `#233` `#141` | `ROIC_DAMODARAN_2007` | ROIC = EBIT×(1−t)/IC · EVA = NOPAT − WACC×IC | A. Damodaran (2007), NYU Stern | IC **cuối kỳ** (Damodaran dùng đầu kỳ) · WACC là **tham số cấu hình** |
| `#257` | `ALTMAN_Z_DOUBLE_PRIME_1995` | Z = 3.25 + 6.56·X1 + 3.26·X2 + 6.72·X3 + 1.05·X4 | Altman & Hartzell (1995) · Altman & Hotchkiss (2019) · Altman (2017) | Ước lượng cho **thị trường mới nổi/phi sản xuất** · vùng xám **không** phải xác suất phá sản — xem **DOMAIN_GAP-TSX-10** |

### 12.5 Kiểm chứng bằng số thật (Alphabet FY2024)

| Chỉ tiêu | Số từ 10-K | Kết quả tính | Khớp |
|-----------|-------------|--------------|------|
| Doanh thu (`DT`) | 350.018.000.000 | — | — |
| LN sau thuế (`LNST`) | 100.118.000.000 | — | — |
| Tổng tài sản (`TS`) | 450.256.000.000 | — | — |
| Vốn chủ (`VCSH`) | 325.084.000.000 | — | — |
| Biên LN ròng (#30.1) | 100.118 / 350.018 | 0.28604 (28.60%) | ✓ |
| Vòng quay TS (#30.2) | 350.018 / 450.256 | 0.77738 (lần) | ✓ |
| Đòn bẩy (#30.3) | 450.256 / 325.084 | 1.38505 (lần) | ✓ |
| ROE (#30) | 100.118 / 325.084 | 0.30798 (30.80%) | ✓ |
| NOPAT (EBIT × (1−t)) | EBIT 112.390.000.000 · t = THUE/PBT = 0.16440 | 93.913.633.685 | ✓ |
| IC (VCSH + nợ có trả lãi − tiền) | 325.084 + 10.883 + 0.999 − 23.466 | 313.500.000.000 | ✓ |
| ROIC (#234) | 93.914 / 313.500 | 29.9565% | ✓ |
| Spread (#233) | 29.9565% − 11.15% | 18.8065% | ✓ |
| EVA (#141) | 93.914 − 0.1115 × 313.500 | 58.958.383.685 | ✓ |
| Z″ (#257) | X1 0.16566 · X2 0.54432 · X3 0.24961 · X4 2.59710 | Z = 10.5156 → **An toàn** | ✓ |

> Bộ test: `uk.core/tests/test_insight_real_data.py` (24 test) — gồm kiểm chứng **API E2E**
> (`POST /bctc/import` với khối `source` → `dataStatus = real`, `stubApp = false`).

### 12.6 Kết quả verify của đợt này

| Hạng mục | Lệnh | Kết quả |
|----------|------|---------|
| Backend test | `pytest tests/test_insight_real_data.py tests/test_insight_parity.py tests/test_formula_insight_eva_w25.py -q` | PASS — **28 test** |
| Type check | `npm run type-check` (`vue-tsc --noEmit`) | PASS — 0 error |
| Unit test (TSX) | `npx vitest run src/views/tsx src/services/tsxApi.test.ts` | PASS — **9 file / 163 test** |
| Unit test (toàn prototype) | `npx vitest run --reporter=basic` | PASS — **59 file / 1026 test** |
| Build | `npm run build` | PASS — built in ~4.8s |
| SPEC validator | `validate_spec_structure.py` (8 SPEC TSX) | PASS — 8/8 `OVERALL: PASS` |
| i18n parity | so `i18n.vi` ↔ `i18n/{vi,en}.json` ↔ `SPEC.md §13` | PASS — 002a: 67 key, 0 thiếu / 0 thừa; 75 màn: 0 mismatch |
| SPEC §13 ↔ bundle | `check-spec13.cjs` | PASS — 8/8 |
| HTML mock ↔ i18n + tag balance | `check-tsx-html-i18n.mjs` · `check-html.mjs` | PASS — 8/8 |

> ⚠ **Giới hạn trung thực:** nguồn thật đã chứng minh cho **luồng TSX-002a**. 7 màn còn lại vẫn
> đọc chuỗi chỉ tiêu từ **cùng** contract `insight/*` (nên tự động hưởng `metrics[]` · `provenance` ·
> `dataStatus`), nhưng **chưa** có màn nào tự nạp nguồn ngoài trên UI — việc đó thuộc
> **DOMAIN_GAP-TSX-11** (xem §8, đề xuất bổ sung).

---

## §13. Metric Detail Workspace — màn *Chi tiết chỉ tiêu* dùng chung 8 màn TSX (2026-10-20)

### 13.1 Vấn đề gốc & quyết định

Cả 8 màn TSX đều nhìn vào **cùng một** chỉ tiêu nhưng mỗi màn chỉ thấy một phần:

| Màn | Thấy gì | Không thấy gì |
|-----|---------|---------------|
| TSX-001a | giá trị KPI + bảng theo kỳ | đầu vào · công thức · nguồn · lịch sử |
| TSX-002a | ma trận chỉ tiêu × kỳ | lịch sử · kiểm chứng · dòng số liệu gốc |
| TSX-002b | Δ% kỳ so kỳ | giá trị tuyệt đối · công thức |
| TSX-003a | so sánh 2 kỳ | chuỗi lịch sử · nguồn |

⇒ Nếu mỗi màn tự dựng, cùng một con số sẽ **hiện khác nhau** giữa các màn (một màn gọi
`/dupont`, màn khác gọi `/roic`, màn thứ ba tự tính lại Δ%).

**Quyết định:** **một** endpoint · **một** hợp đồng · **một** component dùng chung.

| Hạng mục | Giá trị |
|----------|---------|
| Endpoint (UI → backend) | `POST /api/v1/insight/metric-detail` — body `{orgTaxId, metricCode, periodId}` |
| Endpoint (registry) | `GET /api/v1/insight/metrics` — danh sách chỉ tiêu hỗ trợ workspace |
| Hợp đồng | `func.dom.insight.metric_detail.MetricDetail.as_dict()` → `MetricDetailDto` (TS) |
| Domain thuần | `func.dom.insight.metric_detail` · `func.dom.insight.period_compare` · `func.dom.insight.metric_definitions` |
| Component (FE) | `src/components/tsx/MetricDetailWorkspace.vue` (+ `tsxMetricDetail.style.css`) |
| State (FE) | `src/views/tsx/tsxMetricDetailState.ts` — **singleton** cho cả nhóm TSX |
| Logic + i18n (FE) | `src/views/tsx/tsxMetricDetail.ts` — namespace `TSXMD_` (99 key) |
| Bundle i18n chung | `.claude/screens/TSX/_shared/i18n/{vi,en}.json` (`screenId = TSX_SHARED`) |

### 13.2 Cấu trúc payload `metric-detail`

```
metric          {code, label, pack, field, unit, scale, displayUnit, modelId, description}
periodId        kỳ đang xem
value           {value, status, reason, unit, scale, method}
displayValue    value × scale (null khi không tính được)
dataStatus      real | fixture | partial | empty
provenanceStatus verified | partial | none
certStatus      trạng thái chứng thực của kỳ
source          {sourceId, sourceLabel, filedAt, accessionNumbers, accountingStandard, currency, …}
history[]       chuỗi kỳ (value, status, reason, unit, scale, dataStatus, grain, …)
comparisons[]   {PREVIOUS, YOY} — value, delta, deltaPct, status, reason
inputs[]        dòng đầu vào (code, label, role, unit, value, sourceTag, accession, derived)
steps[]         bước tính (expression, value, unit, scale) — giá trị do Domain tính sẵn
sourceFacts[]   dòng số liệu GỐC (tag, unit, value, accession, filed, filingUrl, derived)
matrix          {columns[], rows[], cells[]} — chỉ tiêu × kỳ
dependencies    {dependsOn[], dependents[]}
consistency[]   {checkId, label, status: PASS|FAIL|SKIPPED, expected, actual}
model           {modelId, label, formula, source, scope, limitations}
warnings[]      cảnh báo (VD: kỳ không giữ dòng số liệu gốc)
```

Mã lỗi ổn định (HTTP 404, body `{code, message}`): `METRIC_NOT_SUPPORTED` · `NO_DATA` · `PERIOD_NOT_FOUND`.

### 13.3 Quy tắc bất di bất dịch (đã kiểm chứng bằng test)

| # | Quy tắc | Thực thi ở đâu |
|---|---------|----------------|
| 1 | **Thiếu dữ liệu ≠ 0** — mọi ô mang `status` + `reason` (mã ổn định) | `metric_detail.py` + `metric_result.py` |
| 2 | **Không bịa dữ liệu nguồn** — `sourceFacts` rỗng ⇒ `provenanceStatus = none` + cảnh báo | `_detailWarnings` + `provenance_status` |
| 3 | **`dataStatus = real`** chỉ khi có bằng chứng filing (`accessionNumbers` / `accession` / `facts[].accession`) | `func.dom.insight.period.has_filing_evidence` |
| 4 | **So sánh chỉ trong cùng grain** (`Y`/`Q`/`M`) — khác grain ⇒ `NOT_COMPARABLE` | `func.dom.insight.period_compare.same_grain` |
| 5 | **`deltaPct = (v_t − v_{t−1}) / |v_{t−1}| × 100`** — mẫu số 0 / thiếu ⇒ `null` | `period_compare.delta_pct` |
| 6 | **Công thức không tính lại ở UI** — `steps`/`consistency` do Domain tính sẵn | `build_steps` · `build_consistency` |
| 7 | **Đồ thị phụ thuộc là DAG** — `#30 → #30.1/#30.2/#30.3` · `#233 → #234` · `#141 → #234` | `metric_definitions.has_dependency_cycle` |
| 8 | **Scale do Domain quyết định** — `ratio`+`scale=100` ⇒ `%`; `ratio`+`scale=1` ⇒ `×`; `percent` ⇒ `%` | `func.dom.insight.metric_definitions` |

> ⚠ Quy tắc 8 là điểm dễ sai nhất: `dupont.roe` là **phân số** (hiển thị 30.80%) còn
> `dupont.assetTurnover` là **hệ số lần** (0.78×) — cùng `unit = ratio` nhưng `scale` khác nhau.

### 13.4 Tích hợp 8 màn — entry point & chế độ

Quy tắc: màn **có** danh tính chỉ tiêu trong ngữ cảnh (dòng / ô / KPI) ⇒ mở thẳng chỉ tiêu
(`metric`); màn **không** hiển thị giá trị chỉ tiêu nào ⇒ mở ở chế độ **chọn chỉ tiêu** (`picker`).

| Màn | Entry point | Chế độ |
|-----|-------------|--------|
| TSX-001a | nút *Chi tiết chỉ tiêu* trên từng KPI + bấm mã chỉ tiêu trong bảng | `metric` |
| TSX-001b | nút *Chi tiết chỉ tiêu* ở Z-CMD (màn quy đổi tiền tệ — không có giá trị chỉ tiêu) | `picker` |
| TSX-001c | nút *Chi tiết chỉ tiêu* ở Z-CMD (màn xuất dữ liệu — không có giá trị chỉ tiêu) | `picker` |
| TSX-002a | bấm **ô ma trận** (chỉ tiêu × kỳ) | `metric` |
| TSX-002b | bấm mã chỉ tiêu trong bảng biến động / tên chỉ tiêu trong bảng nổi bật | `metric` |
| TSX-003a | bấm mã chỉ tiêu trong bảng so sánh (mở tại kỳ gốc) | `metric` |
| TSX-101a | bấm mã chỉ tiêu trong catalog (**chỉ** chỉ tiêu có trong registry workspace) | `metric` |
| TSX-102a | nút *Chi tiết chỉ tiêu* ở Z-CMD (màn định nghĩa spine kỳ) | `picker` |

> ⚠ TSX-101a: catalog chỉ tiêu **rộng hơn** registry workspace (`#1` · `#88` · `#530` chưa có
> workspace) ⇒ nút chỉ hiện cho mã có thật trong `GET /insight/metrics` (nạp qua
> `detailCodes`), tránh mở ra lỗi `METRIC_NOT_SUPPORTED`.

### 13.5 Frontend — cấu trúc & ràng buộc

- **Component chỉ hiển thị** — không gọi API, không tính toán. Mọi I/O nằm trong
  `useMetricDetailWorkspace()` (`src/views/tsx/tsxMetricDetail.ts`).
- **State là singleton** cho cả nhóm TSX (`tsxMetricDetailState.ts`) ⇒ cùng một chỉ tiêu
  mở ở màn nào cũng thấy **cùng** trạng thái, **cùng** số liệu.
- **Overlay** dùng `position: fixed` (không Teleport, không `ModalHost`) — `ModalHost.vue` giới
  hạn 560px, không đủ cho bảng đầu vào + ma trận.
- **i18n**: namespace `TSXMD_` nằm ở **bundle chung** `_shared/i18n/{vi,en}.json`
  (`screenId = TSX_SHARED`) — **không** đưa `TSXMD_` vào §13 của từng màn (quy tắc §13 canonical).
  Mỗi màn chỉ thêm 2 khoá riêng (`TSXxxx_DETAIL_OPEN` · `TSXxxx_DETAIL_HINT`).
- **8 tab**: Tổng quan · Lịch sử · Biểu đồ · Bảng đầu vào · Ma trận · Công thức · Dữ liệu nguồn · Provenance.

### 13.6 Kết quả verify của đợt này

| Hạng mục | Lệnh | Kết quả |
|----------|------|---------|
| Backend test | `pytest uk.core/tests/test_insight_real_data.py uk.core/tests/test_insight_metric_detail.py -q` | PASS — **57 test** (24 + 33) |
| Type check + build | `npm run build` (`vue-tsc --noEmit` + `vite build`) | PASS — 0 error, built in ~4.3s |
| Unit test (component) | `npx vitest run src/components/tsx/MetricDetailWorkspace.test.ts` | PASS — **24 test** (8 tab + chart + lịch sử bấm được + ô ma trận + sort/lọc dữ liệu nguồn) |
| Unit test (toàn prototype) | `npx vitest run` | PASS — **61 file / 1055 test** |
| i18n generator | `node scripts/gen-tsx-i18n.mjs` | PASS — 8 bundle màn + **1 bundle chung (99 key `TSXMD_`)** |
| SPEC §13 ↔ bundle | `node scripts/sync-tsx-spec13.cjs --check` | PASS — 8/8 màn khớp (54/34/39/69/23/29/36/33) |
| SPEC structure | `python .claude/skills/uk-design/scripts/validate_spec_structure.py <SPEC.md>` | PASS — 8/8 SPEC |
| HTML mock ↔ i18n + thẻ | `node scripts/check-tsx-html-i18n.cjs` | PASS — 8/8 mock (i18n hợp lệ, thẻ cân bằng) |
| Tài liệu 8 màn | `node scripts/patch-tsx-workspace-docs.cjs` | PASS — SPEC + domain/design.md + entity/design.md của 7 màn còn lại (002a làm thủ công) |
| Tài liệu 8 màn (chạy lại) | `node scripts/patch-tsx-workspace-docs.cjs --check` | PASS — 24/24 file SKIP ⇒ idempotent, không ghi trùng |

### 13.7 Bảng trạng thái theo năng lực (VERIFIED · PARTIAL · BLOCKED)

| # | Năng lực | Trạng thái | Bằng chứng | Còn thiếu |
|---|----------|-----------|-----------|----------|
| 1 | **Vertical slice dữ liệu thật** (SEC → domain → app → API → UI) | **VERIFIED** | `test_insight_real_data.py` (24 test) + `test_insight_metric_detail.py` (33 test) = **57 PASS** | — |
| 2 | **Hợp đồng `metric-detail` dùng chung** cho 8 màn | **VERIFIED** | 1 endpoint + 1 registry; `MetricDetailDto` khớp `MetricDetail.as_dict()`; SPEC §10 của 8/8 màn | — |
| 3 | **Workspace 8 tab** (Tổng quan · Lịch sử · **Biểu đồ** · Đầu vào · Ma trận · Công thức · Nguồn · Provenance) | **VERIFIED** | 24 test component; mock 002a có đủ 8 tab; i18n `TSXMD_` 99 key vi≡en | — |
| 4 | **Thiếu dữ liệu ≠ 0** + mã lý do ổn định | **VERIFIED** | BR-TSX-048 + `period_compare.delta_pct` (`null` khi mẫu số 0) | — |
| 5 | **Không bịa dữ liệu nguồn** (`provenanceStatus = none` khi `sourceFacts` rỗng) | **VERIFIED** | BR-TSX-047 + test `sourceFacts == []` ⇒ `provenanceStatus = none` + warning | — |
| 6 | **`dataStatus = real` chỉ khi có bằng chứng filing** | **VERIFIED** | `has_filing_evidence` (accession) — test E2E import BCTC | — |
| 7 | **Registry chỉ tiêu** (`GET /insight/metrics`) | **VERIFIED** | 3 test registry; 8 mã khớp SSOT domain | — |
| 8 | **Tài liệu 8 màn đồng bộ workspace** (SPEC §4.4–4.7 · §6 · §7 · §10 · §14 + domain + entity) | **VERIFIED** | `patch-tsx-workspace-docs.cjs --check` ⇒ 24/24 SKIP; validator 8/8 PASS | — |
| 9 | **Nạp nguồn ngoài từ UI** (import BCTC trên màn TSX) | **PARTIAL** | Đọc `GET /insight/sources` + `POST /insight/bctc/import` **chỉ** trong test backend | Màn nạp dữ liệu thuộc tầng DATA (DOMAIN_GAP-TSX-11) |
| 10 | **Mở workspace từ dữ liệu thật trên màn khác TSX-002a** | **PARTIAL** | 7 màn còn lại đọc cùng contract `insight/*` (tự hưởng `metrics[]` · `provenance` · `dataStatus`) | Chưa màn nào tự nạp nguồn ngoài trên UI (GAP-11) |
| 11 | **Backend đóng DOMAIN_GAP-TSX-01/02/03/04** | **BLOCKED** | Xử lý tạm thời client-side đã ghi ở §8 | Cần quyết định ở tầng backend (saved view · tách `sys/period` · bảng tỷ giá · handler export) |
| 12 | **Cập nhật catalog `#257` (Altman Z″ vs EM Score)** | **PARTIAL** | Màn 002a hiện nhãn "Altman Z″" + `modelId = ALTMAN_Z_DOUBLE_PRIME_1995` | Catalog backend chưa sửa ⇒ mã `#257` vẫn lệch (GAP-10) |

> ⚠ `validate-specs.cjs` (STEP-3 v3) **không** áp dụng cho nhóm TSX: nó đòi khoá i18n dạng
> `{PREFIX}_{N}` + `§4.5/§4.6` — quy ước của CAS002_19. Validator chuẩn của dự án cho SPEC
> 14 section là `.claude/skills/uk-design/scripts/validate_spec_structure.py` (PASS 8/8).
