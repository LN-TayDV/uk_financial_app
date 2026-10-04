# ALGO-001 — getCashFlowSummary

**Service:** CashFlowService
**File:** domain/service/ALGO-001_get-cash-flow-summary.md
**Screen:** CAS-001
**Source:** fn-formula.md BC-7, BC-14 (liquidity ratios), CAS-001 domain design

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Screen navigation / URL param | required, UUID format |
| fromDate | string | Date range picker (default: today - 30 days) | required, ISO date |
| toDate | string | Date range picker (default: today) | required, ISO date |
| currencyFilter | 'VND' \| 'USD' \| 'EUR' \| null | Currency filter chip | optional, default null (all) |

## Output

```typescript
interface CashFlowSummaryResponse {
    accounts: BankAccountSummary[];
    totalAvailableBalance: number;   // VND equivalent
    netCashInPeriod: number;       // inflows - outflows, VND
    quickRatio: number | null;     // (TSLĐ - HTK) / Nợ NH (lần)
    cashRatio: number | null;      // (Tiền + TGNH) / Nợ NH (lần)
    periodStartBalance: number;    // total balance at fromDate
    periodEndBalance: number;      // total balance at toDate
}

interface BankAccountSummary {
    accountId: string;
    bankName: string;
    accountNumber: string;
    currency: 'VND' | 'USD' | 'EUR';
    balance: number;                // current balance in account currency
    availableBalance: number;       // balance minus pending amounts
    source: 'IMPORT' | 'FEED';     // data lineage
}
```

## Algorithm

```
FUNCTION getCashFlowSummary(input: CashFlowSummaryRequest): CashFlowSummaryResponse

1. LOAD bank account registry from SET-CF-01:
   1a. accounts = SELECT * FROM linked_bank_accounts
         WHERE companyId = input.companyId
   1b. IF currencyFilter IS NOT NULL
         THEN filter accounts WHERE currency = input.currencyFilter

2. LOAD current balance for each account:
   2a. FOR each account IN accounts:
         balance = latest_balance from bank_feed OR import_file
         availableBalance = balance - pending_amounts
         source = 'FEED' if from Open Banking API, else 'IMPORT'

3. COMPUTE totalAvailableBalance:
   3a. totalAvailableBalance = Σ(accounts.availableBalance)
   3b. Convert non-VND accounts to VND equivalent using latest FX rate

4. LOAD cash flow transactions in date range:
   4a. transactions = SELECT * FROM cash_flows
         WHERE companyId = input.companyId
           AND transaction_date BETWEEN input.fromDate AND input.toDate
   4b. IF currencyFilter IS NOT NULL
         THEN filter WHERE transaction_currency = input.currencyFilter

5. COMPUTE netCashInPeriod:
   5a. totalInflow = Σ(transactions.amount WHERE type = INFLOW)
   5b. totalOutflow = Σ(transactions.amount WHERE type = OUTFLOW)
   5c. netCashInPeriod = totalInflow - totalOutflow

6. LOAD BCTC for balance sheet items:
   6a. TSLĐ = BCTC.balanceSheet[B01][account='112']  (Tài sản lưu động)
   6b. HTK = BCTC.balanceSheet[B01][account='152']  (Hàng tồn kho)
   6c. NoNganHan = BCTC.balanceSheet[B01][account='311']  (Nợ ngắn hạn)
   6d. TienMat = BCTC.balanceSheet[B01][account='111']  (Tiền mặt)
   6e. TienGuiNH = BCTC.balanceSheet[B01][account='112']  (Tiền gửi NH)

7. COMPUTE quickRatio (BC-14):
   7a. IF NoNganHan > 0
         quickRatio = (TSLĐ - HTK) / NoNganHan
       ELSE quickRatio = null

8. COMPUTE cashRatio (BC-14):
   8a. IF NoNganHan > 0
         cashRatio = (TienMat + TienGuiNH) / NoNganHan
       ELSE cashRatio = null

9. COMPUTE periodStartBalance:
   9a. periodStartBalance = totalAvailableBalance - netCashInPeriod
       (balance at end minus net flow = balance at start)

10. COMPUTE periodEndBalance:
    10a. periodEndBalance = totalAvailableBalance

11. RETURN CashFlowSummaryResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No bank accounts linked | accounts = [], totalAvailableBalance = 0, netCashInPeriod = 0 |
| Currency filter excludes all accounts | accounts = [], totalAvailableBalance = 0, netCashInPeriod = 0 |
| BCTC not available | quickRatio = null, cashRatio = null |
| Zero current liabilities (NoNganHan = 0) | quickRatio = null, cashRatio = null |
| Negative available balance | displayed as negative, included in total |
| Mixed currencies | Convert to VND using FX rate; quickRatio/cashRatio use VND values only |
| fromDate > toDate | Return error "fromDate must be before or equal to toDate" |
| fromDate = toDate | single-day range; netCashInPeriod = sum of that day's transactions |
| FX rate unavailable for non-VND | Use last available rate; flag as estimated |

## Invariants

```
INV-001: totalAvailableBalance = Σ(accounts.availableBalance)
INV-002: periodEndBalance = periodStartBalance + netCashInPeriod
INV-003: netCashInPeriod = totalInflow - totalOutflow
INV-004: quickRatio >= 0  (when NoNganHan > 0)
INV-005: cashRatio >= 0  (when NoNganHan > 0)
INV-006: cashRatio <= quickRatio  (always, since TSLĐ - HTK <= TSLĐ)
INV-007: periodStartBalance + netCashInPeriod = periodEndBalance
```

## Data Lineage

```
Input:  Screen → companyId, fromDate, toDate, currencyFilter
Source: SET-CF-01 registry → linked bank accounts
        Bank feed / import → account balances
        BCTC → TSLĐ (B01/112), HTK (B01/152), Nợ NH (B01/311), Tiền (B01/111/112)
        FX rate table → currency conversion
Output: CashFlowSummaryResponse → CAS-001 KPI cards + donut chart
```
