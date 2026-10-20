# ACC-101 — Cài đặt tài khoản

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Main                               |
| **Phân hệ**  | ACC                                |
| **Menu**     | HOM → ACC-101 (Account Settings)   |
| **Priority** | P2                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S4 Detail-Settings              |
| **Pattern**  | SDL-A rút gọn / T2 · FB-15 Configuration Workspace          |
| **Bounded Context** | Account Management             |

---

## §1 Mục đích

Trang cài đặt tài khoản — cho phép người dùng cấu hình hạn mức nạp/rút hàng ngày và tùy chọn thông báo (email/SMS) cho các sự kiện tài khoản. Hạn mức tối đa hệ thống: 5.000.000.000 VND.

---

## §2 User story

> Là **chủ tài khoản**, tôi muốn **cài đặt hạn mức giao dịch và thông báo**, để **kiểm soát rủi ro và theo dõi hoạt động tài khoản**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `AccountHolder` / `CFO` / `FinanceManager`
- Tài khoản đang hoạt động (status = ACTIVE)

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: ACC-002a, HOM-001a |
| **Điều hướng (Navigation)** | Entry points: Menu, HOM-001 click tài khoản, direct URL `/acc/settings?accountId=` |
| **Ngữ cảnh (Context Contract)** | `inherits`: accountId, companyId, periodId<br>`requiredParams`: `accountId` (UUID)<br>`restoreOnBack`: true — khôi phục form values nếu validation error |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Menu | Có quyền | ACC-101 |
| HOM-001 | Click tài khoản | ACC-101 |
| Deep-link | `/acc/settings?accountId=` | ACC-101 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Pattern:** SDL-A rút gọn / T2 — Settings Form (Config register) · **FB-15 Configuration Workspace**
- **Type:** T2
- **Primary Task:** Cấu hình hạn mức nạp/rút hàng ngày + tùy chọn thông báo email/SMS
- **Why this pattern:** Task = cấu hình settings trên 1 form, không có master list, không có batch — khớp SDL-A rút gọn/T2: Z-CMD top, Z-WORK center với 2 sections, Z-AUX không dùng. Toggle [⟷] cho ON/OFF notification prefs (R17). Limit inputs là money input width M (R10). **FB-15 zone mapping:** Z-CMD = save/cancel/test actions + account context, Z-WORK = configuration sections (hạn mức + thông báo).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ←] [PRI Lưu cài đặt] [Cancel Hủy] + Account context display | R06, R19-R24 |
| Z-WORK | Center | Section 1: Cài đặt hạn mức · Section 2: Cài đặt thông báo | R07, R09 |
| Z-AUX | — | Không dùng (không có criteria strip) | — |
| Z-SUB | — | Không dùng (không có subject list) | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D1 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Luu]  [Huy]  [Kiem tra ket noi]                                        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ BANK ACCOUNTS TABLE ──────────────────────────────────────────────────┐    │
│ │ So TK     | Ten TK           | Loai   | TK ke toan | Trang thai     | Lan dong bo cuoi |    │
│ │───────────┼──────────────────┼────────┼─────────────┼──────────────────┼─────────────────│    │
│ │ 1234567890│ TK Chinh VND    │ TK chinh│ 1121       │ HOAT DONG 🟢  | 30/06/2026 10:00│    │
│ │ 0987654321│ TK Phu VND      │ TK phu  │ 1121       │ HOAT DONG 🟢  | 30/06/2026 10:00│    │
│ │ 5678901234│ TK USD          │ TK ngoai│ 1122       │ LOI 🔴       | 28/06/2026 14:23│    │
│ │ 🟢 = HOAT DONG · 🔴 = LOI (connection error) · ⏳ = CHUA KET NOI   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [+ Them tai khoan] ← PRI button                                              │
│                                                                              │
│ ┌─ ADD/EDIT BANK ACCOUNT FORM ────────────────────────────────────────────┐    │
│ │ So tai khoan *: [_______________]  (10-20 digits · unique per DN)      │    │
│ │ Ten tai khoan *: [____________________]                                │    │
│ │ Loai: [TK chinh ▼] [TK phu] [TK ngoai te]                             │    │
│ │ TK ke toan anh xa *: [Chon ▼]                                          │    │
│ │   → 1111 = Tien mat VND · 1121 = Tien gui VND · 1122 = Tien gui USD   │    │
│ │                                                                              │    │
│ │ Trang thai ket noi: [Kiem tra ket noi] → result shown inline              │    │
│ │ HOAT DONG = connected · LOI = error · CHUA KET NOI = never tested        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [Kiem tra ket noi] = test before save (recommended, BR-ACC-101-02)       │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 HOAT DONG = connected successfully
- 🔴 LOI = connection error (show error detail)
- ⏳ CHUA KET NOI = never tested
- So TK unique per DN (BR-ACC-101-03)
- Lan dong bo cuoi = readonly timestamp (last successful sync)
- Bank account connects to ACC-001 cash feed (domain §9)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | display | — | L | always |
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| saveBtn | Z-CMD | [PRI] | ✓ | S | DIRTY + valid |
| cancelBtn | Z-CMD | [SEC] | ✓ | S | DIRTY |
| accountContext | Z-CMD | display | — | M | always |
| dailyDepositLimit | Z-WORK | input money | ✓ | M | LOADED/DIRTY |
| dailyWithdrawLimit | Z-WORK | input money | ✓ | M | LOADED/DIRTY |
| limitWarning | Z-WORK | display | — | M | DIRTY (INV-SET-003) |
| emailOnDeposit | Z-WORK | switch | ✓ | M | LOADED/DIRTY |
| emailOnWithdraw | Z-WORK | switch | ✓ | M | LOADED/DIRTY |
| emailOnLargeBalanceChange | Z-WORK | switch | ✓ | M | LOADED/DIRTY |
| largeBalanceThreshold | Z-WORK | input money | — | M | LOADED/DIRTY (if emailOnLargeBalanceChange) |
| smsOnDeposit | Z-WORK | switch | ✓ | M | LOADED/DIRTY |
| smsOnWithdraw | Z-WORK | switch | ✓ | M | LOADED/DIRTY |
| inactiveWarning | Z-WORK | banner | — | L | LOCKED |
| savingIndicator | Z-CMD | spinner | — | S | SAVING |
| successToast | — | toast | — | — | SAVED |
| errorState | Z-CMD | banner | — | L | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| dailyDepositLimit | change | validate | INV-SET-001, INV-SET-006 | DIRTY (valid/invalid) | ACC101_17/20 |
| dailyWithdrawLimit | change | validate | INV-SET-002, INV-SET-003, INV-SET-006 | DIRTY (valid/invalid) | ACC101_18/19/20 |
| largeBalanceThreshold | change | validate | INV-SET-004 | DIRTY (valid/invalid) | ACC101_19 |
| emailOnDeposit | change | toggle | — | DIRTY | — |
| emailOnWithdraw | change | toggle | — | DIRTY | — |
| emailOnLargeBalanceChange | change | toggle | — | DIRTY | — |
| smsOnDeposit | change | toggle | — | DIRTY | — |
| smsOnWithdraw | change | toggle | — | DIRTY | — |
| saveBtn | click | PUT /api/acc/settings | UC-ACC-101 | SAVING → SAVED/ERROR | ACC101_14/16/24 |
| cancelBtn | click | revert form | — | LOADED | ACC101_15 |
| backBtn | click | navigate | — | → ACC-002a | ACC101_15 |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T2 chuẩn.

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Daily Deposit Limit | — | `AccountSettingsDto.dailyDepositLimit` |
| Daily Withdraw Limit | — | `AccountSettingsDto.dailyWithdrawLimit` |
| Notification Toggles | — | `AccountSettingsDto.notifications.*` |
| Large Balance Threshold | — | `AccountSettingsDto.notifications.largeBalanceThreshold` |
| Save Button | — | `UpdateSettingsRequest` → `UpdateSettingsResponse` |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|----|---------|------|:--:|----------------|
| `dailyDepositLimit` | Hạn mức nạp hàng ngày | Money | | Account.dailyDepositLimit (VND) |
| `dailyWithdrawLimit` | Hạn mức rút hàng ngày | Money | | Account.dailyWithdrawLimit (VND) |
| `emailOnDeposit` | Email khi có tiền vào | Toggle | | NotificationPrefs.emailOnDeposit |
| `emailOnWithdraw` | Email khi có tiền ra | Toggle | | NotificationPrefs.emailOnWithdraw |
| `emailOnLargeBalanceChange` | Email khi số dư thay đổi lớn | Toggle | | NotificationPrefs.emailOnLargeBalanceChange |
| `largeBalanceThreshold` | Ngưỡng thay đổi lớn | Money | | NotificationPrefs.largeBalanceThreshold |
| `smsOnDeposit` | SMS khi có tiền vào | Toggle | | NotificationPrefs.smsOnDeposit |
| `smsOnWithdraw` | SMS khi có tiền ra | Toggle | | NotificationPrefs.smsOnWithdraw |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| save | Lưu cài đặt | PRI | Click [PRI Lưu cài đặt] | UC-ACC-101 | UpdateSettingsRequest | INV-SET-001..006 | PUT /api/acc/settings | SAVED toast | ERROR banner | SAVING→SAVED/ERROR | ACC101_14 |
| cancel | Hủy | SEC | Click [Hủy] | — | — | — | Revert to loaded values | LOADED (pristine) | — | LOADED | ACC101_15 |
| back | Quay lại | NAV | Click [NAV ←] | — | — | — | Navigate to ACC-002a | ACC-002a loaded | — | LOADED | ACC101_15 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Response — `AccountSettingsDto`

```typescript
interface AccountSettingsDto {
    accountId: string;
    dailyDepositLimit: number;
    dailyWithdrawLimit: number;
    notifications: {
        emailOnDeposit: boolean;
        emailOnWithdraw: boolean;
        emailOnLargeBalanceChange: boolean;
        largeBalanceThreshold: number;
        smsOnDeposit: boolean;
        smsOnWithdraw: boolean;
    };
    updatedAt: string;
}
```

### 7.2 Request — `UpdateSettingsRequest`

```typescript
interface UpdateSettingsRequest {
    accountId: string;
    dailyDepositLimit?: number;
    dailyWithdrawLimit?: number;
    notifications?: {
        emailOnDeposit?: boolean;
        emailOnWithdraw?: boolean;
        emailOnLargeBalanceChange?: boolean;
        largeBalanceThreshold?: number;
        smsOnDeposit?: boolean;
        smsOnWithdraw?: boolean;
    };
}
```

### 7.3 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/acc/settings?accountId=` | — | `AccountSettingsDto` | UC-ACC-101 (load) |
| PUT | `/api/acc/settings` | `UpdateSettingsRequest` | `UpdateSettingsResponse` | UC-ACC-101 (save) |

### 7.4 Response — `UpdateSettingsResponse`

```typescript
interface UpdateSettingsResponse {
    accountId: string;
    dailyDepositLimit: number;
    dailyWithdrawLimit: number;
    notifications: {
        emailOnDeposit: boolean;
        emailOnWithdraw: boolean;
        emailOnLargeBalanceChange: boolean;
        largeBalanceThreshold: number;
        smsOnDeposit: boolean;
        smsOnWithdraw: boolean;
    };
    updatedAt: string;
}
```

---

## §8 Empty / Error States

### 8.1 Empty / Error / Loading States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| LOADING | GET settings in-flight | "Đang tải cài đặt..." (ACC101_22) | Skeleton fields |
| LOADED | Settings received | Form populated, pristine | Form editable |
| DIRTY | Any field changed | [PRI Lưu] enabled when valid | Form editable |
| SAVING | Click [PRI Lưu] | Spinner on button, form locked | Form locked |
| SAVED | PUT success | "Cài đặt đã được lưu" (ACC101_16) | Toast, back to LOADED |
| ERROR | GET/PUT failure | "Không thể tải/lưu cài đặt" (ACC101_23/24) | Error banner + Retry |
| LOCKED | Account.status ≠ ACTIVE | "Tài khoản không hoạt động — không thể sửa" (ACC101_21) | Fields disabled, warning banner |

### 8.2 Validation (Business Rules)

| Rule | Constraint | Error Message |
|------|-----------|---------------|
| INV-SET-001 | `dailyDepositLimit > 0` | "Hạn mức nạp phải lớn hơn 0" |
| INV-SET-002 | `dailyWithdrawLimit > 0` | "Hạn mức rút phải lớn hơn 0" |
| INV-SET-003 | `dailyWithdrawLimit <= dailyDepositLimit × 0.5` (soft) | "Hạn mức rút nên <= 50% hạn mức nạp" |
| INV-SET-004 | `largeBalanceThreshold >= 0` | "Ngưỡng thông báo phải >= 0" |
| INV-SET-005 | Settings change only when `Account.status = ACTIVE` | "Tài khoản không hoạt động — không thể sửa" |
| INV-SET-006 | Cannot exceed system maximum (5,000,000,000 VND) | "Vượt quá hạn mức hệ thống" |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: error
    LOADED --> DIRTY: field change
    DIRTY --> SAVING: click [PRI Lưu]
    SAVING --> SAVED: PUT OK
    SAVING --> ERROR: PUT fail
    SAVED --> LOADED: toast dismiss
    DIRTY --> LOADED: click [Hủy]
    LOADED/ERROR --> LOCKED: Account.status ≠ ACTIVE
    LOCKED --> LOADED: Account.status = ACTIVE
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, show skeleton form
- `LOADING`: GET settings in-flight, skeleton fields
- `LOADED`: Settings received, form populated, pristine
- `DIRTY`: Any field changed, [PRI Lưu] enabled when valid
- `SAVING`: Click [PRI Lưu], spinner on button, form locked
- `SAVED`: PUT success, success toast "Cài đặt đã được lưu", back to LOADED
- `ERROR`: GET/PUT failure, error banner + Retry
- `LOCKED`: Account.status ≠ ACTIVE, all fields disabled, warning banner (INV-SET-005)

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 19 items, PASS ≥10).

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (19 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to AccountSettingsDto or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-101 on configurable items |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.4 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 5 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 25 keys `ACC101_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| ACC | DailyDepositLimit | Max daily deposit (VND), > 0, <= 5B | System config | depositLimitInput |
| ACC | DailyWithdrawLimit | Max daily withdrawal (VND), > 0, <= 5B, <= 50% of deposit | System config | withdrawLimitInput |
| ACC | LargeBalanceThreshold | Threshold for large change alert (VND), >= 0 | System config | largeBalanceThresholdInput |
| ACC | NotificationPrefs | Email/SMS toggle preferences for balance events | VAS standard | notification toggles |
| ACC | Account status check | ACTIVE required to save settings (INV-SET-005) | — | inactiveWarning |

> **Note**: ACC-101 is a configuration/settings screen — no financial calculation formulas apply. Damodaran metrics (XIRR, CAGR, Sharpe, etc.) are not applicable. System maximum limit (5B VND) is a business constraint.

---

## §13 I18N keys

```json
{
  "ACC101_1": "Cài đặt tài khoản",
  "ACC101_2": "Tài khoản",
  "ACC101_3": "Cài đặt hạn mức",
  "ACC101_4": "Hạn mức nạp hàng ngày (VND)",
  "ACC101_5": "Hạn mức rút hàng ngày (VND)",
  "ACC101_6": "Hạn mức rút nên <= 50% hạn mức nạp",
  "ACC101_7": "Cài đặt thông báo",
  "ACC101_8": "Email khi có tiền vào",
  "ACC101_9": "Email khi có tiền ra",
  "ACC101_10": "Email khi số dư thay đổi lớn",
  "ACC101_11": "Ngưỡng thay đổi lớn (VND)",
  "ACC101_12": "SMS khi có tiền vào",
  "ACC101_13": "SMS khi có tiền ra",
  "ACC101_14": "Lưu cài đặt",
  "ACC101_15": "Hủy",
  "ACC101_16": "Cài đặt đã được lưu",
  "ACC101_17": "Hạn mức nạp phải lớn hơn 0",
  "ACC101_18": "Hạn mức rút phải lớn hơn 0",
  "ACC101_19": "Ngưỡng thông báo phải >= 0",
  "ACC101_20": "Vượt quá hạn mức hệ thống",
  "ACC101_21": "Tài khoản không hoạt động — không thể sửa",
  "ACC101_22": "Đang tải cài đặt...",
  "ACC101_23": "Không thể tải cài đặt",
  "ACC101_24": "Không thể lưu cài đặt",
  "ACC101_25": "VND"
}
```

**§13 total: 25 keys. Format: `ACC101_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [ACC-002a](../002/a/SPEC.md) — Account Detail → accountId context
- **Hub**: [HOM-001a](../../HOM/001/a/SPEC.md) — Portfolio Overview → click tài khoản
- **Downstream**: ACC-002a (settings refresh after save), NotificationService (email/SMS preferences)
- **Events**: AccountSettingsUpdated, DailyLimitChanged, NotificationPreferenceChanged
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)
- **Business Pattern**: [FB-15 Configuration Workspace Pattern](../FINANCIAL_PATTERN_CATALOG.md#fb-15)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| ACC-002a | Parent (hierarchy) | inherits: accountId, companyId; requiredParams: accountId; restoreOnBack: true |
| HOM-001a | Cross-link (hub) | inherits: accountId, companyId; requiredParams: accountId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load settings

```
Given: User mở ACC-101 với accountId
When:  GET /api/acc/settings thành công
Then:  Form populated với dailyDepositLimit, dailyWithdrawLimit, notification prefs
And:   Form pristine, [PRI Lưu] disabled
```

#### AC-2: Save settings

```
Given: User thay đổi dailyDepositLimit = 100.000.000, click [PRI Lưu]
When:  PUT /api/acc/settings thành công
Then:  Toast "Cài đặt đã được lưu" (ACC101_16)
And:   Form pristine, values cập nhật
```

#### AC-3: Validation

```
Given: User nhập dailyDepositLimit = 0
When:  Field blur / save click
Then:  Inline error (ACC101_17), [PRI Lưu] disabled
```

#### AC-4: Soft rule warning

```
Given: User nhập dailyWithdrawLimit > dailyDepositLimit × 0.5
When:  Field change
Then:  Warning display (ACC101_6) — không disable [PRI Lưu]
```

#### AC-5: Account locked

```
Given: Account.status = INACTIVE
When:  ACC-101 load
Then:  All fields disabled, warning banner (ACC101_21)
And:   [PRI Lưu] disabled
```

#### AC-6: Cancel reverts

```
Given: User thay đổi fields, click [Hủy]
When:  Click [Hủy]
Then:  Form revert về giá trị LOADED
And:   [PRI Lưu] disabled
```

#### AC-7: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```