# TSX-001/c — Workspace Export Tab

## §1. Bounded Context

| Field | Value |
|-------|-------|
| BC | TSX (Time Series) |
| Subdomain | Export |
| Screen ID | TSX-001/c |
| Screen Title | Workspace Export Tab |
| Type | Core |
| Pattern | Transaction Script |
| Module | tsx |
| Screen Path | tsx/001/c |

## §2. Domain Events

| Event | Trigger | Payload |
|-------|---------|---------|
| `ExportConfigured` | User sets export options (format, range, columns) | `{ jobId, format, dateRange, columnCount }` |
| `ExportTriggered` | User initiates export | `{ jobId, triggeredAt }` |
| `ExportCompleted` | Export job finishes successfully | `{ jobId, downloadUrl, fileSize, rowCount }` |
| `ExportFailed` | Export job fails | `{ jobId, errorCode, errorMessage }` |

## §3. Entities & Value Objects

| Concept | Type | Description |
|---------|------|-------------|
| `ExportFormat` | Value Object | Supported export format with MIME type and extension |
| `ExportRange` | Value Object | Date range or period selection for export |
| `ExportColumn` | Value Object | A column descriptor with id, label, and visibility flag |
| `ExportFilename` | Value Object | Computed filename with pattern and sanitization |
| `ExportDestination` | Value Object | Download destination: browser download / server storage path |

## §4. VO Specs

### ExportFormatVO
```typescript
type ExportFormatType = "EXCEL" | "CSV" | "PDF" | "JSON";

interface ExportFormatVO {
  format: ExportFormatType;
  mimeType: string;    // e.g. "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  extension: string;   // e.g. ".xlsx"
  maxRows: number;     // max rows per file (PDF: 1000, EXCEL: 65536, CSV: unlimited)
  supportsMultipleSheets: boolean;
}
```

### ExportRangeVO
```typescript
interface ExportRangeVO {
  startDate: Date | null;   // null = from beginning
  endDate: Date | null;     // null = to latest
  periodType: "daily" | "weekly" | "monthly" | "quarterly" | "yearly" | "all";
  periods: number | null;   // null = all periods in range
}
```

### ColumnSelectionVO
```typescript
interface ColumnSelectionVO {
  columnId: string;
  label: string;
  visible: boolean;
  order: number;
  width?: number;   // for Excel/PDF
}
```

## §5. Entity

### ExportJob (Entity)

```
ExportJob (Entity)
├── jobId: UUID (PK)
├── format: ExportFormatType
├── dateRange: ExportRangeVO
├── columns: ColumnSelectionVO[]
├── filename: string
├── status: ExportStatus   // "IDLE" | "CONFIGURING" | "EXPORTING" | "COMPLETED" | "FAILED"
├── createdAt: datetime
├── startedAt: datetime | null
├── completedAt: datetime | null
├── downloadUrl: string | null
├── fileSize: number | null
├── rowCount: number | null
├── errorCode: string | null
└── errorMessage: string | null
```

## §6. Business Rules

### §6.1 Rule Index

| Rule ID | Statement | Severity |
|---------|-----------|----------|
| BR-TSX-001c-01 | Supported export formats are EXCEL, CSV, PDF, JSON only | MUST |
| BR-TSX-001c-02 | Date range start date must be before or equal to end date | MUST |
| BR-TSX-001c-03 | At least one column must be selected for export | MUST |
| BR-TSX-001c-04 | Filename must match pattern `{prefix}_{metric}_{date}.{ext}` | MUST |
| BR-TSX-001c-05 | Filename may only contain alphanumeric characters, underscore, hyphen | MUST |
| BR-TSX-001c-06 | Filename max length is 128 characters | MUST |
| BR-TSX-001c-07 | Export job expires (download URL invalidates) after 24 hours | MUST |
| BR-TSX-001c-08 | Only one export job can be in EXPORTING state per user session | MUST |
| BR-TSX-001c-09 | CSV export uses UTF-8 BOM for Excel compatibility | MUST |
| BR-TSX-001c-10 | PDF export renders header row as frozen row | MUST |
| BR-TSX-001c-11 | JSON export uses ISO 8601 date strings | MUST |
| BR-TSX-001c-12 | EXCEL export supports .xlsx format (OOXML) with single or multiple sheets | MUST |
| BR-TSX-001c-13 | If export data exceeds format row limit, truncate with warning | SHOULD |
| BR-TSX-001c-14 | Export column order matches the configured order from ExportJob | MUST |
| BR-TSX-001c-15 | Export respects the date range from parent TSX-001/a workspace | MUST |
| BR-TSX-001c-16 | Numeric values in EXCEL export are stored as numbers, not text | MUST |
| BR-TSX-001c-17 | Hidden columns (visible=false) are excluded from export | MUST |
| BR-TSX-001c-18 | If no data exists in range, export produces empty file with headers only | MUST |
| BR-TSX-001c-19 | Export progress is estimated and reported during EXPORTING state | SHOULD |
| BR-TSX-001c-20 | PDF export page size defaults to A4 landscape | DEFAULT |

### §6.2 Data Flow

- **Upstream:** TSX-001/a (parent workspace tab — provides time series metric data, date range, column definitions)
- **Downstream:** None (export is a terminal action; no downstream BC depends on export output)

### §6.3 Locale Keys (tsx_001c_ prefix)

| Key | Label |
|-----|-------|
| `tsx_001c_header` | Xuất Dữ Liệu |
| `tsx_001c_format` | Định dạng |
| `tsx_001c_format_excel` | Excel (.xlsx) |
| `tsx_001c_format_csv` | CSV (.csv) |
| `tsx_001c_format_pdf` | PDF (.pdf) |
| `tsx_001c_format_json` | JSON (.json) |
| `tsx_001c_date_range` | Phạm vi ngày |
| `tsx_001c_start_date` | Từ ngày |
| `tsx_001c_end_date` | Đến ngày |
| `tsx_001c_period_type` | Loại kỳ |
| `tsx_001c_columns` | Cột dữ liệu |
| `tsx_001c_select_all` | Chọn tất cả |
| `tsx_001c_deselect_all` | Bỏ chọn tất cả |
| `tsx_001c_filename` | Tên file |
| `tsx_001c_export` | Xuất |
| `tsx_001c_cancel` | Hủy |
| `tsx_001c_download` | Tải xuống |
| `tsx_001c_status_idle` | Sẵn sàng |
| `tsx_001c_status_exporting` | Đang xuất... |
| `tsx_001c_status_completed` | Hoàn thành |
| `tsx_001c_status_failed` | Thất bại |

## §7. Domain State

```
IDLE           → No export configured; tab is ready
CONFIGURING    → User is setting format, range, columns
EXPORTING      → Export job is running; download not yet available
COMPLETED      → Export finished; download URL available
FAILED         → Export failed; error message available
```

## §8. TypeScript Signatures

```typescript
// Configure export job with format, range, columns
function configureExport(
  format: ExportFormatType,
  dateRange: ExportRangeVO,
  columns: ColumnSelectionVO[],
  filename: string
): ExportJob;

// Trigger export execution
function triggerExport(jobId: UUID): Promise<ExportCompleted | ExportFailed>;

// Check export job status
function checkExportStatus(jobId: UUID): Promise<ExportJob>;

// Get download URL for completed export
function getDownloadUrl(jobId: UUID): string | null;

// Cancel in-progress export
function cancelExport(jobId: UUID): Promise<void>;

// Validate filename pattern
function validateFilename(
  rawFilename: string,
  prefix: string,
  metricId: string
): ValidationResult;

// Generate default filename
function generateFilename(
  metricId: string,
  dateRange: ExportRangeVO,
  format: ExportFormatType
): string;
```

## §9. §36B Audit Checklist

| # | Checklist Item | Status | Source |
|---|---------------|--------|--------|
| 1 | Bounded Context mapping: BC=TSX, Subdomain=Export, Type=Core, Pattern=Transaction Script | PASS | §1 |
| 2 | Domain Events: ExportConfigured, ExportTriggered, ExportCompleted, ExportFailed with complete payloads | PASS | §2 |
| 3 | Entity/VO definitions: ExportFormat, ExportRange, ExportColumn, ExportFilename, ExportDestination | PASS | §3 |
| 4 | VO specs: ExportFormatVO, ExportRangeVO, ColumnSelectionVO with field-level types | PASS | §4 |
| 5 | Entity: ExportJob with all fields, PK, status enum, timestamps, error tracking | PASS | §5 |
| 6 | Business rules: 20 rules covering format validity, date range, column selection, filename pattern, concurrency, expiry | PASS | §6 |
| 7 | Domain state: IDLE/CONFIGURING/EXPORTING/COMPLETED/FAILED with transitions | PASS | §7 |
| 8 | TypeScript signatures: configureExport, triggerExport, checkExportStatus, getDownloadUrl, validateFilename | PASS | §8 |
| 9 | §6.2: Upstream TSX-001/a, downstream NONE; §6.3: 18 locale keys with tsx_001c_ prefix | PASS | §6.2-6.3 |
| 10 | §10 ALGO index: ALGO-TSX-001c-001..003 defined | PASS | §10 |

**Audit Result: PASS** — All §36B items satisfied.

## §10. ALGO Index

| ALGO ID | Name | Description |
|---------|------|-------------|
| ALGO-TSX-001c-001 | Export Job Configuration | Validate format, date range, columns, filename; create ExportJob entity |
| ALGO-TSX-001c-002 | Export Execution | Execute export by fetching time series data, transforming to target format, writing file |
| ALGO-TSX-001c-003 | Filename Generation | Generate valid filename from metric ID, date range, format; sanitize invalid characters |

---

## §6.1 Screen Item Traceability (canonical SoT)

> **Screen**: TSX-001/c — Workspace Export Tab
> **Screen Type**: S1 Analysis (Tab) | **Density**: D2 | **Anchor**: exportForm
> **Screen Role**: tab | **Pattern**: Transaction Script (form → job → completion panel)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction | BC |
|---|----------------|------|----------------|-----------|------|----------|-------|-------------|-----|
| 1 | formatRadio | RADIO | ExportJob.format — định dạng xuất | ExportJob.format | configureExport | UC-TSX-001c | CONFIGURING | Change → revalidate | BC-1 |
| 2 | dateFromInput | DATE | ExportRangeVO.startDate — từ ngày | ExportRangeVO.startDate | configureExport | UC-TSX-001c | CONFIGURING | Change → validate start ≤ end | BC-1 |
| 3 | dateToInput | DATE | ExportRangeVO.endDate — đến ngày | ExportRangeVO.endDate | configureExport | UC-TSX-001c | CONFIGURING | Change → validate start ≤ end | BC-1 |
| 4 | periodTypeSelect | SELECT | ExportRangeVO.periodType — loại kỳ | ExportRangeVO.periodType | configureExport | UC-TSX-001c | CONFIGURING | Change → recompute periods | — |
| 5 | columnsCheckboxGroup | CHECKBOX | ColumnSelectionVO[] — cột chọn | ColumnSelectionVO[] | configureExport | UC-TSX-001c | CONFIGURING | Toggle → validate ≥1 | BC-1 |
| 6 | selectAllCheckbox | CHECKBOX | columns[].visible = true | ColumnSelectionVO[].visible | configureExport | UC-TSX-001c | CONFIGURING | Click → all visible | — |
| 7 | filenameInput | INPUT | ExportJob.filename — tên file | ExportJob.filename | generateFilename | UC-TSX-001c | CONFIGURING | Edit → validate pattern | BC-1 |
| 8 | exportBtn | COMMAND | Thực thi xuất | — | triggerExport | UC-TSX-001c | CONFIGURING | Click → ExportTriggered | BC-1 |
| 9 | cancelBtn | COMMAND | Hủy xuất | — | cancelExport | UC-TSX-001c | EXPORTING | Click → cancel job | — |
| 10 | completionPanel | DISPLAY | ExportJob (COMPLETED) — file sẵn sàng | ExportJob.downloadUrl | checkExportStatus | UC-TSX-001c | COMPLETED | — | — |
| 11 | fileSizeLabel | DISPLAY | Kích thước file | ExportJob.fileSize | checkExportStatus | UC-TSX-001c | COMPLETED | — | — |
| 12 | rowCountLabel | DISPLAY | Số bản ghi | ExportJob.rowCount | checkExportStatus | UC-TSX-001c | COMPLETED | — | — |
| 13 | expiryLabel | DISPLAY | Hết hạn download | ExportJob.downloadUrl (+24h) | ALGO-TSX-001c-002 | UC-TSX-001c | COMPLETED | — | BC-1 |
| 14 | downloadBtn | COMMAND | Tải xuống | getDownloadUrl(jobId) | checkExportStatus | UC-TSX-001c | COMPLETED | Click → download | BC-1 |
| 15 | closeBtn | COMMAND | Đóng | — | — | UC-TSX-001c | COMPLETED | Click → reset IDLE | — |
| 16 | exportStatusBadge | STATUS | ExportJob.status | ExportJob.status | checkExportStatus | UC-TSX-001c | IDLE/CONFIGURING/EXPORTING/COMPLETED/FAILED | — | — |
| 17 | progressIndicator | FEEDBACK | Tiến độ xuất | ExportJob progress | ALGO-TSX-001c-002 | UC-TSX-001c | EXPORTING | — | — |
| 18 | emptyDataWarning | STATUS | Không có dữ liệu trong range | — | ALGO-TSX-001c-002 | UC-TSX-001c | COMPLETED | — | — |
| 19 | columnValidationError | STATUS | Validation lỗi cột | — | configureExport | UC-TSX-001c | CONFIGURING | — | — |
| 20 | filenameValidationError | STATUS | Validation lỗi tên file | — | validateFilename | UC-TSX-001c | CONFIGURING | — | BC-1 |
| 21 | concurrentExportError | STATUS | 1 job EXPORTING/session | — | configureExport | UC-TSX-001c | CONFIGURING | — | — |
| 22 | loadingState | FEEDBACK | Đang xuất... | — | ALGO-TSX-001c-002 | UC-TSX-001c | EXPORTING | — | — |
| 23 | errorState | FEEDBACK | Lỗi xuất | ExportJob.errorMessage | ALGO-TSX-001c-002 | UC-TSX-001c | FAILED | — | — |

**Total: 23 screen items. Target: >= 10. Status: PASS.**


### ALGO-TSX-001c-001: Export Job Configuration

```
INPUT:  format (ExportFormatType), dateRange (ExportRangeVO), columns (ColumnSelectionVO[]), filename (string)
OUTPUT: ExportJob (Entity)

STEPS:
  1. Validate format is one of [EXCEL, CSV, PDF, JSON] (BR-TSX-001c-01)
  2. Validate dateRange.startDate <= dateRange.endDate (BR-TSX-001c-02)
  3. visibleColumns = columns.filter(c => c.visible === true)
  4. Validate visibleColumns.length >= 1 (BR-TSX-001c-03)
  5. Validate filename:
     a. Strip invalid chars (keep alphanumeric, underscore, hyphen) (BR-TSX-001c-05)
     b. Check length <= 128 (BR-TSX-001c-06)
     c. Validate pattern matches BR-TSX-001c-04
  6. Detect existing EXPORTING job for current session (BR-TSX-001c-08)
     → If exists: reject with CONCURRENT_EXPORT error
  7. Check data availability for dateRange from upstream TSX-001/a (BR-TSX-001c-15)
  8. Create ExportJob in CONFIGURING state
  9. RETURN ExportJob
```

### ALGO-TSX-001c-002: Export Execution

```
INPUT:  jobId (UUID)
OUTPUT: ExportCompleted | ExportFailed

STEPS:
  1. ExportJob.status = EXPORTING
  2. Fetch time series data from TSX-001/a context filtered by ExportJob.dateRange
  3. Filter columns: keep only columns where visible=true, order by order field (BR-TSX-001c-14, BR-TSX-001c-17)
  4. FOR EACH row in time series data:
     a. Convert numeric values to native numbers (not strings) (BR-TSX-001c-16)
     b. Convert date values per format (JSON: ISO 8601) (BR-TSX-001c-11)
  5. SWITCH ExportJob.format:
     EXCEL: write .xlsx using sheetjs/ExcelJS; support multiple sheets if data > 65536 rows
     CSV:   write UTF-8 with BOM (BR-TSX-001c-09); check row limit (BR-TSX-001c-13)
     PDF:   render table with frozen header row, A4 landscape (BR-TSX-001c-10, BR-TSX-001c-20)
     JSON:  serialize array of objects with ISO 8601 dates
  6. Store file and generate download URL; set expiry to now + 24h (BR-TSX-001c-07)
  7. Update ExportJob: status=COMPLETED, downloadUrl, fileSize, rowCount
  8. RETURN ExportCompleted
  ON ERROR:
  9. Update ExportJob: status=FAILED, errorCode, errorMessage
  10. RETURN ExportFailed
```

### ALGO-TSX-001c-003: Filename Generation

```
INPUT:  metricId (string), dateRange (ExportRangeVO), format (ExportFormatType)
OUTPUT: string (valid filename)

STEPS:
  1. prefix = "TSX" (hardcoded)
  2. metricSlug = metricId.toLowerCase().replace(/[^a-z0-9]/g, "_")
  3. IF dateRange.startDate and dateRange.endDate:
     dateSlug = formatDate(dateRange.startDate, "yyyyMMdd") + "_" + formatDate(dateRange.endDate, "yyyyMMdd")
  4. ELSE IF dateRange.periods:
     dateSlug = "last_" + dateRange.periods + "_" + dateRange.periodType
  5. ELSE: dateSlug = "all"
  6. extension = SELECT format:
     EXCEL → ".xlsx"
     CSV   → ".csv"
     PDF   → ".pdf"
     JSON  → ".json"
  7. rawFilename = prefix + "_" + metricSlug + "_" + dateSlug + extension
  8. Sanitize: replace any character not in [a-zA-Z0-9_\-\.] with "_" (BR-TSX-001c-05)
  9. Truncate to 128 chars if needed (BR-TSX-001c-06)
  10. RETURN sanitized filename
```
