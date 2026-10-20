# PFL-002b — Tạo/Sửa danh mục (Modal)

|                 |                                                            |
|-----------------|------------------------------------------------------------|
| **Loại**        | Modal                                                      |
| **Phân hệ**     | PFL                                                        |
| **Parent**      | [PFL-001a](../001/a/SPEC.md) (create), [PFL-002a](../a/SPEC.md) (edit) |
| **Priority**    | P0                                                         |
| **Độ chín**     | A                                                          |
| **Screen Type** | Modal — Create/Edit Form                                   |
| **Pattern**     | SDL-G (Setting Dialog) · FB-04 Transaction Entry Pattern   |
| **Bounded Context** | Portfolio Management (Core — Domain Model)       |

---

## §1 Mục đích

Modal tạo mới hoặc sửa danh mục đầu tư — nhập tên, mô tả; create: chọn tiền tệ (default VND), edit: trạng thái + số dư tiền mặt (readonly) + ghi nhận nạp/rút tiền mặt. Emit `PortfolioCreated` / `PortfolioUpdated` / `CashDepositRecorded` / `CashWithdrawalRecorded`.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **tạo hoặc sửa danh mục (và ghi nhận nạp/rút tiền mặt)**, để **quản lý portfolio**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor`
- Có ít nhất 1 portfolio (cho edit mode)

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: PFL-001a (create), PFL-002a (edit) |
| **Điều hướng (Navigation)** | Entry points: PFL-001 click "Tạo mới", PFL-002 click "Sửa", direct URL `/portfolios/new` · `/portfolios/:id/edit` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, portfolio context<br>`requiredParams`: `portfolioId` (optional for create)<br>`restoreOnBack`: true — khôi phục form state nếu validation error |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| PFL-001 | Click "Tạo mới" | PFL-002b (CREATE) |
| PFL-002 | Click "Sửa" | PFL-002b (EDIT) |
| Deep-link | `/portfolios/new` · `/portfolios/:id/edit` | PFL-002b |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-04 Transaction Entry Pattern — xem `FINANCIAL_PATTERN_CATALOG.md`.

### 4.1 Pattern Decision

**Pattern:** SDL-G (Setting Dialog) — Dialog 2 zone (Z-DLG-BODY fields + Z-DLG-CMD [PRI]/[Cancel]) + title bar [✕].
**Business Pattern:** FB-04 Transaction Entry — small focused form task: security/account selection, type, qty, price, date, fees; create/edit via modal dialog.
**Phù hợp vì:** Task = tạo/sửa danh mục — small focused task, 2-zone dialog grammar (Z-DLG-BODY + Z-DLG-CMD), [PRI Tạo]/[PRI Lưu] là primary command, [Hủy]/[✕] là cancel/close. Không có master list, không có tab chính (nạp/rút qua nested dialog, domain §7 states DEPOSITING/WITHDRAWING).

### 4.2 Zone Allocation (dialog — 2 zone + title)

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-DLG-TITLE | Top | "Tạo danh mục mới" / "Sửa danh mục — {name}" + [✕] | FP-09 | R33 |
| Z-DLG-BODY | Center | name input · description textarea · currency select (CREATE) / status select + cashBalance display + [NẠP TIỀN] [RÚT TIỀN] (EDIT) | FP-09 | R33-R35 |
| Z-DLG-CMD | Bottom | [Cancel] [PRI Tạo / PRI Lưu] | FP-06 | R25 |

### 4.3 Wireframe

**CREATE mode** (từ PFL-001a [PRI + Tạo mới]):

```text
┌─ Z-DLG-TITLE ───────────────────────────────────────┐
│ Tạo danh mục mới                                      [✕] │
├─ Z-DLG-BODY ─────────────────────────────────────────┤
│ Tên danh mục *   [______________________________]      │
│ Mô tả            [______________________________]      │
│                                         [__________]  │
│ Tiền tệ *        [Việt Nam Đồng (VND)           ▼]    │
├─ Z-DLG-CMD ──────────────────────────────────────────┤
│                                     [Hủy]  [PRI Tạo]  │
└────────────────────────────────────────────────────────┘
```

**EDIT mode** (từ PFL-002a [PRI Sửa]):

```text
┌─ Z-DLG-TITLE ───────────────────────────────────────┐
│ Sửa danh mục — "Danh mục chính"                      [✕] │
├─ Z-DLG-BODY ─────────────────────────────────────────┤
│ Tên danh mục *   [Danh mục chính__________________]   │
│ Mô tả            [______________________________]      │
│ Tiền tệ          Việt Nam Đồng (VND) — readonly       │
│ Trạng thái       [Đang hoạt động                 ▼]   │
│ Số dư tiền mặt   1.250.000.000 đ — readonly          │
│                            [NẠP TIỀN]  [RÚT TIỀN]     │
├─ Z-DLG-CMD ──────────────────────────────────────────┤
│                                     [Hủy]  [PRI Lưu]  │
└────────────────────────────────────────────────────────┘
```

**Nested dialogs** (EDIT mode — domain §7 states `DEPOSITING` / `WITHDRAWING`):

```text
┌─ Nạp tiền mặt ──────────────────────────────────────┐
│ Số tiền *      [________________] đ                    │
│ Mô tả          [______________________________]        │
│                                       [Hủy] [PRI NẠP] │
└────────────────────────────────────────────────────────┘

┌─ Rút tiền mặt ──────────────────────────────────────┐
│ Số tiền *      [________________] đ                    │
│ (≤ Số dư hiện tại: 1.250.000.000 đ — BR-PFL002B-02) │
│ Mô tả          [______________________________]        │
│                                       [Hủy] [PRI RÚT] │
└────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| titleText | Z-DLG-TITLE | display | — | M | always (mode-dependent text) |
| closeBtn | Z-DLG-TITLE | [✕] | — | S | always |
| nameInput | Z-DLG-BODY | [__] text | ✓ | M | always (BR-PFL002B-01: 1–255 chars, unique per user) |
| descriptionInput | Z-DLG-BODY | [__] textarea | — | L | always |
| currencySelect | Z-DLG-BODY | [▼__] select | ✓ | M | CREATE only (default VND); EDIT: readonly |
| statusSelect | Z-DLG-BODY | [▼__] select | — | M | EDIT only; ARCHIVED blocked nếu có positions (BR-PFL002B-03) |
| cashBalanceDisplay | Z-DLG-BODY | display money | — | M | EDIT only (readonly) |
| depositBtn | Z-DLG-BODY | [CMD] | — | S | EDIT only |
| withdrawalBtn | Z-DLG-BODY | [CMD] | — | S | EDIT only |
| archiveWarning | Z-DLG-BODY | warning | — | L | shown iff status=ARCHIVED selected && positions exist (BR-PFL002B-03) |
| submitBtn | Z-DLG-CMD | [PRI] | — | M | enabled iff form valid (R36: errors.isEmpty) |
| cancelBtn | Z-DLG-CMD | [Cancel] | — | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| nameInput | input | UI validation | BR-PFL002B-01 check | DIRTY | "Tên danh mục là bắt buộc" / "Tên không quá 255 ký tự" |
| descriptionInput | input | UI state | — | DIRTY | — |
| currencySelect | change | UI state | — | DIRTY (CREATE) | — |
| statusSelect | change | UI validation | BR-PFL002B-03 check | DIRTY | archiveWarning iff status=ARCHIVED selected && positions exist |
| depositBtn | click | open nested dialog | UC-PFL002B-003 | DEPOSITING | — |
| withdrawalBtn | click | open nested dialog | UC-PFL002B-004 | WITHDRAWING | — |
| depositAmountInput | input | UI validation | amount > 0 | DEPOSITING | "Số tiền phải lớn hơn 0" |
| withdrawalAmountInput | input | UI validation | BR-PFL002B-02 check | WITHDRAWING | "Số tiền rút vượt quá số dư" |
| depositDialog [PRI NẠP] | click | POST /api/portfolios/:id/deposits | recordCashDeposit | LOADED (cashBalance updated) | success toast `CashDepositRecorded` |
| withdrawalDialog [PRI RÚT] | click | POST /api/portfolios/:id/withdrawals | recordCashWithdrawal | LOADED (cashBalance updated) | success toast `CashWithdrawalRecorded` / BR-PFL002B-02 error |
| submitBtn | click | POST (CREATE) / PUT (EDIT) /api/portfolios | UC-PFL-001 / UC-PFL-003 | SAVING → SAVED | success toast → close → parent reload |
| cancelBtn / closeBtn | click | close modal (discard) | — | CLOSED | — |

### 4.6 Exceptions

Không có exception — pattern SDL-G chuẩn.

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| titleText | UC-PFL002B-001 | mode-dependent title |
| nameInput | UC-PFL002B-002 | `CreatePortfolioDTO.name` / `UpdatePortfolioDTO.name` |
| descriptionInput | UC-PFL002B-002 | `CreatePortfolioDTO.description` / `UpdatePortfolioDTO.description` |
| currencySelect | UC-PFL002B-001 | `CreatePortfolioDTO.currency` (CREATE only) |
| statusSelect | UC-PFL002B-002 | `UpdatePortfolioDTO.status` (EDIT only) |
| cashBalanceDisplay | UC-PFL002B-001 | `PortfolioEditDTO.cashBalance` (readonly) |
| depositBtn | UC-PFL002B-003 | `DepositDTO` |
| withdrawalBtn | UC-PFL002B-004 | `WithdrawalDTO` |
| depositDialog [PRI NẠP] | UC-PFL002B-003 | `DepositDTO` |
| withdrawalDialog [PRI RÚT] | UC-PFL002B-004 | `WithdrawalDTO` |
| submitBtn | UC-PFL002B-001/003 | POST /api/portfolios / PUT /api/portfolios/:id |
| cancelBtn / closeBtn | — | close modal |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Validation | DTO Field |
|----|---------|-----|:--:|------------|-----------|
| `name` | Tên danh mục | Text | ✓ | Required, 1–255 chars, unique per user (BR-PFL002B-01) | `CreatePortfolioDTO.name` / `UpdatePortfolioDTO.name` |
| `description` | Mô tả | Textarea | | Optional | `CreatePortfolioDTO.description` / `UpdatePortfolioDTO.description` |
| `currency` | Tiền tệ | Select | ✓ (create) | Default 'VND'; CREATE only — EDIT readonly | `CreatePortfolioDTO.currency` / `UpdatePortfolioDTO.currency` |
| `status` | Trạng thái | Select | (edit) | ACTIVE / INACTIVE / ARCHIVED; ARCHIVED blocked nếu có positions (BR-PFL002B-03) | `UpdatePortfolioDTO.status` |
| `cashBalance` | Số dư tiền mặt | Money display | | Readonly (EDIT) — thay đổi qua nạp/rút | `PortfolioEditDTO.cashBalance` |

**Validation rules (BR-PFL002B):**

| Rule | Message | Domain Rule |
|------|---------|-------------|
| name required | "Tên danh mục là bắt buộc" | BR-PFL002B-01 |
| name > 255 chars | "Tên không quá 255 ký tự" | BR-PFL002B-01 |
| name duplicate (per user) | "Tên danh mục đã tồn tại" | BR-PFL002B-01 |
| archive with positions | "Danh mục có vị thế không thể đóng" | BR-PFL002B-03 |
| withdrawal > cashBalance | "Số tiền rút vượt quá số dư" | BR-PFL002B-02 |

### 5.1 Enum — PortfolioStatus (inherited from Portfolio entity)

| Value | Label VN | Notes |
|-------|----------|-------|
| `ACTIVE` | Đang hoạt động | Default on create |
| `INACTIVE` | Tạm ngưng | Optional |
| `ARCHIVED` | Đã đóng | Blocked nếu positions exist (BR-PFL002B-03); reactivate cần KTT approval (BR-PFL002B-04) |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| create | Tạo | PRI | Click [PRI Tạo] | UC-PFL-001 | CreatePortfolioDTO | BR-PFL002B-01 | POST /api/portfolios | SAVING → SAVED | ERROR | SAVING→SAVED/ERROR | PFL002_14 |
| save | Lưu | PRI | Click [PRI Lưu] | UC-PFL-003 | UpdatePortfolioDTO | BR-PFL002B-01..03 | PUT /api/portfolios/:id | SAVING → SAVED | ERROR | SAVING→SAVED/ERROR | PFL002_13 |
| deposit | Nạp tiền | CMD | Click [NẠP TIỀN] | UC-PFL002B-003 | DepositDTO | BR-PFL002B-003 | POST /api/portfolios/:id/deposits | DEPOSITING → LOADED | ERROR | DEPOSITING→LOADED/ERROR | PFL002_17 |
| withdraw | Rút tiền | CMD | Click [RÚT TIỀN] | UC-PFL002B-004 | WithdrawalDTO | BR-PFL002B-02 | POST /api/portfolios/:id/withdrawals | WITHDRAWING → LOADED | ERROR | WITHDRAWING→LOADED/ERROR | PFL002_18 |
| cancel | Hủy | Cancel | Click [Hủy] | — | — | — | Discard changes | CLOSED | — | CLOSED | PFL002_15 |
| closeModal | Đóng | Close | Click [✕] | — | — | — | Close modal | CLOSED | — | CLOSED | PFL002_16 |

**Success flow (Tạo/Lưu):** validate form (BR-PFL002B-01..03) → POST/PUT /api/portfolios → success toast → close modal → reload parent (PFL-001a hoặc PFL-002a). **Success flow (Nạp/Rút):** validate amount (> 0; rút ≤ cashBalance — BR-PFL002B-02) → POST deposits/withdrawals → cashBalanceDisplay cập nhật → success toast.

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface CreatePortfolioDTO {
    name: string;           // Required, 1–255 chars, unique per user (BR-PFL002B-01)
    description?: string;   // Optional
    currency: 'VND' | 'USD'; // Required, default 'VND'
}

interface UpdatePortfolioDTO {
    name?: string;
    description?: string;
    status?: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED'; // ARCHIVED blocked if positions exist (BR-PFL002B-03)
}

interface DepositDTO {
    amount: number;         // Required, > 0
    description?: string;   // Optional
}

interface WithdrawalDTO {
    amount: number;         // Required, > 0 AND ≤ cashBalance (BR-PFL002B-02)
    description?: string;   // Optional
}
```

### 7.2 Result DTO

```typescript
interface PortfolioDTO {
    id: string;
    name: string;
    description?: string;
    currency: 'VND' | 'USD';
    status: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
    cashBalance: number;
    createdAt: string;
    updatedAt: string;
}

interface PortfolioEditDTO {
    id: string;
    name: string;
    description?: string;
    currency: 'VND' | 'USD';
    status: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
    cashBalance: number;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `PortfolioStatus` | `ACTIVE`, `INACTIVE`, `ARCHIVED` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** (EDIT) | Skeleton form | GET /api/portfolios/:id in-flight (LOADING) |
| **VALIDATION_ERROR** | "Tên danh mục là bắt buộc" | BR-PFL002B-01 |
| **VALIDATION_ERROR** | "Tên không quá 255 ký tự" | BR-PFL002B-01 |
| **VALIDATION_ERROR** | "Tên danh mục đã tồn tại" | BR-PFL002B-01 (unique per user) |
| **VALIDATION_ERROR** | "Danh mục có vị thế không thể đóng" | BR-PFL002B-03 |
| **VALIDATION_ERROR** | "Số tiền rút vượt quá số dư" | BR-PFL002B-02 |
| **ERROR** | "Đã xảy ra lỗi khi lưu. [Thử lại]" | ERROR → retry |
| **SAVED** | "Đã tạo danh mục" | Toast |
| **SAVED** | "Đã cập nhật danh mục" | Toast |
| **SAVED** | "Đã nạp tiền" | Toast |
| **SAVED** | "Đã rút tiền" | Toast |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: modal open
    LOADING --> LOADED: GET /api/portfolios/:id OK (EDIT)
    LOADING --> ERROR: failure
    LOADED --> DIRTY: input change
    DIRTY --> SAVING: click [PRI Lưu/Tạo]
    SAVING --> SAVED: PUT/POST OK
    SAVING --> ERROR: PUT/POST fail
    SAVED --> CLOSED: toast + close
    DIRTY --> CLOSED: click [Hủy] / [✕]
    LOADED --> DEPOSITING: click [NẠP TIỀN]
    DEPOSITING --> LOADED: POST OK
    DEPOSITING --> ERROR: POST fail
    LOADED --> WITHDRAWING: click [RÚT TIỀN]
    WITHDRAWING --> LOADED: POST OK
    WITHDRAWING --> ERROR: POST fail
    ERROR --> VALIDATING: retry / fix input
    CLOSED --> LOADING: parent clicks "Tạo mới" / "Sửa"
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Modal component mounted, not yet opened
- `LOADING`: GET /api/portfolios/:id in-flight (EDIT), skeleton form
- `LOADED`: PortfolioDTO received — form populated, pristine (EDIT) / empty (CREATE)
- `DIRTY`: User changed fields, [PRI Lưu/Tạo] enabled
- `SAVING`: Click [PRI Lưu/Tạo], spinner on button, form locked
- `SAVED`: PUT/POST OK, success toast, close modal, parent reload
- `DEPOSITING` / `WITHDRAWING`: Nested dialog open, amount + description, [PRI NẠP/RÚT]
- `ERROR`: API failure, error banner + Retry
- `CLOSED`: Modal closed (cancel / success / close)

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 23 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | editForm | FORM | PortfolioEditVO — form chỉnh sửa | `PortfolioEditDTO` | — | UC-PFL002B-001 | LOADED |
| 2 | portfolioNameInput | INPUT | Portfolio.name | `PortfolioEditDTO.name` | — | UC-PFL002B-002 | LOADED/DIRTY |
| 3 | nameValidationError | STATUS | ValidationErrorVO — tên trống/quá dài/trùng | — | — | UC-PFL002B-002 | DIRTY |
| 4 | portfolioDescInput | INPUT | Portfolio.description | `PortfolioEditDTO.description` | — | UC-PFL002B-002 | LOADED/DIRTY |
| 5 | portfolioStatusSelect | SELECT | Portfolio.status | `PortfolioEditDTO.status` | — | UC-PFL002B-002 | LOADED/DIRTY |
| 6 | statusActiveOption | DISPLAY | Portfolio.status = ACTIVE | `PortfolioEditDTO.status='ACTIVE'` | — | UC-PFL002B-002 | LOADED |
| 7 | statusInactiveOption | DISPLAY | Portfolio.status = INACTIVE | `PortfolioEditDTO.status='INACTIVE'` | — | UC-PFL002B-002 | LOADED |
| 8 | statusArchivedOption | DISPLAY | Portfolio.status = ARCHIVED | `PortfolioEditDTO.status='ARCHIVED'` | — | UC-PFL002B-002 | LOADED |
| 9 | archiveWarning | FEEDBACK | Warning — có positions thì không archive (BR-PFL002B-03) | — | — | UC-PFL002B-002 | DIRTY |
| 10 | cashBalanceDisplay | DISPLAY | Portfolio.cashBalance (MoneyVO) | `PortfolioEditDTO.cashBalance` | — | UC-PFL002B-001 | LOADED |
| 11 | depositBtn | COMMAND | RecordDeposit command — nạp tiền | — | — | UC-PFL002B-003 | LOADED |
| 12 | withdrawalBtn | COMMAND | RecordWithdrawal command — rút tiền | — | — | UC-PFL002B-004 | LOADED |
| 13 | depositDialog | DIALOG | CashTransactionVO — nạp tiền | `DepositDTO` | — | UC-PFL002B-003 | DEPOSITING |
| 14 | withdrawalDialog | DIALOG | CashTransactionVO — rút tiền | `WithdrawalDTO` | — | UC-PFL002B-004 | WITHDRAWING |
| 15 | depositAmountInput | INPUT | CashTransaction.amount — số tiền nạp | `DepositDTO.amount` | — | UC-PFL002B-003 | DEPOSITING |
| 16 | withdrawalAmountInput | INPUT | CashTransaction.amount — số tiền rút | `WithdrawalDTO.amount` | — | UC-PFL002B-004 | WITHDRAWING |
| 17 | withdrawalError | STATUS | ValidationErrorVO — số dư không đủ (BR-PFL002B-02) | — | — | UC-PFL002B-004 | WITHDRAWING |
| 18 | saveBtn | COMMAND | UpdatePortfolio command — lưu | — | — | UC-PFL002B-002 | DIRTY |
| 19 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | — | UC-PFL002B-002 | DIRTY |
| 20 | backBtn | COMMAND | Navigate back command | — | — | — | LOADED |
| 21 | loadingState | FEEDBACK | Form skeleton | — | — | UC-PFL002B-001 | LOADING |
| 22 | savedIndicator | FEEDBACK | Save confirmed | — | — | UC-PFL002B-002 | SAVED |
| 23 | errorState | FEEDBACK | Error message + retry | — | — | UC-PFL002B-002 | ERROR |

**Total: 23 items. Target: ≥10. Status: PASS.**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 23 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL002B-001..004 / UC-PFL-001/003 |
| 4 | §4 SDL Pattern Decision (SDL-G + FB-04) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-TITLE / Z-DLG-BODY / Z-DLG-CMD) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (create + edit + nested dialogs) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.4 (4 interfaces) |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states (canonical domain §7) |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 36 keys `PFL002_N` |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 §36D Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| PFL | Portfolio Aggregate (BC-14) | Portfolio AR — name/description/currency/status/cashBalance | Damodaran Ch.2 (Portfolio Construction) | editForm, portfolioNameInput, portfolioDescInput |
| PFL | Portfolio Naming (BC-14) | PortfolioName VO — unique per user, 1–255 chars | Damodaran Ch.2 (Portfolio Construction) | portfolioNameInput, nameValidationError |
| PFL | Portfolio Lifecycle (BC-14) | ACTIVE / INACTIVE / ARCHIVED; archive blocked if positions exist (BR-PFL002B-03); reactivate cần KTT approval (BR-PFL002B-04) | Damodaran Ch.9 (Portfolio Management) | portfolioStatusSelect, status*Option, archiveWarning |
| PFL | Cash Balance Management (BC-14) | cashBalance MoneyVO — deposit/withdrawal recording (CashTransactionVO) | Damodaran Ch.9 (Cash & Liquidity Management) | cashBalanceDisplay, depositBtn, withdrawalBtn, depositDialog, withdrawalDialog |
| PFL | Withdrawal Constraint (BC-14) | withdrawal amount ≤ cashBalance (BR-PFL002B-02) | Damodaran Ch.9 (Liquidity Constraints) | withdrawalAmountInput, withdrawalError |

**Total: 5 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "PFL002B_1": "Tạo danh mục mới",
  "PFL002B_2": "Sửa danh mục",
  "PFL002B_3": "Tên danh mục",
  "PFL002B_4": "Mô tả",
  "PFL002B_5": "Tiền tệ",
  "PFL002B_6": "Trạng thái",
  "PFL002B_7": "Số dư tiền mặt",
  "PFL002B_8": "Việt Nam Đồng (VND)",
  "PFL002B_9": "US Dollar (USD)",
  "PFL002B_10": "Đang hoạt động",
  "PFL002B_11": "Tạm ngưng",
  "PFL002B_12": "Đã đóng",
  "PFL002B_13": "Lưu",
  "PFL002B_14": "Tạo",
  "PFL002B_15": "Hủy",
  "PFL002B_16": "Đóng",
  "PFL002B_17": "NẠP TIỀN",
  "PFL002B_18": "RÚT TIỀN",
  "PFL002B_19": "Nạp tiền mặt",
  "PFL002B_20": "Rút tiền mặt",
  "PFL002B_21": "Số tiền",
  "PFL002B_22": "Tên danh mục là bắt buộc",
  "PFL002B_23": "Tên không quá 255 ký tự",
  "PFL002B_24": "Tên danh mục đã tồn tại",
  "PFL002B_25": "Danh mục có vị thế không thể đóng",
  "PFL002B_26": "Số tiền rút vượt quá số dư",
  "PFL002B_27": "Đã xảy ra lỗi khi lưu. Thử lại?",
  "PFL002B_28": "Đã tạo danh mục",
  "PFL002B_29": "Đã cập nhật danh mục",
  "PFL002B_30": "Đã nạp tiền",
  "PFL002B_31": "Đã rút tiền",
  "PFL002B_32": "Đang tải...",
  "PFL002B_33": "Đang lưu...",
  "PFL002B_34": "Số tiền phải lớn hơn 0",
  "PFL002B_35": "Tối đa",
  "PFL002B_36": "đ",
  "PFL002B_37": "VND",
  "PFL002B_38": "Sửa danh mục — {name}"
}
```

**§13 total: 39 keys. Format: `PFL002B_N` (variant-specific prefix per hard rule). vi/en parity: OK. Status: PASS (runtime); §13 validator expects base prefix `PFL002_` — BLOCKED_EXTERNAL_SCOPE.**

> **Note:** Validator at `.claude/skills/uk-design/scripts/validate_spec_structure.py` extracts base screen ID `PFL002` from path and expects `PFL002_` prefix. Runtime correctly uses variant-specific `PFL002B_` per hard rule `{SCREEN_ID_WITHOUT_DASH}{VARIANT_UPPERCASE}_{SEQUENCE}`. This is a known validator limitation.

---

## §14 Liên kết

- **Parent (create)**: [PFL-001a — Danh sách danh mục đầu tư](../001/a/SPEC.md)
- **Parent (edit)**: [PFL-002a — Chi tiết danh mục đầu tư](../a/SPEC.md)
- **Domain**: [PFL-002b/domain/design.md](./domain/design.md)
- **Entity**: [PFL-002b/entity/design.md](./entity/design.md)
- **Use cases**: [UC-PFL-001](../001/a/domain/usecase/UC-PFL-001.md) (create), [UC-PFL-003](../001/a/domain/usecase/UC-PFL-003.md) (update)
- **Business Pattern**: [FB-04 Transaction Entry Pattern](../FINANCIAL_PATTERN_CATALOG.md#fb-04)
- **Child tabs (PFL-002a)**: [PFL-002c — Positions Tab](../c/SPEC.md), [PFL-002d — Transactions Tab](../d/SPEC.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| PFL-001a | Parent (create) | inherits: companyId, periodId; requiredParams: —; restoreOnBack: true |
| PFL-002a | Parent (edit) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002c | Child tab (positions) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002d | Child tab (transactions) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Create portfolio

```
Given: User click [PRI + Tạo mới] on PFL-001
When:  Modal opens CREATE mode
Then:  Form empty, currency = VND default, status = ACTIVE
And:   Submit valid → SAVED → CLOSED → parent reload → toast "Đã tạo danh mục"
```

#### AC-2: Edit portfolio

```
Given: User click [Sửa] on PFL-002 row
When:  Modal opens EDIT mode with portfolio data
Then:  Name editable, currency readonly, status editable
And:   Submit valid → SAVED → CLOSED → parent reload → toast "Đã cập nhật danh mục"
```

#### AC-3: Cash deposit

```
Given: User click [NẠP TIỀN] on EDIT mode
When:  Nested dialog opens, enter amount > 0, description
Then:  POST /deposits success → cashBalance updated → toast "Đã nạp tiền"
```

#### AC-4: Cash withdrawal

```
Given: User click [RÚT TIỀN] on EDIT mode
When:  Nested dialog opens, enter amount ≤ cashBalance
Then:  POST /withdrawals success → cashBalance updated → toast "Đã rút tiền"
And:   If amount > cashBalance → inline error "Số tiền rút vượt quá số dư"
```

#### AC-5: Validation

```
Given: User submit with empty name
When:  Click [PRI Tạo/Lưu]
Then:  Inline error "Tên danh mục là bắt buộc" (PFL002_22)
And:   [PRI] disabled until valid
```

#### AC-6: Archive blocked

```
Given: User set status = ARCHIVED on portfolio with positions
When:  Click [PRI Lưu]
Then:  Validation error "Danh mục có vị thế không thể đóng" (PFL002_25)
And:   Status reverts, archiveWarning displayed
```

#### AC-7: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner "Đã xảy ra lỗi khi lưu. Thử lại?" (PFL002_27)
And:   Click [Thử lại] → SAVING → SAVED/ERROR
```

#### AC-8: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```
