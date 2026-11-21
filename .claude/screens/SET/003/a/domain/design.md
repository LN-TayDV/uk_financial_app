# SET-003 — Domain Design

**Screen:** SET-003 — Cài đặt Thông báo
**Bounded Context:** System Administration (Supporting — Reference Data)
**Parent screen:** Menu → Cài đặt → Thông báo

---

## Ubiquitous Language

| Term | Definition |
|------|------------|
| NotificationPreference | Cài đặt thông báo riêng của user (bật/tắt kênh) |
| NotificationChannel | Kênh thông báo (Email, SMS, Push) |
| NotificationType | Loại sự kiện thông báo (Báo cáo, Chốt kỳ, Đối soát) |

---

## Use Cases

### UC-SET-003: Update Notification Preference

**Actor:** Any user
**Trigger:** Change any notification toggle
**Postcondition:** Preference saved

#### Flow

1. User changes setting toggle
2. `PUT /api/preferences/:key`
3. Apply immediately (no confirm button)
4. Emit `PreferenceUpdated` event

---

## API Contract

| Method | Resource | DTO |
|--------|----------|-----|
| PUT | `/api/preferences/:key` | `UserPreferenceDTO` |
| GET | `/api/preferences` | `UserPreferenceDTO[]` |

---

## Domain Events

| Event | Description |
|-------|-------------|
| `PreferenceUpdated` | User changed notification setting |

---

## §6.1 Screen Item Traceability

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) | Interaction |
|---|----------------|------|----------------|-----------|------|----------|----------|-------------|
| 1 | pageTitle | DISPLAY | "Cài đặt Thông báo" | — | — | — | LOADED | — |
| 2 | emailEnabledToggle | TOGGLE | Email thông báo | UserPreferenceDTO.value (key=emailAlerts) | — | UC-SET-003 | LOADED | Toggle → auto-save |
| 3 | smsEnabledToggle | TOGGLE | SMS thông báo | UserPreferenceDTO.value (key=smsAlerts) | — | UC-SET-003 | LOADED | Toggle → auto-save |
| 4 | pushEnabledToggle | TOGGLE | Push thông báo | UserPreferenceDTO.value (key=pushAlerts) | — | UC-SET-003 | LOADED | Toggle → auto-save |
| 5 | reportAlertToggle | TOGGLE | Cảnh báo báo cáo | UserPreferenceDTO.value (key=reportAlert) | — | UC-SET-003 | LOADED | Toggle → auto-save |
| 6 | periodLockReminderToggle | TOGGLE | Nhắc chốt kỳ | UserPreferenceDTO.value (key=periodLockReminder) | — | UC-SET-003 | LOADED | Toggle → auto-save |
| 7 | reconciliationReminderToggle | TOGGLE | Nhắc đối soát | UserPreferenceDTO.value (key=reconciliationReminder) | — | UC-SET-003 | LOADED | Toggle → auto-save |
| 8 | saveBtn | button [PRI] | Lưu cài đặt thông báo | — | — | UC-SET-003 | SAVING | Click → PUT /api/preferences/:key |
| 9 | cancelBtn | button [DES] | Hủy / khôi dữ liệu | — | — | — | LOADED | Click → restore baseline |
| 10 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING | — |
| 11 | toastSuccess | toast | Lưu thành công | — | — | UC-SET-003 | SUCCESS | — |
| 12 | toastError | toast | Lưu thất bại | — | — | UC-SET-003 | ERROR | — |

**Total: 12 items. Status: PASS (≥10).**

---

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | Status |
|---------|----------------|-------|--------|--------|
| ALGO-SET003-001 | updateNotificationPreference | `{ key, value }` | `UserPreferenceDTO` | PASS |
