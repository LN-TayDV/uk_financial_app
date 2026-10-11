# ACC-101 — Domain Design

> **Bounded Context**: Account Management
> **Screen mapping**: HOM-001 (hub) → ACC-101a (Account Settings)
> **Parent domain**: ACC-002/a (Account Detail)

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | Account Management |
| Sub-domain | Account Configuration |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Transaction Script (configuration update) |
| Architecture | Layered |
| Screen mapping | HOM-001 (hub) → ACC-101a (Settings) |
| Parent screen | ACC-002a (Account Detail — context source) |
| Purpose | Per-account configuration: limits, notifications, preferences |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `AccountSettingsUpdated` | Account limits or preferences changed |
| `DailyLimitChanged` | Deposit or withdraw daily limit updated |
| `NotificationPreferenceChanged` | Email/SMS notification settings changed |

**Event consumers**: ACC-002a (settings refresh), NotificationService.

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with |
|---|---|---|
| **AccountSettings** | Per-account configuration (limits, preferences) | ACC-002a Account aggregate |
| **DailyLimit** | Per-day deposit/withdrawal cap | ACC-002a `dailyDepositLimit` / `dailyWithdrawLimit` |
| **NotificationPreference** | Email/SMS settings for balance / transaction alerts | VAS standard |
| **Account** | Aggregate Root being configured | ACC-002a |

---

## 4. Value Objects

```typescript
interface AccountSettingsVO {
    accountId: string;
    dailyDepositLimit: number;   // > 0, VND
    dailyWithdrawLimit: number;  // > 0, VND
    notifications: NotificationPrefs;
}

interface NotificationPrefs {
    emailOnDeposit: boolean;
    emailOnWithdraw: boolean;
    emailOnLargeBalanceChange: boolean;
    largeBalanceThreshold: number;  // VND
    smsOnDeposit: boolean;
    smsOnWithdraw: boolean;
}

interface UpdateSettingsRequest {
    accountId: string;
    dailyDepositLimit?: number;
    dailyWithdrawLimit?: number;
    notifications?: Partial<NotificationPrefs>;
}

interface UpdateSettingsResponse {
    accountId: string;
    settings: AccountSettingsVO;
    updatedAt: string;          // ISO datetime
}

type AccountStatus = 'ACTIVE' | 'FROZEN' | 'CLOSED';
```

---

## 5. Entity & Aggregate Root

> **Reuses** `Account` (Aggregate Root) from ACC-002/a.
> ACC-101 modifies `Account` configuration fields.

| Concept | Source | Role |
|---|---|---|
| **Account** | ACC-002a | Aggregate Root — limits and status fields updated here |
| **AccountSettings** | This screen | Configuration VO derived from Account fields |

---

## 6. Business Rules & Invariants

| ID | Rule | Constraint | Error |
|---|---|---|---|
| INV-SET-001 | `dailyDepositLimit > 0` | Save rejected | "Hạn mức nạp phải lớn hơn 0" |
| INV-SET-002 | `dailyWithdrawLimit > 0` | Save rejected | "Hạn mức rút phải lớn hơn 0" |
| INV-SET-003 | `dailyWithdrawLimit <= dailyDepositLimit * 0.5` | Warning | "Hạn mức rút nên <= 50% hạn mức nạp" |
| INV-SET-004 | `largeBalanceThreshold >= 0` | Save rejected | "Ngưỡng thông báo phải >= 0" |
| INV-SET-005 | Settings change only when `Account.status = ACTIVE` | Save blocked | "Tài khoản không hoạt động — không thể sửa" |
| INV-SET-006 | Cannot increase limit beyond system maximum (5,000,000,000 VND) | Save rejected | "Vượt quá hạn mức hệ thống" |

---

## 7. Domain State (LOCKED scenario)

> **Not applicable** — ACC-101a is an operational settings screen, not a locked analytical scenario.
> Domain state is derived from the Account aggregate (limits, preferences).

---

## 8. Domain Service

```typescript
class AccountSettingsService {
    /**
     * ACC-101: Get current account settings
     */
    getSettings(accountId: string): AccountSettingsVO;

    /**
     * ACC-101: Update account limits and preferences
     * UC-ACC-101
     */
    updateSettings(request: UpdateSettingsRequest): UpdateSettingsResponse;

    /**
     * Validate settings without persisting
     */
    validateSettings(request: UpdateSettingsRequest): ValidationResult;
}
```

---

## 9. Data Lineage

```
ACC-002a: Account.id (route param)
    ↓
ACC-101a: Read Account limits + preferences → AccountSettingsVO
    ↓
UpdateSettingsRequest → AccountSettingsService.updateSettings
    ↓
Account (updated) → AccountSettingsUpdated event
    → ACC-002a refresh
    → NotificationService update
```

### §6.1 Screen Item Traceability

> **Screen**: ACC-101a — Account Settings
> **Screen Type**: S4 Detail-Settings | **Density**: D2 | **Anchor**: settingsForm
> **Screen Role**: main | **Pattern**: R-fin-R-02

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | DISPLAY | "Cài đặt tài khoản" | — | — | Loaded | — |
| 2 | accountInfo | DISPLAY | Thông tin tài khoản đang sửa | Account.accountNumber | — | Loaded | — |
| 3 | limitsSection | DISPLAY | Cài đặt hạn mức | — | — | Loaded | — |
| 4 | depositLimitInput | INPUT | Hạn mức nạp hàng ngày (VND) | .dailyDepositLimit | INV-SET-001, INV-SET-006 | Idle/Invalid | Input (VND format) |
| 5 | depositLimitError | VALIDATION | Lỗi hạn mức nạp | — | INV-SET-001, INV-SET-006 | Invalid | Inline error |
| 6 | withdrawLimitInput | INPUT | Hạn mức rút hàng ngày (VND) | .dailyWithdrawLimit | INV-SET-002, INV-SET-003, INV-SET-006 | Idle/Invalid | Input (VND format) |
| 7 | withdrawLimitError | VALIDATION | Lỗi hạn mức rút | — | INV-SET-002, INV-SET-006 | Invalid | Inline error |
| 8 | limitWarning | VALIDATION | Cảnh báo tỷ lệ rút/nạp | — | INV-SET-003 | Warning | Inline warning |
| 9 | notificationsSection | DISPLAY | Cài đặt thông báo | — | — | Loaded | — |
| 10 | emailOnDepositToggle | INPUT | Email khi có tiền vào | .notifications.emailOnDeposit | — | Idle | Toggle |
| 11 | emailOnWithdrawToggle | INPUT | Email khi có tiền ra | .notifications.emailOnWithdraw | — | Idle | Toggle |
| 12 | emailOnLargeBalanceToggle | INPUT | Email khi số dư thay đổi lớn | .notifications.emailOnLargeBalanceChange | — | Idle | Toggle |
| 13 | largeBalanceThresholdInput | INPUT | Ngưỡng thay đổi lớn (VND) | .notifications.largeBalanceThreshold | INV-SET-004 | Idle/Invalid | Input |
| 14 | smsOnDepositToggle | INPUT | SMS khi có tiền vào | .notifications.smsOnDeposit | — | Idle | Toggle |
| 15 | smsOnWithdrawToggle | INPUT | SMS khi có tiền ra | .notifications.smsOnWithdraw | — | Idle | Toggle |
| 16 | saveBtn | COMMAND | Lưu cài đặt | UpdateSettingsRequest | UC-ACC-101 | Idle/Processing | Click → save |
| 17 | cancelBtn | COMMAND | Huỷ thay đổi | — | — | Loaded | Click |
| 18 | processingIndicator | FEEDBACK | Đang lưu | — | UC-ACC-101 | Processing | Spinner on button |
| 19 | successState | FEEDBACK | Lưu thành công | UpdateSettingsResponse | — | Success | Toast + redirect |
| 20 | errorState | FEEDBACK | Lỗi lưu cài đặt | — | UC-ACC-101 | Error | Error message + retry |
| 21 | inactiveWarning | STATUS | Cảnh báo tài khoản không hoạt động | Account.status | INV-SET-005 | Loaded | Banner |

**Total: 21 items. Target: >= 15. Status: PASS.**

## §36B Canonical Checklist

| Domain Layer | ACC-101a Mapping | Status |
|---|---|---|
| **Bounded Context** | Account Management | :white_check_mark: PASS |
| **Entity** | None — config-only screen | :white_check_mark: PASS |
| **Value Object** | AccountSettingsVO, NotificationPrefs, UpdateSettingsRequest | :white_check_mark: PASS |
| **Aggregate Root** | Account (ACC-002a, updated here) | :white_check_mark: PASS |
| **Service** | AccountSettingsService.getSettings() · updateSettings() | :white_check_mark: PASS |
| **Domain Event** | AccountSettingsUpdated, DailyLimitChanged, NotificationPreferenceChanged | :white_check_mark: PASS |
| **Invariant** | INV-SET-001..006 | :white_check_mark: PASS |
| **External Dependency** | ACC-002a (Account context), NotificationService | :white_check_mark: PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | ACC-002a | Account (read-only) | — | — |
| Same | ACC-101 | AccountSettingsVO | Account | — |
| Downstream | ACC-002a | — | Account (updated) | NotificationService |

## §6.3 I18N Key Coverage

| i18n Key Prefix | Screen Item | Count |
|---|---|---|
| ACC101_1..40 | Page title, section headers, labels, buttons | 40 keys |
| ACC101_ENUM | Notification preference labels | 6 keys |
| **Total** | | **46+ keys** |

---

## §10 Service Algorithm Index

| ALGO-ID | Method | Input | Output | Status |
|---|---|---|---|---|
| ALGO-101 | getSettings | accountId | AccountSettingsVO | :white_check_mark: PASS |
| ALGO-102 | updateSettings | UpdateSettingsRequest | UpdateSettingsResponse | :white_check_mark: PASS |
