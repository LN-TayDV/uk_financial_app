# ALGO-001 — getTransactionDetail

**Service:** TransactionDetailService
**File:** domain/service/ALGO-001_get-transaction-detail.md
**Screen:** ACC-102

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| transactionId | string | Route parameter `/acc/transaction/:transactionId` | required, UUID format |
| accountId | string | HOM-001 / ACC-002 context | required, UUID format |

## Output

```typescript
interface TransactionDetailVM {
    transactionId: string;
    accountId: string;
    accountNumber: string;
    type: 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'DIVIDEND' | 'FEE' | 'INTEREST';
    amount: number;             // VND
    fee: number;               // VND
    netAmount: number;         // amount - fee
    balanceBefore: number;      // VND
    balanceAfter: number;       // VND
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
    reference: string;          // NAP_xxx / WIT_xxx
    bankTransactionId: string;
    bankCode: string;
    bankAccountNumber: string;
    bankAccountName: string;
    paymentMethod: 'BANK_TRANSFER' | 'CARD';
    description: string;
    createdAt: string;         // ISO datetime
    processedAt: string;        // ISO datetime (nullable)
    completedAt: string;        // ISO datetime (nullable)
    // Computed
    processingDuration?: string; // e.g., "2 days 4 hours" — computed from timestamps
    balanceCheck: boolean;      // true if balanceAfter = balanceBefore + amount (deposit) or -amount (withdrawal)
}
```

## Algorithm

```
FUNCTION getTransactionDetail(input: { transactionId, accountId }): TransactionDetailVM

1. VALIDATE inputs:
   1a. transactionId required, UUID format
   1b. accountId required, UUID format

2. LOAD transaction from database:
   2a. SELECT * FROM transactions
         WHERE id = input.transactionId
           AND account_id = input.accountId
   2b. IF NOT FOUND → throw 404 (INV-TXN-V-001)

3. LOAD account info:
   3a. SELECT account_number FROM accounts WHERE id = input.accountId

4. ENRICH with bank info (if available):
   4a. IF transaction.bank_transaction_id IS NOT NULL
         THEN load bank details (bank_code, bank_account_number, bank_account_name)

5. COMPUTE derived fields:
   5a. netAmount = amount - fee
   5b. balanceCheck = validateBalanceReconciliation(transaction)
       // INV-TXN-V-004: balanceAfter = balanceBefore + amount (deposit) or - amount (withdrawal)
   5c. IF transaction.completedAt AND transaction.createdAt
         THEN processingDuration = formatDuration(transaction.completedAt - transaction.createdAt)

6. CHECK authorization:
   6a. IF NOT authorizeView(transactionId, currentUserId)
         THEN throw 403 (INV-TXN-V-002)

7. FIRE TransactionViewed event for audit log

8. RETURN TransactionDetailVM
```

### validateBalanceReconciliation(transaction):
```
IF transaction.type = 'DEPOSIT' OR transaction.type = 'DIVIDEND' OR transaction.type = 'INTEREST'
   THEN expectedBalanceAfter = transaction.balanceBefore + transaction.amount
ELSE IF transaction.type = 'WITHDRAW' OR transaction.type = 'FEE'
   THEN expectedBalanceAfter = transaction.balanceBefore - transaction.amount
ELSE
   expectedBalanceAfter = transaction.balanceBefore  // TRADE may vary

RETURN (transaction.balanceAfter == expectedBalanceAfter)
```

## Edge Cases

| Case | Handling |
|---|---|
| Transaction not found | 404 Not Found |
| User not authorized (accountId mismatch) | 403 Forbidden |
| Bank info not available | Fields left empty/null |
| Fee > amount | netAmount negative (valid for some types) |
| Pending transaction (no completedAt) | processingDuration = null |
| balanceCheck = false | Display warning "Số dư không khớp" |

## Invariants

```
INV-TXN-V-001: Transaction must exist
INV-TXN-V-002: User must own the account
INV-TXN-V-003: netAmount = amount - fee
INV-TXN-V-004: balanceAfter = balanceBefore + amount (deposit) or balanceBefore - amount (withdrawal)
```

## Data Lineage

```
Input:  ACC-002 → transactionId, accountId
Source: Transaction entity + Account aggregate
Output: TransactionDetailVM → ACC-102 detail sections
Event:  TransactionViewed → audit log
```