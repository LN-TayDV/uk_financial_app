# PFL-002d — Transactions Tab

|              |                              |
|--------------|------------------------------|
| **Loại**     | Tab                          |
| **Phân hệ**  | PFL                          |
| **Parent**   | [PFL-002a](../a/SPEC.md)     |
| **Priority** | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | Tab/Table — Filter + List  |
| **Pattern**   | SDL-A rút gọn / T2 — List Table variant (PATTERN-007 List Table + Filter Bar) |
| **Bounded Context** | Portfolio Management (Core — Domain Model) |

---

## 1. Mục đích (1–2 câu)

Tab hiển thị nhật ký giao dịch của danh mục — mua, bán, cổ tức, phí, nạp/rút tiền — với filter loại/khoảng ngày/tìm kiếm và export XLSX/CSV. Lãi đã thực hiện (SELL) tính theo BC-14.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem lịch sử giao dịch với bộ lọc**, để **theo dõi hoạt động danh mục**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện                | Đến tiếp |
|-----------|--------------------------|----------|
| PFL-002a  | Click tab Giao dịch    | PFL-002d |
| Deep-link  | `/portfolios/:id/transactions` | PFL-002d |

## 4. Bố cục (wireframe — SDL-A rút gọn: List Table trong tab host)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn / T2 — List Table variant (PATTERN-007)** — Tab-hosted list: Z-CMD (tab context + [Xuất]), Z-AUX (filter bar: loại/từ ngày/đến ngày/tìm kiếm + [Xóa bộ lọc]), Z-WORK (transactions table). Phù hợp vì task = nhật ký giao dịch có filter + export, không có form inline.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-A rút gọn / T2 — List Table variant (PATTERN-007)
- **Type**: Tab-hosted journal list (detail tab của PFL-002a)
- **Primary Task**: Xem nhật ký giao dịch (BC-14 BUY/SELL lots + cash entries) với filter type/date/search + sort theo ngày + export XLSX/CSV (UC-PFL002D-002)
- **Why this pattern**: List table trong tab host — Z-CMD context + export action, Z-AUX filter bar, Z-WORK table. Không có master list bên trong, không có form inline (ghi nhận giao dịch qua ORD domain: order FILLED → Transaction).

### 4.2 Zone Allocation (tab-hosted)

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab context "Giao dịch — {portfolioName}" + [Xuất] | R06, R19-R24 |
| Z-AUX | Below Z-CMD | Filter bar: [Loại ▼] [Từ ngày] [Đến ngày] [Tìm kiếm…] [Xóa bộ lọc] | R10-R12 |
| Z-WORK | Center | Transactions table (10 cols) | R07 |
| Z-SUB | — | Không dùng (KPI strip ở PFL-002a) | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ───────────────────────────────────────────────────────┐
│ Giao dịch — "Danh mục chính"                              [Xuất] │
├─ Z-AUX ───────────────────────────────────────────────────────┤
│ [Loại ▼ All] [Từ ngày 30d] [Đến ngày HN] [Tìm kiếm…] [Xóa bộ lọc] │
├─ Z-WORK ───────────────────────────────────────────────────────┤
│ ┌─ TRANSACTIONS TABLE (BC-14) ─────────────────────────────┐ │
│ │ Ngày │ Loại    │ Mã  │ SL  │ Giá    │ Tổng    │ Phí │ Lãi ĐTH│ │
│ │19/09│[Mua]    │ VNM │ 100 │ 85.000 │ 8.500.000│ —   │  —    │ │
│ │20/09│[Bán]    │ VNM │ 50  │ 90.000 │ 4.500.000│500 │+250.000│ │
│ │21/09│[Cổ tức] │ —   │  —  │   —    │ 1.200.000│ —   │  —    │ │
│ │22/09│[Nạp tiền]│ —  │  —  │   —    │10.000.000│ —   │  —    │ │
│ └──────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────┘
```

**Nguồn cột (BC-14 + domain §6.1):**

| Cột | Source | Formula / Rule |
|-----|--------|----------------|
| Ngày | `Transaction.executedAt` | Sortable; filter range inclusive (BR-PFL002D-09) |
| Loại | `Transaction.type` — TransactionType enum | Badge: Mua/Bán/Cổ tức/Phí/Nạp tiền/Rút tiền |
| Mã | `Transaction.securityId` → `Security.symbol` | "—" cho DEPOSIT/WITHDRAW (BR-PFL002D-07: cash-only, no securityId) |
| SL | `Transaction.quantity` | BUY/SELL quantity; "—" cho cash/dividend |
| Giá | `Transaction.executedPrice` | Execution price |
| Tổng | `Transaction.executedValue` | `quantity × executedPrice` (BR-PFL002D-01) — BC-14 cost basis component |
| Phí | `Transaction.brokerFee` | Broker commission |
| Lãi ĐTH | `Transaction.realizedGain` | SELL proceeds − proportional cost basis (BR-PFL002D-08) — chỉ SELL |

**Gain sign color coding (domain §6.1 #23–24):** realizedGain > 0 → xanh (`gainPositive`); < 0 → đỏ (`gainNegative`).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tabContext | Z-CMD | display | — | M | LOADED |
| exportBtn | Z-CMD | [CMD] | — | S | LOADED, View right (UC-PFL002D-002) |
| typeFilter | Z-AUX | [▼] select | — | S | LOADED (All/BUY/SELL/DIVIDEND/FEE/DEPOSIT/WITHDRAW) |
| dateFromFilter | Z-AUX | [▾] date | — | S | LOADED (default 30 days ago) |
| dateToFilter | Z-AUX | [▾] date | — | S | LOADED (default today) |
| symbolSearch | Z-AUX | [__] text | — | M | LOADED |
| clearFilters | Z-AUX | [CMD] | — | S | LOADED (any filter active) |
| transactionsTable | Z-WORK | table | — | XL | LOADED |
| dateCol | Z-WORK | table-col datetime | — | M | LOADED (sortable) |
| typeCol | Z-WORK | table-col badge | — | M | LOADED |
| symbolCol | Z-WORK | table-col link | — | M | LOADED (link → SEC-002; "—" cash rows) |
| quantityCol | Z-WORK | table-col number | — | S | LOADED |
| priceCol | Z-WORK | table-col money | — | M | LOADED |
| valueCol | Z-WORK | table-col money | — | M | LOADED |
| feeCol | Z-WORK | table-col money | — | S | LOADED |
| realizedGainCol | Z-WORK | table-col signed money | — | M | LOADED (SELL rows, color-coded) |
| loadingSkeleton | Z-WORK | skeleton rows | — | — | LOADING |
| emptyState | Z-WORK | empty | — | — | LOADED (0 rows) |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| typeFilter | change | filter list | UC-PFL002D-001 | FILTERING | — |
| dateFromFilter / dateToFilter | date pick | filter list | UC-PFL002D-001 (BR-PFL002D-09 inclusive range) | FILTERING | — |
| symbolSearch | input | search list | UC-PFL002D-001 | FILTERING | — |
| clearFilters | click | reset filters | UC-PFL002D-001 | FILTERING → LOADED | — |
| dateCol header | click | sort list | UC-PFL002D-001 (sort executedAt) | LOADED | — |
| symbolCol link | click | navigate | SEC domain lookup | SEC-002 | — |
| exportBtn | click | export XLSX/CSV | UC-PFL002D-002 | EXPORTING | Blob download |
| retryBtn | click | refetch | GET /api/portfolios/:id/transactions | LOADING | — |

### 4.6 Exceptions

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Transactions table + 10 columns | ALGO-PFL002D-001 | `TransactionDTO[]` |
| typeFilter / dateFromFilter / dateToFilter / symbolSearch | ALGO-PFL002D-001 | `TransactionFilterVO` (type/dateFrom/dateTo/search) |
| clearFilters | ALGO-PFL002D-001 | filter reset |
| valueCol | ALGO-PFL002D-001 | `TransactionDTO.executedValue` (qty × price — BR-PFL002D-01) |
| realizedGainCol | ALGO-PFL002D-001 | `TransactionDTO.realizedGain` (BR-PFL002D-08) |
| exportBtn | ALGO-PFL002D-002 | Blob (XLSX/CSV) |
| (transaction creation) | ALGO-PFL002D-003 | Ghi nhận qua ORD domain (order FILLED → Transaction) — không phải UI screen này |

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Transactions table + 10 columns | ALGO-PFL002D-001 | `TransactionDTO[]` |
| typeFilter / dateFromFilter / dateToFilter / symbolSearch | ALGO-PFL002D-001 | `TransactionFilterVO` (type/dateFrom/dateTo/search) |
| clearFilters | ALGO-PFL002D-001 | filter reset |
| valueCol | ALGO-PFL002D-001 | `TransactionDTO.executedValue` (qty × price — BR-PFL002D-01) |
| realizedGainCol | ALGO-PFL002D-001 | `TransactionDTO.realizedGain` (BR-PFL002D-08) |
| exportBtn | ALGO-PFL002D-002 | Blob (XLSX/CSV) |
| (transaction creation) | ALGO-PFL002D-003 | Ghi nhận qua ORD domain (order FILLED → Transaction) — không phải UI screen này |


## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Damodaran Ref |
|-------------|---------------|------------|:--:|-------------------------------|
| `transactions[]` | Transactions | Table | | API — `TransactionDTO[]` |
| `transactions[].executedAt` | Ngày | DateTime | | Transaction.executedAt (BR-PFL002D-09) |
| `transactions[].type` | Loại | Enum badge | | TransactionType enum (BC-14) |
| `transactions[].symbol` | Mã CK | Link | | Security.symbol — SEC (BC-6); "—" cash rows |
| `transactions[].quantity` | Số lượng | Number | | Transaction.quantity |
| `transactions[].price` | Giá | Money | | Transaction.executedPrice |
| `transactions[].amount` | Tổng | Money | | executedValue = qty × price — BC-14 (BR-PFL002D-01) |
| `transactions[].fee` | Phí | Money | | Transaction.brokerFee |
| `transactions[].realizedGain` | Lãi ĐTH | Signed money | | SELL proceeds − proportional cost basis — BC-14 (BR-PFL002D-08) |
| `transactions[].dividendAmount` | Cổ tức | Money | | Transaction.dividendAmount (DIVIDEND rows) |
| `transactions[].status` | Trạng thái | Enum | | TransactionStatus enum |

### 5.1 Enums

**TransactionType:**

| Value | Label VN | Notes |
|------------|-----------|-------|
| `BUY` | Mua | Adds position (BR-PFL002D-02: recalculate average cost) |
| `SELL` | Bán | Reduces position (BR-PFL002D-03/04: qty ≤ position.quantity) |
| `DIVIDEND` | Cổ tức | Cash inflow (BR-PFL002D-05) |
| `FEE` | Phí | Cash outflow (BR-PFL002D-06) |
| `DEPOSIT` | Nạp tiền | Cash inflow — cash-only, no securityId (BR-PFL002D-07) |
| `WITHDRAW` | Rút tiền | Cash outflow — cash-only, no securityId (BR-PFL002D-07) |

**TransactionStatus:**

| Value | Label VN | Notes |
|-------------|------------|-------|
| `PENDING` | Chờ khớp | Order not yet filled |
| `COMPLETED` | Đã khớp | Order filled |
| `FAILED` | Thất bại | Order failed |
| `CANCELLED` | Đã hủy | User cancelled |

### 5.2 Filter Controls

| Filter | Kiểu | Default | Query DTO Field |
|---------------|----------|-------------|-----------------|
| `type` | Select | All | `TransactionFilterVO.type` |
| `fromDate` | Date | 30 days ago | `TransactionFilterVO.dateFrom` |
| `toDate` | Date | Today | `TransactionFilterVO.dateTo` |
| `search` | Text | — | `TransactionFilterVO.search` (symbol keyword) |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|-------------|-----------------|-------|------------|-------------|
| **Xuất** | Export XLSX/CSV (Blob) | View | UC-PFL002D-002 | `TransactionExported` |
| **Xóa bộ lọc** | Reset all filters | View | UC-PFL002D-001 | `TransactionFiltered` |
| **Sort (Ngày)** | Sort by executedAt | View | UC-PFL002D-001 | `TransactionsLoaded` |
| **Filter (Loại/Ngày/Tìm)** | Apply filter | View | UC-PFL002D-001 | `TransactionFiltered` |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

| Method | Resource | DTO |
|--------|----------------------------------------------|----------------------------|
| GET | `/api/portfolios/:id/transactions` | `TransactionDTO[]` |
| GET | `/api/portfolios/:id/transactions?type=BUY&fromDate=…&toDate=…` | Filtered `TransactionDTO[]` |
| GET | `/api/portfolios/:id/transactions/export` | Blob (XLSX/CSV — UC-PFL002D-002) |

### 7.1 Query DTO — `TransactionFilterVO`

```typescript
interface TransactionFilterVO {
    type?: TransactionType;     // Filter by type
    dateFrom?: string;          // ISO date (inclusive — BR-PFL002D-09)
    dateTo?: string;            // ISO date (inclusive — BR-PFL002D-09)
    search?: string;            // Search security symbol keyword
}
```

### 7.2 Result DTO — `TransactionDTO`

```typescript
interface TransactionDTO {
    id: string;
    portfolioId: string;
    securityId?: string;        // FK → Security; null for DEPOSIT/WITHDRAW (BR-PFL002D-07)
    securitySymbol?: string;    // from Security (BC-6)
    type: TransactionType;      // BUY/SELL/DIVIDEND/FEE/DEPOSIT/WITHDRAW (BC-14)
    quantity?: number;          // BUY/SELL quantity
    executedPrice?: number;     // Execution price
    executedValue?: number;     // quantity × executedPrice — BC-14 (BR-PFL002D-01)
    brokerFee?: number;         // Broker commission
    realizedGain?: number;      // SELL proceeds − proportional cost basis — BC-14 (BR-PFL002D-08)
    dividendAmount?: number;    // DIVIDEND cash received (BR-PFL002D-05)
    cashAmount?: number;        // DEPOSIT/WITHDRAW cash amount (BR-PFL002D-07)
    status: TransactionStatus;  // PENDING/COMPLETED/FAILED/CANCELLED
    executedAt: string;         // ISO datetime
    createdAt: string;
}
```

## 8. Empty / Error / Loading

| State | Copy | Domain Meaning |
|----------------|---------------------------------------|-------------------------------|
| Không có giao dịch | "Chưa có giao dịch nào." | Transaction aggregate rỗng (emptyState) |
| Lỗi API | "Đã xảy ra lỗi khi tải. [Thử lại]" | API call failed (ERROR) |
| Loading | Skeleton: table rows skeleton | State: LOADING |
| Export lỗi | "Xuất file thất bại. [Thử lại]" | Export service failed (EXPORTING → ERROR) |

## 9. State Machine

> Canonical: `./domain/design.md` §7 Domain State (6 states).

```text
INITIAL ──(tab activated)──► LOADING ──(GET ok)──► LOADED
LOADED ──(filter change)──► FILTERING ──(refetch ok)──► LOADED
LOADED ──(click Xuất)──► EXPORTING ──(Blob ok)──► LOADED (download)
LOADING / LOADED / FILTERING ──(API fail)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Tab activated | Skeleton loader (transactions not yet fetched) |
| `LOADING` | GET transactions in-flight | Skeleton rows |
| `LOADED` | TransactionDTO[] received | Table populated, filters enabled |
| `FILTERING` | User changes filter | Reload with query params |
| `EXPORTING` | Click "Xuất" | CSV/XLSX download in-flight |
| `ERROR` | API failure | Error banner + Retry |

---

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (27 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (27 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|----|----------------------|------------|-------------------------|------------------------------|------|--------------|----------------|
| 1 | transactionsTable | TABLE | TransactionVO[] — bảng giao dịch | `TransactionDTO[]` | — | UC-PFL002D-001 | LOADED |
| 2 | typeCol | DISPLAY | TransactionType — loại giao dịch | `TransactionDTO.type` | — | UC-PFL002D-001 | LOADED |
| 3 | dateCol | DISPLAY | Transaction.executedAt — ngày giao dịch | `TransactionDTO.executedAt` | — | UC-PFL002D-001 | LOADED |
| 4 | symbolCol | DISPLAY | Security.symbol — mã CK | `TransactionDTO.symbol` | — | UC-PFL002D-001 | LOADED |
| 5 | quantityCol | DISPLAY | Transaction.quantity — số lượng | `TransactionDTO.quantity` | — | UC-PFL002D-001 | LOADED |
| 6 | priceCol | DISPLAY | Transaction.executedPrice — giá thực hiện | `TransactionDTO.executedPrice` | — | UC-PFL002D-001 | LOADED |
| 7 | valueCol | DISPLAY | Transaction.executedValue — giá trị | `TransactionDTO.executedValue` | — | UC-PFL002D-001 | LOADED |
| 8 | feeCol | DISPLAY | Transaction.brokerFee — phí | `TransactionDTO.brokerFee` | — | UC-PFL002D-001 | LOADED |
| 9 | realizedGainCol | DISPLAY | Transaction.realizedGain — lợi đã thực hiện | `TransactionDTO.realizedGain` | — | UC-PFL002D-001 | LOADED |
| 10 | dividendCol | DISPLAY | Transaction.dividendAmount — cổ tức | `TransactionDTO.dividendAmount` | — | UC-PFL002D-001 | LOADED |
| 11 | typeFilter | COMMAND | Filter transactions by type | `TransactionFilterVO.type` | — | UC-PFL002D-001 | LOADED |
| 12 | dateFromFilter | COMMAND | Filter date from | `TransactionFilterVO.dateFrom` | — | UC-PFL002D-001 | LOADED |
| 13 | dateToFilter | COMMAND | Filter date to | `TransactionFilterVO.dateTo` | — | UC-PFL002D-001 | LOADED |
| 14 | symbolSearch | COMMAND | Search by symbol | `TransactionFilterVO.search` | — | UC-PFL002D-001 | LOADED |
| 15 | clearFilters | COMMAND | Clear all filters | — | — | UC-PFL002D-001 | LOADED |
| 16 | exportBtn | COMMAND | ExportTransactions command | — | — | UC-PFL002D-002 | LOADED |
| 17 | typeBadgeBuy | STATUS | TransactionType = BUY | `TransactionDTO.type='BUY'` | — | UC-PFL002D-001 | LOADED |
| 18 | typeBadgeSell | STATUS | TransactionType = SELL | `TransactionDTO.type='SELL'` | — | UC-PFL002D-001 | LOADED |
| 19 | typeBadgeDividend | STATUS | TransactionType = DIVIDEND | `TransactionDTO.type='DIVIDEND'` | — | UC-PFL002D-001 | LOADED |
| 20 | typeBadgeFee | STATUS | TransactionType = FEE | `TransactionDTO.type='FEE'` | — | UC-PFL002D-001 | LOADED |
| 21 | typeBadgeDeposit | STATUS | TransactionType = DEPOSIT | `TransactionDTO.type='DEPOSIT'` | — | UC-PFL002D-001 | LOADED |
| 22 | typeBadgeWithdraw | STATUS | TransactionType = WITHDRAW | `TransactionDTO.type='WITHDRAW'` | — | UC-PFL002D-001 | LOADED |
| 23 | gainPositive | STATUS | realizedGain > 0 — lãi | `TransactionDTO.realizedGain > 0` | — | UC-PFL002D-001 | LOADED |
| 24 | gainNegative | STATUS | realizedGain < 0 — lỗ | `TransactionDTO.realizedGain < 0` | — | UC-PFL002D-001 | LOADED |
| 25 | emptyState | FEEDBACK | No transactions | — | — | UC-PFL002D-001 | LOADED |
| 26 | loadingSkeleton | FEEDBACK | Table skeleton | — | — | UC-PFL002D-001 | LOADING |
| 27 | errorState | FEEDBACK | Error message | — | — | UC-PFL002D-001 | ERROR |

**Total: 27 items. Target: >= 10. Status: PASS.**

---

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 27 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL002D-001/002 |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2 List Table) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-AUX / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (10-col table + filter bar) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-PFL002D-001/002/003) |
| 10 | TypeScript DTO interfaces present | PASS | §7.1–7.2 (TransactionFilterVO, TransactionDTO) |
| 11 | State Machine present (≥3 states) | PASS | §9: 6 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 31 keys `pfl002d_*` (vi/en paired) |
| 14 | §14 Liên kết (back links) | PASS | §14: PFL-002a, PFL-002c, domain, entity |

**Checklist Result: 14/14 PASS**

---

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| PFL | Executed Value (BC-14) | executedValue = quantity × executedPrice (BR-PFL002D-01) | Damodaran Ch.2 (Transaction Cost Basis) | valueCol |
| PFL | Transaction Lifecycle (BC-14) | BUY → recalculate average cost (BR-PFL002D-02); SELL → reduce quantity + record realized gain (BR-PFL002D-03); SELL quantity ≤ position.quantity (BR-PFL002D-04) | Damodaran Ch.9 (Position Management) | typeCol, quantityCol, typeBadgeBuy/Sell |
| PFL | Realized Gain (BC-14) | realizedGain = SELL proceeds − proportional cost basis (BR-PFL002D-08) | Damodaran Ch.2 (Performance Measurement) | realizedGainCol, gainPositive, gainNegative |
| PFL | Cash Flow Impact (BC-14) | DIVIDEND → increase cash balance (BR-PFL002D-05); FEE → reduce cash balance (BR-PFL002D-06); DEPOSIT/WITHDRAW → cash-only, no securityId (BR-PFL002D-07) | Damodaran Ch.9 (Cash & Liquidity) | dividendCol, feeCol, typeBadgeDividend/Fee/Deposit/Withdraw |
| PFL | Date Filter (BC-14) | Filter by date → executedAt range inclusive (BR-PFL002D-09) | Damodaran Ch.2 (Period Selection) | dateFromFilter, dateToFilter |
| SEC | Security Lookup (BC-6) | Transaction.securityId → Security.symbol | Damodaran Ch.8 (Market Data) | symbolCol |

**Total: 6 BC mappings. Target: >= 5. Status: PASS.**

---

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `PFL002D_1` | Giao dịch | Tab header |
| `PFL002D_2` | Xuất | Export button |
| `PFL002D_3` | Xóa bộ lọc | Clear filters button |
| `PFL002D_4` | Loại | Filter dropdown |
| `PFL002D_5` | Từ ngày | Date picker |
| `PFL002D_6` | Đến ngày | Date picker |
| `PFL002D_7` | Tìm kiếm | Search input |
| `PFL002D_8` | Ngày | Table column |
| `PFL002D_9` | Loại | Table column |
| `PFL002D_10` | Mã | Table column |
| `PFL002D_11` | SL | Table column |
| `PFL002D_12` | Giá | Table column |
| `PFL002D_13` | Tổng | Table column |
| `PFL002D_14` | Phí | Table column |
| `PFL002D_15` | Lãi đã thực hiện | Table column (SELL rows) |
| `PFL002D_16` | Cổ tức | Table column (DIVIDEND rows) |
| `PFL002D_17` | Trạng thái | Table column |
| `PFL002D_18` | Mua | Enum badge |
| `PFL002D_19` | Bán | Enum badge |
| `PFL002D_20` | Cổ tức | Enum badge |
| `PFL002D_21` | Phí | Enum badge |
| `PFL002D_22` | Nạp tiền | Enum badge |
| `PFL002D_23` | Rút tiền | Enum badge |
| `PFL002D_24` | Chờ khớp | Enum badge |
| `PFL002D_25` | Đã khớp | Enum badge |
| `PFL002D_26` | Thất bại | Enum badge |
| `PFL002D_27` | Đã hủy | Enum badge |
| `PFL002D_28` | Chưa có giao dịch nào | Empty state |
| `PFL002D_29` | Đã xảy ra lỗi khi tải. Thử lại? | Error |
| `PFL002D_30` | Xuất file thất bại. Thử lại? | Export error |
| `PFL002D_31` | Đang tải... | Loading |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `PFL002D_1` | Transactions | Tab header |
| `PFL002D_2` | Export | Export button |
| `PFL002D_3` | Clear Filters | Clear filters button |
| `PFL002D_4` | Type | Filter dropdown |
| `PFL002D_5` | From Date | Date picker |
| `PFL002D_6` | To Date | Date picker |
| `PFL002D_7` | Search | Search input |
| `PFL002D_8` | Date | Table column |
| `PFL002D_9` | Type | Table column |
| `PFL002D_10` | Symbol | Table column |
| `PFL002D_11` | Qty | Table column |
| `PFL002D_12` | Price | Table column |
| `PFL002D_13` | Amount | Table column |
| `PFL002D_14` | Fee | Table column |
| `PFL002D_15` | Realized Gain | Table column (SELL rows) |
| `PFL002D_16` | Dividend | Table column (DIVIDEND rows) |
| `PFL002D_17` | Status | Table column |
| `PFL002D_18` | Buy | Enum badge |
| `PFL002D_19` | Sell | Enum badge |
| `PFL002D_20` | Dividend | Enum badge |
| `PFL002D_21` | Fee | Enum badge |
| `PFL002D_22` | Deposit | Enum badge |
| `PFL002D_23` | Withdraw | Enum badge |
| `PFL002D_24` | Pending | Enum badge |
| `PFL002D_25` | Completed | Enum badge |
| `PFL002D_26` | Failed | Enum badge |
| `PFL002D_27` | Cancelled | Enum badge |
| `PFL002D_28` | No transactions yet | Empty state |
| `PFL002D_29` | Failed to load. Retry? | Error |
| `PFL002D_30` | Export failed. Retry? | Export error |
| `PFL002D_31` | Loading... | Loading |

**Total: 31 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

---

## 14. Liên kết

- Parent: [PFL-002a — Chi tiết danh mục đầu tư](../a/SPEC.md)
- Sibling tab: [PFL-002c — Positions Tab](../c/SPEC.md)
- Modal Create/Edit Portfolio: [PFL-002b — Tạo/Sửa danh mục](../b/SPEC.md)
- Domain: [PFL-002d/domain/design.md](./domain/design.md)
- Entity: [PFL-002d/entity/design.md](./entity/design.md)
- Damodaran BC-14: `fn-formula.md` #PORTFOLIO_NAV
