# UC-SYS-004: UpdateTaxModelSettings

> **Screen**: SYS-102
> **Bounded Context**: Data Governance — Tax Configuration
> **Actor**: KTT, CFO
> **Trigger**: Click Edit on SYS-102

## Use Case Description

The actor updates tax model parameters including corporate tax rate, VAT rate, personal income tax brackets, and exemption rules. Changes affect tax calculations across all relevant screens.

## Precondition

User has admin permission; valid tax rates provided.

## Postcondition

Tax model updated; tax calculations recalculated across the system.

## Flow

### Main Flow
1. User clicks Edit on SYS-102.
2. System unlocks all tax model fields for editing.
3. User modifies tax rate values or exemption rules.
4. User clicks Save.
5. System validates all inputs against business rules (BR-SYS-008 through BR-SYS-011).
6. System updates the TaxModel configuration entity.
7. System triggers recalculation of all affected tax figures across the system (ORD-001, CAS-001, TAX-001).
8. System creates an audit log entry for the configuration change.
9. System displays a success notification with summary of affected recalculations.
10. System refreshes to read-only mode.

### Alternative Flows
- **AF-1**: User clicks Cancel → System discards changes and returns to read-only view.
- **AF-2**: User modifies only non-rate fields (e.g., exemption notes) → System skips recalculation step and saves directly.

### Exception Flows
- **EF-1**: Validation failure (rate outside legal range) → System highlights invalid fields; changes are not saved.
- **EF-2**: Recalculation failure → System saves the new configuration but displays a warning that affected screens require manual refresh; audit log records the partial success.
- **EF-3**: User lacks admin permission → System denies the edit action.

## Domain Events Emitted

| Event | When |
|---|---|
| TaxModelUpdated | Upon successful save of tax model configuration |
| TaxCalculationsRecalculated | Upon successful recalculation of affected tax figures |
| AuditLogCreated | Upon every configuration change |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-003 | Extends: edit action initiated from the view use case |
| UC-TAX-001 | Triggers: tax model changes affect tax lot and summary calculations |
| UC-TAX-002 | Triggers: tax summary recalculated after model update |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-008 | CorporateTaxRate must be within the legal range (currently 20% standard rate per TT 99/2025) |
| BR-SYS-009 | VATRate must be one of the standard rates: 0%, 5%, 8%, 10% |
| BR-SYS-010 | PersonalIncomeTaxRate brackets must comply with current Vietnamese PIT regulations |
| BR-SYS-011 | TaxExemption rules must reference valid statutory provisions |
| BR-SYS-012 | Only KTT and CFO roles may update tax model settings |
| BR-SYS-013 | Tax model changes with effective dates in the past must be explicitly approved by QTV |

## Notes

Rate changes should specify an effective date. Retroactive changes require special approval and trigger a full recalculation of historical tax summaries.
