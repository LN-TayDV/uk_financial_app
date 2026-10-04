# UC-ACC-007: CreateTransaction

> **Screen**: ACC-002
> **Bounded Context**: Account Management
> **Actor**: CFO, KTT
> **Trigger**: Click New Deposit or New Withdrawal button on ACC-002

## Use Case Description

The actor creates a new deposit or withdrawal transaction, specifying amount, date, reference, and description code. System validates against daily limits and account status before committing the transaction.

## Precondition

Account is ACTIVE; user has write permission; amount within daily limit.

## Postcondition

Transaction created with PENDING status; available balance updated; transaction in list.

## Flow

### Main Flow
1. Actor clicks New Deposit or New Withdrawal button on ACC-002.
2. System opens a transaction entry form with fields: Type (pre-filled based on button), Amount, Date, Reference (optional), Description Code.
3. Actor fills in the required fields: Amount, Date.
4. Actor optionally selects a Description Code from the available list.
5. Actor clicks Submit.
6. System validates: amount > 0, date is not in the past for withdrawals, amount does not exceed daily limit, account is ACTIVE.
7. System creates the Transaction record with status PENDING.
8. System emits CashMovementCreated event for cash flow tracking.
9. System updates the available balance to reflect the pending transaction.
10. System adds the new transaction to the list display.
11. System creates an audit log entry for the transaction creation.

### Alternative Flows
- **AF-1**: Actor cancels the form → System closes form; no transaction created.
- **AF-2**: Withdrawal amount exceeds available balance → System warns actor but allows creation with PENDING status and flag for manual approval.

### Exception Flows
- **EF-1**: Validation failure → System displays validation errors on the form; actor corrects and resubmits.
- **EF-2**: Daily limit exceeded → System displays limit exceeded error; actor must reduce amount or wait until next day.
- **EF-3**: Account is not ACTIVE → System prevents submission; displays account status message.
- **EF-4**: User lacks write permission → System hides Create button; action is not available.

## Domain Events Emitted

| Event | When |
|---|---|
| CashMovementCreated | After transaction is successfully created |
| CashPositionUpdated | After available balance is updated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-006 | Extends |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-021 | Transaction type must be either DEPOSIT or WITHDRAWAL |
| BR-ACC-022 | Amount must be positive; zero or negative amounts are rejected |
| BR-ACC-023 | Withdrawal date cannot be more than 30 days in the past |
| BR-ACC-024 | Daily withdrawal limit is enforced per account (configurable per SET-ACC-01) |
| BR-ACC-025 | New transactions start with PENDING status |
| BR-ACC-026 | Reference number must be unique per account |

## Notes

For deposits, the available balance is updated immediately. For withdrawals, the balance is marked as "pending" until the transaction moves to PROCESSED status. The description code selection is optional but recommended for cash flow categorization purposes.
