# ACC-101 — Cài đặt tài khoản

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Main                               |
| **Phân hệ**  | ACC                                |
| **Menu**     | HOM → ACC-101 (Account Settings)   |
| **Priority** | P2                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S4 Detail-Settings              |
| **Pattern**  | SDL-A rút gọn / T2 (Settings Form) |
| **Bounded Context** | Account Management             |

---

## §1. Mục đích (1–2 câu)

Trang cài đặt tài khoản — cho phép người dùng cấu hình hạn mức nạp/rút hàng ngày và tùy chọn thông báo (email/SMS) cho các sự kiện tài khoản. Hạn mức tối đa hệ thống: 5.000.000.000 VND.

## §2. User story

> Là **chủ tài khoản**, tôi muốn **cài đặt hạn mức giao dịch và thông báo**, để **kiểm soát rủi ro và theo dõi hoạt động tài khoản**.

## §3. Điều kiện vào / Deep-link

| Từ        | Điều kiện       | Đến tiếp |
|-----------|-------------------|----------|
| Menu       | Có quyền          | ACC-101  |
| HOM-001  | Click tài khoản    | ACC-101  |
| Deep-link | `/acc/settings?accountId=` | ACC-101 |

## §4. Bố cục (wireframe — SDL-A rút gọn: Settings Form)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn / T2** — Settings register: form + [PRI], ít delete (R05, R06, R07, R09). Phù hợp vì task = cấu hình hạn mức + thông báo trên 1 form, không có master list, không có batch.

**Zone allocation (full-screen):**

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ←] [PRI Lưu cài đặt] [Cancel Hủy] | R06, R19-R24 |
| Z-WORK | Center | Section 1: Cài đặt hạn mức · Section 2: Cài đặt thông báo | R07, R09 |
| Z-AUX | — | Không dùng | — |

```
┌─ Z-CMD ─────────────────────────────────────────────────────────┐
│ [NAV ←]                    Tài khoản: 1234567890 - VietinBank   │
│                                            [PRI Lưu cài đặt] [Hủy] │
├─ Z-WORK ─────────────────────────────────────────────────────────┤
│ ┌─ SECTION 1: CÀI ĐẶT HẠN MỨC ─────────────────────────────┐ │
│ │ Hạn mức nạp hàng ngày (VND) *   [500.000.000          ]    │ │
│ │ Hạn mức rút hàng ngày (VND) *   [250.000.000          ]    │ │
│ │ ⚠ Hạn mức rút nên <= 50% hạn mức nạp                       │ │
│ └────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 2: CÀI ĐẶT THÔNG BÁO ─────────────────────────────┐ │
│ │ Email khi có tiền vào        [⟷]                              │ │
│ │ Email khi có tiền ra          [⟷]                              │ │
│ │ Email khi số dư thay đổi lớn [⟷]                              │ │
│ │ Ngưỡng thay đổi lớn (VND)    [100.000.000          ]          │ │
│ │ SMS khi có tiền vào          [⟷]                              │ │
│ │ SMS khi có tiền ra            [⟷]                              │ │
│ └────────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| accountContext | Z-CMD | display | — | M | always (read-only context) |
| dailyDepositLimit | Z-WORK | [__] money | ✓ | M | enabled iff Account.status = ACTIVE (INV-SET-005) |
| dailyWithdrawLimit | Z-WORK | [__] money | ✓ | M | enabled iff ACTIVE |
| limitWarning | Z-WORK | display | — | L | shown when INV-SET-003 soft rule triggered |
| emailOnDeposit | Z-WORK | [⟷] switch | — | S | enabled iff ACTIVE |
| emailOnWithdraw | Z-WORK | [⟷] switch | — | S | enabled iff ACTIVE |
| emailOnLargeBalanceChange | Z-WORK | [⟷] switch | — | S | enabled iff ACTIVE |
| largeBalanceThreshold | Z-WORK | [__] money | — | M | enabled iff emailOnLargeBalanceChange = ON |
| smsOnDeposit | Z-WORK | [⟷] switch | — | S | enabled iff ACTIVE |
| smsOnWithdraw | Z-WORK | [⟷] switch | — | S | enabled iff ACTIVE |
| saveBtn | Z-CMD | [PRI] | — | M | enabled when form valid (errors.isEmpty, R36) |
| cancelBtn | Z-CMD | [Cancel] | — | S | always (revert to loaded values) |
| backBtn | Z-CMD | [NAV] | — | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| dailyDepositLimit | change | UI validation | INV-SET-001/006 check | valid/invalid | INV-SET-001/006 error |
| dailyWithdrawLimit | change | UI validation | INV-SET-002/003/006 check | valid/invalid | INV-SET-002/003/006 error |
| toggles | change | UI state | — | dirty | — |
| largeBalanceThreshold | change | UI validation | INV-SET-004 check | valid/invalid | INV-SET-004 error |
| saveBtn | click | UC-ACC-101 UpdateAccountSettings | AccountSettings update | saving → saved | success toast / INV-SET-005 banner |
| cancelBtn | click | revert | — | loaded (pristine) | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| (none) | — | — | — |

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| accountContext | ALGO-011 | `AccountSettingsDto.accountId` |
| dailyDepositLimit | ALGO-004 | `AccountSettingsDto.dailyDepositLimit` |
| dailyWithdrawLimit | ALGO-004 | `AccountSettingsDto.dailyWithdrawLimit` |
| email/SMS toggles | ALGO-004 | `AccountSettingsDto.notifications.*` |
| largeBalanceThreshold | ALGO-004 | `AccountSettingsDto.notifications.largeBalanceThreshold` |
| saveBtn | ALGO-004 | `PUT /api/acc/settings` → `UpdateSettingsResponse` |

**Why this pattern:** Settings register cho 1 account — form-centric, không cần master list bên trái (T2). Toggle [⟷] cho ON/OFF notification prefs (R17). Limit inputs là money input width M (R10).

## §5. Trường & control

| Mã              | Nhãn VN              | Kiểu     | BB | Nguồn / Domain                    |
|-----------------|----------------------|----------|:--:|-----------------------------------|
| `dailyDepositLimit` | Hạn mức nạp hàng ngày | Money   |    | Account.dailyDepositLimit (VND)    |
| `dailyWithdrawLimit` | Hạn mức rút hàng ngày | Money |    | Account.dailyWithdrawLimit (VND)  |
| `emailOnDeposit` | Email khi có tiền vào  | Toggle  |    | NotificationPrefs.emailOnDeposit  |
| `emailOnWithdraw` | Email khi có tiền ra | Toggle  |    | NotificationPrefs.emailOnWithdraw|
| `emailOnLargeBalanceChange` | Email khi số dư thay đổi lớn | Toggle | | NotificationPrefs.emailOnLargeBalanceChange |
| `largeBalanceThreshold` | Ngưỡng thay đổi lớn | Money |    | NotificationPrefs.largeBalanceThreshold |
| `smsOnDeposit`  | SMS khi có tiền vào   | Toggle  |    | NotificationPrefs.smsOnDeposit    |
| `smsOnWithdraw` | SMS khi có tiền ra   | Toggle  |    | NotificationPrefs.smsOnWithdraw   |

## §6. Hành động

| Nút            | Kết quả                  | Quyền | Use Case   |
|----------------|--------------------------|-------|-----------|
| **Lưu**        | Lưu cài đặt             | Edit  | UC-ACC-101 |
| **Hủy**        | Revert to loaded values  | —     | —         |

## §7. API / dữ liệu

| Method | Resource                         | DTO                         |
|--------|----------------------------------|-----------------------------|
| GET    | `/api/acc/settings?accountId=`    | `AccountSettingsDto`         |
| PUT    | `/api/acc/settings`               | `UpdateSettingsRequest` → `UpdateSettingsResponse` |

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

## §8. Validation (Business Rules)

| Rule | Constraint | Error Message |
|------|-----------|---------------|
| INV-SET-001 | `dailyDepositLimit > 0` | "Hạn mức nạp phải lớn hơn 0" |
| INV-SET-002 | `dailyWithdrawLimit > 0` | "Hạn mức rút phải lớn hơn 0" |
| INV-SET-003 | `dailyWithdrawLimit <= dailyDepositLimit × 0.5` (soft) | "Hạn mức rút nên <= 50% hạn mức nạp" |
| INV-SET-004 | `largeBalanceThreshold >= 0` | "Ngưỡng thông báo phải >= 0" |
| INV-SET-005 | Settings change only when `Account.status = ACTIVE` | "Tài khoản không hoạt động — không thể sửa" |
| INV-SET-006 | Cannot exceed system maximum (5,000,000,000 VND) | "Vượt quá hạn mức hệ thống" |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /api/acc/settings OK)──► LOADED
                                                                     │
                                           ┌─(edit)──► DIRTY ─(click Lưu)─► SAVING
                                           │                                        │
                                           │                     ┌─(OK)──► SAVED ─(toast)─► LOADED
                                           │                     └─(fail)─► ERROR ─(retry)─► SAVING
                                           └─(click Hủy)──► LOADED (revert)
LOADED/ERROR ──(Account.status ≠ ACTIVE)──► LOCKED (fields disabled, INV-SET-005 banner)
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton form |
| `LOADING` | GET settings in-flight | Skeleton fields |
| `LOADED` | Settings received | Form populated, pristine |
| `DIRTY` | Any field changed | [PRI Lưu] enabled when valid |
| `SAVING` | Click [PRI Lưu] | Spinner on button, form locked |
| `SAVED` | PUT success | Success toast "Cài đặt đã được lưu", back to LOADED |
| `ERROR` | GET/PUT failure | Error banner + Retry |
| `LOCKED` | Account.status ≠ ACTIVE | All fields disabled, warning banner (INV-SET-005) |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Concept | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Account settings title | — | — | LOADED |
| 2 | accountContext | display | Account identity | `AccountSettingsDto.accountId` | — | LOADED |
| 3 | dailyDepositLimit | input money | Daily deposit limit | `AccountSettingsDto.dailyDepositLimit` | UC-ACC-101 | LOADED/DIRTY |
| 4 | dailyWithdrawLimit | input money | Daily withdraw limit | `AccountSettingsDto.dailyWithdrawLimit` | UC-ACC-101 | LOADED/DIRTY |
| 5 | limitWarning | display | Soft rule warning | — | — | DIRTY (INV-SET-003) |
| 6 | emailOnDeposit | switch | Notification pref | `notifications.emailOnDeposit` | UC-ACC-101 | LOADED/DIRTY |
| 7 | emailOnWithdraw | switch | Notification pref | `notifications.emailOnWithdraw` | UC-ACC-101 | LOADED/DIRTY |
| 8 | emailOnLargeBalanceChange | switch | Notification pref | `notifications.emailOnLargeBalanceChange` | UC-ACC-101 | LOADED/DIRTY |
| 9 | largeBalanceThreshold | input money | Alert threshold | `notifications.largeBalanceThreshold` | UC-ACC-101 | LOADED/DIRTY |
| 10 | smsOnDeposit | switch | Notification pref | `notifications.smsOnDeposit` | UC-ACC-101 | LOADED/DIRTY |
| 11 | smsOnWithdraw | switch | Notification pref | `notifications.smsOnWithdraw` | UC-ACC-101 | LOADED/DIRTY |
| 12 | saveBtn | button [PRI] | Save command | — | UC-ACC-101 | DIRTY → SAVING |
| 13 | cancelBtn | button [Cancel] | Revert command | — | — | DIRTY |
| 14 | backBtn | button [NAV] | Navigate back | — | — | LOADED |
| 15 | inactiveWarning | banner | Account status gate | — | — | LOCKED (INV-SET-005) |
| 16 | savingIndicator | spinner | Save in-flight | — | UC-ACC-101 | SAVING |
| 17 | successToast | toast | Save success | — | UC-ACC-101 | SAVED |
| 18 | errorState | banner | Load/save failure | — | UC-ACC-101 | ERROR |
| 19 | loadingSkeleton | skeleton | Loading | — | — | LOADING |

**Total: 19 items. Status: PASS (≥10).**

## §11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 19 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to AccountSettingsDto or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-101 on configurable items |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 25 keys `ACC101_N` |
| 13 | §14 Liên kết (back links) | PASS | §14: parent ACC-002a, HOM-001 |
| 14 | §36B checklist itself present | PASS | This section |

## §12. §36D — Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| ACC | DailyDepositLimit | Max daily deposit (VND), > 0, <= 5B | System config | depositLimitInput |
| ACC | DailyWithdrawLimit | Max daily withdrawal (VND), > 0, <= 5B, <= 50% of deposit | System config | withdrawLimitInput |
| ACC | LargeBalanceThreshold | Threshold for large change alert (VND), >= 0 | System config | largeBalanceThresholdInput |
| ACC | NotificationPrefs | Email/SMS toggle preferences for balance events | VAS standard | notification toggles |
| ACC | Account status check | ACTIVE required to save settings (INV-SET-005) | — | inactiveWarning |

> **Note**: ACC-101 is a configuration/settings screen — no financial calculation formulas apply. Damodaran metrics (XIRR, CAGR, Sharpe, etc.) are not applicable. System maximum limit (5B VND) is a business constraint.

## §13. I18N Keys

| Key | Vietnamese | English |
|---|---|---|
| ACC101_1 | Cài đặt tài khoản | Account Settings |
| ACC101_2 | Tài khoản | Account |
| ACC101_3 | Cài đặt hạn mức | Limit Settings |
| ACC101_4 | Hạn mức nạp hàng ngày (VND) | Daily Deposit Limit (VND) |
| ACC101_5 | Hạn mức rút hàng ngày (VND) | Daily Withdrawal Limit (VND) |
| ACC101_6 | Hạn mức rút nên <= 50% hạn mức nạp | Withdrawal limit should be <= 50% of deposit limit |
| ACC101_7 | Cài đặt thông báo | Notification Settings |
| ACC101_8 | Email khi có tiền vào | Email on Deposit |
| ACC101_9 | Email khi có tiền ra | Email on Withdrawal |
| ACC101_10 | Email khi số dư thay đổi lớn | Email on Large Balance Change |
| ACC101_11 | Ngưỡng thay đổi lớn (VND) | Large Change Threshold (VND) |
| ACC101_12 | SMS khi có tiền vào | SMS on Deposit |
| ACC101_13 | SMS khi có tiền ra | SMS on Withdrawal |
| ACC101_14 | Lưu cài đặt | Save Settings |
| ACC101_15 | Hủy | Cancel |
| ACC101_16 | Cài đặt đã được lưu | Settings Saved |
| ACC101_17 | Hạn mức nạp phải lớn hơn 0 | Deposit Limit Must Be > 0 |
| ACC101_18 | Hạn mức rút phải lớn hơn 0 | Withdrawal Limit Must Be > 0 |
| ACC101_19 | Ngưỡng thông báo phải >= 0 | Alert Threshold Must Be >= 0 |
| ACC101_20 | Vượt quá hạn mức hệ thống | Exceeds System Limit |
| ACC101_21 | Tài khoản không hoạt động — không thể sửa | Account Inactive — Cannot Edit |
| ACC101_22 | Đang tải cài đặt... | Loading Settings... |
| ACC101_23 | Không thể tải cài đặt | Failed to Load Settings |
| ACC101_24 | Không thể lưu cài đặt | Failed to Save Settings |
| ACC101_25 | VND | VND |

**§13 total: 25 keys. Format: `ACC101_{N}`. vi/en parity: OK. Status: PASS.**

## §14. Liên kết

- **Parent**: [ACC-002a](../002/a/SPEC.md) — Account Detail → accountId context
- **Hub**: [HOM-001a](../../HOM/001/a/SPEC.md) — Portfolio Overview → click tài khoản
- **Downstream**: ACC-002a (settings refresh after save), NotificationService (email/SMS preferences)
- **Events**: AccountSettingsUpdated, DailyLimitChanged, NotificationPreferenceChanged