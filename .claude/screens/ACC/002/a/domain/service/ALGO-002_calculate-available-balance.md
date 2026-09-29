# ALGO-002: Calculate Available Balance

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | calculateAvailableBalance |
| **Input** | accountId: string |
| **Output** | AvailableBalanceVM |
| **Depends on** | ALGO-001, Transaction table |
| **Location** | `domain/service/ALGO-002_calculate-available-balance.md` |

---

## Purpose

Tính số dư khả dụng — số tiền có thể rút NGAY LẬP TỨC.
Số dư khả dụng = Tổng số dư - Số tiền đang chờ rút (pending outflow).

---

## Algorithm

```
1. GET totalBalance
   ┌─────────────────────────────────────────────────────────────┐
   │ totalBalance = ALGO-001(accountId).total                   │
   │ (tổng từ tất cả COMPLETED transactions)                  │
   └─────────────────────────────────────────────────────────────┘

2. QUERY pending outflows
   ┌─────────────────────────────────────────────────────────────┐
   │ pendingOutflow = SUM(amount) FROM transactions             │
   │ WHERE accountId = :accountId                              │
   │ AND status IN ('PENDING', 'PROCESSING')                  │
   │ AND type IN ('WITHDRAW', 'TRADE', 'FEE')                 │
   │                                                             │
   │ RATIONALE:                                                 │
   │ - DEPOSIT PENDING: tiền đang vào → vẫn rút được        │
   │ - WITHDRAW PENDING: tiền đang ra → KHÔNG rút được       │
   │ - Chỉ tính OUTFFLOW pending                               │
   └─────────────────────────────────────────────────────────────┘

3. CALCULATE availableBalance
   ┌─────────────────────────────────────────────────────────────┐
   │ availableBalance = totalBalance - pendingOutflow           │
   │                                                             │
   │ Ví dụ:                                                     │
   │   totalBalance   = 50.000.000                            │
   │   pendingOutflow =  7.000.000  (Withdraw PENDING 5M+2M) │
   │   ─────────────────────────────────                       │
   │   availableBalance = 43.000.000                          │
   │   → Rút được tối đa 43M                                  │
   └─────────────────────────────────────────────────────────────┘

4. ACCOUNT TYPE CHECK
   ┌─────────────────────────────────────────────────────────────┐
   │ IF account.type = 'MARGIN' THEN                          │
   │     // Margin: có thể rút âm đến margin limit           │
   │     marginUsed = getMarginUsed(accountId)                  │
   │     availableBalance = totalBalance - marginUsed          │
   │ END IF                                                    │
   │                                                             │
   │ IF account.type = 'RETIREMENT' THEN                      │
   │     // Retirement: có thể có early withdrawal penalty     │
   │     penalty = calculateEarlyWithdrawalPenalty(amount)     │
   │     availableBalance = totalBalance - penalty             │
   │ END IF                                                    │
   └─────────────────────────────────────────────────────────────┘

5. RETURN AvailableBalanceVM {
       available: availableBalance,
       total: totalBalance,
       pending: pendingOutflow
     }
```

---

## Pseudocode

```
FUNCTION calculateAvailableBalance(accountId)
    // STEP 1: lấy total từ COMPLETED transactions
    balanceVM = calculateTotalBalance(accountId)
    totalBalance = balanceVM.total

    // STEP 2: tính pending outflow
    pendingOutflow = DB.queryScalar("""
        SELECT SUM(amount)
        FROM transactions
        WHERE accountId = :accountId
        AND status IN ('PENDING', 'PROCESSING')
        AND type IN ('WITHDRAW', 'TRADE', 'FEE')
    """) OR 0

    // STEP 3: available = total - pending
    availableBalance = totalBalance - pendingOutflow

    // STEP 4: account type adjustment
    account = getAccount(accountId)
    IF account.type = 'MARGIN' THEN
        marginUsed = getMarginUsed(accountId)
        availableBalance = totalBalance - marginUsed
    END IF

    // STEP 5: return
    RETURN {
        available: availableBalance,
        total: totalBalance,
        pending: pendingOutflow
    }
END FUNCTION
```

---

## Edge Cases

| Case | Behavior |
|---|---|
| Không có pending nào | availableBalance = totalBalance |
| totalBalance = 0, có pending | availableBalance âm (không rút được) |
| totalBalance = 7M, pending = 10M | availableBalance = -3M (overdraft) |
| MARGIN account | available có thể âm đến margin limit |
| RETIREMENT account | Có early withdrawal penalty |

---

## Example

```
Input: accountId = 'acc-001'

STEP 1: totalBalance = 50.000.000  (từ ALGO-001)

STEP 2: pending outflows
  WITHDRAW PENDING  5.000.000 → +5.000.000
  WITHDRAW PENDING  2.000.000 → +2.000.000
  ─────────────────────────────────────────────
  pendingOutflow     = 7.000.000

STEP 3: availableBalance
  availableBalance = 50.000.000 - 7.000.000 = 43.000.000

Output:
  {
    available: 43.000.000,
    total: 50.000.000,
    pending: 7.000.000
  }

Ngữ nghĩa:
- Tổng cộng trong TK: 50M
- Đang chờ rút: 7M
- Rút được ngay: 43M
```

---

## Data Lineage

```
Transaction table (COMPLETED)
    │
    └── ALGO-001 → totalBalance

Transaction table (PENDING/PROCESSING, WITHDRAW/TRADE/FEE)
    │
    └── pendingOutflow

Account table
    │
    └── account.type → MARGIN/RETIREMENT adjustment

AvailableBalanceVM
    ├── available = totalBalance - pendingOutflow
    ├── total = totalBalance
    └── pending = pendingOutflow
```

---

## Invariants

1. **availableBalance <= totalBalance**: Luôn luôn đúng
2. **availableBalance >= 0 cho CASH account**: CASH/PRIMARY không âm (trừ khi overdraft)
3. **pendingOutflow >= 0**: Số dương
4. **Chỉ OUTFLOW pending**: DEPOSIT PENDING không ảnh hưởng available
5. **MARGIN**: available có thể âm đến -marginLimit
