# UC-ACC-008: CancelTransaction

> **Screen**: ACC-002
> **Bounded Context**: Account Management
> **Actor**: CFO, KTT
> **Trigger**: Click Cancel on a PENDING transaction row in ACC-002

## Use Case Description

The actor cancels a pending deposit or withdrawal transaction that has not yet been processed. Cancellation restores the available balance to its pre-transaction state and marks the transaction as CANCELLED.

## Precondition

Transaction exists with PENDING status.

## Postcondition

Transaction status updated to CANCELLED; balance restored; transaction in list.

## Flow

### Main Flow
1. Actor clicks Cancel on a PENDING transaction row in ACC-002.
2. System displays a confirmation dialog: "Cancel this transaction? This action cannot be undone."
3. Actor confirms cancellation.
4. System validates that the transaction is still PENDING (may have been processed concurrently).
5. System updates the transaction status to CANCELLED.
6. System reverses the balance adjustment made at creation (available balance restored).
7. System emits CashMovementCreated event with negative amount to reverse the cash flow entry.
8. System refreshes the transaction list and balance display.
9. System creates an audit log entry for the cancellation with actor, timestamp, and reason (if provided).

### Alternative Flows
- **AF-1**: Actor provides a cancellation reason → System stores the reason in the audit log.
- **AF-2**: Transaction has already been processed → System shows error "Cannot cancel a processed transaction."

### Exception Flows
- **EF-1**: Transaction status changed during confirmation → System shows error; actor must refresh the list.
- **EF-2**: User lacks write permission → System hides Cancel button; action is not available.
- **EF-3**: Concurrent modification detected → System retries validation once; if still inconsistent, shows error.

## Domain Events Emitted

| Event | When |
|---|---|
| CashMovementCreated | After cancellation reverses the balance (negative entry) |
| CashPositionUpdated | After available balance is restored |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-006 | Extends |
| UC-ACC-007 | Precedes |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-027 | Only PENDING transactions can be cancelled |
| BR-ACC-028 | Cancellation must restore the available balance to the exact amount before the transaction was created |
| BR-ACC-029 | CANCELLED transactions are retained in the list for audit purposes but clearly marked |
| BR-ACC-030 | Actor must have write permission on the account to cancel transactions |

## Notes

Processed transactions (status = PROCESSED) cannot be cancelled through this use case. For processing errors or corrections, a separate reversal transaction should be created. Cancelled transactions are displayed with a strikethrough style and CANCELLED badge in the list.
