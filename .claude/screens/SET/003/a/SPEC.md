# SET-003A — Cài đặt Thông báo (Notification Settings)

## Overview

|                |                                          |
|----------------|------------------------------------------|
| **Loại**       | Setting                                  |
| **Phân hệ**    | SET (Settings)                           |
| **Parent**     | —                                        |
| **Menu**       | Hệ thống → Cài đặt → Thông báo           |
| **Persona chính** | Tất cả người dùng                    |
| **Priority**   | P2                                       |
| **Độ chín**    | C                                        |
| **Screen Type**| S1 Setting Form                          |
| **Pattern**    | FB-15 Configuration Workspace (SDL-A/T2, toggle settings)                    |
| **Bounded Context** | Notification Preferences             |

---

## 1. Mục đích

Quản lý cài đặt thông báo: bật/tắt email, SMS, push notification.

## 2. User story

> Là **người dùng**, tôi muốn **bật/tắt các kênh thông báo**, để **nhận thông báo qua kênh ưu tiên**.

## 3. Điều kiện vào / Deep-link

| Từ              | Điều kiện         | Đến tiếp           |
|-----------------|-------------------|---------------------|
| Menu            | "Hệ thống → Cài đặt → Thông báo" | SET-003A |
| Deep-link       | `/view/set/003/a` | SET-003A            |

## 4. Bố cục (wire)

**Pattern:** FB-15 Configuration Workspace (toggle settings).

```
FULL SCREEN
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [💾 Lưu]                                                                     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ KÊNH THÔNG BÁO ──────────────────────────────────────────────────────┐   │
│ │ [ ] Email thông báo                                                  │   │
│ │ [ ] SMS thông báo                                                    │   │
│ │ [ ] Push thông báo                                                   │   │
│ └────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└───────────────────────────────────────────────────────────────────────────────┘
```

## 5. Truong & control

| Mã                     | Label VN            | Kieu        | Nguồn / Ghi chú                          |
|------------------------|---------------------|-------------|--------------------------------------------|
| `emailEnabled`         | Email thông báo     | Toggle      | Bật/tắt thông báo qua email                |
| `smsEnabled`           | SMS thông báo       | Toggle      | Bật/tắt thông báo qua SMS                  |
| `pushEnabled`          | Push thông báo      | Toggle      | Bật/tắt thông báo đẩy                      |

## 6. Hanh dong

| Nut / Action          | Ket qua                              | Use Case     |
|-----------------------|--------------------------------------|--------------|
| **Lưu**               | Lưu cài đặt thông báo                | UC-SET-003   |

## 7. State Machine

| State       | Trigger                | UI                                   |
|-------------|------------------------|--------------------------------------|
| `INITIAL`   | Screen mount           | Load settings                        |
| `LOADED`    | Data received          | Toggles populated                    |
| `SAVING`    | Save in-flight         | Button disabled + loading            |
| `SUCCESS`   | Save completed         | Toast success                        |
| `ERROR`     | Save failed            | Error toast                          |

## 8. I18N Keys

| Key | Vietnamese | English | Notes |
|-----|------------|---------|-------|
| SET003_TITLE | Cài đặt Thông báo | Notification Settings | Header |
| SET003_EMAIL_NOTIF | Email thông báo | Email Notifications | Toggle label |
| SET003_SMS_NOTIF | SMS thông báo | SMS Notifications | Toggle label |
| SET003_PUSH_NOTIF | Push thông báo | Push Notifications | Toggle label |
| SET003_SAVE | Lưu | Save | Button |

**Total: 5 keys.**

## 9. Liên kết

- **Entity**: NotificationSettings (emailEnabled, smsEnabled, pushEnabled)
