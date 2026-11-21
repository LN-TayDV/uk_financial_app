# ALGO-001 — getTransactionHistory

**Service:** PortfolioService
**File:** domain/service/ALGO-001_get-transaction-history.md
**Screen:** PFL-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | Portfolio selector | required |
| type | 'BUY' \| 'SELL' \| 'DIVIDEND' \| 'FEE' \| null | Type filter | optional |
| dateFrom | string \| null | Date range from | optional, ISO date |
| dateTo | string \| null | Date range to | optional, ISO date |
| page | number | Pagination | default 1 |
| pageSize | number | Pagination | default 50 |

## Output

```typescript
interface TransactionHistory {
    items: Transaction[];
    pagination: {
        current: number;
        pageSize: number;
        total: number;
        totalPages: number;
    };
    summary: {
        totalBuyValue: number;
        totalSellValue: number;
        totalDividends: number;
        totalFees: number;
        realizedPL: number;
    };
}

interface Transaction {
    id: string;
    portfolioId: string;
    securityId: string;
    symbol: string;
    type: 'BUY' | 'SELL' | 'DIVIDEND' | 'FEE';
    quantity: number;
    price: number;
    amount: number;
    fee: number;
    executedAt: string;             // ISO timestamp
    settlementDate: string;          // ISO date
}
```

## Algorithm

```
FUNCTION getTransactionHistory(input: TransactionHistoryRequest): TransactionHistory

1. BUILD query:
   1a. SELECT * FROM transactions
   1b. WHERE portfolioId = input.portfolioId
   1c. IF input.type != null
         THEN AND type = input.type
   1d. IF input.dateFrom != null
         THEN AND executedAt >= input.dateFrom
   1e. IF input.dateTo != null
         THEN AND executedAt <= input.dateTo

2. COUNT total matching → total

3. PAGINATE:
   3a. OFFSET = (page - 1) * pageSize
   3b. LIMIT = pageSize
   3c. Fetch transactions sorted by executedAt DESC

4. COMPUTE summary (all matching rows, not just page):
   4a. totalBuyValue   = SUM(amount WHERE type = 'BUY')
   4b. totalSellValue  = SUM(amount WHERE type = 'SELL')
   4c. totalDividends  = SUM(amount WHERE type = 'DIVIDEND')
   4d. totalFees       = SUM(fee for all types)
   4e. realizedPL      = totalSellValue - costBasisOfSoldShares

5. totalPages = CEIL(total / pageSize)

6. RETURN TransactionHistory
```

## Edge Cases

| Case | Handling |
|---|---|
| No transactions | items = [], summary all 0, pagination total = 0 |
| dateFrom > dateTo | Return empty, error |
| page > totalPages | Return last page |
| Large fee on BUY/SELL | fee included in amount for net cost computation |
| SELL without matching BUY | Pro-rate cost basis from average |

## Invariants

```
INV-001: items.length <= pageSize
INV-002: totalPages = CEIL(total / pageSize)
INV-003: realizedPL = totalSellValue - costBasisOfSoldShares
INV-004: All amounts in portfolio currency (VND)
```

## Data Lineage

```
Input:  PFL-002 → portfolioId, type, dateFrom, dateTo, page, pageSize
Source: Portfolio transactions table
Output: TransactionHistory → PFL-002 transaction table + summary panel
```
