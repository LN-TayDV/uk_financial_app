# ALGO-006: Validate Withdrawal (Can Withdraw)

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | canWithdraw / validateWithdrawal |
| **Input** | accountId: string, amount: number |
| **Output** | ValidationResultVM |
| **Depends on** | Account table, Transaction table |
| **Location** | `domain/service/ALGO-006_validate-withdrawal.md` |

---

## Purpose

Kiểm tra xem có thể rút số tiền X từ tài khoản hay không.
Trả về true/false kèm lý do nếu fail.

⚠️ CRITICAL: Dùng availableBalance (không phải totalBalance).

---

## Algorithm

```
1. GET account
   ┌─────────────────────────────────────────────────────────────┐
   │ account = getAccount(accountId)                              │
   │ Lấy:                                                      │
   │     - status                                             │
   │     - availableBalance  ← DÙNG CÁI NÀY (quan trọng!)    │
   │     - totalBalance                                        │
   │     - dailyWithdrawLimit                                  │
   │     - todayWithdrawAmount                                │
   └─────────────────────────────────────────────────────────────┘

2. CHECK account status
   ┌─────────────────────────────────────────────────────────────┐
   │ IF account.status = 'FROZEN' THEN                         │
   │     RETURN { canWithdraw: false, reason: 'Tài khoản bị  │
   │               khóa' }                                     │
   │ END IF                                                     │
   │                                                             │
   │ IF account.status = 'CLOSED' THEN                          │
   │     RETURN { canWithdraw: false, reason: 'Tài khoản đã  │
   │               đóng' }                                     │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

3. CHECK amount validity
   ┌─────────────────────────────────────────────────────────────┐
   │ IF amount <= 0 THEN                                       │
   │     RETURN { canWithdraw: false, reason: 'Số tiền phải │
   │               lớn hơn 0' }                               │
   │ END IF                                                     │
   │                                                             │
   │ IF amount < MIN_WITHDRAW THEN  // 100.000              │
   │     RETURN { canWithdraw: false, reason: 'Số tiền rút  │
   │               tối thiểu là 100.000 đ' }                 │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

4. CHECK sufficient balance (DÙNG availableBalance)
   ┌─────────────────────────────────────────────────────────────┐
   │ ⚠️ QUAN TRỌNG: Dùng availableBalance KHÔNG totalBalance│
   │                                                             │
   │ Ví dụ sai:                                               │
   │     totalBalance = 50M                                    │
   │     pendingWithdraw = 7M (đang chờ rút)                 │
   │     available = 43M                                       │
   │     → Muốn rút 45M → FAIL (vì chỉ rút được 43M)       │
   │                                                             │
   │ IF amount > account.availableBalance THEN                   │
   │     RETURN {                                                │
   │         canWithdraw: false,                               │
   │         reason: 'Số dư khả dụng không đủ',             │
   │         availableBalance: account.availableBalance,        │
   │         shortfall: amount - account.availableBalance       │
   │     }                                                      │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

5. CHECK daily limit
   ┌─────────────────────────────────────────────────────────────┐
   │ remainingLimit =                                              │
   │     account.dailyWithdrawLimit                              │
   │     - account.todayWithdrawAmount                          │
   │                                                             │
   │ Ví dụ:                                                     │
   │     dailyLimit      = 200.000.000                        │
   │     todayUsed       =  50.000.000                        │
   │     ─────────────────────────────                         │
   │     remainingLimit  = 150.000.000                        │
   │                                                             │
   │ IF amount > remainingLimit THEN                            │
   │     RETURN {                                                │
   │         canWithdraw: false,                               │
   │         reason: 'Vượt hạn mức rút trong ngày',         │
   │         remainingLimit: remainingLimit,                   │
   │         shortfall: amount - remainingLimit                  │
   │     }                                                      │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

6. PASS
   ┌─────────────────────────────────────────────────────────────┐
   │ RETURN {                                                     │
   │     canWithdraw: true,                                      │
   │     availableBalance: account.availableBalance - amount,    │
   │     remainingLimit: remainingLimit - amount                  │
   │ }                                                          │
   └─────────────────────────────────────────────────────────────┘
```

---

## Pseudocode

```
FUNCTION canWithdraw(accountId, amount)
    // STEP 1
    account = DB.getAccount(accountId)

    // STEP 2: status check
    IF account.status = 'FROZEN' THEN
        RETURN fail('Tài khoản bị khóa')
    END IF
    IF account.status = 'CLOSED' THEN
        RETURN fail('Tài khoản đã đóng')
    END IF

    // STEP 3: amount check
    IF amount <= 0 THEN
        RETURN fail('Số tiền phải lớn hơn 0')
    END IF
    IF amount < 100_000 THEN  // MIN_WITHDRAW
        RETURN fail('Số tiền rút tối thiểu là 100.000 đ')
    END IF

    // STEP 4: sufficient balance
    // ⚠️ DÙNG availableBalance KHÔNG totalBalance
    IF amount > account.availableBalance THEN
        RETURN {
            canWithdraw: false,
            reason: 'Số dư khả dụng không đủ',
            availableBalance: account.availableBalance,
            shortfall: amount - account.availableBalance
        }
    END IF

    // STEP 5: daily limit check
    remaining = account.dailyWithdrawLimit - account.todayWithdrawAmount
    IF amount > remaining THEN
        RETURN {
            canWithdraw: false,
            reason: 'Vượt hạn mức rút trong ngày',
            remainingLimit: remaining,
            shortfall: amount - remaining
        }
    END IF

    // STEP 6: pass
    RETURN {
        canWithdraw: true,
        availableBalance: account.availableBalance - amount,
        remainingLimit: remaining - amount
    }
END FUNCTION
```

---

## Validation Rules Summary

| Rule | Condition | Error Message |
|---|---|---|
| Account not frozen | status ≠ FROZEN | Tài khoản bị khóa |
| Account not closed | status ≠ CLOSED | Tài khoản đã đóng |
| Amount positive | amount > 0 | Số tiền phải lớn hơn 0 |
| Min withdrawal | amount ≥ 100.000 | Số tiền rút tối thiểu là 100.000 đ |
| Sufficient available | amount ≤ availableBalance | Số dư khả dụng không đủ |
| Daily limit | amount ≤ remainingLimit | Vượt hạn mức rút trong ngày |

---

## Edge Cases

| Case | Behavior |
|---|---|
| totalBalance = 50M, availableBalance = 43M, rút 45M | FAIL: "Số dư khả dụng không đủ", shortfall = 2M |
| totalBalance = 50M, availableBalance = 43M, rút 43M | PASS: availableBalance sau = 0 |
| pendingWithdraw = 7M, rút 8M | FAIL: available = 43M, shortfall = 0 |

---

## Example

```
Input: accountId='acc-001', amount=10.000.000

Account:
  status = ACTIVE
  availableBalance = 43.000.000  (50M total, 7M pending)
  totalBalance = 50.000.000
  dailyWithdrawLimit = 200.000.000
  todayWithdrawAmount = 50.000.000

STEP 4: amount (10M) <= availableBalance (43M) → PASS
STEP 5: amount (10M) <= remainingLimit (150M) → PASS

Output:
  {
    canWithdraw: true,
    availableBalance: 33.000.000,
    remainingLimit: 140.000.000
  }
```

---

## Data Lineage

```
Account table
    ├── status → FROZEN/CLOSED check
    ├── availableBalance → sufficient balance check (⚠️)
    ├── dailyWithdrawLimit → limit calculation
    └── todayWithdrawAmount → remaining = limit - used

Transaction table (pending withdrawals)
    └── accounted in availableBalance via ALGO-002

ValidationResultVM
    ├── canWithdraw: boolean
    ├── reason?: string
    ├── availableBalance?: number
    ├── shortfall?: number
    └── remainingLimit?: number
```

---

## Invariants

1. **availableBalance <= totalBalance**: Luôn luôn đúng
2. **Check availableBalance, NOT totalBalance**: pending withdrawals đã trừ rồi
3. **Fail early**: Status → Amount → Balance → Limit
4. **MARGIN account**: availableBalance có thể âm (overdraft allowed)
