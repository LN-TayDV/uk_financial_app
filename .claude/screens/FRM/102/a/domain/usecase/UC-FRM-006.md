# UC-FRM-006: ViewFormulaValidation

> **Screen**: FRM-102
> **Bounded Context**: Formula Management — Quality Assurance
> **Actor**: KTT, QTV
> **Trigger**: Open FRM-102 screen or run validation

## Use Case Description

The actor views formula validation results showing syntax errors, circular reference detection, unit mismatches, and domain-specific validation rules for all formulas in the catalog. ValidationResult aggregates FormulaError and SyntaxCheck entries per formula.

## Precondition

Formulas exist in library.

## Postcondition

Validation results displayed with errors and warnings per formula.

## Flow

### Main Flow
1. Actor opens FRM-102 screen.
2. System loads all formulas from FormulaCatalog.
3. System runs validation checks on each formula:
   a. SyntaxCheck: parse BieuThuc for grammatical correctness.
   b. Circular reference detection: traverse variable dependency graph.
   c. Unit mismatch check: verify operand units are compatible.
   d. Domain rule validation: check against VAS/Thông tư requirements.
4. System aggregates ValidationResult per formula.
5. System renders validation results grid with error/warning counts and severity badges.
6. Actor expands a formula row to view detailed ValidationRule failures.
7. Actor may re-run validation after fixing errors.
8. System updates ValidationResult with fresh run timestamp.

### Alternative Flows
- **AF-1**: No errors → System displays green validation pass summary.
- **AF-2**: Validation in progress → System shows progress indicator; results update incrementally.
- **AF-3**: Scheduled validation → System runs validation on schedule; results available on open.
- **AF-4**: Export validation report → Actor exports full report to Excel with all errors and warnings.

### Exception Flows
- **EF-1**: Formula catalog empty → System displays empty state; no validation run.
- **EF-2**: Validation engine error → System logs engine failure; displays partial results with warning.

## Domain Events Emitted

| Event | When |
|---|---|
| FormulaValidationRun | Validation batch executed |
| FormulaValidationCompleted | All formulas validated successfully |
| FormulaValidationFailed | Validation engine encountered an error |
| FormulaErrorResolved | Actor resolves a FormulaError (optional workflow) |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-FRM-004 | ManageFormulaLibrary — validation should be run before saving formula changes |
| UC-FRM-003 | CalculateFormula — calculation blocked for formulas with ERROR-level validation failures |
| UC-FRM-001 | SearchFormulas — validation status may be displayed as a badge on formula cards |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-FRM-025 | Formulas with ERROR-level validation failures may not be set to ACTIVE |
| BR-FRM-026 | Formulas with WARNING-level failures may be ACTIVE but trigger warnings on use |
| BR-FRM-027 | ValidationResult is cached; must be refreshed after any formula edit |
| BR-FRM-028 | Circular reference detection must traverse the full dependency graph, not just immediate references |
| BR-FRM-029 | Unit mismatch must specify both the expected unit and the provided unit |
| BR-FRM-030 | QTV should review validation results monthly |

## Notes

Domain-specific validation rules should reference the VAS/Thông tư document that defines the business rule. SyntaxCheck errors should include character position and expected token to aid KTT in fixing the expression.
