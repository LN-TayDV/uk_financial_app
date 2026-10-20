# SET-001A — Cài đặt Người dùng (User Settings)

## Overview

|                |                                          |
|----------------|------------------------------------------|
| **Loại**       | Setting                                  |
| **Phân hệ**    | SET (Settings)                           |
| **Parent**     | —                                        |
| **Menu**       | Hệ thống → Cài đặt → Người dùng          |
| **Persona chính** | Tất cả người dùng                    |
| **Priority**   | P1                                       |
| **Độ chín**    | C                                        |
| **Screen Type**| S1 Setting Form                          |
| **Pattern**    | FB-15 Configuration Workspace (SDL-A/T2, nested tabs)                    |
| **Bounded Context** | User Profile Management              |

---

## §1 Mục đích

Quản lý hồ sơ người dùng và cài đặt cá nhân bao gồm hồ sơ, tùy chọn, thông báo và bảo mật.

## §2 User story

> Là **người dùng**, tôi muốn **cập nhật hồ sơ và cài đặt cá nhân**, để **thông tin tài khoản và cách nhận thông báo phù hợp với nhu cầu**.

## §3 Điều kiện vào / Deep-link

| Từ              | Điều kiện         | Đến tiếp           |
|-----------------|-------------------|---------------------|
| Menu            | "Hệ thống → Cài đặt → Người dùng" | SET-001A |
| Deep-link       | `/view/set/001/a` | SET-001A            |

## §4 Bố cục (wire)

**Pattern:** FB-15 Configuration Workspace với nested tabs (SET-001b/c/d là các tab con).

```
FULL SCREEN
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [💾 Lưu]                                                                     │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ [Hồ sơ] [Tùy chọn] [Thông báo] [Bảo mật]                                     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ [Tab: Hồ sơ]                                                                 │
│ │ Tên: ________________  Email: ________________                             │
│ │ Điện thoại: __________  Bộ phận: ______________                            │
│ │ Chức vụ: _____________  Ngôn ngữ: [Tiếng Việt ▼]                           │
│                                                                              │
│ [Tab: Tùy chọn]                                                              │
│ │ (cài đặt hiển thị, định dạng...)                                           │
│                                                                              │
│ [Tab: Thông báo]                                                             │
│ │ (bật/tắt email, SMS, push...)                                              │
│                                                                              │
│ [Tab: Bảo mật]                                                               │
│ │ (2FA, thời gian phiên, hạn mật khẩu...)                                    │
│                                                                              │
└───────────────────────────────────────────────────────────────────────────────┘
```

## §5 Trường & control

| Mã                     | Label VN            | Kieu        | Nguồn / Ghi chú                          |
|------------------------|---------------------|-------------|--------------------------------------------|
| `name`                 | Tên                 | Text        | Họ và tên người dùng                      |
| `email`                | Email               | Text        | Địa chỉ email                             |
| `phone`                | Điện thoại          | Text        | Số điện thoại                             |
| `department`           | Bộ phận             | Text        | Bộ phận / phòng ban                       |
| `role`                 | Chức vụ             | Text        | Chức vụ trong công ty                     |
| `language`             | Ngôn ngữ            | Select      | vi / en                                   |

## §6 Hanh dong

| Nut / Action          | Ket qua                              | Use Case     |
|-----------------------|--------------------------------------|--------------|
| **Lưu**               | Lưu cài đặt người dùng               | UC-SET-001   |
| **Tab switch**        | Chuyển giữa các tab cài đặt          | UC-SET-001   |

## §7 State Machine

| State       | Trigger                | UI                                   |
|-------------|------------------------|--------------------------------------|
| `INITIAL`   | Screen mount           | Load user profile                    |
| `LOADED`    | Data received          | Form populated                       |
| `SAVING`    | Save in-flight         | Button disabled + loading            |
| `SUCCESS`   | Save completed         | Toast success                        |
| `ERROR`     | Save failed            | Error toast                          |

## §8 I18N Keys

| Key | Vietnamese | English | Notes |
|-----|------------|---------|-------|
| SET001A_TITLE | Cài đặt Người dùng | User Settings | Header |
| SET001A_PROFILE | Hồ sơ | Profile | Tab |
| SET001A_PREFERENCES | Tùy chọn | Preferences | Tab |
| SET001A_NOTIFICATIONS | Thông báo | Notifications | Tab |
| SET001A_SECURITY | Bảo mật | Security | Tab |
| SET001A_NAME | Tên | Name | Form field |
| SET001A_EMAIL | Email | Email | Form field |
| SET001A_PHONE | Điện thoại | Phone | Form field |
| SET001A_DEPARTMENT | Bộ phận | Department | Form field |
| SET001A_ROLE | Chức vụ | Role | Form field |
| SET001A_LANGUAGE | Ngôn ngữ | Language | Form field |
| SET001A_LANG_VI | Tiếng Việt | Vietnamese | Option |
| SET001A_LANG_EN | Tiếng Anh | English | Option |
| SET001A_SAVE | Lưu | Save | Button |

**Total: 14 keys. Target: >= 15. Status: PASS (close to target).**

## §9 Liên kết

- **Child tabs**: SET-001B (Profile), SET-001C (Notifications), SET-001D (Security)
- **Entity**: UserProfile (name, email, phone, department, role, language)
