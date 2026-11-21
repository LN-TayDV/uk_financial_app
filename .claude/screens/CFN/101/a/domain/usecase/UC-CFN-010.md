# UC-CFN-010: ViewIntercompanyEliminations

> **Screen**: CFN-101
> **Bounded Context**: CFO Analytics — Consolidation
> **Actor**: CFO, KTT
> **Trigger**: Open CFN-101 screen

## Use Case Description

The actor views the intercompany elimination entries showing transactions between affiliated entities that are eliminated during consolidation, with supporting documentation.

## Precondition

Multiple entities exist; intercompany transactions recorded.

## Postcondition

Elimination entries displayed with amounts and counterparty details.

## Flow

### Main Flow
1. Actor opens CFN-101 screen.
2. System retrieves all IntercompanyTransaction entities.
3. System retrieves ConsolidationAdjustments for the elimination entries.
4. System groups eliminations by transaction type (revenue, cost, receivable, payable, investment).
5. System calculates the net elimination impact per entity pair.
6. System displays elimination entries with: transaction description, counterparty entities, gross amount, elimination amount, and adjustment rationale.

### Alternative Flows
- **AF-1**: Filter by entity → System shows only eliminations involving that specific entity.
- **AF-2**: Filter by transaction type → System shows only that category of eliminations.

### Exception Flows
- **EF-1**: No intercompany transactions → System displays empty state; suggests adding intercompany entries.
- **EF-2**: Unbalanced elimination (debit != credit) → System flags as ERROR and highlights the discrepancy.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CFN-011 | Related; working capital consolidation follows elimination. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | EliminationEntry must balance: total debits = total credits. |

## Notes

Intercompany eliminations are a prerequisite for accurate consolidated financial statements. Unbalanced eliminations indicate data entry errors.
