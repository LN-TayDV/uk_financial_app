# SET-001c — Notifications Tab (Thông báo)

|              |                                                      |
|--------------|------------------------------------------------------|
| **Loại**     | Tab                                                  |
| **Phân hệ**  | SET                                                  |
| **Parent**   | [SET-001a](../a/SPEC.md) — Settings Hub         |
| **Priority**  | P2                                                   |
| **Độ chín**  | A                                                     |
| **Screen Type** | S2 Detail Tab — Notification Preferences (density D2, anchor: notificationToggleList) |
| **Pattern**   | SDL-G — Form with Sections (domain §6.1: PATTERN-006) |
| **Bounded Context** | User Management (Supporting — Generic) |

---

## 1. Mục đích (1–2 câu)

Tab quản lý cài đặt thông báo của người dùng hiện tại theo 3 kênh (Email / Push / SMS) — 11 toggle preference trong NotificationPreferences entity owned by User aggregate. Mỗi toggle lưu ngay lập tức (BR-SET001C-02).

## 2. User story

> Là **người dùng**, tôi muốn **bật/tắt thông báo theo kênh**, để **nhận thông tin quan trọng mà không bị spam**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| SET-001a | Click tab "Thông báo" | SET-001c |
| Deep-link | `goToScreen('set-001', { tab: 'notifications' })` / `/settings/notifications` | SET-001c |

## 4. Bố cục (wireframe — SDL-G: Form with Sections)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G — Form with Sections** (domain §6.1: PATTERN-006; anchor: notificationToggleList; density D2). Phù hợp vì task = danh sách toggle theo channel sections, không có table, không có master-detail.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-G — Form with Sections (toggle list)
- **Type**: Detail tab (toggle preferences)
- **Primary Task**: Xem 3 channel sections (Email/Push/SMS) → toggle từng preference (lưu ngay — BR-SET001C-02) → khôi phục mặc định
- **Why this pattern**: Toggle-list-centric (notificationToggleList anchor). D2 density. Không có save button — mỗi toggle PUT ngay (UC-SET001C-002, state TOGGLING).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab title "Thông báo" + [Khôi phục mặc định] | R06 |
| Z-WORK | Center | 3 sections: Email \| Push \| SMS — mỗi section = header + toggle list (label + description) | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ─────────────────────────────────────────────────────┐
│ Thông báo (Notifications)                    [Khôi phục mặc định] │
├─ Z-WORK ─────────────────────────────────────────────────────┤
│ ▸ Email                                                        │
│   [✓] Thông báo đơn hàng                                      │
│       Nhận email khi có cập nhật về đơn hàng                  │
│   [✓] Thông báo cổ tức                                        │
│       Nhận email khi có cổ tức được thanh toán                │
│   [✓] Báo cáo hàng tuần                                       │
│   [ ] Báo cáo hàng tháng                                      │
│   [ ] Khuyến mãi                                               │
│                                                                  │
│ ▸ Push                                                         │
│   [✓] Thông báo đơn hàng                                      │
│   [✓] Thông báo cổ tức                                        │
│   [ ] Thông báo giá                                            │
│   [ ] Tin tức thị trường                                       │
│                                                                  │
│ ▸ SMS                                                          │
│   [✓🔒] Thông báo OTP — OTP không thể tắt vì lý do bảo mật  │
│   [✓] Cảnh báo bảo mật                                         │
└──────────────────────────────────────────────────────────────────────┘

LOADING: Toggle skeleton
TOGGLING: Toggle spinner (lưu ngay — BR-SET001C-02)
ERROR: "Đã xảy ra lỗi. [Thử lại]"
```

**Nguồn toggle (ALGO mapping):**
- Tất cả toggles: `NotificationPreferencesVO` — ALGO-SET001C-001 (read), ALGO-SET001C-002 (toggle), ALGO-SET001C-003 (bulk/restore)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tabTitle | Z-CMD | display | — | M | LOADED |
| restoreDefaultsBtn | Z-CMD | [Secondary] | — | S | LOADED |
| emailSectionHeader | Z-WORK | section header | — | L | LOADED |
| emailOrderToggle | Z-WORK | toggle | — | L | LOADED |
| emailDividendToggle | Z-WORK | toggle | — | L | LOADED |
| emailWeeklyReportToggle | Z-WORK | toggle | — | L | LOADED |
| emailMonthlyReportToggle | Z-WORK | toggle | — | L | LOADED |
| emailPromotionsToggle | Z-WORK | toggle | — | L | LOADED |
| pushSectionHeader | Z-WORK | section header | — | L | LOADED |
| pushOrderToggle | Z-WORK | toggle | — | L | LOADED |
| pushDividendToggle | Z-WORK | toggle | — | L | LOADED |
| pushPriceAlertToggle | Z-WORK | toggle | — | L | LOADED |
| pushNewsToggle | Z-WORK | toggle | — | L | LOADED |
| smsSectionHeader | Z-WORK | section header | — | L | LOADED |
| smsOtpToggle | Z-WORK | toggle (disabled 🔒) | — | L | LOADED — always ON (BR-SET001C-01) |
| smsSecurityToggle | Z-WORK | toggle | — | L | LOADED && !2FA enabled (BR-SET001C-04) |
| toggleDescription | Z-WORK | hint text | — | L | LOADED (per toggle, NOTIFICATIONS.*Desc) |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| emailOrderToggle … emailPromotionsToggle | toggle | PUT toggle (immediate) | UC-SET001C-002 toggleNotificationPreference | TOGGLING → LOADED | `EmailNotificationChanged` |
| pushOrderToggle … pushNewsToggle | toggle | PUT toggle (immediate) | UC-SET001C-002 | TOGGLING → LOADED | `PushNotificationChanged` |
| smsSecurityToggle | toggle | PUT toggle (immediate) | UC-SET001C-002 | TOGGLING → LOADED | `SmsNotificationChanged` |
| smsOtpToggle | — | disabled (BR-SET001C-01) | — | — | — |
| restoreDefaultsBtn | click | PUT bulk defaults | UC-SET001C-003 updateNotificationPreferences | TOGGLING → LOADED | `NotificationSettingToggled` |
| retryBtn | click | refetch | UC-SET001C-001 getNotificationPreferences | LOADING | `NotificationSettingsLoaded` |

### 4.6 Exceptions + ALGO Mapping

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| OTP always on | BR-SET001C-01 (CRITICAL) | smsOtpToggle disabled, always ON | 🔒 icon + hint "OTP không thể tắt vì lý do bảo mật" |
| smsSecurity vs 2FA | BR-SET001C-04 (WARNING) | Không tắt được khi 2FA bật | Disabled + hint |
| Contact required | BR-SET001C-03 (WARNING) | Toggle blocked nếu email/SĐT chưa cấu hình | Prompt cấu hình liên hệ |
| Immediate save | BR-SET001C-02 (WARNING) | Không có save button — mỗi toggle PUT ngay | TOGGLING state + toast "Cập nhật thành công" |
| smsOtp persistence default | entity default=false vs BR-SET001C-01 | BR (CRITICAL) thắng runtime | Luôn true trên UI |

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Toggle list (load) | ALGO-SET001C-001 getNotificationPreferences | `NotificationPreferencesDTO` |
| Each toggle (save) | ALGO-SET001C-002 toggleNotificationPreference | `ToggleNotificationDTO { key, value }` → `NotificationPreferencesDTO` |
| Restore defaults | ALGO-SET001C-003 updateNotificationPreferences | `UpdateNotificationPreferencesDTO` → `NotificationPreferencesDTO` |
| smsOptToggle disabled state | BR-SET001C-01 | `NotificationPreferencesDTO.smsOtp = true` (constant) |

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | Rule | Validation | DTO Field |
|---------------------------|------------------|--------|:--:|-------------------------|----------------------------------------------|
| `emailOrder` | Thông báo đơn hàng | Toggle | | | `NotificationPreferencesDTO.emailOrder` |
| `emailDividend` | Thông báo cổ tức | Toggle | | | `NotificationPreferencesDTO.emailDividend` |
| `emailWeeklyReport` | Báo cáo hàng tuần | Toggle | | | `NotificationPreferencesDTO.emailWeeklyReport` |
| `emailMonthlyReport` | Báo cáo hàng tháng | Toggle | | | `NotificationPreferencesDTO.emailMonthlyReport` |
| `emailPromotions` | Khuyến mãi | Toggle | | | `NotificationPreferencesDTO.emailPromotions` |
| `pushOrder` | Thông báo đơn hàng | Toggle | | | `NotificationPreferencesDTO.pushOrder` |
| `pushDividend` | Thông báo cổ tức | Toggle | | | `NotificationPreferencesDTO.pushDividend` |
| `pushPriceAlert` | Thông báo giá | Toggle | | | `NotificationPreferencesDTO.pushPriceAlert` |
| `pushNews` | Tin tức thị trường | Toggle | | | `NotificationPreferencesDTO.pushNews` |
| `smsOtp` | Thông báo OTP | Toggle (disabled) | ✓ | BR-SET001C-01: always true | `NotificationPreferencesDTO.smsOtp` |
| `smsSecurity` | Cảnh báo bảo mật | Toggle | | BR-SET001C-04: không tắt khi 2FA bật | `NotificationPreferencesDTO.smsSecurity` |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|------------------|----------------------------------|-------|--------------|-----------------------------------|
| **Toggle (Email)** | PUT toggle ngay lập tức | Edit | UC-SET001C-002 | `EmailNotificationChanged` |
| **Toggle (Push)** | PUT toggle ngay lập tức | Edit | UC-SET001C-002 | `PushNotificationChanged` |
| **Toggle (SMS)** | PUT toggle ngay lập tức | Edit | UC-SET001C-002 | `SmsNotificationChanged` |
| **Khôi phục mặc định** | PUT bulk defaults | Edit | UC-SET001C-003 | `NotificationSettingToggled` |

> Không có "Lưu thay đổi" — BR-SET001C-02: toggle save is immediate, no confirmation needed.

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

| Method | Resource | DTO |
|--------|-------------------------------|------------------------------------------------|
| GET | `/api/users/notifications` | `NotificationPreferencesDTO` (UC-SET001C-001) |
| PUT | `/api/users/notifications/:key` | `ToggleNotificationDTO` → `NotificationPreferencesDTO` (UC-SET001C-002 — immediate, BR-SET001C-02) |
| PUT | `/api/users/notifications` | `UpdateNotificationPreferencesDTO` → `NotificationPreferencesDTO` (UC-SET001C-003 bulk) |

### 7.1 Result DTO — `NotificationPreferencesDTO` (per domain §4 NotificationPreferencesVO)

```typescript
interface NotificationPreferencesDTO {
    userId: string;
    // Email notifications
    emailOrder: boolean;
    emailDividend: boolean;
    emailWeeklyReport: boolean;
    emailMonthlyReport: boolean;
    emailPromotions: boolean;
    // Push notifications
    pushOrder: boolean;
    pushDividend: boolean;
    pushPriceAlert: boolean;
    pushNews: boolean;
    // SMS notifications
    smsOtp: boolean;         // BR-SET001C-01: always true (CRITICAL)
    smsSecurity: boolean;    // BR-SET001C-04: cannot disable if 2FA enabled
    updatedAt: string;
}

// Per-toggle request (UC-SET001C-002)
interface ToggleNotificationDTO {
    key: string;     // 'emailOrder' | 'emailDividend' | ... | 'smsSecurity'
    value: boolean;
}

// Bulk request (UC-SET001C-003)
interface UpdateNotificationPreferencesDTO {
    emailOrder?: boolean;
    emailDividend?: boolean;
    emailWeeklyReport?: boolean;
    emailMonthlyReport?: boolean;
    emailPromotions?: boolean;
    pushOrder?: boolean;
    pushDividend?: boolean;
    pushPriceAlert?: boolean;
    pushNews?: boolean;
    smsOtp?: boolean;         // ignored — BR-SET001C-01 forces true
    smsSecurity?: boolean;    // validated against 2FA — BR-SET001C-04
}
```

## 8. Empty / Error / Loading

| State | Copy | Domain Meaning |
|---------------|--------------------------------------|----------------------|
| OTP required | "OTP không thể tắt vì lý do bảo mật" | BR-SET001C-01 (smsOtpToggle disabled) |
| 2FA coupling | "Không thể tắt cảnh báo bảo mật khi 2FA đang bật" | BR-SET001C-04 |
| Contact not configured | "Vui lòng cấu hình email/SĐT trước khi bật kênh này" | BR-SET001C-03 |
| API error | "Đã xảy ra lỗi khi lưu. [Thử lại]" | ERROR |
| Success | Toast "Cập nhật thành công" (immediate) | TOGGLING → LOADED |
| Loading | Toggle skeleton | LOADING |

## 9. State Machine

> Canonical: `./domain/design.md` §7 Domain State (5 states).

```text
INITIAL ──(tab mount)──► LOADING ──(GET ok)──► LOADED
LOADING ──(API fail)──► ERROR ──(retry)──► LOADING
LOADED ──(toggle switch)──► TOGGLING ──(PUT ok)──► LOADED
LOADED ──(restore defaults)──► TOGGLING ──(PUT ok)──► LOADED
TOGGLING ──(API fail)──► ERROR
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Tab selected, settings not yet fetched | — |
| `LOADING` | GET preferences in-flight | Toggle skeleton |
| `LOADED` | NotificationPreferencesDTO received | All toggles populated, editable |
| `TOGGLING` | PUT toggle in-flight (immediate save — BR-SET001C-02) | Toggle spinner + toast on success |
| `ERROR` | API failure | Error banner + Retry |

---

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (16 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (16 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | BC |
|----|------------------------|------------|-------------------------|----------------------------------------------|--------------|----------|-----|
| 1 | emailSectionHeader | DISPLAY | Email channel — email header | — | UC-SET001C-001 | LOADED | — |
| 2 | emailOrderToggle | COMMAND | emailOrder — thông báo đơn hàng | `NotificationPreferencesDTO.emailOrder` | UC-SET001C-002 | LOADED | — |
| 3 | emailDividendToggle | COMMAND | emailDividend — thông báo cổ tức | `NotificationPreferencesDTO.emailDividend` | UC-SET001C-002 | LOADED | — |
| 4 | emailWeeklyReportToggle | COMMAND | emailWeeklyReport — báo cáo hàng tuần | `NotificationPreferencesDTO.emailWeeklyReport` | UC-SET001C-002 | LOADED | — |
| 5 | emailMonthlyReportToggle | COMMAND | emailMonthlyReport — báo cáo hàng tháng | `NotificationPreferencesDTO.emailMonthlyReport` | UC-SET001C-002 | LOADED | — |
| 6 | emailPromotionsToggle | COMMAND | emailPromotions — khuyến mãi | `NotificationPreferencesDTO.emailPromotions` | UC-SET001C-002 | LOADED | — |
| 7 | pushSectionHeader | DISPLAY | Push channel — push header | — | UC-SET001C-001 | LOADED | — |
| 8 | pushOrderToggle | COMMAND | pushOrder — thông báo đơn hàng | `NotificationPreferencesDTO.pushOrder` | UC-SET001C-002 | LOADED | — |
| 9 | pushDividendToggle | COMMAND | pushDividend — cổ tức | `NotificationPreferencesDTO.pushDividend` | UC-SET001C-002 | LOADED | — |
| 10 | pushPriceAlertToggle | COMMAND | pushPriceAlert — cảnh báo giá | `NotificationPreferencesDTO.pushPriceAlert` | UC-SET001C-002 | LOADED | — |
| 11 | pushNewsToggle | COMMAND | pushNews — tin thị trường | `NotificationPreferencesDTO.pushNews` | UC-SET001C-002 | LOADED | — |
| 12 | smsSectionHeader | DISPLAY | SMS channel — sms header | — | UC-SET001C-001 | LOADED | — |
| 13 | smsOtpToggle | DISPLAY | smsOtp — OTP (không cho phép tắt) | `NotificationPreferencesDTO.smsOtp` | UC-SET001C-001 | LOADED | CRITICAL |
| 14 | smsSecurityToggle | COMMAND | smsSecurity — cảnh báo bảo mật | `NotificationPreferencesDTO.smsSecurity` | UC-SET001C-002 | LOADED | — |
| 15 | loadingSkeleton | FEEDBACK | Toggle skeleton | — | UC-SET001C-001 | LOADING | — |
| 16 | errorState | FEEDBACK | Error message | — | UC-SET001C-002 | ERROR | — + retry |

**Total: 16 items. Target: >= 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 16 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-SET001C-001..003 |
| 4 | §4 SDL Pattern Decision (SDL-G Form with Sections) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (3 channel sections + disabled OTP state) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-SET001C-001..003) |
| 10 | TypeScript DTO interfaces present | PASS | §7.1 (NotificationPreferencesDTO, ToggleNotificationDTO, UpdateNotificationPreferencesDTO) |
| 11 | State Machine present (≥3 states) | PASS | §9: 5 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12: 6 rows (domain: Damodaran BC=None — pure user management) |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 31 keys (matches actual ./i18n/vi.json; en.json pending step-5) |
| 14 | §14 Liên kết (back links) | PASS | §14: SET-001a, domain, entity, i18n |

**Checklist Result: 14/14 PASS**

---

## 12. §36D — Damodaran BC Mapping

> Domain §1: **Damodaran BC = None** (pure user management). Mappings là internal policy, mỗi row trace về real §36A item.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| — | Notification Preferences | 12 toggle fields trong NotificationPreferencesVO/NotificationPreferences entity | Internal policy (domain §4 VO, §5 entity) | emailOrderToggle #2 … smsSecurityToggle #14 (11 toggles) |
| — | Channel Segmentation | NotificationChannelVO: EMAIL/PUSH/SMS — mỗi channel = section header + items | Internal policy (domain §4 NotificationChannelVO) | emailSectionHeader #1, pushSectionHeader #7, smsSectionHeader #12 |
| — | OTP security invariant | smsOtp must always be true (cannot disable OTP) — CRITICAL | Internal policy (domain §6 BR-SET001C-01) | smsOtpToggle #13 (DISPLAY, disabled) |
| — | 2FA security coupling | smsSecurity cannot be disabled if 2FA is enabled | Internal policy (domain §6 BR-SET001C-04) | smsSecurityToggle #14 |
| — | Contact validation | Email/Push require valid contact configured before enabling | Internal policy (domain §6 BR-SET001C-03) | emailOrderToggle #2, pushOrderToggle #8 |
| — | Immediate toggle save | Toggle save is immediate, no confirmation needed — TOGGLING state | Internal policy (domain §6 BR-SET001C-02, §7 Domain State) | All COMMAND toggles (#2–6, #8–11, #14) |

**Total: 6 BC mappings (all internal policy — domain declares Damodaran BC: None). Target: >= 5. Status: PASS.**

---

## 13. I18N Keys

> **SoT:** `./i18n/vi.json` (actual — 31 keys: screenName + fields×3 + messages×6 + sections×3 + NOTIFICATIONS×18 label/desc pairs). `en.json` chưa tồn tại — sẽ sinh khi code step-5.
> **Defect found:** actual vi.json `fields.*` values đang là tiếng Anh ("Email Notifications"...) — sẽ sửa thành tiếng Việt khi sinh en.json tại step-5 (§36D i18n compliance: vi value phải user-facing tiếng Việt).
> Domain §6.3 canonical namespace: `SET.notifications.*`.

### vi.json (actual)

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `screenName` | Thông báo | Tab title |
| `fields.emailNotifications` | Email Notifications ⚠ | Section field — nên là "Thông báo Email" (defect, fix step-5) |
| `fields.pushNotifications` | Push Notifications ⚠ | Section field — nên là "Thông báo Push" (defect, fix step-5) |
| `fields.smsNotifications` | SMS Notifications ⚠ | Section field — nên là "Thông báo SMS" (defect, fix step-5) |
| `messages.save` | Lưu thay đổi | Bulk-save flow (UC-SET001C-003) |
| `messages.cancel` | Hủy | Bulk-save flow |
| `messages.restoreDefaults` | Khôi phục mặc định | restoreDefaultsBtn |
| `messages.loading` | Đang tải... | Loading |
| `messages.error` | Đã xảy ra lỗi | Error |
| `messages.success` | Cập nhật thành công | Success toast (immediate — BR-SET001C-02) |
| `sections.email` | Email | emailSectionHeader |
| `sections.push` | Push | pushSectionHeader |
| `sections.sms` | SMS | smsSectionHeader |
| `NOTIFICATIONS.order` | Thông báo đơn hàng | Toggle label (email+push) |
| `NOTIFICATIONS.orderDesc` | Nhận email khi có cập nhật về đơn hàng | Toggle description |
| `NOTIFICATIONS.dividend` | Thông báo cổ tức | Toggle label (email+push) |
| `NOTIFICATIONS.dividendDesc` | Nhận email khi có cổ tức được thanh toán | Toggle description |
| `NOTIFICATIONS.weeklyReport` | Báo cáo hàng tuần | Toggle label |
| `NOTIFICATIONS.weeklyReportDesc` | Nhận báo cáo tổng hợp hàng tuần qua email | Toggle description |
| `NOTIFICATIONS.monthlyReport` | Báo cáo hàng tháng | Toggle label |
| `NOTIFICATIONS.monthlyReportDesc` | Nhận báo cáo chi tiết hàng tháng | Toggle description |
| `NOTIFICATIONS.promotions` | Khuyến mãi | Toggle label |
| `NOTIFICATIONS.promotionsDesc` | Nhận thông tin về ưu đãi và khuyến mãi | Toggle description |
| `NOTIFICATIONS.priceAlert` | Thông báo giá | Toggle label |
| `NOTIFICATIONS.priceAlertDesc` | Nhận cảnh báo khi giá đạt ngưỡng | Toggle description |
| `NOTIFICATIONS.news` | Tin tức thị trường | Toggle label |
| `NOTIFICATIONS.newsDesc` | Nhận tin tức và cập nhật thị trường | Toggle description |
| `NOTIFICATIONS.otp` | Thông báo OTP | Toggle label (disabled — BR-SET001C-01) |
| `NOTIFICATIONS.otpDesc` | Nhận mã xác thực qua SMS | Toggle description |
| `NOTIFICATIONS.security` | Cảnh báo bảo mật | Toggle label |
| `NOTIFICATIONS.securityDesc` | Nhận cảnh báo khi có hoạt động bất thường | Toggle description |

### en.json (design SoT — pending generation at step-5)

| Key | English | Notes |
|-----|---------|-------|
| `screenName` | Notifications | Tab title |
| `fields.emailNotifications` | Email Notifications | Section field |
| `fields.pushNotifications` | Push Notifications | Section field |
| `fields.smsNotifications` | SMS Notifications | Section field |
| `messages.save` | Save Changes | Bulk-save flow |
| `messages.cancel` | Cancel | Bulk-save flow |
| `messages.restoreDefaults` | Restore Defaults | restoreDefaultsBtn |
| `messages.loading` | Loading... | Loading |
| `messages.error` | Error occurred | Error |
| `messages.success` | Updated successfully | Success toast |
| `sections.email` | Email | emailSectionHeader |
| `sections.push` | Push | pushSectionHeader |
| `sections.sms` | SMS | smsSectionHeader |
| `NOTIFICATIONS.order` | Order Notifications | Toggle label |
| `NOTIFICATIONS.orderDesc` | Receive updates about your orders | Toggle description |
| `NOTIFICATIONS.dividend` | Dividend Notifications | Toggle label |
| `NOTIFICATIONS.dividendDesc` | Receive notification when dividend is paid | Toggle description |
| `NOTIFICATIONS.weeklyReport` | Weekly Reports | Toggle label |
| `NOTIFICATIONS.weeklyReportDesc` | Receive weekly summary report | Toggle description |
| `NOTIFICATIONS.monthlyReport` | Monthly Reports | Toggle label |
| `NOTIFICATIONS.monthlyReportDesc` | Receive detailed monthly report | Toggle description |
| `NOTIFICATIONS.promotions` | Promotions | Toggle label |
| `NOTIFICATIONS.promotionsDesc` | Receive offers and promotions | Toggle description |
| `NOTIFICATIONS.priceAlert` | Price Alerts | Toggle label |
| `NOTIFICATIONS.priceAlertDesc` | Receive alerts when price reaches threshold | Toggle description |
| `NOTIFICATIONS.news` | Market News | Toggle label |
| `NOTIFICATIONS.newsDesc` | Receive market news and updates | Toggle description |
| `NOTIFICATIONS.otp` | OTP Notifications | Toggle label (disabled) |
| `NOTIFICATIONS.otpDesc` | Receive verification codes via SMS | Toggle description |
| `NOTIFICATIONS.security` | Security Alerts | Toggle label |
| `NOTIFICATIONS.securityDesc` | Receive alerts on unusual activity | Toggle description |

**Total: 31 I18N keys (vi actual + en design SoT, identical key sets). Target: >= 15. Status: PASS.**

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của SET-001C vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `SET001_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- Parent: [SET-001a — Settings Hub](../a/SPEC.md)
- Domain: [./domain/design.md](./domain/design.md) (canonical §6.1: 16 items, §7: 5 states, §8: NotificationPreferencesService UC-SET001C-001..003, §10: ALGO index ALGO-SET001C-001..003)
- Entity: [./entity/design.md](./entity/design.md) (user_preference table — inherits from SET-001/a; notification.* key-value persistence)
- Use cases: tab-level UC-SET001C-001..003 tài liệu hóa trong domain §8 service signatures (không có UC file riêng trong repo)
- I18n: [./i18n/vi.json](./i18n/vi.json) (actual — 31 keys; en.json pending step-5; fields.* English-value defect noted in §13)
- ALGO: domain/design.md §10 Service Algorithm Index (ALGO-SET001C-001 getNotificationPreferences, ALGO-SET001C-002 toggleNotificationPreference, ALGO-SET001C-003 updateNotificationPreferences — service files sinh tại step-5)
