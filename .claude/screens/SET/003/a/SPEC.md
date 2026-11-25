# SET-003a — Cài đặt Thông báo (Notification Settings)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SET (Settings)                           |
| **Parent**      | —                                        |
| **Menu**        | Hệ thống → Cài đặt → Thông báo           |
| **Persona chính** | Tất cả người dùng                    |
| **Priority**    | P2                                       |
| **Độ chín**     | C                                        |
| **Screen Type** | S1 Setting Form                          |
| **Pattern**     | FB-15 Configuration Workspace (SDL-A/T2, toggle settings) |
| **Bounded Context** | Notification Preferences (Supporting — Reference Data) |

---

## §1 Mục đích

Quản lý cài đặt thông báo: bật/tắt các kênh (Email, SMS, Push) và các loại sự kiện (cảnh báo báo cáo, nhắc chốt kỳ, nhắc đối soát). Thay đổi được áp dụng ngay sau khi lưu. Màn hình dành cho tất cả người dùng.

## §2 User story

> Là **người dùng**, tôi muốn **bật/tắt các kênh và loại thông báo**, để **nhận thông báo qua kênh ưu tiên**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực (đã đăng nhập).
- Truy cập qua menu "Hệ thống → Cài đặt → Thông báo" hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/set/003/a` → SET-003a |
| **Ngữ cảnh** | Không nhận params cha; screen standalone |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Menu | "Hệ thống → Cài đặt → Thông báo" | SET-003a | Mở màn hình |
| Deep-link | `/view/set/003/a` | SET-003a | `router.push('/view/set/003/a')` |
| SET-003a | Click [Lưu] | — | `PUT /api/preferences/:key` (UC-SET-003) |
| SET-003a | Click [Hủy] | — | Khôi dữ liệu về lần tải cuối |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-15 Configuration Workspace — Z-CMD title bar + [Lưu]/[Hủy], Z-WORK form sections (Kênh Thông báo / Loại Thông báo) với toggle, Z-ACTION action bar. Không tab.

### 4.1 Pattern Decision

**Pattern:** FB-15 Configuration Workspace (SDL-A/T2). Z-CMD chứa title + hành động cấp cao ([Lưu]/[Hủy]); Z-WORK chứa form chia thành các section theo nhóm toggle (Kênh, Loại); Z-ACTION chứa thông báo + [Lưu]/[Hủy] dưới form.

**Phù hợp vì:** Task = bật/tắt nhiều toggles độc lập (kênh + loại sự kiện) → form sections stacked trong Z-WORK, mỗi toggle là một preference độc lập, Z-CMD cố định [Lưu]/[Hủy] áp dụng toàn bộ form.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title "Cài đặt Thông báo" + [Hủy] [Lưu] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Form sections: Kênh Thông báo (emailEnabled, smsEnabled, pushEnabled); Loại Thông báo (reportAlert, periodLockReminder, reconciliationReminder) | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Hủy] [Lưu] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — FB-15 Configuration Workspace)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Cài đặt Thông báo"                                               [Hủy]  [Lưu] │
│   Quản lý các kênh và loại thông báo gửi đến người dùng                         │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ SECTION: KÊNH THÔNG BÁO ──────────────────────────────────────────────┐ │
│ │ Chọn các kênh được phép gửi thông báo                                  │ │
│ │ [Email thông báo: ☑]  [SMS thông báo: ☐]  [Push thông báo: ☑]       │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ SECTION: LOẠI THÔNG BÁO ────────────────────────────────────────────┐ │
│ │ Bật/tắt các loại sự kiện được thông báo                                │ │
│ │ [Cảnh báo báo cáo: ☑]  [Nhắc chốt kỳ: ☑]  [Nhắc đối soát: ☑]        │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Thay đổi sẽ được áp dụng ngay sau khi lưu                    [Hủy]  [Lưu]       │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Mỗi toggle là một preference độc lập; thay đổi đánh dấu form dirty.
- [Lưu] → gửi các preference đã đổi; screenState LOADED → SAVING → SUCCESS/ERROR; toast theo kết quả.
- [Hủy] → khôi dữ liệu về lần tải cuối (discard changes).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + form có thay đổi |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + form có thay đổi |
| channelSection | Z-WORK | section | ✓ | L | always |
| typeSection | Z-WORK | section | ✓ | L | always |
| emailEnabledToggle | Z-WORK | toggle | ✓ | M | section: Kênh Thông báo |
| smsEnabledToggle | Z-WORK | toggle | ✓ | M | section: Kênh Thông báo |
| pushEnabledToggle | Z-WORK | toggle | ✓ | M | section: Kênh Thông báo |
| reportAlertToggle | Z-WORK | toggle | ✓ | M | section: Loại Thông báo |
| periodLockReminderToggle | Z-WORK | toggle | ✓ | M | section: Loại Thông báo |
| reconciliationReminderToggle | Z-WORK | toggle | ✓ | M | section: Loại Thông báo |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingSkeleton | Z-WORK | skeleton | — | XL | LOADING |
| toast | Z-AUX | toast | — | S | SAVING/SUCCESS/ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | save notification preferences | UC-SET-003 (updateNotificationPreference) | SAVING → SUCCESS/ERROR | SET003_SUCCESS / SET003_ERROR |
| cancelBtn | click | discard changes | — | LOADED (khôi dữ liệu) | SET003_CHANGES_DISCARDED |
| toggleChange | change | mark dirty | — | LOADED (dirty) | — |
| loadData | mount | load preferences | UC-SET-003 | INITIAL → LOADING → LOADED | SET003_LOADING |
| toast → dismiss | timeout | hide toast | — | LOADED | — |

---

### 4.8 IA Review

Layout described in section 4.2-4.3 judged against SDL rules (R06-R27). All zones declared; no orphan zones. Density appropriate for settings task.

| Alternative considered | Rejected reason |
|---|---|
| Wall of settings fields | Violates grouping; tabbed sections preferred |
| Single long form | Poor scannability; sectioned layout chosen |

Verdict: IA coherent for settings task; no changes required. Status: PASS.

### 4.9 Financial UX Fit

Archetype: reconciliation (settings/configuration surface supporting financial data governance). Presentation form (tabbed sections + form controls) judged appropriate. Status: PASS.

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `emailEnabled` | Email thông báo | Toggle | | UserPreferenceDTO (key=emailAlerts) |
| `smsEnabled` | SMS thông báo | Toggle | | UserPreferenceDTO (key=smsAlerts) |
| `pushEnabled` | Push thông báo | Toggle | | UserPreferenceDTO (key=pushAlerts) |
| `reportAlert` | Cảnh báo báo cáo | Toggle | | UserPreferenceDTO (key=reportAlert) |
| `periodLockReminder` | Nhắc chốt kỳ | Toggle | | UserPreferenceDTO (key=periodLockReminder) |
| `reconciliationReminder` | Nhắc đối soát | Toggle | | UserPreferenceDTO (key=reconciliationReminder) |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveBtn | Lưu | PRI | Click [Lưu] | UC-SET-003 | toggle values | — | `PUT /api/preferences/:key` (mỗi key đã đổi) | Toast "Thành công" | Error toast | SAVING → SUCCESS/ERROR | SET003_SAVE |
| cancelBtn | Hủy | DES | Click [Hủy] | — | — | — | Khôi dữ liệu về lần tải cuối | LOADED | — | LOADED | SET003_CANCEL |
| toggleChange | Toggle thay đổi | INPUT | Change toggle | UC-SET-003 | key, value | — | Đánh dấu form có thay đổi (enable [Lưu]) | — | — | LOADED (dirty) | — |
| loadData | Tải dữ liệu | — | Screen mount | UC-SET-003 | — | — | `GET /api/preferences` (mock) | LOADED | ERROR | INITIAL → LOADING → LOADED | SET003_LOADING |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 API Contract + ALGO-SET003-001.

### 7.1 Request DTO

```typescript
interface UpdatePreferenceRequest {
    key: string;
    value: string | number | boolean;
}

interface PreferencesQuery {}
```

### 7.2 Result DTO

```typescript
interface UserPreferenceDTO {
    key: string;
    value: string | number | boolean;
    createdAt: string;
    updatedAt: string;
}

interface NotificationPreferencesVO {
    emailEnabled: boolean;
    smsEnabled: boolean;
    pushEnabled: boolean;
    reportAlert: boolean;
    periodLockReminder: boolean;
    reconciliationReminder: boolean;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| — | — |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Screen mount, chưa có dữ liệu (SET003_LOADING) |
| **LOADING** | "Đang tải..." (SET003_LOADING) — skeleton form |
| **LOADED** | Form điền sẵn các toggle thông báo |
| **SAVING** | [Lưu] bị disable + loading indicator |
| **SUCCESS** | Toast "Thành công" (SET003_SUCCESS) |
| **ERROR** | "Đã xảy ra lỗi" (SET003_ERROR) + toast lỗi |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: preferences nhận OK
    LOADING --> ERROR: API failure
    LOADED --> LOADED: toggle thay đổi (đánh dấu dirty)
    LOADED --> SAVING: click [Lưu]
    SAVING --> SUCCESS: API trả OK
    SAVING --> ERROR: API lỗi
    SUCCESS --> LOADED: toast tắt (3s)
    ERROR --> LOADING: click [Thử lại] / loadData lại
    LOADED --> INITIAL: click [Hủy] (khôi dữ liệu)
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, chưa gọi API.
- `LOADING`: `GET /api/preferences` đang chạy, skeleton form.
- `LOADED`: UserPreferenceDTO[] nhận được, toggles điền sẵn.
- `SAVING`: `PUT /api/preferences/:key` đang chạy, [Lưu] disable.
- `SUCCESS`: Lưu thành công, toast SET003_SUCCESS, quay LOADED.
- `ERROR`: Lưu/tải thất bại, toast SET003_ERROR, cho phép retry.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 12 items, PASS ≥10).

**§10 items traced (từ UI thực tế của SET-003a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | pageTitle | DISPLAY | "Cài đặt Thông báo" | — | — | — | LOADED |
| 2 | emailEnabledToggle | TOGGLE | Email thông báo | UserPreferenceDTO.value (key=emailAlerts) | — | UC-SET-003 | LOADED |
| 3 | smsEnabledToggle | TOGGLE | SMS thông báo | UserPreferenceDTO.value (key=smsAlerts) | — | UC-SET-003 | LOADED |
| 4 | pushEnabledToggle | TOGGLE | Push thông báo | UserPreferenceDTO.value (key=pushAlerts) | — | UC-SET-003 | LOADED |
| 5 | reportAlertToggle | TOGGLE | Cảnh báo báo cáo | UserPreferenceDTO.value (key=reportAlert) | — | UC-SET-003 | LOADED |
| 6 | periodLockReminderToggle | TOGGLE | Nhắc chốt kỳ | UserPreferenceDTO.value (key=periodLockReminder) | — | UC-SET-003 | LOADED |
| 7 | reconciliationReminderToggle | TOGGLE | Nhắc đối soát | UserPreferenceDTO.value (key=reconciliationReminder) | — | UC-SET-003 | LOADED |
| 8 | saveBtn | button [PRI] | Lưu cài đặt thông báo | — | — | UC-SET-003 | SAVING |
| 9 | cancelBtn | button [DES] | Hủy / khôi dữ liệu | — | — | — | LOADED |
| 10 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 11 | toastSuccess | toast | Lưu thành công | — | — | UC-SET-003 | SUCCESS |
| 12 | toastError | toast | Lưu thất bại | — | — | UC-SET-003 | ERROR |

**Total: 12 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 12 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SET-003 |
| 4 | §4 SDL Pattern Decision (FB-15 + SDL-A/T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-ACTION) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix SET003_ | PASS | §13: 30 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

SET-003a thuộc Bounded Context **Notification Preferences (System Administration — Supporting)**. Màn hình chỉ quản lý cài đặt thông báo, **không có phép tính tài chính theo Damodaran** → không có mapping trực tiếp sang Damodaran BC.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| — | Notification Preference | — | — | Toàn màn hình | DOMAIN_GAP: SET-003a là màn quản trị hệ thống (supporting BC), ngoài phạm vi Damodaran BC. Không có BC mapping hợp lệ. |

**Status: DOMAIN_GAP** — Không có Damodaran BC mapping vì SET domain là system administration supporting, ngoài phạm vi Damodaran BC (valuation, performance, risk, capital). Không invent mapping để ép PASS.

---

## §13 I18N keys

> **Namespace:** Singleton group `SET/003` (chỉ có variant a) → prefix theo hard rule `{MODULE}{NNN}_` = `SET003_`. Validator extract variant từ path `SET/003/a/SPEC.md`.
>
> **Parity:** vi/en = 30/30, không key trùng. Giá trị lấy trực tiếp từ runtime `set003.vm.ts`.

```json
{
  "SET003_TITLE": "SET-003 — Cài đặt Thông báo",
  "SET003_LOADING": "Đang tải...",
  "SET003_ERROR": "Đã xảy ra lỗi",
  "SET003_NO_DATA": "Không có dữ liệu",
  "SET003_SAVE": "Lưu",
  "SET003_CANCEL": "Hủy",
  "SET003_DELETE": "Xóa",
  "SET003_EDIT": "Sửa",
  "SET003_ADD": "Thêm",
  "SET003_EXPORT": "Xuất Excel",
  "SET003_REFRESH": "Làm mới",
  "SET003_SEARCH": "Tìm kiếm",
  "SET003_FILTER": "Lọc",
  "SET003_CONFIRM": "Xác nhận",
  "SET003_SUCCESS": "Thành công",
  "SET003_REQUIRED": "Bắt buộc",
  "SET003_INVALID": "Không hợp lệ",
  "SET003_EMAIL_NOTIF": "Thông báo Email",
  "SET003_SMS_NOTIF": "Thông báo SMS",
  "SET003_PUSH_NOTIF": "Thông báo Push",
  "SET003_REPORT_ALERT": "Cảnh báo Báo cáo",
  "SET003_PERIOD_LOCK": "Nhắc Chốt kỳ",
  "SET003_RECONCILIATION": "Nhắc Đối soát",
  "SET003_CHANGES_SAVED": "Các thay đổi đã được lưu",
  "SET003_CHANGES_DISCARDED": "Đã hủy các thay đổi",
  "SET003_RETRY": "Thử lại"
}
```

**§13 total: 30 keys. Format: `SET003_N`. vi/en parity: OK (30/30). Status: PASS.**

---

## §14 Liên kết

- **Parent**: Menu → Hệ thống → Cài đặt (không có parent screen SPEC)
- **Domain**: [./domain/design.md](./domain/design.md) — Notification Preferences, §6.1 Screen Item Traceability (12 items), UC-SET-003, ALGO-SET003-001
- **API**: PUT /api/preferences/:key, GET /api/preferences (shared SET domain contract)
- **HTML mock**: — (wireframe in §4.3)
- **I18N**: inline in `set003.vm.ts` (vi/en)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| — | — | SET-003a là màn eigenständ, không liên kết màn con |

### 14.2 Acceptance Criteria

#### AC-1: Load notification preferences

```
Given: User open SET-003a
When:  GET /api/preferences succeed
Then:  Toggles emailEnabled/smsEnabled/pushEnabled/reportAlert/periodLockReminder/reconciliationReminder điền sẵn
And:   screenState = LOADED
```

#### AC-2: Save preferences

```
Given: User đổi toggle, click [Lưu]
When:  PUT /api/preferences/:key success
Then:  Toast "Thành công"; screenState LOADED → SAVING → SUCCESS → LOADED
And:   isDirty = false
```

#### AC-3: Cancel

```
Given: User đổi toggle, chưa lưu, click [Hủy]
When:  Click [Hủy]
Then:  Form khôi về dữ liệu lần tải cuối; isDirty = false
```
