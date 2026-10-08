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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-006 (Form with Sections) |`.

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
| SET001B_1 | Cài đặt hồ sơ |
| SET001B_2 | Ảnh đại diện |
| SET001B_3 | Thay đổi ảnh |
| SET001B_4 | Họ tên |
| SET001B_5 | Họ tên là bắt buộc |
| SET001B_6 | Email |
| SET001B_7 | Số điện thoại |
| SET001B_8 | Số điện thoại không hợp lệ |
| SET001B_9 | Ngày sinh |
| SET001B_10 | Ngày sinh phải là quá khứ |
| SET001B_11 | Địa chỉ |
| SET001B_12 | Lưu thay đổi |
| SET001B_13 | Hủy bỏ |
| SET001B_14 | Đã xác thực |
| SET001B_15 | Chưa xác thực |
| SET001B_16 | Cập nhật hồ sơ thành công |
| SET001B_17 | Đã xảy ra lỗi khi lưu |

## 14. Liên kết

- Parent: [SET-001a](../a/SPEC.md)
- Domain: [SET-001a/domain/design.md](../a/domain/design.md)
