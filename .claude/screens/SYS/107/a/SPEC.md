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
| **Pattern**       | FB-15 Configuration Workspace (SDL-G — Form with Sections / PATTERN-006) |
| **Bounded Context** | Settings (Supporting — Generic) |
| **Damodaran BC**  | BC-1 (System Setup)          |

---

## §1 Mục đích (1–2 câu)

Locale VN cố định: tiếng Việt, ngày `dd/MM/yyyy`, tiền `#.### ₫`. MVP lock EN/other locales. Affect tất cả display + PDF export + SYS-101 DN name.

## §2 User story

> Là **QTV**, tôi muốn **xác nhận định dạng tiền và ngày chuẩn VN**, để **mọi báo cáo nhất quán**.

## §3 Điều kiện vào / Deep-link

| Từ        | Điều kiện              | Đến tiếp |
|-----------|--------------------------|----------|
| SYS-101   | Menu → Ngôn ngữ & format | SYS-107  |
| Deep-link  | `/settings/locale`       | SYS-107  |

---

## §4 Bố cục (SDL-G — Form with Sections)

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


### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Language [vi-VN locked] | LanguageVO | MVP locked to vi-VN; shown with lock icon |
| Date format [dd/MM/yyyy locked] | DateFormatVO | MVP locked; shown with lock icon |
| Currency format [#.### ₫ locked] | CurrencyFormatVO | MVP locked; shown with lock icon |
| defaultCurrency selector | CurrencyVO | VND (default) / USD -- only editable field in MVP |
| Global broadcast | domain §9 | Currency change broadcasts to all screens |
| PDF export impact | domain §9 | Currency format affects PDF export rendering |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Language | languageId | LanguageVO (MVP locked) |
| Date format | dateFormat | DateFormatVO (MVP locked) |
| Currency format | currencyFormat | CurrencyFormatVO (MVP locked) |
| defaultCurrency | defaultCurrency | CurrencyVO (editable) |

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

### 4.6 Exceptions


### 4.7 ALGO Mapping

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

## §13 I18N Keys

```json
"SYS107_1": "title"
```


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

## §14 Liên kết

- **Parent:** [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings:** [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-104](../104/a/SPEC.md) — Phân quyền · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-106](../106/a/SPEC.md) — Locale Settings Data (upstream supplier — locale JSON resource data cho màn này)
- **Domain:** [./domain/design.md](./domain/design.md) (canonical SoT: §6.1 items, §7 states, §8 service, §9 Data Lineage + Intl formatting, §10 ALGO index) · [./entity/design.md](./entity/design.md)
- **Consumers:** [SYS-101](../101/a/SPEC.md) — DN name display format (BR-SYS107-07) · Tất cả màn hình — currency/date display formatting (BR-SYS107-05) · PDF export — number/date formatting (BR-SYS107-06)
- **Use cases:** `domain/usecase/` chứa UC-SYS-010 (ViewLocaleSettings) + UC-SYS-011 (UpdateLocaleSettings) — **stale scope**: mô tả dưới BC "Data Governance — Internationalization" với timezone + personal preferences override; canonical cho màn này là Settings BC, system-wide, MVP-locked fields, không có timezone — UC-SYS107-001..005 theo domain §8.
- **ALGO index:** domain §10 liệt kê ALGO-SYS107-001..005 — **note:** `domain/service/` hiện chứa ALGO-001_get-scheduled-jobs.md + ALGO-002_trigger-job.md (scheduled jobs — không phải locale settings); ALGO files cho SYS-107 pending step-5.
- **Formatting engine (domain §9):** Intl.NumberFormat('vi-VN') · Intl.DateTimeFormat('vi-VN') · Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).

---

## §36B Canonical Checklist (§11)

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | FAIL | §36A: 2 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC rows present |
| 4 | §4 SDL Pattern Decision | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4 contains Z- zones |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | FAIL | §9: 0 states |
| 11 | I18N keys ≥15 with screen prefix | FAIL | §13: 0 keys `SYS107_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Total: 13 items.**
