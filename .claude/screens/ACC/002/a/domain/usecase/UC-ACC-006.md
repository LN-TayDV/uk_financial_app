# UC-ACC-006: ViewDepositWithdrawals

> **Screen**: ACC-002
> **Bounded Context**: Account Management
> **Actor**: CFO, KTT, GD
> **Trigger**: Open ACC-002 screen

## Use Case Description

The actor views the list of deposit and withdrawal transactions for the account, showing amounts, dates, statuses, and running balances. The transaction list supports filtering by type, status, and date range, providing a clear audit trail of all cash movements through the account.

## Precondition

Account is ACTIVE; at least one transaction exists.

## Postcondition

Transaction list displayed with correct balances and statuses.

## Flow

### Main Flow
1. Actor opens ACC-002 screen.
2. System loads the current account details (account number, type, currency, current balance).
3. System retrieves all transactions for the account sorted by date descending.
4. System calculates running balance for each transaction (balance after transaction).
5. System displays the transaction list with columns: Date, Reference, Type (Deposit/Withdrawal), Amount, Status, Balance After.
6. System applies default filters: all types, all statuses, current month.

### Alternative Flows
- **AF-1**: No transactions exist → System displays empty state with message "No transactions recorded."
- **AF-2**: Account is FROZEN → System displays transaction list in read-only mode with banner indicating frozen status.
- **AF-3**: Actor changes filters → System re-queries and updates the displayed list.

### Exception Flows
- **EF-1**: Account retrieval fails → System shows error; actor cannot proceed.
- **EF-2**: Transaction list is very large (>5,000 rows) → System paginates results (50 per page).

## Domain Events Emitted

| Event | When |
|---|---|
| CashPositionUpdated | After transaction list is loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-007 | Is-extended-by |
| UC-ACC-008 | Is-extended-by |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-018 | Only ACTIVE accounts can display transaction list; FROZEN accounts show read-only view |
| BR-ACC-019 | Running balance is calculated as: previous balance + deposit amount - withdrawal amount |
| BR-ACC-020 | Transaction statuses: PENDING, PROCESSED, CANCELLED, FAILED |

## Notes

Running balance should reflect the account balance at the point after each transaction. For pending transactions, the balance shown should indicate "Available Balance" separately from "Current Balance" to account for pending outflows.
