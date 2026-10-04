# UC-SYS-005: ViewBankSettings

> **Screen**: SYS-103
> **Bounded Context**: Data Governance — Bank Configuration
> **Actor**: KTT, CFO
> **Trigger**: Open SYS-103 screen from SET-001

## Use Case Description

The actor views the bank account configuration settings showing all linked bank accounts, their GL account mappings, account types (operating, investment), and currency settings.

## Precondition

System initialized; bank accounts configured.

## Postcondition

Bank settings displayed with account list and GL mappings.

## Flow

### Main Flow
1. User navigates to SET-001 and selects SYS-103.
2. System loads all BankAccount entities and their associated GL mappings.
3. System displays a list of bank accounts with columns: Account Name, Bank Name, Account Number, AccountType, GL Account Mapping, and Currency.
4. System renders the view in read-only mode.

### Alternative Flows
- **AF-1**: No bank accounts configured → System displays an empty state with a prompt to add the first bank account.

### Exception Flows
- **EF-1**: User lacks settings access → System denies access and displays an authorization error.

## Domain Events Emitted

| Event | When |
|---|---|
| BankSettingsViewed | When SYS-103 screen is loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-006 | Extends: user can add or edit bank account configurations |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-014 | BankAccount must have a valid account number format for the specified bank |
| BR-SYS-015 | GLAccountMapping must reference a valid chart of accounts entry |
| BR-SYS-016 | AccountType must be one of: Operating, Investment, Restricted, Escrow |
| BR-SYS-017 | Currency must be a valid ISO 4217 currency code |

## Notes

Bank account settings feed into cash flow aggregation (CAS-001). Ensure GL mappings are consistent with the chart of accounts before saving.
