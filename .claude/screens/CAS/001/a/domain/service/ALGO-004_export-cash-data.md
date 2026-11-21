# ALGO-004 — exportCashData

**Service:** CashPositionService
**File:** domain/service/ALGO-004_export-cash-data.md
**Screen:** CAS-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| accountId | string | Optional filter | optional, UUID format |
| fromDate | string | Date range picker | required, ISO date |
| toDate | string | Date range picker | required, ISO date |
| currency | 'VND' \| 'USD' \| 'EUR' | Currency filter | optional, default 'VND' |

## Output

```typescript
interface ExportResult {
    blob: Blob;           // .xlsx file
    filename: string;     // e.g., "CashPosition_2026-09-30.xlsx"
    rowCount: number;
}
```

## Algorithm

```
FUNCTION exportCashData(input: TransactionQuery): ExportResult

1. VALIDATE inputs:
   1a. fromDate and toDate required
   1b. fromDate <= toDate

2. LOAD transactions:
   2a. transactions = SELECT * FROM cash_flows
         WHERE companyId = currentCompany
           AND transaction_date BETWEEN input.fromDate AND input.toDate
           AND (input.accountId IS NULL OR account_id = input.accountId)
           AND (input.currency IS NULL OR currency = input.currency)

3. LOAD account summaries:
   3a. accounts = SELECT * FROM linked_bank_accounts
         WHERE companyId = currentCompany

4. GENERATE Excel workbook:
   4a. Sheet 1: "Tổng quan"
       - totalAvailableBalance
       - netCashFlow
       - quickRatio
       - cashRatio
       - asOf timestamp
       - account count
   4b. Sheet 2: "Tài khoản"
       - accountId, bankName, accountNumber, currency, balance, availableBalance, source, lastSync
   4c. Sheet 3: "Giao dịch"
       - transactionDate, description, inflow, outflow, balanceAfter, source, accountName
   4d. Sheet 4: "Đối chiếu B03"
       - B03_TienCuoiKy, TongSoDuKhaDung, Lech, TrangThai

5. RETURN ExportResult { blob, filename, rowCount }
```

## Edge Cases

| Case | Handling |
|---|---|
| No transactions in range | Sheets 3 empty, only summary in Sheet 1 |
| Currency filter excludes all | rowCount = 0, summary shows 0 |
| B03 not available | Sheet 4 shows "N/A" |
| Large dataset (>10000 rows) | Stream write to avoid memory issues |

## Invariants

```
INV-001: rowCount = number of transactions in Sheet 3
INV-002: totalAvailableBalance in Sheet 1 = Σ(accounts.availableBalance)
INV-003: netCashFlow in Sheet 1 = Σ(inflow) - Σ(outflow) in Sheet 3
```

## Data Lineage

```
Input:  Screen → accountId, fromDate, toDate, currency
Source: CAS-001 transactions + account registry + BCTC
Output: .xlsx blob → browser download
```