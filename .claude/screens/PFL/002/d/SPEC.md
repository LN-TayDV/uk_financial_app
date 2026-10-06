# PFL-002d — Transactions Tab

|              |                              |
|--------------|------------------------------|
| **Loại**     | Tab                          |
| **Phân hệ**  | PFL                          |
| **Parent**   | [PFL-002a](../a/SPEC.md)     |
| **Priority** | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | Tab/Table — Filter + List  |
| **Pattern**   | PATTERN-007 (List Table + Filter Bar) |
| **Bounded Context** | Portfolio Management (Supporting — Domain Service) |

---

## 1. Mục đích (1–2 câu)

Tab hiển thị lịch sử giao dịch của danh mục — mua, bán, cổ tức, phí. Cho phép lọc theo loại và khoảng thời gian để theo dõi hoạt động.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem lịch sử giao dịch với bộ lọc**, để **theo dõi hoạt động danh mục**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện                | Đến tiếp |
|-----------|--------------------------|----------|
| PFL-002a  | Click tab Transactions    | PFL-002d |
| Deep-link  | `/portfolios/:id/transactions` | PFL-002d |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Transactions" [Export]                                 │
├─────────────────────────────────────────────────────────────────┤
│ Filters: [Loại ▼] [Từ ngày] [Đến ngày] [Tìm kiếm]     │
├─────────────────────────────────────────────────────────────────┤
│ Table                                                        │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Ngày  │ Loại │ Mã  │ SL   │ Giá    │ Tổng    │ TT      ││
│ ├────────┼───────┼──────┼────────┼──────────┼──────────┼─────────┤│
│ │19/09/26│ Mua  │ VNM │ 100  │ 85.000 │ 8.500.000│ Đã khớp││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

**Nguồn cột:**
- `Ngày`: `transaction.executed_at` — Transaction lifecycle
- `Loại`: `transaction.type` — TransactionType enum: BUY / SELL / DIVIDEND / FEE / DEPOSIT / WITHDRAW
- `Mã`: `transaction.security_id` → `Security.symbol` — SEC domain
- `SL`: `transaction.quantity` — BUY/SELL quantity
- `Giá`: `transaction.price` — Execution price
- `Tổng`: `transaction.amount = qty × price` — BC-14 (transaction amount = cost basis component)
- `TT`: `transaction.status` — TransactionStatus enum

## 5. Trường & control

| Mã                         | Nhãn VN      | Kiểu     | BB | Nguồn / Damodaran Ref    |
|----------------------------|-------------|----------|:--:|-------------------------|
| `transactions`             | Transactions | Table    |    | API                     |
| `transactions[].executedAt` | Ngày        | DateTime |    | Transaction.executedAt  |
| `transactions[].type`       | Loại        | Enum     |    | TransactionType enum   |
| `transactions[].symbol`    | Mã CK       | Text     |    | Security.symbol — SEC   |
| `transactions[].quantity`  | Số lượng    | Number   |    | Transaction.quantity    |
| `transactions[].price`     | Giá         | Money    |    | Transaction.price        |
| `transactions[].amount`     | Tổng        | Money    |    | qty × price — BC-14    |
| `transactions[].status`     | Trạng thái  | Enum     |    | TransactionStatus enum  |

### 5.1 Enums

**TransactionType:**

| Value      | Label VN   | Notes |
|------------|-----------|-------|
| `BUY`     | Mua       | Adds position |
| `SELL`    | Bán       | Reduces position |
| `DIVIDEND`| Cổ tức   | Cash inflow |
| `FEE`     | Phí       | Cash outflow |
| `DEPOSIT` | Nạp tiền | Cash inflow |
| `WITHDRAW`| Rút tiền  | Cash outflow |

**TransactionStatus:**

| Value       | Label VN    | Notes |
|-------------|------------|-------|
| `PENDING`   | Chờ khớp  | Order not yet filled |
| `COMPLETED` | Đã khớp    | Order filled |
| `FAILED`    | Thất bại   | Order failed |
| `CANCELLED` | Đã hủy    | User cancelled |

### 5.2 Filter Controls

| Filter         | Kiểu     | Default     | Query DTO Field |
|---------------|----------|-------------|-----------------|
| `type`        | Select   | All         | `TransactionQuery.type` |
| `fromDate`    | Date     | 30 days ago | `TransactionQuery.fromDate` |
| `toDate`      | Date     | Today       | `TransactionQuery.toDate` |
| `search`      | Text     | —           | `TransactionQuery.search` |

## 6. Hành động

| Nút         | Kết quả        | Quyền | Use Case   |
|-------------|-----------------|-------|-----------|
| **Export**  | Export CSV/PDF  | View  | UC-PFL-009 |

## 7. API / dữ liệu

| Method | Resource                                       | DTO                        |
|--------|----------------------------------------------|----------------------------|
| GET    | `/api/portfolios/:id/transactions`             | `TransactionDTO[]`        |
| GET    | `/api/portfolios/:id/transactions?type=BUY`    | Filtered `TransactionDTO[]` |

### 7.1 Query DTO — `TransactionQuery`

```typescript
interface TransactionQuery {
    type?: TransactionType;     // Filter by type
    fromDate?: string;          // ISO date
    toDate?: string;            // ISO date
    search?: string;            // Search security symbol/name
}
```

### 7.2 Result DTO — `TransactionDTO`

```typescript
interface TransactionDTO {
    id: string;
    portfolioId: string;
    securityId: string;
    securitySymbol: string;      // from Security
    type: TransactionType;
    quantity: number;
    price: number;              // Execution price
    amount: number;            // qty × price — BC-14
    fee: number;
    status: TransactionStatus;
    executedAt: string;         // ISO datetime
    createdAt: string;
}
```

## 8. Empty / Error

| State               | Copy                                     | Domain Meaning               |
|--------------------|----------------------------------------|---------------------------|
| Không có giao dịch | "Chưa có giao dịch nào."              | Transaction aggregate rỗng |
| Lỗi API            | "Đã xảy ra lỗi khi tải. [Thử lại]" | API call failed           |
| Loading            | Skeleton: table rows skeleton            | State: LOADING            |

## 9. UAT tối thiểu

| ID              | Given                  | When    | Then                              |
|-----------------|------------------------|---------|-----------------------------------|
| UAT-PFL002d-01 | Có 5 transactions     | Load   | Table = 5 rows                    |
| UAT-PFL002d-02 | Filter type = BUY     | Select | Table = only BUY rows              |
| UAT-PFL002d-03 | No transactions       | Load   | Empty state: "Chưa có giao dịch nào" |

## 10. §36A Domain Traceability

| Screen Item           | Domain Concept             | DTO Field                       | Damodaran Ref |
|--------------------|--------------------------|-------------------------------|--------------|
| Table: Transactions | Transaction aggregate     | `TransactionDTO[]`             | —             |
| Col: Ngày          | Transaction.executedAt   | `TransactionDTO.executedAt`    | —             |
| Col: Loại         | TransactionType enum      | `TransactionDTO.type`           | —             |
| Col: Mã           | Security.symbol           | `TransactionDTO.securitySymbol` | SEC domain    |
| Col: SL           | Transaction.quantity      | `TransactionDTO.quantity`       | —             |
| Col: Giá          | Transaction.price         | `TransactionDTO.price`          | —             |
| Col: Tổng        | Transaction amount        | `TransactionDTO.amount`         | BC-14         |
| Col: TT           | TransactionStatus enum     | `TransactionDTO.status`         | —             |
| Filter: Loại      | TransactionType filter    | `TransactionQuery.type`        | —             |
| Filter: Từ ngày   | Date range filter         | `TransactionQuery.fromDate`    | —             |
| Filter: Đến ngày  | Date range filter         | `TransactionQuery.toDate`      | —             |
| Action: Export     | UC-PFL-009 ExportTransactions | —                        | —             |
| Empty state        | Transaction aggregate rỗng | —                          | —             |
| Error state        | Operation failed           | —                           | —             |

**§36A total: 13 items**

## 11. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| CSS tokens `--uk-app-*` | N/A | Tab of parent screen (PFL-002a) |
| State machine | ✅ | Parent PFL-002a manages: INITIAL→LOADING→LOADED→ERROR |
| §36A traceable | ✅ | §10: 13 screen items traceable |
| Damodaran BC-14/15 refs | Partial | Transaction.amount = qty × price (BC-14 cost component); no performance on transaction tab |
| DTO with field definitions | ✅ | §7.2: TransactionDTO |
| Empty state | ✅ | §8: domain-meaningful message |
| Error state | ✅ | §8: error message + retry |
| Filter before result | ✅ | §5.2: filters precede table |

## §13 I18N Keys

| Key | Label |
|---|---|
| PFL002D_1 | Transactions |
| PFL002D_2 | Export |
| PFL002D_3 | Loại |
| PFL002D_4 | Ngày |
| PFL002D_5 | Mã |
| PFL002D_6 | SL |
| PFL002D_7 | Giá |
| PFL002D_8 | Tổng |
| PFL002D_9 | Trạng thái |
| PFL002D_10 | Từ ngày |
| PFL002D_11 | Đến ngày |
| PFL002D_12 | Tìm kiếm |
| PFL002D_13 | Chưa có giao dịch nào |
| PFL002D_14 | Đã xảy ra lỗi khi tải |
| PFL002D_15 | Thử lại |

## 12. Liên kết

- Parent: [PFL-002a](../a/SPEC.md)
- Domain: [PFL-002a/domain/design.md](../a/domain/design.md)
- Entity: [PFL-002a/entity/design.md](../a/entity/design.md)
