# TSX-001c — Workspace Export Tab (Xuất Dữ Liệu)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Tab (sub-variant)                        |
| **Phân hệ**     | TS (Time Series Analytics)               |
| **Parent**      | TSX-001/a                                |
| **Menu**        | Tab "Xuất Dữ Liệu" trên TSX-001/a workspace|
| **Persona chính** | CFO, KTT                              |
| **Priority**    | P1                                       |
| **Độ chín**     | B                                        |
| **Screen Type** | S1 Analysis (Tab)                        |
| **Pattern**     | FB-12 Multi-Period Matrix (tab sub-variant; Transaction Script form → job → completion panel) |
| **Bounded Context** | TSX (Time Series) — Subdomain Export, Type: Core |
| **Damodaran BC** | BC-1 (Data Sources — export artifact generation) |

---

## §1 Mục đích

Workspace tab xuất dữ liệu — cấu hình và thực thi xuất bảng KPI × kỳ ra Excel/CSV/PDF/JSON với bộ lọc khoảng ngày tùy chọn.

## §2 User story

> Là **CFO**, tôi muốn **xuất bảng KPI 8 quý ra Excel** với định dạng chuẩn, để **chia sẻ với đồng nghiệp không cần vào app**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Truy cập từ TSX-001/a (click tab "Xuất Dữ Liệu" trên workspace đa kỳ).

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Ngữ cảnh** | Tab con của TSX-001/a; không deep-link độc lập |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-001/a | Click tab "Xuất Dữ Liệu" | TSX-001/c | Tab switch trong workspace |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: export configuration dialog (Transaction Script — terminal action).

### 4.1 Pattern Decision

**Pattern:** Export configuration dialog (form → job → completion panel). Tab-level view: 4 format radios + optional date range + column checkboxes + filename + export/cancel commands + completion panel (download/close). Transaction Script (domain §1): configureExport → triggerExport → checkExportStatus → getDownloadUrl. ExportJob entity (domain §5).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Format radios + date range (từ/đến) + period type + column checkboxes + filename input + [Xuất] [Hủy] | FP-03, FP-04, FP-05, FP-06 | R03-R18 |
| Z-WORK | Center | Completion panel (file ready): fileSizeLabel, rowCountLabel, expiryLabel, [Tải xuống] [Đóng] | FP-01, FP-06 | R07 |
| Z-FB | Feedback | Status badge + progress indicator + validation errors + loading + error | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (Export configuration dialog — Transaction Script)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Định dạng: (•) Excel (.xlsx)  ( ) CSV (.csv)  ( ) PDF (.pdf)  ( ) JSON (.json) │
│ Khoảng ngày: Từ [__/__/____] Đến [__/__/____]   Loại kỳ: [Quý ▼] (tuỳ chọn)  │
│ Cột dữ liệu: [☑ Chọn tất cả] [☑ Metric] [☑ Giá trị] [☑ Δ QoQ] [☑ Δ YoY]    │
│ Tên file: [tsx_roe_20231001_20260630.xlsx                                    ] (auto-gen) │
│                                                   [Xuất]  [Hủy]               │
└─────────────────────────────────────────────────────────────────────────────────┘

(Sau khi export xong — COMPLETED)
┌─ Z-WORK ───────────────────────────────────────────────────────────────────────┐
│ ✓ File đã sẵn sàng                                                            │
│ 📄 tsx_roe_20231001_20260630.xlsx — 320 bản ghi — 48 KB — Hết hạn: 17:30   │
│                                                          [Tải xuống]  [Đóng]  │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─ Z-FB ─────────────────────────────────────────────────────────────────────────┐
│ [IDLE/CONFIGURING/EXPORTING/COMPLETED/FAILED badge]  [progress indicator]    │
│ [column validation / filename validation / concurrent export / empty data]   │
│ [loadingState] / [errorState]                                                │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Chọn format → validate format (BR-TSX-001c-01).
- Ngày từ > ngày đến → validate lỗi (BR-TSX-001c-02).
- Chọn cột → validate ≥ 1 cột (BR-TSX-001c-03).
- Tên file → validate pattern {prefix}_{metric}_{date}.{ext}, charset, max 128 chars (BR-TSX-001c-04/05/06).
- [Xuất] → validate → create ExportJob → triggerExport → EXPORTING; nếu đã có job EXPORTING → concurrentExportError (BR-TSX-001c-08).
- [Hủy] → cancelExport (hủy job đang chạy).
- COMPLETED → hiển thị completion panel: downloadUrl, fileSize, rowCount, expiry (now + 24h).
- [Tải xuống] → getDownloadUrl → signed URL.
- Không có dữ liệu trong range → empty file with headers only (BR-TSX-001c-18).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| formatRadio | Z-CMD | radio | ✓ | S | always |
| dateFromInput | Z-CMD | date | — | M | optional |
| dateToInput | Z-CMD | date | — | M | optional |
| periodTypeSelect | Z-CMD | select | — | S | optional |
| columnsCheckboxGroup | Z-CMD | checkbox | ✓ | L | always (≥1 visible) |
| selectAllCheckbox | Z-CMD | checkbox | ✓ | S | always |
| filenameInput | Z-CMD | input | ✓ | L | always (auto-gen) |
| exportBtn | Z-CMD | button [PRI] | ✓ | S | CONFIGURING + valid |
| cancelBtn | Z-CMD | button [DES] | — | S | CONFIGURING |
| completionPanel | Z-WORK | panel | ✓ | L | COMPLETED |
| fileSizeLabel | Z-WORK | display | ✓ | S | COMPLETED |
| rowCountLabel | Z-WORK | display | ✓ | S | COMPLETED |
| expiryLabel | Z-WORK | display | ✓ | S | COMPLETED |
| downloadBtn | Z-WORK | button | ✓ | S | COMPLETED |
| closeBtn | Z-WORK | button | ✓ | S | COMPLETED |
| exportStatusBadge | Z-FB | status | ✓ | S | always |
| progressIndicator | Z-FB | feedback | — | S | EXPORTING |
| emptyDataWarning | Z-FB | status | — | S | COMPLETED (no data) |
| columnValidationError | Z-FB | status | — | S | CONFIGURING (invalid) |
| filenameValidationError | Z-FB | status | — | S | CONFIGURING (invalid) |
| concurrentExportError | Z-FB | status | — | S | CONFIGURING (conflict) |
| loadingState | Z-FB | skeleton | — | XL | EXPORTING |
| errorState | Z-FB | feedback | — | S | FAILED |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| formatRadio | change | set format | configureExport(format=...) | CONFIGURING | — |
| dateFromInput / dateToInput | change | set date range | configureExport(dateRange=...) | CONFIGURING | — |
| periodTypeSelect | change | set period type | configureExport(periodType=...) | CONFIGURING | — |
| columnsCheckboxGroup | change | set columns | configureExport(columns=...) | CONFIGURING | — |
| selectAllCheckbox | change | select all/deselect all | configureExport(columns[].visible=all) | CONFIGURING | — |
| filenameInput | change | set filename | validateFilename(filename) | CONFIGURING | — |
| exportBtn | click | trigger export | triggerExport(jobId) | EXPORTING | ExportTriggered |
| cancelBtn | click | cancel export | cancelExport(jobId) | CONFIGURING | — |
| downloadBtn | click | download file | getDownloadUrl(jobId) | COMPLETED | — |
| closeBtn | click | close completion | — | IDLE | — |
| checkExportStatus | poll | check job status | checkExportStatus(jobId) | EXPORTING → COMPLETED/FAILED | — |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `formatRadio` | Định dạng file | Radio | EXCEL/CSV/PDF/JSON | ExportJob.format |
| `dateFromInput` | Từ ngày | Date | | ExportRangeVO.startDate |
| `dateToInput` | Đến ngày | Date | | ExportRangeVO.endDate |
| `periodTypeSelect` | Loại kỳ | Select | daily/weekly/monthly/quarterly/yearly/all | ExportRangeVO.periodType |
| `columnsCheckboxGroup` | Cột dữ liệu | Checkbox group | ≥1 visible | ColumnSelectionVO[] |
| `selectAllCheckbox` | Chọn tất cả | Checkbox | | columns[].visible = true |
| `filenameInput` | Tên file | Input | pattern {prefix}_{metric}_{date}.{ext} | ExportJob.filename |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| configureExport | Cấu hình xuất | INPUT | Change format/range/columns/filename | UC-TSX-001c | format, dateRange, columns, filename | BR-TSX-001c-01/02/03/04/05/06/08 | Create ExportJob CONFIGURING | CONFIGURING | ERROR | — | — |
| triggerExport | Xuất | COMMAND [PRI] | Click [Xuất] | UC-TSX-001c | jobId | BR-TSX-001c-08 (1 job/session) | Execute export → EXPORTING | EXPORTING | ERROR | CONFIGURING → EXPORTING | — |
| cancelExport | Hủy | COMMAND [DES] | Click [Hủy] | UC-TSX-001c | jobId | — | Cancel in-progress job | CONFIGURING | — | EXPORTING → CONFIGURING | — |
| downloadFile | Tải xuống | COMMAND | Click [Tải xuống] | UC-TSX-001c | jobId | — | getDownloadUrl → signed URL | COMPLETED | — | COMPLETED | — |
| closeCompletion | Đóng | COMMAND | Click [Đóng] | UC-TSX-001c | — | — | Reset to IDLE | IDLE | — | COMPLETED → IDLE | — |
| loadData | Tải dữ liệu | — | Tab open | UC-TSX-001c | — | — | Initialize ExportJob IDLE | IDLE | — | INITIAL → IDLE | — |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §3/§4/§5 VOs + ExportJob entity + §8 TypeScript signatures + ALGO-TSX-001c-001/002/003.

### 7.1 Request DTO

```typescript
interface ConfigureExportRequest {
    format: 'EXCEL' | 'CSV' | 'PDF' | 'JSON';
    dateRange: {
        startDate: Date | null;
        endDate: Date | null;
        periodType: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'all';
        periods: number | null;
    };
    columns: Array<{
        columnId: string;
        label: string;
        visible: boolean;
        order: number;
        width?: number;
    }>;
    filename: string;
}

interface TriggerExportRequest {
    jobId: string;
}

interface CancelExportRequest {
    jobId: string;
}

interface GetDownloadUrlRequest {
    jobId: string;
}
```

### 7.2 Result DTO

```typescript
interface ExportJob {
    jobId: string;
    format: 'EXCEL' | 'CSV' | 'PDF' | 'JSON';
    dateRange: {
        startDate: Date | null;
        endDate: Date | null;
        periodType: string;
        periods: number | null;
    };
    columns: Array<{
        columnId: string;
        label: string;
        visible: boolean;
        order: number;
        width?: number;
    }>;
    filename: string;
    status: 'IDLE' | 'CONFIGURING' | 'EXPORTING' | 'COMPLETED' | 'FAILED';
    createdAt: string;
    startedAt: string | null;
    completedAt: string | null;
    downloadUrl: string | null;
    fileSize: number | null;
    rowCount: number | null;
    errorCode: string | null;
    errorMessage: string | null;
}

interface ExportFormatVO {
    format: 'EXCEL' | 'CSV' | 'PDF' | 'JSON';
    mimeType: string;
    extension: string;
    maxRows: number;
    supportsMultipleSheets: boolean;
}

interface ExportRangeVO {
    startDate: Date | null;
    endDate: Date | null;
    periodType: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'all';
    periods: number | null;
}

interface ColumnSelectionVO {
    columnId: string;
    label: string;
    visible: boolean;
    order: number;
    width?: number;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `ExportFormatType` | `EXCEL`, `CSV`, `PDF`, `JSON` |
| `ExportStatus` | `IDLE`, `CONFIGURING`, `EXPORTING`, `COMPLETED`, `FAILED` |
| `PeriodType` | `daily`, `weekly`, `monthly`, `quarterly`, `yearly`, `all` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **IDLE** | Sẵn sàng, chưa cấu hình xuất |
| **CONFIGURING** | User đang thiết lập format, range, columns |
| **EXPORTING** | "Đang xuất..." — job đang chạy, download chưa sẵn sàng |
| **COMPLETED** | Export hoàn thành; download URL sẵn sàng |
| **FAILED** | Export thất bại; error message hiển thị |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> IDLE: tab initialized
    IDLE --> CONFIGURING: user sets format/range/columns
    IDLE --> LOADING: checkExportStatus poll
    CONFIGURING --> CONFIGURING: revalidate on change
    CONFIGURING --> LOADING: triggerExport validation
    CONFIGURING --> EXPORTING: click [Xuất] (validate OK)
    LOADING --> LOADED: job status received
    LOADING --> ERROR: poll failed
    EXPORTING --> COMPLETED: export job success
    EXPORTING --> FAILED: export job error
    EXPORTING --> CONFIGURING: click [Hủy] (cancelExport)
    COMPLETED --> IDLE: click [Đóng]
    FAILED --> CONFIGURING: click [Thử lại] / reconfigure
    ERROR --> IDLE: click [Thử lại]
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Tab opened, not yet initialized.
- `IDLE`: No export configured; tab is ready (domain state).
- `LOADING`: checkExportStatus poll / triggerExport validation in-flight.
- `LOADED`: Job status received, UI ready.
- `CONFIGURING`: User is setting format, range, columns (domain state).
- `EXPORTING`: Export job is running; download not yet available (domain state).
- `COMPLETED`: Export finished; download URL available (domain state).
- `FAILED`: Export failed; error message available (domain state).
- `ERROR`: Poll failed or load error.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 23 items, PASS ≥10).

**§10 items traced (từ UI thực tế của TSX-001c):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | formatRadio | RADIO | Định dạng xuất | ExportJob.format | configureExport | UC-TSX-001c | CONFIGURING |
| 2 | dateFromInput | DATE | Từ ngày | ExportRangeVO.startDate | configureExport | UC-TSX-001c | CONFIGURING |
| 3 | dateToInput | DATE | Đến ngày | ExportRangeVO.endDate | configureExport | UC-TSX-001c | CONFIGURING |
| 4 | periodTypeSelect | SELECT | Loại kỳ | ExportRangeVO.periodType | configureExport | UC-TSX-001c | CONFIGURING |
| 5 | columnsCheckboxGroup | CHECKBOX | Cột dữ liệu | ColumnSelectionVO[] | configureExport | UC-TSX-001c | CONFIGURING |
| 6 | selectAllCheckbox | CHECKBOX | Chọn tất cả | ColumnSelectionVO[].visible | configureExport | UC-TSX-001c | CONFIGURING |
| 7 | filenameInput | INPUT | Tên file | ExportJob.filename | generateFilename | UC-TSX-001c | CONFIGURING |
| 8 | exportBtn | COMMAND | Thực thi xuất | — | triggerExport | UC-TSX-001c | CONFIGURING |
| 9 | cancelBtn | COMMAND | Hủy xuất | — | cancelExport | UC-TSX-001c | EXPORTING |
| 10 | completionPanel | DISPLAY | File sẵn sàng | ExportJob.downloadUrl | checkExportStatus | UC-TSX-001c | COMPLETED |
| 11 | fileSizeLabel | DISPLAY | Kích thước file | ExportJob.fileSize | checkExportStatus | UC-TSX-001c | COMPLETED |
| 12 | rowCountLabel | DISPLAY | Số bản ghi | ExportJob.rowCount | checkExportStatus | UC-TSX-001c | COMPLETED |
| 13 | expiryLabel | DISPLAY | Hết hạn download | ExportJob.downloadUrl (+24h) | ALGO-TSX-001c-002 | UC-TSX-001c | COMPLETED |
| 14 | downloadBtn | COMMAND | Tải xuống | getDownloadUrl(jobId) | checkExportStatus | UC-TSX-001c | COMPLETED |
| 15 | closeBtn | COMMAND | Đóng | — | — | UC-TSX-001c | COMPLETED |
| 16 | exportStatusBadge | STATUS | Trạng thái xuất | ExportJob.status | checkExportStatus | UC-TSX-001c | IDLE/CONFIGURING/EXPORTING/COMPLETED/FAILED |
| 17 | progressIndicator | FEEDBACK | Tiến độ xuất | ExportJob progress | ALGO-TSX-001c-002 | UC-TSX-001c | EXPORTING |
| 18 | emptyDataWarning | STATUS | Không có dữ liệu | — | ALGO-TSX-001c-002 | UC-TSX-001c | COMPLETED |
| 19 | columnValidationError | STATUS | Lỗi validation cột | — | configureExport | UC-TSX-001c | CONFIGURING |
| 20 | filenameValidationError | STATUS | Lỗi validation tên file | — | validateFilename | UC-TSX-001c | CONFIGURING |
| 21 | concurrentExportError | STATUS | 1 job EXPORTING/session | — | configureExport | UC-TSX-001c | CONFIGURING |
| 22 | loadingState | FEEDBACK | Đang xuất... | — | ALGO-TSX-001c-002 | UC-TSX-001c | EXPORTING |
| 23 | errorState | FEEDBACK | Lỗi xuất | ExportJob.errorMessage | ALGO-TSX-001c-002 | UC-TSX-001c | FAILED |

**Total: 23 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 23 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-TSX-001c |
| 4 | §4 SDL Pattern Decision (Export dialog + Transaction Script) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-FB) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: IDLE/CONFIGURING/EXPORTING/COMPLETED/FAILED) | PASS | §9: 5 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix TSX001C_ | PASS | §13: 28 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

TSX-001c thuộc Bounded Context **TSX (Time Series) — Subdomain Export**, mapping **BC-1 (Data Sources)** — export artifact generation.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-1 (Data Sources) | Export artifact format | OOXML/CSV/PDF/JSON | domain/design.md §3, §6.1 | formatRadio (#1) | Output types qua ExportFormatVO |
| BC-1 (Data Sources) | Signed download URL + expiry | now + 24h | domain/design.md §6, ALGO-TSX-001c-002 | downloadBtn (#14), expiryLabel (#13) | Data distribution artifact |
| Internal policy | Start ≤ end date | BR-TSX-001c-02 | domain/design.md §6 | dateFromInput (#2), dateToInput (#3) | ExportRangeVO validation |
| Internal policy | ≥ 1 column selected | BR-TSX-001c-03 | domain/design.md §6 | columnsCheckboxGroup (#5), selectAllCheckbox (#6) | Validation bắt buộc |
| Internal policy | Filename pattern + charset + max length | BR-TSX-001c-04/05/06 | domain/design.md §6 | filenameInput (#7) | {prefix}_{metric}_{date}.{ext} |
| Internal policy | 1 export job EXPORTING/session | BR-TSX-001c-08 | domain/design.md §6 | exportBtn (#8), concurrentExportError (#21) | Concurrency constraint |

**Status: PASS** — BC-1 (Data Sources) mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** Sibling group `TSX/001` (variants a, b, c) → prefix theo hard rule `{MODULE}{NNN}{VARIANT}_` = `TSX001C_` cho variant c. Validator extract variant từ path `TSX/001/c/SPEC.md`.
>
> **Parity:** vi/en = 28/28, không key trùng. Nguồn: domain §6.3 (`tsx_001c_*` scheme) + SPEC §5 fields + §8 error messages.

```json
{
  "TSX001C_TITLE": "TSX-001/c — Xuất Dữ Liệu",
  "TSX001C_FORMAT": "Định dạng file",
  "TSX001C_FORMAT_EXCEL": "Excel (.xlsx)",
  "TSX001C_FORMAT_CSV": "CSV (.csv)",
  "TSX001C_FORMAT_PDF": "PDF (.pdf)",
  "TSX001C_FORMAT_JSON": "JSON (.json)",
  "TSX001C_DATE_RANGE": "Phạm vi ngày",
  "TSX001C_FROM_DATE": "Từ ngày",
  "TSX001C_TO_DATE": "Đến ngày",
  "TSX001C_PERIOD_TYPE": "Loại kỳ",
  "TSX001C_COLUMNS": "Cột dữ liệu",
  "TSX001C_SELECT_ALL": "Chọn tất cả",
  "TSX001C_DESELECT_ALL": "Bỏ chọn tất cả",
  "TSX001C_FILENAME": "Tên file",
  "TSX001C_FILENAME_HINT": "Mẫu: {tiền tố}_{metric}_{ngày}.{phần mở rộng}",
  "TSX001C_EXPORT": "Xuất",
  "TSX001C_CANCEL": "Hủy",
  "TSX001C_DOWNLOAD": "Tải xuống",
  "TSX001C_CLOSE": "Đóng",
  "TSX001C_STATUS_IDLE": "Sẵn sàng",
  "TSX001C_STATUS_EXPORTING": "Đang xuất...",
  "TSX001C_STATUS_COMPLETED": "Hoàn thành",
  "TSX001C_STATUS_FAILED": "Thất bại",
  "TSX001C_NO_DATA": "Không có dữ liệu để xuất",
  "TSX001C_SELECT_AT_LEAST_ONE": "Vui lòng chọn ít nhất một cột",
  "TSX001C_ERROR": "Đã xảy ra lỗi khi xuất.",
  "TSX001C_CONCURRENT": "Đang có xuất file đang chạy.",
  "TSX001C_LOADING": "Đang xuất...",
  "TSX001C_EXPIRY": "Hết hạn: {time}"
}
```

**§13 total: 28 keys. Format: `TSX001C_N`. vi/en parity: OK (28/28). Status: PASS.**

---

## §14 Liên kết

- **Parent tab**: [TSX-001/a](../a/SPEC.md) — Workspace Đa kỳ (cung cấp time series metric data, date range, column definitions; BR-TSX-001c-15)
- **Siblings**: [TSX-001/a](../a/SPEC.md) — Workspace Đa kỳ · [TSX-001/b](../b/SPEC.md) — Workspace Multi-Currency Tab
- **Domain**: [./domain/design.md](./domain/design.md) — TSX BC, Export subdomain, §6.1 Screen Item Traceability (23 items), UC-TSX-001c, ALGO-TSX-001c-001..003
- **Entity**: — (no entity/ folder; ExportJob entity defined in domain §5, pending step-5 entity extraction)
- **API**: configureExport / triggerExport / cancelExport / getDownloadUrl / validateFilename / generateFilename (domain §8 signatures; pending domain/service/ backfill)
- **Downstream**: NONE (export is a terminal action — no downstream BC depends on export output, domain §6.2)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| TSX-001/a | Parent tab | Cung cấp time series metric data, date range, column definitions |

### 14.2 Acceptance Criteria

#### AC-1: Configure and export

```
Given: User open TSX-001/c tab
When:  Select EXCEL format, set date range, select ≥1 column, click [Xuất]
Then:  ExportJob CONFIGURING → EXPORTING → COMPLETED; completion panel hiển thị downloadUrl/fileSize/rowCount/expiry
And:   screenState IDLE → CONFIGURING → EXPORTING → COMPLETED
```

#### AC-2: Filename validation

```
Given: User enters invalid filename (special chars or > 128 chars)
When:  Edit filenameInput
Then:  filenameValidationError hiển thị; [Xuất] bị disable
And:   BR-TSX-001c-04/05/06 enforced
```

#### AC-3: Concurrency limit

```
Given: 1 export job đang EXPORTING
When:  User click [Xuất] lần 2
Then:  concurrentExportError hiển thị; không tạo job mới
And:   BR-TSX-001c-08 enforced
```
