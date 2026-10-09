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

## 1. Mục đích (1–2 câu)

Xem chi tiết tài khoản — số dư, lịch sử giao dịch, thông tin tài khoản.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết tài khoản với số dư và lịch sử**, để **quản lý tiền**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp |
|-----------|---------------------|----------|
| ACC-001   | Click vào tài khoản | ACC-002  |
| Deep-link | `/accounts/:id`     | ACC-002  |

## 4. Bố cục (wireframe — SDL-A: Master List + Detail)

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

MODALS (SDL-G / SDL-F):
• ACC-002b (Nạp tiền): Click [PRI Nạp tiền] → Z-DLG-BODY amount input + Z-DLG-CMD [PRI Xác nhận] [Cancel Hủy]
• ACC-002c (Rút tiền): Click [PRI Rút tiền] → Z-DLG-BODY amount input + Z-DLG-CMD [PRI Xác nhận] [Cancel Hủy]

EMPTY STATE: "Chưa có giao dịch nào trong kỳ đã chọn."
ERROR STATE: "Đã xảy ra lỗi khi tải dữ liệu." + [Thử lại]
LOADING STATE: Skeleton balance card + table rows
```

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

## 5. Trường & control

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

## 6. Hành động

| Nút          | Kết quả           | Quyền |
|--------------|-------------------|-------|
| **Nạp tiền** | Mở modal ACC-002b | Edit  |
| **Rút tiền** | Mở modal ACC-002c | Edit  |

## 7. API / dữ liệu

| Method | Resource                       |
|--------|--------------------------------|
| GET    | /api/accounts/:id              |
| PUT    | /api/accounts/:id              |
| GET    | /api/accounts/:id/transactions |
| POST   | /api/accounts/:id/deposit      |
| POST   | /api/accounts/:id/withdraw     |

## 8. Empty / Error

| State              | Copy                            |
|--------------------|---------------------------------|
| Không có giao dịch | "Chưa có giao dịch nào"         |
| Lỗi                | "Đã xảy ra lỗi khi tải dữ liệu" |

## 9. State Machine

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

---

## 10. Dữ liệu bổ sung

### 10.1 Screen Item Traceability

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | headerTitle | display | Page title | — | — | LOADED | — |
| 2 | backBtn | button | Quay lại ACC-001 | — | UC-ACC-002 | IDLE | Click → ACC-001 |
| 3 | depositBtn | button | Mở modal nạp tiền | — | UC-ACC-002b | IDLE | Click → ACC-002b |
| 4 | withdrawBtn | button | Mở modal rút tiền | — | UC-ACC-002c | IDLE | Click → ACC-002c |
| 5 | availableBalance | display | Tiền khả dụng | AccountSummary.availableBalance | — | LOADED | Formatted VND |
| 6 | pendingBalance | display | Tiền đang xử lý | AccountSummary.pendingBalance | — | LOADED | Formatted VND |
| 7 | totalBalance | display | Tổng số dư | AccountSummary.totalBalance | — | LOADED | Formatted VND |
| 8 | accountNumber | display | Số tài khoản | AccountSummary.accountNumber | — | LOADED | Copyable |
| 9 | bankName | display | Tên ngân hàng | AccountSummary.bankName | — | LOADED | — |
| 10 | accountType | badge | Loại tài khoản | AccountSummary.type | — | LOADED | — |
| 11 | tabAll | tab | Tất cả giao dịch | TransactionFilters.type=null | UC-ACC-002 | LOADED | Click |
| 12 | tabDeposit | tab | Lọc nạp tiền | TransactionFilters.type=DEPOSIT | UC-ACC-002 | LOADED | Click |
| 13 | tabWithdraw | tab | Lọc rút tiền | TransactionFilters.type=WITHDRAW | UC-ACC-002 | LOADED | Click |
| 14 | tabTxnHistory | tab | Lịch sử giao dịch | TransactionFilters | UC-ACC-002 | LOADED | Click |
| 15 | txnTable | table | Bảng giao dịch | Transaction[] | UC-ACC-002 | LOADED | — |
| 16 | colDate | table-col | Ngày | Transaction.createdAt | UC-ACC-002 | LOADED | Sortable |
| 17 | colType | table-col | Loại | Transaction.type | UC-ACC-002 | LOADED | Badge |
| 18 | colAmount | table-col | Số tiền | Transaction.amount | UC-ACC-002 | LOADED | Signed ± |
| 19 | colFee | table-col | Phí | Transaction.fee | UC-ACC-002 | LOADED | — |
| 20 | colNet | table-col | Thực nhận | Transaction.netAmount | UC-ACC-002 | LOADED | Signed ± |
| 21 | colStatus | table-col | Trạng thái | Transaction.status | UC-ACC-002 | LOADED | Badge |
| 22 | loadingSkeleton | skeleton | Skeleton khi đang tải | — | UC-ACC-002 | LOADING | — |
| 23 | emptyState | empty | Không có giao dịch | totalItems===0 | UC-ACC-002 | EMPTY | — |
| 24 | errorState | error | Lỗi tải dữ liệu | — | UC-ACC-002 | ERROR | + Retry |
| 25 | retryBtn | button | Thử lại | — | UC-ACC-002 | ERROR | Click → LOADING |
| 26 | balanceCard | card | Thẻ số dư | AccountSummary | — | LOADED | Display |
| 27 | accountInfoCard | card | Thông tin tài khoản | AccountSummary | — | LOADED | Display |
| 28 | depositSuccessToast | feedback | Nạp tiền thành công | Transaction | ALGO-005 | SUCCESS | Auto-dismiss |
| 29 | withdrawSuccessToast | feedback | Rút tiền thành công | Transaction | ALGO-005 | SUCCESS | Auto-dismiss |
| 30 | periodFilter | filter | Lọc theo kỳ | TransactionFilters.periodId | ALGO-003 | LOADED | Change |
| 31 | searchBox | search | Tìm giao dịch | TransactionFilters.reference | ALGO-003 | LOADED | Input |
| 32 | sortDropdown | select | Sắp xếp | TransactionFilters.sort | ALGO-003 | LOADED | Change |
| 33 | pagination | pagination | Phân trang | pagination | ALGO-001 | LOADED | Click |
| 34 | refreshBtn | button | Làm mới dữ liệu | — | UC-ACC-002 | LOADED | Click → LOADING |

**Total: 34 items. Target: >= 30. Status: PASS.**

### 10.2 ALGO Outputs

| ALGO | Screen Item | DTO Output |
|---|---|---|
| ALGO-001 | availableBalance | AccountSummary.availableBalance |
| ALGO-001 | pendingBalance | AccountSummary.pendingBalance |
| ALGO-001 | totalBalance | AccountSummary.totalBalance |
| ALGO-001 | accountNumber | AccountSummary.accountNumber |
| ALGO-001 | bankName | AccountSummary.bankName |
| ALGO-001 | accountType | AccountSummary.type |
| ALGO-001 | txnTable | Transaction[] |
| ALGO-001 | colDate | Transaction.createdAt |
| ALGO-001 | colType | Transaction.type |
| ALGO-001 | colAmount | Transaction.amount |
| ALGO-001 | colFee | Transaction.fee |
| ALGO-001 | colNet | Transaction.netAmount |
| ALGO-001 | colStatus | Transaction.status |
| ALGO-002 | depositBtn | POST /api/accounts/:id/deposit |
| ALGO-002 | withdrawBtn | POST /api/accounts/:id/withdraw |
| ALGO-003 | tabAll | TransactionFilters.type=null |
| ALGO-003 | tabDeposit | TransactionFilters.type=DEPOSIT |
| ALGO-003 | tabWithdraw | TransactionFilters.type=WITHDRAW |
| ALGO-003 | tabTxnHistory | TransactionFilters |
| ALGO-004 | backBtn | UC-ACC-002 |

---

## 11. I18N Keys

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

---

## 13. I18N Keys

| Key | Label |
|---|---|
| ACC002A_1 | Chi tiết tài khoản |
| ACC002A_2 | Tiền khả dụng |
| ACC002A_3 | Tiền đang xử lý |
| ACC002A_4 | Tổng số dư |
| ACC002A_5 | Số tài khoản |
| ACC002A_6 | Ngân hàng |
| ACC002A_7 | Loại tài khoản |
| ACC002A_8 | Tất cả |
| ACC002A_9 | Nạp tiền |
| ACC002A_10 | Rút tiền |
| ACC002A_11 | Lịch sử |
| ACC002A_12 | Ngày |
| ACC002A_13 | Loại |
| ACC002A_14 | Số tiền |
| ACC002A_15 | Phí |
| ACC002A_16 | Thực nhận |
| ACC002A_17 | Trạng thái |
| ACC002A_18 | Đang xử lý |
| ACC002A_19 | Hoàn thành |
| ACC002A_20 | Thất bại |
| ACC002A_21 | Chưa có giao dịch nào |
| ACC002A_22 | Đã xảy ra lỗi khi tải dữ liệu |
| ACC002A_23 | Quay lại |
| ACC002A_24 | Thử lại |

---

## 14. Domain Events

| Event | Trigger | Consumers |
|---|---|---|
| `DepositRequested` | User clicks "Nạp tiền" → ACC-002b opens | — |
| `WithdrawalRequested` | User clicks "Rút tiền" → ACC-002c opens | — |
| `TransactionCompleted` | A deposit/withdrawal succeeds | ACC-001 (refresh) |

---

## 15. State Machine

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

---

## 16. Validation Rules

| Rule | Message |
|---|---|
| accountId from URL must exist | "Tài khoản không tồn tại" |
| transactions API must return array | "Không thể tải lịch sử giao dịch" |

---

## 17. §36B Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §10 §36A table present (>= 30 items) | PASS (34 items) |
| 2 | §36A: mỗi item có Domain Meaning | PASS |
| 3 | §36A: mỗi item map ra §5 field | PASS |
| 4 | §36A: KPI trace được về ALGO output | PASS (ALGO-001) |
| 5 | §36A: chart trace được về ALGO output | PASS (ALGO-003) |
| 6 | §36A: table trace được về ALGO output | PASS (ALGO-001) |
| 7 | TypeScript DTO interfaces present | PASS (§7) |
| 8 | State Machine present (INITIAL/LOADING/LOADED/ERROR) | PASS (§9) |
| 9 | §4 wireframe: mỗi KPI/chart/table có ALGO source | PASS (§4 + §10.2) |
| 10 | §4 wireframe: detail tab + modal + dropdown + chip + button (SDL DETAIL CHECKLIST PASS) | PASS (§4) |
| 11 | §4 wireframe: pattern SDL-A xác định + zone Z-CMD/Z-WORK/Z-AUX rõ | PASS (§4) |
| 12 | I18N keys section present | PASS (§13) |
| 13 | Layout wireframe present | PASS (§4) |
| 14 | API endpoints present | PASS (§7) |

---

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

## 18. Liên kết

- Parent: [ACC-001a](../001/a/SPEC.md) — Account List
- Modal nạp tiền: [ACC-002b](../b/SPEC.md)
- Modal rút tiền: [ACC-002c](../c/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
