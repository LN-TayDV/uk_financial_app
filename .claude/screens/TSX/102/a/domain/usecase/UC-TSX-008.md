# UC-TSX-008: ValidateHorizonReduction

> **Screen**: TSX-102
> **Bounded Context**: Time Series Analytics — Horizon
> **Actor**: KTT
> **Trigger**: Attempt to reduce the period spine range on TSX-102

## Use Case Description

The actor validates whether the period spine can be reduced (moving the oldest period forward), checking that no certified periods or critical data fall within the excluded range.

## Precondition

Period spine configured; reduction proposed.

## Postcondition

Validation result displayed: PASS (reduction allowed) or FAIL with affected periods listed.

## Flow

### Main Flow
1. User modifies the OldestKy field to a later period (reduction).
2. System captures the proposed new OldestKy value.
3. System queries all PeriodSpineEntry records between the proposed new OldestKy and the current OldestKy.
4. System checks each affected period for: certification status, presence of critical financial data, and active reporting linkages.
5. System generates a validation report listing all affected periods and the nature of their dependencies.
6. System evaluates the validation rules and determines: PASS (no blocking dependencies) or FAIL (certified periods or critical data found).
7. System displays the validation result panel with: outcome, affected period count, critical data warnings, and recommended actions.

### Alternative Flows
- **AF-1**: Validation passes with warnings → System displays PASS with advisory warnings about non-critical data that will be excluded; user may proceed.
- **AF-2**: Validation fails → System displays FAIL with the list of blocking certified periods; user must either preserve the periods or obtain QTV override.

### Exception Flows
- **EF-1**: Query timeout during validation → System displays a timeout error and suggests reducing the validation range.
- **EF-2**: No reduction proposed (user increases range instead) → System skips validation and proceeds directly to save.

## Domain Events Emitted

| Event | When |
|---|---|
| HorizonReductionValidated | When validation is performed |
| HorizonValidationPassed | When reduction validation passes |
| HorizonValidationFailed | When reduction validation fails |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TSX-007 | Extends: validation runs before period spine reduction is saved |
| UC-SYS-009 | Related: certified period protection enforced here |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TSX-037 | Reduction is blocked if any period between current OldestKy and proposed OldestKy is certified |
| BR-TSX-038 | Reduction is blocked if critical financial data (certified reports, tax filings) exists in the excluded range |
| BR-TSX-039 | Non-certified historical data in the excluded range generates a warning but does not block reduction |
| BR-TSX-040 | QTV override may bypass the certification block with explicit approval |
| BR-TSX-041 | Reduction validation must complete before the configuration can be saved |

## Notes

Horizon reduction is a potentially destructive operation. Always run validation before attempting to reduce the period spine. Even a passing validation may exclude valuable historical data. Consider archiving the data to external storage before reduction rather than permanently excluding it from the system.
