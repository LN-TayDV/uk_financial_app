# TSX-001c — Xuất dữ liệu (Data export)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Child Screen (Command / Transaction)     |
| **Phân hệ**     | TSX — Time Series Analytics (Core)        |
| **Parent**      | TSX-001a — Workspace đa kỳ               |
| **Menu**        | Phân tích đa kỳ → Workspace đa kỳ → Xuất dữ liệu |
| **Persona chính** | CFO, KTT, Chuyên viên báo cáo        |
| **Priority**    | P1                                       |
| **Độ chín**     | B                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | R-fin-L-12 Dashboard / Matrix             |
| **Bounded Context** | SYS — Job & Task Orchestration (Core · Jobs Service) |
| **Damodaran BC** | BC-3 (Time Spine) · BC-5 (Performance KPIs) |
| **Route**       | `/view/tsx/001/c`                        |
| **API**         | `POST /api/v1/jobs/enqueue` · `GET /api/v1/jobs/{job_id}` · `POST /api/v1/insight/{periods,dupont,roic,zscore}` · `GET /api/v1/sys/period` |
| **Nguồn SoT**   | `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T7) · §5 (BR-TSX-015, BR-TSX-016) · §8 (GAP-04) |

---

## §1 Mục đích

Cho phép **xuất chuỗi chỉ tiêu theo kỳ** ra tệp, theo 2 bước rõ ràng:

1. **Cấu hình xuất** — định dạng tệp (CSV) · các cột dữ liệu cần xuất (5 cột) · dải kỳ.
2. **Tạo job xuất** — `POST /api/v1/jobs/enqueue` với `jobType = 'tsx.export'`, theo dõi
   `GET /api/v1/jobs/{job_id}` đến khi `status = "DONE"`.
3. **Tải tệp (bản cục bộ)** — tệp được dựng **client-side** từ dữ liệu đang có trong bộ nhớ.

> ⚠ **DOMAIN_GAP-TSX-04 — backend không sinh file.**
> Handler mặc định của `POST /api/v1/jobs/enqueue` chỉ trả `{"ok": true, "echo": body}` —
> **không** tạo `downloadUrl` / `fileSize` / `rowCount`.
> → Màn này theo dõi `status`/`progress` **thật** của job, nhưng **tệp được tạo ở máy người dùng**
> và được ghi rõ trong nhãn: [Tải xuống (bản cục bộ)].
> Bản cũ bịa `downloadUrl` / `fileSize` / `rowCount` — đã xoá hoàn toàn.

## §2 User story

> Là **CFO**, tôi muốn **xuất chuỗi chỉ tiêu theo kỳ ra tệp CSV để gửi HĐQT**,
> để **không phải chụp màn hình từng bảng**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ TSX-001a → nút [Xuất dữ liệu], hoặc deep-link `/view/tsx/001/c`.
- **Không** yêu cầu tham số bắt buộc — màn deep-link tự đủ.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/tsx/001/c` → TSX-001c (không cần param) |
| **Entry point** | Không — màn con, chỉ mở được từ TSX-001a |
| **Phân cấp** | `parentScreen: 'TSX001A'` — TSX-001a là cha |
| **Ngữ cảnh** | `inherits = []`, `requiredParams = []` |
| **restoreOnBack** | `['tsxRange', 'tsxMetrics']` — khi quay lại TSX-001a, giữ dải kỳ & tập chỉ tiêu |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-001a | [Xuất dữ liệu] | TSX-001c | `router.push({name:'TSX001C', query:{from,to}})` |
| TSX-001c | [Quay lại Workspace đa kỳ] | TSX-001a | `router.push({name:'TSX001A'})` |

> Màn cha truyền `?from=&to=`; TSX-001c **ưu tiên** giá trị trong URL qua
> `applyRangeFromQuery()` (`src/views/tsx/tsxSeries.ts`) → mở độc lập vẫn dùng được dải mặc định.

## §4 Layout (wireframe)

> **Business Pattern:** R-fin-L-12 Dashboard / Matrix — grid 2 cột (form + trạng thái job),
> bảng lịch sử xuất bên dưới. **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-12 Dashboard / Matrix.
**Phù hợp vì:** màn có 2 đối tượng song song — **cấu hình** (form) và **kết quả job** (deflist +
progress). Lịch sử xuất là bảng tra cứu bên dưới, không cần tab.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | Note |
|------|--------------|---------|-----------|------|
| Z-CMD | Top | H1 + subtitle + [Quay lại Workspace đa kỳ] | FP-06, FP-07 | 1 `<h1>` duy nhất |
| Z-WORK | Center | grid 2 cột (form + trạng thái job) · bảng lịch sử xuất | FP-01, FP-02 | Progress bar có `role="progressbar"` |
| Z-ACTION | Bottom | Hint "backend chưa sinh tệp" + [Tải xuống (bản cục bộ)] + [Tạo job xuất] | FP-06 | 2 nút, cả 2 gắn command thật |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-12 Dashboard / Matrix)
┌─ Z-CMD ─────────────────────────────────────────────────────────────────────────────┐
│ Xuất dữ liệu                                          [← Quay lại Workspace đa kỳ]  │
│ Tạo job xuất chuỗi chỉ tiêu theo kỳ và tải về bản cục bộ                          │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────────┤
│ ┌── Cấu hình xuất ────────────────────────┐ ┌── Trạng thái job ───────────────────┐ │
│ │ Định dạng tệp   [ CSV              ▾ ] │ │ Mã job        job-tsx-export-0001   │ │
│ │ Cột dữ liệu                           │ │ Trạng thái    [DONE]                 │ │
│ │  ☑ ROE (%)                             │ │ Tiến độ      100%                   │ │
│ │  ☑ ROIC (%)                            │ │ Tạo lúc      2026-07-15T10:00:00+07 │ │
│ │  ☑ Spread ROIC−WACC (%)                │ │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100%   │ │
│ │  ☐ EVA (VND)                           │ │ Job đã hoàn tất                       │ │
│ │  ☐ Altman Z″                           │ └───────────────────────────────────────┘ │
│ │ Từ kỳ [2025-Q1 ▾]  Đến kỳ [2025-Q4 ▾] │                                                │
│ └────────────────────────────────────────┘                                                │
│ ┌── Lịch sử xuất ──────────────────────────────────────────────────────────────────┐ │
│ │ Mã job │ Trạng thái │ Khoảng kỳ │ Tạo lúc                                        │ │
│ │ job-…  │ DONE       │ 2025-Q1 → 2025-Q4 │ 2026-07-15T10:00:00+07:00                │ │
│ └──────────────────────────────────────────────────────────────────────────────────┘ │
├─ Z-ACTION ──────────────────────────────────────────────────────────────────────────┤
│ Backend chưa sinh tệp — tệp được tạo từ dữ liệu đang có trên máy này.  [Tải][Tạo] │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 5 nguồn được gọi **song song** khi mount (`Promise.all`) — lỗi bất kỳ → ERROR.
- `selectedColumns` mặc định = `['roe','roic','spread']`; bỏ hết → lỗi "Chọn ít nhất một cột dữ liệu."
- `from > to` → lỗi "Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc."
- Vừa tạo job → `screenState = SAVED`, bắt đầu **poll** `GET /jobs/{id}` mỗi 1500 ms.
- `status = "DONE"` → dừng poll, ghi vào lịch sử, bật nút [Tải xuống (bản cục bộ)].
- `status = "FAILED"` → dừng poll, hiện `job.error`, **không** bật nút tải.
- Lịch sử lưu ở `localStorage` khoá `finora.tsx.exportHistory` (tối đa 20 bản ghi) — GAP-04.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| backBtn | Z-CMD | [DES] | ✓ | S | always |
| formSection | Z-WORK | section | ✓ | M | LOADED |
| fieldFormat | Z-WORK | select | ✓ | S | LOADED · 1 option (`csv`) |
| fieldColumns | Z-WORK | fieldset/checkbox | ✓ | M | LOADED · 5 cột |
| fieldColumnsError | Z-WORK | text | — | M | validate lỗi |
| fieldFrom | Z-WORK | select | ✓ | S | LOADED |
| fieldTo | Z-WORK | select | ✓ | S | LOADED |
| fieldRangeError | Z-WORK | text | — | M | validate lỗi |
| jobSection | Z-WORK | section | ✓ | M | LOADED |
| jobId | Z-WORK | deflist | — | S | có `job` |
| jobStatus | Z-WORK | badge | — | S | có `job` |
| jobProgress | Z-WORK | progressbar | — | M | có `job` |
| jobCreatedAt | Z-WORK | deflist | — | S | có `job` |
| jobError | Z-WORK | text | — | M | `status = FAILED` |
| jobPollingHint | Z-WORK | text | — | S | `isPolling` |
| historySection | Z-WORK | section | ✓ | L | LOADED |
| historyTable | Z-WORK | table | — | L | `history.length > 0` |
| historyEmpty | Z-WORK | text | — | M | `history.length === 0` |
| actionHint | Z-ACTION | hint | — | S | always |
| actionDownloadBtn | Z-ACTION | [DES] | ✓ | S | `job.status = DONE` **và** có dòng dữ liệu |
| actionCreateBtn | Z-ACTION | [PRI] | ✓ | S | `canCreate` (form hợp lệ, không đang SAVING) |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | alert | — | L | ERROR **và** chưa có dữ liệu |
| metricDetailWorkspace | Z-DLG (overlay) | panel | ✓ | XL | LOADED · mở ở chế độ chọn chỉ tiêu |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| mount | mount | `getPeriodSpine` + `getInsightPeriods` + `getDupontRange` + `getRoicRange` + `getZScoreRange` (song song) | ALGO-TSX001C-001 | INITIAL → LOADING → LOADED | TSX001C_LOADING |
| fieldFormat | change | set format + validate | ALGO-TSX001C-003 | LOADED → DIRTY | TSX001C_ERROR_FORMAT |
| fieldColumns | change | toggle column + validate | ALGO-TSX001C-003 | LOADED → DIRTY | TSX001C_ERROR_COLUMNS |
| fieldFrom / fieldTo | change | set range + validate | ALGO-TSX001C-003 | LOADED → DIRTY | TSX001C_ERROR_RANGE |
| actionCreateBtn | click | `enqueueExportJob()` | ALGO-TSX001C-002 | DIRTY → SAVING → SAVED | TSX001C_SAVED / TSX001C_ERROR |
| (poll) | timer 1500 ms | `getJob(job.id)` | ALGO-TSX001C-002 | SAVED ⇄ SAVED | TSX001C_JOB_POLLING |
| actionDownloadBtn | click | `buildExportContent()` + Blob download | ALGO-TSX001C-004 | SAVED (không đổi state) | TSX001C_DOWNLOAD_READY |
| backBtn | click | navigate | — | — | — |
| retry | click | reload | ALGO-TSX001C-001 | LOADING → LOADED | TSX001C_RETRY |
| actionDetailBtn (click) | click | `openMetricPicker()` → `GET /api/v1/insight/metrics` (registry) → `POST /api/v1/insight/metric-detail` | ALGO-TSX001C-005 | mở Metric Detail Workspace (chế độ chọn chỉ tiêu) | TSX001C_DETAIL_HINT |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Backend không sinh file | handler `/jobs/enqueue` chỉ echo (GAP-04) | Không có `downloadUrl`/`fileSize`/`rowCount` | Tải tệp **client-side**, nhãn "(bản cục bộ)" + hint Z-ACTION |
| `status = FAILED` | job lỗi ở backend | Hiện `job.error`, **không** bật nút tải | BR-TSX-016 — hiện lỗi + [Thử lại] |
| `status` không phải DONE/FAILED | job còn chạy | Poll tiếp mỗi 1500 ms, hiện "Đang theo dõi job…" | Dừng poll khi unmount (`onUnmounted`) |
| `localStorage` bị chặn | private mode / policy | Lịch sử không lưu được, **không** làm hỏng luồng chính | `try/catch` im lặng |
| Không có dòng dữ liệu | `exportRows.length === 0` | `canDownload = false` | Nút tải disabled |
| Chỉ 1 định dạng | contract không có định dạng khác | Select có 1 option `csv` | `validateForm` chặn format khác |
| Mở chi tiết chỉ tiêu nhưng chỉ tiêu không có trong registry | `METRIC_NOT_SUPPORTED` (HTTP 404) | Overlay hiện lỗi; màn đang xem **không** bị ảnh hưởng | BR-TSX-046 |
| Workspace mở nhưng kỳ không giữ dòng số liệu gốc | `sourceFacts = []` | Tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*; `provenanceStatus = none` — không dựng filing giả | BR-TSX-047 |
| Workspace hiển thị giá trị thiếu | `status ≠ OK` | Hiện `—` kèm mã lý do ổn định — **không** phải `0` | BR-TSX-048 |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| formSection (options) · historySection | ALGO-TSX001C-001 | Nạp 5 nguồn & dựng tập kỳ + 5 cột xuất |
| jobSection · actionCreateBtn · actionDownloadBtn | ALGO-TSX001C-002 | Tạo job & theo dõi `status`/`progress` |
| fieldColumns · fieldFrom · fieldTo | ALGO-TSX001C-003 | Validate cấu hình xuất |
| actionDownloadBtn | ALGO-TSX001C-004 | Dựng nội dung CSV client-side |
| actionDetailBtn | ALGO-TSX001C-005 | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Định dạng tệp | select | ✓ | Chỉ `csv` · validate lỗi nếu khác |
| F2 | Cột dữ liệu | checkbox group | ✓ | 5 cột: `roe` · `roic` · `spread` · `eva` · `zscore` · ≥ 1 (BR-TSX-015) |
| F3 | Từ kỳ | select | ✓ | `availablePeriods` |
| F4 | Đến kỳ | select | ✓ | `availablePeriods` · `from ≤ to` (BR-TSX-003) |
| F5 | Mã job | deflist | — | `job.id` |
| F6 | Trạng thái | badge | — | `job.status` (`QUEUED`/`RUNNING`/`DONE`/`FAILED`) |
| F7 | Tiến độ | progressbar | — | `job.progress` (0–100) |
| F8 | Tạo lúc | deflist | — | `job.createdAt` |
| F9 | Lỗi job | text | — | `job.error` (chỉ khi FAILED) |
| F10 | Mã job (lịch sử) | table cell | — | `history[].jobId` |
| F11 | Khoảng kỳ (lịch sử) | table cell | — | `history[].from` → `history[].to` |

> ⚠ **Cột dữ liệu xuất là 5 chỉ tiêu từ 3 pack `insight/*`** — không phải toàn bộ catalog.
> `roe` ← `dupont.roe` (phân số) · `roic` ← `roic.roicPct` (%) · `spread` ← `roic.spreadPct` (%) ·
> `eva` ← `roic.eva` (VND) · `zscore` ← `zscore.z` (số thập phân).
> ⚠ **Không** có `downloadUrl` / `fileSize` / `rowCount` (GAP-04).

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Nạp dữ liệu nguồn | query | `GET /api/v1/sys/period` + `POST /api/v1/insight/*` | mount / retry | LOADING → LOADED |
| A2 | Tạo job xuất | command | `POST /api/v1/jobs/enqueue` | `canCreate` | SAVING → SAVED + bắt đầu poll |
| A3 | Theo dõi job | query | `GET /api/v1/jobs/{job_id}` | `status ∉ {DONE, FAILED}` | Cập nhật `status`/`progress` |
| A4 | Tải tệp (bản cục bộ) | client-side | — (không có endpoint tải file) | `status = DONE` **và** có dữ liệu | Tải file `.csv` từ Blob |
| A5 | Quay lại Workspace đa kỳ | navigation | — | always | `router.push('TSX001A')` |
| A6 | Thử lại | retry | 5 nguồn | ERROR | LOADING → LOADED |
| A7 | Mở chi tiết chỉ tiêu | query | `POST /api/v1/insight/metric-detail` | LOADED | Mở Metric Detail Workspace (chế độ chọn chỉ tiêu) — BR-TSX-046…048 |

> A4 là **client-side** — không phải command API. Được ghi rõ trong nhãn nút
> [Tải xuống (bản cục bộ)] và hint Z-ACTION (BR-TSX-016, GAP-04).

## §7 API / dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
interface EnqueueJobRequest {
  jobType: string;    // 'tsx.export'
  payload: {
    format: string;       // 'csv'
    metricCodes: string[];// ['roe','roic','spread', …]
    from: string;         // periodId
    to: string;           // periodId
  };
}
```

> `POST /api/v1/jobs/enqueue` — **không có** body riêng của TSX; TSX dùng chung job router.

### 7.2 Result DTO

```typescript
interface JobDto {
  id: string;
  jobType: string;              // 'tsx.export'
  status: string;               // 'QUEUED' | 'RUNNING' | 'DONE' | 'FAILED'
  payload: Record<string, unknown>;
  result: Record<string, unknown>;
  error: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  taskId: string;
  state: string;
  progress: number;             // 0–100
}
```

```typescript
// Nguồn số liệu xuất (3 pack insight/*)
interface DupontPoint { periodId: string; missing: boolean; profitMargin: number|null;
                        assetTurnover: number|null; equityMultiplier: number|null;
                        roe: number|null; certStatus: string; }
interface RoicPoint   { periodId: string; missing: boolean; nopat: number|null;
                        investedCapital: number|null; roicPct: number|null;
                        spreadPct: number|null; eva: number|null; waccPct: number|null;
                        certStatus: string; }
interface ZScorePoint { periodId: string; missing: boolean; x1: number|null; x2: number|null;
                        x3: number|null; x4: number|null; x5: number|null; z: number|null;
                        vung: string|null; certStatus: string; }
interface InsightPeriodStatus { periodId: string; readiness: string; certStatus: string;
                        dupontReady: boolean; certifiedBy: string|null; certifiedAt: string|null; }
interface PeriodSpine { periodId: string; periodLabel: string; asOf: string; grain: string;
                        compareSpan: string; dataStatus: string; availablePeriods: string[]; }
```

### 7.3 Enums

```typescript
// job.status  : 'QUEUED' | 'RUNNING' | 'DONE' | 'FAILED'
// exportFormat: 'csv'  (chỉ 1 giá trị)
// exportColumns: 'roe' | 'roic' | 'spread' | 'eva' | 'zscore'
```


> **Metric Detail Workspace (dùng chung 8 màn TSX)** — hợp đồng đầy đủ:
> `POST /api/v1/insight/metric-detail` body `{orgTaxId, metricCode, periodId}` ⇒ `MetricDetailDto`
> (`metric` · `value` · `displayValue` · `dataStatus` · `provenanceStatus` · `certStatus` · `source` ·
> `history` · `comparisons` · `inputs` · `steps` · `sourceFacts` · `matrix` · `dependencies` ·
> `consistency` · `model` · `warnings`); registry chỉ tiêu: `GET /api/v1/insight/metrics`.
> Mã lỗi ổn định (HTTP 404): `METRIC_NOT_SUPPORTED` · `NO_DATA` · `PERIOD_NOT_FOUND`.
> 8 tab: Tổng quan · Lịch sử · **Biểu đồ** · Bảng đầu vào · Ma trận · Công thức · Dữ liệu nguồn · Provenance.
> Nhãn nằm ở bundle chung `.claude/screens/TSX/_shared/i18n/{vi,en}.json` (namespace `TSXMD_`) —
> chi tiết: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §13.
## §8 Empty / Error states

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi 5 nguồn | "Đang tải dữ liệu nguồn…" | skeleton + `role="status"` |
| `ERROR` (load) | 1 nguồn lỗi **và** chưa có dữ liệu | "Không tải được dữ liệu nguồn" + [Thử lại] | `role="alert"` |
| `SAVING` | đang enqueue job | "Đang tải dữ liệu nguồn…" trên nút | spinner trong nút [Tạo job xuất] |
| `SAVED` | job đã tạo | "Đã tạo job xuất" | badge trạng thái + progress |
| Không chọn cột | `selectedColumns.length === 0` | "Chọn ít nhất một cột dữ liệu." | `role="alert"`, nút [Tạo job xuất] disabled |
| Dải kỳ đảo | `from > to` | "Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc." | `role="alert"`, nút disabled |
| Định dạng sai | `format ≠ 'csv'` | "Định dạng tệp không hợp lệ." | `role="alert"` |
| Job chưa xong | `isPolling` | "Đang theo dõi job…" | `role="status"` |
| Job thất bại | `status = FAILED` | "Job thất bại — {job.error}" | `role="alert"`, nút tải disabled |
| Chưa có lịch sử | `history.length === 0` | "Chưa có job xuất nào trên máy này." | ẩn bảng, hiện text |
| Chưa có job | `job === null` | "—" | hiện `—` trong section trạng thái |
| Ô không có giá trị | `null` | "—" | **không** phải `0` |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ──edit──▶ DIRTY
                        │            ▲                 │
                        │            └─────validate────┘
                        │                              │ create
                        │                              ▼
                        └──error──▶ ERROR ◀───────── SAVING ──ok──▶ SAVED
                                                              │ poll
                                                              └──────▶ SAVED (DONE/FAILED)
```

| State    | Mô tả |
|----------|-------|
| INITIAL  | Màn vừa mở, chưa gọi API |
| LOADING  | 5 nguồn đang chạy song song |
| LOADED   | Form + lịch sử hiển thị, chưa sửa gì |
| DIRTY    | Người dùng đã đổi cấu hình → cần tạo job mới |
| SAVING   | Đang `POST /jobs/enqueue` |
| SAVED    | Job đã tạo → đang poll hoặc đã `DONE` |
| ERROR    | Lỗi nạp / lỗi enqueue → [Thử lại] |

> `ERROR` **không** nuốt dữ liệu: nếu đã có `exportRows` thì màn vẫn hiển thị form,
> chỉ hiện alert kèm thông điệp lỗi (điều kiện `isError && !exportRows.length`).

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| fieldFormat | `payload.format` | ExportRequest | ALGO-TSX001C-003 | UC-TSX-003-003 |
| fieldColumns | `payload.metricCodes` | ExportColumnSet | ALGO-TSX001C-003 | UC-TSX-003-003 |
| fieldFrom / fieldTo | `payload.from` · `payload.to` | ExportPeriodRange | ALGO-TSX001C-003 | UC-TSX-003-003 |
| jobId | `job.id` | ExportJob | ALGO-TSX001C-002 | UC-TSX-003-002 |
| jobStatus | `job.status` | ExportJobStatus | ALGO-TSX001C-002 | UC-TSX-003-002 |
| jobProgress | `job.progress` | ExportJobProgress | ALGO-TSX001C-002 | UC-TSX-003-002 |
| jobCreatedAt | `job.createdAt` | ExportJob | ALGO-TSX001C-002 | UC-TSX-003-002 |
| jobError | `job.error` | ExportJobFailure | ALGO-TSX001C-002 | UC-TSX-003-002 |
| historyTable | `history[]` (localStorage) | ExportHistory | ALGO-TSX001C-001 | UC-TSX-003-001 |
| actionCreateBtn | `POST /jobs/enqueue` response | ExportJob | ALGO-TSX001C-002 | UC-TSX-003-002 |
| actionDownloadBtn | `exportRows` (derived) | ExportFileContent | ALGO-TSX001C-004 | UC-TSX-003-004 |
| metricDetailWorkspace | `metric-detail.value` · `.comparisons` · `.history` · `.sourceFacts` | MetricDetailWorkspace | ALGO-TSX001C-005 | UC-TSX-003-005 |

> Chi tiết: `domain/design.md` §6.1 (25 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — hierarchy + context + deep-link |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F11) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A6; A4 client-side được ghi rõ) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (`jobs/enqueue` · `jobs/{id}` + 3 pack insight) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (7 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 — prefix `TSX001C_` |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 — nút tải là client-side có nhãn + hint |
| 16 | TNCN / portfolio metrics | N/A | TSX không xử lý TNCN / danh mục chứng khoán |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-3 (Time Spine) | Dải kỳ xuất là một lát cắt của trục thời gian; `periodId` là cột đầu tiên của tệp | `sys-period.json` (`availablePeriods`) |
| BC-5 (Performance KPIs) | 5 cột xuất là 5 chỉ tiêu của 3 pack `insight/*` | `insight_app_service.py` (`_toDupont` · `_toRoic` · `_toZscore`) |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/TSX/001/c/i18n/vi.json` + `en.json` — **sinh từ**
> `src/views/tsx/001/c/tsx001c.vm.ts` (`export const i18n`), khớp 1–1 vi/en.
> Namespace: `TSX001C_*`.

```json
{
  "TSX001C_ACTION_CREATE": "Tạo job xuất",
  "TSX001C_ACTION_DOWNLOAD": "Tải xuống (bản cục bộ)",
  "TSX001C_ACTION_HINT": "Backend chưa sinh tệp — tệp được tạo từ dữ liệu đang có trên máy này.",
  "TSX001C_BACK": "Quay lại Workspace đa kỳ",
  "TSX001C_DETAIL_HINT": "Màn xuất dữ liệu không hiển thị giá trị chỉ tiêu — chọn một chỉ tiêu để mở workspace chi tiết.",
  "TSX001C_DETAIL_OPEN": "Chi tiết chỉ tiêu",
  "TSX001C_DOWNLOAD_READY": "Đã tải tệp xuất (bản cục bộ).",
  "TSX001C_ERROR": "Không tải được dữ liệu nguồn",
  "TSX001C_ERROR_COLUMNS": "Chọn ít nhất một cột dữ liệu.",
  "TSX001C_ERROR_FORMAT": "Định dạng tệp không hợp lệ.",
  "TSX001C_ERROR_RANGE": "Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc.",
  "TSX001C_FIELD_COLUMNS": "Cột dữ liệu",
  "TSX001C_FIELD_FORMAT": "Định dạng tệp",
  "TSX001C_FIELD_FROM": "Từ kỳ",
  "TSX001C_FIELD_TO": "Đến kỳ",
  "TSX001C_FORMAT_CSV": "CSV",
  "TSX001C_HISTORY_CREATED": "Tạo lúc",
  "TSX001C_HISTORY_EMPTY": "Chưa có job xuất nào trên máy này.",
  "TSX001C_HISTORY_JOB": "Mã job",
  "TSX001C_HISTORY_RANGE": "Khoảng kỳ",
  "TSX001C_HISTORY_STATUS": "Trạng thái",
  "TSX001C_JOB_CREATED": "Tạo lúc",
  "TSX001C_JOB_DONE": "Job đã hoàn tất",
  "TSX001C_JOB_ERROR": "Lỗi job",
  "TSX001C_JOB_FAILED": "Job thất bại",
  "TSX001C_JOB_ID": "Mã job",
  "TSX001C_JOB_POLLING": "Đang theo dõi job…",
  "TSX001C_JOB_PROGRESS": "Tiến độ",
  "TSX001C_JOB_STATUS": "Trạng thái",
  "TSX001C_LOADING": "Đang tải dữ liệu nguồn…",
  "TSX001C_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture).",
  "TSX001C_NO_VALUE": "—",
  "TSX001C_RETRY": "Thử lại",
  "TSX001C_SAVED": "Đã tạo job xuất",
  "TSX001C_SECTION_FORM": "Cấu hình xuất",
  "TSX001C_SECTION_HISTORY": "Lịch sử xuất",
  "TSX001C_SECTION_JOB": "Trạng thái job",
  "TSX001C_SUBTITLE": "Tạo job xuất chuỗi chỉ tiêu theo kỳ và tải về bản cục bộ",
  "TSX001C_TITLE": "Xuất dữ liệu"
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| TSX-001a | **parent (hierarchy)** | Workspace đa kỳ — nút [Xuất dữ liệu] | `parentScreen: 'TSX001A'` |
| TSX-002a | **cross-link** | Cùng nguồn 3 pack `insight/*` — bảng xuất & ma trận cùng thang đo | `router.push('TSX002A', {from,to})` |
| SYS (Jobs) | **producer** | Job router tạo & theo dõi job | `POST /api/v1/jobs/enqueue` · `GET /api/v1/jobs/{job_id}` |
| 8 màn TSX | **shared (component)** | Metric Detail Workspace — mở từ actionDetailBtn, dùng **chung** 1 hợp đồng `metric-detail` | `MetricDetailWorkspace.vue` + `tsxMetricDetailState.ts` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| TSX001A | `[]` | `[]` | `[]` | Entry point — không có cha |
| TSX001B | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX001C | `[]` | `[]` | `['tsxRange','tsxMetrics']` | `TSX_DOMAIN_RESET.md` §6 |
| TSX002A | `[]` | `[]` | `[]` | `TSX_DOMAIN_RESET.md` §6 |
| TSX003A | `[]` | `[]` | `['tsxRange']` | `TSX_DOMAIN_RESET.md` §6 |

### 14.3 Acceptance Criteria

#### AC-1: Tạo job xuất

- **Given** chọn ≥ 1 cột và dải kỳ hợp lệ
- **When** bấm [Tạo job xuất]
- **Then** `POST /api/v1/jobs/enqueue` được gọi với `jobType = 'tsx.export'`, hiện `status` + `progress`.

#### AC-2: Không có field bịa

- **Given** mở màn
- **Then** **không** có `downloadUrl`, `fileSize`, `rowCount`; nút tải ghi rõ "(bản cục bộ)".

#### AC-3: Job thất bại

- **Given** `GET /jobs/{id}` trả `status = "FAILED"`, `error = "boom"`
- **Then** hiện "Job thất bại — boom", dừng poll, nút [Tải xuống] disabled.

#### AC-4: Tải tệp

- **Given** `status = "DONE"` và có dữ liệu
- **When** bấm [Tải xuống (bản cục bộ)]
- **Then** tải file `tsx-export-{from}_{to}.csv` có header `periodId,ROE (%),…` và 1 dòng mỗi kỳ.

#### AC-5: Validate cấu hình

- **Given** bỏ chọn hết cột **hoặc** chọn `from > to`
- **Then** hiện lỗi tương ứng và nút [Tạo job xuất] disabled.

#### AC-6: Lịch sử trên máy này

- **Given** đã tạo ≥ 1 job
- **Then** bảng lịch sử hiện mã job, trạng thái, khoảng kỳ, thời điểm tạo — lưu ở `localStorage`
  khoá `finora.tsx.exportHistory` (tối đa 20 bản ghi).


#### AC-7: Mở chi tiết chỉ tiêu từ entry point của màn

- **Given** đang ở TSX-001c
- **When** bấm actionDetailBtn (click)
- **Then** mở Metric Detail Workspace với đúng `(metricCode, periodId)` của entry point;
  tab "Tổng quan" hiện giá trị + so sánh (kỳ trước · cùng kỳ năm trước) + trạng thái dữ liệu
  (hợp đồng chung `metric-detail` — dùng chung 8 màn TSX).

#### AC-8: Thiếu dữ liệu trong workspace ≠ 0

- **Given** kỳ thiếu pack dữ liệu
- **When** mở chi tiết chỉ tiêu của kỳ đó
- **Then** ô giá trị hiện `—` kèm lý do ổn định, **không** hiện `0`; Δ% hiện `—` khi
  mẫu số bằng 0 hoặc thiếu dữ liệu (BR-TSX-048).

#### AC-9: Không bịa dữ liệu nguồn

- **Given** kỳ **không** giữ dòng số liệu gốc (`sourceFacts = []`)
- **Then** tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*, badge provenance = `none`,
  và **không** hiện accession / filing URL giả (BR-TSX-047).