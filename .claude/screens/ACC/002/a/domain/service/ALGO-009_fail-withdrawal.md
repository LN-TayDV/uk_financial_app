# ALGO-009: Fail Withdrawal

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | failWithdrawal |
| **Input** | transactionId: string, reason: string |
| **Output** | FailWithdrawalResultVM |
| **Depends on** | Transaction table, Account table |
| **Side effects** | UPDATE transaction status, RESTORE account balance, EMIT event |
| **Trigger** | Bank reject, timeout, manual cancel |
| **Location** | `domain/service/ALGO-009_fail-withdrawal.md` |

---

## Purpose

Xử lý khi giao dịch rút tiền bị thất bại hoặc bị hủy.
Restore số dư về trạng thái trước khi rút.

---

## Algorithm

```
1. GET transaction
   ┌─────────────────────────────────────────────────────────────┐
   │ transaction = getTransaction(transactionId)                  │
   │                                                             │
   │ IF transaction = NULL THEN                                  │
   │     THROW 'Không tìm thấy giao dịch'            │
   │ END IF                                                     │
   │                                                             │
   │ IF transaction.status ≠ 'PENDING' THEN                      │
   │     THROW 'Chỉ có thể hủy giao dịch đang chờ'  │
   │ END IF                                                     │
   │                                                             │
   │ IF transaction.type ≠ 'WITHDRAW' THEN                      │
   │     THROW 'Giao dịch không phải rút tiền'        │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

2. GET account
   ┌─────────────────────────────────────────────────────────────┐
   │ account = getAccount(transaction.accountId)                  │
   └─────────────────────────────────────────────────────────────┘

3. CALCULATE restore balance
   ┌─────────────────────────────────────────────────────────────┐
   │ newAvailable = account.availableBalance + transaction.amount │
   │ newPending = account.pendingBalance - transaction.amount     │
   │                                                             │
   │ Ví dụ:                                                 │
   │     account.availableBalance = 40.000.000  (đã trừ ALGO-007)│
   │     account.pendingBalance  = 17.000.000                 │
   │     transaction.amount      = 10.000.000                 │
   │     ───────────────────────────────────                     │
   │     newAvailable             = 50.000.000  (+10M) restore │
   │     newPending              =  7.000.000  (-10M)         │
   │                                                             │
   │ ⚠️ availableBalance: +amount (restore tiền đã trừ)   │
   │    pendingBalance: -amount (bỏ pending)             │
   │    totalBalance: KHÔNG ĐỔI (tiền không ra TK)         │
   └─────────────────────────────────────────────────────────────┘

4. PERSIST (atomic)
   ┌─────────────────────────────────────────────────────────────┐
   │ BEGIN TRANSACTION                                          │
   │                                                             │
   │     UPDATE transactions                                    │
   │     SET status = 'FAILED',                                │
   │         failureReason = :reason,                          │
   │         completedAt = NOW()                               │
   │     WHERE id = transactionId                              │
   │                                                             │
   │     UPDATE accounts                                       │
   │     SET availableBalance = newAvailable,                    │
   │         pendingBalance = newPending,                      │
   │         todayWithdrawAmount = todayWithdrawAmount           │
   │                             - transaction.amount           │
   │     WHERE id = transaction.accountId                      │
   │                                                             │
   │ COMMIT                                                     │
   │                                                             │
   │ ⚠️ totalBalance KHÔNG đổi                               │
   │    Tiền không ra khỏi hệ thống → totalBalance giữ nguyên │
   └─────────────────────────────────────────────────────────────┘

5. EMIT domain event
   ┌─────────────────────────────────────────────────────────────┐
   │ EMIT WithdrawalFailed({                                   │
   │     accountId: transaction.accountId,                     │
   │     transactionId: transaction.id,                         │
   │     amount: transaction.amount,                           │
   │     reason: reason,                                       │
   │     failureCode: determineFailureCode(reason)             │
   │ })                                                        │
   │                                                             │
   │ // Consumers:                                            │
   │ // - Notification: thông báo user giao dịch thất bại   │
   │ // - Audit: ghi log lý do thất bại                     │
   │ // - Bank: rollback bank transfer (nếu đã initiate)     │
   └─────────────────────────────────────────────────────────────┘

6. RETURN kết quả
   ┌─────────────────────────────────────────────────────────────┐
   │ RETURN {                                                     │
   │     transaction: {                                          │
   │         ...transaction,                                     │
   │         status: 'FAILED',                               │
   │         failureReason: reason                             │
   │     },                                                      │
   │     restoredBalance: {                                    │
   │         available: newAvailable,                           │
   │         total: account.totalBalance,                        │
   │         pending: newPending                                │
   │     }                                                       │
   │ }                                                           │
   └─────────────────────────────────────────────────────────────┘
```

---

## Pseudocode

```
FUNCTION failWithdrawal(transactionId, reason)
    // STEP 1
    tx = getTransaction(transactionId)
    IF tx = NULL THEN
        THROW 'Không tìm thấy giao dịch'
    END IF
    IF tx.status ≠ 'PENDING' THEN
        THROW 'Chỉ có thể hủy giao dịch đang chờ'
    END IF

    // STEP 2
    account = getAccount(tx.accountId)

    // STEP 3
    newAvailable = account.availableBalance + tx.amount
    newPending = account.pendingBalance - tx.amount

    // STEP 4
    BEGIN TRANSACTION
        UPDATE transactions
        SET status = 'FAILED',
            failureReason = reason,
            completedAt = NOW()
        WHERE id = transactionId

        UPDATE accounts
        SET availableBalance = newAvailable,
            pendingBalance = newPending,
            todayWithdrawAmount = todayWithdrawAmount - tx.amount
        WHERE id = tx.accountId
    COMMIT

    // STEP 5
    EMIT WithdrawalFailed({
        accountId: tx.accountId,
        transactionId: tx.id,
        amount: tx.amount,
        reason: reason
    })

    // STEP 6
    RETURN {
        transaction: { ...tx, status: 'FAILED', failureReason: reason },
        restoredBalance: {
            available: newAvailable,
            total: account.totalBalance,
            pending: newPending
        }
    }
END FUNCTION
```

---

## Failure Reasons

| Code | Reason | Description |
|---|---|---|
| `BANK_REJECT` | Bank từ chối | Ngân hàng không xử lý được |
| `TIMEOUT` | Timeout | Giao dịch hết hạn chờ |
| `INVALID_ACCOUNT` | Tài khoản không hợp lệ | Số TK ngân hàng không đúng |
| `USER_CANCEL` | User hủy | Người dùng chủ động hủy |
| `SYSTEM_ERROR` | Lỗi hệ thống | Lỗi kỹ thuật |

---

## Balance Flow: FAIL vs COMPLETE

```
TRƯỚC WITHDRAW (ALGO-007):
  available = 50M, pending = 7M, total = 57M

SAU WITHDRAW PENDING (ALGO-007):
  available = 40M (-10M), pending = 17M (+10M), total = 57M

SAU COMPLETE (ALGO-008):
  available = 40M, pending = 7M (-10M), total = 47M (-10M)
  → Tiền đã ra ngân hàng

SAU FAIL (ALGO-009):
  available = 50M (+10M), pending = 7M (-10M), total = 57M
  → Tiền trở về tài khoản
```

---

## Data Lineage

```
Input:
    ├── transactionId → getTransaction()
    └── reason → failureReason

Transaction table (UPDATE)
    ├── status → FAILED
    └── failureReason → lý do thất bại

Account table (UPDATE)
    ├── availableBalance = +amount (restore)
    ├── pendingBalance = -amount (bỏ pending)
    └── todayWithdrawAmount = -amount (giảm limit used)

Domain Event
    └── WithdrawalFailed

→ FailWithdrawalResultVM
```

---

## Invariants

1. **Chỉ PENDING được fail**: COMPLETED/FAILED không fail được nữa
2. **Restore availableBalance**: Tiền trở về tài khoản
3. **Remove pendingBalance**: Không còn "chờ" nữa
4. **totalBalance không đổi**: Tiền không ra khỏi hệ thống
5. **Daily limit restored**: todayWithdrawAmount -= amount
