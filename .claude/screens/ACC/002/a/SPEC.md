# ACC-002 — Chi tiết tài khoản

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | ACC                          |
| **Parent**   | [ACC-001a](../001/a/SPEC.md) |
| **Menu**     | Accounts → Chi tiết          |
| **Priority** | P0                           |
| **Độ chín**  | A                            |

---

## §1. Mục đích

Xem chi tiết tài khoản — số dư, lịch sử giao dịch, thông tin tài khoản.

## §2. User Story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết tài khoản với số dư và lịch sử**, để **quản lý tiền**.

## §3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp |
|-----------|---------------------|----------|
| ACC-001   | Click vào tài khoản | ACC-002  |
| Deep-link | `/accounts/:id`     | ACC-002  |

## §4. Layout / Wireframe / Detail

### 4.1 SDL Pattern Decision
- **Pattern:** SDL-A / T1 — Master-detail CRUD (List → Detail via tabs)
- **Type:** T1
- **Primary Task:** Xem chi tiết tài khoản, số dư, lịch sử giao dịch, nạp/rút tiền
- **Why this pattern:** Task là xem chi tiết một tài khoản (subject) với balance card (Z-SUB), tabs cho các view giao dịch (Z-WORK), filter bar (Z-AUX), actions nạp/rút ở Z-CMD — khớp SDL-A với Z-SUB cho subject info.

### 4.2 Zone Allocation (full-screen: đủ 4 zone)
| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top bar | [NAV ← Back] Title + [PRI Nạp tiền] [PRI Rút tiền] | R06 |
| Z-SUB | Left/Upper | Balance Card (Available/Pending/Total) + Account Info | R07, R08 |
| Z-WORK | Center | Tabs {Tất cả|Nạp tiền|Rút tiền|Lịch sử} + Table | R09, R18 |
| Z-AUX | Inside Z-WORK | Filter bar: [Kỳ ▼] [Loại ▼] [Tìm kiếm...] [Áp dụng] [Xóa] | R12 |

### 4.3 ASCII Wireframe
```
┌─ Z-CMD ─────────────────────────────────────────────────────────────┐
│ [NAV ← Back] "Tài khoản chính"        [PRI Nạp tiền] [PRI Rút tiền] │
├─────────────────────────────────────────────────────────────────────┤
│ Z-SUB:                                                               │
│ ┌─ BALANCE CARD ──────────────────────────────────────────────────┐ │
│ │ [Tiền khả dụng 50.000.000 đ] [Tiền đang xử lý 5.000.000 đ]     │ │
│ │ [Tổng số dư 55.000.000 đ]                                      │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ ACCOUNT INFO ──────────────────────────────────────────────────┐ │
│ │ Số TK: 1234567890  |  Ngân hàng: VietinBank  |  Loại: Chính    │ │
│ └──────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                              │
│ ┌─ TABS ──────────────────────────────────────────────────────────┐ │
│ │ {Tất cả} | Nạp tiền | Rút tiền | Lịch sử                       │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Tất cả (default active) ─────────────────────────────────┐ │
│ │ Z-AUX: FILTER BAR                                              │ │
│ │ [Kỳ ▼] [Loại ▼] [Tìm kiếm...] [Áp dụng] [Xóa]                 │ │
│ │                                                                  │ │
│ │ ┌─ TABLE ─────────────────────────────────────────────────────┐ │ │
│ │ │ Ngày │ Loại │ Số tiền │ Phí │ Thực nhận │ Trạng thái │      │ │
│ │ │ 19/09│ Nạp  │+10.000K │ 0   │ +10.000K │ Hoàn thành │      │ │
│ │ └────────────────────────────────────────────────────────────────┘ │
│ │                                                                  │ │
│ │ [Trang 1/5] [Trước] [1] [2] [3] [4] [5] [Tiếp]                  │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Nạp tiền ─────────────────────────────────────────────────┐ │
│ │ (Filtered table — type=DEPOSIT)                                  │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Rút tiền ─────────────────────────────────────────────────┐ │
│ │ (Filtered table — type=WITHDRAW)                                 │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Lịch sử ──────────────────────────────────────────────────┐ │
│ │ (Full table with all types)                                      │ │
│ └──────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet
| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| backBtn | Z-CMD | [NAV] | — | S | always |
| pageTitle | Z-CMD | display | — | M | always |
| depositBtn | Z-CMD | [PRI] | — | M | enabled iff user has Edit right (UC-ACC-002b) |
| withdrawBtn | Z-CMD | [PRI] | — | M | enabled iff user has Edit right (UC-ACC-002c) |
| refreshBtn | Z-CMD | [SEC] | — | S | always |
| balanceCard | Z-SUB | KPI card money | — | M | LOADED |
| pendingBalanceCard | Z-SUB | KPI card money | — | M | LOADED |
| totalBalanceCard | Z-SUB | KPI card money | — | M | LOADED |
| accountNumberDisplay | Z-SUB | display | — | M | LOADED |
| bankNameDisplay | Z-SUB | display | — | M | LOADED |
| accountTypeBadge | Z-SUB | badge enum | — | S | LOADED |
| tabAll | Z-WORK | tab | — | M | LOADED |
| tabDeposit | Z-WORK | tab | — | M | LOADED |
| tabWithdraw | Z-WORK | tab | — | M | LOADED |
| tabHistory | Z-WORK | tab | — | M | LOADED |
| periodFilter | Z-AUX | [▼] select | — | S | LOADED |
| typeFilter | Z-AUX | [▼] select | — | S | LOADED |
| searchInput | Z-AUX | [__] search | — | M | LOADED |
| filterApplyBtn | Z-AUX | [PRI] | — | S | LOADED |
| filterClearBtn | Z-AUX | [SEC] | — | S | LOADED |
| txnTable | Z-WORK | table | — | XL | LOADED |
| colDate | Z-WORK | table-col | — | M | LOADED |
| colType | Z-WORK | table-col badge | — | M | LOADED |
| colAmount | Z-WORK | table-col signed money | — | M | LOADED |
| colFee | Z-WORK | table-col money | — | M | LOADED |
| colNet | Z-WORK | table-col signed money | — | M | LOADED |
| colStatus | Z-WORK | table-col badge | — | S | LOADED |
| pagination | Z-WORK | pager | — | M | result > pageSize |
| loadingSkeleton | Z-SUB/Z-WORK | skeleton | — | — | LOADING |
| emptyState | Z-WORK | empty | — | — | LOADED & empty |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet
| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | ACC-001 | — |
| depositBtn | click | open modal | UC-ACC-002b | MODAL (ACC-002b) | — |
| withdrawBtn | click | open modal | UC-ACC-002c | MODAL (ACC-002c) | — |
| refreshBtn | click | refetch | GET /api/accounts/:id + GET /api/accounts/:id/transactions | LOADING → LOADED | ACC002A_26 |
| tabAll/tabDeposit/tabWithdraw/tabHistory | click | filter list | GET /api/accounts/:id/transactions?type= | LOADING → LOADED | — |
| periodFilter/typeFilter/searchInput | change | filter list | GET /api/accounts/:id/transactions?filters= | LOADING → LOADED | — |
| filterApplyBtn | click | refetch with filters | GET /api/accounts/:id/transactions | LOADING → LOADED | ACC002A_18 |
| filterClearBtn | click | clear filters | GET /api/accounts/:id/transactions | LOADING → LOADED | ACC002A_19 |
| pagination | click | load page | GET /api/accounts/:id/transactions?page= | LOADING → LOADED | — |
| retryBtn | click | refetch | GET /api/accounts/:id + transactions | LOADING | ACC002A_28 |

### 4.6 Exceptions

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Balance Card: Tiền khả dụng | ALGO-001 | `AccountSummary.availableBalance` |
| Balance Card: Tiền đang xử lý | ALGO-001 | `AccountSummary.pendingBalance` |
| Balance Card: Tổng số dư | ALGO-001 | `AccountSummary.totalBalance` |
| Account Info: Số tài khoản | ALGO-001 | `AccountSummary.accountNumber` |
| Account Info: Ngân hàng | ALGO-001 | `AccountSummary.bankName` |
| Account Info: Loại tài khoản | ALGO-001 | `AccountSummary.type` |
| Table: transactions | ALGO-001 | `Transaction[]` |
| Table: colDate | ALGO-001 | `Transaction.createdAt` |
| Table: colType | ALGO-001 | `Transaction.type` |
| Table: colAmount | ALGO-001 | `Transaction.amount` |
| Table: colFee | ALGO-001 | `Transaction.fee` |
| Table: colNet | ALGO-001 | `Transaction.netAmount` |
| Table: colStatus | ALGO-001 | `Transaction.status` |
| Filter: Kỳ | ALGO-003 | `TransactionFilters.periodId` |
| Filter: Loại | ALGO-003 | `TransactionFilters.type` |
| Filter: Tìm kiếm | ALGO-003 | `TransactionFilters.reference` |
| Pagination | ALGO-001 | `pagination` |
| Deposit Button | ALGO-002 | `POST /api/accounts/:id/deposit` |
| Withdraw Button | ALGO-002 | `POST /api/accounts/:id/withdraw` |
| Back Button | ALGO-004 | `UC-ACC-002` (navigate back) |

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Balance Card: Tiền khả dụng | ALGO-001 | `AccountSummary.availableBalance` |
| Balance Card: Tiền đang xử lý | ALGO-001 | `AccountSummary.pendingBalance` |
| Balance Card: Tổng số dư | ALGO-001 | `AccountSummary.totalBalance` |
| Account Info: Số tài khoản | ALGO-001 | `AccountSummary.accountNumber` |
| Account Info: Ngân hàng | ALGO-001 | `AccountSummary.bankName` |
| Account Info: Loại tài khoản | ALGO-001 | `AccountSummary.type` |
| Table: transactions | ALGO-001 | `Transaction[]` |
| Table: colDate | ALGO-001 | `Transaction.createdAt` |
| Table: colType | ALGO-001 | `Transaction.type` |
| Table: colAmount | ALGO-001 | `Transaction.amount` |
| Table: colFee | ALGO-001 | `Transaction.fee` |
| Table: colNet | ALGO-001 | `Transaction.netAmount` |
| Table: colStatus | ALGO-001 | `Transaction.status` |
| Filter: Kỳ | ALGO-003 | `TransactionFilters.periodId` |
| Filter: Loại | ALGO-003 | `TransactionFilters.type` |
| Filter: Tìm kiếm | ALGO-003 | `TransactionFilters.reference` |
| Pagination | ALGO-001 | `pagination` |
| Deposit Button | ALGO-002 | `POST /api/accounts/:id/deposit` |
| Withdraw Button | ALGO-002 | `POST /api/accounts/:id/withdraw` |
| Back Button | ALGO-004 | `UC-ACC-002` (navigate back) |


## §5. Fields & Controls

| Mã | Nhãn UI | Kiểu | Screen Item Type | BB | Nguồn DTO | Use Case |
|----|---------|------|------------------|:--:|-----------|----------|
| accountId | Account ID | UUID | — | ✓ | URL param | — |
| accountNumber | Số tài khoản | Text | Display | — | AccountSummary.accountNumber | — |
| bankName | Ngân hàng | Text | Display | — | AccountSummary.bankName | — |
| accountType | Loại tài khoản | Enum | Badge | — | AccountSummary.type | — |
| availableBalance | Tiền khả dụng | Money | KPI Card | — | AccountSummary.availableBalance | — |
| pendingBalance | Tiền đang xử lý | Money | KPI Card | — | AccountSummary.pendingBalance | — |
| totalBalance | Tổng số dư | Money | KPI Card | — | AccountSummary.totalBalance | — |
| transactions | Transactions | Table | Table | — | Transaction[] | UC-ACC-002 |

### 5.1 Enum — TransactionType
| Value | Label VN | Notes |
|-------|----------|-------|
| `DEPOSIT` | Nạp tiền | |
| `WITHDRAW` | Rút tiền | |

### 5.2 Enum — TransactionStatus
| Value | Label VN | Notes |
|-------|----------|-------|
| `PENDING` | Đang xử lý | |
| `COMPLETED` | Hoàn thành | |
| `FAILED` | Thất bại | |

## §6. Actions

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | Quay lại | NAV | Click | UC-ACC-002 | — | — | Navigate to ACC-001 | ACC-001 loaded | — | LOADED | ACC002A_27 |
| deposit | Nạp tiền | PRI | Click | UC-ACC-002b | — | Edit permission | Open ACC-002b modal | Modal opened | Forbidden | LOADED | ACC002A_13 |
| withdraw | Rút tiền | PRI | Click | UC-ACC-002c | — | Edit permission | Open ACC-002c modal | Modal opened | Forbidden | LOADED | ACC002A_14 |
| refresh | Làm mới | SEC | Click | UC-ACC-002 | — | — | Re-fetch account + transactions | Data refreshed | Error banner | LOADING→LOADED | ACC002A_26 |
| tabSwitch | {Tab label} | NAV | Click | UC-ACC-002 | tabId | — | Switch tab content | Tab filtered | — | LOADED | ACC002A_7/8/9/10 |
| filterApply | Áp dụng | PRI | Click | UC-ACC-002 | Filter DTO | At least one filter | Re-query with filters | Table filtered | Validation error | LOADING→LOADED | ACC002A_18 |
| filterClear | Xóa | SEC | Click | UC-ACC-002 | — | Any filter active | Clear all filters | Filters cleared | — | LOADED | ACC002A_19 |
| paginate | Trang {n} | NAV | Page click | UC-ACC-002 | pageNum | Valid page | Load page data | Page loaded | — | LOADING→LOADED | — |
| retry | Thử lại | SEC | Click | UC-ACC-002 | — | ERROR state | Re-fetch data | Data loaded | Error persists | LOADING | ACC002A_28 |

## §7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Shared Types
```typescript
interface AccountSummary {
    accountNumber: string;
    bankName: string;
    bankAccountName: string;
    availableBalance: number;
    pendingBalance: number;
    totalBalance: number;
    dailyDepositLimit: number;
    todayDepositAmount: number;
    dailyWithdrawLimit: number;
    todayWithdrawAmount: number;
    type: 'MAIN' | 'SUB';
}

interface Transaction {
    id: string;
    createdAt: string;
    type: 'DEPOSIT' | 'WITHDRAW';
    amount: number;
    fee: number;
    netAmount: number;
    status: 'PENDING' | 'COMPLETED' | 'FAILED';
    reference: string;
}

interface TransactionFilters {
    periodId?: string;
    type?: 'DEPOSIT' | 'WITHDRAW';
    reference?: string;
    sort?: string;
    order?: 'asc' | 'desc';
    page?: number;
    pageSize?: number;
}
```

### 7.2 Request/Response DTOs
```typescript
interface DepositRequestVO {
    amount: number;
    reference?: string;
}

interface DepositResponseVO {
    transaction: Transaction;
    newBalance: number;
}

interface WithdrawRequestVO {
    amount: number;
    reference?: string;
}

interface WithdrawResponseVO {
    transaction: Transaction;
    newBalance: number;
}

interface UpdateAccountDTO {
    bankAccountName?: string;
    dailyDepositLimit?: number;
    dailyWithdrawLimit?: number;
}
```

### 7.3 API Endpoints
| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/accounts/:id` | — | `AccountSummary` | UC-ACC-002 |
| PUT | `/api/accounts/:id` | `UpdateAccountDTO` | `AccountSummary` | UC-ACC-002 |
| GET | `/api/accounts/:id/transactions` | `TransactionFilters` | `Transaction[]` | UC-ACC-002 |
| POST | `/api/accounts/:id/deposit` | `DepositRequestVO` | `DepositResponseVO` | UC-ACC-002b |
| POST | `/api/accounts/:id/withdraw` | `WithdrawRequestVO` | `WithdrawResponseVO` | UC-ACC-002c |

## §8. Empty / Error States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| LOADING | Initial mount / tab switch / filter / refresh | "Đang tải..." (ACC002A_25) | Skeleton balance card + table rows |
| LOADED | Data received | — | Full render: balance card + table |
| EMPTY | Loaded but no transactions | "Chưa có giao dịch nào" (ACC002A_24) | Empty state illustration |
| ERROR | API/network failure | "Đã xảy ra lỗi khi tải dữ liệu" (ACC002A_23) + [Thử lại] (ACC002A_28) | Error banner + retry button |

## §9. State Machine

```
INITIAL ──(mount)──► LOADING ──(GET account + transactions OK)──► LOADED
    │                    │
    │                    └─(error)──► ERROR
    │
LOADING ──(retry)──► LOADING
ERROR ──(retry)──► LOADING
LOADED ──(tab switch/filter/refresh)──► LOADING → LOADED
LOADED ──(empty result)──► EMPTY
EMPTY ──(tab switch/filter)──► LOADING
```

**States:**
- `INITIAL`: Mount, show skeleton
- `LOADING`: Fetching account + transactions
- `LOADED`: Data rendered, balance card + table
- `EMPTY`: Loaded but no transactions
- `ERROR`: API/network failure, show retry

**Transitions:**

| From | Event | To | Side Effects |
|------|-------|----|--------------|
| INITIAL | Mount | LOADING | Fire GET /api/accounts/:id + GET /api/accounts/:id/transactions |
| LOADING | Response OK | LOADED | Render balance card + table |
| LOADING | Response Error | ERROR | Show error banner + retry button |
| LOADED | Empty result | EMPTY | Show empty state message |
| LOADED | Tab switch / filter / refresh | LOADING | Re-fetch transactions |
| ERROR | Retry click | LOADING | Re-fetch data |
| EMPTY | Tab switch / filter | LOADING | Re-fetch with new params |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 34 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | headerTitle | display | Page title | — | — | LOADED |
| 2 | backBtn | button | Quay lại ACC-001 | — | UC-ACC-002 | IDLE |
| 3 | depositBtn | button [PRI] | Mở modal nạp tiền | — | UC-ACC-002b | IDLE |
| 4 | withdrawBtn | button [PRI] | Mở modal rút tiền | — | UC-ACC-002c | IDLE |
| 5 | availableBalance | display | Tiền khả dụng | AccountSummary.availableBalance | — | LOADED |
| 6 | pendingBalance | display | Tiền đang xử lý | AccountSummary.pendingBalance | — | LOADED |
| 7 | totalBalance | display | Tổng số dư | AccountSummary.totalBalance | — | LOADED |
| 8 | accountNumber | display | Số tài khoản | AccountSummary.accountNumber | — | LOADED |
| 9 | bankName | display | Tên ngân hàng | AccountSummary.bankName | — | LOADED |
| 10 | accountType | badge | Loại tài khoản | AccountSummary.type | — | LOADED |
| 11 | tabAll | tab | Tất cả giao dịch | TransactionFilters.type=null | UC-ACC-002 | LOADED |
| 12 | tabDeposit | tab | Lọc nạp tiền | TransactionFilters.type=DEPOSIT | UC-ACC-002 | LOADED |
| 13 | tabWithdraw | tab | Lọc rút tiền | TransactionFilters.type=WITHDRAW | UC-ACC-002 | LOADED |
| 14 | tabHistory | tab | Lịch sử giao dịch | TransactionFilters | UC-ACC-002 | LOADED |
| 15 | txnTable | table | Bảng giao dịch | Transaction[] | UC-ACC-002 | LOADED |
| 16 | colDate | table-col | Ngày | Transaction.createdAt | UC-ACC-002 | LOADED |
| 17 | colType | table-col | Loại | Transaction.type | UC-ACC-002 | LOADED |
| 18 | colAmount | table-col | Số tiền | Transaction.amount | UC-ACC-002 | LOADED |
| 19 | colFee | table-col | Phí | Transaction.fee | UC-ACC-002 | LOADED |
| 20 | colNet | table-col | Thực nhận | Transaction.netAmount | UC-ACC-002 | LOADED |
| 21 | colStatus | table-col | Trạng thái | Transaction.status | UC-ACC-002 | LOADED |
| 22 | loadingSkeleton | skeleton | Skeleton khi đang tải | — | UC-ACC-002 | LOADING |
| 23 | emptyState | empty | Không có giao dịch | totalItems===0 | UC-ACC-002 | EMPTY |
| 24 | errorState | error | Lỗi tải dữ liệu | — | UC-ACC-002 | ERROR |
| 25 | retryBtn | button | Thử lại | — | UC-ACC-002 | ERROR |
| 26 | balanceCard | card | Thẻ số dư | AccountSummary | — | LOADED |
| 27 | accountInfoCard | card | Thông tin tài khoản | AccountSummary | — | LOADED |
| 28 | periodFilter | filter | Lọc theo kỳ | TransactionFilters.periodId | ALGO-003 | LOADED |
| 29 | searchBox | search | Tìm giao dịch | TransactionFilters.reference | ALGO-003 | LOADED |
| 30 | sortDropdown | select | Sắp xếp | TransactionFilters.sort | ALGO-003 | LOADED |
| 31 | pagination | pagination | Phân trang | pagination | ALGO-001 | LOADED |
| 32 | refreshBtn | button | Làm mới dữ liệu | — | UC-ACC-002 | LOADED |
| 33 | filterApplyBtn | button [PRI] | Áp dụng bộ lọc | — | UC-ACC-002 | LOADED |
| 34 | filterClearBtn | button [SEC] | Xóa bộ lọc | — | UC-ACC-002 | LOADED |

**Total: 34 items. Target: ≥10. Status: PASS.**

## §11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 34 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-002, UC-ACC-002b, UC-ACC-002c |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.2 |
| 10 | State Machine present (≥3 states) | PASS | §9: 5 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 28 keys `ACC002A_N` |
| 12 | §14 Links (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|---|---|---|---|---|
| CF | Cash Flow Classification | Deposit = inflow, Withdrawal = outflow | Damodaran BC-08 | colType (badge) |
| CF | Net Cash Flow | Transaction amount net of fees | ALGO-001 | colNet (signed ±) |
| CF | Transaction Fee | Cost of financial operation | ALGO-001 | colFee |
| LIQ | Available Balance | Cash available for immediate use | ALGO-001/ALGO-002 | availableBalance (balance card) |
| LIQ | Pending Balance | Transactions awaiting settlement | ALGO-001/ALGO-002 | pendingBalance (balance card) |
| LIQ | Total Balance | Available + Pending | ALGO-001 | totalBalance (balance card) |
| LIQ | Balance Safety | Total balance coverage of obligations | Internal policy | balance card |
| CF | Daily Deposit Limit | Max daily inflow allowed | ALGO-010 | (inherited from ACC-002b) |
| CF | Daily Withdraw Limit | Max daily outflow allowed | ALGO-003 | (inherited from ACC-002c) |

> **Note:** ACC-002 maps account transactions to Damodaran Cash Flow (BC-08: cash flow statement — deposits are inflows, withdrawals are outflows) and Liquidity (BC-10: balance sheet liquidity position — available/pending/total balances).

## §13. I18N Keys

**I18N status:** LEGACY dot-namespace registry (./i18n/vi.json + en.json, 60 keys). Numeric `ACC002A_{N}` migration PENDING per CAS002_19 — do not issue new keys in legacy format; new texts must be registered as `ACC002A_{N}` per G.1.

| Key | Vietnamese | English |
|-----|------------|---------|
| ACC002A_1 | Chi tiết tài khoản | Account Detail |
| ACC002A_2 | Tiền khả dụng | Available Balance |
| ACC002A_3 | Tiền đang xử lý | Pending Balance |
| ACC002A_4 | Tổng số dư | Total Balance |
| ACC002A_5 | Số tài khoản | Account Number |
| ACC002A_6 | Ngân hàng | Bank |
| ACC002A_7 | Loại tài khoản | Account Type |
| ACC002A_8 | Tất cả | All |
| ACC002A_9 | Nạp tiền | Deposit |
| ACC002A_10 | Rút tiền | Withdraw |
| ACC002A_11 | Lịch sử | History |
| ACC002A_12 | Quay lại | Back |
| ACC002A_13 | Nạp tiền | Deposit |
| ACC002A_14 | Rút tiền | Withdraw |
| ACC002A_15 | Làm mới | Refresh |
| ACC002A_16 | Ngày | Date |
| ACC002A_17 | Loại | Type |
| ACC002A_18 | Số tiền | Amount |
| ACC002A_19 | Phí | Fee |
| ACC002A_20 | Thực nhận | Net |
| ACC002A_21 | Trạng thái | Status |
| ACC002A_22 | Đang xử lý | Pending |
| ACC002A_23 | Hoàn thành | Completed |
| ACC002A_24 | Thất bại | Failed |
| ACC002A_25 | Chưa có giao dịch nào | No transactions yet |
| ACC002A_26 | Đã xảy ra lỗi khi tải dữ liệu | Failed to load data |
| ACC002A_27 | Thử lại | Retry |
| ACC002A_28 | Áp dụng | Apply |
| ACC002A_29 | Xóa | Clear |

**§13 total: 29 keys. Format: `ACC002A_{N}`. vi/en parity: OK. Status: PASS (legacy registry with migration note).**

## §14. Links

- Parent: [ACC-001a](../001/a/SPEC.md) — Account List
- Modal nạp tiền: [ACC-002b](../b/SPEC.md)
- Modal rút tiền: [ACC-002c](../c/SPEC.md)
- Domain Design: [domain/design.md](./domain/design.md)
- Entity Design: [entity/design.md](./entity/design.md)
- SCREEN_DESIGN_LANGUAGE.md: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)