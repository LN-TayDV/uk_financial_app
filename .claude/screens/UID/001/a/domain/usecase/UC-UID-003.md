# UC-UID-003: ViewEntityDetail

> **Screen**: UID-001
> **Bounded Context**: Analytics Intelligence / KPI Explain (Supporting — Domain Service)
> **Actor**: CFO, KTT
> **Trigger**: Click on an entity reference in the KPI explain panel

## Use Case Description

The actor clicks through an entity reference (such as a GL account, revenue line item, or balance sheet component) shown in the calculation lineage to view its full detail and understand its composition.

## Precondition

KPI explain panel open; entity reference available in lineage

## Postcondition

Entity detail view displayed; navigation back to KPI explain preserved

## Flow

### Main Flow
1. Actor clicks on an entity reference in the calculation lineage (e.g., GL account, revenue line item, balance sheet component)
2. System identifies the entity type and its corresponding screen or detail view
3. System preserves the current KPI explain panel state (scroll position, selected step)
4. System navigates to the entity's detail screen and loads the entity's full record
5. System renders the entity detail showing all available attributes, composition breakdown, and historical values
6. Actor may interact with the entity detail view independently
7. Actor navigates back via breadcrumb or back button
8. System restores the KPI explain panel to its previous state

### Alternative Flows
- **AF-1**: Entity reference points to a read-only aggregate summary → display read-only summary view with a note that full editing is not available from this context
- **AF-2**: Entity has drill-through to sub-entities → actor may continue drilling into sub-components before returning

### Exception Flows
- **EF-1**: Entity no longer exists (deleted or archived) → display "Entity not found" message with the entity's last known identifier and the screen from which it was referenced
- **EF-2**: Actor does not have permission to view the entity detail → display "Access denied" with the entity's type and identifier; do not reveal sensitive data

## Domain Events Emitted

| Event | When |
|---|---|
| EntityDrillThroughInitiated | When actor clicks an entity reference from the lineage |
| EntityDetailViewOpened | When the entity detail screen is rendered |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-UID-001 | called by — the drill-through is initiated from within the KPI explain panel |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-UID-008 | Navigation state from the KPI explain panel must be preserved so return navigation restores the exact prior view |
| BR-UID-009 | Entity references shown in lineage must link to the authoritative screen for that entity type |
| BR-UID-010 | Deleted or inaccessible entities must be clearly marked in the lineage with a "Unavailable" status rather than hiding them |

## Notes

- The KPI explain panel should display a breadcrumb trail when drilled into entity detail so the actor understands the navigation hierarchy
- Entity types supported in the lineage include: GL Account, Revenue Line Item, Balance Sheet Component, Cost Centre, Segment, and Currency
- The system should support the ability to open entity detail in a side panel (split view) to keep the KPI explain context visible
