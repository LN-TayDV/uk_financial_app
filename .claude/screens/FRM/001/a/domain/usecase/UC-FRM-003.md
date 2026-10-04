# UC-FRM-003: CalculateFormula

> **Screen**: FRM-001, FRM-002
> **Bounded Context**: Formula Management — Formula Library
> **Actor**: CFO, KTT
> **Trigger**: Click Calculate or input variable values on FRM-001/FRM-002

## Use Case Description

The actor inputs values for formula variables (BienSo) and the system executes the formula expression (BieuThuc), returning the calculated result with step-by-step breakdown. The calculation engine handles unit conversion and intermediate result tracking.

## Precondition

Formula selected with all required variables provided.

## Postcondition

Calculation result displayed with breakdown of each step.

## Flow

### Main Flow
1. Actor selects a formula and enters values for each required BienSo.
2. System validates all input values (type, range, unit consistency).
3. System executes the formula expression via the calculation engine.
4. System generates step-by-step breakdown showing intermediate results.
5. System renders the result with final value and unit.
6. System logs the calculation for audit (TenCongThuc, inputs, output, timestamp, actor).

### Alternative Flows
- **AF-1**: Partial inputs → System displays required fields with current values; calculation blocked until all required inputs provided.
- **AF-2**: Save as scenario → Actor saves current inputs and result as a named scenario for future reference.
- **AF-3**: Export result → Actor exports calculation breakdown to Excel or PDF.

### Exception Flows
- **EF-1**: Division by zero → System displays error result and highlights the offending expression node.
- **EF-2**: Invalid numeric value → System rejects input with type error message.
- **EF-3**: Expression evaluation error → System logs error detail; displays "Calculation failed" with technical message.
- **EF-4**: Unit mismatch → System rejects calculation; displays expected unit vs. provided unit.

## Domain Events Emitted

| Event | When |
|---|---|
| FormulaCalculationRequested | Calculate triggered |
| FormulaCalculationCompleted | Execution finished successfully |
| FormulaCalculationFailed | Execution aborted due to error |
| CalculationScenarioSaved | Actor saves inputs as named scenario |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-FRM-001 | SearchFormulas — actor may calculate directly from card |
| UC-FRM-002 | ViewFormulaDetail — actor may calculate from detail page |
| UC-FRM-006 | ViewFormulaValidation — validation results may trigger calculation review |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-FRM-009 | All required BienSo must have non-null values before calculation |
| BR-FRM-010 | Calculation result must be expressed in the formula's declared output unit |
| BR-FRM-011 | All calculations must be logged with actor, timestamp, inputs, and output |
| BR-FRM-012 | DRAFT formulas may not be calculated in production mode |
| BR-FRM-013 | Circular reference in BieuThuc must be detected and rejected before execution |

## Notes

Step-by-step breakdown should use consistent decimal precision (4 significant figures). Calculations involving percentages should normalize inputs before arithmetic to avoid rounding errors.
