# UC-UID-002: ValidateCalculation

> **Screen**: UID-001
> **Bounded Context**: Analytics Intelligence / KPI Explain (Supporting — Domain Service)
> **Actor**: KTT, CFO
> **Trigger**: Click Validate or Refresh on UID-001 panel

## Use Case Description

The actor triggers re-validation of a KPI calculation by re-running the formula with current input values and verifying the result matches the displayed value, with paramHash verification.

## Precondition

KPI explain panel open; calculation inputs available

## Postcondition

Validation result displayed (PASS/FAIL); if PASS, paramHash verified; if FAIL, discrepancy highlighted

## Flow

### Main Flow
1. Actor clicks Validate or Refresh on the KPI explain panel
2. System captures the current input values and their paramHash from the displayed lineage
3. System re-executes the KPI formula using the same input values and formula version
4. System computes a new paramHash from the re-executed calculation
5. System compares the newly computed result and hash against the displayed values
6. System displays the validation result:
   - **PASS**: paramHash matches; displayed result equals re-computed result; green indicator shown
   - **FAIL**: discrepancy detected; highlighted in red with delta shown between expected and actual
7. System updates the certification timestamp and issues a new CertificationId if PASS
8. System logs the validation attempt with actor, timestamp, and result

### Alternative Flows
- **AF-1**: Actor requests validation while inputs are stale → system warns that inputs have changed since panel was opened; actor may choose to proceed or refresh lineage first

### Exception Flows
- **EF-1**: Formula execution error (e.g., division by zero, missing input) → display "Validation Error" with the specific error message; do not show PASS/FAIL
- **EF-2**: Calculation service unavailable → display "Validation unavailable — service temporarily offline" and retry option
- **EF-3**: Input value has changed during validation → abort comparison and prompt actor to refresh lineage

## Domain Events Emitted

| Event | When |
|---|---|
| CalculationValidationRequested | When actor initiates validation |
| CalculationValidationPassed | When re-computation matches displayed values and hash |
| CalculationValidationFailed | When discrepancy found between expected and actual result |
| CertificationIssued | When a new CertificationId is issued after successful validation |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-UID-001 | called by — opens the panel from which validation is triggered |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-UID-004 | Validation must re-execute the formula using the identical input values captured at validation initiation |
| BR-UID-005 | paramHash must be computed using the same hashing algorithm as the original certification |
| BR-UID-006 | A PASS result requires both result equality AND paramHash equality; either failing constitutes FAIL |
| BR-UID-007 | New CertificationId may only be issued on PASS; FAIL retains the original CertificationId |

## Notes

- The paramHash is a deterministic hash of (formula_version, input_values, period_context) to detect any drift in inputs or formula
- Validation is idempotent; multiple validations do not change the certification state
- For formula execution errors, the system should capture the error type and offending input for diagnostic display
