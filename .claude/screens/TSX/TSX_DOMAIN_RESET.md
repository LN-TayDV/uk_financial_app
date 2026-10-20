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
- [x] i18n vi/en parity 1–1 sinh từ VM (52 · 32 · 37 · 23 · 21 · 27 · 34 · 31 key)
- [x] HTML mock khớp layout (8/8)
- [x] Prototype: VM + view + css + test cho 8/8 màn
- [x] `vue-tsc --noEmit` pass
- [x] `vitest run` pass — **58 file / 1010 test**
- [x] `vite build` pass
- [x] `validate_spec_structure.py` pass — **8/8 SPEC OVERALL PASS**
- [ ] **Backend đóng DOMAIN_GAP-TSX-01/02/03/04** — điều kiện để gọi là "đã implement" thật

### 11.1 Kết quả verify (2026-10-20)

| Hạng mục | Lệnh | Kết quả |
|----------|------|---------|
| Type check | `npm run type-check` (`vue-tsc --noEmit`) | PASS — 0 error |
| Unit test | `npx vitest run --reporter=basic` | PASS — 58 file / 1010 test |
| Build | `npm run build` (`vue-tsc && vite build`) | PASS — built in ~4.7s |
| SPEC validator | `python .claude/skills/uk-design/scripts/validate_spec_structure.py <SPEC.md>` | PASS — 8/8 |
| i18n parity | so `i18n.vi` trong VM ↔ `i18n/{vi,en}.json` | PASS — 0 thiếu / 0 thừa / vi≡en |
| Mock notice (GAP-06) | `isTsxApiMock()` → `*_MOCK_NOTICE` trong VM + view + HTML mock | PASS — 8/8 màn (52 · 32 · 37 · 23 · 21 · 27 · 34 · 31 key) |
| SPEC §13 ↔ bundle | so JSON trong `SPEC.md §13` ↔ `i18n/{vi,en}.json` | PASS — 8/8, 0 thiếu / 0 thừa |

> ⚠ Validator in **warning** §13 ("expected prefix 'TSX001A_'" / "'TSX003_'") — đây là thông báo
> nhắc quy tắc canonical, **không phải lỗi**: prefix đang dùng khớp đúng quy tắc
> (sibling group → `TSX001A_`; singleton group → `TSX003_` · `TSX101_` · `TSX102_`).
