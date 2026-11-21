# TSX-001c — Domain Design

> **Bounded Context**: SYS — Job & Task Orchestration (Core · Jobs Service)
> **Sub-domain**: Data Export (T7 — job bất đồng bộ)
> **Parent screen**: TSX-001a — Workspace đa kỳ
> **Screen mapping**: TSX-001a [MAIN] → TSX-001c [CHILD] · 001b / 002a / 003a [CHILD] · 002b [GRANDCHILD]

> **Bằng chứng**: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T7), §5 (BR-TSX-015, BR-TSX-016),
> §8 (DOMAIN_GAP-TSX-04) · `uk.core/application/web/api/jobs_router.py:89` · `:95`.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                                   |
|---------------------|---------------------------------------------------------------------------------------------------------|
| **Bounded Context** | SYS — Job & Task Orchestration (Core · Jobs)                                                             |
| **Sub-domain**      | Data Export (T7) — tạo job xuất & theo dõi tiến độ                                                     |
| **Subdomain Type**  | Supporting (job orchestration là hạ tầng dùng chung; TSX chỉ **dùng** để xuất chuỗi chỉ tiêu)          |
| **Business Logic Pattern** | Transaction Script (enqueue) + Polling (theo dõi tiến độ) + Generator (dựng CSV client-side)  |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                                       |
| **Screen mapping**  | TSX-001c [CHILD of TSX-001a]                                                                            |
| **System of record** | **SYS** sở hữu job. TSX **không** sở hữu tệp xuất — không có endpoint sinh file (DOMAIN_GAP-TSX-04)      |
| **Downstream consumer** | TSX-001a (nút mở màn con) · HOM-001 (gửi báo cáo HĐQT)                                            |
| **Damodaran BC**    | BC-3 (Time Spine) · BC-5 (Performance KPIs)                                                              |

> ⚠ **Ranh giới ownership**: màn này **không** phải "trình xuất dữ liệu" nếu backend không sinh file.
> Nó là **bộ điều phối job** + **bộ dựng CSV cục bộ**. Bằng chứng: handler mặc định của
> `POST /api/v1/jobs/enqueue` chỉ trả `{"ok": true, "echo": body}` — không có `downloadUrl`,
> `fileSize`, `rowCount`.

## 2. Domain Events

| Event                       | Description                                                            |
|-----------------------------|------------------------------------------------------------------------|
| `ExportJobEnqueued`         | Job xuất được tạo qua `POST /api/v1/jobs/enqueue`                       |
| `ExportJobProgressed`       | Poll `GET /jobs/{id}` trả về `progress` mới                            |
| `ExportJobCompleted`        | `status = "DONE"` → ghi vào lịch sử cục bộ, bật nút tải                |
| `ExportJobFailed`           | `status = "FAILED"` → hiện `job.error`, dừng poll (BR-TSX-016)          |
| `ExportConfigurationChanged`| Người dùng đổi cột/dải kỳ/định dạng → state `DIRTY`                    |
| `ExportFileDownloaded`      | Người dùng tải tệp CSV dựng ở máy cục bộ                               |

## 3. Core Domain Concepts

| Concept                | Description                                                                  | Damodaran BC |
|------------------------|------------------------------------------------------------------------------|-------------|
| **ExportRequest**      | Yêu cầu xuất (format · metricCodes · from · to)                              | BC-5         |
| **ExportColumnSet**    | Tập cột dữ liệu được xuất (5 cột từ 3 pack `insight/*`)                      | BC-5         |
| **ExportPeriodRange**  | Dải kỳ xuất (`from` ≤ `to`)                                                   | BC-3         |
| **ExportJob**          | Job bất đồng bộ (`id` · `jobType` · `status` · `progress` · `error`)          | BC-3         |
| **ExportJobStatus**    | Trạng thái job (`QUEUED`/`RUNNING`/`DONE`/`FAILED`)                            | BC-3         |
| **ExportFileContent**  | Nội dung CSV dựng client-side (header + dòng theo kỳ)                         | BC-5         |
| **ExportHistory**      | Lịch sử job trên máy này (`localStorage`, tối đa 20 bản ghi)                  | BC-3         |
| **MetricExportRow**    | 1 dòng xuất: `periodId` + 5 giá trị theo cột                                 | BC-5         |

> ⚠ **Khái niệm mới phát sinh từ reset**: trước đây màn này coi job xuất là một
> **file artifact** (`downloadUrl` · `fileSize` · `rowCount`). Sau reset, contract chỉ có
> **job status** — không có file. Đúng nhất là tách 2 khái niệm:
> **ExportJob** (server-side, thật) và **ExportFileContent** (client-side, dựng tại máy).

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — không thêm/bớt field so với fixture backend.

### JobDtoVO (contract `jobs/enqueue` · `jobs/{job_id}`)

```typescript
interface JobDtoVO {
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

### EnqueueJobRequestVO (contract `jobs/enqueue`)

```typescript
interface EnqueueJobRequestVO {
  jobType: string;              // 'tsx.export'
  payload: {
    format: string;             // 'csv'
    metricCodes: string[];      // ['roe','roic','spread','eva','zscore']
    from: string;               // periodId
    to: string;                 // periodId
  };
}
```

### ExportColumnVO — **derived**

```typescript
interface ExportColumnVO {
  code: 'roe' | 'roic' | 'spread' | 'eva' | 'zscore';
  label: string;                // 'ROE (%)' · 'ROIC (%)' · 'Spread ROIC−WACC (%)' · 'EVA (VND)' · 'Altman Z″'
}
```

### ExportRowVO — **derived** (từ 3 pack `insight/*`)

```typescript
interface ExportRowVO {
  periodId: string;
  values: (number | null)[];    // cùng thứ tự với exportColumns
}
```

### ExportHistoryEntryVO — **derived**, lưu client-side

```typescript
interface ExportHistoryEntryVO {
  jobId: string;
  jobType: string;
  status: string;
  progress: number;
  createdAt: string | null;
  format: 'csv';
  from: string;
  to: string;
}
```

### ExportFileContentVO — **derived**, client-side

```typescript
interface ExportFileContentVO {
  fileName: string;             // `tsx-export-{from}_{to}.csv`
  mimeType: string;             // 'text/plain;charset=utf-8'
  content: string;              // CSV: header + 1 dòng mỗi kỳ
}
```

### Trường domain **không có trong contract** (không được đưa vào màn)

`downloadUrl` · `fileSize` · `rowCount` · `fileId` · `expiresAt` · `checksum` ·
`sheetName` (định dạng khác `csv`) — **không** tồn tại trong `JobDtoVO` (DOMAIN_GAP-TSX-04).

## 5. Entity & Aggregate Root

### ExportJob (Aggregate Root)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| id | string | required | Mã job | `job.id` |
| jobType | string | `'tsx.export'` | Loại job | `job.jobType` |
| status | ExportJobStatus | required | Trạng thái | `job.status` |
| progress | number | `0 ≤ progress ≤ 100` | Tiến độ | `job.progress` |
| error | string \| null | `null` nếu không lỗi | Thông điệp lỗi | `job.error` |
| createdAt | string \| null | ISO 8601 | Thời điểm tạo | `job.createdAt` |
| updatedAt | string \| null | ISO 8601 | Thời điểm cập nhật | `job.updatedAt` |
| taskId | string | required | Task backend | `job.taskId` |
| state | string | required | Trạng thái nội bộ | `job.state` |
| payload | object | required | Payload đã gửi | `job.payload` |
| result | object | required | Kết quả backend (echo) | `job.result` |

**Invariants**
- `status === 'DONE'` ⟺ `progress === 100` (backend trả vậy) — dùng để bật nút tải.
- `status === 'FAILED'` ⇒ `error !== null` — hiện `role="alert"`.
- `status ∉ {DONE, FAILED}` ⇒ phải tiếp tục poll (chu kỳ 1500 ms).
- `jobType` phải là `'tsx.export'` — màn này **không** tạo job loại khác.
- `result` **không** được đọc như file — backend chỉ echo `{ok: true}` (GAP-04).

### ExportHistory (Entity — client-side, read-only projection)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| entries | ExportHistoryEntryVO[] | ≤ 20, mới nhất trước | Lịch sử job trên máy | `localStorage['finora.tsx.exportHistory']` |

**Invariants**
- Lưu tối đa **20** bản ghi — `slice(0, 20)` khi ghi.
- Bản ghi trùng `jobId` bị thay thế (không nhân bản).
- `localStorage` bị chặn → `try/catch` bỏ qua, **không** làm hỏng luồng chính.
- Không có endpoint đọc lịch sử server-side → dữ liệu này **chỉ có trên máy người dùng**.

### ExportFileContent (Entity — thuần sinh, không lưu)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| fileName | string | `tsx-export-{from}_{to}.csv` | Tên tệp | derived |
| mimeType | string | `text/plain;charset=utf-8` | Kiểu MIME | derived |
| content | string | header + N dòng | Nội dung CSV | derived |

**Invariants**
- Header = `periodId` + label các cột **đã chọn** (thứ tự `exportColumns`).
- Mỗi dòng = `periodId` + giá trị theo thứ tự cột; giá trị `null` → `—` (TSX001C_NO_VALUE).
- Nội dung dựng từ `exportRows` **đang có trong bộ nhớ** — không phải từ server (GAP-04).

## 6. Business Rules & Invariants

| Rule ID    | Rule                                                                                                  | Severity | Evidence |
|------------|-------------------------------------------------------------------------------------------------------|----------|----------|
| BR-TSX-015 | Export phải có **≥ 1 cột** và dải kỳ hợp lệ (`from ≤ to`)                                          | MUST     | thiết kế (`validateForm`) |
| BR-TSX-016 | Export chỉ chạm được khi backend trả `status = "DONE"`; `FAILED` → hiện lỗi + [Thử lại]               | MUST     | `jobs_router.toDto` |
| BR-TSX-003 | Dải kỳ `from ≤ to`; kỳ ngoài `availablePeriods` không được chọn                                        | MUST     | `sys-period.json` + `comparePeriodIds` |
| BR-TSX-023 | Tệp xuất được dựng **client-side**; nhãn nút phải ghi rõ "(bản cục bộ)" + hint giải thích             | MUST     | DOMAIN_GAP-TSX-04 |
| BR-TSX-024 | Không hiển thị `downloadUrl` / `fileSize` / `rowCount` — contract không có                              | CRITICAL | `JobDtoVO` (GAP-04) |
| BR-TSX-025 | Lịch sử xuất lưu **client-side** (`localStorage`), tối đa 20 bản ghi                                    | SHOULD    | DOMAIN_GAP-TSX-01 (không có endpoint saved view) |
| BR-TSX-018 | Không màn TSX nào được ghi trực tiếp vào BCTC hay trạng thái chứng thực                                | CRITICAL | ranh giới ownership §1 |
| BR-TSX-046 | Mở Metric Detail Workspace phải truyền đúng `(metricCode, periodId)`; chỉ tiêu ngoài registry ⇒ lỗi `METRIC_NOT_SUPPORTED` (404) — **không** che màn đang xem | MUST | `metric_definitions` · `insight_app_service.metricDetail()` |
| BR-TSX-047 | Workspace **không được bịa dữ liệu nguồn**: `sourceFacts` rỗng ⇒ `provenanceStatus = none` + cảnh báo; không dựng accession / filing URL giả | CRITICAL | `source_fact.py` · `period.provenance_status()` |
| BR-TSX-048 | Giá trị thiếu trong workspace ≠ `0`: `status ≠ OK` ⇒ hiện `—` + mã lý do; `deltaPct = null` khi thiếu dữ liệu hoặc mẫu số bằng 0 | MUST | `period_compare.py` (`delta_pct`) |

> BR-TSX-023 / 024 / 025 là **rule bổ sung** phát sinh từ reset màn TSX-001c
> (sẽ được ghi vào `TSX_DOMAIN_RESET.md` §5 ở bước SoT sync).

## 7. Domain State

**Screen State Machine (TSX-001c):**

| State     | Description                                                |
|-----------|------------------------------------------------------------|
| `INITIAL` | Màn vừa mở, chưa gọi API                                   |
| `LOADING` | 5 nguồn đang chạy song song                                |
| `LOADED`  | Form + lịch sử hiển thị, chưa sửa gì                       |
| `DIRTY`   | Người dùng đã đổi cấu hình → cần tạo job mới              |
| `SAVING`  | Đang `POST /jobs/enqueue`                                   |
| `SAVED`   | Job đã tạo → đang poll hoặc đã `DONE`                       |
| `ERROR`   | Lỗi nạp / lỗi enqueue → [Thử lại]                          |

**Trạng thái phụ:** `job` · `isPolling` · `history` · `exportFormat` · `selectedColumns` ·
`fromPeriod` / `toPeriod` · `fieldErrors`.

> `SAVING` / `SAVED` là trạng thái **command** (khác 001a/001b vốn read-only).

## 8. Domain Service

```typescript
class ExportService {
  /** UC-TSX-003-001: Nạp 5 nguồn & dựng tập kỳ + tập cột xuất */
  loadExportSource(): Promise<{periods: string[]; columns: ExportColumnVO[]; rows: ExportRowVO[]}>;

  /** UC-TSX-003-002: Tạo job & theo dõi status/progress (BR-TSX-016) */
  enqueueExportJob(request: ExportRequest): Promise<ExportJob>;

  /** Đọc lại trạng thái job — dừng poll khi DONE/FAILED */
  refreshJob(jobId: string): Promise<ExportJob | null>;

  /** UC-TSX-003-003: Validate cấu hình xuất (BR-TSX-015/003) */
  validate(request: ExportRequest): FieldError[];

  /** UC-TSX-003-004: Dựng nội dung CSV client-side (BR-TSX-023) */
  buildExportContent(columns: ExportColumnVO[], rows: ExportRowVO[]): ExportFileContent;
}

class ExportHistoryService {
  /** Đọc lịch sử cục bộ — trả [] nếu localStorage bị chặn */
  read(): ExportHistoryEntryVO[];

  /** Ghi lịch sử — tối đa 20 bản ghi, thay thế bản ghi trùng jobId */
  write(entries: ExportHistoryEntryVO[]): void;
}
```

## 9. Data Lineage

```
uk.core/application/web/api/jobs_router.py
  ├─ POST /api/v1/jobs/enqueue ──▶ JobDtoVO   (jobType='tsx.export', payload echo)
  └─ GET  /api/v1/jobs/{job_id} ─▶ JobDtoVO   (status · progress · error)

uk.fn/fn.ctx/func/app/insight/insight_app_service.py
  ├─ _toDupont ──POST /api/v1/insight/dupont──▶ DupontPoint[]  (export column 'roe')
  ├─ _toRoic   ──POST /api/v1/insight/roic───▶ RoicPoint[]    (columns 'roic' · 'spread' · 'eva')
  ├─ _toZscore ──POST /api/v1/insight/zscore─▶ ZScorePoint[]  (column 'zscore')
  └─ _toStatus ──POST /api/v1/insight/periods▶ InsightPeriodStatus[] (lọc kỳ 'Trống')

uk.core/fixtures/api_registry/sys-period.json
  └─ availablePeriods ──GET /api/v1/sys/period──▶ kỳ chọn được

Client-side (không có endpoint):
  exportRows ──▶ buildExportContent() ──▶ Blob ──▶ link.download = tsx-export-{from}_{to}.csv
  history     ──▶ localStorage['finora.tsx.exportHistory'] (≤ 20 bản ghi)

⚠ Không tồn tại:
  ✗ POST/PUT /api/v1/jobs/{id}/file
  ✗ GET  /api/v1/exports/{id}/download
  → không có downloadUrl · fileSize · rowCount (DOMAIN_GAP-TSX-04)
```

## §6.1 Screen Item Traceability

> **Screen**: TSX-001c — Xuất dữ liệu
> **Screen Type**: S1 Analysis | **Density**: D2 | **Anchor**: export-form
> **Screen Role**: analysis | **Pattern**: R-fin-L-12 Dashboard / Matrix
> **Zones**: Z-CMD · Z-WORK (form + trạng thái job + lịch sử) · Z-ACTION

| #  | Screen Item ID   | Type      | Domain Meaning                                          | DTO Field / Source                | ALGO | Use Case | State   | Interaction                       | BC |
|----|------------------|-----------|---------------------------------------------------------|------------------------------------|------|----------|---------|-----------------------------------|----|
| 1  | screenTitle      | DISPLAY   | Tiêu đề màn                                             | —                                  | —    | —        | —       | —                                 | —  |
| 2  | screenSubtitle   | DISPLAY   | Mô tả phạm vi (job + bản cục bộ)                       | —                                  | —    | —        | —       | —                                 | —  |
| 3  | backBtn          | COMMAND   | Quay lại Workspace đa kỳ                               | —                                  | —    | —        | —       | Click → TSX-001a                  | —  |
| 4  | formSection      | SECTION   | Nhóm cấu hình xuất                                      | —                                  | —    | —        | LOADED  | —                                 | —  |
| 5  | fieldFormat      | SELECT    | Định dạng tệp — chỉ `csv`                              | `payload.format`                   | ALGO-TSX001C-003 | UC-TSX-003-003 | LOADED | Đổi → validate | BC-5 |
| 6  | fieldColumns     | CHECKBOX  | Tập cột dữ liệu xuất (5 cột từ 3 pack)                 | `payload.metricCodes`              | ALGO-TSX001C-001 | UC-TSX-003-001 | LOADED | Toggle → validate | BC-5 |
| 7  | fieldColumnsError| FEEDBACK  | Lỗi chưa chọn cột nào (BR-TSX-015)                     | `fieldErrors[columns]`             | ALGO-TSX001C-003 | UC-TSX-003-003 | LOADED | —                                 | —  |
| 8  | fieldFrom        | SELECT    | Kỳ bắt đầu dải xuất                                    | `payload.from`                     | ALGO-TSX001C-003 | UC-TSX-003-003 | LOADED | Đổi → validate | BC-3 |
| 9  | fieldTo          | SELECT    | Kỳ kết thúc dải xuất                                   | `payload.to`                       | ALGO-TSX001C-003 | UC-TSX-003-003 | LOADED | Đổi → validate | BC-3 |
| 10 | fieldRangeError  | FEEDBACK  | Lỗi dải kỳ đảo (BR-TSX-003/015)                        | `fieldErrors[range]`               | ALGO-TSX001C-003 | UC-TSX-003-003 | LOADED | —                                 | —  |
| 11 | jobSection       | SECTION   | Nhóm trạng thái job                                     | `JobDtoVO`                         | ALGO-TSX001C-002 | UC-TSX-003-002 | LOADED  | —                                 | —  |
| 12 | jobId            | DISPLAY   | Mã job                                                  | `job.id`                           | ALGO-TSX001C-002 | UC-TSX-003-002 | SAVED   | —                                 | BC-3 |
| 13 | jobStatus        | DISPLAY   | Trạng thái job (badge)                                  | `job.status`                       | ALGO-TSX001C-002 | UC-TSX-003-002 | SAVED   | —                                 | BC-3 |
| 14 | jobProgress      | DISPLAY   | Tiến độ 0–100                                           | `job.progress`                     | ALGO-TSX001C-002 | UC-TSX-003-002 | SAVED   | —                                 | BC-3 |
| 15 | jobCreatedAt     | DISPLAY   | Thời điểm tạo job                                       | `job.createdAt`                    | ALGO-TSX001C-002 | UC-TSX-003-002 | SAVED   | —                                 | BC-3 |
| 16 | jobError         | FEEDBACK  | Lỗi job (BR-TSX-016)                                   | `job.error`                        | ALGO-TSX001C-002 | UC-TSX-003-002 | SAVED   | —                                 | —  |
| 17 | jobPollingHint   | DISPLAY   | "Đang theo dõi job…"                                   | —                                  | ALGO-TSX001C-002 | UC-TSX-003-002 | SAVED   | —                                 | —  |
| 18 | historySection   | SECTION   | Nhóm lịch sử xuất                                      | —                                  | —    | —        | LOADED  | —                                 | —  |
| 19 | historyTable     | TABLE     | Lịch sử job trên máy này (BR-TSX-025)                   | `history[]` (localStorage)         | ALGO-TSX001C-001 | UC-TSX-003-001 | LOADED  | —                                 | BC-3 |
| 20 | historyEmpty     | FEEDBACK  | Chưa có job xuất nào                                    | `history.length === 0`             | ALGO-TSX001C-001 | UC-TSX-003-001 | LOADED  | —                                 | —  |
| 21 | actionHint       | DISPLAY   | Giải thích vì sao tệp là bản cục bộ (BR-TSX-023)      | —                                  | —    | —        | —       | —                                 | —  |
| 22 | actionDownloadBtn| COMMAND   | Tải tệp CSV dựng client-side                            | `exportRows` (derived)             | ALGO-TSX001C-004 | UC-TSX-003-004 | SAVED   | Click → Blob download | BC-5 |
| 23 | actionCreateBtn  | COMMAND   | Tạo job xuất                                            | `POST /jobs/enqueue` response      | ALGO-TSX001C-002 | UC-TSX-003-002 | DIRTY   | Click → SAVING → SAVED | BC-3 |
| 24 | loadingState     | FEEDBACK  | Skeleton khi nạp                                        | —                                  | ALGO-TSX001C-001 | UC-TSX-003-001 | LOADING | —                                 | —  |
| 25 | errorState       | FEEDBACK  | Lỗi nạp / lỗi enqueue + nút thử lại                     | —                                  | ALGO-TSX001C-001 | UC-TSX-003-001 | ERROR   | Click → retry                    | —  |

| 26 | metricDetailWorkspace | SECTION | Metric Detail Workspace dùng chung (8 tab) — mở từ actionDetailBtn | `POST /api/v1/insight/metric-detail` (`metric-detail.*`) | ALGO-TSX001C-005 | UC-TSX-003-005 | LOADED | Click → mở overlay | BC-1 · BC-5 |
**Total: 26 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept      | Source Entity / Contract                | DTO                    | Screen Item(s)          |
|---------------------|-----------------------------------------|------------------------|-------------------------|
| ExportJob           | `jobs/enqueue` · `jobs/{id}`            | `JobDtoVO`             | #11–#17, #23            |
| ExportJobStatus     | `job.status`                            | `ExportJobStatus`      | #13, #16, #19           |
| ExportJobProgress   | `job.progress`                          | `ExportJobProgress`    | #14                     |
| ExportRequest       | `payload`                               | `EnqueueJobRequestVO`  | #5, #6, #8, #9          |
| ExportColumnSet     | `insight/*` (3 pack)                    | `ExportColumnVO`       | #6                      |
| ExportPeriodRange   | `sys/period.availablePeriods`            | `ExportPeriodRange`    | #8, #9, #10             |
| MetricExportRow     | `insight/*` (3 pack)                    | `ExportRowVO`          | #22                     |
| ExportFileContent   | derived (client-side)                   | `ExportFileContentVO`  | #21, #22                |
| ExportHistory       | `localStorage`                          | `ExportHistoryEntryVO` | #19, #20                |
| MetricDetailWorkspace | `POST /api/v1/insight/metric-detail` | `MetricDetailDto` (chung 8 màn) | #26 |

---

## §6.3 I18N Key Coverage

> Key đầy đủ nằm ở `.claude/screens/TSX/001/c/i18n/{vi,en}.json` — **sinh từ**
> `src/views/tsx/001/c/tsx001c.vm.ts` (`export const i18n`) bằng script
> `src/../scripts/gen-tsx-i18n.mjs`, khớp 1–1 vi/en (37 key).

| Key group                                              | Screen Item(s)        | Status |
|--------------------------------------------------------|-----------------------|--------|
| `TSX001C_TITLE` / `TSX001C_SUBTITLE` / `TSX001C_BACK`   | #1, #2, #3            | OK     |
| `TSX001C_SECTION_FORM` / `TSX001C_SECTION_JOB` / `TSX001C_SECTION_HISTORY` | #4, #11, #18 | OK |
| `TSX001C_FIELD_FORMAT` / `TSX001C_FIELD_COLUMNS` / `TSX001C_FIELD_FROM` / `TSX001C_FIELD_TO` | #5, #6, #8, #9 | OK |
| `TSX001C_FORMAT_CSV`                                   | #5                    | OK     |
| `TSX001C_JOB_*`                                        | #12–#17               | OK     |
| `TSX001C_HISTORY_*`                                    | #19, #20              | OK     |
| `TSX001C_ACTION_CREATE` / `TSX001C_ACTION_DOWNLOAD` / `TSX001C_ACTION_HINT` | #21, #22, #23 | OK |
| `TSX001C_ERROR_COLUMNS` / `TSX001C_ERROR_RANGE` / `TSX001C_ERROR_FORMAT` | #7, #10, #5 | OK |
| `TSX001C_LOADING` / `TSX001C_ERROR` / `TSX001C_RETRY` / `TSX001C_SAVED` | #24, #25 | OK |
| `TSX001C_MOCK_NOTICE`                                        | #23                  | OK     |
| `TSX001C_NO_VALUE` / `TSX001C_DOWNLOAD_READY`           | #12, #15, #22         | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC được định nghĩa **nội tuyến** trong `domain/design.md` (đúng pattern SYS).

| ALGO-ID          | Service Method         | Input                          | Output                   | Nguồn contract |
|------------------|------------------------|--------------------------------|--------------------------|----------------|
| ALGO-TSX001C-001 | `loadExportSource`     | —                              | `{periods, columns, rows}` | `GET /api/v1/sys/period` + `POST /api/v1/insight/{periods,dupont,roic,zscore}` |
| ALGO-TSX001C-002 | `enqueueExportJob` · `refreshJob` | `ExportRequest` · `jobId` | `ExportJob`          | `POST /api/v1/jobs/enqueue` + `GET /api/v1/jobs/{job_id}` |
| ALGO-TSX001C-003 | `validate`             | `ExportRequest`                | `FieldError[]`           | derived (BR-TSX-015/003) |
| ALGO-TSX001C-004 | `buildExportContent`   | `ExportColumnVO[]`, `ExportRowVO[]` | `ExportFileContent` | derived (client-side, BR-TSX-023) |
| ALGO-TSX001C-005 | `openMetricDetailFor` | `(metricCode, periodId)` | `MetricDetailDto` | `POST /api/v1/insight/metric-detail` (contract chung 8 màn — `TSX_DOMAIN_RESET.md` §13) |

| Use Case ID    | Tên                                     | Màn       | Mô tả |
|----------------|-----------------------------------------|-----------|-------|
| UC-TSX-003-001 | Prepare the export source dataset         | TSX-001c  | Nạp 3 pack & dựng tập kỳ + 5 cột xuất |
| UC-TSX-003-002 | Run and track an export job               | TSX-001c  | Enqueue job & poll `status`/`progress` |
| UC-TSX-003-003 | Configure the export request              | TSX-001c  | Chọn định dạng · cột · dải kỳ & validate |
| UC-TSX-003-004 | Download the generated export file        | TSX-001c  | Dựng CSV client-side & tải xuống |
| UC-TSX-003-005 | Inspect the metric detail workspace | TSX-001c | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated (BC `SYS — Job & Task Orchestration`) |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 6 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 8 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 6 VO (2 contract + 4 derived) trong §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `ExportJob` (AR) + `ExportHistory` + `ExportFileContent` trong §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 10 rules với severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 7 states + 7 trạng thái phụ |
| 8 | §8 Domain Service TypeScript signatures | PASS | 2 service class, 6 methods trong §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến — ghi rõ nguồn contract) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 26 items trong §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated ở mọi dòng |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated ở mọi dòng |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | TSX không xử lý TNCN — TAX-001 |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | TSX không xử lý danh mục chứng khoán |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
