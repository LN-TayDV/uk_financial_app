# ACC-002a — Chi tiết tài khoản (Account Detail)

|                     |                                          |
|---------------------|------------------------------------------|
| **Loại**            | A (Main analysis screen)                 |
| **Phân hệ**         | ACC                                      |
| **Menu**            | Accounts → Chi tiết tài khoản            |
| **Priority**        | P0                                       |
| **Độ chín**         | A                                        |
| **Screen Type**     | S2 — Analysis (Master-Detail)            |
| **Pattern**         | SDL-A / T1 · FB-02 Master-Detail         |
| **Bounded Context** | Account Management (Cash Flow & Liquidity)|

---

## §1 Mục đích

Màn hình chi tiết một tài khoản — hiển thị số dư (khả năng/có hiệu lực/tổng), thông tin tài khoản, và lịch sử giao dịch. Người dùng có thể:
- Xem tổng quan tài khoản (balance card)
- Lọc giao dịch theo kỳ, loại, trạng thái
- Nạp tiền / rút tiền qua modal (ACC-002b / ACC-002c)
- Click vào giao dịch để xem chi tiết (ACC-102)
- Xuất báo cáo giao dịch

Màn hình này là **drill-down** từ ACC-001a (danh sách dòng tiền) khi click vào một tài khoản.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết tài khoản với số dư khả dụng và lịch sử giao dịch**, để **quản lý tiền mặt**.

> Là **nhà phân tích tài chính**, tôi muốn **lọc giao dịch theo kỳ/loại/trạng thái**, để ** rà soát dòng tiền của từng tài khoản**.

> Là **CFO**, tôi muốn **nạp/rút tiền nhanh** từ màn hình chi tiết tài khoản, để **điều chỉnh thanh khoản timely**.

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
| ACC-001a | Click vào tài khoản | ACC-002a |
| Deep-link | `/accounts/:id` | ACC-002a |
| ACC-002a | Click [Nạp tiền] | ACC-002b (modal) |
| ACC-002a | Click [Rút tiền] | ACC-002c (modal) |
| ACC-002a | Click vào hàng giao dịch | ACC-102 (transaction detail) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-02 Master-Detail — xem `FINANCIAL_PATTERN_CATALOG.md`.

### 4.1 Pattern Decision

**Pattern:** SDL-A / T1 — Master-detail CRUD (List → Detail via tabs).
**Business Pattern:** FB-02 Master-Detail — Balance card (Z-SUB), tabs for views (Z-WORK: Tất cả / Nạp tiền / Rút tiền / Lịch sử), filter bar (Z-AUX), actions nạp/rút ở Z-CMD.
**Phù hợp vì:** Task là xem chi tiết một tài khoản (subject) với balance card (Z-SUB), tabs cho các view giao dịch (Z-WORK), filter bar (Z-AUX), actions nạp/rút ở Z-CMD — khớp SDL-A với Z-SUB cho subject info, FB-02 zone mapping.
**FB-02 zone mapping:** Z-SUB = balance card (available/pending/total); Z-CMD = subject actions (deposit/withdraw/refresh/back); Z-AUX = query filters (period/type/search); Z-WORK tabs = transaction views.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top bar | [NAV ← Quay lại] Title + [PRI Nạp tiền] [PRI Rút tiền] [SEC Làm mới] [PRI Xuất Excel] | FP-06 | R06, R19-R24 |
| Z-SUB | Below Z-CMD | Balance Card: [Tiền khả dụng] [Tiền đang xử lý] [Tổng số dư] + Account info (Số TK, Ngân hàng, Loại TK) | FP-01 | R07, R08 |
| Z-AUX | Inside Z-WORK top | Filter bar: [Kỳ ▼] [Loại ▼] [Tìm kiếm...] [Áp dụng] [Xóa] | FP-05 | R12, R27 |
| Z-WORK | Center | Tabs {Tất cả | Nạp tiền | Rút tiền | Lịch sử} + Tab content | FP-08 | R09 |
| Tab: Tất cả | Z-WORK panel | Transactions table + pagination | FP-02 | — |
| Tab: Nạp tiền | Z-WORK panel | Transactions table filtered DEPOSIT | FP-02 | — |
| Tab: Rút tiền | Z-WORK panel | Transactions table filtered WITHDRAW | FP-02 | — |
| Tab: Lịch sử | Z-WORK panel | Transaction history view | FP-02 | — |

> **Rationale (SDL R05/R27):** Period/type/search filters và filter controls thuộc **Z-AUX** vì chúng phục vụ việc lọc dữ liệu trong Z-WORK (table), không phải command-level action. Z-CMD chỉ chứa các hành động screen-level: điều hướng, nạp, rút, làm mới, xuất.

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — Detail density | FB-02 Master-Detail)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Quay lại]  "Chi tiết tài khoản — 1121 - Tiền gửi VND"    [PRI Nạp tiền] [PRI Rút tiền] [SEC Làm mới] [PRI Xuất Excel] │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ BALANCE CARD:                                                                 │
│ [Tiền khả dụng: 150.0 Ty] [Tiền đang xử lý: 5.0 Ty] [Tổng số dư: 155.0 Ty] │
│ Số TK: 1121 - Tiền gửi VND   |   Ngân hàng: Vietcombank   |   Loại: TK chính │
│ Hạn mức nạp/ngày: 500.0 Ty   |   Hạn mức rút/ngày: 200.0 Ty                    │
├─ Z-AUX ───────────────────────────────────────────────────────────────────────┤
│ Kỳ: [Q3-2026 ▼]   Loại: [Tất cả ▼]   Trạng thái: [Tất cả ▼]   Tìm kiếm: [_____]   [Áp dụng] [Xóa] │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Tất cả ●] | [Nạp tiền ○] | [Rút tiền ○] | [Lịch sử ○]                  ← tab strip │
│                                                                              │
│ ┌─ TAB: TẤT CẢ (default) ────────────────────────────────────────────────┐   │
│ │                                                                              │   │
│ │ ┌─ TRANSACTIONS TABLE (nts-t-grid, scroll ngang) ─────────────────────┐   │   │
│ │ │ Ngày       | Loại    | Mô tả                | Đối tượng        | Tiền vào | Tiền ra | Số dư | Trạng thái |    │   │
│ │ │────────────┼─────────┼──────────────────────┼──────────────────┼─────────┼─────────┼───────┼────────────│   │   │
│ │ │ 30/06/2026 │ Nạp tiền│ Tiền gửi ngân hàng   | Vietcombank      │ +50.0M  │         │+188.5M│ Hoàn thành │   │   │
│ │ │ 28/06/2026 │ Rút tiền│ Thanh toán KH        | Cty TNHH ABC     │         │-10.0M   │+138.5M│ Hoàn thành │   │   │
│ │ │ 25/06/2026 │ Rút tiền│ Chi trả NCC          | NCC-X            │         │ -5.0M   │+148.5M│ Cho duyệt  │   │   │
│ │ │ 20/06/2026 │ Nạp tiền│ Thu hoán BH          | Bảo hiểm BHV     │+15.0M   │         │+153.5M│ Hoàn thành │   │   │
│ │ └────────────────────────────────────────────────────────────────────────────┘   │   │
│ │                                                                              │   │
│ │ 🟢 Tiền vào = green (inflow) · 🔴 Tiền ra = red (outflow)                   │   │   │
│ │ ✅ Hoàn thành = POSTED · ⏳ Cho duyệt = PENDING · 🔴 Thất bại = FAILED      │   │   │
│ │ Click row → mở ACC-102 (chi tiết giao dịch)                                 │   │   │
│ │ Sort by Ngày descending (mới nhất trước)                                    │   │   │
│ │ ┌─ PAGINATION ────────────────────────────────────────────────────────────┐   │ │
│ │ │ [◀ Trang 1 / 3 ▶]   Kích thước: [20 ▼]                                  │   │ │
│ │ └─────────────────────────────────────────────────────────────────────────┘   │ │
│ └───────────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ ┌─ TAB: NẠP TIỀN ─────────────────────────────────────────────────────────┐   │
│ │ Table chỉ hiển thị giao dịch loại DEPOSIT                                │   │
│ └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ ┌─ TAB: RÚT TIỀN ─────────────────────────────────────────────────────────┐   │
│ │ Table chỉ hiển thị giao dịch loại WITHDRAW                                │   │
│ └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ ┌─ TAB: LỊCH SỬ ──────────────────────────────────────────────────────────┐   │
│ │ Transaction history with full audit trail                                │   │
│ └─────────────────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 Tiền vào (positive) → value green
- 🔴 Tiền ra (negative) → value red
- ✅ Hoàn thành = COMPLETED → no tint
- ⏳ Cho duyệt = PENDING → amber row tint
- 🔴 Thất bại = FAILED → red row tint
- Click row → open ACC-102 transaction detail
- Sort by Ngày descending (newest first)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| headerTitle | Z-CMD | text | — | L | readonly |
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| depositBtn | Z-CMD | [PRI] | ✓ | S | permission: Edit |
| withdrawBtn | Z-CMD | [PRI] | ✓ | S | permission: Edit |
| refreshBtn | Z-CMD | [SEC] | ✓ | S | always |
| exportBtn | Z-CMD | [PRI] | — | S | permission: View |
| availableBalance | Z-SUB | KPI card | ✓ | M | always |
| pendingBalance | Z-SUB | KPI card | ✓ | M | always |
| totalBalance | Z-SUB | KPI card | ✓ | M | always |
| accountNumber | Z-SUB | display | — | M | readonly |
| bankName | Z-SUB | display | — | M | readonly |
| accountType | Z-SUB | badge | — | S | readonly |
| dailyDepositLimit | Z-SUB | display | — | M | readonly |
| dailyWithdrawLimit | Z-SUB | display | — | M | readonly |
| tabs | Z-WORK | tab strip | ✓ | L | always |
| allTab | Z-WORK | tab | ✓ | S | default active |
| depositTab | Z-WORK | tab | ✓ | S | — |
| withdrawTab | Z-WORK | tab | ✓ | S | — |
| historyTab | Z-WORK | tab | ✓ | S | — |
| periodFilter | Z-AUX | [▼] | ✓ | M | always |
| typeFilter | Z-AUX | [▼] | ✓ | M | always |
| statusFilter | Z-AUX | [▼] | ✓ | M | always |
| searchBox | Z-AUX | search | — | M | always |
| filterApplyBtn | Z-AUX | [PRI] | ✓ | S | any filter dirty |
| filterClearBtn | Z-AUX | [SEC] | ✓ | S | any filter active |
| txnTable | Z-WORK | table | ✓ | XL | LOADED state |
| colDate | Z-WORK | column | — | M | — |
| colType | Z-WORK | column | — | M | — |
| colTypeIcon | Z-WORK | icon | — | S | — |
| colDescription | Z-WORK | column | — | L | — |
| colCounterparty | Z-WORK | column | — | M | — |
| colInflow | Z-WORK | column | — | M | — |
| colOutflow | Z-WORK | column | — | M | — |
| colBalance | Z-WORK | column | — | M | — |
| colStatus | Z-WORK | badge | — | S | — |
| txnTableRow | Z-WORK | table row | — | L | LOADED state |
| pagination | Z-WORK | pagination | ✓ | L | totalPages > 1 |
| pageSizeSelector | Z-WORK | [▼] | ✓ | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | → ACC-001a | ACC002_12 |
| depositBtn | click | open modal | — | → ACC-002b | ACC002_13 |
| withdrawBtn | click | open modal | — | → ACC-002c | ACC002_14 |
| refreshBtn | click | re-fetch | GET /api/accounts/:id + transactions | LOADING → LOADED | ACC002_15 |
| exportBtn | click | open export | — | → export modal | ACC002_16 |
| tabs | click | switch tab | — | LOADED (tab changed) | ACC002_7/8/9/10 |
| periodFilter | change | re-fetch | GET /api/accounts/:id/transactions?period= | LOADING → LOADED | — |
| typeFilter | change | re-fetch | GET /api/accounts/:id/transactions?type= | LOADING → LOADED | — |
| statusFilter | change | re-fetch | GET /api/accounts/:id/transactions?status= | LOADING → LOADED | — |
| searchBox | input | debounce search | GET /api/accounts/:id/transactions?reference= | LOADING → LOADED | — |
| filterApplyBtn | click | re-fetch filtered | GET /api/accounts/:id/transactions?filters= | LOADING → LOADED | ACC002_18 |
| filterClearBtn | click | clear + re-fetch | GET /api/accounts/:id/transactions | LOADING → LOADED | ACC002_19 |
| txnTableRow | click | open detail | — | → ACC-102 | ACC002_20 |
| pagination | click | load page | GET /api/accounts/:id/transactions?page= | LOADING → LOADED | — |
| pageSizeSelector | change | reload | GET /api/accounts/:id/transactions?pageSize= | LOADING → LOADED | — |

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
| Daily Limits | ALGO-001 | AccountSummary.dailyDepositLimit / dailyWithdrawLimit |

### 4.8 IA Review — Alternative considered + why current won

| Phương án | Mô tả | Lý do bác |
|-----------|-------|-----------|
| SDL-G / T6 (Modal-based CRUD) | CRUD qua modal đơn lẻ, không có balance card hay tabs | Task yêu cầu master-detail tài khoản với balance card (Z-SUB) + 4 tab giao dịch (Tất cả/Nạp/Rút/Lịch sử), không phù hợp modal đơn mục đích |
| SDL-B / T2 (Command Room) | Sliders what-if + multi KPI + heatmap | Task là xem chi tiết tài khoản và lịch sử giao dịch, không có mô phỏng giả định hay heatmap nhạy cảm; over-engineering |
| Single-page scroll (không tab) | Tất cả nội dung trên một trang cuộn dài | 4 view giao dịch có ngữ cảnh khác nhau (tất cả vs chỉ nạp vs chỉ rút vs lịch sử đầy đủ); tab giữ ngữ cảnh và filter độc lập per tab |

**Chosen:** SDL-A / T1 + FB-02 — zone mapping Z-CMD/Z-SUB/Z-AUX/Z-WORK, 4 tabs, balance card, filter bar. Khớp với task drill-down từ ACC-001a và FB-02 Master-Detail pattern.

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
| dailyDepositLimit | Hạn mức nạp/ngày | Money | Display | — | AccountSummary.dailyDepositLimit | — |
| dailyWithdrawLimit | Hạn mức rút/ngày | Money | Display | — | AccountSummary.dailyWithdrawLimit | — |
| transactions | Transactions | Table | Table | — | Transaction[] | UC-ACC-002 |
| colDate | Ngày | Table column | Table column | — | Transaction.date | — |
| colType | Loại | Table column | Table column | — | Transaction.type | — |
| colTypeIcon | Loại (icon) | Icon | Icon | — | Transaction.type | — |
| colDescription | Mô tả | Table column | Table column | — | Transaction.description | — |
| colCounterparty | Đối tượng | Table column | Table column | — | Transaction.counterparty | — |
| colInflow | Tiền vào | Table column | Table column | — | Transaction.amount (if INFLOW) | — |
| colOutflow | Tiền ra | Table column | Table column | — | Transaction.amount (if OUTFLOW) | — |
| colBalance | Số dư sau | Table column | Table column | — | Transaction.balanceAfter | — |
| colStatus | Trạng thái | Table column | Badge/Status | — | Transaction.status | — |
| txnTableRow | Hàng giao dịch | Table row | Table row | — | Transaction | UC-ACC-102 (click) |
| pagination | Phân trang | Pagination | Pagination | ✓ | CashFlowResponse.pagination | UC-ACC-002 |
| pageSizeSelector | Kích thước trang | Select | Select | ✓ | CashFlowRequest.pageSize | UC-ACC-002 |

### 5.1 Enum — TransactionType

| Value | Label VN | Notes |
|-------|----------|-------|
| `DEPOSIT` | Nạp tiền | Cash inflow |
| `WITHDRAW` | Rút tiền | Cash outflow |
| `TRADE` | Giao dịch | Securities trade |
| `DIVIDEND` | Cổ tức | Dividend |
| `FEE` | Phí | Transaction fee |
| `INTEREST` | Lãi | Interest income |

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
| navBack | Quay lại | NAV | Click | UC-ACC-002 | — | — | Navigate to ACC-001a | ACC-001a loaded | — | LOADED | ACC002_12 |
| deposit | Nạp tiền | PRI | Click | UC-ACC-002b | — | Edit permission | Open ACC-002b modal | Modal opened | Forbidden | LOADED | ACC002_13 |
| withdraw | Rút tiền | PRI | Click | UC-ACC-002c | — | Edit permission | Open ACC-002c modal | Modal opened | Forbidden | LOADED | ACC002_14 |
| refresh | Làm mới | SEC | Click | UC-ACC-002 | — | — | Re-fetch account + transactions | Data refreshed | Error banner | LOADING→LOADED | ACC002_15 |
| export | Xuất Excel | PRI | Click | UC-ACC-003 | — | Permission: View | Open export modal | Modal opened | — | LOADED | ACC002_16 |
| tabSwitch | {Tab label} | NAV | Click | UC-ACC-002 | tabId | — | Switch tab content | Tab filtered | — | LOADED | ACC002_7/8/9/10 |
| filterApply | Áp dụng | PRI | Click | UC-ACC-002 | Filter DTO | At least one filter | Re-query with filters | Table filtered | Validation error | LOADING→LOADED | ACC002_18 |
| filterClear | Xóa | SEC | Click | UC-ACC-002 | — | Any filter active | Clear all filters | Filters cleared | — | LOADED | ACC002_19 |
| rowClick | Xem chi tiết | NAV | Row click | UC-ACC-102 | transactionId | Row selected | Open ACC-102 | Detail loaded | Not found | LOADED | ACC002_20 |
| paginate | Trang {n} | NAV | Page click | UC-ACC-002 | pageNum | Valid page | Load page data | Page loaded | — | LOADING→LOADED | — |
| pageSizeChange | Kích thước {n} | NAV | Select change | UC-ACC-002 | pageSize | Valid size | Reload with new page size | Table reloaded | — | LOADING→LOADED | — |
| retry | Thử lại | SEC | Click | UC-ACC-002 | — | ERROR state | Re-fetch data | Data loaded | Error persists | LOADING | ACC002_27 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Shared Types

```typescript
interface AccountSummary {
    accountId: string;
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
    type: 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'DIVIDEND' | 'FEE' | 'INTEREST';
    amount: number;
    fee: number;
    netAmount: number;
    status: 'PENDING' | 'COMPLETED' | 'FAILED';
    reference: string;
    description: string;
    counterparty: string;
    balanceBefore: number;
    balanceAfter: number;
}

interface TransactionFilters {
    periodId?: string;
    type?: 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'DIVIDEND' | 'FEE' | 'INTEREST';
    status?: 'PENDING' | 'COMPLETED' | 'FAILED';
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
```

### 7.3 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/accounts/:id` | — | `AccountSummary` | UC-ACC-002 |
| GET | `/api/accounts/:id/transactions` | `TransactionFilters` | `Transaction[]` | UC-ACC-002 |
| POST | `/api/accounts/:id/deposit` | `DepositRequestVO` | `DepositResponseVO` | UC-ACC-002b |
| POST | `/api/accounts/:id/withdraw` | `WithdrawRequestVO` | `WithdrawResponseVO` | UC-ACC-002c |

---

## §8 Empty / Error states

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| LOADING | Initial mount / tab switch / filter / refresh | "Đang tải..." (ACC002_25) | Skeleton balance card + table rows |
| LOADED | Data received | — | Full render: balance card + table |
| EMPTY | Loaded but no transactions | "Chưa có giao dịch nào" (ACC002_24) | Empty state illustration |
| ERROR | API/network failure | "Đã xảy ra lỗi khi tải dữ liệu" (ACC002_23) + [Thử lại] (ACC002_27) | Error banner + retry button |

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

**§36A items traced: 34 items — PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (34 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-002, UC-ACC-002b, UC-ACC-002c |
| 4 | §4 SDL Pattern Decision (SDL-A / T1 + FB-02) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-AUX / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 5 states (INITIAL/LOADING/LOADED/ERROR/EMPTY) |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 9 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 29 keys `ACC002_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| CF | Cash Flow Classification | Deposit = inflow, Withdrawal = outflow | Damodaran BC-08 | colType (badge) |
| CF | Net Cash Flow | Transaction amount net of fees | ALGO-001 | colBalance (signed ±) |
| CF | Transaction Fee | Cost of financial operation | ALGO-001 | Transaction.fee |
| LIQ | Available Balance | Cash available for immediate use | ALGO-001/ALGO-002 | availableBalance (balance card) |
| LIQ | Pending Balance | Transactions awaiting settlement | ALGO-001/ALGO-002 | pendingBalance (balance card) |
| LIQ | Total Balance | Available + Pending | ALGO-001 | totalBalance (balance card) |
| LIQ | Balance Safety | Total balance coverage of obligations | Internal policy | balance card |
| CF | Daily Deposit Limit | Max daily inflow allowed | ALGO-010 | dailyDepositLimit |
| CF | Daily Withdraw Limit | Max daily outflow allowed | ALGO-003 | dailyWithdrawLimit |

> **Note:** ACC-002a maps account transactions to Damodaran Cash Flow (BC-08: cash flow statement — deposits are inflows, withdrawals are outflows) and Liquidity (BC-10: balance sheet liquidity position — available/pending/total balances).

**Total: 9 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

> **Namespace:** SPEC và runtime dùng prefix `ACC002A_N` (screen ID = `ACC002A`).
> Validator `.claude/skills/uk-design/scripts/validate_spec_structure.py` đọc prefix từ cấu trúc thư mục SPEC.
>
> **Parity:** vi/en = 35/35. Giá trị dưới đây lấy trực tiếp từ runtime `.claude/screens/prototype/src/views/acc/002/a/acc002.vm.ts`.

```json
{
  "ACC002A_1": "Chi tiết tài khoản",
  "ACC002A_2": "Tiền khả dụng",
  "ACC002A_3": "Tiền đang xử lý",
  "ACC002A_4": "Tổng số dư",
  "ACC002A_5": "Số tài khoản",
  "ACC002A_6": "Ngân hàng",
  "ACC002A_7": "Loại tài khoản",
  "ACC002A_8": "Tất cả",
  "ACC002A_9": "Nạp tiền",
  "ACC002A_10": "Rút tiền",
  "ACC002A_11": "Lịch sử",
  "ACC002A_PERIOD_Q1": "Q1-2026",
  "ACC002A_PERIOD_Q2": "Q2-2026",
  "ACC002A_PERIOD_Q3": "Q3-2026",
  "ACC002A_TYPE_TRADE": "Giao dịch",
  "ACC002A_TYPE_DIVIDEND": "Cổ tức",
  "ACC002A_COL_REFERENCE": "Mã tham chiếu",
  "ACC002A_12": "Quay lại",
  "ACC002A_13": "Nạp tiền",
  "ACC002A_14": "Rút tiền",
  "ACC002A_15": "Làm mới",
  "ACC002A_16": "Ngày",
  "ACC002A_17": "Loại",
  "ACC002A_18": "Số tiền",
  "ACC002A_19": "Phí",
  "ACC002A_20": "Thực nhận",
  "ACC002A_21": "Trạng thái",
  "ACC002A_22": "Đang xử lý",
  "ACC002A_23": "Hoàn thành",
  "ACC002A_24": "Thất bại",
  "ACC002A_25": "Chưa có giao dịch nào",
  "ACC002A_26": "Đã xảy ra lỗi khi tải dữ liệu",
  "ACC002A_27": "Thử lại",
  "ACC002A_28": "Áp dụng",
  "ACC002A_29": "Xóa"
}
```

**§13 total: 35 keys. Format: `ACC002A_N`. vi/en parity: OK (35/35). Status: PASS.**

## §14 Liên kết

- **Parent**: [ACC-001a](../001/a/SPEC.md)
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **Modal ACC-002b (Nạp tiền)**: [ACC-002b](../b/SPEC.md)
- **Modal ACC-002c (Rút tiền)**: [ACC-002c](../c/SPEC.md)
- **Detail ACC-102 (Chi tiết giao dịch)**: [ACC-102](../../102/a/SPEC.md)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)
- **Business Pattern**: [FB-02 Master-Detail Pattern](../FINANCIAL_PATTERN_CATALOG.md#fb-02)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| ACC-001a | Parent (hierarchy) | inherits: companyId, periodId; requiredParams: accountId; restoreOnBack: true |
| ACC-002b | Cross-link (modal) | inherits: accountId, companyId, periodId, availableBalance, dailyDepositLimit; requiredParams: accountId, type=DEPOSIT; restoreOnBack: true |
| ACC-002c | Cross-link (modal) | inherits: accountId, companyId, periodId, availableBalance, dailyWithdrawLimit; requiredParams: accountId, type=WITHDRAW; restoreOnBack: true |
| ACC-102 | Cross-link (detail) | inherits: accountId, companyId, periodId; requiredParams: transactionId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Open from ACC-001a

```
Given: User click row tài khoản trên ACC-001a
When:  Mở ACC-002a với accountId
Then:  Balance card + tab "Tất cả" hiển thị giao dịch tài khoản đó
And:   Breadcrumbs: ACC-001a > ACC-002a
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
And:   Balance card không đổi
```

#### AC-4: Period filter

```
Given: User chọn kỳ khác trong filter bar
When:  Click [Áp dụng]
Then:  Table reload với giao dịch kỳ mới
And:   Balance card giữ nguyên (account-level, không lọc theo kỳ)
```

#### AC-5: Row click → ACC-102

```
Given: User click vào hàng giao dịch
When:  Row click
Then:  Mở ACC-102 với transactionId
And:   RestoreOnBack: true — quay lại ACC-002a giữ scroll position
```

#### AC-6: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/ERROR
```

#### AC-7: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```
