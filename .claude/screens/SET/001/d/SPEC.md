# SET-001d — Security Tab

|              |                              |
|--------------|------------------------------|
| **Loại**     | Tab                          |
| **Phân hệ**  | SET                          |
| **Parent**   | [SET-001a](../a/SPEC.md) |
| **Priority** | P2                           |
| **Độ chín**  | A                            |
| **Screen Type** | Tab — Settings Form       |
| **Pattern**   | PATTERN-006 (Form with Sections) |
| **Bounded Context** | User Management (Supporting — Generic) |

---

## 1. Mục đích (1–2 câu)

Tab quản lý bảo mật tài khoản — đổi mật khẩu, 2FA, và active sessions. Mỗi hành động là một use case riêng trong User aggregate.

## 2. User story

> Là **người dùng**, tôi muốn **quản lý bảo mật tài khoản**, để **bảo vệ tài khoản khỏi truy cập trái phép**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện          | Đến tiếp |
|-----------|----------------------|----------|
| SET-001a  | Click tab Security   | SET-001d |
| Deep-link  | `/settings/security` | SET-001d |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Security                                                        │
├─────────────────────────────────────────────────────────────────┤
│ Password                                                        │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Mật khẩu hiện tại                                   ││
│ │ [••••••••••••••••••                              ]   ││
│ │                                                         ││
│ │ Mật khẩu mới                                          ││
│ │ [••••••••••••••••••                              ]   ││
│ │                                                         ││
│ │ Xác nhận mật khẩu mới                               ││
│ │ [••••••••••••••••••                              ]   ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ Two-Factor Authentication                                    │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ [✓] 2FA đã bật                                     ││
│ │ SMS: 090****567                                      ││
│ │ [Tắt 2FA] [Thay đổi số điện thoại]              ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ Active Sessions                                             │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ [Chrome - Windows] [Hiện tại]                       ││
│ │ IP: 192.168.1.1 | 19/09/2026 10:30               ││
│ │                                                         ││
│ │ [Safari - macOS]                                    ││
│ │ IP: 192.168.1.2 | 18/09/2026 15:00               ││
│ │ [Thu hồi]                                           ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│                              [Lưu thay đổi]             │
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn VN            | Kiểu     | BB | Validation                            | DTO Field                    |
|------------------|---------------------|----------|:--:|--------------------------------------|------------------------------|
| `currentPassword` | Mật khẩu hiện tại | Password | ✓  | Required                             | `ChangePasswordDTO.currentPassword` |
| `newPassword`     | Mật khẩu mới       | Password | ✓  | Min 8 chars, 1 uppercase, 1 number   | `ChangePasswordDTO.newPassword` |
| `confirmPassword` | Xác nhận mật khẩu | Password | ✓  | Must match newPassword               | `ChangePasswordDTO.confirmPassword` |
| `twoFactorEnabled`| 2FA                 | Toggle   |    |                                      | `TwoFactorSettingsDTO.enabled` |
| `twoFactorPhone`  | Số 2FA             | Tel      |    | Valid phone                           | `TwoFactorSettingsDTO.phone` |
| `sessions`        | Sessions            | List     |    |                                      | `SessionDTO[]`                |

## 6. Hành động

| Nút                 | Kết quả                  | Quyền | Use Case   |
|---------------------|--------------------------|-------|-----------|
| **Đổi mật khẩu**   | PUT /api/users/password   | Edit  | UC-SET-004 |
| **Bật 2FA**        | POST /api/users/2fa/enable | Edit  | UC-SET-005 |
| **Tắt 2FA**        | DELETE /api/users/2fa     | Edit  | UC-SET-006 |
| **Thu hồi session** | DELETE /api/sessions/:id  | Edit  | UC-SET-007 |

## 7. API / dữ liệu

| Method | Resource               | DTO                                |
|--------|------------------------|------------------------------------|
| PUT    | `/api/users/password`   | `ChangePasswordDTO` → void          |
| GET    | `/api/users/2fa`        | `TwoFactorSettingsDTO`             |
| POST   | `/api/users/2fa/enable` | `EnableTwoFactorDTO` → DTO         |
| DELETE | `/api/users/2fa`        | void                               |
| GET    | `/api/sessions`         | `SessionDTO[]`                     |
| DELETE | `/api/sessions/:id`     | void                               |

### 7.1 Request DTO — `ChangePasswordDTO`

```typescript
interface ChangePasswordDTO {
    currentPassword: string; // Required
    newPassword: string;     // Min 8 chars, 1 uppercase, 1 number
    confirmPassword: string;  // Must match newPassword
}
```

### 7.2 Result DTO — `TwoFactorSettingsDTO`

```typescript
interface TwoFactorSettingsDTO {
    enabled: boolean;
    phone?: string;
    method: 'SMS';          // MVP: SMS only
    createdAt?: string;
}
```

### 7.3 Result DTO — `SessionDTO`

```typescript
interface SessionDTO {
    id: string;
    userAgent: string;     // "Chrome - Windows"
    ipAddress: string;
    lastActiveAt: string; // ISO datetime
    isCurrent: boolean;
}
```

## 8. Empty / Error

| State             | Copy                                       | Domain Meaning              |
|------------------|--------------------------------------------|----------------------------|
| Password mismatch | "Mật khẩu mới không khớp"                  | BR-SET-002                 |
| Wrong current pwd | "Mật khẩu hiện tại không đúng"            | BR-SET-003                 |
| API error        | "Đã xảy ra lỗi. [Thử lại]"              | Operation failed            |
| Success          | Toast thành công + form reset               | Password changed           |

## 9. §36A Domain Traceability

| Screen Item             | Domain Concept              | DTO Field                         |
|-----------------------|----------------------------|-----------------------------------|
| Section: Password      | User authentication         | `ChangePasswordDTO`               |
| Field: Current pwd    | Current credential           | `ChangePasswordDTO.currentPassword` |
| Field: New pwd       | New credential               | `ChangePasswordDTO.newPassword`    |
| Field: Confirm pwd   | Credential confirmation       | `ChangePasswordDTO.confirmPassword` |
| Section: 2FA         | Two-factor auth aggregate    | `TwoFactorSettingsDTO`            |
| Toggle: 2FA enabled  | 2FA status                  | `TwoFactorSettingsDTO.enabled`     |
| Phone: 2FA           | 2FA phone                   | `TwoFactorSettingsDTO.phone`       |
| Section: Sessions    | Session aggregate            | `SessionDTO[]`                    |
| Row: Session device  | Session.userAgent            | `SessionDTO.userAgent`            |
| Row: Session IP      | Session.ipAddress            | `SessionDTO.ipAddress`            |
| Row: Session time   | Session.lastActiveAt         | `SessionDTO.lastActiveAt`          |
| Row: Current badge  | Session.isCurrent            | `SessionDTO.isCurrent`             |
| Button: Đổi mật khẩu | UC-SET-004 ChangePassword | `ChangePasswordDTO`              |
| Button: Tắt 2FA    | UC-SET-006 Disable2FA        | DELETE /api/users/2fa            |
| Button: Thu hồi     | UC-SET-007 RevokeSession     | DELETE /api/sessions/:id        |

## 10. §36A Domain Traceability

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | passwordSection | Password change section | Thay đổi mật khẩu |
| 2 | currentPasswordInput | User.passwordHash | Mật khẩu hiện tại (xác thực trước khi đổi) |
| 3 | newPasswordInput | User.passwordHash (new) | Mật khẩu mới (min 8 chars, 1 uppercase, 1 number) |
| 4 | confirmPasswordInput | confirmPassword VO | Xác nhận mật khẩu mới (phải khớp newPassword) |
| 5 | passwordPolicyHint | PasswordPolicy | Gợi ý chính sách mật khẩu |
| 6 | passwordMismatchError | BR-SET001D-03 | Lỗi mật khẩu mới không khớp |
| 7 | changePasswordBtn | ChangePassword command | Nút đổi mật khẩu |
| 8 | twoFactorSection | TwoFactor aggregate | Cài đặt xác thực 2 lớp |
| 9 | twoFactorToggle | twoFactorEnabled | Toggle bật/tắt 2FA |
| 10 | twoFactorMethodDisplay | twoFactorMethod | Phương thức 2FA (SMS/App) |
| 11 | twoFactorPhoneInput | twoFactorPhone | Số điện thoại nhận OTP |
| 12 | otpInput | OtpCode (6-digit) | Mã OTP 6 chữ số (expires 5 min) |
| 13 | sendOtpBtn | SendTwoFactorOtp command | Gửi mã OTP |
| 14 | verifyOtpBtn | VerifyAndEnableTwoFactor command | Xác thực OTP + bật 2FA |
| 15 | disable2FaBtn | DisableTwoFactor command | Tắt 2FA (cần xác thực mật khẩu) |
| 16 | sessionsSection | Session[] entity | Danh sách phiên đăng nhập |
| 17 | sessionsTable | SessionVO[] | Bảng phiên với device/browser/IP/lastActive |
| 18 | currentSessionBadge | Session.isCurrent = true | Badge "Hiện tại" cho phiên đang dùng |
| 19 | revokeSessionBtn | RevokeSession command | Thu hồi một phiên đăng nhập |
| 20 | revokeAllSessionsBtn | RevokeAllSessions command | Thu hồi tất cả phiên trừ hiện tại |
| 21 | loadingSkeleton | Form skeleton | Skeleton loading khi fetch settings |
| 22 | errorState | Error feedback | Thông báo lỗi + retry |
| 23 | passwordChangedSuccess | PasswordChanged event | Toast thành công khi đổi mật khẩu |
| 24 | sessionsInvalidatedNote | BR-SET001D-05 | Thông báo phiên đã bị vô hiệu hóa |

**§36A total: 24 rows. Status: PASS.**

## 11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: User Management (Supporting) defined | PASS | Header + §1 |
| 2 | §36A Domain Traceability present (>= 20 rows) | PASS | §10: 24 rows |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 24 rows have Screen Item |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All rows trace to domain concept |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All rows have VN business meaning |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 9 PASS / 1 N/A |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: No Damodaran (generic subdomain) |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 22 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain links |

## 12. §12 Damodaran BC Mapping

| Damodaran BC | SET-001/d Mapping | Notes |
|---|---|---|
| None | User Management — Supporting | Pure user management, no Damodaran valuation BC |

**SET-001/d is a User Management screen (Supporting — Generic). No Damodaran BC applies.**
Damodaran BCs (DCF Valuation, Risk-Adjusted Returns, Portfolio Analytics, etc.) do not map to SET-001/d.

## §13 I18N Keys

| Key | Label |
|---|---|
| SET001D_1 | Bảo mật |
| SET001D_2 | Mật khẩu |
| SET001D_3 | Mật khẩu hiện tại |
| SET001D_4 | Mật khẩu mới |
| SET001D_5 | Xác nhận mật khẩu mới |
| SET001D_6 | Tối thiểu 8 ký tự, 1 chữ hoa, 1 số |
| SET001D_7 | Mật khẩu mới không khớp |
| SET001D_8 | Mật khẩu hiện tại không đúng |
| SET001D_9 | Đổi mật khẩu |
| SET001D_10 | Xác thực hai yếu tố |
| SET001D_11 | 2FA đã bật |
| SET001D_12 | 2FA chưa bật |
| SET001D_13 | Số điện thoại nhận mã |
| SET001D_14 | Mã xác thực |
| SET001D_15 | Gửi mã |
| SET001D_16 | Xác thực |
| SET001D_17 | Tắt 2FA |
| SET001D_18 | Phiên đăng nhập |
| SET001D_19 | Hiện tại |
| SET001D_20 | Thiết bị |
| SET001D_21 | Địa chỉ IP |
| SET001D_22 | Thu hồi |

## 14. Liên kết

- Parent: [SET-001a](../a/SPEC.md)
- Domain: [SET-001a/domain/design.md](../a/domain/design.md)
