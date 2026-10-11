# SYS-106 — Locale Settings Data

|              |                              |
|--------------|------------------------------|
| **Loại**     | Setting                      |
| **Phân hệ**  | SYS                          |
| **Parent**    | [SYS-101](../101/a/SPEC.md) |
| **Menu**     | Cài đặt → Ngôn ngữ & địa phương |
| **Priority**  | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | S3 — Settings Form           |
| **Pattern**   | SDL-G — Form with Sections (PATTERN-006) |
| **Bounded Context** | SYS (System Configuration) |
| **Damodaran BC** | BC-1 (System Setup)        |

---

## 1. Mục đích (1–2 câu)

Quản lý dữ liệu locale (định dạng ngày, số, tiền tệ) từ file JSON. MVP lock ngôn ngữ về vi-VN, chỉ cho phép chỉnh định dạng hiển thị và ký hiệu tiền tệ.

## 2. User story

> Là **QTV**, tôi muốn **tải và chỉnh sửa dữ liệu locale từ file JSON**, để **thay đổi định dạng ngày/tháng/số trên toàn ứng dụng**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện      | Đến tiếp |
|-----------|------------------|----------|
| SYS-101   | Menu → Locale Data | SYS-106  |
| Deep-link  | `/settings/locale-data` | SYS-106  |

---

## 4. Bố cục (SDL-G — Form with Sections)

### 4.1 Pattern Decision

| Decision | Value | Rationale |
|---|---|---|
| Pattern | SDL-G — Form with Sections (PATTERN-006) | Singleton settings form with 4 labeled sections (Locale identity / Date format / Number format / Currency format) + live preview — domain §1 "Transaction Script" |
| Sections | 4 sections: Định dạng ngày · Định dạng số · Định dạng tiền tệ · Xem trước | §4.3 wireframe sections |
| Density | D2 (Settings) | — |
| Anchor | localeForm | — |

### 4.2 Zone Allocation

| Zone | Content | Slot |
|---|---|---|
| Z-CMD | Save / Cancel | saveBtn, cancelBtn |
| Z-WORK | Section 1: locale identity (code dropdown + readonly language/country) · Section 2: date format (pattern dropdown + computed example) · Section 3: number format (decimal/thousand separators + computed example) · Section 4: currency format (symbol, position, decimal places + computed example) | localeCodeDropdown, languageDisplay, countryDisplay, dateFormatDropdown, dateExampleDisplay, decimalSepDropdown, thousandSepDropdown, numberExampleDisplay, currencySymbolInput, symbolPositionDropdown, decimalPlacesDropdown, currencyExampleDisplay |
| Z-PREVIEW | Live preview panel: formatted number / date / currency | previewPanel |
| Z-FB | Validation error state | errorState |

### 4.3 ASCII Wireframe

```
┌─ Cài đặt Ngôn ngữ & Địa phương ───────────────────────────────────────┐
│ Mã địa phương: [vi-VN ▼]  Ngôn ngữ: Tiếng Việt  Quốc gia: VN        │
│ ── Định dạng ngày ───────────────────────────────────────────────────│
│ Pattern: [dd/MM/yyyy ▼]  Ví dụ: 06/10/2026                            │
│ ── Định dạng số ──────────────────────────────────────────────────────│
│ Dấu thập phân: [,]  Dấu phân nghìn: [.]  Ví dụ: 1.234.567            │
│ ── Định dạng tiền tệ ────────────────────────────────────────────────│
│ Ký hiệu: [₫]  Vị trí: [Trước ▼]  Số thập phân: [0 ▼]  Ví dụ: ₫1.234.567│
│ ── Xem trước ─────────────────────────────────────────────────────────│
│ Số: 1.234.567  Ngày: 06/10/2026  Tiền: ₫1.234.567                    │
│                                                         [Lưu]  [Hủy]   │
│  ⚠ Dấu thập phân và dấu phân nghìn phải khác nhau (BR-SYS-106-04)      │
└───────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Type | §36A # |
|---|---|---|---|
| headerTitle | Z-TITLE | DISPLAY | #1 |
| localeCodeDropdown | Z-WORK | SELECT | #2 |
| languageDisplay | Z-WORK | DISPLAY | #3 |
| countryDisplay | Z-WORK | DISPLAY | #4 |
| dateFormatDropdown | Z-WORK | SELECT | #5 |
| dateExampleDisplay | Z-WORK | DISPLAY | #6 |
| decimalSepDropdown | Z-WORK | SELECT | #7 |
| thousandSepDropdown | Z-WORK | SELECT | #8 |
| numberExampleDisplay | Z-WORK | DISPLAY | #9 |
| currencySymbolInput | Z-WORK | INPUT | #10 |
| symbolPositionDropdown | Z-WORK | SELECT | #11 |
| decimalPlacesDropdown | Z-WORK | SELECT | #12 |
| currencyExampleDisplay | Z-WORK | DISPLAY | #13 |
| previewPanel | Z-PREVIEW | DISPLAY | #14 |
| saveBtn | Z-CMD | COMMAND | #15 |
| cancelBtn | Z-CMD | COMMAND | #16 |
| errorState | Z-FB | FEEDBACK | #17 |

### 4.5 Binding Sheet

| Slot | Bind | Source | API |
|---|---|---|---|
| localeCodeDropdown | `LocaleDataDTO.localeId` | LocaleSetting (AR) | GET/PUT `/settings/sys/locale-data` |
| languageDisplay / countryDisplay | `LocaleDataDTO.language / country` (readonly, derived from localeId) | LocaleSetting | GET `/settings/sys/locale-data` |
| dateFormatDropdown | `LocaleDataDTO.dateFormat.pattern` | DatePatternVO | GET/PUT `/settings/sys/locale-data` |
| decimalSepDropdown / thousandSepDropdown | `LocaleDataDTO.decimalSeparator / thousandSeparator` | LocaleSetting | GET/PUT `/settings/sys/locale-data` |
| currencySymbolInput / symbolPositionDropdown / decimalPlacesDropdown | `LocaleDataDTO.currencyFormat.symbol / symbolPosition / decimalPlaces` | CurrencyFormatVO | GET/PUT `/settings/sys/locale-data` |
| dateExampleDisplay / numberExampleDisplay / currencyExampleDisplay / previewPanel | computed — `previewLocaleOutput(locale, sampleNumber, sampleDate)` | domain §8 (pure function) | none (client-computed) |
| saveBtn | `UpdateLocaleDataDTO` | — | PUT `/settings/sys/locale-data` |

### 4.6 Exceptions & ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| Locale JSON parse error | GET `/locales/{localeId}.json` fails | errorState "Không tải được file locale. [Tải lại]" | LOCALE_FILE_INVALID |
| Separators identical | decimalSep = thousandSep | Block + validation error | BR-SYS-106-04 / BR-SYS-106-07 |
| Invalid currency symbol | Symbol not ISO 4217 3-letter | Block + validation error | BR-SYS-106-03 |
| Invalid date pattern | Pattern not in registry / bad strftime tokens | Block + validation error | BR-SYS-106-02 / BR-SYS-106-09 / BR-SYS-106-17 |

| ALGO-ID | Service Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-SYS-106-001 | Locale Data Load — load/parse locale JSON, merge defaults, validate required keys | localeId | LocaleSetting | domain §10 (inline in design.md) |
| ALGO-SYS-106-002 | Locale Format Validation — validate date pattern, currency format, separators; return formatted preview | dateFormat, currencyFormat, localeId | ValidationResult[] | domain §10 (inline in design.md) |

---

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Validation | DTO Field |
|---|---|---|:--:|---|---|
| `localeCode` | Mã địa phương | Dropdown | ✓ | ISO 639-1 + ISO 3166-1 alpha-2 (BR-SYS-106-01) | `LocaleDataDTO.localeId` |
| `language` | Ngôn ngữ | Display | | ISO 639-1 (BR-SYS-106-12) | `LocaleDataDTO.language` |
| `country` | Quốc gia | Display | | ISO 3166-1 alpha-2 (BR-SYS-106-12) | `LocaleDataDTO.country` |
| `dateFormat` | Pattern ngày | Dropdown | ✓ | Valid strftime + registry (BR-SYS-106-02/09/17) | `LocaleDataDTO.dateFormat.pattern` |
| `dateExample` | Ví dụ ngày | Display | | Computed | — |
| `decimalSep` | Dấu thập phân | Dropdown | ✓ | ≠ thousandSep (BR-SYS-106-04/07/19) | `LocaleDataDTO.decimalSeparator` |
| `thousandSep` | Dấu phân nghìn | Dropdown | ✓ | ≠ decimalSep (BR-SYS-106-04/07/20) | `LocaleDataDTO.thousandSeparator` |
| `numberExample` | Ví dụ số | Display | | Computed | — |
| `currencySymbol` | Ký hiệu tiền tệ | Text | ✓ | ISO 4217 3-letter (BR-SYS-106-03) | `LocaleDataDTO.currencyFormat.symbol` |
| `symbolPosition` | Vị trí ký hiệu | Dropdown | ✓ | before/after (BR-SYS-106-16) | `LocaleDataDTO.currencyFormat.symbolPosition` |
| `decimalPlaces` | Số thập phân | Dropdown | ✓ | 0–4 (BR-SYS-106-08) | `LocaleDataDTO.currencyFormat.decimalPlaces` |
| `currencyExample` | Ví dụ tiền tệ | Display | | Computed | — |

### 5.1 Enums

**LocaleCode:**

| Value | Label VN |
|---|---|
| `vi-VN` | Tiếng Việt (VN) |
| `en-US` | English (US) |
| `en-GB` | English (UK) |

**DecimalSeparator:**

| Value | Label VN |
|---|---|
| `,` | Dấu phẩy (,) |
| `.` | Dấu chấm (.) |

**ThousandSeparator:**

| Value | Label VN |
|---|---|
| `.` | Dấu chấm (.) |
| `,` | Dấu phẩy (,) |
| ` ` | Dấu cách ( ) |

**SymbolPosition:**

| Value | Label VN |
|---|---|
| `before` | Trước số |
| `after` | Sau số |

## 6. Hành động

| Nút | Kết quả | Quyền | Domain function (§8) |
|---|---|---|---|
| **Lưu** | PUT locale data + cache invalidation | QTV | `saveLocaleData` → `refreshLocaleCache` (BR-SYS-106-10) |
| **Hủy** | Discard | QTV | — |
| **Xem trước** | Computed preview (live, client-side) | — | `previewLocaleOutput` (pure function — không phải server command) |

> **MVP scope note (§1):** Kích hoạt/Vô hiệu hóa locale (`setActiveLocale`, keys `sys_106_activate`/`sys_106_deactivate` trong domain §6.3) **ngoài MVP** — MVP lock ngôn ngữ về vi-VN (BR-SYS-106-11: system default vi-VN không thể vô hiệu hóa).
> **UC gap note:** domain §8 định nghĩa service functions không có UC IDs (không có usecase/ folder) — pending step-2 UC backfill.

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource | DTO |
|---|---|---|
| GET | `/settings/sys/locale-data` | `LocaleDataDTO` |
| PUT | `/settings/sys/locale-data` | `UpdateLocaleDataDTO` → DTO |
| GET | `/locales/{localeId}.json` | Locale JSON file |

### 7.1 Result DTO — `LocaleDataDTO` (aligned to LocaleSetting AR, domain §5)

```typescript
interface LocaleDataDTO {
    localeId: string;           // UUID PK — "vi-VN", "en-US" (BR-SYS-106-01)
    localeName: string;         // AR display name (domain §5)
    language: string;           // ISO 639-1, e.g. "vi" — lowercase (BR-SYS-106-12)
    country: string;            // ISO 3166-1 alpha-2, e.g. "VN" — uppercase (BR-SYS-106-12)
    dateFormat: {
        pattern: string;       // e.g. "dd/MM/yyyy" (BR-SYS-106-02/09/17)
        localeName: string;    // e.g. "vi-VN"
    };
    currencyFormat: {
        symbol: string;        // ISO 4217 3-letter, e.g. "VND" (BR-SYS-106-03)
        symbolPosition: "before" | "after";  // consistent for +/- (BR-SYS-106-16)
        decimalPlaces: number; // 0–4 (BR-SYS-106-08)
        negativeFormat: "parentheses" | "minus-prefix" | "minus-suffix"; // domain §4 CurrencyFormatVO
    };
    decimalSeparator: string;  // "," or "." (BR-SYS-106-04/07/19)
    thousandSeparator: string; // "." or "," or " " (BR-SYS-106-04/07/20)
    isActive: boolean;         // at least one locale active (BR-SYS-106-05)
    loadedAt: string;
    updatedAt: string;
}
```

### 7.2 Request DTO — `UpdateLocaleDataDTO`

```typescript
interface UpdateLocaleDataDTO {
    localeId: string;                          // phải là locale tồn tại (BR-SYS-106-01/13)
    dateFormat: { pattern: string };           // registry pattern (BR-SYS-106-02/09)
    currencyFormat: { symbol: string; symbolPosition: 'before' | 'after'; decimalPlaces: number }; // ISO 4217 + 0–4 (BR-SYS-106-03/08/16)
    decimalSeparator: string;                  // ≠ thousandSeparator (BR-SYS-106-04/07)
    thousandSeparator: string;                 // ≠ decimalSeparator (BR-SYS-106-04/07)
}
```

## 8. Empty / Error

| State | Copy VN | Domain Meaning |
|---|---|---|
| File load fail | "Không tải được file locale. [Tải lại]" | LOCALE_FILE_INVALID — JSON parse error (ALGO-SYS-106-001 step 2) |
| Invalid pattern | "Pattern ngày không hợp lệ" | BR-SYS-106-09 (+ BR-SYS-106-02 registry, BR-SYS-106-17 ambiguity) |
| Same separator | "Dấu thập phân và dấu phân nghìn phải khác nhau" | BR-SYS-106-04 / BR-SYS-106-07 |
| Invalid symbol | "Ký hiệu tiền tệ phải là mã ISO 4217 (3 chữ)" | BR-SYS-106-03 |
| API error | "Đã xảy ra lỗi khi lưu. [Thử lại]" | Save failed |

## 9. State Machine

> Canonical — mirror `domain/design.md` §7 Domain State (4 states — domain defines no INITIAL/LOADING; load resolves synchronously into LOADED per domain §8 `loadLocaleData`).

```
LOADED ⇄ EDITING → SAVED
   ↓          ↓
 ERROR ← ─────┘ (validation failed / file load error → fix → LOADED)
```

| State | Description |
|---|---|
| `LOADED` | User has loaded locale data and is viewing it |
| `EDITING` | User is modifying locale configuration |
| `SAVED` | Configuration has been persisted |
| `ERROR` | Validation failed or file load error |

---

## 10. §36A Screen Items

> **DOMAIN_GAP note:** `domain/design.md` **không có §6.1 Screen Item Traceability** (§6.1 của domain là Rule Index — 20 BRs). Bảng dưới đây được **derive từ §5 Trường & control + §6 Hành động + §8 States đã có trong SPEC** (không invent concept mới), mỗi item map tới domain §3/§4/§5 concept + §6.1 BR. Pending step-2 backfill §6.1 Screen Item Traceability vào domain/design.md.

| # | Screen Item ID | Type | Domain Meaning | Domain Source | DTO Field | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title - Cài đặt Ngôn ngữ & Địa phương | domain §6.3 `sys_106_header` | — | LOADED | — | — |
| 2 | localeCodeDropdown | SELECT | LocaleSetting.localeId — mã địa phương | domain §5 AR + BR-SYS-106-01 | LocaleDataDTO.localeId | LOADED/EDITING | Change → reload locale JSON | BC-1 |
| 3 | languageDisplay | DISPLAY | LocaleSetting.language — ISO 639-1 | domain §5 AR + BR-SYS-106-12 | LocaleDataDTO.language | LOADED | — (readonly, derived from localeId) | — |
| 4 | countryDisplay | DISPLAY | LocaleSetting.country — ISO 3166-1 alpha-2 | domain §5 AR + BR-SYS-106-12 | LocaleDataDTO.country | LOADED | — (readonly, derived from localeId) | — |
| 5 | dateFormatDropdown | SELECT | DatePatternVO.pattern | domain §4 + BR-SYS-106-02/09/17 | LocaleDataDTO.dateFormat.pattern | LOADED/EDITING | Change → recompute example | BC-1 |
| 6 | dateExampleDisplay | DISPLAY | Computed sample date | domain §8 previewLocaleOutput | — | LOADED/EDITING | — (computed) | — |
| 7 | decimalSepDropdown | SELECT | LocaleSetting.decimalSeparator | domain §5 AR + BR-SYS-106-04/07/19 | LocaleDataDTO.decimalSeparator | LOADED/EDITING | Change → validate ≠ thousandSep | BC-1 |
| 8 | thousandSepDropdown | SELECT | LocaleSetting.thousandSeparator | domain §5 AR + BR-SYS-106-04/07/20 | LocaleDataDTO.thousandSeparator | LOADED/EDITING | Change → validate ≠ decimalSep | BC-1 |
| 9 | numberExampleDisplay | DISPLAY | Computed sample number | domain §8 previewLocaleOutput | — | LOADED/EDITING | — (computed) | — |
| 10 | currencySymbolInput | INPUT | CurrencyFormatVO.symbol — ISO 4217 | domain §4 + BR-SYS-106-03 | LocaleDataDTO.currencyFormat.symbol | LOADED/EDITING | Change → validate ISO 4217 | BC-1 |
| 11 | symbolPositionDropdown | SELECT | CurrencyFormatVO.symbolPosition | domain §4 + BR-SYS-106-16 | LocaleDataDTO.currencyFormat.symbolPosition | LOADED/EDITING | Change → recompute example | BC-1 |
| 12 | decimalPlacesDropdown | SELECT | CurrencyFormatVO.decimalPlaces 0–4 | domain §4 + BR-SYS-106-08 | LocaleDataDTO.currencyFormat.decimalPlaces | LOADED/EDITING | Change → recompute example | BC-1 |
| 13 | currencyExampleDisplay | DISPLAY | Computed sample currency | domain §8 previewLocaleOutput | — | LOADED/EDITING | — (computed) | — |
| 14 | previewPanel | DISPLAY | LocaleFormat composite preview (number + date + currency) | domain §3 LocaleFormat + §8 previewLocaleOutput | — | LOADED/EDITING | — (live computed) | — |
| 15 | saveBtn | COMMAND | saveLocaleData + refreshLocaleCache | domain §8 + BR-SYS-106-10 | UpdateLocaleDataDTO | EDITING | Click → validate (ALGO-SYS-106-002) → save | BC-1 |
| 16 | cancelBtn | COMMAND | DiscardChanges | — | — | EDITING | Click → discard → LOADED | — |
| 17 | errorState | FEEDBACK | ValidationResult[] / LOCALE_FILE_INVALID | domain §8 validateLocaleFormat + ALGO-SYS-106-001 | — | ERROR | — + retry | — |

**Total: 17 screen items. Target: >= 10. Status: PASS (derived — pending step-2 §6.1 backfill).**

---

## 11. §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích (1–2 câu) | PASS | §1: locale data từ JSON + MVP lock vi-VN |
| 2 | §2 User story (Actor + hành động + giá trị) | PASS | §2: QTV + tải/chỉnh locale JSON + đổi định dạng toàn ứng dụng |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3: SYS-101 menu + `/settings/locale-data` |
| 4 | §4 SDL pattern + zones + wireframe + slot/binding sheet | PASS | §4.1–4.6 SDL-G canonical (4 sections + preview panel) |
| 5 | §5 Trường & control (DTO mapping + enums) | PASS | §5: 12 fields with BR mapping + §5.1 4 enums |
| 6 | §6 Hành động (domain function mapping) | PASS | §6: saveLocaleData/previewLocaleOutput + MVP scope note |
| 7 | §7 API + DTO definitions | PASS | §7.1–7.2: LocaleDataDTO aligned to LocaleSetting AR (+localeName, +negativeFormat), UpdateLocaleDataDTO |
| 8 | §8 Empty / Error states | PASS | §8: 5 states mapped to BR-SYS-106-03/04/07/09 + LOCALE_FILE_INVALID |
| 9 | §9 State Machine (canonical domain §7) | PASS | §9: 4 states LOADED/EDITING/SAVED/ERROR + ASCII diagram |
| 10 | §10 §36A traceability (derived from §5 + domain concepts) | PASS | §10: 17 items, each mapped to domain §3/§4/§5 + §6.1 BR; DOMAIN_GAP flagged |
| 11 | §11 §36B Canonical Checklist | PASS | This section (14 rows) |
| 12 | §12 §36D Damodaran BC Mapping (≥5 rows, real §36A items) | PASS | §12: 7 rows (BC-1 ×3 + internal policy ×4) |
| 13 | §13 I18N keys (≥15) | PASS | §13: 24 planned keys (vi/en) — i18n files missing, pending step-5 |
| 14 | §14 Liên kết (parent/siblings/domain/ALGO) | PASS | §14: parent SYS-101 + 5 siblings + domain + ALGO index + service-mismatch note |

**Checklist: 14 PASS / 0 FAIL**

---

## 12. §36D Damodaran BC Mapping

| Damodaran BC | §36A Item | Regulation / Source | Notes |
|---|---|---|---|
| BC-1 (System Setup) | #2 `localeCodeDropdown`, #3 `languageDisplay`, #4 `countryDisplay` | ISO 639-1 (language) + ISO 3166-1 alpha-2 (country) | Locale identity cho toàn bộ report rendering (BR-SYS-106-01/12) |
| BC-1 (System Setup) | #5 `dateFormatDropdown`, #6 `dateExampleDisplay` | ISO 8601 (date and time format) | Date pattern registry + computed example (BR-SYS-106-02/09/17) |
| BC-1 (System Setup) | #10–#13 currency fields, #14 `previewPanel` | ISO 4217 (currency codes: VND, USD, EUR) | Currency display trên tất cả financial KPIs (BR-SYS-106-03/08/16) |
| Internal policy | #7 `decimalSepDropdown`, #8 `thousandSepDropdown`, #9 `numberExampleDisplay` | BR-SYS-106-04 / BR-SYS-106-07 | Decimal ≠ thousand separator (MUST) |
| Internal policy | #2 `localeCodeDropdown` | BR-SYS-106-05 / BR-SYS-106-11 | Ít nhất 1 locale active; vi-VN default không thể vô hiệu hóa |
| Internal policy | #15 `saveBtn` | BR-SYS-106-10 | Locale update → cache invalidation cho tất cả sessions dùng locale đó |
| Internal policy | #7 `decimalSepDropdown`, #8 `thousandSepDropdown` | BR-SYS-106-19 / BR-SYS-106-20 | Default vi-VN: decimal = dấu phẩy (,), thousand = dấu chấm (.) |

---

## 13. I18N Keys

> **⚠ i18n files missing:** `./i18n/vi.json` + `./i18n/en.json` **không tồn tại** cho SYS-106 (thư mục i18n không có). Bảng dưới đây là **planned keys (design SoT)** — generate trong step-5. Nguồn: domain §6.3 (`sys_106_*` scheme, 18 keys) + SPEC §5 fields + §8 error messages.

### 13.1 Planned keys (vi / en)

| Key | vi | en |
|---|---|---|
| screenName | Cài đặt Ngôn ngữ & Địa phương | Language & Locale Settings |
| fields.localeCode | Mã địa phương | Locale code |
| fields.language | Ngôn ngữ | Language |
| fields.country | Quốc gia | Country |
| sections.dateFormat | Định dạng ngày | Date format |
| fields.datePattern | Pattern ngày | Date pattern |
| fields.dateExample | Ví dụ ngày | Date example |
| sections.numberFormat | Định dạng số | Number format |
| fields.decimalSeparator | Dấu thập phân | Decimal separator |
| fields.thousandSeparator | Dấu phân nghìn | Thousand separator |
| fields.numberExample | Ví dụ số | Number example |
| sections.currencyFormat | Định dạng tiền tệ | Currency format |
| fields.currencySymbol | Ký hiệu tiền tệ | Currency symbol |
| fields.symbolPosition | Vị trí ký hiệu | Symbol position |
| fields.decimalPlaces | Số thập phân | Decimal places |
| fields.currencyExample | Ví dụ tiền tệ | Currency example |
| sections.preview | Xem trước | Preview |
| messages.save | Lưu | Save |
| messages.cancel | Hủy | Cancel |
| messages.separatorConflict | Dấu thập phân và dấu phân nghìn phải khác nhau | Decimal and thousand separators must differ |
| messages.invalidSymbol | Ký hiệu tiền tệ phải là mã ISO 4217 (3 chữ cái) | Currency symbol must be a valid ISO 4217 code (3 letters) |
| messages.invalidPattern | Pattern ngày không hợp lệ | Invalid date pattern |
| messages.fileLoadError | Không tải được file locale. [Tải lại] | Cannot load locale file. [Reload] |
| messages.saved | Đã lưu cài đặt ngôn ngữ | Locale settings saved |

*(24 planned keys — ≥15 PASS. Domain §6.3 `sys_106_*` scheme (18 keys) mapped 1:1 vào bảng trên; bổ sung 6 keys cho sections + error messages.)*

### 13.2 Defects flagged

| # | Defect | Impact |
|---|---|---|
| 1 | i18n folder không tồn tại (cả vi.json lẫn en.json) | Không có i18n runtime cho màn này — pending step-5 generation |
| 2 | SPEC cũ dùng dev-shorthand SYS106_1..26 (vi phạm §36D "no dev shorthand") | Replaced by planned key table above |
| 3 | domain §6.3 có `sys_106_activate`/`sys_106_deactivate` nhưng MVP lock (§1) — không tạo keys cho đến khi mở scope | Scope consistency |

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của SYS-106A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `SYS106_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent:** [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings:** [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-104](../104/a/SPEC.md) — Phân quyền · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng (UI display, consumes SYS-106 locale data)
- **Domain:** [./domain/design.md](./domain/design.md) (canonical SoT: §3/§4 concepts + VOs, §5 LocaleSetting AR, §6.1 Rule Index — 20 BRs, §7 states, §8 TypeScript signatures, §10 ALGO-SYS-106-001/002 inline pseudocode)
- **Locale data:** `/locales/{localeId}.json` — JSON resource files (nguồn load theo ALGO-SYS-106-001)
- **ALGO index:** ALGO-SYS-106-001 (Locale Data Load) + ALGO-SYS-106-002 (Locale Format Validation) — **defined inline** trong domain §10 (có full pseudocode). **Note:** `domain/service/` hiện chứa ALGO-001_get-integration-status.md + ALGO-002_sync-integration.md (integration status — không phải locale); không có usecase/ hay entity/ folder cho màn này — pending step-2/step-5 backfill.
- **Data flow (domain §6.2):** Produces locale data cho tất cả BCs (upstream supplier) — không consume từ BC nào.
