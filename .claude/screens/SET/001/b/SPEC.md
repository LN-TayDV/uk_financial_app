# SET-001b — Profile Tab

|              |                              |
|--------------|------------------------------|
| **Loại**     | Tab                          |
| **Phân hệ**  | SET                          |
| **Parent**   | [SET-001a](../a/SPEC.md)   |
| **Priority** | P2                           |
| **Độ chín**  | A                            |
| **Screen Type** | Tab — Form Profile         |
| **Pattern**   | PATTERN-006 (Form with Sections) |
| **Bounded Context** | User Management (Supporting — Generic) |

---

## 1. Mục đích (1–2 câu)

Tab quản lý thông tin cá nhân của người dùng hiện tại — avatar, họ tên, email, SĐT, ngày sinh, địa chỉ.

## 2. User story

> Là **người dùng**, tôi muốn **xem và cập nhật thông tin cá nhân**, để **quản lý tài khoản**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp |
|-----------|----------------------|----------|
| SET-001a  | Click tab Profile    | SET-001b |
| Deep-link  | `/settings/profile` | SET-001b |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Profile                                                     │
├─────────────────────────────────────────────────────────────────┤
│ Avatar Section                                               │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ [Avatar] [Thay đổi ảnh]                               ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ Personal Information                                        │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Họ tên *                                              ││
│ │ [Nguyễn Văn A                                     ]   ││
│ │                                                         ││
│ │ Email *                                                ││
│ │ [nguyenvana@email.com                              ]   ││
│ │                                                         ││
│ │ Số điện thoại                                         ││
│ │ [0901234567                                        ]   ││
│ │                                                         ││
│ │ Ngày sinh                                              ││
│ │ [01/01/1990                                        ]   ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ Address                                                    │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Địa chỉ                                              ││
│ │ [123 Nguyễn Huệ, Quận 1, TP.HCM                  ]   ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│                              [Lưu thay đổi]             │
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã          | Nhãn VN     | Kiểu     | BB | Validation              | DTO Field                    |
|-------------|-------------|----------|:--:|-------------------------|------------------------------|
| `fullName` | Họ tên      | Text     | ✓  | Required, 2–100 chars   | `UserProfileDTO.fullName`      |
| `email`     | Email       | Email    | ✓  | Required, valid email    | `UserProfileDTO.email`         |
| `phone`     | SĐT         | Tel      |    | Valid phone format        | `UserProfileDTO.phone`         |
| `dateOfBirth` | Ngày sinh | Date     |    | Must be past             | `UserProfileDTO.dateOfBirth`   |
| `address`   | Địa chỉ     | Textarea |    | Max 500 chars           | `UserProfileDTO.address`       |
| `avatar`    | Avatar      | File     |    | Image only, max 5MB     | `UserProfileDTO.avatarUrl`     |

## 6. Hành động

| Nút              | Kết quả                | Quyền | Use Case  |
|------------------|------------------------|-------|-----------|
| **Thay đổi ảnh** | File picker            | Edit  | UC-SET-001 |
| **Lưu thay đổi** | PUT /api/users/profile | Edit  | UC-SET-002 |

## 7. API / dữ liệu

| Method | Resource            | DTO                          |
|--------|---------------------|------------------------------|
| GET    | `/api/users/profile` | `UserProfileDTO`             |
| PUT    | `/api/users/profile` | `UpdateUserProfileDTO` → DTO |
| POST   | `/api/users/avatar`  | `AvatarUploadDTO` → `AvatarDTO` |

### 7.1 Result DTO — `UserProfileDTO`

```typescript
interface UserProfileDTO {
    id: string;
    fullName: string;
    email: string;
    phone?: string;
    dateOfBirth?: string;    // ISO date
    address?: string;
    avatarUrl?: string;
    role: string;
    createdAt: string;
}
```

### 7.2 Request DTO — `UpdateUserProfileDTO`

```typescript
interface UpdateUserProfileDTO {
    fullName?: string;        // 2–100 chars
    phone?: string;
    dateOfBirth?: string;    // ISO date, must be past
    address?: string;        // max 500 chars
}
```

## 8. Empty / Error

| State            | Copy                                    | Domain Meaning            |
|-----------------|----------------------------------------|-------------------------|
| Validation error | "Họ tên là bắt buộc"                 | BR-SET-001: name required |
| API error        | "Đã xảy ra lỗi khi lưu. [Thử lại]" | Operation failed         |
| Success          | Toast thành công + form update         | Profile updated          |

## 9. §36A Domain Traceability

| Screen Item        | Domain Concept           | DTO Field                   |
|-------------------|------------------------|-----------------------------|
| Section: Avatar   | User.avatarUrl          | `UserProfileDTO.avatarUrl`   |
| Field: Họ tên    | User.fullName           | `UserProfileDTO.fullName`   |
| Field: Email     | User.email              | `UserProfileDTO.email`       |
| Field: SĐT      | User.phone              | `UserProfileDTO.phone`       |
| Field: Ngày sinh | User.dateOfBirth        | `UserProfileDTO.dateOfBirth` |
| Field: Địa chỉ   | User.address            | `UserProfileDTO.address`     |
| Button: Lưu      | UC-SET-002 UpdateProfile | `UpdateUserProfileDTO`     |
| Button: Thay ảnh | UC-SET-001 UploadAvatar  | `AvatarUploadDTO`           |

**§36A total: 8 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | User Management BC (Generic) |
| §36A traceable | ✅ | §9: 8 screen items traceable |
| DTO definitions | ✅ | §7.1–7.2: UserProfileDTO, UpdateUserProfileDTO |
| State machine | ✅ | Form states: initial → dirty → submitting → success/error |
| Error state | ✅ | §8: API error + retry |
| A11Y | ✅ | Tab structure, labels, focus management |

## 11. Liên kết

- Parent: [SET-001a](../a/SPEC.md)
- Domain: [SET-001a/domain/design.md](../a/domain/design.md)
