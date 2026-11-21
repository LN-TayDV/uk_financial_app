# UC-DAT-003: ImportData

> **Screen**: DAT-001
> **Bounded Context**: Data Governance — Data Readiness
> **Actor**: KTT
> **Trigger**: Click Import on a source in DAT-001

## Use Case Description

The actor initiates data import for a specific source, uploading a file or triggering an API fetch. The system validates data format, maps fields to the GL using configured GLMapping rules, and updates the readiness cell from Thiếu to Đủ upon successful completion.

## Precondition

Source configured in UC-DAT-002; data file ready or API accessible.

## Postcondition

Data imported and mapped; readiness cell updated to Đủ; import history recorded.

## Flow

### Main Flow
1. Actor clicks Import on a source cell in DAT-001.
2. System checks source is configured; if not, prompts to run UC-DAT-002 first.
3. Actor uploads data file or confirms API fetch.
4. System parses file/API response and validates data format against expected schema.
5. System applies GLMapping rules to map source fields to GL accounts.
6. System writes imported data to the data store and records ImportLog entry.
7. System updates TrangThaiO for the source cell to Đủ.
8. System refreshes DAT-001 matrix display.

### Alternative Flows
- **AF-1**: API fetch selected → System automatically fetches data from configured API endpoint without file upload.
- **AF-2**: Partial validation failure → System imports valid records, logs ErrorDetail for failed records, updates cell to Stale with warning.

### Exception Flows
- **EF-1**: File format mismatch → System rejects import, displays format error, no data written.
- **EF-2**: API unreachable → System logs connection error, marks cell as Lỗi, records failure in ImportLog.
- **EF-3**: No mapping rules found → System aborts import, prompts to configure source first.
- **EF-4**: Data file empty → System rejects import, displays "No data" error.

## Domain Events Emitted

| Event | When |
|---|---|
| DataImportInitiated | Import button clicked |
| DataImportCompleted | All records imported successfully |
| DataImportFailed | Import aborted due to error |
| ReadinessCellUpdated | TrangThaiO changed after import |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-001 | ViewDataSources — parent; import updates matrix cell |
| UC-DAT-002 | ConfigureSource — prerequisite; import requires configured mapping |
| UC-DAT-006 | ViewReconciliationResults — import data fed into reconciliation |
| UC-DAT-007 | ViewImportHistory — import creates ImportLog entry |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-009 | Only KTT role may execute data import |
| BR-DAT-010 | Import must complete within configured timeout window |
| BR-DAT-011 | All records must pass format validation before any are committed |
| BR-DAT-012 | ImportLog entry must record ImportStatus, ImportSource, record count, and timestamp |
| BR-DAT-013 | Failed record count > 0 changes cell to Stale, not Lỗi |

## Notes

ErrorDetail in ImportLog includes row number, field name, and error message for each failed record. Large imports should use batch processing to avoid timeout.
