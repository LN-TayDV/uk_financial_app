# SET-001d — Security Tab

|              |                          |
|--------------|--------------------------|
| **Loại**     | Tab                      |
| **Phân hệ**  | SET                      |
| **Parent**   | [SET-001a](../a/SPEC.md) |
| **Priority** | P2                       |
| **Độ chín**  | A                        |

---

## 1. Mục đích

Tab quản lý bảo mật tài khoản — đổi mật khẩu, 2FA, thiết bị.

## 2. User story

> Là **người dùng**, tôi muốn **quản lý bảo mật tài khoản**, để **bảo vệ tài khoản**.

## 3. Bố cục (wire)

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

## 4. Trường & control

| Mã               | Nhãn              | Kiểu     | BB | Validation                         |
|------------------|-------------------|----------|:--:|------------------------------------|
| currentPassword  | Mật khẩu hiện tại | Password | ✓  | Required                           |
| newPassword      | Mật khẩu mới      | Password | ✓  | Min 8 chars, 1 uppercase, 1 number |
| confirmPassword  | Xác nhận mật khẩu | Password | ✓  | Must match newPassword             |
| twoFactorEnabled | 2FA               | Toggle   |    |                                    |
| phone            | Số điện thoại     | Tel      |    | Valid phone                        |
| sessions         | Sessions          | List     |    |                                    |

## 5. Hành động

| Nút                 | Kết quả                  |
|---------------------|--------------------------|
| **Đổi mật khẩu**    | PUT /api/users/password  |
| **Bật 2FA**         | Mở modal setup 2FA       |
| **Tắt 2FA**         | Disable 2FA              |
| **Thu hồi session** | DELETE /api/sessions/:id |

## 6. API / dữ liệu

| Method | Resource              |
|--------|-----------------------|
| PUT    | /api/users/password   |
| GET    | /api/users/2fa        |
| POST   | /api/users/2fa/enable |
| DELETE | /api/users/2fa        |
| GET    | /api/sessions         |
| DELETE | /api/sessions/:id     |

## 7. Liên kết

- Parent: [SET-001a](../a/SPEC.md)
