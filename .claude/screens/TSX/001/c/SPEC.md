# TSX-001/c — Workspace Export Tab

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Tab (sub-variant)                                                     |
| **Phân hệ**       | TS (Treasury / Phân tích đa kỳ)                                      |
| **Parent**        | [TSX-001/a](./a/SPEC.md)                                             |
| **Menu**          | (Tab "Xuất Dữ Liệu" trên TSX-001/a workspace)                        |
| **Persona chính** | CFO, KTT                                                             |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | B                                                                    |
| **Bounded Context** | TSX (Time Series) — Subdomain: Export, Type: Core, Pattern: Transaction Script |
| **Damodaran BC**  | BC-1 (Data Sources — export artifact generation)                 |

---

## 1. Mục đích (1–2 câu)

Workspace tab xuất dữ liệu — cấu hình và thực thi xuất bảng KPI × kỳ ra Excel/CSV/PDF/JSON với bộ lọc khoảng ngày tùy chọn.

## 2. User story

> Là **CFO**, tôi muốn **xuất bảng KPI 8 quý ra Excel** với định dạng chuẩn, để **chia sẻ với đồng nghiệp không cần vào app**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện              | Đến tiếp         |
|-----------|--------------------------|-------------------|
| TSX-001/a | Click tab "Xuất Dữ Liệu" | TSX-001/c (tab)  |

## 4. Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: export configuration dialog (Transaction Script — terminal action).

### 4.1 Pattern Decision

**Export configuration dialog** (form → job → completion panel).
- Tab-level view: 4 format radios + optional date range + column checkboxes + filename + export/cancel commands + completion panel (download/close).
- Transaction Script (domain §1): configureExport → triggerExport → checkExportStatus → getDownloadUrl. ExportJob entity (domain §5).
- **DOMAIN_GAP**: domain/design.md có NO §6.1 Screen Item Traceability (§6.1 là Rule Index với 20 BR) — §36A below is DERIVED from SPEC §5 fields + §8 actions + domain §3/§4/§5/§7 concepts, no invented concepts. Pending step-2 backfill §6.1 vào domain/design.md.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-CMD | Format + date range + columns + filename + commands | formatRadio, dateFromInput, dateToInput, periodTypeSelect, columnsCheckboxGroup, selectAllCheckbox, filenameInput, exportBtn, cancelBtn |
| Z-WORK | Completion panel (file ready) | completionPanel, fileSizeLabel, rowCountLabel, expiryLabel, downloadBtn, closeBtn |
| Z-FB | Status + validation + progress + error | exportStatusBadge, progressIndicator, emptyDataWarning, columnValidationError, filenameValidationError, concurrentExportError, loadingState, errorState |

### 4.3 ASCII wireframe

```
┌─ Định dạng: (•) Excel (.xlsx)  ( ) CSV (.csv)  ( ) PDF (.pdf)  ( ) JSON (.json) ─┐
│ Khoảng ngày: Từ [__/__/____] Đến [__/__/____]   Loại kỳ: [Quý ▼]  (tuỳ chọn) ──┐
│ Cột dữ liệu: [☑ Chọn tất cả] [☑ Metric] [☑ Giá trị] [☑ Δ QoQ] [☑ Δ YoY] ─────┐
│ Tên file: [tsx_roe_20231001_20260630.xlsx                          ]  (auto-gen) ─┐
│                                                       [Xuất]  [Hủy]               │
└────────────────────────────────────────────────────────────────────────────────────┘

(Sau khi export xong — COMPLETED)
┌─ ✓ File đã sẵn sàng ───────────────────────────────────────────────────────────┐
│ 📄 tsx_roe_20231001_20260630.xlsx — 320 bản ghi — 48 KB — Hết hạn: 17:30  │
│                                                          [Tải xuống]  [Đóng]  │
└────────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet (23 slots — DOMAIN_GAP derived)

| # | Slot | Type | Zone |
|---|---|---|---|
| 1 | formatRadio | RADIO | Z-CMD |
| 2 | dateFromInput | DATE | Z-CMD |
| 3 | dateToInput | DATE | Z-CMD |
| 4 | periodTypeSelect | SELECT | Z-CMD |
| 5 | columnsCheckboxGroup | CHECKBOX | Z-CMD |
| 6 | selectAllCheckbox | CHECKBOX | Z-CMD |
| 7 | filenameInput | INPUT | Z-CMD |
| 8 | exportBtn | COMMAND | Z-CMD |
| 9 | cancelBtn | COMMAND | Z-CMD |
| 10 | completionPanel | DISPLAY | Z-WORK |
| 11 | fileSizeLabel | DISPLAY | Z-WORK |
| 12 | rowCountLabel | DISPLAY | Z-WORK |
| 13 | expiryLabel | DISPLAY | Z-WORK |
| 14 | downloadBtn | COMMAND | Z-WORK |
| 15 | closeBtn | COMMAND | Z-WORK |
| 16 | exportStatusBadge | STATUS | Z-FB |
| 17 | progressIndicator | FEEDBACK | Z-FB |
| 18 | emptyDataWarning | STATUS | Z-FB |
| 19 | columnValidationError | STATUS | Z-FB |
| 20 | filenameValidationError | STATUS | Z-FB |
| 21 | concurrentExportError | STATUS | Z-FB |
| 22 | loadingState | FEEDBACK | Z-FB |
| 23 | errorState | FEEDBACK | Z-FB |

### 4.5 Binding Sheet

| Slot | Binds to | Direction | Source |
|---|---|---|---|
| formatRadio | ExportJob.format | ↕ | EXCEL/CSV/PDF/JSON (BR-TSX-001c-01) |
| dateFromInput | ExportRangeVO.startDate | ↕ | null = from beginning (BR-TSX-001c-02/15) |
| dateToInput | ExportRangeVO.endDate | ↕ | null = to latest (BR-TSX-001c-02/15) |
| periodTypeSelect | ExportRangeVO.periodType | ↕ | daily/weekly/monthly/quarterly/yearly/all |
| columnsCheckboxGroup | ColumnSelectionVO[] | ↕ | columnId/label/visible/order (BR-TSX-001c-03/17) |
| selectAllCheckbox | columns[].visible = true | ↕ | all visible (BR-TSX-001c-03) |
| filenameInput | ExportJob.filename | ↕ | auto-generated by generateFilename (BR-TSX-001c-04/05/06) |
| exportBtn | triggerExport(jobId) | → | BR-TSX-001c-08 (1 job/session) → ExportTriggered |
| cancelBtn | cancelExport(jobId) | → | cancel in-progress job |
| completionPanel | ExportJob (COMPLETED) | ← | downloadUrl + fileSize + rowCount + expiry → ExportCompleted |
| downloadBtn | getDownloadUrl(jobId) | → | signed URL, expires now + 24h (BR-TSX-001c-07) |
| exportStatusBadge | ExportJob.status | ← | IDLE/CONFIGURING/EXPORTING/COMPLETED/FAILED |
| progressIndicator | ExportJob progress | ← | EXPORTING state (BR-TSX-001c-19) |
| emptyDataWarning | empty-range detection | ← | empty file with headers only (BR-TSX-001c-18) |

### 4.6 Exceptions + ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| No columns selected | columns[].visible all false | Validation "Vui lòng chọn ít nhất một cột" | BR-TSX-001c-03 |
| Invalid date range | startDate > endDate | Validation | BR-TSX-001c-02 |
| Invalid filename | Pattern/charset/length violation | Sanitize + truncate (ALGO-TSX-001c-003) | BR-TSX-001c-04/05/06 |
| Concurrent export | Existing EXPORTING job in session | Reject CONCURRENT_EXPORT | BR-TSX-001c-08 |
| Row limit exceeded | Data > format maxRows | Truncate with warning (PDF 1000, EXCEL 65536, CSV unlimited) | BR-TSX-001c-13 |
| No data in range | Empty time series | Empty file with headers only + warning | BR-TSX-001c-18 |
| Download expired | URL > 24h | URL invalid — re-export or re-generate | BR-TSX-001c-07 |
| Export failure | Job error | FAILED state + errorCode/errorMessage | ExportFailed event |

| ALGO | Mapping | UC |
|---|---|---|
| ALGO-TSX-001c-001 | Export Job Configuration — validate format/range/columns/filename, create ExportJob | configureExport |
| ALGO-TSX-001c-002 | Export Execution — fetch time series, transform to target format, write file | triggerExport |
| ALGO-TSX-001c-003 | Filename Generation — `{prefix}_{metric}_{date}.{ext}` + sanitize | generateFilename |

> **ALGO index**: ALGO-TSX-001c-001..003 defined INLINE in domain §10 with full pseudocode. No domain/service/ directory for TSX-001/c — ALGO files pending step-5.

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|---|---|---|:--:|---|
| `formatRadio` | Định dạng file | Radio (EXCEL/CSV/PDF/JSON) | ✓ | ExportFormatType — BR-TSX-001c-01; EXCEL maxRows 65536 multi-sheet (BR-TSX-001c-12), PDF A4 landscape frozen header (BR-TSX-001c-10/20), CSV UTF-8 BOM (BR-TSX-001c-09), JSON ISO 8601 dates (BR-TSX-001c-11) |
| `dateFromInput` | Từ ngày | Date (optional) | | ExportRangeVO.startDate — null = from beginning (BR-TSX-001c-02/15) |
| `dateToInput` | Đến ngày | Date (optional) | | ExportRangeVO.endDate — null = to latest (BR-TSX-001c-02/15) |
| `periodTypeSelect` | Loại kỳ | Select (daily/weekly/monthly/quarterly/yearly/all) | | ExportRangeVO.periodType |
| `columnsCheckboxGroup` | Cột dữ liệu | Checkbox group | | ColumnSelectionVO[] — Metric/Giá trị/Δ QoQ/Δ YoY (BR-TSX-001c-03/14/17) |
| `selectAllCheckbox` | Chọn tất cả | Checkbox | | all columns visible (BR-TSX-001c-03) |
| `filenameInput` | Tên file | Input (auto-generated) | ✓ | ExportFilename VO — pattern `{prefix}_{metric}_{date}.{ext}` (BR-TSX-001c-04), alphanumeric+underscore+hyphen (BR-TSX-001c-05), max 128 chars (BR-TSX-001c-06) |

> Legacy codes kept as canonical (SPEC §5 codes match domain concepts): format→formatRadio, dateFrom→dateFromInput, dateTo→dateToInput, columns[]→columnsCheckboxGroup, filename→filenameInput, exportBtn/cancelBtn kept.

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---|---|---|---|
| **Xuất** | Configure + trigger export job → ExportTriggered | CFO | triggerExport (domain §8) |
| **Hủy** | Cancel in-progress export job | CFO | cancelExport (domain §8) |
| **Tải xuống** | Get signed download URL (expires 24h) | CFO | getDownloadUrl (domain §8) |
| **Đóng** | Close completion panel | Xem | — |

Domain events (domain §2): ExportConfigured, ExportTriggered, ExportCompleted, ExportFailed.

> **UC gap**: domain §8 TypeScript signatures have NO UC IDs (no usecase/ folder for TSX-001/c) — pending step-2 UC backfill.

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource | DTO | UC |
|---|---|---|---|
| POST | `/api/tsx/export/configure` | ExportConfigureRequest → ExportJob | configureExport |
| POST | `/api/tsx/export/{jobId}/trigger` | — → ExportCompleted \| ExportFailed | triggerExport |
| GET | `/api/tsx/export/{jobId}/status` | — → ExportJob | checkExportStatus |
| GET | `/api/tsx/export/{jobId}/download` | — → signed URL | getDownloadUrl |
| POST | `/api/tsx/export/{jobId}/cancel` | — → void | cancelExport |

### 7.1 Request DTO — ExportConfigureRequest

```typescript
interface ExportConfigureRequest {
    format: ExportFormatType;        // EXCEL | CSV | PDF | JSON — BR-TSX-001c-01
    dateRange: ExportRangeVO;        // startDate/endDate nullable — BR-TSX-001c-02/15
    columns: ColumnSelectionVO[];    // ≥ 1 visible — BR-TSX-001c-03
    filename: string;                // auto-generated — BR-TSX-001c-04/05/06
}
```

### 7.2 Result DTOs

```typescript
// ExportJob — aligned to domain §5 entity
interface ExportJobDTO {
    jobId: string;                   // UUID PK
    format: ExportFormatType;
    dateRange: ExportRangeVO;
    columns: ColumnSelectionVO[];
    filename: string;
    status: 'IDLE' | 'CONFIGURING' | 'EXPORTING' | 'COMPLETED' | 'FAILED';
    createdAt: string;
    startedAt: string | null;
    completedAt: string | null;
    downloadUrl: string | null;      // signed URL — expires now + 24h (BR-TSX-001c-07)
    fileSize: number | null;
    rowCount: number | null;
    errorCode: string | null;
    errorMessage: string | null;
}

interface ExportFormatVO {
    format: ExportFormatType;
    mimeType: string;    // e.g. "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    extension: string;   // e.g. ".xlsx"
    maxRows: number;     // PDF: 1000, EXCEL: 65536, CSV: unlimited
    supportsMultipleSheets: boolean;
}

interface ExportRangeVO {
    startDate: Date | null;   // null = from beginning
    endDate: Date | null;     // null = to latest
    periodType: "daily" | "weekly" | "monthly" | "quarterly" | "yearly" | "all";
    periods: number | null;   // null = all periods in range
}

interface ColumnSelectionVO {
    columnId: string;
    label: string;
    visible: boolean;
    order: number;
    width?: number;   // for Excel/PDF
}
```

> Old SPEC `ExportResponse` (exportId/format/filename/downloadUrl/rowCount/generatedAt/expiresAt) realigned to ExportJobDTO per domain §5 — jobId (not exportId), status + timestamps + error fields added, expiresAt derived from completedAt + 24h (BR-TSX-001c-07) not stored.

## 8. Empty / Error states

| State | Trigger | Copy VN | Rule |
|---|---|---|---|
| No columns | Tất cả cột bỏ chọn | "Vui lòng chọn ít nhất một cột" | BR-TSX-001c-03 |
| No data in range | Empty time series | "Không có dữ liệu để xuất" — file rỗng chỉ có header | BR-TSX-001c-18 |
| Concurrent export | Đang có job EXPORTING | "Đang có xuất file đang chạy" — reject | BR-TSX-001c-08 |
| Invalid filename | Sai pattern/charset/độ dài | Sanitize + truncate tự động | BR-TSX-001c-04/05/06 |
| Exporting | Job đang chạy | "Đang xuất..." + progress | BR-TSX-001c-19 |
| Completed | Job xong | "File đã sẵn sàng" + "Đã xuất thành công" | ExportCompleted |
| Failed | Job lỗi | "Đã xảy ra lỗi khi xuất." + errorCode | ExportFailed |

## 9. State Machine (domain §7 — 5 states)

| State | Description |
|---|---|
| `INITIAL` | Component mounted, no export configured |
| `LOADING` | Initial data fetch / configuration loading |
| `LOADED` | Configuration ready, user can interact |
| `CONFIGURING` | User is setting format, range, columns |
| `EXPORTING` | Export job is running; download not yet available |
| `COMPLETED` | Export finished; download URL available |
| `FAILED` | Export failed; error message available |
| `ERROR` | API error |

```
INITIAL ──(mount)──► LOADING ──(fetch config)──► LOADED ──(user config)──► CONFIGURING ──(trigger)──► EXPORTING ──(success)──► COMPLETED ──(download)──► LOADED
     │                    │                              │                              │
     │                    └─(fetch error)──► ERROR      │                              │
     │                                                       │                              │
     └─(not interactive)───────────────────────────────────► (waiting for user)            │

CONFIGURING ──(validate fail)──► LOADED (validation errors: columns/dateRange/filename)
EXPORTING ──(failure)──► FAILED ──(reconfigure)──► CONFIGURING
EXPORTING ──(cancel)──► LOADED
EXPORTING ──(concurrent)──► ERROR (BR-TSX-001c-08)
FAILED ──(reconfigure)──► CONFIGURING
ERROR ──(retry)──► LOADING
```

**States:** 8 (INITIAL, LOADING, LOADED, CONFIGURING, EXPORTING, COMPLETED, FAILED, ERROR) — ≥4 required: PASS

**Transitions:**

| From | Event | To | Side Effects |
|------|-------|----|--------------|
| INITIAL | Component mount | LOADING | Fetch export config defaults |
| LOADING | Fetch success | LOADED | Populate format/range/columns defaults |
| LOADING | Fetch error | ERROR | Show error, allow retry |
| LOADED | User config change | CONFIGURING | Update export config |
| CONFIGURING | Validate success | LOADED | Config ready for export |
| CONFIGURING | Validate fail | LOADED | Show validation errors |
| LOADED | Click [Xuất] | EXPORTING | POST /api/ts/export, start job |
| EXPORTING | API success | COMPLETED | Display ExportJobDTO with downloadUrl |
| COMPLETED | Click [Tải] | LOADED | Download file, back to config |
| EXPORTING | API failure | FAILED | Show ExportFailed error |
| FAILED | Reconfigure | CONFIGURING | User fixes config |
| ERROR | Retry | LOADING | Re-fetch config |

> **DOMAIN_GAP**: domain/design.md có NO §6.1 Screen Item Traceability (domain §6.1 là Rule Index với 20 BR-TSX-001c-01..20). 23 screen items dưới đây DERIVED từ SPEC §5 field table + §6 actions + §4.4 slot sheet + domain §3/§4/§5/§7 concepts — không invent concept mới. **Pending step-2 backfill §6.1 Screen Item Traceability vào domain/design.md.**

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | formatRadio | RADIO | ExportFormatType — định dạng | ExportJob.format | configureExport | CONFIGURING | Change → ExportConfigured | BC-1 |
| 2 | dateFromInput | DATE | ExportRangeVO.startDate | ExportRangeVO.startDate | configureExport | CONFIGURING | Change → validate | BC-1 |
| 3 | dateToInput | DATE | ExportRangeVO.endDate | ExportRangeVO.endDate | configureExport | CONFIGURING | Change → validate | BC-1 |
| 4 | periodTypeSelect | SELECT | ExportRangeVO.periodType | ExportRangeVO.periodType | configureExport | CONFIGURING | Change | — |
| 5 | columnsCheckboxGroup | CHECKBOX | ColumnSelectionVO[] — cột dữ liệu | ExportJob.columns | configureExport | CONFIGURING | Toggle → ExportConfigured | — |
| 6 | selectAllCheckbox | CHECKBOX | All columns visible | columns[].visible = true | configureExport | CONFIGURING | Toggle all | — |
| 7 | filenameInput | INPUT | ExportFilename VO — tên file | ExportJob.filename | configureExport | CONFIGURING | Auto-gen + edit | — |
| 8 | exportBtn | COMMAND | Trigger export job | — | triggerExport | CONFIGURING | Click → EXPORTING | BC-1 |
| 9 | cancelBtn | COMMAND | Cancel export job | — | cancelExport | EXPORTING | Click → IDLE | — |
| 10 | completionPanel | DISPLAY | ExportJob COMPLETED — file ready | ExportJobDTO | checkExportStatus | COMPLETED | — | BC-1 |
| 11 | fileSizeLabel | DISPLAY | ExportJob.fileSize | ExportJobDTO.fileSize | checkExportStatus | COMPLETED | — | — |
| 12 | rowCountLabel | DISPLAY | ExportJob.rowCount | ExportJobDTO.rowCount | checkExportStatus | COMPLETED | — | — |
| 13 | expiryLabel | DISPLAY | Download URL expiry (now + 24h) | ExportJobDTO.completedAt + 24h | getDownloadUrl | COMPLETED | — | — |
| 14 | downloadBtn | COMMAND | Get signed download URL | — | getDownloadUrl | COMPLETED | Click → download | BC-1 |
| 15 | closeBtn | COMMAND | Close completion panel | — | — | COMPLETED | Click → IDLE | — |
| 16 | exportStatusBadge | STATUS | ExportJob.status | ExportJobDTO.status | checkExportStatus | ALL | — | — |
| 17 | progressIndicator | FEEDBACK | Export progress estimate | — | checkExportStatus | EXPORTING | — | — |
| 18 | emptyDataWarning | STATUS | No data in range → empty file | — | triggerExport | CONFIGURING | Warning | — |
| 19 | columnValidationError | STATUS | ≥ 1 column required | — | configureExport | CONFIGURING | Error | — |
| 20 | filenameValidationError | STATUS | Filename pattern/charset/length | — | configureExport | CONFIGURING | Error | — |
| 21 | concurrentExportError | STATUS | 1 job/session limit | — | triggerExport | EXPORTING | Error | — |
| 22 | loadingState | FEEDBACK | Export loading | — | triggerExport | EXPORTING | — | — |
| 23 | errorState | FEEDBACK | Error message | ExportJobDTO.errorMessage | triggerExport | FAILED | — + retry | — |

**Total: 23 screen items (derived). Target: ≥ 10. Status: PASS (DOMAIN_GAP — pending step-2 backfill).**

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích + User story present | PASS | §1–§2 |
| 2 | §3 Entry conditions / deep-link | PASS | §3 (TSX-001/a tab) |
| 3 | §4 SDL wireframe with zones | PASS | §4.1–4.6 (Z-CMD/Z-WORK/Z-FB, 23 slots, binding sheet) |
| 4 | §5 Fields bound to domain | PASS | 7 fields → ExportJob + ExportRangeVO + ColumnSelectionVO |
| 5 | §6 Actions mapped to domain functions | PASS | 4 actions → domain §8 (UC IDs pending step-2) |
| 6 | §7 API + DTOs defined | PASS | 5 endpoints, ExportConfigureRequest + ExportJobDTO + ExportFormatVO + ExportRangeVO + ColumnSelectionVO |
| 7 | §8 Empty/Error states | PASS | 7 states |
| 8 | §9 State machine | PASS | 5 states (domain §7) + ASCII |
| 9 | §36A traceability ≥10 items | PASS | 23 items (DOMAIN_GAP derived — domain has no §6.1) |
| 10 | §36B checklist itself | PASS | This section |
| 11 | §36D Damodaran BC mapping | PASS | §12 — BC-1 ×2 + internal policy ×8 + format spec ×2 |
| 12 | §13 I18N keys match files | PASS | 14 actual keys side-by-side + defects flagged |
| 13 | §14 Liên kết verified | PASS | Parent TSX-001/a + sibling TSX-001/b verified; downstream NONE (terminal action) |
| 14 | Pattern consistency | PASS | Transaction Script per domain §1 |

## 12. §36D — Damodaran BC Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | formatRadio #1 | BC-1 Data Sources | Export artifact format — OOXML/CSV/PDF/JSON output types (ExportFormatVO maxRows/mimeType/extension) |
| 2 | downloadBtn #14 + expiryLabel #13 | BC-1 Data Sources + BR-TSX-001c-07 | Signed download URL generation + 24h expiry — data distribution artifact |
| 3 | dateFromInput #2 + dateToInput #3 + periodTypeSelect #4 | Internal policy | BR-TSX-001c-02 (start ≤ end), BR-TSX-001c-15 (respect parent TSX-001/a date range), ExportRangeVO null semantics |
| 4 | columnsCheckboxGroup #5 + selectAllCheckbox #6 | Internal policy | BR-TSX-001c-03 (≥ 1 column), BR-TSX-001c-14 (column order), BR-TSX-001c-17 (hidden columns excluded) |
| 5 | filenameInput #7 | Internal policy | BR-TSX-001c-04 (pattern {prefix}_{metric}_{date}.{ext}), BR-TSX-001c-05 (charset), BR-TSX-001c-06 (max 128 chars) |
| 6 | exportBtn #8 + concurrentExportError #21 | Internal policy | BR-TSX-001c-08: 1 export job in EXPORTING per user session |
| 7 | progressIndicator #17 | Internal policy | BR-TSX-001c-19: progress estimated + reported during EXPORTING |
| 8 | emptyDataWarning #18 | Internal policy | BR-TSX-001c-18: empty file with headers only |
| 9 | columnValidationError #19 + filenameValidationError #20 | Internal policy | Validation states for BR-TSX-001c-03 + BR-TSX-001c-04/05/06 |
| 10 | — (format spec row) | OOXML / RFC 4180 / PDF / JSON | EXCEL .xlsx OOXML multi-sheet (BR-TSX-001c-12), CSV UTF-8 BOM (BR-TSX-001c-09), PDF A4 landscape frozen header (BR-TSX-001c-10/20), JSON ISO 8601 (BR-TSX-001c-11) |
| 11 | — (data typing row) | Internal policy | BR-TSX-001c-16: numeric values stored as numbers not text in EXCEL |
| 12 | — (row limit row) | Internal policy | BR-TSX-001c-13: truncate with warning when exceeding format maxRows (PDF 1000 / EXCEL 65536 / CSV unlimited) |

## 13. §13 I18N Keys — actual ./i18n/vi.json + en.json (14 keys per file)

| Key | vi | en |
|---|---|---|
| TSX001C_1 | Định dạng file | File Format |
| TSX001C_2 | Từ ngày | From Date |
| TSX001C_3 | Đến ngày | To Date |
| TSX001C_4 | Cột dữ liệu | Columns |
| TSX001C_5 | Tên file | File Name |
| TSX001C_6 | Xuất | Export |
| TSX001C_7 | Hủy | Cancel |
| TSX001C_8 | Đang xuất... | Exporting... |
| TSX001C_9 | File đã sẵn sàng | File Ready |
| TSX001C_10 | Tải xuống | Download |
| TSX001C_11 | Đóng | Close |
| TSX001C_12 | Không có dữ liệu để xuất | No data to export |
| TSX001C_13 | Vui lòng chọn ít nhất một cột | Select at least one column |
| TSX001C_14 | Đã xuất thành công | Export successful |

**vi/en key parity: OK** (both files 14 keys, identical structure, properly translated both directions).

**Defects flagged (pending step-5 correction):**
1. **Dev-shorthand keys** `TSX001C_1..14` violate §36D "no dev shorthand" — domain §6.3 defines canonical namespace `tsx_001c_*` (18 keys).
2. **Old SPEC §13 table (22 keys TSX001C_1..22) did NOT match actual files** (14 keys with different labels/order — e.g. old SPEC TSX001C_1 "Xuất Dữ Liệu" vs actual TSX001C_1 "Định dạng file") — actual files are SoT; old §13 table removed.
3. Domain §6.3 scheme (18 keys) vs actual files (14 keys) — 10 domain keys missing from actual files: tsx_001c_format_excel, tsx_001c_format_csv, tsx_001c_format_pdf, tsx_001c_format_json, tsx_001c_date_range, tsx_001c_period_type, tsx_001c_select_all, tsx_001c_deselect_all, tsx_001c_status_idle, tsx_001c_status_failed (partial coverage: status_exporting/completed exist as TSX001C_8/14).
4. Missing keys for §36A items: #1 format radio labels (4), #4 period type, #6 select all, #13 expiry "Hết hạn: {time}", #20 filename pattern hint, #23 error message "Đã xảy ra lỗi khi xuất.".

**Planned keys (14, design SoT aligned to domain §6.3 tsx_001c_* scheme for step-5):** tsx_001c_format_excel, tsx_001c_format_csv, tsx_001c_format_pdf, tsx_001c_format_json, tsx_001c_date_range, tsx_001c_period_type, tsx_001c_select_all, tsx_001c_deselect_all, tsx_001c_status_idle, tsx_001c_status_failed, tsx_001c_expiry (Hết hạn: {time}), tsx_001c_filename_hint (Pattern: {prefix}_{metric}_{date}.{ext}), tsx_001c_error (Đã xảy ra lỗi khi xuất.), tsx_001c_concurrent (Đang có xuất file đang chạy).

**§13 total: 14 actual keys + 14 planned = 28 keys (canonical namespace: tsx_001c_*).**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của TSX-001C vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `TSX001_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent tab**: [TSX-001/a Workspace Đa kỳ](./a/SPEC.md) — provides time series metric data, date range, column definitions (domain §6.2 upstream; BR-TSX-001c-15)
- **Domain**: [./domain/design.md](./domain/design.md) — BC TSX (Time Series), Subdomain Export, Pattern Transaction Script
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **Sibling**: [TSX-001/b Workspace Multi-Currency Tab](./b/SPEC.md)
- **Downstream**: NONE (export is a terminal action — no downstream BC depends on export output, domain §6.2)
- **Entity note**: no entity/ folder for TSX-001/c — ExportJob entity defined in domain §5 (pending step-5 entity extraction if needed)
- **ALGO index note**: ALGO-TSX-001c-001..003 defined INLINE in domain §10 with full pseudocode (Export Job Configuration / Export Execution / Filename Generation); no domain/service/ directory — ALGO files pending step-5
- **UC gap note**: domain §8 TypeScript signatures (configureExport / triggerExport / checkExportStatus / getDownloadUrl / cancelExport / validateFilename / generateFilename) have NO UC IDs; no usecase/ folder — pending step-2 UC backfill
- **DOMAIN_GAP note**: domain has NO §6.1 Screen Item Traceability (§6.1 = 20-BR Rule Index) — §36A above is derived from SPEC fields/actions + domain concepts; pending step-2 backfill
