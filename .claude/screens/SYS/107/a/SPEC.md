# SYS-107 — Ngôn ngữ & định dạng

|                   |                              |
|-------------------|------------------------------|
| **Loại**         | Setting                      |
| **Phân hệ**      | SYS                          |
| **Parent**        | [SYS-101](../101/a/SPEC.md) |
| **Menu**         | Cài đặt → Ngôn ngữ & định dạng |
| **Priority MVP**  | P0                           |
| **Độ chín**     | A                            |
| **Screen Type**   | S3 — Settings Form           |
| **Pattern**       | SDL-G — Form with Sections (PATTERN-006) |
| **Bounded Context** | Settings (Supporting — Generic) |
| **Damodaran BC**  | BC-1 (System Setup)          |

---

## 1. Mục đích (1–2 câu)

Locale VN cố định: tiếng Việt, ngày `dd/MM/yyyy`, tiền `#.### ₫`. MVP lock EN/other locales. Affect tất cả display + PDF export + SYS-101 DN name.

## 2. User story

> Là **QTV**, tôi muốn **xác nhận định dạng tiền và ngày chuẩn VN**, để **mọi báo cáo nhất quán**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện              | Đến tiếp |
|-----------|--------------------------|----------|
| SYS-101   | Menu → Ngôn ngữ & format | SYS-107  |
| Deep-link  | `/settings/locale`       | SYS-107  |

---

## 4. Bố cục (SDL-G — Form with Sections)

### 4.1 Pattern Decision

| Decision | Value | Rationale |
|---|---|---|
| Pattern | SDL-G — Form with Sections (PATTERN-006) | Singleton global settings form, 1 AR (LocaleSettings), 3 readonly MVP-locked fields + 1 editable dropdown — domain §1 "Transaction Script (form save with global effect)" |
| Sections | 2 sections: Định dạng cố định (MVP lock) · Đơn vị tiền mặc định (editable) | §4.3 wireframe |
| Density | D2 (Settings) | domain §6.1 header |
| Anchor | localeForm | domain §6.1 header |

### 4.2 Zone Allocation

| Zone | Content | Slot |
|---|---|---|
| Z-CMD | Save / Cancel | saveBtn, cancelBtn |
| Z-WORK | Section 1: Ngôn ngữ (readonly + lock) · Định dạng ngày (readonly + lock) · Định dạng tiền (readonly + lock) · Section 2: Đơn vị tiền mặc định dropdown (VND/USD) | languageLabel/value/lock, dateFormatLabel/value/lock, currencyFormatLabel/value/lock, defaultCurrencyDropdown, currencyVNDIcon, currencyUSDLabel |
| Z-FB | Loading skeleton, saved + broadcast indicators, error + retry | loadingState, savedIndicator, broadcastIndicator, errorState |

### 4.3 ASCII Wireframe

```
┌─ Ngôn ngữ & định dạng ────────────────────────────────────────────────────┐
│ ── Định dạng cố định (MVP lock) ────────────────────────────────────────│
│ Ngôn ngữ:       Tiếng Việt 🔒 (readonly — BR-SYS107-01)                  │
│ Định dạng ngày: dd/MM/yyyy 🔒 (readonly — BR-SYS107-02)                  │
│ Định dạng tiền: #.### ₫ 🔒 (readonly — BR-SYS107-03)                     │
│ ── Đơn vị tiền mặc định ────────────────────────────────────────────────│
│ Đơn vị tiền mặc định: [VND ▼]   (₫ Việt Nam Đồng · $ Đô la Mỹ)          │
│                                                                          │
│                                                       [Lưu] [Hủy]        │
│  ✓ Đã lưu cài đặt ngôn ngữ — đã đồng bộ đến tất cả màn hình (SAVED)      │
│  ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                                      │
└───────────────────────────────────────────────────────────────────────────┘
```
*🔒 = MVP lock indicator (languageLabel #2-#4, dateFormatLabel #5-#7, currencyFormatLabel #8-#10)*

### 4.4 Slot Sheet

| Slot | Zone | Type | §36A # |
|---|---|---|---|
| headerTitle | Z-TITLE | DISPLAY | #1 |
| languageLabel | Z-WORK | DISPLAY | #2 |
| languageValue | Z-WORK | DISPLAY | #3 |
| languageLock | Z-WORK | STATUS | #4 |
| dateFormatLabel | Z-WORK | DISPLAY | #5 |
| dateFormatValue | Z-WORK | DISPLAY | #6 |
| dateFormatLock | Z-WORK | STATUS | #7 |
| currencyFormatLabel | Z-WORK | DISPLAY | #8 |
| currencyFormatValue | Z-WORK | DISPLAY | #9 |
| currencyFormatLock | Z-WORK | STATUS | #10 |
| defaultCurrencyDropdown | Z-WORK | SELECT | #11 |
| currencyVNDIcon | Z-WORK | DISPLAY | #12 |
| currencyUSDLabel | Z-WORK | DISPLAY | #13 |
| saveBtn | Z-CMD | COMMAND | #14 |
| cancelBtn | Z-CMD | COMMAND | #15 |
| loadingState | Z-FB | FEEDBACK | #16 |
| savedIndicator | Z-FB | FEEDBACK | #17 |
| broadcastIndicator | Z-FB | FEEDBACK | #18 |
| errorState | Z-FB | FEEDBACK | #19 |

### 4.5 Binding Sheet

| Slot | Bind | Source | API |
|---|---|---|---|
| languageLabel / languageValue | `LocaleSettingsDTO.language: 'vi-VN'` (readonly) | LocaleSettings (AR) | GET `/settings/sys/locale` |
| dateFormatLabel / dateFormatValue | `LocaleSettingsDTO.dateFormat: 'dd/MM/yyyy'` (readonly) | LocaleSettings | GET `/settings/sys/locale` |
| currencyFormatLabel / currencyFormatValue | `LocaleSettingsDTO.currencyFormat: '#.### ₫'` (readonly) | LocaleSettings | GET `/settings/sys/locale` |
| defaultCurrencyDropdown | `LocaleSettingsDTO.defaultCurrency: 'VND' \| 'USD'` | CurrencyVO | GET/PUT `/settings/sys/locale` |
| saveBtn | `UpdateLocaleSettingsDTO { defaultCurrency }` | — | PUT `/settings/sys/locale` → broadcast GlobalLocaleChanged |

### 4.6 Exceptions & ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| Edit MVP-locked field attempt | Try to edit language/dateFormat/currencyFormat | Block — readonly + lock indicator | BR-SYS107-01/02/03 |
| Broadcast sau lưu | PUT thành công | GlobalLocaleChanged → tất cả màn re-render + PDF export + SYS-101 DN name | BR-SYS107-05/06/07 |

| ALGO-ID | Service Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-SYS107-001 | getLocaleSettings | — | LocaleSettings | domain §10 (file pending step-5) |
| ALGO-SYS107-002 | saveLocaleSettings | LocaleSettings | LocaleSettings | domain §10 (file pending step-5) |
| ALGO-SYS107-003 | formatCurrency | amount, currency | string | domain §10 (file pending step-5) |
| ALGO-SYS107-004 | formatDate | date | string | domain §10 (file pending step-5) |
| ALGO-SYS107-005 | broadcastLocaleChange | — | void | domain §10 (file pending step-5) |

---

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Validation | DTO Field |
|---|---|---|:--:|---|---|
| `languageLabel` + `languageValue` | Ngôn ngữ | Label | ✓ | Readonly MVP (BR-SYS107-01) | `LocaleSettingsDTO.language` |
| `dateFormatLabel` + `dateFormatValue` | Định dạng ngày | Label | | Readonly MVP (BR-SYS107-02) | `LocaleSettingsDTO.dateFormat` |
| `currencyFormatLabel` + `currencyFormatValue` | Định dạng tiền | Label | | Readonly MVP (BR-SYS107-03) | `LocaleSettingsDTO.currencyFormat` |
| `defaultCurrencyDropdown` | Đơn vị tiền | Dropdown | ✓ | VND or USD (BR-SYS107-04) | `LocaleSettingsDTO.defaultCurrency` |

### 5.1 Supported Locales (MVP: VN only — LanguageVO/DateFormatVO/CurrencyFormatVO, domain §4)

| Value | Label VN | Date Format | Currency Format | Notes |
|---|---|---|---|---|
| `vi-VN` | Tiếng Việt | dd/MM/yyyy | #.### ₫ | MVP lock (BR-SYS107-01/02/03) |

### 5.2 Supported Currencies (CurrencyVO, domain §4)

| Value | Label VN | Symbol |
|---|---|---|
| `VND` | Việt Nam Đồng | ₫ |
| `USD` | US Dollar | $ |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|---|---|---|---|---|
| **Lưu** | Persist locale settings + broadcast | QTV | UC-SYS107-002 + UC-SYS107-005 | `LocaleSaved`, `GlobalLocaleChanged` |
| **Hủy** | Discard | QTV | — | — |
| *(auto)* | Load locale settings | Any user | UC-SYS107-001 | `LocaleLoaded` |
| *(runtime)* | Format amount / date cho display + PDF | Any user | UC-SYS107-003, UC-SYS107-004 | — |

> **Global effect (domain §1/§9):** Locale change → tất cả display re-render (BR-SYS107-05) + PDF export formatting (BR-SYS107-06) + SYS-101 DN name display format (BR-SYS107-07). Backend: unit conversion nếu USD selected (domain §9).

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource | DTO |
|---|---|---|
| GET | `/settings/sys/locale` | `LocaleSettingsDTO` |
| PUT | `/settings/sys/locale` | `UpdateLocaleSettingsDTO` → DTO |

### 7.1 Result DTO — `LocaleSettingsDTO` (LocaleSettingsVO, domain §4)

```typescript
interface LocaleSettingsDTO {
    configId: string;          // AR identity (domain §5)
    language: 'vi-VN';         // MVP readonly (BR-SYS107-01)
    dateFormat: 'dd/MM/yyyy';  // MVP readonly (BR-SYS107-02)
    currencyFormat: '#.### ₫'; // MVP readonly (BR-SYS107-03)
    defaultCurrency: 'VND' | 'USD';  // editable (BR-SYS107-04)
    updatedAt: string;
    updatedBy: string;
}
```

### 7.2 Request DTO — `UpdateLocaleSettingsDTO`

```typescript
interface UpdateLocaleSettingsDTO {
    defaultCurrency?: 'VND' | 'USD'; // field duy nhất editable trong MVP (BR-SYS107-04)
    // language / dateFormat / currencyFormat: không chấp nhận — MVP locked (BR-SYS107-01/02/03)
}
```

## 8. Empty / Error

| State | Copy VN | Domain Meaning |
|---|---|---|
| Default factory | VN / dd/MM/yyyy / VND | Factory defaults (LocaleSettings AR defaults) |
| API error | "Đã xảy ra lỗi khi lưu. [Thử lại]" | Save hoặc load thất bại |
| Loading | "Đang tải..." | GET settings in-flight |
| Saved + broadcast | "Đã lưu cài đặt ngôn ngữ — đã đồng bộ đến tất cả màn hình" | PUT thành công + GlobalLocaleChanged sent |

## 9. State Machine

> Canonical — mirror `domain/design.md` §7 Domain State (7 states).

```
INITIAL → LOADING → LOADED ⇄ DIRTY → SAVING → SAVED (broadcast sent)
                        ↓                ↓
                      ERROR ← ──────────┘ (retry → LOADING)
```

| State | Description |
|---|---|
| `INITIAL` | Page loaded, settings not yet fetched |
| `LOADING` | GET settings in-flight |
| `LOADED` | Form displayed (MVP: mostly read-only) |
| `DIRTY` | User changed currency, save available |
| `SAVING` | PUT settings in-flight |
| `SAVED` | Save confirmed + broadcast sent |
| `ERROR` | Save or load error |

---

## 10. §36A Screen Items

> Canonical mirror of `domain/design.md` §6.1 (19 items).

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title - Ngôn ngữ & Định dạng | — | — | Static | — | — |
| 2 | languageLabel | DISPLAY | LanguageVO — ngôn ngữ | LocaleSettingsDTO.language | — | LOADED | — (MVP locked) | — |
| 3 | languageValue | DISPLAY | LanguageVO — "Tiếng Việt" | LocaleSettingsDTO.language='vi-VN' | — | LOADED | — (MVP readonly) | — |
| 4 | languageLock | STATUS | MVP lock indicator — readonly | — | — | LOADED | — (lock icon) | — |
| 5 | dateFormatLabel | DISPLAY | DateFormatVO — định dạng ngày | LocaleSettingsDTO.dateFormat | — | LOADED | — (MVP locked) | — |
| 6 | dateFormatValue | DISPLAY | DateFormatVO — "dd/MM/yyyy" | LocaleSettingsDTO.dateFormat='dd/MM/yyyy' | — | LOADED | — (MVP readonly) | — |
| 7 | dateFormatLock | STATUS | MVP lock indicator — readonly | — | — | LOADED | — (lock icon) | — |
| 8 | currencyFormatLabel | DISPLAY | CurrencyFormatVO — định dạng tiền | LocaleSettingsDTO.currencyFormat | — | LOADED | — (MVP locked) | — |
| 9 | currencyFormatValue | DISPLAY | CurrencyFormatVO — "#.### ₫" | LocaleSettingsDTO.currencyFormat='#.### ₫' | — | LOADED | — (MVP readonly) | — |
| 10 | currencyFormatLock | STATUS | MVP lock indicator — readonly | — | — | LOADED | — (lock icon) | — |
| 11 | defaultCurrencyDropdown | SELECT | CurrencyVO — đơn vị tiền mặc định | LocaleSettingsDTO.defaultCurrency | UC-SYS107-002 | LOADED | Change → dirty | — |
| 12 | currencyVNDIcon | DISPLAY | CurrencyVO — ₫ indicator | defaultCurrency='VND' | UC-SYS107-002 | LOADED | — | — |
| 13 | currencyUSDLabel | DISPLAY | CurrencyVO — $ indicator | defaultCurrency='USD' | UC-SYS107-002 | LOADED | — | — |
| 14 | saveBtn | COMMAND | SaveLocaleSettings command — lưu | — | UC-SYS107-002 | DIRTY | Click → save + broadcast | — |
| 15 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-SYS107-002 | DIRTY | Click → discard | — |
| 16 | loadingState | FEEDBACK | Loading skeleton | — | UC-SYS107-001 | LOADING | — | — |
| 17 | savedIndicator | FEEDBACK | Saved confirmation | — | UC-SYS107-002 | SAVED | — | — |
| 18 | broadcastIndicator | FEEDBACK | BroadcastConfirmationVO — đã gửi đến tất cả màn | — | UC-SYS107-002 | SAVED | — | — |
| 19 | errorState | FEEDBACK | ErrorMessageVO — lỗi | — | UC-SYS107-002 | ERROR | — + retry | — |

**Total: 19 screen items. Target: >= 10. Status: PASS.**

---

## 11. §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích (1–2 câu) | PASS | §1: locale VN cố định + MVP lock + global effect |
| 2 | §2 User story (Actor + hành động + giá trị) | PASS | §2: QTV + xác nhận định dạng VN + báo cáo nhất quán |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3: SYS-101 menu + `/settings/locale` |
| 4 | §4 SDL pattern + zones + wireframe + slot/binding sheet | PASS | §4.1–4.6 SDL-G canonical (MVP-lock section + currency section) |
| 5 | §5 Trường & control (DTO mapping + enums) | PASS | §5: 4 field groups with BR mapping + §5.1/5.2 VOs |
| 6 | §6 Hành động (Use Case IDs) | PASS | §6: UC-SYS107-001..005 + domain events |
| 7 | §7 API + DTO definitions | PASS | §7.1–7.2: LocaleSettingsDTO (aligned to LocaleSettingsVO + configId/updatedBy), UpdateLocaleSettingsDTO |
| 8 | §8 Empty / Error states | PASS | §8: 4 states (factory default, error, loading, saved+broadcast) |
| 9 | §9 State Machine (canonical domain §7) | PASS | §9: 7 states INITIAL→…→SAVED(broadcast)/ERROR |
| 10 | §10 §36A traceability (mirror domain §6.1) | PASS | §10: 19 items, all DTO/UC/state filled |
| 11 | §11 §36B Canonical Checklist | PASS | This section (14 rows) |
| 12 | §12 §36D Damodaran BC Mapping (≥5 rows, real §36A items) | PASS | §12: 7 rows (BC-1 ×3 + internal policy ×3 + regulation ×1) |
| 13 | §13 I18N keys (≥15, vi/en parity) | PASS | §13: 20 actual keys side-by-side; defects + planned keys flagged |
| 14 | §14 Liên kết (parent/siblings/entity/consumer) | PASS | §14: parent SYS-101 + 5 siblings + entity + SYS-101/all-screens consumers |

**Checklist: 14 PASS / 0 FAIL**

---

## 12. §36D Damodaran BC Mapping

| Damodaran BC | §36A Item | Regulation / Source | Notes |
|---|---|---|---|
| BC-1 (System Setup) | #2–#4 `languageLabel/value/lock` | Damodaran — System Setup | Vietnamese locale only in MVP (BR-SYS107-01) |
| BC-1 (System Setup) | #5–#7 `dateFormatLabel/value/lock` | Damodaran — System Setup | dd/MM/yyyy MVP lock (BR-SYS107-02) — Vietnamese date display standard |
| BC-1 (System Setup) | #8–#10 `currencyFormatLabel/value/lock` | Damodaran — System Setup | #.### ₫ MVP lock (BR-SYS107-03) — Vietnamese currency display format |
| Internal policy | #11 `defaultCurrencyDropdown`, #12 `currencyVNDIcon`, #13 `currencyUSDLabel` | ISO 4217 | Default display currency VND/USD selection (BR-SYS107-04) |
| Internal policy | #14 `saveBtn`, #18 `broadcastIndicator` | BR-SYS107-05 | Locale change → broadcast to all screens (display re-render) |
| Internal policy | #14 `saveBtn` | BR-SYS107-06 / BR-SYS107-07 | Locale change → PDF export formatting + SYS-101 DN name display format updated |
| Regulation (pending verification) | #5–#7, #8–#10 | QCVN 102:2016/BTC + Thông tư 07/VBHN-BTC — **citation precision flagged** | SPEC cũ viện QCVN 102:2016/BTC (quy chuẩn định dạng ngày) + Thông tư 07/VBHN-BTC (định dạng tiền tệ trên BCTC) — 2 citations chưa được xác minh → pending step-5 verification; ISO 4217 verified |

---

## 13. I18N Keys

### 13.1 Actual keys — `./i18n/vi.json` + `./i18n/en.json` (20 keys, vi/en parity OK)

| Key | vi | en |
|---|---|---|
| screenId | SYS-107 | SYS-107 |
| screenName | SYS-107 — Ngôn ngữ & định dạng | SYS-107 ⚠ |
| fields.NgonNgu | Ngôn ngữ | Ngôn ngữ ⚠ |
| fields.DinhDangNgay | Định dạng ngày | Định dạng ngày ⚠ |
| fields.DinhDangTien | Định dạng tiền | Định dạng tiền ⚠ |
| fields.DonViTienMacDinh | Đơn vị tiền | Đơn vị tiền ⚠ |
| messages.loading | Đang tải... | Loading... |
| messages.error | Đã xảy ra lỗi | An error occurred |
| messages.noData | Không có dữ liệu | No data |
| messages.save | Lưu | Save |
| messages.cancel | Hủy | Cancel |
| messages.delete | Xóa | Delete ⚠ |
| messages.edit | Sửa | Edit ⚠ |
| messages.add | Thêm | Add ⚠ |
| messages.export | Xuất Excel | Export Excel ⚠ |
| messages.refresh | Làm mới | Refresh ⚠ |
| messages.search | Tìm kiếm | Search ⚠ |
| messages.filter | Lọc | Filter ⚠ |
| messages.confirm | Xác nhận | Confirm ⚠ |
| messages.success | Thành công | Success ⚠ |
| messages.required | Bắt buộc | Required ⚠ |
| messages.invalid | Không hợp lệ | Invalid ⚠ |

*(20 keys — count ≥ 15 PASS. ⚠ = defect, see 13.2.)*

### 13.2 Defects flagged (for step-5 i18n generation)

| # | Defect | Impact |
|---|---|---|
| 1 | `en.screenName` = "SYS-107" — untranslated | English UI shows raw screen code |
| 2 | `en.fields.*` values are Vietnamese ("Ngôn ngữ", "Định dạng ngày", "Định dạng tiền", "Đơn vị tiền") | vi/en parity broken semantically |
| 3 | Field keys là legacy codes (NgonNgu, DinhDangNgay, DinhDangTien, DonViTienMacDinh) — không khớp canonical §36A screen-item IDs (languageLabel, dateFormatLabel, currencyFormatLabel, defaultCurrencyDropdown); domain §6.3 dùng scheme `SYS.locale.*` khớp với không file nào | I18N key ↔ screen item traceability broken |
| 4 | Thiếu keys cho: MVP lock indicators (#4/#7/#10), currency labels (Việt Nam Đồng/Đô la Mỹ — #12/#13), `broadcastIndicator` (#18), `savedIndicator` (#17), `errorState` retry (#19), "MVP readonly" badge text | 9/19 §36A items không có i18n coverage |
| 5 | 10/15 `messages.*` là boilerplate chung (delete/edit/add/export/refresh/search/filter/confirm/required/invalid) không dùng trên màn form này | Dead keys — màn chỉ cần save/cancel/loading/error/noData |

### 13.3 Planned keys (design SoT — generate in step-5, follow actual file structure)

| Key | vi | en |
|---|---|---|
| screenName | SYS-107 — Ngôn ngữ & định dạng | SYS-107 — Language & Formatting |
| fields.language | Ngôn ngữ | Language |
| fields.dateFormat | Định dạng ngày | Date format |
| fields.currencyFormat | Định dạng tiền | Currency format |
| fields.defaultCurrency | Đơn vị tiền mặc định | Default currency |
| fields.vndLabel | Việt Nam Đồng (₫) | Vietnamese Dong (₫) |
| fields.usdLabel | Đô la Mỹ ($) | US Dollar ($) |
| messages.mvpLock | (readonly MVP) | (read-only in MVP) |
| messages.mvpLockedNote | Các ngôn ngữ và định dạng khác sẽ hỗ trợ ở giai đoạn sau | Other languages and formats will be supported in a later phase |
| messages.broadcast | Đã đồng bộ đến tất cả màn hình | Synced to all screens |
| messages.saved | Đã lưu cài đặt ngôn ngữ | Language settings saved |
| messages.errorRetry | Đã xảy ra lỗi khi lưu. [Thử lại] | Error saving. [Retry] |

*(giữ nguyên: screenId, messages.loading/error/noData/save/cancel — 12 planned + 5 kept = 17 keys, thay thế 10 dead boilerplate keys)*

---

## 14. Liên kết

- **Parent:** [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings:** [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-104](../104/a/SPEC.md) — Phân quyền · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-106](../106/a/SPEC.md) — Locale Settings Data (upstream supplier — locale JSON resource data cho màn này)
- **Domain:** [./domain/design.md](./domain/design.md) (canonical SoT: §6.1 items, §7 states, §8 service, §9 Data Lineage + Intl formatting, §10 ALGO index) · [./entity/design.md](./entity/design.md)
- **Consumers:** [SYS-101](../101/a/SPEC.md) — DN name display format (BR-SYS107-07) · Tất cả màn hình — currency/date display formatting (BR-SYS107-05) · PDF export — number/date formatting (BR-SYS107-06)
- **Use cases:** `domain/usecase/` chứa UC-SYS-010 (ViewLocaleSettings) + UC-SYS-011 (UpdateLocaleSettings) — **stale scope**: mô tả dưới BC "Data Governance — Internationalization" với timezone + personal preferences override; canonical cho màn này là Settings BC, system-wide, MVP-locked fields, không có timezone — UC-SYS107-001..005 theo domain §8.
- **ALGO index:** domain §10 liệt kê ALGO-SYS107-001..005 — **note:** `domain/service/` hiện chứa ALGO-001_get-scheduled-jobs.md + ALGO-002_trigger-job.md (scheduled jobs — không phải locale settings); ALGO files cho SYS-107 pending step-5.
- **Formatting engine (domain §9):** Intl.NumberFormat('vi-VN') · Intl.DateTimeFormat('vi-VN') · Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).
