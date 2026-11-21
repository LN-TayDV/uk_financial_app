# ALGO-001: Calculate Total Balance

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | calculateTotalBalance |
| **Input** | accountId: string |
| **Output** | TotalBalanceVM |
| **Depends on** | Transaction table |
| **Location** | `domain/service/ALGO-001_calculate-total-balance.md` |

---

## Purpose

Tính tổng số dư tài khoản từ lịch sử giao dịch đã hoàn tất (COMPLETED).
Chỉ tính COMPLETED vì:
- PENDING: tiền chưa vào tài khoản
- FAILED/CANCELLED: giao dịch không thành
- PROCESSING: đang xử lý, chưa final

---

## Algorithm

```
1. QUERY transactions
   ┌─────────────────────────────────────────────────────────────┐
   │ SELECT * FROM transactions                                   │
   │ WHERE accountId = :accountId                                 │
   │ AND status = 'COMPLETED'                                    │
   │ ORDER BY completedAt ASC                                     │
   └─────────────────────────────────────────────────────────────┘

2. INITIALIZE accumulator
   totalInflow   = DECIMAL(0)   // tổng tiền vào
   totalOutflow  = DECIMAL(0)   // tổng tiền ra

3. FOR EACH transaction IN result
   ┌─────────────────────────────────────────────────────────────┐
   │ IF transaction.type IN (                                    │
   │     'DEPOSIT', 'DIVIDEND', 'INTEREST', 'INFLOW'            │
   │ ) THEN                                                     │
   │     totalInflow = totalInflow + transaction.amount          │
   │ END IF                                                     │
   │                                                             │
   │ IF transaction.type IN (                                    │
   │     'WITHDRAW', 'TRADE', 'FEE', 'OUTFLOW'                  │
   │ ) THEN                                                     │
   │     // Dùng netAmount KHÔNG phải amount                   │
   │     // Ví dụ: WITHDRAW 10M, fee 10K                       │
   │     //   - amount = 10.000.000 (số gửi đi)               │
   │     //   - netAmount = 9.990.000 (thực nhận)              │
   │     //   - Ra khỏi TK = netAmount                         │
   │     totalOutflow = totalOutflow + transaction.netAmount      │
   │ END IF                                                     │
   └─────────────────────────────────────────────────────────────┘
   END FOR

4. CALCULATE
   totalBalance = totalInflow - totalOutflow

5. RETURN TotalBalanceVM {
       total: totalBalance,
       inflow: totalInflow,
       outflow: totalOutflow,
       transactionCount: COUNT(result)
     }
```

---

## Pseudocode

```
FUNCTION calculateTotalBalance(accountId)
    transactions = DB.query("""
        SELECT * FROM transactions
        WHERE accountId = :accountId
        AND status = 'COMPLETED'
        ORDER BY completedAt ASC
    """)

    totalInflow  = 0
    totalOutflow = 0

    FOR tx IN transactions
        IF tx.type IN ('DEPOSIT', 'DIVIDEND', 'INTEREST', 'INFLOW') THEN
            totalInflow = totalInflow + tx.amount
        END IF

        IF tx.type IN ('WITHDRAW', 'TRADE', 'FEE', 'OUTFLOW') THEN
            // netAmount = số thực ra khỏi TK
            totalOutflow = totalOutflow + tx.netAmount
        END IF
    END FOR

    RETURN {
        total: totalInflow - totalOutflow,
        inflow: totalInflow,
        outflow: totalOutflow,
        transactionCount: LEN(transactions)
    }
END FUNCTION
```

---

## Edge Cases

| Case | Behavior |
|---|---|
| Không có transaction nào | totalBalance = 0 |
| Tất cả FAILED/CANCELLED | totalBalance = 0 (không query được FAILED vì WHERE status='COMPLETED') |
| Account âm (totalBalance < 0) | OK — xảy ra với MARGIN account (vay margin) |
| Currency khác nhau | Phải quy đổi về cùng currency trước khi SUM |
| Precision | Dùng DECIMAL(18,2) hoặc DECIMAL(18,4) — KHÔNG dùng FLOAT |

---

## Example

```
Input: accountId = 'acc-001'

Transactions (COMPLETED only):
  DEPOSIT   10.000.000  netAmount = 10.000.000  → inflow
  DIVIDEND   2.000.000  netAmount =  2.000.000  → inflow
  INTEREST     500.000  netAmount =    500.000  → inflow
  WITHDRAW  10.000.000  netAmount =  9.990.000  → outflow
  TRADE      5.000.000  netAmount =  5.000.000  → outflow

totalInflow  = 10.000.000 + 2.000.000 + 500.000 = 12.500.000
totalOutflow = 9.990.000 + 5.000.000 = 14.990.000
totalBalance = 12.500.000 - 14.990.000 = -2.490.000

Output:
  {
    total: -2.490.000,
    inflow: 12.500.000,
    outflow: 14.990.000,
    transactionCount: 5
  }
```

---

## Data Lineage

```
Transaction table
    │
    ├── SELECT: accountId, type, amount, netAmount, status, completedAt
    │
    ├── WHERE: status = 'COMPLETED' (INVARIANT)
    │
    └── OUTPUT → TotalBalanceVM.total (→ Account.availableBalance)
```

---

## Invariants

1. **Chỉ COMPLETED**: Mọi transaction không ở trạng thái COMPLETED không được tính vào balance
2. **Dùng netAmount cho outflow**: Fee không trừ thêm — netAmount là số thực ra khỏi TK
3. **Precision**: Số dư dùng DECIMAL, không FLOAT để tránh precision loss
4. **Non-negative cho CASH account**: CASH/PRIMARY account không được âm. MARGIN có thể âm.
