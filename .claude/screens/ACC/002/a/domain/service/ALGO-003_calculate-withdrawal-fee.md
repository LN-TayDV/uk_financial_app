# ALGO-003: Calculate Withdrawal Fee

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | calculateWithdrawalFee |
| **Input** | amount: number |
| **Output** | FeeBreakdownVM |
| **Depends on** | Fee config (rate, min, max) |
| **Location** | `domain/service/ALGO-003_calculate-withdrawal-fee.md` |

---

## Purpose

Tính phí rút tiền theo công thức:
- **Fee rate**: 0.1% (0.001)
- **Min fee**: 10.000 đ
- **Max fee**: 50.000 đ

Fee = MAX(minFee, MIN(maxFee, amount × rate))

---

## Algorithm

```
1. GET fee config
   ┌─────────────────────────────────────────────────────────────┐
   │ feeRate = getConfig('withdrawal_fee_rate')    // 0.001   │
   │ minFee  = getConfig('withdrawal_min_fee')     // 10.000  │
   │ maxFee  = getConfig('withdrawal_max_fee')     // 50.000  │
   └─────────────────────────────────────────────────────────────┘

2. CALCULATE rawFee
   ┌─────────────────────────────────────────────────────────────┐
   │ rawFee = amount × feeRate                                    │
   │                                                         │
   │ Ví dụ:                                                   │
   │   amount = 100.000    → rawFee = 100                   │
   │   amount = 1.000.000  → rawFee = 1.000                 │
   │   amount = 10.000.000 → rawFee = 10.000               │
   │   amount = 50.000.000 → rawFee = 50.000               │
   │   amount = 100.000.000→ rawFee = 100.000              │
   └─────────────────────────────────────────────────────────────┘

3. APPLY min/max cap
   ┌─────────────────────────────────────────────────────────────┐
   │ fee = MAX(minFee, MIN(maxFee, rawFee))                     │
   │                                                         │
   │ Ví dụ:                                                   │
   │   amount=100.000  rawFee=100   cap→ MAX(10K, 100)=10K  │
   │   amount=1M      rawFee=1.000  cap→ MAX(10K, 1K)=10K   │
   │   amount=10M      rawFee=10K    cap→ MAX(10K, 10K)=10K │
   │   amount=30M      rawFee=30K    cap→ MAX(10K, 30K)=30K │
   │   amount=50M      rawFee=50K    cap→ MAX(10K, 50K)=50K │
   │   amount=100M     rawFee=100K   cap→ MAX(10K, 50K)=50K │
   │   amount=500M     rawFee=500K   cap→ MAX(10K, 50K)=50K │
   └─────────────────────────────────────────────────────────────┘

4. CALCULATE netAmount
   ┌─────────────────────────────────────────────────────────────┐
   │ netAmount = amount - fee                                    │
   │                                                         │
   │ ⚠️ CRITICAL: netAmount là số NGƯỜI NHẬN ĐƯỢC          │
   │    KHÔNG phải số trừ khỏi tài khoản                   │
   │    Số trừ khỏi TK = amount (bao gồm fee)               │
   └─────────────────────────────────────────────────────────────┘

5. TRACK flags
   ┌─────────────────────────────────────────────────────────────┐
   │ minApplied = (rawFee < minFee)     // raw < 10K           │
   │ maxApplied = (rawFee > maxFee)    // raw > 50K           │
   │ rateApplied = feeRate              // 0.001               │
   └─────────────────────────────────────────────────────────────┘

6. RETURN FeeBreakdownVM {
       gross: amount,
       fee: fee,
       net: netAmount,
       rate: feeRate,
       minApplied: boolean,
       maxApplied: boolean
     }
```

---

## Pseudocode

```
FUNCTION calculateWithdrawalFee(amount)
    // STEP 1: lấy config
    feeRate = CONFIG.withdrawal_fee_rate   // 0.001
    minFee  = CONFIG.withdrawal_min_fee    // 10.000
    maxFee  = CONFIG.withdrawal_max_fee    // 50.000

    // STEP 2: tính raw fee
    rawFee = amount * feeRate

    // STEP 3: áp cap
    fee = MAX(minFee, MIN(maxFee, rawFee))

    // STEP 4: tính net
    netAmount = amount - fee

    // STEP 5: flags
    minApplied = (rawFee < minFee)
    maxApplied = (rawFee > maxFee)

    // STEP 6: return
    RETURN {
        gross: amount,
        fee: fee,
        net: netAmount,
        rate: feeRate,
        minApplied: minApplied,
        maxApplied: maxApplied
    }
END FUNCTION
```

---

## Reference Table

| Amount | Raw Fee | Fee (sau cap) | Net Amount | Flag |
|---|---|---|---|---|
| 100.000 | 100 | 10.000 | 90.000 | MIN |
| 500.000 | 500 | 10.000 | 490.000 | MIN |
| 1.000.000 | 1.000 | 10.000 | 990.000 | MIN |
| 5.000.000 | 5.000 | 10.000 | 4.990.000 | MIN |
| 10.000.000 | 10.000 | 10.000 | 9.990.000 | — |
| 30.000.000 | 30.000 | 30.000 | 29.970.000 | — |
| 50.000.000 | 50.000 | 50.000 | 49.950.000 | — |
| 100.000.000 | 100.000 | 50.000 | 99.950.000 | MAX |
| 500.000.000 | 500.000 | 50.000 | 499.950.000 | MAX |

---

## Edge Cases

| Case | Behavior |
|---|---|
| amount = 0 | fee = 0, netAmount = 0 |
| amount = 100 | fee = 10.000 (MIN applied) |
| amount = 10.000.000 | fee = 10.000 (exact = min) |
| amount = 50.000.000 | fee = 50.000 (exact = max) |
| amount = 100.000.000 | fee = 50.000 (MAX applied) |

---

## Data Lineage

```
FeeConfig table
    ├── withdrawal_fee_rate = 0.001
    ├── withdrawal_min_fee = 10.000
    └── withdrawal_max_fee = 50.000

amount (input)
    │
    ├── × rate → rawFee
    ├── cap(rawFee) → fee
    └── − fee → netAmount

FeeBreakdownVM
    ├── gross = amount
    ├── fee = capped fee
    ├── net = amount - fee
    └── flags (minApplied, maxApplied)
```

---

## Invariants

1. **fee >= minFee**: Luôn >= 10.000
2. **fee <= maxFee**: Luôn <= 50.000
3. **netAmount = amount - fee**: Luôn đúng
4. **minApplied XOR maxApplied**: Không thể cả hai cùng true
5. **Fee không ảnh hưởng withdrawal limit**: Limit tính trên amount, không phải netAmount
