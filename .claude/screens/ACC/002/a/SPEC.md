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

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: [← Back] "Tài khoản chính" + [Nạp] [Rút]       │
├─────────────────────────────────────────────────────────────────┤
│ Balance Card                                                   │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Tiền khả dụng: 50.000.000 đ                             ││
│ │ Tiền đang xử lý: 5.000.000 đ                            ││
│ │ Tổng: 55.000.000 đ                                      ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Account Info                                                  │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Số tài khoản: 1234567890                                 ││
│ │ Ngân hàng: VietinBank                                    ││
│ │ Loại: Tài khoản chính                                   ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Tabs: [Tất cả] [Nạp tiền] [Rút tiền] [Giao dịch]      │
├─────────────────────────────────────────────────────────────────┤
│ Transaction Table                                              │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Ngày  | Loại     | Số tiền    | Trạng thái           ││
│ ├───────┼──────────┼─────────────┼───────────────────────┤│
│ │ 19/09 │ Nạp tiền│ +10.000.000│ Hoàn thành          ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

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

## 9. Liên kết

- Parent: [ACC-001a](../001/a/SPEC.md)
- Deposit Modal: [ACC-002b](../b/SPEC.md)
- Withdraw Modal: [ACC-002c](../c/SPEC.md)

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

**Total: 24 items. Target: >= 15. Status: PASS.**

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
| 1 | Header: title + action buttons | PASS |
| 2 | Balance card: 3 metrics displayed | PASS |
| 3 | Account info: number, bank, type | PASS |
| 4 | Tab navigation for transaction types | PASS |
| 5 | Transaction table: 6 columns | PASS |
| 6 | Loading state: skeleton | PASS |
| 7 | Error state: message + retry | PASS |
| 8 | Empty state: "Chưa có giao dịch" | PASS |
| 9 | Liên kết section present | PASS |
| 10 | Screen item traceability ≥ 15 items | PASS (24 items) |

---

## 18. Liên kết

- Parent: [ACC-001a](../001/a/SPEC.md) — Account List
- Modal nạp tiền: [ACC-002b](../b/SPEC.md)
- Modal rút tiền: [ACC-002c](../c/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
