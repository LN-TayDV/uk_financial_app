# SET-001b — Profile Tab

|              |                          |
|--------------|--------------------------|
| **Loại**     | Tab                      |
| **Phân hệ**  | SET                      |
| **Parent**   | [SET-001a](../a/SPEC.md) |
| **Priority** | P2                       |
| **Độ chín**  | A                        |

---

## 1. Mục đích

Tab quản lý thông tin cá nhân của người dùng.

## 2. User story

> Là **người dùng**, tôi muốn **xem và cập nhật thông tin cá nhân**, để **quản lý tài khoản**.

## 3. Bố cục (wire)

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

## 4. Trường & control

| Mã          | Nhãn      | Kiểu     | BB | Validation            |
|-------------|-----------|----------|:--:|-----------------------|
| fullName    | Họ tên    | Text     | ✓  | Required, 2-100 chars |
| email       | Email     | Email    | ✓  | Required, valid email |
| phone       | SĐT       | Tel      |    | Valid phone format    |
| dateOfBirth | Ngày sinh | Date     |    | Must be past          |
| address     | Địa chỉ   | Textarea |    | Max 500 chars         |
| avatar      | Avatar    | File     |    | Image only, max 5MB   |

## 5. Hành động

| Nút              | Kết quả                |
|------------------|------------------------|
| **Thay đổi ảnh** | File picker            |
| **Lưu thay đổi** | PUT /api/users/profile |

## 6. API / dữ liệu

| Method | Resource           |
|--------|--------------------|
| GET    | /api/users/profile |
| PUT    | /api/users/profile |
| POST   | /api/users/avatar  |

## 7. Liên kết

- Parent: [SET-001a](../a/SPEC.md)
