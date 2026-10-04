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

**§36A total: 15 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | User Management BC (Generic) |
| §36A traceable | ✅ | §9: 15 screen items traceable |
| DTO definitions | ✅ | §7.1–7.3: ChangePasswordDTO, TwoFactorSettingsDTO, SessionDTO |
| State machine | ✅ | Form states: initial → dirty → submitting → success/error |
| Error state | ✅ | §8: password validation errors + API error + retry |
| A11Y | ✅ | Tab structure, password visibility toggle |

## 11. Liên kết

- Parent: [SET-001a](../a/SPEC.md)
- Domain: [SET-001a/domain/design.md](../a/domain/design.md)
