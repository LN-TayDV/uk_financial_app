# SET-001d — Domain Design

**Screen:** SET-001d — Security Tab
**Bounded Context:** User Management (Supporting — Generic)
**Parent screen:** SET-001/a (Settings)

---

## Use Cases

### UC-SET-020: Change Password
**Actor:** Any user
**Trigger:** Click "Lưu thay đổi" in password section
**Precondition:** Current password verified
**Postcondition:** Password updated, all other sessions invalidated

#### Flow
1. User enters current + new + confirm password
2. Validate: current password matches hash
3. Validate: new password min 8 chars, 1 uppercase, 1 number
4. Validate: new = confirm
5. Hash new password (bcrypt)
6. `PUT /api/users/:id/password`
7. Invalidate all sessions except current
8. Emit `PasswordChanged`

### UC-SET-021: Enable 2FA
**Actor:** Any user
**Trigger:** Toggle 2FA on
**Postcondition:** 2FA enabled with SMS

#### Flow
1. User enters phone number
2. Send OTP via SMS
3. User enters OTP
4. Verify OTP
5. `PUT /api/users/:id/2fa` (enable)
6. Emit `TwoFactorEnabled`

### UC-SET-022: Disable 2FA
**Actor:** Any user
**Trigger:** Click "Tắt 2FA"
**Precondition:** Current password required
**Flow:**
1. User enters current password
2. Verify password
3. `PUT /api/users/:id/2fa` (disable)
4. Emit `TwoFactorDisabled`

### UC-SET-023: Revoke Session
**Actor:** Any user
**Trigger:** Click "Thu hồi" on session row
**Precondition:** Cannot revoke current session
**Flow:**
1. `DELETE /api/sessions/:id`
2. Emit `SessionRevoked`

---

## Validation Rules

| Rule                          | Message                               | Domain Rule    |
|-------------------------------|---------------------------------------|---------------|
| currentPassword matches hash   | "Mật khẩu hiện tại không đúng"      | BR-SET-001    |
| newPassword min 8 chars        | "Mật khẩu phải có ít nhất 8 ký tự" | BR-SET-002    |
| newPassword 1 uppercase        | "Mật khẩu phải có ít nhất 1 chữ hoa" | BR-SET-002 |
| newPassword 1 number           | "Mật khẩu phải có ít nhất 1 số"    | BR-SET-002    |
| confirmPassword = newPassword  | "Xác nhận mật khẩu không khớp"      | BR-SET-003    |

---

## API Contract

| Method | Resource                      | DTO                              |
|--------|-------------------------------|----------------------------------|
| PUT    | `/api/users/:id/password`     | `ChangePasswordDTO`              |
| PUT    | `/api/users/:id/2fa`          | `TwoFactorSettingsDTO`          |
| GET    | `/api/sessions`               | `SessionDTO[]`                  |
| DELETE | `/api/sessions/:id`           | void                            |
| POST   | `/api/auth/verify-otp`         | `VerifyOTPRequest` → void      |
