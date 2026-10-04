# DAT-006 — Entity Design

**Screen:** Nạp lịch sử đa kỳ (bulk)
**Bounded Context:** N/A (Data Management — Bulk History Import sub-domain)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: BulkImportBatch (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| batchId | UUID | PK, required | Mã batch import | system |
| sourceType | SourceType | required | BCTC / NH / AR / AP / VAY | import |
| grain | GrainType | required | Q / M / Y | import |
| totalRows | number | auto | Tổng dòng trong file | import |
| okRows | number | auto, >= 0 | Số dòng OK | validation |
| errorRows | number | auto, >= 0 | Số dòng lỗi | validation |
| skipRows | number | auto, >= 0 | Số dòng skip | validation |
| status | BatchStatus | required | SUCCESS / PARTIAL / FAILED | UC-DAT-061 |
| importedPeriods | string[] | auto | Danh sách periodId đã nạp | UC-DAT-061 |
| importedAt | datetime | auto | Thời điểm import | system |
| importedBy | string | auto | Người import | system |

---

## Entity: BulkPeriodRow (Entity, owned by BulkImportBatch)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| rowId | UUID | PK, auto | Identity row | system |
| batchId | UUID | FK, required | Parent batch | BulkImportBatch |
| periodId | string | required | Kỳ trong file | import |
| mappedPeriodId | string | computed | Kỳ mapped sang spine | UC-DAT-061 |
| rowStatus | RowStatus | required | OK / ERROR / SKIP / GAP | UC-DAT-061 |
| loiBlec | string | optional | Mã lỗi V-BULK-* | validation |
| rowNumber | number | required | Dòng trong file | import |

---

## Value Objects

### SpineKy

| Field | Type | Description |
|---|---|---|
| grain | string | Q / M / Y |
| periods | string[] | Danh sách kỳ hợp lệ từ SET-TS-02 |
| from | string | Kỳ bắt đầu dải |
| to | string | Kỳ kết thúc dải |

### PreviewMatrix

| Field | Type | Description |
|---|---|---|
| rows | PeriodRow[] | Mỗi kỳ × trạng thái |
| requiredFields | string[] | DT, LNST, TS, VCSH, NO... |

### PeriodRow

| Field | Type | Description |
|---|---|---|
| periodId | string | Kỳ trong spine |
| fields | FieldStatus[] | Trạng thái mỗi field |
| trangThaiKy | string | OK / Thiếu / Trống / GAP |
| trungVersion | boolean | Có trùng với version đã CERT? |
| certStatus | string | Đã CERT / Nháp / — |

---

## Enums

### SourceType

| Value | i18n | Description |
|---|---|---|
| BCTC | BCTC | Báo cáo tài chính |
| NH | NH | Tiền mặt ngân hàng |
| AR | AR | Phải thu |
| AP | AP | Phải trả |
| VAY | VAY | Vay nợ |

### GrainType

| Value | i18n | Description |
|---|---|---|
| Q | Quý | Quarterly |
| M | Tháng | Monthly |
| Y | Năm | Yearly |

### BatchStatus

| Value | i18n | Description |
|---|---|---|
| SUCCESS | Thành công | Tất cả dòng OK |
| PARTIAL | Một phần | Có dòng lỗi/skip |
| FAILED | Thất bại | Không dòng nào OK |

### RowStatus

| Value | i18n | Description |
|---|---|---|
| OK | OK | Hợp lệ, đã map vào spine |
| ERROR | Lỗi | Validation fail V-BULK-* |
| SKIP | Bỏ qua | Ky ngoài spine hoặc trùng |
| GAP | GAP | Kỳ trống trên spine |

---

## Relationships

```
BulkImportBatch (aggregate root)
  1──n BulkPeriodRow
  ├── SpineKy (value object — reference data)
  ├── PreviewMatrix (value object — computed)
  ├── SourceType (enum)
  ├── GrainType (enum)
  ├── BatchStatus (enum)
  └── RowStatus (enum)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `BulkHistoryQuery` | sourceType?, from?, to? | GET /data/bulk/history |
| `BulkBatchDetailQuery` | batchId | GET /data/bulk/batch/{batchId} |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `BulkImportResult` | batchId, success, totalRows, okRows, errorRows, skipRows, importedPeriods[], errors[] | BulkImportBatch |
| `BulkHistoryDTO` | batchId, sourceType, importedAt, totalRows, okRows, errorRows, status, periodsImported[] | BulkImportBatch |
| `BulkBatchDetailDTO` | batchId, rows[] with status and error detail | BulkImportBatch + BulkPeriodRow[] |
| `BulkErrorDTO` | row, ky, column, errorCode, message | BulkPeriodRow |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `BulkImportCommand` | sourceType, fileContent, dryRun? | POST /data/bulk/import |
| `BulkPreviewCommand` | sourceType, fileContent | POST /data/bulk/preview |
| `DeleteBatchCommand` | batchId | DELETE /data/bulk/batch/{batchId} |

---

## Data Source

- **Bulk file**: JSON/Excel with `Ky` column + data columns, matching IMPORT-SCHEMAS `periods[]` schema
- **Spine reference**: from SET-TS-02 (max range validation)
- **CERT guard**: H-05 prevents overwriting CERTIFIED periods (must reopen via GOV-001 first)
- **BC Reference:** BC-3 (historical data for RANGE analysis, TS RANGE pack)
