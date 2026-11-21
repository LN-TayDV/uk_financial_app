# UC-DAT-007: ViewImportHistory

> **Screen**: DAT-005
> **Bounded Context**: Data Governance — Audit Trail
> **Actor**: KTT, QTV
> **Trigger**: Open DAT-005 screen or click History tab

## Use Case Description

The actor views the complete import history log showing all data imports with timestamps, sources, record counts, statuses, and error details for audit and troubleshooting. ImportLog entries provide a full audit trail of every import operation.

## Precondition

At least one import has been performed.

## Postcondition

Import history displayed with chronological log and error details.

## Flow

### Main Flow
1. Actor opens DAT-005 screen or clicks History tab in DAT-001.
2. System loads ImportLog records ordered by timestamp descending.
3. System renders the history list showing ImportStatus, ImportSource, record count, and timestamp per entry.
4. Actor expands an entry to view detailed ErrorDetail for failed or partial imports.
5. Actor may filter by ImportSource, ImportStatus, or date range.

### Alternative Flows
- **AF-1**: Filter by ImportStatus = FAILED → System displays only failed imports with ErrorDetail.
- **AF-2**: Filter by ImportSource → System displays only imports from the selected source.
- **AF-3**: No imports recorded → System displays empty state with guidance.

### Exception Flows
- **EF-1**: ImportLog table corrupted → System logs error, displays available entries, warns about incomplete data.

## Domain Events Emitted

| Event | When |
|---|---|
| ImportHistoryViewed | DAT-005 screen opened |
| ImportLogCreated | New ImportLog entry written after import |
| ImportLogExported | Actor exports history for audit |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-003 | ImportData — creates ImportLog entry on each run |
| UC-DAT-006 | ViewReconciliationResults — import logs support reconciliation diagnosis |
| UC-DAT-008 | ViewExportResults — audit trail may reference exported reports |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-025 | ImportLog entries are immutable once written |
| BR-DAT-026 | ImportStatus must be one of: SUCCESS, PARTIAL, FAILED |
| BR-DAT-027 | ImportLog retention period follows regulatory requirements (minimum 7 years) |
| BR-DAT-028 | ErrorDetail must include row number, field name, and error message |

## Notes

Import history is a critical audit artifact. QTV should review failed imports promptly. Periodic export of ImportLog to cold storage is recommended for long-term compliance.
