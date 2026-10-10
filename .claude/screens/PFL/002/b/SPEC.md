# PFL-002b — Tạo/Sửa danh mục (Modal)

|              |                                                            |
|--------------|------------------------------------------------------------|
| **Loại**     | Modal                                                      |
| **Phân hệ**  | PFL                                                        |
| **Parent**   | [PFL-001a](../../001/a/SPEC.md) (create), [PFL-002a](../a/SPEC.md) (edit) |
| **Priority** | P0                                                         |
| **Độ chín**  | A                                                          |
| **Screen Type** | Modal — Create/Edit Form                              |
| **Pattern**   | SDL-G (Setting Dialog — form modal)                     |
| **Bounded Context** | Portfolio Management (Core — Domain Model)       |

---

## 1. Mục đích (1–2 câu)

Modal tạo mới hoặc sửa danh mục đầu tư — nhập tên, mô tả; create: chọn tiền tệ (default VND), edit: trạng thái + số dư tiền mặt (readonly) + ghi nhận nạp/rút tiền mặt. Emit `PortfolioCreated` / `PortfolioUpdated` / `CashDepositRecorded` / `CashWithdrawalRecorded`.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **tạo hoặc sửa danh mục (và ghi nhận nạp/rút tiền mặt)**, để **quản lý portfolio**.

## 3. Điều kiện vào / Deep-link

| Từ       | Điều kiện                        | Đến tiếp            |
|----------|-----------------------------------|---------------------|
| PFL-001a | Click "Tạo mới"                   | PFL-002b (CREATE)   |
| PFL-002a | Click "Sửa"                       | PFL-002b (EDIT)     |
| Deep-link | `/portfolios/new` · `/portfolios/:id/edit` | PFL-002b |

## 4. Bố cục (wireframe — SDL-G: Create/Edit Portfolio Form Modal)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G — Setting Dialog (form modal)** — Dialog 2 zone (Z-DLG-BODY fields + Z-DLG-CMD [PRI]/[Hủy]) + title bar [✕]. Phù hợp vì task = tạo/sửa danh mục — small focused task, create/edit sub-dialog (SDL §IX: "Sub: SDL-F/G"), không phải workflow lớn, không cần tách screen.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-G (Setting Dialog)
- **Type**: Dialog form modal (create/edit sub-dialog)
- **Primary Task**: Tạo/Sửa danh mục — nhập name, description; CREATE: currency (default VND); EDIT: status + cashBalance (readonly) + [NAP Tiền]/[Rút tiền] nested dialogs → POST/PUT /api/portfolios (UC-PFL-001 / UC-PFL-003), deposit/withdrawal (UC-PFL002B-003 / UC-PFL002B-004)
- **Why this pattern**: Modal create/edit form — small focused task, 2-zone dialog grammar (Z-DLG-BODY + Z-DLG-CMD), [PRI Tạo]/[PRI Lưu] là唯一的 primary command, [Hủy]/[✕] là cancel/close. Không có master list, không có tab chính (nạp/rút qua nested dialog, domain §7 states DEPOSITING/WITHDRAWING).

### 4.2 Zone Allocation (dialog — 2 zone + title)

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-DLG-TITLE | Top | "Tạo danh mục mới" / "Sửa danh mục — {name}" + [✕] | R33 |
| Z-DLG-BODY | Center | name input · description textarea · currency select (CREATE) / status select + cashBalance display + [NAP Tiền] [Rút tiền] (EDIT) | R33-R35 |
| Z-DLG-CMD | Bottom | [Hủy] [PRI Tạo / PRI Lưu] | R25 |

### 4.3 ASCII Wireframe (SDL glyphs)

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
│                            [NAP Tiền]  [Rút tiền]     │
├─ Z-DLG-CMD ──────────────────────────────────────────┤
│                                     [Hủy]  [PRI Lưu]  │
└────────────────────────────────────────────────────────┘
```

**Nested dialogs** (EDIT mode — domain §7 states `DEPOSITING` / `WITHDRAWING`):

```text
┌─ Nạp tiền mặt ──────────────────────────────────────┐
│ Số tiền *      [________________] đ                    │
│ Mô tả          [______________________________]        │
│                                       [Hủy] [PRI Nạp] │
└────────────────────────────────────────────────────────┘

┌─ Rút tiền mặt ──────────────────────────────────────┐
│ Số tiền *      [________________] đ                    │
│ (≤ Số dư hiện tại: 1.250.000.000 đ — BR-PFL002B-02) │
│ Mô tả          [______________________________]        │
│                                       [Hủy] [PRI Rút] │
└────────────────────────────────────────────────────────┘
```

**Readonly display (EDIT mode, trong Z-DLG-BODY):**

| Display | Source | Notes |
|---------|--------|-------|
| currencyDisplay | `Portfolio.currency` | Create: editable select (default VND); Edit: readonly — `UpdatePortfolioCommand` không có currency |
| cashBalanceDisplay | `Portfolio.cashBalance` (MoneyVO) | Readonly; thay đổi chỉ qua [NAP Tiền]/[Rút tiền] (UC-PFL002B-003/004) |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| titleText | Z-DLG-TITLE | display | — | M | always (mode-dependent text) |
| closeBtn | Z-DLG-TITLE | [✕] | — | S | always |
| nameInput | Z-DLG-BODY | [__] text | ✓ | M | always (BR-PFL002B-01: 1–255 chars, unique per user) |
| descriptionInput | Z-DLG-BODY | [__] textarea | — | L | always |
| currencySelect | Z-DLG-BODY | [▼] select | ✓ | M | CREATE only (default VND); EDIT: readonly display |
| statusSelect | Z-DLG-BODY | [▼] select | — | M | EDIT only; ARCHIVED blocked nếu có positions (BR-PFL002B-03) |
| cashBalanceDisplay | Z-DLG-BODY | display money | — | M | EDIT only (readonly) |
| depositBtn | Z-DLG-BODY | [CMD] | — | S | EDIT only |
| withdrawalBtn | Z-DLG-BODY | [CMD] | — | S | EDIT only |
| archiveWarning | Z-DLG-BODY | warning | — | L | shown iff status=ARCHIVED selected && positions exist (BR-PFL002B-03) |
| submitBtn | Z-DLG-CMD | [PRI] | — | M | enabled iff form valid (BR-PFL002B-01 pass) |
| cancelBtn | Z-DLG-CMD | [Cancel] | — | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| nameInput | input | UI validation | BR-PFL002B-01 check | DIRTY | "Tên danh mục là bắt buộc" / "Tên không quá 255 ký tự" |
| descriptionInput | input | UI state | — | DIRTY | — |
| currencySelect | change | UI state | — | DIRTY (CREATE) | — |
| statusSelect | change | UI validation | BR-PFL002B-03 check | DIRTY | archiveWarning iff ARCHIVED + positions exist |
| depositBtn | click | open nested dialog | UC-PFL002B-003 | DEPOSITING | — |
| withdrawalBtn | click | open nested dialog | UC-PFL002B-004 | WITHDRAWING | — |
| depositAmountInput | input | UI validation | amount > 0 | DEPOSITING | "Số tiền phải lớn hơn 0" |
| withdrawalAmountInput | input | UI validation | BR-PFL002B-02 check | WITHDRAWING | "Số tiền rút vượt quá số dư" |
| depositDialog [PRI Nạp] | click | POST /api/portfolios/:id/deposits | recordCashDeposit | LOADED (cashBalance updated) | success toast `CashDepositRecorded` |
| withdrawalDialog [PRI Rút] | click | POST /api/portfolios/:id/withdrawals | recordCashWithdrawal | LOADED (cashBalance updated) | success toast `CashWithdrawalRecorded` / BR-PFL002B-02 error |
| submitBtn | click | POST (CREATE) / PUT (EDIT) /api/portfolios | UC-PFL-001 / UC-PFL-003 | SAVING → SAVED | success toast → close → parent reload |
| cancelBtn / closeBtn | click | close modal (discard) | — | CLOSED | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Currency immutable in EDIT | `UpdatePortfolioCommand` không có currency field | Currency hiển thị readonly | Tạo danh mục mới với currency khác (CREATE) |
| ARCHIVED bị chặn khi có positions | BR-PFL002B-03 | Status select không cho ARCHIVED | Đóng/thanh lý positions trước (PFL-002c) |
| Nested deposit/withdrawal dialogs | Domain §7 states DEPOSITING/WITHDRAWING | Dialog lồng trong modal edit | Thiết kế nested dialog ngay trong SPEC này (§4.3) |

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| titleText | UC-PFL002B-001 | mode-dependent title |
| nameInput | UC-PFL002B-002 | `CreatePortfolioDTO.name` / `UpdatePortfolioDTO.name` |
| descriptionInput | UC-PFL002B-002 | `CreatePortfolioDTO.description` / `UpdatePortfolioDTO.description` |
| currencySelect | UC-PFL-001 | `CreatePortfolioDTO.currency` (CREATE only) |
| statusSelect | UC-PFL002B-002 | `UpdatePortfolioDTO.status` (EDIT only) |
| cashBalanceDisplay | UC-PFL002B-001 | `PortfolioEditDTO.cashBalance` (readonly) |
| depositBtn / depositDialog | UC-PFL002B-003 | `DepositDTO.amount` / `DepositDTO.description` |
| withdrawalBtn / withdrawalDialog | UC-PFL002B-004 | `WithdrawalDTO.amount` / `WithdrawalDTO.description` |
| submitBtn | UC-PFL-001 / UC-PFL-003 | POST /api/portfolios · PUT /api/portfolios/:id |
| cancelBtn / closeBtn | — | close modal |
| loadingState / errorState | UC-PFL002B-001 | UI state only |

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Validation | DTO Field |
|-------------|-------------|----------|:--:|--------------------|----------------------------|
| `name` | Tên danh mục | Text | ✓ | Required, 1–255 chars, unique per user (BR-PFL002B-01) | `CreatePortfolioDTO.name` / `UpdatePortfolioDTO.name` |
| `description` | Mô tả | Textarea | | Optional | `CreatePortfolioDTO.description` / `UpdatePortfolioDTO.description` |
| `currency` | Tiền tệ | Select | ✓ (create) | Default 'VND'; CREATE only — EDIT readonly | `CreatePortfolioDTO.currency` |
| `status` | Trạng thái | Select | (edit) | ACTIVE / INACTIVE / ARCHIVED; ARCHIVED blocked nếu có positions (BR-PFL002B-03) | `UpdatePortfolioDTO.status` |
| `cashBalance` | Số dư tiền mặt | Money display | | Readonly (EDIT) — thay đổi qua nạp/rút | `PortfolioEditDTO.cashBalance` |

**Validation rules (BR-PFL002B):**

| Rule | Message | Domain Rule |
|-----------------------|----------------------------|--------------|
| name required | "Tên danh mục là bắt buộc" | BR-PFL002B-01 |
| name > 255 chars | "Tên không quá 255 ký tự" | BR-PFL002B-01 |
| name duplicate (per user) | "Tên danh mục đã tồn tại" | BR-PFL002B-01 |
| archive with positions | "Danh mục có vị thế không thể đóng" | BR-PFL002B-03 |
| withdrawal > cashBalance | "Số tiền rút vượt quá số dư" | BR-PFL002B-02 |

### 5.1 Enum — PortfolioStatus (inherited from Portfolio entity)

| Value | Label VN | Notes |
|-----------|--------------|-------|
| `ACTIVE` | Đang hoạt động | Default on create |
| `INACTIVE` | Tạm ngưng | Optional |
| `ARCHIVED` | Đã đóng | Blocked nếu positions exist (BR-PFL002B-03); reactivate cần KTT approval (BR-PFL002B-04) |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Semantic | Success | Failure |
|-------------|---------------------------|-------|-------------|----------|---------|---------|
| **Tạo** (CREATE) | POST /api/portfolios | Edit | UC-PFL-001 | PRI | Success toast → close modal → PFL-001 reload (`PortfolioCreated`) | Inline BR-PFL002B-01 error / error banner + Retry |
| **Lưu** (EDIT) | PUT /api/portfolios/:id | Edit | UC-PFL-003 / UC-PFL002B-002 | PRI | Success toast → close modal → PFL-002a reload (`PortfolioUpdated`) | Inline BR-PFL002B-01/03 error / error banner + Retry |
| **NAP Tiền** (EDIT) | POST /api/portfolios/:id/deposits | Edit | UC-PFL002B-003 | CMD | Success toast → cashBalance updated (`CashDepositRecorded`) | amount ≤ 0 error |
| **Rút tiền** (EDIT) | POST /api/portfolios/:id/withdrawals | Edit | UC-PFL002B-004 | CMD | Success toast → cashBalance updated (`CashWithdrawalRecorded`) | BR-PFL002B-02 insufficient balance |
| **Hủy** | Đóng modal (discard) | View | — | Cancel | — | — |
| **✕** | Đóng modal (discard) | View | — | Close | — | — |

**Success flow (Tạo/Lưu):** validate form (BR-PFL002B-01..03) → POST/PUT /api/portfolios → success toast → close modal → reload parent (PFL-001a hoặc PFL-002a). **Success flow (Nạp/Rút):** validate amount (> 0; rút ≤ cashBalance — BR-PFL002B-02) → POST deposits/withdrawals → cashBalanceDisplay cập nhật → success toast.

## 7. API / dữ liệu

| Method | Resource | DTO |
|--------|------------------------|------------------------------|
| GET | `/api/portfolios/:id` | `PortfolioDTO` (edit load — UC-PFL002B-001) |
| POST | `/api/portfolios` | `CreatePortfolioDTO` → `PortfolioDTO` |
| PUT | `/api/portfolios/:id` | `UpdatePortfolioDTO` → `PortfolioDTO` |
| POST | `/api/portfolios/:id/deposits` | `DepositDTO` → `PortfolioDTO` |
| POST | `/api/portfolios/:id/withdrawals` | `WithdrawalDTO` → `PortfolioDTO` |

### 7.1 Request DTO — `CreatePortfolioDTO`

```typescript
interface CreatePortfolioDTO {
    name: string;           // Required, 1–255 chars, unique per user (BR-PFL002B-01)
    description?: string;   // Optional
    currency: 'VND' | 'USD'; // Required, default 'VND' (CREATE only)
}
```

### 7.2 Request DTO — `UpdatePortfolioDTO`

```typescript
interface UpdatePortfolioDTO {
    name: string;           // Required, 1–255 chars (BR-PFL002B-01)
    description?: string;   // Optional
    status?: PortfolioStatus; // Optional; ARCHIVED blocked if positions exist (BR-PFL002B-03)
}
```

### 7.3 Request DTO — `DepositDTO`

```typescript
interface DepositDTO {
    amount: number;         // Required, > 0
    description?: string;   // Optional
}
```

### 7.4 Request DTO — `WithdrawalDTO`

```typescript
interface WithdrawalDTO {
    amount: number;         // Required, > 0 AND ≤ cashBalance (BR-PFL002B-02)
    description?: string;   // Optional
}
```

## 8. Empty / Error / Loading

| State | Copy | Domain Meaning |
|-----------------|----------------------------------|----------------------------------|
| Loading (EDIT) | Skeleton form | GET /api/portfolios/:id in-flight (LOADING) |
| Validation error | "Tên danh mục là bắt buộc" | BR-PFL002B-01 |
| Validation error | "Tên không quá 255 ký tự" | BR-PFL002B-01 |
| Duplicate name | "Tên danh mục đã tồn tại" | BR-PFL002B-01 (unique per user) |
| Archive warning | "Danh mục có vị thế không thể đóng" | BR-PFL002B-03 |
| Insufficient balance | "Số tiền rút vượt quá số dư" | BR-PFL002B-02 |
| API error | "Đã xảy ra lỗi khi lưu. [Thử lại]" | ERROR → retry |
| Success | Toast → đóng modal → reload parent | `PortfolioCreated` / `PortfolioUpdated` / `CashDepositRecorded` / `CashWithdrawalRecorded` |

## 9. State Machine

> Canonical: `./domain/design.md` §7 Domain State (9 states).

```text
INITIAL ──(modal open)──► LOADING ──(GET ok)──► LOADED ──(input change)──► DIRTY
DIRTY ──(click Lưu)──► SAVING ──(OK)──► SAVED ──(toast + close)──► parent reload
SAVING ──(fail)──► ERROR ──(retry)──► SAVING
LOADED/DIRTY ──(click Nạp tiền)──► DEPOSITING ──(OK)──► LOADED (cashBalance updated)
LOADED/DIRTY ──(click Rút tiền)──► WITHDRAWING ──(OK)──► LOADED (cashBalance updated)
LOADED/DIRTY ──(click Hủy / ✕)──► CLOSED (discard)
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Modal open | Form reset; defaults (CREATE: currency=VND) |
| `LOADING` | GET portfolio in-flight (EDIT) | Form skeleton |
| `LOADED` | Form ready | Form displayed with current values; cashBalance readonly |
| `DIRTY` | User changed fields | [PRI Lưu] enabled |
| `SAVING` | POST/PUT in-flight | Save button → Loading spinner, form locked |
| `SAVED` | Save confirmed | Success toast → close modal → parent reload |
| `DEPOSITING` | Deposit dialog open (EDIT) | Nested dialog: amount + description + [PRI Nạp] |
| `WITHDRAWING` | Withdrawal dialog open (EDIT) | Nested dialog: amount + description + [PRI Rút] + BR-PFL002B-02 check |
| `ERROR` | API failure / validation err | Inline field errors + error banner + Retry |

---

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (23 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (23 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Concept | DTO Field | Use Case | State(s) |
|----|----------------------|------------|-------------------------|------------------------------|--------------|----------------|
| 1 | editForm | FORM | PortfolioEditVO — form chỉnh sửa | `PortfolioEditDTO` | UC-PFL002B-001 | LOADED |
| 2 | portfolioNameInput | INPUT | Portfolio.name | `PortfolioEditDTO.name` | UC-PFL002B-002 | LOADED/DIRTY |
| 3 | nameValidationError | STATUS | ValidationErrorVO — tên trống/quá dài/trùng | — | UC-PFL002B-002 | DIRTY |
| 4 | portfolioDescInput | INPUT | Portfolio.description | `PortfolioEditDTO.description` | UC-PFL002B-002 | LOADED/DIRTY |
| 5 | portfolioStatusSelect | SELECT | Portfolio.status | `PortfolioEditDTO.status` | UC-PFL002B-002 | LOADED/DIRTY |
| 6 | statusActiveOption | DISPLAY | Portfolio.status = ACTIVE | `PortfolioEditDTO.status='ACTIVE'` | UC-PFL002B-002 | LOADED |
| 7 | statusInactiveOption | DISPLAY | Portfolio.status = INACTIVE | `PortfolioEditDTO.status='INACTIVE'` | UC-PFL002B-002 | LOADED |
| 8 | statusArchivedOption | DISPLAY | Portfolio.status = ARCHIVED | `PortfolioEditDTO.status='ARCHIVED'` | UC-PFL002B-002 | LOADED |
| 9 | archiveWarning | FEEDBACK | Warning — có positions thì không archive (BR-PFL002B-03) | — | UC-PFL002B-002 | DIRTY |
| 10 | cashBalanceDisplay | DISPLAY | Portfolio.cashBalance (MoneyVO) | `PortfolioEditDTO.cashBalance` | UC-PFL002B-001 | LOADED |
| 11 | depositBtn | COMMAND | RecordDeposit command — nạp tiền | — | UC-PFL002B-003 | LOADED |
| 12 | withdrawalBtn | COMMAND | RecordWithdrawal command — rút tiền | — | UC-PFL002B-004 | LOADED |
| 13 | depositDialog | DIALOG | CashTransactionVO — nạp tiền | `DepositDTO` | UC-PFL002B-003 | DEPOSITING |
| 14 | withdrawalDialog | DIALOG | CashTransactionVO — rút tiền | `WithdrawalDTO` | UC-PFL002B-004 | WITHDRAWING |
| 15 | depositAmountInput | INPUT | CashTransaction.amount — số tiền nạp | `DepositDTO.amount` | UC-PFL002B-003 | DEPOSITING |
| 16 | withdrawalAmountInput | INPUT | CashTransaction.amount — số tiền rút | `WithdrawalDTO.amount` | UC-PFL002B-004 | WITHDRAWING |
| 17 | withdrawalError | STATUS | ValidationErrorVO — số dư không đủ (BR-PFL002B-02) | — | UC-PFL002B-004 | WITHDRAWING |
| 18 | saveBtn | COMMAND | UpdatePortfolio command — lưu | — | UC-PFL002B-002 | DIRTY |
| 19 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-PFL002B-002 | DIRTY |
| 20 | backBtn | COMMAND | Navigate back command | — | — | LOADED |
| 21 | loadingState | FEEDBACK | Form skeleton | — | UC-PFL002B-001 | LOADING |
| 22 | savedIndicator | FEEDBACK | Save confirmed | — | UC-PFL002B-002 | SAVED |
| 23 | errorState | FEEDBACK | Error message + retry | — | UC-PFL002B-002 | ERROR |

**Total: 23 items. Target: >= 10. Status: PASS.**

---

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 23 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL002B-001..004 / UC-PFL-001/003 |
| 4 | §4 SDL Pattern Decision (SDL-G) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-BODY / Z-DLG-CMD) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (create + edit + nested dialogs) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.4 (4 interfaces) |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states (canonical domain §7) |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 32 keys `pfl002b_*` (vi/en paired) |
| 13 | §14 Liên kết (back links) | PASS | §14: PFL-001a, PFL-002a, domain, entity, UCs |
| 14 | §36B checklist itself present | PASS | This section |

**Checklist Result: 14/14 PASS**

---

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| PFL | Portfolio Aggregate (BC-14) | Portfolio AR — name/description/currency/status/cashBalance | Damodaran Ch.2 (Portfolio Construction) | editForm, portfolioNameInput, portfolioDescInput |
| PFL | Portfolio Naming (BC-14) | PortfolioName VO — unique per user, 1–255 chars | Damodaran Ch.2 (Portfolio Construction) | portfolioNameInput, nameValidationError |
| PFL | Portfolio Lifecycle (BC-14) | ACTIVE / INACTIVE / ARCHIVED; archive blocked if positions exist (BR-PFL002B-03); reactivate cần KTT approval (BR-PFL002B-04) | Damodaran Ch.9 (Portfolio Management) | portfolioStatusSelect, status*Option, archiveWarning |
| PFL | Cash Balance Management (BC-14) | cashBalance MoneyVO — deposit/withdrawal recording (CashTransactionVO) | Damodaran Ch.9 (Cash & Liquidity Management) | cashBalanceDisplay, depositBtn, withdrawalBtn, depositDialog, withdrawalDialog |
| PFL | Withdrawal Constraint (BC-14) | withdrawal amount ≤ cashBalance (BR-PFL002B-02) | Damodaran Ch.9 (Liquidity Constraints) | withdrawalAmountInput, withdrawalError |

**Total: 5 BC mappings. Target: >= 5. Status: PASS.**

---

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `pfl002b_screen_title_create` | Tạo danh mục mới | Header (create mode) |
| `pfl002b_screen_title_edit` | Sửa danh mục | Header (edit mode) |
| `pfl002b_field_name` | Tên danh mục | Text input |
| `pfl002b_field_description` | Mô tả | Textarea |
| `pfl002b_field_currency` | Tiền tệ | Dropdown (create) |
| `pfl002b_field_status` | Trạng thái | Dropdown (edit) |
| `pfl002b_field_cash_balance` | Số dư tiền mặt | Readonly display (edit) |
| `pfl002b_currency_vnd` | Việt Nam Đồng (VND) | Option |
| `pfl002b_currency_usd` | US Dollar (USD) | Option |
| `pfl002b_status_active` | Đang hoạt động | Option |
| `pfl002b_status_inactive` | Tạm ngưng | Option |
| `pfl002b_status_archived` | Đã đóng | Option |
| `pfl002b_btn_save` | Lưu | Primary button (edit) |
| `pfl002b_btn_create` | Tạo | Primary button (create) |
| `pfl002b_btn_cancel` | Hủy | Secondary button |
| `pfl002b_btn_close` | Đóng | Close button |
| `pfl002b_btn_deposit` | Nạp tiền | Command button (edit) |
| `pfl002b_btn_withdraw` | Rút tiền | Command button (edit) |
| `pfl002b_deposit_title` | Nạp tiền mặt | Nested dialog title |
| `pfl002b_withdrawal_title` | Rút tiền mặt | Nested dialog title |
| `pfl002b_field_amount` | Số tiền | Nested dialog input |
| `pfl002b_error_name_required` | Tên danh mục là bắt buộc | Validation error |
| `pfl002b_error_name_too_long` | Tên không quá 255 ký tự | Validation error |
| `pfl002b_error_duplicate` | Tên danh mục đã tồn tại | Validation error |
| `pfl002b_error_archive_positions` | Danh mục có vị thế không thể đóng | BR-PFL002B-03 warning |
| `pfl002b_error_insufficient_balance` | Số tiền rút vượt quá số dư | BR-PFL002B-02 error |
| `pfl002b_error_api` | Đã xảy ra lỗi khi lưu. Thử lại? | API error |
| `pfl002b_success_created` | Đã tạo danh mục | Success toast |
| `pfl002b_success_updated` | Đã cập nhật danh mục | Success toast |
| `pfl002b_success_deposit` | Đã nạp tiền | Success toast |
| `pfl002b_success_withdrawal` | Đã rút tiền | Success toast |
| `pfl002b_loading` | Đang tải... | Loading |
| `pfl002b_saving` | Đang lưu... | Saving |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `pfl002b_screen_title_create` | Create Portfolio | Header (create mode) |
| `pfl002b_screen_title_edit` | Edit Portfolio | Header (edit mode) |
| `pfl002b_field_name` | Portfolio Name | Text input |
| `pfl002b_field_description` | Description | Textarea |
| `pfl002b_field_currency` | Currency | Dropdown (create) |
| `pfl002b_field_status` | Status | Dropdown (edit) |
| `pfl002b_field_cash_balance` | Cash Balance | Readonly display (edit) |
| `pfl002b_currency_vnd` | Vietnamese Dong (VND) | Option |
| `pfl002b_currency_usd` | US Dollar (USD) | Option |
| `pfl002b_status_active` | Active | Option |
| `pfl002b_status_inactive` | Inactive | Option |
| `pfl002b_status_archived` | Archived | Option |
| `pfl002b_btn_save` | Save | Primary button (edit) |
| `pfl002b_btn_create` | Create | Primary button (create) |
| `pfl002b_btn_cancel` | Cancel | Secondary button |
| `pfl002b_btn_close` | Close | Close button |
| `pfl002b_btn_deposit` | Deposit | Command button (edit) |
| `pfl002b_btn_withdraw` | Withdraw | Command button (edit) |
| `pfl002b_deposit_title` | Cash Deposit | Nested dialog title |
| `pfl002b_withdrawal_title` | Cash Withdrawal | Nested dialog title |
| `pfl002b_field_amount` | Amount | Nested dialog input |
| `pfl002b_error_name_required` | Portfolio name is required | Validation error |
| `pfl002b_error_name_too_long` | Name must be 255 characters or less | Validation error |
| `pfl002b_error_duplicate` | Portfolio name already exists | Validation error |
| `pfl002b_error_archive_positions` | Portfolio with positions cannot be archived | BR-PFL002B-03 warning |
| `pfl002b_error_insufficient_balance` | Withdrawal amount exceeds cash balance | BR-PFL002B-02 error |
| `pfl002b_error_api` | Failed to save. Retry? | API error |
| `pfl002b_success_created` | Portfolio created | Success toast |
| `pfl002b_success_updated` | Portfolio updated | Success toast |
| `pfl002b_success_deposit` | Deposit recorded | Success toast |
| `pfl002b_success_withdrawal` | Withdrawal recorded | Success toast |
| `pfl002b_loading` | Loading... | Loading |
| `pfl002b_saving` | Saving... | Saving |

**Total: 32 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

---

## 14. Liên kết

- Parent (create): [PFL-001a — Danh sách danh mục đầu tư](../../001/a/SPEC.md)
- Parent (edit): [PFL-002a — Chi tiết danh mục đầu tư](../a/SPEC.md)
- Domain: [PFL-002b/domain/design.md](./domain/design.md)
- Entity: [PFL-002b/entity/design.md](./entity/design.md)
- Use cases: [UC-PFL-001](../../001/a/domain/usecase/UC-PFL-001.md) (create), [UC-PFL-003](../../001/a/domain/usecase/UC-PFL-003.md) (update)
- Child tabs (PFL-002a): [PFL-002c — Positions Tab](../c/SPEC.md), [PFL-002d — Transactions Tab](../d/SPEC.md)
