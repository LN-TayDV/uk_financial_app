# TSX-001c — Entity Design

**Screen:** TSX-001c — Xuất dữ liệu
**Bounded Context:** SYS — Job & Task Orchestration (Core · Jobs Service)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.core/application/web/api/jobs_router.py:89` (enqueue) · `:95` (get job)

---

## Value Objects

### JobDtoVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| id | string | required | Mã job | `job.id` |
| jobType | string | `'tsx.export'` | Loại job | `job.jobType` |
| status | string | `'QUEUED'` \| `'RUNNING'` \| `'DONE'` \| `'FAILED'` | Trạng thái | `job.status` |
| payload | object | required | Payload đã gửi (echo) | `job.payload` |
| result | object | required | Kết quả backend (`{ok: true}`) | `job.result` |
| error | string \| null | `null` nếu không lỗi | Thông điệp lỗi | `job.error` |
| createdAt | string \| null | ISO 8601 | Thời điểm tạo | `job.createdAt` |
| updatedAt | string \| null | ISO 8601 | Thời điểm cập nhật | `job.updatedAt` |
| taskId | string | required | Task backend | `job.taskId` |
| state | string | required | Trạng thái nội bộ | `job.state` |
| progress | number | `0 ≤ progress ≤ 100` | Tiến độ | `job.progress` |

### EnqueueJobRequestVO

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| jobType | string | `'tsx.export'` | Loại job | hard-code |
| payload.format | string | `'csv'` | Định dạng tệp | user input |
| payload.metricCodes | string[] | ≥ 1 phần tử | Tập mã chỉ tiêu xuất | user input |
| payload.from | string | periodId | Kỳ bắt đầu | user input |
| payload.to | string | periodId ≥ `from` | Kỳ kết thúc | user input |

### ExportColumnVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | `'roe'` \| `'roic'` \| `'spread'` \| `'eva'` \| `'zscore'` | Mã cột | hard-code (5 cột) |
| label | string | required | Nhãn cột | `'ROE (%)'` · `'ROIC (%)'` · `'Spread ROIC−WACC (%)'` · `'EVA (VND)'` · `'Altman Z″'` |

### ExportRowVO — **derived**

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodId | string | required | Kỳ của dòng | `insight/periods` |
| values | (number \| null)[] | cùng độ dài `exportColumns` | Giá trị theo cột | 3 pack `insight/*` |

**Nguồn từng cột**

| code | Nguồn | Unit native | Ghi chú |
|------|-------|-------------|---------|
| `roe` | `dupont.roe` | phân số | ×100 khi hiển thị % |
| `roic` | `roic.roicPct` | % | đã là % |
| `spread` | `roic.spreadPct` | % | đã là % |
| `eva` | `roic.eva` | VND | — |
| `zscore` | `zscore.z` | số thập phân | — |

### ExportHistoryEntryVO — **derived**, client-side

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| jobId | string | required | Mã job | `job.id` |
| jobType | string | required | Loại job | `job.jobType` |
| status | string | required | Trạng thái | `job.status` |
| progress | number | `0..100` | Tiến độ | `job.progress` |
| createdAt | string \| null | — | Thời điểm tạo | `job.createdAt` |
| format | string | `'csv'` | Định dạng | `exportFormat` |
| from | string | periodId | Kỳ bắt đầu | `fromPeriod` |
| to | string | periodId | Kỳ kết thúc | `toPeriod` |

### ExportFileContentVO — **derived**, client-side

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| fileName | string | `tsx-export-{from}_{to}.csv` | Tên tệp | derived |
| mimeType | string | `text/plain;charset=utf-8` | Kiểu MIME | derived |
| content | string | header + N dòng | Nội dung CSV | derived |

### Trường **không có trong contract** (không đưa vào màn)

`downloadUrl` · `fileSize` · `rowCount` · `fileId` · `expiresAt` · `checksum` ·
`sheetName` (định dạng khác `csv`) — **không** tồn tại trong `JobDtoVO` (DOMAIN_GAP-TSX-04).

---

## Entity (Aggregate Root)

### ExportJob

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| id | string | required | Định danh aggregate | `job.id` |
| jobType | string | `'tsx.export'` | Loại job | `job.jobType` |
| status | string | required | Trạng thái | `job.status` |
| progress | number | `0..100` | Tiến độ | `job.progress` |
| error | string \| null | `null` nếu không lỗi | Thông điệp lỗi | `job.error` |
| createdAt | string \| null | — | Thời điểm tạo | `job.createdAt` |
| updatedAt | string \| null | — | Thời điểm cập nhật | `job.updatedAt` |
| taskId | string | required | Task backend | `job.taskId` |
| state | string | required | Trạng thái nội bộ | `job.state` |
| payload | object | required | Payload đã gửi | `job.payload` |
| result | object | required | Kết quả backend | `job.result` |

**Invariants**
- `status === 'DONE'` ⟺ `progress === 100` → bật nút tải.
- `status === 'FAILED'` ⇒ `error !== null` → hiện `role="alert"`.
- `status ∉ {DONE, FAILED}` ⇒ phải poll tiếp (chu kỳ 1500 ms), dừng khi unmount.
- `jobType` phải là `'tsx.export'` — màn này không tạo job loại khác.
- `result` **không** được đọc như file — backend chỉ echo `{ok: true}` (GAP-04).

### ExportHistory (client-side)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| entries | ExportHistoryEntryVO[] | ≤ 20, mới nhất trước | Lịch sử job | `localStorage['finora.tsx.exportHistory']` |

**Invariants**
- Ghi tối đa **20** bản ghi (`slice(0, 20)`).
- Bản ghi trùng `jobId` bị thay thế, không nhân bản.
- `localStorage` bị chặn → bỏ qua im lặng, không làm hỏng luồng chính.
- Không có endpoint đọc lịch sử server-side → dữ liệu chỉ có trên máy người dùng.

### ExportFileContent (thuần sinh)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| fileName | string | `tsx-export-{from}_{to}.csv` | Tên tệp | derived |
| mimeType | string | `text/plain;charset=utf-8` | Kiểu MIME | derived |
| content | string | header + N dòng | Nội dung CSV | derived |

**Invariants**
- Header = `periodId` + label các cột **đã chọn** (thứ tự `exportColumns`).
- Mỗi dòng = `periodId` + giá trị theo thứ tự cột; `null` → `—` (`TSX001C_NO_VALUE`).
- Nội dung dựng từ `exportRows` **đang có trong bộ nhớ** — không phải từ server (GAP-04).

---

## DTOs (SPEC §7 — contract thật)

### Request DTO

| DTO | Fields | Usage |
|-----|--------|-------|
| `EnqueueJobRequest` | `jobType: string`, `payload: {format, metricCodes, from, to}` | `POST /api/v1/jobs/enqueue` |

### Response DTO

| DTO | Fields | Source |
|-----|--------|--------|
| `JobDto` | `id, jobType, status, payload, result, error, createdAt, updatedAt, taskId, state, progress` | `POST /jobs/enqueue` + `GET /jobs/{job_id}` |
| `DupontPoint` | `periodId, missing, profitMargin, assetTurnover, equityMultiplier, roe, certStatus` | `POST /api/v1/insight/dupont` |
| `RoicPoint` | `periodId, missing, nopat, investedCapital, roicPct, spreadPct, eva, waccPct, certStatus` | `POST /api/v1/insight/roic` |
| `ZScorePoint` | `periodId, missing, x1..x5, z, vung, certStatus` | `POST /api/v1/insight/zscore` |
| `InsightPeriodStatus` | `periodId, readiness, certStatus, dupontReady, certifiedBy, certifiedAt` | `POST /api/v1/insight/periods` |
| `PeriodSpine` | `periodId, periodLabel, asOf, grain, compareSpan, dataStatus, availablePeriods` | `GET /api/v1/sys/period` |

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|-------|-----------|----------------|
| `LOADING` | "Đang tải dữ liệu nguồn…" | 5 nguồn đang chạy song song |
| `ERROR` | "Không tải được dữ liệu nguồn" + [Thử lại] | 1 nguồn lỗi → màn dừng ở ERROR |
| `SAVING` | "Đang tải dữ liệu nguồn…" (trên nút) | Đang enqueue job |
| `SAVED` | "Đã tạo job xuất" | Job đã tạo → poll |
| Chưa chọn cột | "Chọn ít nhất một cột dữ liệu." | `selectedColumns.length === 0` (BR-TSX-015) |
| Dải kỳ đảo | "Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc." | `from > to` (BR-TSX-003) |
| Định dạng sai | "Định dạng tệp không hợp lệ." | `format ≠ 'csv'` |
| Đang poll | "Đang theo dõi job…" | `isPolling` |
| Job thất bại | "Job thất bại — {job.error}" | `status = FAILED` (BR-TSX-016) |
| Job hoàn tất | "Job đã hoàn tất" | `status = DONE` |
| Chưa có lịch sử | "Chưa có job xuất nào trên máy này." | `history.length === 0` |
| Chưa có job | "—" | `job === null` |
| Ô không có giá trị | "—" | `null` — **không** phải `0` |
| Tải xong | "Đã tải tệp xuất (bản cục bộ)." | Client-side download |
| Nguồn tệp | "Backend chưa sinh tệp — tệp được tạo từ dữ liệu đang có trên máy này." | BR-TSX-023 (GAP-04) |

---

## Data Source

- **Job:** `POST /api/v1/jobs/enqueue` · `GET /api/v1/jobs/{job_id}` (`jobs_router.py:89` / `:95`).
- **Số liệu:** 3 pack `POST /api/v1/insight/{periods,dupont,roic,zscore}` + `GET /api/v1/sys/period`.
- **Lịch sử:** `localStorage` khoá `finora.tsx.exportHistory` (client-side — không có endpoint).
- **Tệp:** dựng client-side từ `exportRows` — **không** có endpoint tải file (GAP-04).
- **BC Reference:** BC-3 (Time Spine) · BC-5 (Performance KPIs).
- **Consumed by:** TSX-001a (nút mở màn con) · HOM-001 (báo cáo HĐQT).
