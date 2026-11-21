# SET-004 — Domain Design

**Screen:** SET-004 — Cài đặt Bảo mật
**Bounded Context:** Security Administration (Supporting — Reference Data)
**Parent screen:** Menu → Cài đặt → Bảo mật

---

## Ubiquitous Language

| Term | Definition |
|------|------------|
| SecuritySetting | Cài đặt bảo mật hệ thống (2FA, phiên, mật khẩu, IP whitelist) |
| TwoFactorAuthentication | Bắt buộc mã OTP khi đăng nhập |
| SessionTimeout | Thời gian không hoạt động trước khi tự động đăng xuất |
| PasswordExpiry | Số ngày sau khi mật khẩu phải được thay đổi |
| IPWhitelist | Danh sách IP được phép truy cập |
| ActivityLogging | Ghi lại hoạt động người dùng vào nhật ký |

---

## Use Cases

### UC-SET-004: Update Security Setting

**Actor:** Administrator
**Trigger:** Change any security setting field
**Postcondition:** Security preference saved

#### Flow

1. Admin changes security setting
2. `PUT /api/security/:key`
3. Apply immediately after save
4. Emit `SecuritySettingUpdated` event

---

## API Contract

| Method | Resource | DTO |
|--------|----------|-----|
| PUT | `/api/security/:key` | `SecuritySettingDTO` |
| GET | `/api/security` | `SecuritySettingDTO[]` |

---

## Domain Events

| Event | Description |
|-------|-------------|
| `SecuritySettingUpdated` | Admin changed security setting |

---

## §6.1 Screen Item Traceability

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) | Interaction |
|---|----------------|------|----------------|-----------|------|----------|----------|-------------|
| 1 | pageTitle | DISPLAY | "Cài đặt Bảo mật" | — | — | — | LOADED | — |
| 2 | twoFactorEnabledToggle | TOGGLE | Xác thực 2 lớp | SecuritySettingDTO.value (key=twoFactorEnabled) | — | UC-SET-004 | LOADED | Toggle → dirty |
| 3 | activityLoggingToggle | TOGGLE | Ghi log hoạt động | SecuritySettingDTO.value (key=activityLogging) | — | UC-SET-004 | LOADED | Toggle → dirty |
| 4 | sessionTimeoutInput | INPUT | Hết phiên sau (phút) | SecuritySettingDTO.value (key=sessionTimeout) | — | UC-SET-004 | LOADED | Change → dirty |
| 5 | passwordExpiryInput | INPUT | Hết hạn mật khẩu (ngày) | SecuritySettingDTO.value (key=passwordExpiry) | — | UC-SET-004 | LOADED | Change → dirty |
| 6 | ipWhitelistInput | INPUT | Danh sách IP cho phép | SecuritySettingDTO.value (key=ipWhitelist) | — | UC-SET-004 | LOADED | Change → dirty |
| 7 | saveBtn | button [PRI] | Lưu cài đặt bảo mật | — | — | UC-SET-004 | SAVING | Click → PUT /api/security/:key |
| 8 | cancelBtn | button [DES] | Hủy / khôi dữ liệu | — | — | — | LOADED | Click → restore baseline |
| 9 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING | — |
| 10 | toastSuccess | toast | Lưu thành công | — | — | UC-SET-004 | SUCCESS | — |
| 11 | toastError | toast | Lưu thất bại | — | — | UC-SET-004 | ERROR | — |

**Total: 11 items. Status: PASS (≥10).**

---

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | Status |
|---------|----------------|-------|--------|--------|
| ALGO-SET004-001 | updateSecuritySetting | `{ key, value }` | `SecuritySettingDTO` | PASS |
