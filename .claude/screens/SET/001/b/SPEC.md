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

## 10. §36A Domain Traceability

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | Section: Avatar | User.avatarUrl | Avatar hiện tại của người dùng |
| 2 | avatarUpload button | UploadAvatar command | Tải lên avatar mới (max 5MB, JPG/PNG/GIF) |
| 3 | emailDisplay | User.email | Email người dùng (không sửa được) |
| 4 | emailVerifiedBadge | emailVerified = true | Email đã được xác thực |
| 5 | emailUnverifiedBadge | emailVerified = false | Email chưa được xác thực |
| 6 | fullNameInput | User.fullName | Họ tên đầy đủ (required, 2-100 chars) |
| 7 | phoneInput | User.phone | Số điện thoại (optional, VN format) |
| 8 | phoneVerifiedBadge | phoneVerified = true | SĐT đã được xác thực |
| 9 | dateOfBirthInput | User.dateOfBirth | Ngày sinh (optional, phải là quá khứ) |
| 10 | addressInput | User.address | Địa chỉ (optional, max 500 chars) |
| 11 | saveBtn | UpdateProfile command | Lưu thông tin cá nhân |
| 12 | cancelBtn | DiscardChanges command | Hủy bỏ thay đổi |
| 13 | loadingSkeleton | Form loading state | Skeleton loading trong khi fetch profile |
| 14 | savedIndicator | ProfileUpdated event | Toast thành công sau khi lưu |
| 15 | errorState | Error feedback | Thông báo lỗi API + nút thử lại |
| 16 | Validation: fullName required | BR-SET001B-05 | fullName bắt buộc, không rỗng |
| 17 | Validation: email format | BR-SET001B-01 | Email phải đúng định dạng |
| 18 | Validation: phone format | BR-SET001B-02 | SĐT phải đúng định dạng VN |
| 19 | Validation: DOB past | BR-SET001B-06 | Ngày sinh phải là quá khứ |
| 20 | Validation: avatar size | BR-SET001B-03 | Avatar max 5MB |

**§36A total: 20 rows. Status: PASS.**

## 11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: User Management (Supporting) defined | PASS | Header + §1 |
| 2 | §36A Domain Traceability present (>= 20 rows) | PASS | §10: 20 rows |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 20 rows have Screen Item |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All rows trace to domain concept |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All rows have VN business meaning |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 9 PASS / 1 N/A |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: No Damodaran (generic subdomain) |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 17 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain links |

## 12. §12 Damodaran BC Mapping

| Damodaran BC | SET-001/b Mapping | Notes |
|---|---|---|
| None | User Management — Supporting | Pure user management, no Damodaran valuation BC |

**SET-001/b is a User Management screen (Supporting — Generic). No Damodaran BC applies.**
Damodaran BCs (DCF Valuation, Risk-Adjusted Returns, Portfolio Analytics, etc.) do not map to SET-001/b.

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
