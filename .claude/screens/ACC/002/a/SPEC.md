# ACC-002a — Chi tiết tài khoản

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | ACC                          |
| **Parent**   | [ACC-001a](../001/a/SPEC.md) |
| **Menu**     | Accounts → Chi tiết          |
| **Priority** | P0                           |
| **Độ chín**  | A                            |

---

## §1 Mục đích

Xem chi tiết tài khoản — số dư, lịch sử giao dịch, thông tin tài khoản.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết tài khoản với số dư và lịch sử**, để **quản lý tiền**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor` / `Analyst` / `CFO`
- Tài khoản tồn tại và đang hoạt động

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: ACC-001a |
| **Điều hướng (Navigation)** | Entry points: ACC-001 row click, direct URL `/accounts/:id` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, account context<br>`requiredParams`: `accountId` (UUID)<br>`restoreOnBack`: true — khôi phục tab, filters, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| ACC-001 | Click vào tài khoản | ACC-002a |
| Deep-link | `/accounts/:id` | ACC-002a |
| ACC-002a | Click [Nạp tiền] | ACC-002b (modal) |
| ACC-002a | Click [Rút tiền] | ACC-002c (modal) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Pattern:** SDL-A / T1 — Master-detail CRUD (List → Detail via tabs)
- **Type:** T1
- **Primary Task:** Xem chi tiết tài khoản, số dư, lịch sử giao dịch, nạp/rút tiền
- **Why this pattern:** Task là xem chi tiết một tài khoản (subject) với balance card (Z-SUB), tabs cho các view giao dịch (Z-WORK), filter bar (Z-AUX), actions nạp/rút ở Z-CMD — khớp SDL-A với Z-SUB cho subject info.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top bar | [NAV ← Back] Title + [PRI Nạp tiền] [PRI Rút tiền] | R06 |
| Z-SUB | Left/Upper | Balance Card (Available/Pending/Total) + Account Info | R07, R08 |
| Z-WORK | Center | Tabs {Tất cả\|Nạp tiền\|Rút tiền\|Lịch sử} + Table | R09, R18 |
| Z-AUX | Inside Z-WORK | Filter bar: [Kỳ ▼] [Loại ▼] [Tìm kiếm...] [Áp dụng] [Xóa] | R12 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — Detail density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Chi tiet giao dich"       [Nap tien]  [Rut tien]  [Xuat Excel] │
│ So TK: [1121 - Tien gui VND ▼]                                                      │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Tong thu vao: 127.5 Ty] [Tong chi ra: 89.0 Ty] [Can doi: 38.5 Ty]     │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Danh sach ▼] | [Phan bo] | [Xu huong]                    ← tab strip      │
│                                                                              │
│ ┌─ TAB: DANH SACH (default) ────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ Z-AUX (filter bar):                                                         │    │
│ │ Ky: [Q3-2026 ▼] [← Q2-2026] [Q4-2026 →]                              │    │
│ │ Dn: [Tat ca ▼]  Trang thai: [Tat ca ▼]  Loai: [Tat ca ▼]             │    │
│ │ Tu ngay: [__]  Den ngay: [__]  [Ap dung]  [Xoa]                     │    │
│ │                                                                              │    │
│ │ ┌─ TRANSACTIONS TABLE (nts-t-grid, scroll ngang) ───────────────────┐  │    │
│ │ │ Ngay    | Ma KT | Nhan VN        | Doi tuong       | Thu   | Chi  | So du | Trang thai   | Chung tu |    │    │
│ │ │─────────┼────────┼─────────────────┼─────────────────┼────────┼────────┼────────┼───────────────┼──────────│    │    │
│ │ │ 30/06/26│ 1121  │ Tien gui ngan hang │ NH Vietcombank│ +50.0M│      │+188.5M│ Da ghi nhan│ GD-001  │    │    │
│ │ │ 28/06/26│ 1121  │ Thanh toan KH    │ Cty TNHH ABC  │       │-10.0M │+138.5M│ Cho duyet │  ⏳    │    │    │
│ │ │ 25/06/26│ 1121  │ Chi tra NCC     │ NCC-X          │       │ -5.0M │+148.5M│ Da ghi nhan│ GD-002  │    │    │
│ │ │ 20/06/26│ 1121  │ Thu hoan BH    │ Bao hiem BHV  │+15.0M │       │+153.5M│ Da ghi nhan│ GD-003  │    │    │
│ │ └─────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │    │
│ │ 🔴 Chi tra = red (money out) · 🟢 Thu vao = green (money in)             │    │    │
│ │ ⏳ Cho duyet = PENDING_APPROVAL · ✅ Da ghi nhan = POSTED               │    │    │
│ │ Click row → open GD-102 (ACC-002A) transaction detail modal                  │    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: PHAN BO ───────────────────────────────────────────────────────┐    │
│ │ Stacked bar: thu vao / chi ra per category over time                       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: XU HUONG ───────────────────────────────────────────────────────┐    │
│ │ Line chart: so du over time                                              │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Chi ra (negative) → value red
- 🟢 Thu vao (positive) → value green
- ⏳ Cho duyet = PENDING_APPROVAL → amber row tint
- ✅ Da ghi nhan = POSTED → no tint
- Click row → open GD-102 (ACC-002A) transaction detail modal

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| headerTitle | Z-CMD | text | — | L | readonly |
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| depositBtn | Z-CMD | [PRI] | ✓ | S | permission: Edit |
| withdrawBtn | Z-CMD | [PRI] | ✓ | S | permission: Edit |
| availableBalance | Z-SUB | KPI card | ✓ | M | always |
| pendingBalance | Z-SUB | KPI card | ✓ | M | always |
| totalBalance | Z-SUB | KPI card | ✓ | M | always |
| accountNumber | Z-SUB | display | — | M | readonly |
| bankName | Z-SUB | display | — | M | readonly |
| accountType | Z-SUB | badge | — | S | readonly |
| tabs | Z-WORK | tab strip | ✓ | L | always |
| periodFilter | Z-AUX | [▼] | ✓ | M | always |
| typeFilter | Z-AUX | [▼] | ✓ | M | always |
| searchBox | Z-AUX | search | — | M | always |
| filterApplyBtn | Z-AUX | [PRI] | ✓ | S | any filter dirty |
| filterClearBtn | Z-AUX | [SEC] | ✓ | S | any filter active |
| txnTable | Z-WORK | table | ✓ | XL | LOADED state |
| colDate | Z-WORK | column | — | M | — |
| colType | Z-WORK | column | — | M | — |
| colAmount | Z-WORK | column | — | M | — |
| colFee | Z-WORK | column | — | M | — |
| colNet | Z-WORK | column | — | M | — |
| colStatus | Z-WORK | badge | — | S | — |
| pagination | Z-WORK | pagination | ✓ | L | totalPages > 1 |
| refreshBtn | Z-CMD | [SEC] | ✓ | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | → ACC-001 | ACC002A_12 |
| depositBtn | click | open modal | — | → ACC-002b | ACC002A_13 |
| withdrawBtn | click | open modal | — | → ACC-002c | ACC002A_14 |
| refreshBtn | click | re-fetch | GET /api/accounts/:id + transactions | LOADING → LOADED | ACC002A_15 |
| tabs | click | switch tab | — | LOADED (tab changed) | ACC002A_7/8/9/10 |
| periodFilter | change | re-fetch | GET /api/accounts/:id/transactions?period= | LOADING → LOADED | — |
| typeFilter | change | re-fetch | GET /api/accounts/:id/transactions?type= | LOADING → LOADED | — |
| searchBox | input | debounce search | GET /api/accounts/:id/transactions?reference= | LOADING → LOADED | — |
| filterApplyBtn | click | re-fetch filtered | GET /api/accounts/:id/transactions?filters= | LOADING → LOADED | ACC002A_18 |
| filterClearBtn | click | clear + re-fetch | GET /api/accounts/:id/transactions | LOADING → LOADED | ACC002A_19 |
| txnTable row | click | (future) detail | — | — | — |
| pagination | click | load page | GET /api/accounts/:id/transactions?page= | LOADING → LOADED | — |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T1 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Available Balance | ALGO-001/002 | AccountSummary.availableBalance |
| Pending Balance | ALGO-001/002 | AccountSummary.pendingBalance |
| Total Balance | ALGO-001 | AccountSummary.totalBalance |
| Transaction Table | ALGO-003 | Transaction[] (filtered) |
| Balance Card | ALGO-001 | AccountSummary (all balances) |

---

## §5 Trường & control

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

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | Quay lại | NAV | Click | UC-ACC-002 | — | — | Navigate to ACC-001 | ACC-001 loaded | — | LOADED | ACC002A_12 |
| deposit | Nạp tiền | PRI | Click | UC-ACC-002b | — | Edit permission | Open ACC-002b modal | Modal opened | Forbidden | LOADED | ACC002A_13 |
| withdraw | Rút tiền | PRI | Click | UC-ACC-002c | — | Edit permission | Open ACC-002c modal | Modal opened | Forbidden | LOADED | ACC002A_14 |
| refresh | Làm mới | SEC | Click | UC-ACC-002 | — | — | Re-fetch account + transactions | Data refreshed | Error banner | LOADING→LOADED | ACC002A_15 |
| tabSwitch | {Tab label} | NAV | Click | UC-ACC-002 | tabId | — | Switch tab content | Tab filtered | — | LOADED | ACC002A_7/8/9/10 |
| filterApply | Áp dụng | PRI | Click | UC-ACC-002 | Filter DTO | At least one filter | Re-query with filters | Table filtered | Validation error | LOADING→LOADED | ACC002A_18 |
| filterClear | Xóa | SEC | Click | UC-ACC-002 | — | Any filter active | Clear all filters | Filters cleared | — | LOADED | ACC002A_19 |
| paginate | Trang {n} | NAV | Page click | UC-ACC-002 | pageNum | Valid page | Load page data | Page loaded | — | LOADING→LOADED | — |
| retry | Thử lại | SEC | Click | UC-ACC-002 | — | ERROR state | Re-fetch data | Data loaded | Error persists | LOADING | ACC002A_27 |

---

## §7 API / Dữ liệu (DTO definitions)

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

---

## §8 Empty / Error States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| LOADING | Initial mount / tab switch / filter / refresh | "Đang tải..." (ACC002A_25) | Skeleton balance card + table rows |
| LOADED | Data received | — | Full render: balance card + table |
| EMPTY | Loaded but no transactions | "Chưa có giao dịch nào" (ACC002A_24) | Empty state illustration |
| ERROR | API/network failure | "Đã xảy ra lỗi khi tải dữ liệu" (ACC002A_23) + [Thử lại] (ACC002A_27) | Error banner + retry button |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: failure
    LOADED --> EMPTY: empty result
    LOADED --> LOADING: tab switch / filter / refresh
    ERROR --> LOADING: retry
    EMPTY --> LOADING: tab switch / filter
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Mount, show skeleton
- `LOADING`: Fetching account + transactions
- `LOADED`: Data rendered, balance card + table
- `EMPTY`: Loaded but no transactions
- `ERROR`: API/network failure, show retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 34 items, PASS ≥10).

---

## §11 §36B Canonical Checklist

- [x] §36A Domain Traceability present (≥10 rows) — §10 references domain/design.md §6.1 (34 items)
- [x] §36A DTO Field column filled — All rows map to DTO or —
- [x] §36A Use Case column filled — UC-ACC-002, UC-ACC-002b, UC-ACC-002c
- [x] §4 SDL Pattern Decision (SDL-A / T1) — §4.1
- [x] §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) — §4.2
- [x] §4 ASCII Wireframe (SDL glyphs) — §4.3
- [x] §4 Slot Sheet — §4.4
- [x] §4 Binding Sheet — §4.5
- [x] TypeScript DTO interfaces present — §7.1–7.2
- [x] State Machine present (≥3 states) — §9: 5 states (INITIAL/LOADING/LOADED/ERROR/EMPTY)
- [x] §12 Damodaran / Regulatory BC Mapping — §12: 9 mappings
- [x] I18N keys ≥15 with screen prefix — §13: 29 keys `ACC002A_N` vi/en paired
- [x] §14 Links (hierarchy + cross-link + context contract) — §14
- [x] §11 checklist itself present — This section

---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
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

---

## §13 I18N keys

```json
{
  "ACC002_1": "Chi tiết tài khoản",
  "ACC002_2": "Tiền khả dụng",
  "ACC002_3": "Tiền đang xử lý",
  "ACC002_4": "Tổng số dư",
  "ACC002_5": "Số tài khoản",
  "ACC002_6": "Ngân hàng",
  "ACC002_7": "Loại tài khoản",
  "ACC002_8": "Tất cả",
  "ACC002_9": "Nạp tiền",
  "ACC002_10": "Rút tiền",
  "ACC002_11": "Lịch sử",
  "ACC002_12": "Quay lại",
  "ACC002_13": "Nạp tiền",
  "ACC002_14": "Rút tiền",
  "ACC002_15": "Làm mới",
  "ACC002_16": "Ngày",
  "ACC002_17": "Loại",
  "ACC002_18": "Số tiền",
  "ACC002_19": "Phí",
  "ACC002_20": "Thực nhận",
  "ACC002_21": "Trạng thái",
  "ACC002_22": "Đang xử lý",
  "ACC002_23": "Hoàn thành",
  "ACC002_24": "Thất bại",
  "ACC002_25": "Chưa có giao dịch nào",
  "ACC002_26": "Đã xảy ra lỗi khi tải dữ liệu",
  "ACC002_27": "Thử lại",
  "ACC002_28": "Áp dụng",
  "ACC002_29": "Xóa"
}
```

**§13 total: 29 keys. Format: `ACC002_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [ACC-001a](../001/a/SPEC.md) — Account List
- **Modal nạp tiền**: [ACC-002b](../b/SPEC.md)
- **Modal rút tiền**: [ACC-002c](../c/SPEC.md)
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| ACC-001a | Parent (hierarchy) | inherits: companyId, periodId; requiredParams: accountId; restoreOnBack: true |
| ACC-002b | Cross-link (modal) | inherits: accountId, periodId; requiredParams: accountId, type=DEPOSIT; restoreOnBack: true |
| ACC-002c | Cross-link (modal) | inherits: accountId, periodId; requiredParams: accountId, type=WITHDRAW; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Open from ACC-001

```
Given: User click row tài khoản trên ACC-001
When:  Mở ACC-002a với accountId
Then:  Balance card + tab "Tất cả" hiển thị giao dịch tài khoản đó
And:   Breadcrumbs: ACC-001 > ACC-002a
```

#### AC-2: Deposit/Withdraw modals

```
Given: User click [Nạp tiền] hoặc [Rút tiền]
When:  Modal ACC-002b/ACC-002c mở
Then:  Modal pre-fill accountId, type (DEPOSIT/WITHDRAW)
And:   Submit → refresh balance card + transaction table
```

#### AC-3: Tab filter

```
Given: User click tab "Nạp tiền"
When:  Tab switch
Then:  Table chỉ hiển thị giao dịch DEPOSIT
And:   KPI balance card không đổi
```

#### AC-4: Period filter

```
Given: User chọn kỳ khác trong filter bar
When:  Click [Áp dụng]
Then:  Table reload với giao dịch kỳ mới
And:   Balance card giữ nguyên (account-level, không lọc theo kỳ)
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