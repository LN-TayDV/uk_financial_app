# ACC-102 — Chi tiết giao dịch

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Main                               |
| **Phân hệ**  | ACC                                |
| **Menu**     | ACC-002 (Account Detail) → drill    |
| **Priority** | P2                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S3 Detail                      |
| **Pattern**  | SDL-A / T1 (Read-only Detail)     |
| **Bounded Context** | Account Management             |

---

## §1. Mục đích

Trang xem chi tiết một giao dịch cụ thể (nạp/rút/chuyển/cổ tức/phí/lãi) — hiển thị số tiền, phí, số dư trước/sau, thông tin ngân hàng, timeline xử lý, và kiểm tra reconcile số dư. Read-only.

## §2. User Story

> Là **chủ tài khoản**, tôi muốn **xem chi tiết một giao dịch**, để **xác nhận thông tin và kiểm tra số dư**.

## §3. Điều kiện vào / Deep-link

| Từ        | Điều kiện       | Đến tiếp |
|-----------|-------------------|----------|
| ACC-002  | Click transaction row | ACC-102  |
| Deep-link | `/acc/transaction/:transactionId` | ACC-102 |

## §4. Layout / Wireframe / Detail

### 4.1 SDL Pattern Decision
- **Pattern:** SDL-A / T1 — Master-detail, detail view read-only
- **Type:** T1
- **Primary Task:** Xem chi tiết 1 giao dịch (read-only projection)
- **Why this pattern:** Task = xem chi tiết 1 giao dịch, không chỉnh sửa, không CRUD — khớp SDL-A/T1 read-only: Z-CMD top [NAV] + Z-WORK center sections. Sections theo nhóm nghĩa: identity → money → bank → time (R05 task-first).

### 4.2 Zone Allocation (full-screen: đủ 4 zone)
| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ← Quay lại] + transaction context badges | R06, R23 |
| Z-WORK | Center | Section 1: Header card · Section 2: Amount · Section 3: Bank info (conditional) · Section 4: Timeline · Section 5: Description | R07 |
| Z-AUX | — | Không dùng | — |
| Z-SUB | — | Không dùng | — |

### 4.3 ASCII Wireframe
```
┌─ Z-CMD ─────────────────────────────────────────────────┐
│ [NAV ← Quay lại]    Giao dịch NAP-20261009-XXXX         │
│                       [Nạp tiền] [Hoàn thành]              │
├─ Z-WORK ─────────────────────────────────────────────────┤
│ ┌─ SECTION 1: THÔNG TIN GIAO DỊCH ─────────────────┐ │
│ │ Mã giao dịch    NAP-20261009-XXXX                        │ │
│ │ Mã tham chiếu   NAP_20261009_1234                        │ │
│ │ Tài khoản         1234567890 - VietinBank                │ │
│ └────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 2: SỐ TIỀN ─────────────────────────────────┐ │
│ │ Số tiền gốc        +10.000.000 đ                          │ │
│ │ Phí giao dịch       0 đ                                      │ │
│ │ Số tiền thực nhận  +10.000.000 đ                          │ │
│ │ Số dư trước        40.000.000 đ                          │ │
│ │ Số dư sau           50.000.000 đ                          │ │
│ │ ✓ Số dư reconcile đúng                                     │ │
│ └────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 3: THÔNG TIN NGÂN HÀNG (chỉ khi có bankCode) ┐ │
│ │ Mã giao dịch NH    VTB-XXXX                                │ │
│ │ Ngân hàng            VietinBank                            │ │
│ │ STK người nhận      1234 **** **** 3210                   │ │
│ │ Tên người nhận      NGUYEN VAN A                          │ │
│ │ Phương thức         Chuyển khoản ngân hàng                │ │
│ └────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 4: TIMELINE ─────────────────────────────────┐ │
│ │ Tạo         10/09/2026 09:00                              │ │
│ │ Xử lý       10/09/2026 09:01   ── Thời gian xử lý: 1 phút │ │
│ │ Hoàn thành  10/09/2026 09:02                              │ │
│ └────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 5: MÔ TẢ ─────────────────────────────────────┐ │
│ │ NAP_20261009_1234                                          │ │
│ └────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet
| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [NAV] | — | S | always |
| typeBadge | Z-CMD | badge | — | S | always |
| statusBadge | Z-CMD | badge | — | S | always |
| transactionId | Z-WORK | display mono | — | M | always |
| reference | Z-WORK | display | — | M | always |
| accountNumber | Z-WORK | display | — | M | always |
| amount | Z-WORK | display money | — | M | always |
| fee | Z-WORK | display money | — | S | always |
| netAmount | Z-WORK | display money | — | M | always |
| balanceBefore | Z-WORK | display money | — | M | always |
| balanceAfter | Z-WORK | display money | — | M | always |
| balanceCheck | Z-WORK | display check | — | S | always (INV-TXN-V-004) |
| bankInfoSection | Z-WORK | section | — | L | visible iff bankCode present |
| bankTransactionId | Z-WORK | display | — | M | conditional |
| bankCode | Z-WORK | display | — | S | conditional |
| bankAccountNumber | Z-WORK | display masked | — | M | conditional (security) |
| bankAccountName | Z-WORK | display | — | M | conditional |
| paymentMethod | Z-WORK | display | — | M | conditional |
| timeline | Z-WORK | timeline | — | L | always |
| processingDuration | Z-WORK | display | — | S | always (computed) |
| description | Z-WORK | display | — | L | always |

### 4.5 Binding Sheet
| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | → ACC-002 | — |
| screen mount | load | UC-ACC-102 GetTransactionDetail | Transaction read model | LOADING → LOADED | 404 if not found |
| balanceCheck | render | compute | INV-TXN-V-004 reconcile check | LOADED | "Số dư reconcile đúng" |

### 4.6 Exceptions

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| transactionId / reference / account | ALGO-001 | `TransactionDetailDto.transactionId` / `.reference` / `.accountNumber` |
| amount / fee / netAmount | ALGO-001 | `TransactionDetailDto.amount` / `.fee` / `.netAmount` |
| balanceBefore / balanceAfter | ALGO-001 | `TransactionDetailDto.balanceBefore` / `.balanceAfter` |
| balanceCheck | ALGO-001 | computed: `balanceAfter = balanceBefore + amount` (INV-TXN-V-004) |
| bankInfoSection | ALGO-001 | `TransactionDetailDto.bankTransactionId` / `.bankCode` / ... |
| timeline | ALGO-001 | `TransactionDetailDto.createdAt` / `.processedAt` / `.completedAt` |
| processingDuration | ALGO-001 | computed: `completedAt − createdAt` |

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| transactionId / reference / account | ALGO-001 | `TransactionDetailDto.transactionId` / `.reference` / `.accountNumber` |
| amount / fee / netAmount | ALGO-001 | `TransactionDetailDto.amount` / `.fee` / `.netAmount` |
| balanceBefore / balanceAfter | ALGO-001 | `TransactionDetailDto.balanceBefore` / `.balanceAfter` |
| balanceCheck | ALGO-001 | computed: `balanceAfter = balanceBefore + amount` (INV-TXN-V-004) |
| bankInfoSection | ALGO-001 | `TransactionDetailDto.bankTransactionId` / `.bankCode` / ... |
| timeline | ALGO-001 | `TransactionDetailDto.createdAt` / `.processedAt` / `.completedAt` |
| processingDuration | ALGO-001 | computed: `completedAt − createdAt` |


## §5. Fields & Controls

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

## §6. Actions

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| back | ← Quay lại | NAV | Click [NAV ← Quay lại] | — | — | — | Navigate to ACC-002 | ACC-002 loaded | — | LOADED | ACC102_33 |

## §7. API / DTO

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

## §8. Empty / Error / Stale

| Tình huống | Nội dung hiển thị | Hành động |
|---|---|---|
| **Loading** | Skeleton sections | chờ |
| **Not Found** | "Không tìm thấy giao dịch" + [Quay lại] | 404 → backBtn |
| **Forbidden** | "Bạn không có quyền xem giao dịch này" + [Quay lại] | 403 (INV-TXN-V-002) |
| **Error** | Error banner + Retry | network failure |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /api/acc/transactions/:id)──► LOADED
                                                                                │
                                            ┌─(404)──► NOT_FOUND ──(quay lại)─► ACC-002
                                            └─(403)──► FORBIDDEN ──(quay lại)─► ACC-002
LOADING ──(network error)──► ERROR ──(retry)──► LOADING
```

**States:**
- `INITIAL`: Screen mount, show skeleton detail
- `LOADING`: GET detail in-flight, skeleton sections
- `LOADED`: TransactionDetailDto received, full read-only detail
- `NOT_FOUND`: 404, "Không tìm thấy giao dịch" + [Quay lại]
- `FORBIDDEN`: 403 (INV-TXN-V-002), "Bạn không có quyền xem giao dịch này" + [Quay lại]
- `ERROR`: Network failure, error banner + Retry

**Transitions:**

| From | Event | To | Side Effects |
|------|-------|----|--------------|
| INITIAL | Mount | LOADING | Fire GET /api/acc/transactions/:id |
| LOADING | Response OK | LOADED | Render full detail |
| LOADING | 404 | NOT_FOUND | Show not found + back button |
| LOADING | 403 | FORBIDDEN | Show forbidden + back button |
| LOADING | Network error | ERROR | Error banner + retry |
| NOT_FOUND | Click [Quay lại] | ACC-002 | Navigate back |
| FORBIDDEN | Click [Quay lại] | ACC-002 | Navigate back |
| ERROR | Retry click | LOADING | Re-fetch detail |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | backBtn | button [NAV] | Navigate back | — | — | — | LOADED |
| 2 | typeBadge | badge | Transaction type | `TransactionDetailDto.type` | ALGO-001 | — | LOADED |
| 3 | statusBadge | badge | Transaction status | `TransactionDetailDto.status` | ALGO-001 | — | LOADED |
| 4 | transactionId | display | Transaction identity | `TransactionDetailDto.transactionId` | ALGO-001 | UC-ACC-102 | LOADED |
| 5 | reference | display | Reference code | `TransactionDetailDto.reference` | ALGO-001 | UC-ACC-102 | LOADED |
| 6 | accountNumber | display | Account identity | `TransactionDetailDto.accountNumber` | ALGO-001 | UC-ACC-102 | LOADED |
| 7 | amount | display money | Transaction amount | `TransactionDetailDto.amount` | ALGO-001 | UC-ACC-102 | LOADED |
| 8 | fee | display money | Transaction fee | `TransactionDetailDto.fee` | ALGO-001 | UC-ACC-102 | LOADED |
| 9 | netAmount | display money | Net amount | `TransactionDetailDto.netAmount` | ALGO-001 | UC-ACC-102 | LOADED |
| 10 | balanceBefore | display money | Balance before | `TransactionDetailDto.balanceBefore` | ALGO-001 | UC-ACC-102 | LOADED |
| 11 | balanceAfter | display money | Balance after | `TransactionDetailDto.balanceAfter` | ALGO-001 | UC-ACC-102 | LOADED |
| 12 | balanceCheck | display check | Reconciliation (INV-TXN-V-004) | computed | ALGO-001 | UC-ACC-102 | LOADED |
| 13 | bankInfoSection | section | Bank info (conditional) | `TransactionDetailDto.bankCode` | ALGO-001 | UC-ACC-102 | LOADED |
| 14 | bankTransactionId | display | Bank transaction id | `TransactionDetailDto.bankTransactionId` | ALGO-001 | UC-ACC-102 | LOADED |
| 15 | bankAccountNumber | display masked | Masked account | `TransactionDetailDto.bankAccountNumber` | ALGO-001 | UC-ACC-102 | LOADED |
| 16 | bankAccountName | display | Account holder | `TransactionDetailDto.bankAccountName` | ALGO-001 | UC-ACC-102 | LOADED |
| 17 | paymentMethod | display | Payment method | `TransactionDetailDto.paymentMethod` | ALGO-001 | UC-ACC-102 | LOADED |
| 18 | timeline | timeline | Processing timeline | `createdAt`/`processedAt`/`completedAt` | ALGO-001 | UC-ACC-102 | LOADED |
| 19 | processingDuration | display | Duration computed | computed | ALGO-001 | UC-ACC-102 | LOADED |
| 20 | description | display | Description | `TransactionDetailDto.description` | ALGO-001 | UC-ACC-102 | LOADED |
| 21 | notFoundState | state | 404 state | — | — | UC-ACC-102 | NOT_FOUND |
| 22 | forbiddenState | state | 403 state | — | — | UC-ACC-102 | FORBIDDEN |
| 23 | errorState | state | Error state | — | — | UC-ACC-102 | ERROR |
| 24 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 24 items. Status: PASS (≥10).**

## §11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 24 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to TransactionDetailDto or computed |
| 3 | §36A Use Case column filled | PASS | UC-ACC-102 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1 read-only) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states |
| 11 | Damodaran / Regulatory BC Mapping present | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 33 keys `ACC102_N` |
| 13 | §14 Links (back links) | PASS | §14: parent ACC-002a |
| 14 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| ACC | Transaction.amount | Số tiền gốc (VND) | — | amountCard |
| ACC | Transaction.fee | Phí giao dịch (VND) | — | feeCard |
| ACC | netAmount | `amount − fee` (INV-TXN-V-003) | — | netAmountCard |
| ACC | Balance reconciliation | `balanceAfter = balanceBefore + amount` (deposit) or `− amount` (withdrawal) (INV-TXN-V-004) | — | balanceCheck |
| ACC | Processing duration | `completedAt − createdAt` | — | processingDuration |
| ACC | Masked account number | Partial display (first/last 4 digits) | Security | bankAccountNumber |

> **Note**: ACC-102 is a read-only detail projection. No investment metrics (XIRR, CAGR, Sharpe) apply. This is a banking operations screen.

## §13. I18N Keys

**I18N status:** LEGACY dot-namespace registry (./i18n/vi.json + en.json, 33 keys). Numeric `ACC102_{N}` migration PENDING per CAS002_19 — do not issue new keys in legacy format; new texts must be registered as `ACC102_{N}` per G.1.

| Key | Vietnamese | English |
|---|---|---|
| ACC102_1 | Chi tiết giao dịch | Transaction Detail |
| ACC102_2 | Mã giao dịch | Transaction ID |
| ACC102_3 | Mã tham chiếu | Reference Code |
| ACC102_4 | Đang chờ | Pending |
| ACC102_5 | Đang xử lý | Processing |
| ACC102_6 | Đã hoàn thành | Completed |
| ACC102_7 | Thất bại | Failed |
| ACC102_8 | Đã hủy | Cancelled |
| ACC102_9 | Nạp tiền | Deposit |
| ACC102_10 | Rút tiền | Withdrawal |
| ACC102_11 | Giao dịch | Trade |
| ACC102_12 | Cổ tức | Dividend |
| ACC102_13 | Phí | Fee |
| ACC102_14 | Lãi | Interest |
| ACC102_15 | Tài khoản | Account |
| ACC102_16 | Số tiền | Amount |
| ACC102_17 | Phí giao dịch | Transaction Fee |
| ACC102_18 | Thực nhận | Net Amount |
| ACC102_19 | Số dư trước | Balance Before |
| ACC102_20 | Số dư sau | Balance After |
| ACC102_21 | Số dư reconcile đúng | Balance Reconciled |
| ACC102_22 | Thông tin ngân hàng | Bank Information |
| ACC102_23 | Mã giao dịch NH | Bank Transaction ID |
| ACC102_24 | Ngân hàng | Bank |
| ACC102_25 | STK người nhận | Recipient Account |
| ACC102_26 | Tên người nhận | Recipient Name |
| ACC102_27 | Phương thức | Payment Method |
| ACC102_28 | Mô tả | Description |
| ACC102_29 | Dòng thời gian | Timeline |
| ACC102_30 | Thời gian xử lý | Processing Duration |
| ACC102_31 | Không tìm thấy giao dịch | Transaction Not Found |
| ACC102_32 | Bạn không có quyền xem giao dịch này | You Don't Have Permission to View This Transaction |
| ACC102_33 | Quay lại | Back |

**§13 total: 33 keys. Format: `ACC102_{N}`. vi/en parity: OK. Status: PASS (legacy registry with migration note).**

## §14. Links

- **Parent**: [ACC-002a](../002/a/SPEC.md) — Account Detail → click transaction row
- **Source**: ACC-002a Transaction.id (route param: `/acc/transaction/:transactionId`)
- **Event**: TransactionViewed → audit log
- **Authorization**: INV-TXN-V-002 — user must own the account (accountId → userId match)
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)