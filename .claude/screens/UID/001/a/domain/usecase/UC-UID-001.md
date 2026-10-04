# UC-UID-001: ViewCalculationDetail

> **Screen**: UID-001
> **Bounded Context**: Analytics Intelligence / KPI Explain (Supporting — Domain Service)
> **Actor**: CFO, KTT, GD
> **Trigger**: Click KPI card or the explain icon (?) on any KPI in any screen

## Use Case Description

The actor views the KPI calculation detail panel showing the formula expression, all input components with their values, sources, periods, and step-by-step calculation lineage from raw data to final result.

## Precondition

KPI exists on the screen; calculation data available

## Postcondition

KPI explain panel displayed with formula, inputs, and calculation steps

## Flow

### Main Flow
1. Actor clicks on a KPI card or the explain icon (?) on any KPI
2. System identifies the KPI metric and its associated formula reference
3. System retrieves the CalculationLineage for the KPI, resolving all InputComponent values from their source entities
4. System constructs the KPIExplain panel showing: formula expression (with variable names), each InputComponent with its current value, source entity, period, and certification ID
5. System displays the step-by-step lineage from raw data inputs through intermediate calculations to the final KPI result
6. System renders the paramHash of the current calculation snapshot for later validation

### Alternative Flows
- **AF-1**: KPI has no formula reference → display a "No calculation available" message with available metadata
- **AF-2**: Actor clicks a different KPI while panel is open → system updates the panel with the newly selected KPI's calculation details

### Exception Flows
- **EF-1**: Calculation data unavailable → display "Calculation data not available" with the last known certification timestamp and source
- **EF-2**: Source entity not found → mark the missing InputComponent as "Unresolved" and display partial lineage with available steps

## Domain Events Emitted

| Event | When |
|---|---|
| KPIExplainOpened | When actor opens the explain panel for a specific KPI |
| CalculationLineageAccessed | When calculation lineage data is retrieved from the domain service |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-UID-002 | extends — validation can be triggered from within the explain panel |
| UC-UID-003 | extends — entity references in the lineage can be drilled into |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-UID-001 | All InputComponent values in the lineage must include a CertificationId and source entity reference |
| BR-UID-002 | The paramHash displayed must match the hash computed from the current input values and formula version |
| BR-UID-003 | Lineage steps must be rendered in execution order from raw data to final result |

## Notes

- Damodaran references: BC-5 (cost of capital), BC-4 (DCF), BC-6 (valuation multiples), BC-3 (risk & return)
- The KPIExplain panel is a read-only view; it does not allow in-place editing of values
- Lineage steps must show intermediate calculation results, not just the final value
