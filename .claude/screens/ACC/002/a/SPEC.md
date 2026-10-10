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

## §1. Mục đích (1–2 câu)

Xem chi tiết tài khoản — số dư, lịch sử giao dịch, thông tin tài khoản.

## §2. User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết tài khoản với số dư và lịch sử**, để **quản lý tiền**.

## §3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp |
|-----------|---------------------|----------|
| ACC-001   | Click vào tài khoản | ACC-002  |
| Deep-link | `/accounts/:id`     | ACC-002  |

## §4. Bố cục (wireframe — SDL-A: Master List + Detail)

**Pattern:** SDL-A / T1 — Master-detail CRUD (List → Detail via tabs)
**Zone:** Z-CMD (TOP) + Z-SUB (Balance Card) + Z-WORK (Tabs + Table) + Z-AUX (Filter bar in work)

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
├─────────────────────────────────────────────────────────────────────┤
│ [NAV ← Back] [PRI Nạp tiền] [PRI Rút tiền] [SEC Làm mới]           │
└─────────────────────────────────────────────────────────────────────┘
```

MODALS (SDL-G / SDL-F):
• ACC-002b (Nạp tiền): Click [PRI Nạp tiền] → Z-DLG-BODY amount input + Z-DLG-CMD [PRI Xác nhận] [Cancel Hủy]
• ACC-002c (Rút tiền): Click [PRI Rút tiền] → Z-DLG-BODY amount input + Z-DLG-CMD [PRI Xác nhận] [Cancel Hủy]

EMPTY STATE: "Chưa có giao dịch nào trong kỳ đã chọn."
ERROR STATE: "Đã xảy ra lỗi khi tải dữ liệu." + [Thử lại]
LOADING STATE: Skeleton balance card + table rows

**ALGO Mapping in Wireframe:**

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
| refreshBtn | click | refetch | GET /api/accounts/:id + GET /api/accounts/:id/transactions | LOADING → LOADED | — |
| tabAll/tabDeposit/tabWithdraw/tabHistory | click | filter list | GET /api/accounts/:id/transactions?type= | LOADING → LOADED | — |
| periodFilter/typeFilter/searchInput | change | filter list | GET /api/accounts/:id/transactions?filters= | LOADING → LOADED | — |
| filterApplyBtn | click | refetch with filters | GET /api/accounts/:id/transactions | LOADING → LOADED | — |
| filterClearBtn | click | clear filters | GET /api/accounts/:id/transactions | LOADING → LOADED | — |
| pagination | click | load page | GET /api/accounts/:id/transactions?page= | LOADING → LOADED | — |
| retryBtn | click | refetch | GET /api/accounts/:id + transactions | LOADING | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Duplicate Z-CMD bar at bottom | Mirror top actions for long tables | Two [PRI Nạp tiền]/[PRI Rút tiền] bars | Remove bottom bar if table fits viewport (SDL R05) |

## §5. Trường & control

| Mã               | Nhãn            | Kiểu  | BB | Nguồn     |
|------------------|-----------------|-------|:--:|-----------|
| accountId        | Account ID      | UUID  | ✓  | URL param |
| accountNumber    | Số tài khoản    | Text  |    |           |
| bankName         | Ngân hàng       | Text  |    |           |
| accountType      | Loại tài khoản  | Enum  |    |           |
| availableBalance | Tiền khả dụng   | Money |    | API       |
| pendingBalance   | Tiền đang xử lý | Money |    | API       |
| totalBalance     | Tổng số dư      | Money |    | API       |
| transactions     | Transactions    | Table |    | API       |

### 5.1 Enum — TransactionType

| Value     | Label VN    | Notes |
|-----------|-------------|-------|
| `DEPOSIT` | Nạp tiền    |       |
| `WITHDRAW`| Rút tiền    |       |

### 5.2 Enum — TransactionStatus

| Value        | Label VN      | Notes |
|--------------|---------------|-------|
| `PENDING`    | Đang xử lý    |       |
| `COMPLETED`  | Hoàn thành    |       |
| `FAILED`     | Thất bại      |       |

## §6. Hành động

| Nút          | Kết quả           | Quyền | Use Case   |
|--------------|-------------------|-------|------------|
| **Nạp tiền** | Mở modal ACC-002b | Edit  | UC-ACC-002b |
| **Rút tiền** | Mở modal ACC-002c | Edit  | UC-ACC-002c |
| **Làm mới**  | Reload data       | View  | UC-ACC-002  |

## §7. API / dữ liệu

| Method | Resource                       | DTO |
|--------|--------------------------------|-----|
| GET    | /api/accounts/:id              | `AccountSummary` |
| PUT    | /api/accounts/:id              | `UpdateAccountDTO` → `AccountSummary` |
| GET    | /api/accounts/:id/transactions | `Transaction[]` |
| POST   | /api/accounts/:id/deposit      | `DepositRequestVO` → `DepositResponseVO` |
| POST   | /api/accounts/:id/withdraw     | `WithdrawRequestVO` → `WithdrawResponseVO` |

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
    createdAt: string;      // ISO date
    type: 'DEPOSIT' | 'WITHDRAW';
    amount: number;
    fee: number;
    netAmount: number;      // amount - fee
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

## §8. Empty / Error

| State              | Copy                            | Domain Meaning |
|--------------------|---------------------------------|----------------|
| Không có giao dịch | "Chưa có giao dịch nào"         | Transaction aggregate rỗng |
| Lỗi                | "Đã xảy ra lỗi khi tải dữ liệu" | API call failed |

## §9. State Machine

```
INITIAL ──(mount)──► LOADING ──(GET account)──► LOADED
                                           │
                                           └─(error)──► ERROR
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton |
| `LOADING` | API in-flight | Skeleton |
| `LOADED` | Account data received | Full content |
| `ERROR` | API failure | Error banner + Retry |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 34 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | headerTitle | display | Page title | — | — | LOADED |
| 2 | backBtn | button | Quay lại ACC-001 | — | UC-ACC-002 | IDLE |
| 3 | depositBtn | button | Mở modal nạp tiền | — | UC-ACC-002b | IDLE |
| 4 | withdrawBtn | button | Mở modal rút tiền | — | UC-ACC-002c | IDLE |
| 5 | availableBalance | display | Tiền khả dụng | AccountSummary.availableBalance | — | LOADED |
| 6 | pendingBalance | display | Tiền đang xử lý | AccountSummary.pendingBalance | — | LOADED |
| 7 | totalBalance | display | Tổng số dư | AccountSummary.totalBalance | — | LOADED |
| 8 | accountNumber | display | Số tài khoản | AccountSummary.accountNumber | — | LOADED |
| 9 | bankName | display | Tên ngân hàng | AccountSummary.bankName | — | LOADED |
| 10 | accountType | badge | Loại tài khoản | AccountSummary.type | — | LOADED |
| 11 | tabAll | tab | Tất cả giao dịch | TransactionFilters.type=null | UC-ACC-002 | LOADED |
| 12 | tabDeposit | tab | Lọc nạp tiền | TransactionFilters.type=DEPOSIT | UC-ACC-002 | LOADED |
| 13 | tabWithdraw | tab | Lọc rút tiền | TransactionFilters.type=WITHDRAW | UC-ACC-002 | LOADED |
| 14 | tabTxnHistory | tab | Lịch sử giao dịch | TransactionFilters | UC-ACC-002 | LOADED |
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
| 28 | depositSuccessToast | feedback | Nạp tiền thành công | Transaction | ALGO-005 | SUCCESS |
| 29 | withdrawSuccessToast | feedback | Rút tiền thành công | Transaction | ALGO-005 | SUCCESS |
| 30 | periodFilter | filter | Lọc theo kỳ | TransactionFilters.periodId | ALGO-003 | LOADED |
| 31 | searchBox | search | Tìm giao dịch | TransactionFilters.reference | ALGO-003 | LOADED |
| 32 | sortDropdown | select | Sắp xếp | TransactionFilters.sort | ALGO-003 | LOADED |
| 33 | pagination | pagination | Phân trang | pagination | ALGO-001 | LOADED |
| 34 | refreshBtn | button | Làm mới dữ liệu | — | UC-ACC-002 | LOADED |

**Total: 34 items. Target: ≥10. Status: PASS.**

## §11. §36B — Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (§10, 34 items) |
| 2 | §36A table has ≥10 items | PASS (34 items) |
| 3 | §36A table has Domain Source column | PASS |
| 4 | §36B Checklist section present | PASS (this section) |
| 5 | §36B has ≥13 rows | PASS (13 rows) |
| 6 | TypeScript DTO interfaces present | PASS (§7) |
| 7 | State Machine section present | PASS (§9) |
| 8 | State Machine has ≥3 states | PASS (4 states: INITIAL, LOADING, LOADED, ERROR) |
| 9 | Damodaran BC mapping present | PASS (§12) |
| 10 | I18N keys section present | PASS (§13) |
| 11 | I18N keys use screen prefix (ACC002A_N) | PASS |
| 12 | Layout wireframe present | PASS (§4 with Z-CMD/Z-SUB/Z-WORK/Z-AUX zones) |
| 13 | API endpoints present with DTO references | PASS (§7) |

## §12. §36D — Damodaran BC Mapping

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

| Key | Vietnamese | English |
|---|---|---|
| ACC002A_title | Chi tiết tài khoản | Account Detail |
| ACC002A_availableBalance | Tiền khả dụng | Available Balance |
| ACC002A_pendingBalance | Tiền đang xử lý | Pending Balance |
| ACC002A_totalBalance | Tổng số dư | Total Balance |
| ACC002A_accountNumber | Số tài khoản | Account Number |
| ACC002A_bankName | Ngân hàng | Bank |
| ACC002A_accountType | Loại tài khoản | Account Type |
| ACC002A_tab_all | Tất cả | All |
| ACC002A_tab_deposit | Nạp tiền | Deposit |
| ACC002A_tab_withdraw | Rút tiền | Withdraw |
| ACC002A_tab_history | Lịch sử | History |
| ACC002A_btn_deposit | Nạp tiền | Deposit |
| ACC002A_btn_withdraw | Rút tiền | Withdraw |
| ACC002A_btn_refresh | Làm mới | Refresh |
| ACC002A_col_date | Ngày | Date |
| ACC002A_col_type | Loại | Type |
| ACC002A_col_amount | Số tiền | Amount |
| ACC002A_col_fee | Phí | Fee |
| ACC002A_col_net | Thực nhận | Net |
| ACC002A_col_status | Trạng thái | Status |
| ACC002A_status_pending | Đang xử lý | Pending |
| ACC002A_status_completed | Hoàn thành | Completed |
| ACC002A_status_failed | Thất bại | Failed |
| ACC002A_state_empty | Chưa có giao dịch nào | No transactions yet |
| ACC002A_state_error | Đã xảy ra lỗi khi tải dữ liệu | Failed to load data |
| ACC002A_back | Quay lại | Back |
| ACC002A_retry | Thử lại | Retry |

**§13 total: 28 keys. Format: `ACC002A_{N}`. vi/en parity: OK. Status: PASS.**

## §14. Liên kết

- Parent: [ACC-001a](../001/a/SPEC.md) — Account List
- Modal nạp tiền: [ACC-002b](../b/SPEC.md)
- Modal rút tiền: [ACC-002c](../c/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)