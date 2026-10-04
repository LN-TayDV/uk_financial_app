# UC-SYS-006: UpdateBankSettings

> **Screen**: SYS-103
> **Bounded Context**: Data Governance — Bank Configuration
> **Actor**: KTT, CFO
> **Trigger**: Click Edit or Add on SYS-103

## Use Case Description

The actor adds or updates bank account configurations including GL mappings, account types, and currency settings. Changes affect cash flow aggregation in CAS-001.

## Precondition

User has admin permission; valid bank account data provided.

## Postcondition

Bank settings updated; cash flow aggregation reflects new accounts.

## Flow

### Main Flow
1. User clicks Edit on an existing account or Add to create a new one.
2. System unlocks the bank account form (or presents an empty form for new accounts).
3. User enters or modifies: Bank Name, Account Number, Account Type, GL Account Mapping, Currency, and optional description.
4. User clicks Save.
5. System validates inputs against business rules (BR-SYS-014 through BR-SYS-017).
6. System creates or updates the BankAccount entity.
7. System updates the GL account mapping registry.
8. System creates an audit log entry.
9. System notifies CAS-001 to refresh cash flow aggregation with updated bank accounts.
10. System displays a success notification.
11. System refreshes to read-only mode.

### Alternative Flows
- **AF-1**: User clicks Cancel → System discards all changes and returns to the account list.
- **AF-2**: User deletes a bank account → System prompts for confirmation; on confirm, system deactivates the account and removes it from active aggregation.

### Exception Flows
- **EF-1**: Validation failure (invalid account number, missing GL mapping) → System highlights invalid fields; changes are not saved.
- **EF-2**: Duplicate account number → System rejects with an error indicating the account already exists.
- **EF-3**: CAS-001 refresh failure → System saves the bank account configuration but displays a warning that cash flow aggregation may be stale.

## Domain Events Emitted

| Event | When |
|---|---|
| BankAccountCreated | When a new bank account is added |
| BankAccountUpdated | When an existing bank account is modified |
| BankAccountDeactivated | When a bank account is deleted |
| AuditLogCreated | Upon every configuration change |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-005 | Extends: edit/add action initiated from the view use case |
| UC-CAS-001 | Feeds: bank account changes affect cash flow aggregation |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-014 | BankAccount must have a valid account number format for the specified bank |
| BR-SYS-015 | GLAccountMapping must reference a valid chart of accounts entry |
| BR-SYS-016 | AccountType must be one of: Operating, Investment, Restricted, Escrow |
| BR-SYS-017 | Currency must be a valid ISO 4217 currency code |
| BR-SYS-018 | Only KTT and CFO roles may add or modify bank account settings |
| BR-SYS-019 | Deactivating a bank account with active balances requires QTV approval |

## Notes

When changing the GL mapping of an existing account, historical cash flow data will continue to reference the old mapping. A migration option should be offered to reassign historical entries.
