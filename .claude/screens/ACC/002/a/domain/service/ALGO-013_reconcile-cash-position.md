# ALGO-013: Reconcile Cash Position

## Metadata

| Field | Value |
|---|---|
| **Service** | CashReconciliationService |
| **Method** | reconcileCashPosition |
| **Trigger** | Cron job (hourly/daily) hoặc manual trigger |
| **Scope** | All accounts vs HOM-001 cash position |
| **Location** | `domain/service/ALGO-013_reconcile-cash-position.md` |

---

## Purpose

Đảm bảo **HOM-001 cash position** = **SUM(ACC-002 account balances)**.
Phát hiện và log discrepancy giữa 2 nguồn dữ liệu.

Đây là **critical reconciliation** vì:
- HOM-001 hiển thị tổng quan cash position
- ACC-002 quản lý tài khoản thực tế
- Cả hai phải luôn khớp nhau

---

## Algorithm

```
1. GET all active accounts
   ┌─────────────────────────────────────────────────────────────┐
   │ accounts = SELECT * FROM accounts                         │
   │ WHERE status = 'ACTIVE'                                   │
   │                                                             │
   │ Ví dụ: 150 active accounts                              │
   └─────────────────────────────────────────────────────────────┘

2. CALCULATE portfolio total from ACC-002
   ┌─────────────────────────────────────────────────────────────┐
   │ portfolioTotal = 0                                        │
   │ accountBalances = []                                      │
   │                                                             │
   │ FOR EACH account IN accounts                             │
   │     balanceVM = ALGO-002(account.id)                   │
   │     // { available, total, pending }                       │
   │                                                             │
   │     item = {                                              │
   │         accountId: account.id,                            │
   │         totalBalance: balanceVM.total,                    │
   │         availableBalance: balanceVM.available,             │
   │         pendingBalance: balanceVM.pending                │
   │     }                                                      │
   │     accountBalances.append(item)                           │
   │                                                             │
   │     portfolioTotal = portfolioTotal + balanceVM.total      │
   │ END FOR                                                   │
   │                                                             │
   │ Ví dụ:                                                 │
   │     portfolioTotal = 1.250.000.000 đ (tổng 150 accounts) │
   └─────────────────────────────────────────────────────────────┘

3. GET HOM-001 cash position
   ┌─────────────────────────────────────────────────────────────┐
   │ homCashPosition = getCashPosition(HOM-001)                  │
   │ // Lấy từ ACC-001 CashMovement aggregate                  │
   │ // hoặc từ cache/snapshot                                │
   │                                                             │
   │ Ví dụ:                                                 │
   │     homCashPosition = 1.248.000.000 đ                     │
   │     // Khớp với portfolio?                                │
   └─────────────────────────────────────────────────────────────┘

4. CHECK reconciliation
   ┌─────────────────────────────────────────────────────────────┐
   │ discrepancy = portfolioTotal - homCashPosition            │
   │ isReconciled = (discrepancy = 0)                         │
   │                                                             │
   │ Ví dụ:                                                 │
   │     portfolioTotal   = 1.250.000.000                      │
   │     homCashPosition = 1.248.000.000                       │
   │     ─────────────────────────────────                     │
   │     discrepancy      = 2.000.000                         │
   │     isReconciled    = false  ← ⚠️ BREACH!                │
   └─────────────────────────────────────────────────────────────┘

5. IF discrepancy exists → EMIT breach event
   ┌─────────────────────────────────────────────────────────────┐
   │ IF isReconciled = false THEN                             │
   │     EMIT ReconciliationBreachDetected({                │
   │         portfolioTotal: portfolioTotal,                │
   │         homCashPosition: homCashPosition,              │
   │         discrepancy: discrepancy,                      │
   │         severity: classifySeverity(discrepancy),         │
   │         accountBalances: accountBalances,               │
   │         detectedAt: NOW()                               │
   │     })                                                  │
   │ END IF                                                 │
   └─────────────────────────────────────────────────────────────┘

6. LOG for audit
   ┌─────────────────────────────────────────────────────────────┐
   │ LOG {                                                    │
   │     level: isReconciled ? 'INFO' : 'ERROR',            │
   │     event: 'CashPositionReconciliation',               │
   │     portfolioTotal: portfolioTotal,                    │
   │     homCashPosition: homCashPosition,                  │
   │     discrepancy: discrepancy,                          │
   │     accountCount: LEN(accounts),                      │
   │     timestamp: NOW()                                    │
   │ }                                                       │
   └─────────────────────────────────────────────────────────────┘

7. RETURN reconciliation status
   ┌─────────────────────────────────────────────────────────────┐
   │ RETURN {                                                     │
   │     isReconciled: isReconciled,                          │
   │     portfolioTotal: portfolioTotal,                      │
   │     homCashPosition: homCashPosition,                    │
   │     discrepancy: discrepancy,                            │
   │     severity: isReconciled ? 'NONE' : classifySeverity(),│
   │     accountBalances: accountBalances,                    │
   │     nextCheckAt: NOW() + interval                        │
   │ }                                                         │
   └─────────────────────────────────────────────────────────────┘
```

---

## Pseudocode

```
FUNCTION reconcileCashPosition()
    // STEP 1
    accounts = DB.query("SELECT id FROM accounts WHERE status = 'ACTIVE'")

    // STEP 2
    portfolioTotal = 0
    accountBalances = []

    FOR account IN accounts
        balanceVM = calculateAvailableBalance(account.id)
        item = {
            accountId: account.id,
            totalBalance: balanceVM.total,
            availableBalance: balanceVM.available,
            pendingBalance: balanceVM.pending
        }
        accountBalances.append(item)
        portfolioTotal = portfolioTotal + balanceVM.total
    END FOR

    // STEP 3
    homCashPosition = CACHE.get('HOM001_cashPosition')
                     OR RECALCULATE_HOM001()

    // STEP 4
    discrepancy = portfolioTotal - homCashPosition
    isReconciled = (discrepancy = 0)

    // STEP 5
    IF NOT isReconciled THEN
        EMIT ReconciliationBreachDetected({
            portfolioTotal, homCashPosition, discrepancy,
            severity: classifySeverity(discrepancy)
        })
    END IF

    // STEP 6
    LOG(level: isReconciled ? 'INFO' : 'ERROR', ...)

    // STEP 7
    RETURN { isReconciled, portfolioTotal, homCashPosition, discrepancy }
END FUNCTION
```

---

## Severity Classification

```
┌─────────────────────────────────────────────────────────────┐
│ classifySeverity(discrepancy)                             │
│                                                             │
│ absDiscrepancy = ABS(discrepancy)                         │
│                                                             │
│ IF absDiscrepancy = 0 THEN                               │
│     RETURN 'NONE'                                          │
│ END IF                                                     │
│                                                             │
│ IF absDiscrepancy <= 10.000 THEN                          │
│     RETURN 'LOW'      // Rounding error?                  │
│ END IF                                                     │
│                                                             │
│ IF absDiscrepancy <= 100.000 THEN                         │
│     RETURN 'MEDIUM'  // Cần investigate                  │
│ END IF                                                     │
│                                                             │
│ IF absDiscrepancy <= 1.000.000 THEN                       │
│     RETURN 'HIGH'     // Alert immediately               │
│ END IF                                                     │
│                                                             │
│ RETURN 'CRITICAL'   // > 1M → paging on-call             │
└─────────────────────────────────────────────────────────────┘
```

---

## Reconciliation Flow

```
                    ┌─────────────────────────────────────┐
                    │  Reconciliation Check (Hourly)      │
                    └──────────────────┬──────────────────┘
                                       │
                    ┌──────────────────▼──────────────────┐
                    │  STEP 1-2: SUM all ACC-002 accounts │
                    │  portfolioTotal = 1.250.000.000      │
                    └──────────────────┬──────────────────┘
                                       │
                    ┌──────────────────▼──────────────────┐
                    │  STEP 3: GET HOM-001 cash position  │
                    │  homCashPosition = 1.250.000.000    │
                    └──────────────────┬──────────────────┘
                                       │
                    ┌──────────────────▼──────────────────┐
                    │  STEP 4: Compare                    │
                    │  discrepancy = 0                    │
                    └──────────────────┬──────────────────┘
                                       │
                        ┌──────────────┴──────────────┐
                        │                             │
                    ┌───▼───┐                  ┌─────▼─────┐
                    │ MATCH │                  │  BREACH   │
                    │ is OK │                  │           │
                    └───────┘                  │ → ALERT   │
                                              └───────────┘
```

---

## Trigger Configuration

```
┌─────────────────────────────────────────────────────────────┐
│ RECONCILIATION SCHEDULE:                                  │
│                                                             │
│ Option 1: Hourly (recommended for financial app)          │
│     cron: 0 * * * *    // 00:00, 01:00, 02:00...        │
│                                                             │
│ Option 2: After major transactions                         │
│     - Sau mỗi DepositCompleted event                      │
│     - Sau mỗi WithdrawalCompleted event                   │
│     - Sau mỗi WithdrawalFailed event                      │
│                                                             │
│ Option 3: On-demand (manual)                              │
│     - Admin trigger từ dashboard                         │
│     - User trigger khi thấy sai số                       │
└─────────────────────────────────────────────────────────────┘
```

---

## Edge Cases

| Case | Behavior |
|---|---|
| portfolioTotal = homCashPosition | isReconciled = true |
| discrepancy = 0 (đúng) | Log INFO, no alert |
| discrepancy = 100 đ (nhỏ) | Severity = LOW, warn |
| discrepancy = 50.000 đ | Severity = MEDIUM, alert |
| discrepancy = 500.000 đ | Severity = HIGH, alert + notify |
| discrepancy > 1.000.000 đ | Severity = CRITICAL, page on-call |
| ACC-002 không có accounts | portfolioTotal = 0 |
| HOM-001 không có cash position | homCashPosition = 0 |

---

## Data Lineage

```
Account table (ACC-002)
    └── id → calculateAvailableBalance → totalBalance

Transaction table (ACC-002)
    └── COMPLETED → ALGO-001 → totalBalance

ACC-002 aggregate
    └── SUM(totalBalance) → portfolioTotal

HOM-001 / ACC-001
    └── CashMovement aggregate → homCashPosition

ReconciliationVM
    ├── isReconciled = (portfolioTotal = homCashPosition)
    ├── discrepancy = portfolioTotal - homCashPosition
    └── severity = classifySeverity(discrepancy)
```

---

## Invariants

1. **portfolioTotal = SUM(all account.totalBalance)**: Không có ngoại lệ
2. **isReconciled OR breach detected**: Mọi discrepancy phải được ghi log
3. **severity classification**: Mỗi mức độ có action riêng
4. **Hourly check**: Không nên check quá thưa (financial data)
5. **Audit trail**: Mọi reconciliation đều phải log
