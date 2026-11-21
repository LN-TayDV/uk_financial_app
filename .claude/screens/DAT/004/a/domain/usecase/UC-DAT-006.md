# UC-DAT-006: ViewReconciliationResults

> **Screen**: DAT-004
> **Bounded Context**: Data Governance — Reconciliation
> **Actor**: KTT, CFO
> **Trigger**: Open DAT-004 screen

## Use Case Description

The actor views the data reconciliation results comparing imported data against expected values, showing matched items, unmatched items, and variances requiring investigation. ReconciliationResult aggregates MatchStatus, UnmatchedItem, and Variance for each data source.

## Precondition

Data imported for at least one source.

## Postcondition

Reconciliation results displayed with match/unmatch status and variances.

## Flow

### Main Flow
1. Actor opens DAT-004 screen.
2. System loads ReconciliationResult records for all data sources.
3. System groups results by source and period (KyPhanTich).
4. System renders reconciliation summary with MatchStatus per source.
5. Actor expands a source to view individual ReconciliationResult details.
6. System displays UnmatchedItem list and Variance amounts for investigation.
7. Actor may mark items as reviewed or resolved.

### Alternative Flows
- **AF-1**: No reconciliation run yet → System displays "No reconciliation results" with run button.
- **AF-2**: All items matched → System displays success summary with green indicators.
- **AF-3**: Variance above threshold → System flags high-variance items for CFO review.

### Exception Flows
- **EF-1**: Reconciliation job failed → System displays error status and last successful run timestamp.
- **EF-2**: Data source unavailable → System marks source as Lỗi; no results shown.

## Domain Events Emitted

| Event | When |
|---|---|
| ReconciliationResultsViewed | DAT-004 screen opened |
| ReconciliationCompleted | Batch reconciliation job finished |
| UnmatchedItemResolved | Actor marks item as resolved |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-003 | ImportData — imports trigger reconciliation checks |
| UC-DAT-007 | ViewImportHistory — import logs support reconciliation diagnosis |
| UC-DAT-005 | ViewGLMapping — mapping errors are a source of unmatched items |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-021 | ReconciliationResult.MatchStatus must be one of: MATCHED, UNMATCHED, VARIANCE, ERROR |
| BR-DAT-022 | Variance amount must be expressed in reporting currency |
| BR-DAT-023 | UnmatchedItem count > 0 for a certified period requires QTV sign-off |
| BR-DAT-024 | Reconciliation must be re-run after any GLMapping change |

## Notes

Variance investigation is a key audit activity. Each Variance record should link to the source data and expected value for traceability.
