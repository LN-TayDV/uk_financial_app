# ALGO-008: Complete Withdrawal

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | completeWithdrawal |
| **Input** | transactionId: string, bankTransactionId: string |
| **Output** | CompleteWithdrawalResultVM |
| **Depends on** | Transaction table, Account table |
| **Side effects** | UPDATE transaction status, UPDATE account totalBalance, EMIT event |
| **Trigger** | Bank webhook callback hoặc cron job check |
| **Location** | `domain/service/ALGO-008_complete-withdrawal.md` |

---

## Purpose

Hoàn tất giao dịch rút tiền khi ngân hàng xác nhận đã chuyển tiền.
Được gọi từ:
- Bank webhook callback
- Cron job kiểm tra trạng thái bank transfer

---

## Algorithm

```
1. GET transaction
   ┌─────────────────────────────────────────────────────────────┐
   │ transaction = getTransaction(transactionId)                  │
   │                                                             │
   │ IF transaction = NULL THEN                                  │
   │     THROW 'Không tìm thấy giao dịch'                │
   │ END IF                                                     │
   │                                                             │
   │ IF transaction.status ≠ 'PENDING' THEN                      │
   │     THROW 'Giao dịch không ở trạng thái chờ xử lý'   │
   │ END IF                                                     │
   │                                                             │
   │ IF transaction.type ≠ 'WITHDRAW' THEN                      │
   │     THROW 'Giao dịch không phải rút tiền'            │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

2. GET account
   ┌─────────────────────────────────────────────────────────────┐
   │ account = getAccount(transaction.accountId)                  │
   └─────────────────────────────────────────────────────────────┘

3. CALCULATE new balance
   ┌─────────────────────────────────────────────────────────────┐
   │ newTotal = account.totalBalance - transaction.amount           │
   │ newPending = account.pendingBalance - transaction.amount       │
   │                                                             │
   │ Ví dụ:                                                 │
   │     account.totalBalance   = 57.000.000                │
   │     account.pendingBalance  = 17.000.000                │
   │     transaction.amount      = 10.000.000                │
   │     ───────────────────────────────────                     │
   │     newTotal              = 47.000.000  (-10M)         │
   │     newPending            =  7.000.000  (-10M)         │
   │                                                             │
   │ ⚠️ availableBalance KHÔNG đổi                              │
   │    Đã trừ ở ALGO-007 rồi (40M)                        │
   │    Chỉ cập nhật totalBalance và pendingBalance          │
   └─────────────────────────────────────────────────────────────┘

4. PERSIST (atomic)
   ┌─────────────────────────────────────────────────────────────┐
   │ BEGIN TRANSACTION                                          │
   │                                                             │
   │     UPDATE transactions                                    │
   │     SET status = 'COMPLETED',                             │
   │         bankTransactionId = :bankTransactionId,           │
   │         processedAt = NOW(),                              │
   │         completedAt = NOW()                               │
   │     WHERE id = transactionId                              │
   │                                                             │
   │     UPDATE accounts                                       │
   │     SET totalBalance = newTotal,                          │
   │         pendingBalance = newPending                       │
   │     WHERE id = transaction.accountId                      │
   │                                                             │
   │ COMMIT                                                     │
   │                                                             │
   │ ⚠️ KHÔNG UPDATE availableBalance                         │
   │    Đã trừ ở ALGO-007                                    │
   └─────────────────────────────────────────────────────────────┘

5. EMIT domain event
   ┌─────────────────────────────────────────────────────────────┐
   │ EMIT WithdrawalCompleted({                                 │
   │     accountId: transaction.accountId,                     │
   │     transactionId: transaction.id,                         │
   │     amount: transaction.amount,                           │
   │     fee: transaction.fee,                                 │
   │     netAmount: transaction.netAmount,                   │
   │     bankTransactionId: bankTransactionId                │
   │ })                                                        │
   │                                                             │
   │ // Consumers:                                            │
   │ // - ACC-001: cập nhật cash position (đã trừ)          │
   │ // - Notification: gửi SMS/email thông báo              │
   │ // - Audit: ghi log giao dịch thành công                │
   └─────────────────────────────────────────────────────────────┘

6. RETURN kết quả
   ┌─────────────────────────────────────────────────────────────┐
   │ RETURN {                                                     │
   │     transaction: {                                          │
   │         ...transaction,                                     │
   │         status: 'COMPLETED',                               │
   │         bankTransactionId: bankTransactionId,              │
   │         completedAt: NOW()                                 │
   │     },                                                      │
   │     balanceVM: {                                            │
   │         available: account.availableBalance,               │
   │         pending: newPending,                               │
   │         total: newTotal                                     │
   │     }                                                       │
   │ }                                                           │
   └─────────────────────────────────────────────────────────────┘
```

---

## Pseudocode

```
FUNCTION completeWithdrawal(transactionId, bankTransactionId)
    // STEP 1
    tx = getTransaction(transactionId)
    IF tx = NULL THEN
        THROW 'Không tìm thấy giao dịch'
    END IF
    IF tx.status ≠ 'PENDING' THEN
        THROW 'Giao dịch không ở trạng thái chờ'
    END IF
    IF tx.type ≠ 'WITHDRAW' THEN
        THROW 'Giao dịch không phải rút tiền'
    END IF

    // STEP 2
    account = getAccount(tx.accountId)

    // STEP 3
    newTotal = account.totalBalance - tx.amount
    newPending = account.pendingBalance - tx.amount

    // STEP 4
    BEGIN TRANSACTION
        UPDATE transactions
        SET status = 'COMPLETED',
            bankTransactionId = bankTransactionId,
            completedAt = NOW()
        WHERE id = transactionId

        UPDATE accounts
        SET totalBalance = newTotal,
            pendingBalance = newPending
        WHERE id = tx.accountId
    COMMIT

    // STEP 5
    EMIT WithdrawalCompleted({
        accountId: tx.accountId,
        transactionId: tx.id,
        amount: tx.amount,
        fee: tx.fee,
        netAmount: tx.netAmount,
        bankTransactionId: bankTransactionId
    })

    // STEP 6
    RETURN {
        transaction: { ...tx, status: 'COMPLETED' },
        balanceVM: {
            available: account.availableBalance,
            pending: newPending,
            total: newTotal
        }
    }
END FUNCTION
```

---

## Balance Flow: Full Withdrawal Lifecycle

```
BEFORE WITHDRAW:
  availableBalance = 50.000.000
  pendingBalance   =  7.000.000
  totalBalance     = 57.000.000

AFTER executeWithdrawal (ALGO-007):
  availableBalance = 40.000.000  (-10M) ← trừ ngay
  pendingBalance   = 17.000.000  (+10M) ← thêm pending
  totalBalance     = 57.000.000  (không đổi) ← chờ bank

AFTER completeWithdrawal (ALGO-008):
  availableBalance = 40.000.000  (không đổi)
  pendingBalance   =  7.000.000  (-10M) ← bỏ pending
  totalBalance     = 47.000.000  (-10M) ← tiền đã ra bank

AFTER failWithdrawal (ALGO-009):
  availableBalance = 50.000.000  (+10M) ← restore
  pendingBalance   =  7.000.000  (-10M) ← bỏ pending
  totalBalance     = 57.000.000  (không đổi)
```

---

## Data Lineage

```
Input:
    ├── transactionId → getTransaction()
    └── bankTransactionId → update record

Transaction table (UPDATE)
    ├── status → COMPLETED
    ├── bankTransactionId → bank reference
    └── timestamps (processedAt, completedAt)

Account table (UPDATE)
    ├── totalBalance = -amount (chỉ lần này)
    └── pendingBalance = -amount

Domain Event
    └── WithdrawalCompleted

→ CompleteWithdrawalResultVM
```

---

## Invariants

1. **Chỉ COMPLETED nếu PENDING**: Không complete transaction đã COMPLETED/FAILED
2. **Chỉ WITHDRAW type**: Không complete DEPOSIT
3. **TotalBalance giảm đúng 1 lần**: Tổng = số tiền thực ra
4. **availableBalance không đổi**: Đã trừ ở ALGO-007
5. **pendingBalance giảm**: Tiền đã không còn "chờ" nữa
