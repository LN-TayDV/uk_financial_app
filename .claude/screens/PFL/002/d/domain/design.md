# PFL-002d — Domain Design

**Screen:** PFL-002d — Transactions Tab
**Bounded Context:** Portfolio Management (Supporting — Domain Service)
**Parent screen:** PFL-002/a (Portfolio Detail)

---

## Use Cases

### UC-PFL-007: View Transactions
**Actor:** Investor
**Trigger:** Click "Transactions" tab on PFL-002/a
**Postcondition:** Transaction history displayed with filters

#### Main Flow
1. Get `portfolioId` from PFL-002/a route
2. `GET /api/portfolios/{id}/transactions?type=&dateFrom=&dateTo=`
3. Render table with transaction history
4. Export available

---

## Filters

| Filter     | Source                    | Query Param   |
|------------|--------------------------|--------------|
| Type       | TransactionType enum      | `type`       |
| Date range | transaction.executed_at   | `dateFrom`, `dateTo` |
| Search     | Security.symbol keyword   | `search`     |

---

## Transaction Type Enum

| Value     | Label VN  | Damodaran Ref |
|-----------|----------|--------------|
| BUY       | Mua      | BC-14        |
| SELL      | Bán      | BC-14        |
| DIVIDEND  | Cổ tức  | —            |
| FEE       | Phí     | —            |
| DEPOSIT   | Nạp tiền | CAS domain  |
| WITHDRAW  | Rút tiền  | CAS domain  |

---

## API Contract

| Method | Resource                                      | DTO                   |
|--------|-----------------------------------------------|-----------------------|
| GET    | `/api/portfolios/:id/transactions`            | `TransactionDTO[]`    |
| GET    | `/api/portfolios/:id/transactions?type=&dateFrom=&dateTo=` | `TransactionDTO[]` |
| GET    | `/api/portfolios/:id/transactions/export`    | File (XLSX/CSV)       |
