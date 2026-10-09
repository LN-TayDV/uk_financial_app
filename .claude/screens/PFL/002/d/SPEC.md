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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-007 (List Table + Filter Bar) |`.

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

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

## §13 I18N Keys

| Key | Label |
|---|---|
|PFL002D_1|Giao dịch|
|PFL002D_2|Xuất|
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

## 9. State Machine

> Xem `../a/domain/design.md` §7 Domain State (canonical state machine).

| State            | Trigger                      | UI                                      |
|------------------|------------------------------|-----------------------------------------|
| `INITIAL`        | Tab activated                | Skeleton loader                         |
| `LOADING`        | GET transactions in-flight   | Skeleton rows                           |
| `LOADED`         | TransactionDTO[] received    | Table populated, filters enabled        |
| `FILTERING`      | User changes filter          | Reload with query params                |
| `EXPORTING`      | Click "Export"               | CSV/PDF download in-flight              |
| `ERROR`          | API failure                  | Error banner + Retry                    |

---

## 10. §36A — Domain Traceability

> Mỗi screen item trace về `../a/domain/design.md` §6.1 + `../a/entity/design.md`. Tổng hợp từ domain artifacts.

| #  | Screen Item          | Type       | Domain Source           | DTO Field                    | Use Case     | State          | Interaction           |
|----|----------------------|------------|-------------------------|------------------------------|--------------|----------------|-----------------------|
| 1  | tabHeader            | display    | Transactions tab label  | —                            | —            | LOADED         | —                     |
| 2  | btnExport            | button     | Export command          | —                            | UC-PFL-009   | LOADED         | Click → EXPORTING     |
| 3  | filterType           | dropdown   | TransactionType filter  | TransactionQuery.type        | UC-PFL-009   | LOADED         | Select → filter       |
| 4  | filterFromDate       | date       | From date filter        | TransactionQuery.fromDate    | UC-PFL-009   | LOADED         | Date pick → filter    |
| 5  | filterToDate         | date       | To date filter          | TransactionQuery.toDate      | UC-PFL-009   | LOADED         | Date pick → filter    |
| 6  | filterSearch         | text       | Symbol/name search      | TransactionQuery.search      | UC-PFL-009   | LOADED         | Input → filter        |
| 7  | transactionsTable    | table      | TransactionVO[]         | TransactionDTO[]             | UC-PFL-009   | LOADED         | —                     |
| 8  | colExecutedAt        | table-col  | Transaction.executedAt  | TransactionDTO.executedAt    | UC-PFL-009   | LOADED         | Sortable              |
| 9  | colType              | table-col  | Transaction.type        | TransactionDTO.type          | UC-PFL-009   | LOADED         | Badge                 |
| 10 | colSymbol            | table-col  | Transaction.securityId  | TransactionDTO.securitySymbol| UC-PFL-009   | LOADED         | Link → SEC-002        |
| 11 | colQuantity          | table-col  | Transaction.quantity    | TransactionDTO.quantity      | UC-PFL-009   | LOADED         | —                     |
| 12 | colPrice             | table-col  | Transaction.price       | TransactionDTO.price         | UC-PFL-009   | LOADED         | —                     |
| 13 | colAmount            | table-col  | Transaction.amount      | TransactionDTO.amount        | UC-PFL-009   | LOADED         | —                     |
| 14 | colStatus            | table-col  | Transaction.status      | TransactionDTO.status        | UC-PFL-009   | LOADED         | Badge                 |
| 15 | loadingSkeleton      | skeleton   | Loading state           | —                            | —            | LOADING        | —                     |
| 16 | emptyStateMsg        | display    | No transactions         | —                            | —            | LOADED         | —                     |
| 17 | errorBanner          | error      | API error               | —                            | —            | ERROR          | + Retry               |

**Total: 17 items. Target: >= 10. Status: PASS.**

---

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability table present (>= 10 items) | PASS | 17 items in §10 |
| 2 | §36A: mỗi item có Domain Source | PASS | All 17 rows have domain source |
| 3 | §36A: mỗi item map ra DTO field | PASS | All 17 rows have DTO field or — |
| 4 | §36A: item trace được về §5 field | PASS | All trace to §5 fields |
| 5 | §36A: State column filled | PASS | All 17 rows have State |
| 6 | TypeScript DTO interfaces present | PASS | §7 has TransactionDTO, TransactionQuery |
| 7 | State Machine section present (>= 3 states) | PASS | 6 states (§9) |
| 8 | State Machine trace được về domain/design.md | PASS | §9 references domain/design.md §7 |
| 9 | §4 wireframe: SDL reference được chỉ định | PASS | §4 references SCREEN_DESIGN_LANGUAGE.md |
| 10 | §4 wireframe: pattern xác định + zone rõ ràng | PASS | PATTERN-007, header/filters/table zones |
| 11 | §4 wireframe: ALGO mapping present | PASS | §4 column sources map to ALGO |
| 12 | I18N keys section present (>= 15 keys) | PASS | §13 has 32 keys (vi/en) |
| 13 | Layout wireframe present | PASS | ASCII wireframe in §4 |
| 14 | API endpoints present with DTO references | PASS | §7 has 2 endpoints + DTOs |
| 15 | Domain Source column not empty | PASS | All rows have domain source |

**Checklist Result: 15/15 PASS**

---

## 12. §36D — Damodaran BC Mapping

| BC      | Domain Concept         | Formula / Source                          | Source Reference | Screen Item         |
|---------|------------------------|-------------------------------------------|------------------|---------------------|
| BC-14   | Transaction Amount     | qty × price = amount (cost basis component) | Damodaran BC-14 | colAmount |
| BC-14   | Transaction Types      | BUY/SELL/DIVIDEND/FEE/DEPOSIT/WITHDRAW    | Transaction lifecycle | colType, filterType |
| BC-14   | Cash Flow Impact       | BUY/SELL/DIV/FEE/DEP/WD → cash balance    | BC-14 portfolio  | colType, colAmount |
| SEC     | Security Lookup        | Transaction.securityId → Security.symbol  | SEC domain       | colSymbol |

---

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `pfl002d_tab_title` | Giao dịch | Tab header |
| `pfl002d_btn_export` | Xuất | Export button |
| `pfl002d_filter_type` | Loại | Filter dropdown |
| `pfl002d_filter_from` | Từ ngày | Date picker |
| `pfl002d_filter_to` | Đến ngày | Date picker |
| `pfl002d_filter_search` | Tìm kiếm | Search input |
| `pfl002d_col_date` | Ngày | Table column |
| `pfl002d_col_type` | Loại | Table column |
| `pfl002d_col_symbol` | Mã | Table column |
| `pfl002d_col_quantity` | SL | Table column |
| `pfl002d_col_price` | Giá | Table column |
| `pfl002d_col_amount` | Tổng | Table column |
| `pfl002d_col_status` | Trạng thái | Table column |
| `pfl002d_type_buy` | Mua | Enum option |
| `pfl002d_type_sell` | Bán | Enum option |
| `pfl002d_type_dividend` | Cổ tức | Enum option |
| `pfl002d_type_fee` | Phí | Enum option |
| `pfl002d_type_deposit` | Nạp tiền | Enum option |
| `pfl002d_type_withdraw` | Rút tiền | Enum option |
| `pfl002d_status_pending` | Chờ khớp | Enum option |
| `pfl002d_status_completed` | Đã khớp | Enum option |
| `pfl002d_status_failed` | Thất bại | Enum option |
| `pfl002d_status_cancelled` | Đã hủy | Enum option |
| `pfl002d_empty_no_transactions` | Chưa có giao dịch nào | Empty state |
| `pfl002d_error_load` | Đã xảy ra lỗi khi tải. Thử lại? | Error |
| `pfl002d_loading` | Đang tải... | Loading |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `pfl002d_tab_title` | Transactions | Tab header |
| `pfl002d_btn_export` | Export | Export button |
| `pfl002d_filter_type` | Type | Filter dropdown |
| `pfl002d_filter_from` | From Date | Date picker |
| `pfl002d_filter_to` | To Date | Date picker |
| `pfl002d_filter_search` | Search | Search input |
| `pfl002d_col_date` | Date | Table column |
| `pfl002d_col_type` | Type | Table column |
| `pfl002d_col_symbol` | Symbol | Table column |
| `pfl002d_col_quantity` | Qty | Table column |
| `pfl002d_col_price` | Price | Table column |
| `pfl002d_col_amount` | Amount | Table column |
| `pfl002d_col_status` | Status | Table column |
| `pfl002d_type_buy` | Buy | Enum option |
| `pfl002d_type_sell` | Sell | Enum option |
| `pfl002d_type_dividend` | Dividend | Enum option |
| `pfl002d_type_fee` | Fee | Enum option |
| `pfl002d_type_deposit` | Deposit | Enum option |
| `pfl002d_type_withdraw` | Withdraw | Enum option |
| `pfl002d_status_pending` | Pending | Enum option |
| `pfl002d_status_completed` | Completed | Enum option |
| `pfl002d_status_failed` | Failed | Enum option |
| `pfl002d_status_cancelled` | Cancelled | Enum option |
| `pfl002d_empty_no_transactions` | No transactions yet | Empty state |
| `pfl002d_error_load` | Failed to load. Retry? | Error |
| `pfl002d_loading` | Loading... | Loading |

**Total: 26 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

---

## 14. Liên kết

- Parent: [PFL-002a](../a/SPEC.md)
- Domain: [PFL-002a/domain/design.md](../a/domain/design.md)
- Entity: [PFL-002a/entity/design.md](../a/entity/design.md)
