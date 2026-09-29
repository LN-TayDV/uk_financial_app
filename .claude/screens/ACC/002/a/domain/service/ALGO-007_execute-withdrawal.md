# ALGO-007: Execute Withdrawal

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | executeWithdrawal / withdraw |
| **Input** | WithdrawRequest { accountId, amount, bankCode, bankAccountNumber, bankAccountName } |
| **Output** | ExecuteWithdrawalResultVM |
| **Depends on** | ALGO-002, ALGO-003, ALGO-006 |
| **Side effects** | INSERT transaction, UPDATE account balance, EMIT event |
| **Location** | `domain/service/ALGO-007_execute-withdrawal.md` |

---

## Purpose

Thực hiện giao dịch rút tiền từ tài khoản.
1. Validate đầu vào (ALGO-006)
2. Validate thông tin ngân hàng
3. Tính phí (ALGO-003)
4. Tạo transaction record
5. Cập nhật số dư (trừ available, thêm pending)
6. Emit domain event
7. Trả về kết quả

⚠️ CRITICAL: TotalBalance giữ nguyên cho đến khi bank confirm (COMPLETED).

---

## Algorithm

```
1. VALIDATE withdrawal
   ┌─────────────────────────────────────────────────────────────┐
   │ validation = canWithdraw(accountId, amount)                    │
   │     (ALGO-006)                                          │
   │                                                             │
   │ IF validation.canWithdraw = false THEN                       │
   │     THROW WithdrawValidationException(validation.reason)     │
   │ END IF                                                    │
   └─────────────────────────────────────────────────────────────┘

2. VALIDATE bank info
   ┌─────────────────────────────────────────────────────────────┐
   │ bank = getBank(bankCode)                                    │
   │                                                             │
   │ IF bank = NULL THEN                                        │
   │     THROW 'Mã ngân hàng không hợp lệ'                 │
   │ END IF                                                     │
   │                                                             │
   │ IF LENGTH(bankAccountNumber) < 8 OR                        │
   │    LENGTH(bankAccountNumber) > 20 THEN                   │
   │     THROW 'Số tài khoản không hợp lệ (8-20 ký tự)'  │
   │ END IF                                                     │
   │                                                             │
   │ IF bankAccountName IS EMPTY THEN                          │
   │     THROW 'Tên chủ tài khoản không được trống'        │
   │ END IF                                                     │
   │                                                             │
   │ // Soft check: tên khớp với STK (warning, không reject)│
   │ IF fuzzyMatch(bankAccountName, bankAccountNumber) = false │
   │     THEN WARN 'Tên chủ TK có thể không khớp'           │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

3. CALCULATE fee
   ┌─────────────────────────────────────────────────────────────┐
   │ feeBreakdown = calculateWithdrawalFee(amount)                  │
   │     (ALGO-003)                                         │
   │                                                             │
   │ Ví dụ: amount = 10.000.000                                │
   │     feeBreakdown = {                                         │
   │         gross: 10.000.000,                               │
   │         fee: 10.000,                                       │
   │         net: 9.990.000,                                    │
   │         minApplied: false, maxApplied: false              │
   │     }                                                       │
   │                                                             │
   │ ⚠️ CRITICAL DISTINCTION:                              │
   │     - amount = 10.000.000  (số tiền rút)               │
   │     - fee = 10.000          (phí)                      │
   │     - netAmount = 9.990.000  (người nhận được)          │
   │     - deduction = amount     (trừ khỏi TK = 10M)       │
   │     // Fee KHÔNG được khấu trừ thêm                   │
   └─────────────────────────────────────────────────────────────┘

4. GET balance before
   ┌─────────────────────────────────────────────────────────────┐
   │ account = getAccount(accountId)                             │
   │ balanceBefore = account.availableBalance                    │
   │ pendingBefore = account.pendingBalance                    │
   │ totalBefore = account.totalBalance                        │
   └─────────────────────────────────────────────────────────────┘

5. CALCULATE new balance
   ┌─────────────────────────────────────────────────────────────┐
   │ newAvailable = balanceBefore - amount                         │
   │ newPending = pendingBefore + amount                          │
   │ newTotal = totalBefore  // KHÔNG ĐỔI                       │
   │                                                             │
   │ Ví dụ:                                                     │
   │     balanceBefore  = 50.000.000                          │
   │     pendingBefore  =  7.000.000                          │
   │     totalBefore    = 57.000.000                          │
   │     amount         = 10.000.000                          │
   │     ───────────────────────────────────                    │
   │     newAvailable   = 40.000.000  (-10M)                │
   │     newPending     = 17.000.000  (+10M)                │
   │     newTotal       = 57.000.000  (không đổi)            │
   │                                                             │
   │ ⚠️ TotalBalance giữ nguyên vì tiền CHƯA ra khỏi       │
   │    hệ thống. Chỉ khi COMPLETED mới trừ totalBalance. │
   └─────────────────────────────────────────────────────────────┘

6. CREATE transaction
   ┌─────────────────────────────────────────────────────────────┐
   │ transaction = {                                            │
   │     id: UUID(),                                           │
   │     accountId: accountId,                                  │
   │     type: 'WITHDRAW',                                    │
   │     amount: amount,           // 10.000.000            │
   │     fee: feeBreakdown.fee,    // 10.000                │
   │     netAmount: feeBreakdown.net, // 9.990.000         │
   │     balanceBefore: balanceBefore, // 50.000.000      │
   │     balanceAfter: newAvailable, // 40.000.000        │
   │     status: 'PENDING',                                   │
   │     reference: 'WIT_' + timestamp + '_' + random4,    │
   │     bankCode: bankCode,                                  │
   │     bankAccountNumber: bankAccountNumber,                │
   │     bankAccountName: bankAccountName,                    │
   │     processingTime: '1-3 ngày làm việc',               │
   │     createdAt: NOW(),                                     │
   │     processedAt: NULL,                                    │
   │     completedAt: NULL                                     │
   │ }                                                          │
   └─────────────────────────────────────────────────────────────┘

7. PERSIST (atomic)
   ┌─────────────────────────────────────────────────────────────┐
   │ BEGIN TRANSACTION                                          │
   │                                                             │
   │     INSERT INTO transactions (transaction)                  │
   │                                                             │
   │     UPDATE accounts                                        │
   │     SET availableBalance = newAvailable,                   │
   │         pendingBalance = newPending,                       │
   │         todayWithdrawAmount = todayWithdrawAmount + amount │
   │     WHERE id = accountId                                   │
   │                                                             │
   │ COMMIT                                                     │
   │                                                             │
   │ ⚠️ KHÔNG UPDATE totalBalance ở đây                    │
   │    totalBalance chỉ trừ khi COMPLETED (ALGO-008)         │
   └─────────────────────────────────────────────────────────────┘

8. EMIT domain event
   ┌─────────────────────────────────────────────────────────────┐
   │ EMIT WithdrawalRequested({                                 │
   │     accountId: accountId,                                 │
   │     transactionId: transaction.id,                       │
   │     amount: amount,                                    │
   │     netAmount: feeBreakdown.net,                        │
   │     bankAccountNumber: bankAccountNumber                │
   │ })                                                        │
   │                                                             │
   │ // Consumers:                                            │
   │ // - ACC-001: cập nhật cash position (trừ amount)      │
   │ // - ACC-002a: refresh balance display                   │
   │ // - Notification: gửi SMS/email xác nhận               │
   │ // - Bank API: initiate bank transfer                    │
   └─────────────────────────────────────────────────────────────┘

9. RETURN kết quả
   ┌─────────────────────────────────────────────────────────────┐
   │ RETURN {                                                     │
   │     transaction: {                                          │
   │         id: transaction.id,                                 │
   │         reference: transaction.reference,                   │
   │         amount: amount,                                     │
   │         fee: feeBreakdown.fee,                             │
   │         netAmount: feeBreakdown.net,                       │
   │         status: 'PENDING',                                 │
   │         processingTime: '1-3 ngày làm việc'                │
   │     },                                                       │
   │     balanceVM: {                                            │
   │         available: newAvailable,                            │
   │         pending: newPending,                                │
   │         total: newTotal                                     │
   │     }                                                       │
   │ }                                                           │
   └─────────────────────────────────────────────────────────────┘
```

---

## Pseudocode

```
FUNCTION executeWithdrawal(request)
    // STEP 1: validate
    validation = canWithdraw(request.accountId, request.amount)
    IF NOT validation.canWithdraw THEN
        THROW WithdrawValidationException(validation.reason)
    END IF

    // STEP 2: validate bank
    bank = getBank(request.bankCode)
    IF bank = NULL THEN THROW 'Mã ngân hàng không hợp lệ' END IF
    IF LEN(request.bankAccountNumber) NOT BETWEEN 8 AND 20 THEN
        THROW 'Số tài khoản không hợp lệ'
    END IF
    IF request.bankAccountName = '' THEN
        THROW 'Tên chủ tài khoản không được trống'
    END IF

    // STEP 3: fee
    feeBreakdown = calculateWithdrawalFee(request.amount)

    // STEP 4: get before
    account = getAccount(request.accountId)

    // STEP 5: calculate new balance
    newAvailable = account.availableBalance - request.amount
    newPending = account.pendingBalance + request.amount
    newTotal = account.totalBalance  // KHÔNG ĐỔI

    // STEP 6: create transaction
    tx = {
        id: UUID(),
        accountId: request.accountId,
        type: 'WITHDRAW',
        amount: request.amount,
        fee: feeBreakdown.fee,
        netAmount: feeBreakdown.net,
        balanceBefore: account.availableBalance,
        balanceAfter: newAvailable,
        status: 'PENDING',
        ...
    }

    // STEP 7: persist
    BEGIN TRANSACTION
        INSERT transactions VALUES (tx)
        UPDATE accounts
        SET availableBalance = newAvailable,
            pendingBalance = newPending,
            todayWithdrawAmount = todayWithdrawAmount + request.amount
        WHERE id = request.accountId
    COMMIT

    // STEP 8: emit
    EMIT WithdrawalRequested({...})

    // STEP 9: return
    RETURN { transaction: tx, balanceVM: {...} }
END FUNCTION
```

---

## Balance Change Flow

```
Before withdrawal:
  availableBalance = 50.000.000
  pendingBalance   =  7.000.000
  totalBalance     = 57.000.000

After WITHDRAW 10.000.000 (PENDING):
  availableBalance = 40.000.000  (-10M)  ← trừ ngay
  pendingBalance   = 17.000.000  (+10M)  ← thêm pending
  totalBalance     = 57.000.000  (không đổi) ← chờ bank confirm

After COMPLETED (ALGO-008):
  availableBalance = 40.000.000  (không đổi)
  pendingBalance   =  7.000.000  (-10M)  ← bỏ pending
  totalBalance     = 47.000.000  (-10M)  ← trừ khỏi hệ thống
```

---

## Data Lineage

```
WithdrawRequest (input)
    ├── accountId → validate + getAccount
    ├── amount → validate + fee + balance
    ├── bankCode → validate
    ├── bankAccountNumber → transaction record
    └── bankAccountName → transaction record

FeeConfig → ALGO-003 → feeBreakdown

Account table (UPDATE)
    ├── availableBalance = -amount
    ├── pendingBalance = +amount
    └── todayWithdrawAmount = +amount

Transaction table (INSERT)
    └── Transaction record

Domain Event
    └── WithdrawalRequested

→ ExecuteWithdrawalResultVM
```

---

## Invariants

1. **availableBalance giảm ngay lập tức**: Tiền đã "đặt sang một bên" để rút
2. **totalBalance không đổi**: Tiền chưa thực sự ra khỏi hệ thống
3. **pendingBalance tăng**: Theo dõi tiền đang chờ hoàn tất
4. **Transaction atomic**: INSERT + UPDATE phải trong cùng transaction
5. **Fee deducted from account**: Fee được trừ vào tài khoản (trong amount)
6. **netAmount = amount - fee**: Là số người nhận được
