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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-006 (Form with Sections) |`.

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

## 9. State Machine

> Xem `domain/design.md` §7 Domain State (canonical state machine).

---

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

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
