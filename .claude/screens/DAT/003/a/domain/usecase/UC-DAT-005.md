# UC-DAT-005: ViewGLMapping

> **Screen**: DAT-003
> **Bounded Context**: Data Governance — GL Mapping
> **Actor**: KTT, QTV
> **Trigger**: Open DAT-003 screen

## Use Case Description

The actor views the General Ledger account mapping matrix showing how GL accounts map to analysis dimensions (revenue, cost, asset, liability categories) used in financial statement consolidation. Each GLAccount is displayed with its current GLMapping and the MappingRule that governs the assignment.

## Precondition

GL account data available; mapping rules configured.

## Postcondition

GL mapping grid displayed with all accounts and their category assignments.

## Flow

### Main Flow
1. Actor opens DAT-003 screen.
2. System loads all GLAccount records from the GL system.
3. System loads all GLMapping records linking accounts to analysis dimensions.
4. System loads AccountCategory definitions (revenue, cost, asset, liability, etc.).
5. System renders the GL mapping grid with each account and its current mapping.
6. Actor may search, filter, or sort the grid by account code or category.

### Alternative Flows
- **AF-1**: Unmapped accounts exist → System highlights unmapped rows and displays warning count.
- **AF-2**: Account has conflicting mappings → System displays conflict indicator and lists applicable MappingRule instances.

### Exception Flows
- **EF-1**: No GL accounts loaded → System displays empty state with import prompt.
- **EF-2**: AccountCategory definitions missing → System falls back to UNMAPPED category.

## Domain Events Emitted

| Event | When |
|---|---|
| GLMappingViewed | DAT-003 screen opened |
| GLMappingChanged | Mapping rule applied or overridden |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-002 | ConfigureSource — GLMapping is created and modified through source configuration |
| UC-DAT-003 | ImportData — import applies GLMapping to categorize incoming records |
| UC-DAT-006 | ViewReconciliationResults — reconciliation checks mapping consistency |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-017 | Each GLAccount must have exactly one active GLMapping at any time |
| BR-DAT-018 | MappingRule precedence determines which rule applies when multiple rules match an account |
| BR-DAT-019 | AccountCategory values are fixed: REVENUE, COST, ASSET, LIABILITY, EQUITY, OTHER |
| BR-DAT-020 | Changes to GLMapping after data import require reconciliation re-run |

## Notes

GL mapping changes after import require careful validation to ensure historical data remains consistent. It is recommended to add new mapping rules rather than modify existing ones that affect certified periods.
