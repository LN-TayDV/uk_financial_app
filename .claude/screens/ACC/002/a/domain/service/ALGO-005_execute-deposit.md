# ALGO-005: Execute Deposit

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | executeDeposit / deposit |
| **Input** | DepositRequest { accountId, amount, paymentMethod, reference } |
| **Output** | ExecuteDepositResultVM |
| **Depends on** | ALGO-001, ALGO-002, ALGO-004 |
| **Side effects** | INSERT transaction, UPDATE account balance, EMIT event |
| **Location** | `domain/service/ALGO-005_execute-deposit.md` |

---

## Purpose

Thực hiện giao dịch nạp tiền vào tài khoản.
1. Validate đầu vào
2. Tạo transaction record
3. Cập nhật số dư account
4. Emit domain event
5. Trả về kết quả

---

## Algorithm

```
1. VALIDATE đầu vào
   ┌─────────────────────────────────────────────────────────────┐
   │ validation = canDeposit(accountId, amount, reference)         │
   │     (ALGO-004)                                          │
   │                                                             │
   │ IF validation.canDeposit = false THEN                        │
   │     THROW DepositValidationException(validation.reason)     │
   │ END IF                                                    │
   └─────────────────────────────────────────────────────────────┘

2. GET balance before
   ┌─────────────────────────────────────────────────────────────┐
   │ account = getAccount(accountId)                             │
   │ balanceBefore = account.availableBalance                   │
   │ totalBalanceBefore = account.totalBalance                 │
   └─────────────────────────────────────────────────────────────┘

3. CALCULATE new balance
   ┌─────────────────────────────────────────────────────────────┐
   │ newAvailable = balanceBefore + amount                        │
   │ newTotal = totalBalanceBefore + amount                      │
   │                                                             │
   │ NOTE:                                                     │
   │ - Deposit KHÔNG affect pendingBalance                      │
   │ - Deposit KHÔNG có fee (fee = 0)                          │
   │ - Deposit: tiền VÀO tài khoản                            │
   └─────────────────────────────────────────────────────────────┘

4. CREATE transaction record
   ┌─────────────────────────────────────────────────────────────┐
   │ transaction = {                                            │
   │     id: UUID(),                                           │
   │     accountId: accountId,                                  │
   │     type: 'DEPOSIT',                                      │
   │     amount: amount,                                       │
   │     fee: 0,              // Deposit không phí              │
   │     netAmount: amount,                                     │
   │     balanceBefore: balanceBefore,                         │
   │     balanceAfter: newAvailable,                           │
   │     status: 'PENDING',                                    │
   │     reference: reference,                                  │
   │     paymentMethod: paymentMethod,                          │
   │     bankTransactionId: NULL,  // chờ confirm từ bank    │
   │     createdAt: NOW(),                                     │
   │     processedAt: NULL,                                    │
   │     completedAt: NULL                                     │
   │ }                                                          │
   └─────────────────────────────────────────────────────────────┘

5. PERSIST (atomic)
   ┌─────────────────────────────────────────────────────────────┐
   │ BEGIN TRANSACTION                                          │
   │                                                             │
   │     INSERT INTO transactions (transaction)                  │
   │                                                             │
   │     UPDATE accounts                                        │
   │     SET availableBalance = newAvailable,                   │
   │         totalBalance = newTotal,                           │
   │         todayDepositAmount = todayDepositAmount + amount    │
   │     WHERE id = accountId                                   │
   │                                                             │
   │ COMMIT                                                     │
   │                                                             │
   │ ⚠️ PHẢI atomic: nếu INSERT succeed nhưng UPDATE fail,   │
   │    phải rollback                                           │
   └─────────────────────────────────────────────────────────────┘

6. UPDATE status (payment method dependent)
   ┌─────────────────────────────────────────────────────────────┐
   │ IF paymentMethod = 'CARD' THEN                            │
   │     // Card: thường instant qua payment gateway           │
   │     UPDATE transactions                                    │
   │     SET status = 'COMPLETED',                             │
   │         processedAt = NOW(),                              │
   │         completedAt = NOW()                              │
   │     WHERE id = transaction.id                             │
   │ END IF                                                    │
   │                                                             │
   │ IF paymentMethod = 'BANK_TRANSFER' THEN                  │
   │     // Bank transfer: chờ webhook/cron confirm            │
   │     // status = 'PENDING' → đợi xác nhận                 │
   │     // Trigger async job: checkBankConfirmation(tx.id)     │
   │ END IF                                                    │
   └─────────────────────────────────────────────────────────────┘

7. EMIT domain event
   ┌─────────────────────────────────────────────────────────────┐
   │ IF transaction.status = 'PENDING' THEN                      │
   │     EMIT DepositRequested({                                 │
   │         accountId: accountId,                              │
   │         transactionId: transaction.id,                     │
   │         amount: amount,                                    │
   │         reference: reference                               │
   │     })                                                      │
   │ END IF                                                     │
   │                                                             │
   │ IF transaction.status = 'COMPLETED' THEN                   │
   │     EMIT DepositCompleted({                                 │
   │         accountId: accountId,                              │
   │         transactionId: transaction.id,                      │
   │         amount: amount,                                    │
   │         newBalance: newAvailable                            │
   │     })                                                      │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

8. RETURN kết quả
   ┌─────────────────────────────────────────────────────────────┐
   │ RETURN {                                                     │
   │     transaction: transaction,                               │
   │     balanceVM: {                                            │
   │         available: newAvailable,                            │
   │         total: newTotal,                                    │
   │         pending: account.pendingBalance                     │
   │     }                                                       │
   │ }                                                           │
   └─────────────────────────────────────────────────────────────┘
```

---

## Pseudocode

```
FUNCTION executeDeposit(request)
    // STEP 1: validate
    validation = canDeposit(request.accountId, request.amount, request.reference)
    IF NOT validation.canDeposit THEN
        THROW DepositValidationException(validation.reason)
    END IF

    // STEP 2: get before balance
    account = getAccount(request.accountId)
    balanceBefore = account.availableBalance

    // STEP 3: calculate new balance
    newAvailable = balanceBefore + request.amount
    newTotal = account.totalBalance + request.amount

    // STEP 4: create transaction
    tx = {
        id: UUID(),
        accountId: request.accountId,
        type: 'DEPOSIT',
        amount: request.amount,
        fee: 0,
        netAmount: request.amount,
        balanceBefore: balanceBefore,
        balanceAfter: newAvailable,
        status: 'PENDING',
        reference: request.reference,
        paymentMethod: request.paymentMethod,
        bankTransactionId: NULL,
        createdAt: NOW()
    }

    // STEP 5: persist
    BEGIN TRANSACTION
        INSERT INTO transactions VALUES (tx)
        UPDATE accounts
        SET availableBalance = newAvailable,
            totalBalance = newTotal,
            todayDepositAmount = todayDepositAmount + request.amount
        WHERE id = request.accountId
    COMMIT

    // STEP 6: update status
    IF request.paymentMethod = 'CARD' THEN
        UPDATE transactions SET status = 'COMPLETED', completedAt = NOW()
        WHERE id = tx.id
        tx.status = 'COMPLETED'
    END IF

    // STEP 7: emit event
    IF tx.status = 'PENDING' THEN
        EMIT DepositRequested(...)
    ELSE
        EMIT DepositCompleted(...)
    END IF

    // STEP 8: return
    RETURN {
        transaction: tx,
        balanceVM: {
            available: newAvailable,
            total: newTotal,
            pending: account.pendingBalance
        }
    }
END FUNCTION
```

---

## Balance Change Summary

```
Before:
  availableBalance = 50.000.000
  totalBalance     = 50.000.000
  pendingBalance  =  7.000.000

After Deposit 10.000.000 (BANK_TRANSFER):
  availableBalance = 60.000.000  (+10M)
  totalBalance     = 60.000.000  (+10M)
  pendingBalance  =  7.000.000  (không đổi)

After Deposit 10.000.000 (CARD - instant):
  availableBalance = 60.000.000  (+10M)
  totalBalance     = 60.000.000  (+10M)
  pendingBalance  =  7.000.000  (không đổi)
  transaction.status = COMPLETED
```

---

## Data Lineage

```
DepositRequest (input)
    ├── accountId → getAccount()
    ├── amount → validate() → newBalance
    ├── paymentMethod → status decision
    └── reference → transaction.reference

Account table (UPDATE)
    ├── availableBalance = +amount
    ├── totalBalance = +amount
    └── todayDepositAmount = +amount

Transaction table (INSERT)
    └── Transaction record

Domain Events
    ├── DepositRequested (if PENDING)
    └── DepositCompleted (if COMPLETED)

→ ExecuteDepositResultVM
```

---

## Invariants

1. **Balance consistency**: availableBalance + pendingBalance = totalBalance + (tiền đang chờ vào)
2. **Transaction atomic**: INSERT + UPDATE phải trong cùng transaction
3. **Unique reference**: đã validate ở ALGO-004
4. **Fee = 0**: Deposit không có phí
5. **Event emission**: Phải emit sau khi persist thành công
