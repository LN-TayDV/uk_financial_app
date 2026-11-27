# ACC-102 — Entity Design

> **Bounded Context**: Account Management
> **Screen Type**: S2 — Transaction Detail (Read-only)
>
> Template: investment-architecture SKILL.md §40.

---

## CẤN BẰNG (Entity không được sinh từ screen / database / calculation)

Entity được định nghĩa từ **business concept** → **entity research** → **entity model**.
Không sinh từ UI display, schema DB, hay metric tính toán.

---

## 1. Entity Model

### 1.1 Transaction (Entity)

| Attribute     | Type       | Mô tả                  |
|---------------|------------|------------------------|
| `transactionId`| Identifier | Mã giao dịch (PK)      |
| `accountId`   | Identifier | Mã tài khoản (FK)      |
| `type`        | Enum       | Loại (DEPOSIT/WITHDRAW/TRADE/DIVIDEND/FEE/INTEREST) |
| `amount`      | Money      | Số tiền                |
| `currency`    | Currency   | Đơn vị tiền tệ         |
| `status`      | Enum       | Trạng thái (PENDING/COMPLETED/FAILED/CANCELLED) |
| `transactionDate`| DateTime | Thời gian giao dịch   |
| `description` | String     | Mô tả giao dịch        |
| `referenceId` | String?    | Mã tham chiếu (nếu có) |
| `createdAt`   | DateTime   | Thời gian tạo          |

**Lifecycle**: PENDING → COMPLETED / FAILED / CANCELLED

> ACC-102: Xem chi tiết đầy đủ của một giao dịch đơn lẻ (nạp/rút/giao dịch/lãi suất/phí).

---

## 2. Value Objects

### 2.1 TransactionVO (VO)

| Attribute   | Type       | Mô tả              |
|-------------|------------|--------------------|
| `id`        | Identifier | Mã giao dịch       |
| `typeLabel` | String     | Nhãn loại giao dịch |
| `amount`    | Money      | Số tiền đã format  |
| `statusLabel`| String    | Nhãn trạng thái     |
| `dateLabel` | String     | Nhãn ngày đã format |

> ACC-102: VO hiển thị chi tiết giao dịch trên màn hình.

---

## 3. Enums

| ID   | Enum           | Values                                          | Mô tả             |
|------|----------------|-------------------------------------------------|-------------------|
| E-01 | `TransactionType` | `DEPOSIT`, `WITHDRAW`, `TRADE`, `DIVIDEND`, `FEE`, `INTEREST` | Loại giao dịch |
| E-02 | `TransactionStatus` | `PENDING`, `COMPLETED`, `FAILED`, `CANCELLED` | Trạng thái giao dịch |

---

## 4. Relationships

```text
Transaction (1)
  │→ references Account (n:1) — giao dịch của 1 tài khoản

Account (1)
  │→ owns Transaction (*) — nhiều giao dịch trên 1 tài khoản
```

### 4.1 Relationship → UI

```text
Transaction
  ├─(type) → Loại giao dịch
  ├─(amount) → Số tiền
  ├─(currency) → Đơn vị tiền tệ
  ├─(status) → Trạng thái giao dịch
  ├─(transactionDate) → Thời gian giao dịch
  └─(description) → Mô tả chi tiết
```

---

## 5. Entity → Screen Item mapping

| Entity | Screen Item        | DTO Field           | Use Case   |
|--------|--------------------|---------------------|------------|
| Transaction | Mã giao dịch      | transaction.id      | UC-ACC-102 |
| Transaction | Loại giao dịch    | transaction.typeLabel | UC-ACC-102 |
| Transaction | Số tiền           | transaction.amount  | UC-ACC-102 |
| Transaction | Tiền tệ           | transaction.currency | UC-ACC-102 |
| Transaction | Trạng thái        | transaction.statusLabel | UC-ACC-102 |
| Transaction | Thời gian         | transaction.dateLabel | UC-ACC-102 |
| Transaction | Mô tả             | transaction.description | UC-ACC-102 |

---

## 6. Entity lifecycle relevant to ACC-102

### 6.1 Transaction lifecycle

```text
PENDING (đang xử lý)
  ↓ (hoàn tất)
COMPLETED (hoàn thành)
  ↓ (lỗi)
FAILED (thất bại)
  ↓ (hủy)
CANCELLED (đã hủy)
```

---

## 7. Domain Service

### 7.1 TransactionService

| Method                        | Input                    | Output       | Domain Rule |
|-------------------------------|--------------------------|--------------|-------------|
| `getTransaction(transactionId)` | transactionId          | `TransactionVO` | Read-only |
| `getTransactionsByAccount(accountId)` | accountId        | `TransactionVO[]` | Read-only |

### 7.2 Application Service

| Service                                | Methods                                                                 |
|----------------------------------------|-------------------------------------------------------------------------|
| `TransactionDetailApplicationService`  | `getTransactionDetail(request: TransactionRequest): TransactionResponse` |

Flow: Request DTO → Application Service → TransactionService (domain logic) → Result DTO → Screen VM

---

## 8. Domain events visible on screen

| Event              | Screen effect                  |
|--------------------|--------------------------------|
| `TransactionViewed` | Ghi nhật ký xem chi tiết     |
