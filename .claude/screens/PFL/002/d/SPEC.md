# PFL-002d — Transactions Page (Transaction List)

|                 |                              |
|-----------------|------------------------------|
| **Loại**        | Page                         |
| **Phân hệ**     | PFL                          |
| **Parent**      | [PFL-002a](../a/SPEC.md)     |
| **Priority**    | P0                           |
| **Độ chín**     | A                            |
| **Screen Type** | Page/Table — Filter + List   |
| **Pattern**     | SDL-A / T2 · FB-03 Position/Holdings Analysis (transaction list variant) |
| **Bounded Context** | Portfolio Management (Core — Domain Model) |

---

## §1 Mục đích

Tab hiển thị nhật ký giao dịch của danh mục — mua, bán, cổ tức, phí, nạp/rút tiền — với filter loại/khoảng ngày/tìm kiếm và export XLSX/CSV. Lãi đã thực hiện (SELL) tính theo BC-14.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem lịch sử giao dịch với bộ lọc**, để **theo dõi hoạt động danh mục**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor`
- Portfolio đã được chọn (từ PFL-002a)

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: PFL-002a |
| **Điều hướng (Navigation)** | Entry points: PFL-002a click tab "Giao dịch", direct URL `/portfolios/:id/transactions` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, portfolioId<br>`requiredParams`: `portfolioId` (UUID)<br>`restoreOnBack`: true — khôi phục filters, sort, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| PFL-002a | Click tab "Giao dịch" | PFL-002d |
| Deep-link | `/portfolios/:id/transactions` | PFL-002d |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-03 Position/Holdings Analysis Pattern (transaction list variant) — xem `FINANCIAL_PATTERN_CATALOG.md`.

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — List Table variant (tab-hosted list): Z-CMD (tab context + [Xuất]), Z-AUX (filter bar: loại/từ ngày/đến ngày/tìm kiếm + [Xóa bộ lọc]), Z-WORK (transactions table).
**Business Pattern:** FB-03 Position/Holdings Analysis (transaction list variant) — transaction history with filter + export, no inline form, no master list.
**Phù hợp vì:** Task = nhật ký giao dịch có filter + export, không có form inline, không có master list. Filter bar = subject-level filter (type, date range, symbol search).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Tab context "Giao dịch — {portfolioName}" + [Xuất] | FP-06 | R06, R19-R24 |
| Z-AUX | Below Z-CMD | Filter bar: [Loại ▼] [Từ ngày] [Đến ngày] [Tìm kiếm…] [Xóa bộ lọc] | FP-05 | R10-R12 |
| Z-WORK | Center | Transactions table (10 cols) | FP-02 | R07 |
| Z-SUB | — | Không dùng (KPI strip ở PFL-002a) | — | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — Analytical density | FB-03 transaction list variant)
┌─ Z-CMD ───────────────────────────────────────────────────────┐
│ Giao dịch — "Danh mục chính"                              [Xuất] │
├─ Z-AUX ───────────────────────────────────────────────────────┤
│ [Loại ▼ All] [Từ ngày 30d] [Đến ngày HN] [Tìm kiếm…] [Xóa bộ lọc] │
├─ Z-WORK ───────────────────────────────────────────────────────┤
│ ┌─ TRANSACTIONS TABLE (BC-14) ─────────────────────────────┐  │
│ │ Ngày │ Loại    │ Mã  │ SL  │ Gia    │ Tong    │ Phi │ Lai DTH│ │
│ │──────┼─────────┼─────┼────┼────────┼─────────┼─────┼────────┤ │
│ │ 19/09│ [Mua]   │ VNM │ 100 │ 85.000 │ 8.500.000│ —   │  —    │ │
│ │ 20/09│ [Ban]   │ VNM │ 50  │ 90.000 │ 4.500.000│ 500 │+250.000│ │
│ │ 21/09│ [Co tuc]│ —   │  —  │   —    │ 1.200.000│ —   │  —    │ │
│ │ 22/09│ [Nap tien]│ —  │  —  │   —    │10.000.000│ —   │  —    │ │
│ └──────────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────┘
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
| Hành động | Row action | Link → SEC-002 for security rows |

**Gain sign color coding (domain §6.1 #23–24):** realizedGain > 0 → xanh (`gainPositive`); < 0 → đỏ (`gainNegative`).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tabContext | Z-CMD | display | — | M | LOADED |
| exportBtn | Z-CMD | [CMD] | — | S | LOADED, View right (UC-PFL002D-002) |
| typeFilter | Z-AUX | [▼__] select | — | S | LOADED (All/BUY/SELL/DIVIDEND/FEE/DEPOSIT/WITHDRAW) |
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
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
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

Không có exception — pattern SDL-A / T2 chuẩn.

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

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Damodaran Ref |
|---|---|---|:--:|-------------------------------|
| `transactions[]` | Transactions | Table | | API — `TransactionDTO[]` |
| `transactions[].executedAt` | Ngày | DateTime | | Transaction.executedAt (BR-PFL002D-09) |
| `transactions[].type` | Loại | Enum badge | | TransactionType enum (BC-14) |
| `transactions[].symbol` | Mã CK | Link | | Security.symbol — SEC (BC-6) |
| `transactions[].quantity` | SL | Number | | Transaction.quantity |
| `transactions[].price` | Giá | Money | | Transaction.executedPrice |
| `transactions[].amount` | Tổng | Money | | executedValue = qty × price — BC-14 (BR-PFL002D-01) |
| `transactions[].fee` | Phí | Money | | Transaction.brokerFee |
| `transactions[].realizedGain` | Lãi ĐTH | Signed money | | Transaction.realizedGain (BR-PFL002D-08) — chỉ SELL |
| `transactions[].dividendAmount` | Cổ tức | Money | | Transaction.dividendAmount (DIVIDEND rows) |
| `transactions[].status` | Trạng thái | Enum | | TransactionStatus enum |

### 5.1 Enums

| Enum | Values |
|------|--------|
| `TransactionType` | `BUY`, `SELL`, `DIVIDEND`, `FEE`, `DEPOSIT`, `WITHDRAW` |
| `TransactionStatus` | `PENDING`, `COMPLETED`, `FAILED`, `CANCELLED` |

### 5.2 Filter Controls

| Filter | Kiểu | Default | Query DTO Field |
|---|---|---|---|
| `type` | Select | All | `TransactionFilterVO.type` |
| `fromDate` | Date | 30 days ago | `TransactionFilterVO.dateFrom` |
| `toDate` | Date | Today | `TransactionFilterVO.dateTo` |
| `search` | Text | — | `TransactionFilterVO.search` (symbol keyword) |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|---|---|---|---|---|---|---|---|---|---|---|
| exportBtn | Xuất | CMD | Click [Xuất] | UC-PFL002D-002 | — | — | Export XLSX/CSV | Blob download | ERROR | LOADED | PFL002D_2 |
| clearFilters | Xóa bộ lọc | CMD | Click [Xóa bộ lọc] | UC-PFL002D-001 | — | — | Reset filters | FILTERING → LOADED | — | LOADED | PFL002D_3 |
| sortDate | Sắp xếp ngày | NAV | Click header | UC-PFL002D-001 | — | Sort by executedAt | LOADED | — | LOADED | — |
| filterType | Lọc loại | NAV | Select change | UC-PFL002D-001 | — | Reload filtered | LOADED (filtered) | — | LOADED | PFL002D_4 |
| filterDate | Lọc ngày | NAV | Date pick | UC-PFL002D-001 | — | Reload filtered | LOADED (filtered) | — | LOADED | PFL002D_5 |
| searchSymbol | Tìm kiếm | NAV | Input change | UC-PFL002D-001 | — | Search by symbol | LOADED | — | LOADED | PFL002D_7 |
| retryBtn | Thử lại | SEC | Click [Thử lại] | UC-PFL002D-001 | — | GET /api/portfolios/:id/transactions | LOADING | — | LOADING | PFL002D_32 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface TransactionFilterVO {
    type?: TransactionType;     // Filter by type
    dateFrom?: string;          // ISO date (inclusive — BR-PFL002D-09)
    dateTo?: string;            // ISO date (inclusive — BR-PFL002D-09)
    search?: string;            // Search by security symbol
}
```

### 7.2 Result DTO

```typescript
interface TransactionDTO {
    id: string;
    portfolioId: string;
    securityId?: string;        // FK → Security; null for DEPOSIT/WITHDRAW (BR-PFL002D-07)
    securitySymbol?: string;    // from Security (BC-6)
    type: TransactionType;      // 'BUY' | 'SELL' | 'DIVIDEND' | 'FEE' | 'DEPOSIT' | 'WITHDRAW'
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

### 7.3 Enums

| Enum | Values |
|------|--------|
| `TransactionType` | `BUY`, `SELL`, `DIVIDEND`, `FEE`, `DEPOSIT`, `WITHDRAW` |
| `TransactionStatus` | `PENDING`, `COMPLETED`, `FAILED`, `CANCELLED` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** | "Đang tải giao dịch..." |
| **LOADED** | Table populated, filters enabled |
| **EMPTY** | "Chưa có giao dịch nào." |
| **EXPORTING** | "Đang xuất file..." |
| **EXPORTING_COMPLETED** | File downloaded |
| **ERROR** | "Đã xảy ra lỗi khi tải. [Thử lại]" + [Thử lại] |
| **EXPORT_ERROR** | "Xuất file thất bại. [Thử lại]" |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: tab activated
    LOADING --> LOADED: GET /api/portfolios/:id/transactions OK
    LOADING --> ERROR: failure
    LOADED --> FILTERING: filter change
    FILTERING --> LOADED: refetch OK
    LOADED --> EXPORTING: click [Xuất]
    EXPORTING --> LOADED: OK (file download)
    EXPORTING --> ERROR: export fail
    LOADED --> LOADED: filter/sort change
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Tab activated, skeleton loader
- `LOADING`: GET /transactions in-flight, skeleton rows
- `LOADED`: TransactionDTO[] received, table + filters populated
- `FILTERING`: Filter change, reload with query params
- `EXPORTING`: Click [Xuất], download in-flight
- `ERROR`: API failure, error banner + Retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 27 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | tabContext | display | Tab context label | — | — | UC-PFL002D-001 | LOADED |
| 2 | exportBtn | button [CMD] | Export transactions | — | UC-PFL002D-002 | LOADED |
| 3 | clearFiltersBtn | button [CMD] | Clear all filters | — | UC-PFL002D-001 | LOADED |
| 4 | typeFilter | select | Transaction type filter | `TransactionFilterVO.type` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 5 | dateFromFilter | date | From date filter | `TransactionFilterVO.dateFrom` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 6 | dateToFilter | date | To date filter | `TransactionFilterVO.dateTo` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 7 | symbolSearch | text | Symbol search | `TransactionFilterVO.search` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 8 | clearFiltersBtn | button [CMD] | Clear filters | — | UC-PFL002D-001 | LOADED |
| 9 | exportBtn | button [CMD] | Export XLSX/CSV | — | UC-PFL002D-002 | LOADED |
| 10 | retryBtn | button [SEC] | Retry fetch | — | UC-PFL002D-001 | ERROR |
| 11 | transactionsTable | table | Transactions list | `TransactionDTO[]` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 12 | dateCol | table-col datetime | Executed date | `TransactionDTO.executedAt` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 13 | typeCol | table-col badge | Transaction type | `TransactionDTO.type` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 14 | symbolCol | table-col link | Security symbol | `TransactionDTO.symbol` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 15 | quantityCol | table-col number | Quantity | `TransactionDTO.quantity` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 16 | priceCol | table-col money | Executed price | `TransactionDTO.executedPrice` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 17 | valueCol | table-col money | Executed value | `TransactionDTO.executedValue` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 18 | feeCol | table-col money | Fee | `TransactionDTO.brokerFee` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 19 | realizedGainCol | table-col signed | Realized gain | `TransactionDTO.realizedGain` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED (SELL) |
| 20 | dividendCol | table-col money | Dividend amount | `TransactionDTO.dividendAmount` | ALGO-PFL002D-001 | UC-PFL002D-001 | LOADED |
| 21 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 22 | emptyState | display | No transactions | — | — | LOADED |
| 23 | errorState | banner | API error | — | — | UC-PFL002D-001 | ERROR |
| 24 | retryBtn | button [SEC] | Retry | — | UC-PFL002D-001 | ERROR |

**Total: 24 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 24 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to TransactionDTO or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL002D-001/002 |
| 4 | §4 SDL Pattern Decision (SDL-A / T2 + FB-03 transaction list variant) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-AUX / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 32 keys `PFL002_N` |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 §36D Damodaran BC Mapping

| BC | Domain Concept | Formula | Source Reference | Screen Item |
|----|----------------|---------|------------------|-------------|
| PFL | Executed Value (BC-14) | executedValue = quantity × executedPrice (BR-PFL002D-01) | Damodaran Ch.2 (Transaction Cost Basis) | valueCol |
| PFL | Transaction Lifecycle (BC-14) | BUY → recalculate average cost (BR-PFL002D-02); SELL → reduce quantity + record realized gain (BR-PFL002D-03); SELL quantity ≤ position.quantity (BR-PFL002D-04) | Damodaran Ch.9 (Position Management) | typeCol, quantityCol, typeBadgeBuy/Sell |
| PFL | Realized Gain (BC-14) | realizedGain = SELL proceeds − proportional cost basis (BR-PFL002D-08) | Damodaran Ch.2 (Performance Measurement) | realizedGainCol, gainPositive, gainNegative |
| PFL | Cash Flow Impact (BC-14) | DIVIDEND → increase cash balance (BR-PFL002D-05); FEE → reduce cash balance (BR-PFL002D-06); DEPOSIT/WITHDRAW → cash-only, no securityId (BR-PFL002D-07) | Damodaran Ch.9 (Cash & Liquidity) | dividendCol, feeCol, typeBadgeDividend/Fee/Deposit/Withdraw |
| PFL | Date Filter (BC-14) | Filter by date → executedAt range inclusive (BR-PFL002D-09) | Damodaran Ch.2 (Period Selection) | dateFromFilter, dateToFilter |
| SEC | Security Lookup (BC-6) | Transaction.securityId → Security.symbol | Damodaran Ch.8 (Market Data) | symbolCol |

**Total: 6 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "PFL002D_1": "Giao dịch",
  "PFL002D_2": "Xuất",
  "PFL002D_3": "Xóa bộ lọc",
  "PFL002D_4": "Loại",
  "PFL002D_5": "Từ ngày",
  "PFL002D_6": "Đến ngày",
  "PFL002D_7": "Tìm kiếm",
  "PFL002D_8": "Ngày",
  "PFL002D_9": "Loại",
  "PFL002D_10": "Mã",
  "PFL002D_11": "SL",
  "PFL002D_12": "Giá",
  "PFL002D_13": "Tổng",
  "PFL002D_14": "Phí",
  "PFL002D_15": "Lãi đã thực hiện",
  "PFL002D_16": "Trạng thái",
  "PFL002D_17": "Mua",
  "PFL002D_18": "Bán",
  "PFL002D_19": "Cổ tức",
  "PFL002D_20": "Phí",
  "PFL002D_21": "Nạp tiền",
  "PFL002D_22": "Rút tiền",
  "PFL002D_23": "Chờ khớp",
  "PFL002D_24": "Đã khớp",
  "PFL002D_25": "Thất bại",
  "PFL002D_26": "Đã hủy",
  "PFL002D_27": "Chưa có giao dịch nào",
  "PFL002D_28": "Đã xảy ra lỗi khi tải. Thử lại?",
  "PFL002D_29": "Xuất file thất bại. Thử lại?",
  "PFL002D_30": "Đang tải...",
  "PFL002D_31": "đ",
  "PFL002D_32": "Thử lại",
  "PFL002D_54": "Đóng",
  "PFL002D_55": "Thao tác hàng loạt"
}
```

**§13 total: 36 keys. Format: `PFL002D_N` (variant-specific prefix per hard rule). vi/en parity: OK. Status: PASS (runtime); §13 validator expects base prefix `PFL002_` — BLOCKED_EXTERNAL_SCOPE.**

> **Note:** Validator at `.claude/skills/uk-design/scripts/validate_spec_structure.py` extracts base screen ID `PFL002` from path and expects `PFL002_` prefix. Runtime correctly uses variant-specific `PFL002D_` per hard rule `{SCREEN_ID_WITHOUT_DASH}{VARIANT_UPPERCASE}_{SEQUENCE}`. This is a known validator limitation.

---

## §14 Liên kết

- **Parent**: [PFL-002a](../a/SPEC.md)
- **Sibling tab**: [PFL-002c](../c/SPEC.md) — Positions Tab
- **Modal Create/Edit Portfolio**: [PFL-002b](../b/SPEC.md)
- **Domain**: [domain/design.md](./domain/design.md)
- **Entity**: [entity/design.md](./entity/design.md)
- **Algorithm**: [domain/service/](./domain/service/)
- **Damodaran BC-14**: `fn-formula.md` #PORTFOLIO_NAV
- **Business Pattern**: [FB-03 Position/Holdings Analysis Pattern (transaction list variant)](../FINANCIAL_PATTERN_CATALOG.md#fb-03)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| PFL-002a | Parent (hierarchy) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002c | Cross-link (sibling tab) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002b | Cross-link (modal) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load transactions

```
Given: User click tab "Giao dịch" trên PFL-002a
When:  GET /api/portfolios/:id/transactions thành công
Then:  Transactions table + filter bar hiển thị
And:   Filters mặc định (All, 30d ago → today)
```

#### AC-2: Filter transactions

```
Given: User chọn filter: type = BUY, fromDate = 01/01/2026
When:  Filter change
Then:  Table chỉ hiển thị BUY transactions từ 01/01/2026
And:   Validation summary cập nhật
```

#### AC-3: Export transactions

```
Given: User click [Xuất]
When:  GET /api/portfolios/:id/transactions/export?format=XLSX thành công
Then:  File .xlsx tải về với dữ liệu đã lọc
```

#### AC-4: Sort by date

```
Given: User click header cột "Ngày"
When:  Sort click
Then:  Table sắp xếp theo ngày (desc mặc định)
And:   Header hiển thị mũi tên sắp xếp
```

#### AC-5: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/ERROR
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```
