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

### 4.7 ALGO Mapping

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

### 4.7 ALGO Mapping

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
