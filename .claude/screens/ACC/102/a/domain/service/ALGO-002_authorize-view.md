# ALGO-002 — authorizeView

**Service:** TransactionDetailService
**File:** domain/service/ALGO-002_authorize-view.md
**Screen:** ACC-102

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| transactionId | string | Route parameter | required, UUID format |
| userId | string | Current authenticated user | required, UUID format |

## Output

```typescript
interface AuthorizationResult {
    authorized: boolean;
    reason?: string;  // 'NOT_FOUND' | 'NOT_OWNER' | 'DELETED_ACCOUNT'
}
```

## Algorithm

```
FUNCTION authorizeView(input: { transactionId, userId }): AuthorizationResult

1. LOAD transaction:
   1a. SELECT account_id FROM transactions WHERE id = input.transactionId
   1b. IF NOT FOUND → RETURN { authorized: false, reason: 'NOT_FOUND' }

2. LOAD account ownership:
   2a. SELECT user_id FROM accounts WHERE id = transaction.account_id
   2b. IF NOT FOUND → RETURN { authorized: false, reason: 'DELETED_ACCOUNT' }

3. CHECK ownership:
   3a. IF account.user_id == input.userId
         THEN RETURN { authorized: true }
      ELSE RETURN { authorized: false, reason: 'NOT_OWNER' }
```

## Edge Cases

| Case | Handling |
|---|---|
| Transaction deleted | 404 (handled by getTransactionDetail) |
| Account deleted | 403 Forbidden (INV-TXN-V-002) |
| User session expired | Handled by auth middleware before this ALGO |

## Invariants

```
INV-TXN-V-002: User must own the account (accountId → userId match)
```

## Data Lineage

```
Input:  Auth context → userId, Route → transactionId
Source: Transaction → Account → User
Output: Boolean authorization decision
```