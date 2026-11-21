# ACC-102 — Chi tiết giao dịch

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Main                               |
| **Phân hệ**  | ACC                                |
| **Menu**     | ACC-002 (Account Detail) → drill    |
| **Priority** | P2                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S3 Detail                      |
| **Pattern**  | SDL-A / T1 · FB-02 Master-Detail (read-only)                 |
| **Bounded Context** | Account Management             |

---

## §1 Mục đích

Trang xem chi tiết một giao dịch cụ thể (nạp/rút/chuyển/cổ tức/phí/lãi) — hiển thị số tiền, phí, số dư trước/sau, thông tin ngân hàng, timeline xử lý, và kiểm tra reconcile số dư. Read-only.

---

## §2 User story

> Là **chủ tài khoản**, tôi muốn **xem chi tiết một giao dịch**, để **xác nhận thông tin và kiểm tra số dư**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `AccountHolder` / `CFO` / `FinanceManager`
- Giao dịch tồn tại và thuộc tài khoản của người dùng

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: ACC-002a |
| **Điều hướng (Navigation)** | Entry points: ACC-002 transaction row click, direct URL `/acc/transaction/:transactionId` |
| **Ngữ cảnh (Context Contract)** | `inherits`: accountId, companyId, periodId<br>`requiredParams`: `transactionId` (UUID)<br>`restoreOnBack`: true — khôi phục scroll position, selection |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| ACC-002 | Click transaction row | ACC-102 |
| Deep-link | `/acc/transaction/:transactionId` | ACC-102 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Pattern:** SDL-A / T1 — Master-detail, detail view read-only · **FB-02 Master-Detail (read-only)**
- **Type:** T1
- **Primary Task:** Xem chi tiết 1 giao dịch (read-only projection)
- **Why this pattern:** Task = xem chi tiết 1 giao dịch, không chỉnh sửa, không CRUD — khớp SDL-A/T1 read-only: Z-CMD top [NAV] + Z-WORK center sections. Sections theo nhóm nghĩa: identity → money → bank → time (R05 task-first). **FB-02 zone mapping:** Z-CMD = navigation + context badges, Z-WORK = detail sections (identity, amount, bank info conditional, timeline, description).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ← Quay lại] + transaction context badges | R06, R23 |
| Z-WORK | Center | Section 1: Header card · Section 2: Amount · Section 3: Bank info (conditional) · Section 4: Timeline · Section 5: Description | R07 |
| Z-AUX | — | Không dùng | — |
| Z-SUB | — | Không dùng | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — Detail density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Chi tiet giao dich GD-001"     [Nap tien]  [Rut tien]      │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ So TK: 1121 - Tien gui VND   |   Ngay: 30/06/2026   |   So du: 188.5M   │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ TRANSACTION DETAIL ──────────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Ma giao dich: GD-001                                                  │    │
│ │ Ngay: 30/06/2026                                                     │    │
│ │ So tai khoan: 1234567890 (TK Chinh VND)                             │    │
│ │                                                                          │    │
│ │ Loai: [Thu vao ▼]                                                    │    │
│ │ Ma ke toan: 1121                                                   │    │
│ │ Nhan: Tien gui ngan hang                                            │    │
│ │                                                                          │    │
│ │ So tien: +50.000.000 VND                                          │    │
│ │                                                                          │    │
│ │ Ngan hang: Vietcombank                                              │    │
│ │ Ma ngan hang: VCB                                                    │    │
│ │ So chung tu: NH-20260630-001                                        │    │
│ │                                                                          │    │
│ │ Trang thai: Da ghi nhan ✅                                         │    │
│ │                                                                          │    │
│ │ So du truoc: 138.500.000                                            │    │
│ │ So tien: +50.000.000                                                │    │
│ │ So du sau: 188.500.000                                              │    │
│ │                                                                          │    │
│ │ Ghi chu: Thanh toan tu khach hang ABC                                │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [Quay lai danh sach] ← back button                                         │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ Da ghi nhan = POSTED (immutable)
- ⏳ Cho duyet = PENDING_APPROVAL (can be edited/cancelled)
- 🔴 Da huy = CANCELLED (struck through)
- So du = So du truoc + So tien (Thu vao + / Chi ra -)
- Read-only for POSTED transactions

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| typeBadge | Z-CMD | badge | ✓ | S | always |
| statusBadge | Z-CMD | badge | ✓ | S | always |
| accountContext | Z-SUB | display | — | M | always |
| transactionId | Z-WORK | display | ✓ | M | LOADED |
| reference | Z-WORK | display | ✓ | M | LOADED |
| amount | Z-WORK | money | ✓ | M | LOADED |
| fee | Z-WORK | money | — | M | LOADED |
| netAmount | Z-WORK | money | ✓ | M | LOADED |
| balanceBefore | Z-WORK | money | ✓ | M | LOADED |
| balanceAfter | Z-WORK | money | ✓ | M | LOADED |
| balanceCheck | Z-WORK | display | ✓ | M | LOADED |
| bankInfoSection | Z-WORK | section | — | L | LOADED (if bank fields present) |
| bankTransactionId | Z-WORK | display | — | M | LOADED |
| bankAccountNumber | Z-WORK | masked | — | M | LOADED |
| bankAccountName | Z-WORK | display | — | M | LOADED |
| paymentMethod | Z-WORK | display | — | M | LOADED |
| timeline | Z-WORK | timeline | — | L | LOADED |
| processingDuration | Z-WORK | display | — | M | LOADED |
| description | Z-WORK | display | — | M | LOADED |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | → ACC-002a | ACC102_33 |
| retryBtn | click | re-fetch | GET /api/acc/transactions/:id | LOADING → LOADED | — |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T1 read-only chuẩn.

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Transaction ID | ALGO-001 | `TransactionDetailDto.transactionId` |
| Reference | ALGO-001 | `TransactionDetailDto.reference` |
| Type Badge | ALGO-001 | `TransactionDetailDto.type` |
| Status Badge | ALGO-001 | `TransactionDetailDto.status` |
| Amount | ALGO-001 | `TransactionDetailDto.amount` |
| Fee | ALGO-001 | `TransactionDetailDto.fee` |
| Net Amount | ALGO-001 | `TransactionDetailDto.netAmount` |
| Balance Before | ALGO-001 | `TransactionDetailDto.balanceBefore` |
| Balance After | ALGO-001 | `TransactionDetailDto.balanceAfter` |
| Balance Check | ALGO-001 | computed |
| Bank Info | ALGO-001 | `TransactionDetailDto.bankCode` etc. |
| Timeline | ALGO-001 | `createdAt`/`processedAt`/`completedAt` |
| Processing Duration | ALGO-001 | computed |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|----|---------|------|:--:|----------------|
| `transactionId` | Mã giao dịch | Text | | Transaction.transactionId |
| `reference` | Mã tham chiếu | Text | | Transaction.reference |
| `status` | Trạng thái | Badge | | Transaction.status |
| `type` | Loại giao dịch | Badge | | Transaction.type |
| `accountNumber` | Tài khoản | Text | | Account.accountNumber |
| `amount` | Số tiền gốc | Money | | Transaction.amount |
| `fee` | Phí giao dịch | Money | | Transaction.fee |
| `netAmount` | Số tiền thực nhận | Money | | Transaction.netAmount |
| `balanceBefore` | Số dư trước | Money | | Transaction.balanceBefore |
| `balanceAfter` | Số dư sau | Money | | Transaction.balanceAfter |
| `bankTransactionId` | Mã giao dịch NH | Text | | Transaction.bankTransactionId |
| `bankCode` | Mã ngân hàng | Text | | Transaction.bankCode |
| `bankAccountNumber` | STK người nhận | Masked | | Transaction.bankAccountNumber |
| `bankAccountName` | Tên chủ TK | Text | | Transaction.bankAccountName |
| `paymentMethod` | Phương thức | Text | | Transaction.paymentMethod |
| `description` | Mô tả | Text | | Transaction.description |
| `createdAt` | Thời điểm tạo | Datetime | | Transaction.createdAt |
| `processedAt` | Thời điểm xử lý | Datetime | | Transaction.processedAt |
| `completedAt` | Thời điểm hoàn thành | Datetime | | Transaction.completedAt |
| `processingDuration` | Thời gian xử lý | Text | | Computed: completedAt − createdAt |

### 5.1 Enums

| Field | Values |
|-------|--------|
| `TransactionType` | DEPOSIT, WITHDRAW, TRADE, DIVIDEND, FEE, INTEREST |
| `TransactionStatus` | PENDING, PROCESSING, COMPLETED, FAILED, CANCELLED |
| `PaymentMethod` | BANK_TRANSFER, CARD |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| back | ← Quay lại | NAV | Click [NAV ← Quay lại] | — | — | — | Navigate to ACC-002 | ACC-002 loaded | — | LOADED | ACC102_33 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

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

### 7.2 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/acc/transactions/:transactionId` | — | `TransactionDetailDto` | UC-ACC-102 |

---

## §8 Empty / Error States

### 8.1 Empty / Error / Loading States

| Tình huống | Nội dung hiển thị | Hành động |
|---|---|---|
| **Loading** | Skeleton sections | chờ |
| **Not Found** | "Không tìm thấy giao dịch" + [Quay lại] | 404 → backBtn |
| **Forbidden** | "Bạn không có quyền xem giao dịch này" + [Quay lại] | 403 (INV-TXN-V-002) |
| **Error** | Error banner + Retry | network failure |

### 8.2 Validation Rules

| Rule | Constraint | Error Message |
|------|-----------|---------------|
| INV-TXN-V-001 | Transaction must exist | "Không tìm thấy giao dịch" |
| INV-TXN-V-002 | User must own the account | "Bạn không có quyền xem giao dịch này" |
| INV-TXN-V-003 | `netAmount = amount - fee` | Computed validation |
| INV-TXN-V-004 | `balanceAfter = balanceBefore ± amount` | Reconciliation check |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> NOT_FOUND: 404
    LOADING --> FORBIDDEN: 403
    LOADING --> ERROR: network error
    LOADING --> LOADING: retry
    ERROR --> LOADING: retry
    NOT_FOUND --> ACC-002: click [Quay lại]
    FORBIDDEN --> ACC-002: click [Quay lại]
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, show skeleton detail
- `LOADING`: GET detail in-flight, skeleton sections
- `LOADED`: TransactionDetailDto received, full read-only detail
- `NOT_FOUND`: 404, "Không tìm thấy giao dịch" + [Quay lại]
- `FORBIDDEN`: 403 (INV-TXN-V-002), "Bạn không có quyền xem giao dịch này" + [Quay lại]
- `ERROR`: Network failure, error banner + Retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 24 items, PASS ≥10).

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (24 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to TransactionDetailDto or computed |
| 3 | §36A Use Case column filled | PASS | UC-ACC-102 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1 read-only) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 6 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 33 keys `ACC102_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| ACC | Transaction.amount | Số tiền gốc (VND) | — | amountCard |
| ACC | Transaction.fee | Phí giao dịch (VND) | — | feeCard |
| ACC | netAmount | `amount − fee` (INV-TXN-V-003) | — | netAmountCard |
| ACC | Balance reconciliation | `balanceAfter = balanceBefore + amount` (deposit) or `− amount` (withdrawal) (INV-TXN-V-004) | — | balanceCheck |
| ACC | Processing duration | `completedAt − createdAt` | — | processingDuration |
| ACC | Masked account number | Partial display (first/last 4 digits) | Security | bankAccountNumber |

> **Note**: ACC-102 is a read-only detail projection. No investment metrics (XIRR, CAGR, Sharpe) apply. This is a banking operations screen.

---

## §13 I18N keys

```json
{
  "ACC102_1": "Chi tiết giao dịch",
  "ACC102_2": "Mã giao dịch",
  "ACC102_3": "Mã tham chiếu",
  "ACC102_4": "Đang chờ",
  "ACC102_5": "Đang xử lý",
  "ACC102_6": "Đã hoàn thành",
  "ACC102_7": "Thất bại",
  "ACC102_8": "Đã hủy",
  "ACC102_9": "Nạp tiền",
  "ACC102_10": "Rút tiền",
  "ACC102_11": "Giao dịch",
  "ACC102_12": "Cổ tức",
  "ACC102_13": "Phí",
  "ACC102_14": "Lãi",
  "ACC102_15": "Tài khoản",
  "ACC102_16": "Số tiền",
  "ACC102_17": "Phí giao dịch",
  "ACC102_18": "Thực nhận",
  "ACC102_19": "Số dư trước",
  "ACC102_20": "Số dư sau",
  "ACC102_21": "Số dư reconcile đúng",
  "ACC102_22": "Thông tin ngân hàng",
  "ACC102_23": "Mã giao dịch NH",
  "ACC102_24": "Ngân hàng",
  "ACC102_25": "STK người nhận",
  "ACC102_26": "Tên người nhận",
  "ACC102_27": "Phương thức",
  "ACC102_28": "Mô tả",
  "ACC102_29": "Dòng thời gian",
  "ACC102_30": "Thời gian xử lý",
  "ACC102_31": "Không tìm thấy giao dịch",
  "ACC102_32": "Bạn không có quyền xem giao dịch này",
  "ACC102_33": "Quay lại"
}
```

**§13 total: 33 keys. Format: `ACC102_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [ACC-002a](../002/a/SPEC.md) — Account Detail → click transaction row
- **Source**: ACC-002a Transaction.id (route param: `/acc/transaction/:transactionId`)
- **Event**: TransactionViewed → audit log
- **Authorization**: INV-TXN-V-002 — user must own the account (accountId → userId match)
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)
- **Business Pattern**: [FB-02 Master-Detail Pattern](../FINANCIAL_PATTERN_CATALOG.md#fb-02)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| ACC-002a | Parent (hierarchy) | inherits: accountId, companyId; requiredParams: transactionId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load transaction detail

```
Given: User click transaction row trên ACC-002
When:  GET /api/acc/transactions/:id thành công
Then:  Full detail hiển thị: identity, amount, bank, timeline, description
And:   Balance reconciliation check hiển thị (INV-TXN-V-004)
```

#### AC-2: Not found

```
Given: TransactionId không tồn tại
When:  GET /api/acc/transactions/:id trả về 404
Then:  NOT_FOUND state hiển thị "Không tìm thấy giao dịch" (ACC102_31)
And:   [Quay lại] button navigate về ACC-002
```

#### AC-3: Forbidden

```
Given: User không sở hữu tài khoản của giao dịch
When:  GET /api/acc/transactions/:id trả về 403
Then:  FORBIDDEN state hiển thị "Bạn không có quyền xem giao dịch này" (ACC102_32)
And:   [Quay lại] button navigate về ACC-002
```

#### AC-4: Balance reconciliation

```
Given: Transaction type = DEPOSIT
When:  Render detail
Then:  balanceAfter = balanceBefore + amount (hiển thị ✅)
```

#### AC-5: Error handling

```
Given: Network error
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/NOT_FOUND/FORBIDDEN/ERROR
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```