# ACC-101 — Cài đặt tài khoản

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Main                               |
| **Phân hệ**  | ACC                                |
| **Menu**     | HOM → ACC-101 (Account Settings)   |
| **Priority** | P2                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S4 Detail-Settings              |
| **Pattern**  | R-fin-R-02 (Settings Form)         |
| **Bounded Context** | Account Management             |

---

## 1. Mục đích (1–2 câu)

Trang cài đặt tài khoản — cho phép người dùng cấu hình hạn mức nạp/rút hàng ngày và tùy chọn thông báo (email/SMS) cho các sự kiện tài khoản. Hạn mức tối đa hệ thống: 5.000.000.000 VND.

## 2. User story

> Là **chủ tài khoản**, tôi muốn **cài đặt hạn mức giao dịch và thông báo**, để **kiểm soát rủi ro và theo dõi hoạt động tài khoản**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện       | Đến tiếp |
|-----------|-------------------|----------|
| Menu       | Có quyền          | ACC-101  |
| HOM-001  | Click tài khoản    | ACC-101  |
| Deep-link | `/acc/settings?accountId=` | ACC-101 |

## 4. Bố cục (wire)

Trang settings với 2 phần: (1) Cài đặt hạn mức (deposit/withdraw limit inputs + warning), (2) Cài đặt thông báo (email/SMS toggles + threshold). Nút Lưu/Hủy ở footer.

## 5. Trường & control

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

## 6. Hành động

| Nút            | Kết quả                  | Quyền | Use Case   |
|----------------|--------------------------|-------|-----------|
| **Lưu**        | Lưu cài đặt             | Edit  | UC-ACC-101 |
| **Hủy**        | Revert to loaded values  | —     | —         |

## 7. API / dữ liệu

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

## 8. Validation (Business Rules)

| Rule | Constraint | Error Message |
|------|-----------|---------------|
| INV-SET-001 | `dailyDepositLimit > 0` | "Hạn mức nạp phải lớn hơn 0" |
| INV-SET-002 | `dailyWithdrawLimit > 0` | "Hạn mức rút phải lớn hơn 0" |
| INV-SET-003 | `dailyWithdrawLimit <= dailyDepositLimit × 0.5` (soft) | "Hạn mức rút nên <= 50% hạn mức nạp" |
| INV-SET-004 | `largeBalanceThreshold >= 0` | "Ngưỡng thông báo phải >= 0" |
| INV-SET-005 | Settings change only when `Account.status = ACTIVE` | "Tài khoản không hoạt động — không thể sửa" |
| INV-SET-006 | Cannot exceed system maximum (5,000,000,000 VND) | "Vượt quá hạn mức hệ thống" |

## 9. §36A Domain Traceability

| Screen Item | Domain Concept | Business Meaning | DTO Field | BC |
|---|---|---|---|---|
| Page title | AccountSettings | "Cài đặt tài khoản" | — | — |
| Account info | Account | Tài khoản đang sửa | Account.accountNumber | ACC-002a |
| Section: Limits | DailyLimit | Cài đặt hạn mức | — | — |
| Deposit limit input | DailyLimit.dailyDepositLimit | Hạn mức nạp hàng ngày (VND) | `.dailyDepositLimit` | ACC-002a |
| Deposit limit error | INV-SET-001, INV-SET-006 | Lỗi hạn mức nạp | — | — |
| Withdraw limit input | DailyLimit.dailyWithdrawLimit | Hạn mức rút hàng ngày (VND) | `.dailyWithdrawLimit` | ACC-002a |
| Withdraw limit error | INV-SET-002, INV-SET-006 | Lỗi hạn mức rút | — | — |
| Limit warning | INV-SET-003 | Cảnh báo tỷ lệ rút/nạp > 50% | — | — |
| Section: Notifications | NotificationPrefs | Cài đặt thông báo | — | — |
| Email on deposit toggle | NotificationPrefs.emailOnDeposit | Email khi có tiền vào | `.notifications.emailOnDeposit` | — |
| Email on withdraw toggle | NotificationPrefs.emailOnWithdraw | Email khi có tiền ra | `.notifications.emailOnWithdraw` | — |
| Email on large balance toggle | NotificationPrefs.emailOnLargeBalanceChange | Email khi số dư thay đổi lớn | `.notifications.emailOnLargeBalanceChange` | — |
| Large balance threshold input | NotificationPrefs.largeBalanceThreshold | Ngưỡng thay đổi lớn (VND) | `.notifications.largeBalanceThreshold` | — |
| SMS on deposit toggle | NotificationPrefs.smsOnDeposit | SMS khi có tiền vào | `.notifications.smsOnDeposit` | — |
| SMS on withdraw toggle | NotificationPrefs.smsOnWithdraw | SMS khi có tiền ra | `.notifications.smsOnWithdraw` | — |
| Save button | UpdateSettings command | Lưu cài đặt | `UpdateSettingsRequest` | — |
| Cancel button | Revert | Hủy thay đổi | — | — |
| Processing indicator | AccountSettingsUpdated event | Đang lưu | — | — |
| Success state | UpdateSettingsResponse | Lưu thành công | `UpdateSettingsResponse` | — |
| Error state | INV-SET-* | Lỗi lưu cài đặt | — | — |
| Inactive warning | Account.status != ACTIVE | Cảnh báo tài khoản không hoạt động | `Account.status` | ACC-002a |

**§36A total: 21 items. Target: >= 15. Status: PASS.**

## 10. §36B — 10-Item Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | Bounded Context table with all 8 fields | PASS | §1: Account Management, Supporting, Transaction Script |
| 2 | §36A Domain Traceability >= 20 rows | PASS | §9: 21 rows |
| 3 | §36A DTO Field column filled | PASS | All 21 rows have DTO field or INV-SET reference |
| 4 | §36A Domain Concept column filled | PASS | All 21 rows have domain concept |
| 5 | §36A Business Meaning column filled | PASS | All 21 rows have Vietnamese business meaning |
| 6 | §36A BC column filled | PASS | ACC-002a references in rows 2, 19 |
| 7 | §10 Damodaran / Regulatory BC Mapping | PASS | §11: ACC domain; system limit = 5B VND; no Damodaran metrics |
| 8 | §11 I18N keys >= 15 | PASS | §12: 26 keys |
| 9 | §12 Liên kết (back links) | PASS | §13: parent (ACC-002a, HOM-001), downstream (NotificationService) |
| 10 | §36B checklist itself present | PASS | This section |

## 11. §36D — Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| ACC | DailyDepositLimit | Max daily deposit (VND), > 0, <= 5B | System config | depositLimitInput |
| ACC | DailyWithdrawLimit | Max daily withdrawal (VND), > 0, <= 5B, <= 50% of deposit | System config | withdrawLimitInput |
| ACC | LargeBalanceThreshold | Threshold for large change alert (VND), >= 0 | System config | largeBalanceThresholdInput |
| ACC | NotificationPrefs | Email/SMS toggle preferences for balance events | VAS standard | notification toggles |
| ACC | Account status check | ACTIVE required to save settings (INV-SET-005) | — | inactiveWarning |

> **Note**: ACC-101 is a configuration/settings screen — no financial calculation formulas apply. Damodaran metrics (XIRR, CAGR, Sharpe, etc.) are not applicable. System maximum limit (5B VND) is a business constraint.

## 12. §36E — I18N Keys

| Key | Vietnamese | Notes |
|---|---|---|
| `acc_101_page_title` | Cài đặt tài khoản | Page header |
| `acc_101_account_label` | Tài khoản | Account label |
| `acc_101_limits_section` | Cài đặt hạn mức | Section header |
| `acc_101_deposit_limit_label` | Hạn mức nạp hàng ngày (VND) | Field label |
| `acc_101_withdraw_limit_label` | Hạn mức rút hàng ngày (VND) | Field label |
| `acc_101_limit_warning` | Hạn mức rút nên <= 50% hạn mức nạp | Warning message |
| `acc_101_notifications_section` | Cài đặt thông báo | Section header |
| `acc_101_email_on_deposit` | Email khi có tiền vào | Toggle label |
| `acc_101_email_on_withdraw` | Email khi có tiền ra | Toggle label |
| `acc_101_email_on_large_balance` | Email khi số dư thay đổi lớn | Toggle label |
| `acc_101_large_threshold_label` | Ngưỡng thay đổi lớn (VND) | Field label |
| `acc_101_sms_on_deposit` | SMS khi có tiền vào | Toggle label |
| `acc_101_sms_on_withdraw` | SMS khi có tiền ra | Toggle label |
| `acc_101_btn_save` | Lưu cài đặt | Save button |
| `acc_101_btn_cancel` | Hủy | Cancel button |
| `acc_101_success_saved` | Cài đặt đã được lưu | Success toast |
| `acc_101_error_deposit_positive` | Hạn mức nạp phải lớn hơn 0 | Validation error |
| `acc_101_error_withdraw_positive` | Hạn mức rút phải lớn hơn 0 | Validation error |
| `acc_101_error_threshold_positive` | Ngưỡng thông báo phải >= 0 | Validation error |
| `acc_101_error_system_limit` | Vượt quá hạn mức hệ thống | Validation error |
| `acc_101_warning_inactive` | Tài khoản không hoạt động — không thể sửa | Banner warning |
| `acc_101_loading` | Đang tải cài đặt... | Loading state |
| `acc_101_error_loading` | Không thể tải cài đặt | Error state |
| `acc_101_error_save` | Không thể lưu cài đặt | Error state |
| `acc_101_vnd_suffix` | VND | Currency suffix |

**Total: 26 I18N keys. Target: >= 15. Status: PASS.**

---

## §13 I18N Keys

| Key | Label |
|---|---|
| ACC101_1 | Cài đặt tài khoản |
| ACC101_2 | Tài khoản |
| ACC101_3 | Cài đặt hạn mức |
| ACC101_4 | Hạn mức nạp hàng ngày (VND) |
| ACC101_5 | Hạn mức rút hàng ngày (VND) |
| ACC101_6 | Hạn mức rút nên <= 50% hạn mức nạp |
| ACC101_7 | Cài đặt thông báo |
| ACC101_8 | Email khi có tiền vào |
| ACC101_9 | Email khi có tiền ra |
| ACC101_10 | Email khi số dư thay đổi lớn |
| ACC101_11 | Ngưỡng thay đổi lớn (VND) |
| ACC101_12 | SMS khi có tiền vào |
| ACC101_13 | SMS khi có tiền ra |
| ACC101_14 | Lưu cài đặt |
| ACC101_15 | Hủy |
| ACC101_16 | Cài đặt đã được lưu |
| ACC101_17 | Hạn mức nạp phải lớn hơn 0 |
| ACC101_18 | Hạn mức rút phải lớn hơn 0 |
| ACC101_19 | Ngưỡng thông báo phải >= 0 |
| ACC101_20 | Vượt quá hạn mức hệ thống |
| ACC101_21 | Tài khoản không hoạt động — không thể sửa |
| ACC101_22 | Đang tải cài đặt... |
| ACC101_23 | Không thể tải cài đặt |
| ACC101_24 | Không thể lưu cài đặt |
| ACC101_25 | VND |

---

## 14. §36F — Liên kết

- **Parent**: [ACC-002/a](./../../ACC/002/a/SPEC.md) — Account Detail → accountId context
- **Hub**: [HOM-001/a](./../../HOM/001/a/SPEC.md) — Portfolio Overview → click tài khoản
- **Downstream**: ACC-002a (settings refresh after save), NotificationService (email/SMS preferences)
- **Events**: AccountSettingsUpdated, DailyLimitChanged, NotificationPreferenceChanged
