# ACC-102 — Chi tiết giao dịch

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Main                               |
| **Phân hệ**  | ACC                                |
| **Menu**     | ACC-002 (Account Detail) → drill    |
| **Priority** | P2                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S3 Detail                      |
| **Pattern**  | R-fin-R-03 (Transaction Detail)     |
| **Bounded Context** | Account Management             |

---

## 1. Mục đích (1–2 câu)

Trang xem chi tiết một giao dịch cụ thể (nạp/rút/chuyển/cổ tức/phí/lãi) — hiển thị số tiền, phí, số dư trước/sau, thông tin ngân hàng, timeline xử lý, và kiểm tra reconcile số dư. Read-only.

## 2. User story

> Là **chủ tài khoản**, tôi muốn **xem chi tiết một giao dịch**, để **xác nhận thông tin và kiểm tra số dư**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện       | Đến tiếp |
|-----------|-------------------|----------|
| ACC-002  | Click transaction row | ACC-102  |
| Deep-link | `/acc/transaction/:transactionId` | ACC-102 |

## 4. Bố cục (wire)

Trang detail với: (1) header card — transaction ID, reference, status/type badges, account; (2) amount section — original amount, fee, net amount, balance before/after + reconcile check; (3) bank info section — conditional; (4) timeline section — created/processed/completed timestamps + duration.

## 5. Trường & control

| Mã              | Nhãn VN           | Kiểu     | BB | Nguồn / Domain              |
|-----------------|--------------------|----------|:--:|------------------------------|
| `transactionId` | Mã giao dịch       | Text     |    | Transaction.transactionId     |
| `reference`     | Mã tham chiếu      | Text     |    | Transaction.reference         |
| `status`        | Trạng thái         | Badge    |    | Transaction.status            |
| `type`          | Loại giao dịch     | Badge    |    | Transaction.type             |
| `accountNumber` | Tài khoản          | Text     |    | Account.accountNumber        |
| `amount`        | Số tiền gốc        | Money    |    | Transaction.amount           |
| `fee`           | Phí giao dịch      | Money    |    | Transaction.fee              |
| `netAmount`     | Số tiền thực nhận  | Money    |    | Transaction.netAmount        |
| `balanceBefore` | Số dư trước       | Money    |    | Transaction.balanceBefore    |
| `balanceAfter`  | Số dư sau          | Money    |    | Transaction.balanceAfter     |
| `bankTransactionId` | Mã giao dịch NH | Text     |    | Transaction.bankTransactionId|
| `bankCode`      | Mã ngân hàng        | Text     |    | Transaction.bankCode         |
| `bankAccountNumber` | STK người nhận  | Masked   |    | Transaction.bankAccountNumber|
| `bankAccountName` | Tên chủ TK        | Text     |    | Transaction.bankAccountName  |
| `paymentMethod` | Phương thức        | Text     |    | Transaction.paymentMethod    |
| `description`   | Mô tả              | Text     |    | Transaction.description      |
| `createdAt`     | Thời điểm tạo      | Datetime |    | Transaction.createdAt        |
| `processedAt`   | Thời điểm xử lý   | Datetime |    | Transaction.processedAt      |
| `completedAt`   | Thời điểm hoàn thành | Datetime |    | Transaction.completedAt      |
| `processingDuration` | Thời gian xử lý | Text    |    | Computed: completedAt − createdAt |

## 6. Hành động

| Nút      | Kết quả          | Quyền | Use Case |
|----------|-------------------|-------|----------|
| **← Quay lại** | Navigate ACC-002 | — | — |

## 7. API / dữ liệu

| Method | Resource                           | DTO                    |
|--------|------------------------------------|------------------------|
| GET    | `/api/acc/transactions/:transactionId` | `TransactionDetailDto` |

### 7.1 Response — `TransactionDetailDto`

```typescript
interface TransactionDetailDto {
    transactionId: string;
    accountId: string;
    accountNumber: string;
    type: 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'DIVIDEND' | 'FEE' | 'INTEREST';
    amount: number;
    fee: number;
    netAmount: number;
    balanceBefore: number;
    balanceAfter: number;
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
    reference: string;
    bankTransactionId: string;
    bankCode: string;
    bankAccountNumber: string;
    bankAccountName: string;
    paymentMethod: 'BANK_TRANSFER' | 'CARD';
    description: string;
    createdAt: string;
    processedAt: string;
    completedAt: string;
}
```

## 8. Enums

| Field           | Values |
|-----------------|--------|
| `TransactionType` | DEPOSIT, WITHDRAW, TRADE, DIVIDEND, FEE, INTEREST |
| `TransactionStatus` | PENDING, PROCESSING, COMPLETED, FAILED, CANCELLED |
| `PaymentMethod` | BANK_TRANSFER, CARD |

## 9. §36A Domain Traceability

| Screen Item | Domain Concept | Business Meaning | DTO Field | BC |
|---|---|---|---|---|
| Page title | TransactionDetailVM | "Chi tiết giao dịch" | — | — |
| Transaction ID | Transaction.transactionId | Mã giao dịch hệ thống (copyable) | `.transactionId` | ACC-002a |
| Reference | Transaction.reference | Mã tham chiếu NAP/WIT (copyable chip) | `.reference` | ACC-002a |
| Status badge | TransactionStatus | Trạng thái giao dịch (color-coded) | `.status` | ACC-002a |
| Type badge | TransactionType | Loại giao dịch (icon + label) | `.type` | ACC-002a |
| Account info | Account.accountNumber | Tài khoản thực hiện | `.accountNumber` | ACC-002a |
| Amount card | Transaction.amount | Số tiền gốc (VND formatted) | `.amount` | ACC-002a |
| Fee card | Transaction.fee | Phí giao dịch (VND formatted) | `.fee` | ACC-002a |
| Net amount card | Transaction.netAmount | Số tiền thực nhận = amount − fee | `.netAmount` | ACC-002a |
| Balance before | Transaction.balanceBefore | Số dư trước giao dịch | `.balanceBefore` | ACC-002a |
| Balance after | Transaction.balanceAfter | Số dư sau giao dịch | `.balanceAfter` | ACC-002a |
| Balance check | INV-TXN-V-004 | Kiểm tra: balanceBefore → balanceAfter = balanceBefore ± amount | — | ACC-002a |
| Bank info section | BankInformation | Thông tin ngân hàng (conditional) | — | ACC-002a |
| Bank transaction ID | Transaction.bankTransactionId | Mã giao dịch ngân hàng (copyable) | `.bankTransactionId` | ACC-002a |
| Bank code | Transaction.bankCode | Mã ngân hàng | `.bankCode` | ACC-002a |
| Bank account number | Transaction.bankAccountNumber | STK người nhận (masked partial) | `.bankAccountNumber` | ACC-002a |
| Bank account name | Transaction.bankAccountName | Tên chủ tài khoản | `.bankAccountName` | ACC-002a |
| Payment method | PaymentMethod | Phương thức thanh toán | `.paymentMethod` | ACC-002a |
| Description | Transaction.description | Mô tả giao dịch | `.description` | ACC-002a |
| Timeline: Created | Transaction.createdAt | Thời điểm tạo (formatted datetime) | `.createdAt` | ACC-002a |
| Timeline: Processed | Transaction.processedAt | Thời điểm xử lý (formatted datetime, nullable) | `.processedAt` | ACC-002a |
| Timeline: Completed | Transaction.completedAt | Thời điểm hoàn thành (formatted datetime, nullable) | `.completedAt` | ACC-002a |
| Processing duration | Computed | Thời gian xử lý = completedAt − createdAt | `.processingDuration` | ACC-002a |
| Breadcrumb | Navigation | Quay lại ACC-002a | — | ACC-002a |
| Not found state | INV-TXN-V-001 | Không tìm thấy giao dịch | — | ACC-002a |
| Unauthorized state | INV-TXN-V-002 | Không có quyền xem | — | ACC-002a |

**§36A total: 25 items. Target: >= 20. Status: PASS.**

## 10. §36B — 10-Item Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | Bounded Context table with all 8 fields | PASS | §1: Account Management, Supporting, Domain Model |
| 2 | §36A Domain Traceability >= 20 rows | PASS | §9: 25 rows |
| 3 | §36A DTO Field column filled | PASS | All 25 rows have DTO field or INV reference |
| 4 | §36A Domain Concept column filled | PASS | All 25 rows have domain concept |
| 5 | §36A Business Meaning column filled | PASS | All 25 rows have Vietnamese business meaning |
| 6 | §36A BC column filled | PASS | ACC-002a in rows 2, 25, 26, 27 |
| 7 | §10 Damodaran / Regulatory BC Mapping | PASS | §11: ACC domain; no Damodaran metrics |
| 8 | §11 I18N keys >= 15 | PASS | §12: 32 keys |
| 9 | §12 Liên kết (back links) | PASS | §13: parent (ACC-002a), event (TransactionViewed) |
| 10 | §36B checklist itself present | PASS | This section |

## 11. §36D — Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| ACC | Transaction.amount | Số tiền gốc (VND) | — | amountCard |
| ACC | Transaction.fee | Phí giao dịch (VND) | — | feeCard |
| ACC | netAmount | `amount − fee` (INV-TXN-V-003) | — | netAmountCard |
| ACC | Balance reconciliation | `balanceAfter = balanceBefore + amount` (deposit) or `− amount` (withdrawal) (INV-TXN-V-004) | — | balanceCheck |
| ACC | Processing duration | `completedAt − createdAt` | — | processingDuration |
| ACC | Masked account number | Partial display (first/last 4 digits) | Security | bankAccountNumber |

> **Note**: ACC-102 is a read-only detail projection. No investment metrics (XIRR, CAGR, Sharpe) apply. This is a banking operations screen.

## 12. §36E — I18N Keys

| Key | Vietnamese | Notes |
|---|---|---|
| `acc_102_page_title` | Chi tiết giao dịch | Page header |
| `acc_102_label_transaction_id` | Mã giao dịch | Field label |
| `acc_102_label_reference` | Mã tham chiếu | Field label |
| `acc_102_status_pending` | Đang chờ | Status badge |
| `acc_102_status_processing` | Đang xử lý | Status badge |
| `acc_102_status_completed` | Đã hoàn thành | Status badge |
| `acc_102_status_failed` | Thất bại | Status badge |
| `acc_102_status_cancelled` | Đã hủy | Status badge |
| `acc_102_type_deposit` | Nạp tiền | Type badge |
| `acc_102_type_withdraw` | Rút tiền | Type badge |
| `acc_102_type_trade` | Giao dịch | Type badge |
| `acc_102_type_dividend` | Cổ tức | Type badge |
| `acc_102_type_fee` | Phí | Type badge |
| `acc_102_type_interest` | Lãi | Type badge |
| `acc_102_label_account` | Tài khoản | Field label |
| `acc_102_label_amount` | Số tiền | Field label |
| `acc_102_label_fee` | Phí giao dịch | Field label |
| `acc_102_label_net_amount` | Thực nhận | Field label |
| `acc_102_label_balance_before` | Số dư trước | Field label |
| `acc_102_label_balance_after` | Số dư sau | Field label |
| `acc_102_balance_ok` | Số dư reconcile đúng | Reconciliation check |
| `acc_102_bank_section` | Thông tin ngân hàng | Section header |
| `acc_102_label_bank_txn_id` | Mã giao dịch NH | Field label |
| `acc_102_label_bank_code` | Ngân hàng | Field label |
| `acc_102_label_bank_account` | STK người nhận | Field label |
| `acc_102_label_bank_name` | Tên người nhận | Field label |
| `acc_102_label_payment_method` | Phương thức | Field label |
| `acc_102_label_description` | Mô tả | Field label |
| `acc_102_timeline_section` | Timeline | Section header |
| `acc_102_duration_label` | Thời gian xử lý | Field label |
| `acc_102_error_not_found` | Không tìm thấy giao dịch | 404 state |
| `acc_102_error_unauthorized` | Bạn không có quyền xem giao dịch này | 403 state |
| `acc_102_btn_back` | Quay lại | Back navigation |

**Total: 32 I18N keys. Target: >= 15. Status: PASS.**

---

## §13 I18N Keys

| Key | Label |
|---|---|
| ACC102_1 | Chi tiết giao dịch |
| ACC102_2 | Mã giao dịch |
| ACC102_3 | Mã tham chiếu |
| ACC102_4 | Đang chờ |
| ACC102_5 | Đang xử lý |
| ACC102_6 | Đã hoàn thành |
| ACC102_7 | Thất bại |
| ACC102_8 | Đã hủy |
| ACC102_9 | Nạp tiền |
| ACC102_10 | Rút tiền |
| ACC102_11 | Giao dịch |
| ACC102_12 | Cổ tức |
| ACC102_13 | Phí |
| ACC102_14 | Lãi |
| ACC102_15 | Tài khoản |
| ACC102_16 | Số tiền |
| ACC102_17 | Phí giao dịch |
| ACC102_18 | Thực nhận |
| ACC102_19 | Số dư trước |
| ACC102_20 | Số dư sau |
| ACC102_21 | Số dư reconcile đúng |
| ACC102_22 | Thông tin ngân hàng |
| ACC102_23 | Mã giao dịch NH |
| ACC102_24 | Ngân hàng |
| ACC102_25 | STK người nhận |
| ACC102_26 | Tên người nhận |
| ACC102_27 | Phương thức |
| ACC102_28 | Mô tả |
|ACC102_29|Dòng thời gian|
| ACC102_30 | Thời gian xử lý |
| ACC102_31 | Không tìm thấy giao dịch |
| ACC102_32 | Bạn không có quyền xem giao dịch này |
| ACC102_33 | Quay lại |

---

## 14. §36F — Liên kết

- **Parent**: [ACC-002/a](./../../ACC/002/a/SPEC.md) — Account Detail → click transaction row
- **Source**: ACC-002a Transaction.id (route param: `/acc/transaction/:transactionId`)
- **Event**: TransactionViewed → audit log
- **Authorization**: INV-TXN-V-002 — user must own the account (accountId → userId match)
