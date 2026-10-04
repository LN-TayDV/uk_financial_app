# UC-DAT-008: ViewExportResults

> **Screen**: DAT-006
> **Bounded Context**: Data Governance — Export
> **Actor**: KTT, CFO
> **Trigger**: Open DAT-006 screen

## Use Case Description

The actor views the export results log showing all data exports with their configurations, output formats (Excel, CSV, JSON), recipients, and generation timestamps. ExportConfig and ExportStatus track the full lifecycle of each export.

## Precondition

At least one export has been performed.

## Postcondition

Export results displayed with configuration and output details.

## Flow

### Main Flow
1. Actor opens DAT-006 screen.
2. System loads ExportResult records ordered by generation timestamp descending.
3. System renders the export log with ExportConfig summary, ExportFormat, recipient list, and status.
4. Actor expands an entry to view full ExportConfig details including field selection and filter criteria.
5. Actor may re-download a completed export or re-trigger with the same configuration.
6. Actor may filter by ExportFormat, status, or date range.

### Alternative Flows
- **AF-1**: Scheduled export → System indicates schedule frequency and last/next run times.
- **AF-2**: Export failed → System displays failure reason and offers retry.
- **AF-3**: No exports recorded → System displays empty state with export initiation guidance.

### Exception Flows
- **EF-1**: Export file deleted from storage → System marks as EXPIRED; download unavailable.
- **EF-2**: Recipient email bounced → System logs delivery failure and alerts actor.

## Domain Events Emitted

| Event | When |
|---|---|
| ExportResultsViewed | DAT-006 screen opened |
| ExportCompleted | Export job finished successfully |
| ExportFailed | Export job aborted due to error |
| ExportDelivered | Export sent to all recipients |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-001 | ViewDataSources — exports may include readiness matrix data |
| UC-DAT-007 | ViewImportHistory — export may include import log data |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-029 | ExportFormat must be one of: EXCEL, CSV, JSON |
| BR-DAT-030 | ExportStatus must be one of: PENDING, PROCESSING, COMPLETED, FAILED, DELIVERED |
| BR-DAT-031 | Export files are retained for 90 days by default |
| BR-DAT-032 | Recipients must have valid email addresses before export is submitted |

## Notes

Scheduled exports can be configured for recurring delivery to stakeholders. Audit exports should be generated in JSON format for maximum data fidelity.
