# UC-SYS-003: ViewTaxModelSettings

> **Screen**: SYS-102
> **Bounded Context**: Data Governance — Tax Configuration
> **Actor**: KTT, CFO
> **Trigger**: Open SYS-102 screen from SET-001

## Use Case Description

The actor views the tax model configuration settings showing corporate income tax rates, VAT rates, personal income tax thresholds, and tax exemption rules applicable to the company's industry and structure.

## Precondition

System initialized; user has settings access.

## Postcondition

Tax model settings displayed with all applicable rates and rules.

## Flow

### Main Flow
1. User navigates to SET-001 and selects SYS-102.
2. System loads the TaxModel configuration entity.
3. System displays the tax model settings form showing: CorporateTaxRate, VATRate, PersonalIncomeTaxRate brackets, and TaxExemption rules.
4. System shows the effective date and validity period of each rate configuration.
5. System renders the form in read-only mode.

### Alternative Flows
- **AF-1**: No tax model configured → System displays an empty form prompting the user to configure initial tax rates.

### Exception Flows
- **EF-1**: User lacks settings access permission → System denies access and displays an authorization error.

## Domain Events Emitted

| Event | When |
|---|---|
| TaxModelSettingsViewed | When SYS-102 screen is loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-004 | Extends: user can edit tax model settings from this view |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-008 | CorporateTaxRate must be within the legal range (currently 20% standard rate per TT 99/2025) |
| BR-SYS-009 | VATRate must be one of the standard rates: 0%, 5%, 8%, 10% |
| BR-SYS-010 | PersonalIncomeTaxRate brackets must comply with current Vietnamese PIT regulations |
| BR-SYS-011 | TaxExemption rules must reference valid statutory provisions |

## Notes

Tax model settings serve as the master configuration for all downstream tax calculations. Changes should be reviewed by the CFO before saving.
