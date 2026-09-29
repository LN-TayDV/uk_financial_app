# ALGO-004: Validate Deposit (Can Deposit)

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | canDeposit / validateDeposit |
| **Input** | accountId: string, amount: number, reference?: string |
| **Output** | ValidationResultVM |
| **Depends on** | Account table, Transaction table |
| **Location** | `domain/service/ALGO-004_validate-deposit.md` |

---

## Purpose

Kiểm tra xem có thể nạp số tiền X vào tài khoản hay không.
Trả về true/false kèm lý do nếu fail.

---

## Algorithm

```
1. GET account
   ┌─────────────────────────────────────────────────────────────┐
   │ account = getAccount(accountId)                              │
   │ Lấy: status, dailyDepositLimit, todayDepositAmount         │
   └─────────────────────────────────────────────────────────────┘

2. CHECK account status
   ┌─────────────────────────────────────────────────────────────┐
   │ IF account.status = 'FROZEN' THEN                         │
   │     RETURN { canDeposit: false, reason: 'Tài khoản bị     │
   │               khóa' }                                      │
   │ END IF                                                     │
   │                                                             │
   │ IF account.status = 'CLOSED' THEN                          │
   │     RETURN { canDeposit: false, reason: 'Tài khoản đã     │
   │               đóng' }                                      │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

3. CHECK amount validity
   ┌─────────────────────────────────────────────────────────────┐
   │ IF amount <= 0 THEN                                       │
   │     RETURN { canDeposit: false, reason: 'Số tiền phải   │
   │               lớn hơn 0' }                                │
   │ END IF                                                     │
   │                                                             │
   │ IF amount > 1.000.000.000 THEN  // 1 tỷ max per tx     │
   │     RETURN { canDeposit: false, reason: 'Số tiền vượt   │
   │               giới hạn hệ thống (1 tỷ)' }               │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

4. CHECK daily limit
   ┌─────────────────────────────────────────────────────────────┐
   │ remainingLimit =                                            │
   │     account.dailyDepositLimit                                │
   │     - account.todayDepositAmount                            │
   │                                                             │
   │ Ví dụ:                                                     │
   │     dailyDepositLimit     = 500.000.000                  │
   │     todayDepositAmount    = 200.000.000                  │
   │     ─────────────────────────────────                     │
   │     remainingLimit       = 300.000.000                  │
   │                                                             │
   │ IF amount > remainingLimit THEN                            │
   │     RETURN {                                                │
   │         canDeposit: false,                                 │
   │         reason: 'Vượt hạn mức nạp trong ngày',         │
   │         remainingLimit: remainingLimit,                    │
   │         shortfall: amount - remainingLimit                  │
   │     }                                                       │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘

5. CHECK duplicate reference (if provided)
   ┌─────────────────────────────────────────────────────────────┐
   │ IF referenceProvided = true AND reference IS NOT NULL THEN  │
   │     IF EXISTS transaction WHERE reference = :reference THEN │
   │         RETURN { canDeposit: false, reason: 'Mã tham     │
   │                   chiếu đã tồn tại' }                      │
   │     END IF                                                  │
   │ END IF                                                      │
   └─────────────────────────────────────────────────────────────┘

6. PASS
   ┌─────────────────────────────────────────────────────────────┐
   │ RETURN {                                                    │
   │     canDeposit: true,                                       │
   │     remainingLimit: remainingLimit - amount                 │
   │ }                                                           │
   └─────────────────────────────────────────────────────────────┘
```

---

## Pseudocode

```
FUNCTION canDeposit(accountId, amount, reference = NULL)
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
    IF amount > 1_000_000_000 THEN
        RETURN fail('Số tiền vượt giới hạn hệ thống (1 tỷ)')
    END IF

    // STEP 4: daily limit check
    remaining = account.dailyDepositLimit - account.todayDepositAmount
    IF amount > remaining THEN
        RETURN {
            canDeposit: false,
            reason: 'Vượt hạn mức nạp trong ngày',
            remainingLimit: remaining,
            shortfall: amount - remaining
        }
    END IF

    // STEP 5: duplicate reference
    IF reference IS NOT NULL THEN
        IF DB.exists("SELECT 1 FROM transactions WHERE reference = :ref", {ref: reference}) THEN
            RETURN fail('Mã tham chiếu đã tồn tại')
        END IF
    END IF

    // STEP 6: pass
    RETURN {
        canDeposit: true,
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
| Max per transaction | amount ≤ 1.000.000.000 | Vượt giới hạn hệ thống |
| Daily limit | amount ≤ remainingLimit | Vượt hạn mức nạp trong ngày |
| Unique reference | reference NOT EXISTS | Mã tham chiếu đã tồn tại |

---

## Edge Cases

| Case | Behavior |
|---|---|
| amount = 0 | FAIL: "Số tiền phải lớn hơn 0" |
| amount = 1.000.000.001 | FAIL: "Vượt giới hạn hệ thống" |
| remainingLimit = 0 | FAIL: "Vượt hạn mức nạp trong ngày" |
| duplicate reference | FAIL: "Mã tham chiếu đã tồn tại" |
| account FROZEN | FAIL: "Tài khoản bị khóa" |

---

## Example

```
Input: accountId='acc-001', amount=100.000.000

Account:
  status = ACTIVE
  dailyDepositLimit = 500.000.000
  todayDepositAmount = 200.000.000

remainingLimit = 500.000.000 - 200.000.000 = 300.000.000

amount (100M) <= remainingLimit (300M) → PASS

Output:
  {
    canDeposit: true,
    remainingLimit: 200.000.000
  }
```

---

## Data Lineage

```
Account table
    ├── status → FROZEN/CLOSED check
    ├── dailyDepositLimit → limit calculation
    └── todayDepositAmount → remaining = limit - used

Transaction table
    └── reference → duplicate check

ValidationResultVM
    ├── canDeposit: boolean
    ├── reason?: string
    ├── remainingLimit?: number
    └── shortfall?: number
```

---

## Invariants

1. **Check order**: Status → Amount → Limit → Reference (fail early)
2. **RemainingLimit >= 0**: luôn dương hoặc 0
3. **Fail nếu status không phải ACTIVE**
4. **Reference check là optional**: chỉ check nếu được cung cấp
