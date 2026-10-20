# SYS-106/a — Locale Settings Data

## §1. Bounded Context

| Field | Value |
|-------|-------|
| BC | SYS (System Configuration) |
| Subdomain | Locale Data |
| Screen ID | SYS-106/a |
| Screen Title | Locale Settings Data |
| Type | Generic (Supporting) |
| Pattern | Transaction Script |
| Module | sys |
| Screen Path | sys/106/a |

## §2. Domain Events

| Event | Trigger | Payload |
|-------|---------|---------|
| `LocaleDataLoaded` | User opens locale settings | `{ localeId, localeName, language, country }` |
| `LocaleDataUpdated` | User saves locale config | `{ localeId, changes[], savedAt }` |

## §3. Entities & Value Objects

| Concept | Type | Description |
|---------|------|-------------|
| `LocaleResource` | Entity | Container for a set of locale key-value pairs loaded from a JSON data file |
| `LocaleKey` | Value Object | The lookup key for a locale string (e.g., `header.title`) |
| `LocaleValue` | Value Object | The translated/formatted string value |
| `LocaleFormat` | Value Object | Composite: combines date pattern + number format + currency format |
| `CurrencyFormat` | Value Object | Decimal places, symbol position, spacing, negative format |
| `DateFormat` | Value Object | Pattern string (e.g., `dd/MM/yyyy`), locale name |

## §4. VO Specs

### LocaleKeyVO
```typescript
interface LocaleKeyVO {
  namespace: string;   // e.g. "common", "form", "menu"
  key: string;          // e.g. "submit_button"
  fullKey: string;      // e.g. "common.submit_button"
}
```

### LocaleValueVO
```typescript
interface LocaleValueVO {
  value: string;
  isPlural: boolean;
  paramCount: number;
  rawValue: string;
}
```

### CurrencyFormatVO
```typescript
interface CurrencyFormatVO {
  symbol: string;          // e.g. "VND", "$", "€"
  symbolPosition: "before" | "after";
  decimalPlaces: number;   // 0 for VND, 2 for USD/EUR
  decimalSeparator: string; // "." or ","
  thousandSeparator: string;
  negativeFormat: "parentheses" | "minus-prefix" | "minus-suffix";
}
```

### DatePatternVO
```typescript
interface DatePatternVO {
  pattern: string;          // e.g. "dd/MM/yyyy", "MM/dd/yyyy"
  locale: string;           // e.g. "vi-VN", "en-US"
  shortDatePattern: string;
  longDatePattern: string;
}
```

## §5. Aggregate Root

### LocaleSetting (AR)

```
LocaleSetting (Aggregate Root)
├── localeId: UUID (PK)
├── localeName: string
├── language: string          // ISO 639-1, e.g. "vi", "en"
├── country: string           // ISO 3166-1 alpha-2, e.g. "VN", "US"
├── dateFormat: DateFormatVO
├── currencyFormat: CurrencyFormatVO
├── decimalSeparator: string
├── thousandSeparator: string
├── isActive: boolean
├── loadedAt: datetime
└── updatedAt: datetime
```

## §6. Business Rules

### §6.1 Rule Index

| Rule ID | Statement | Severity |
|---------|-----------|----------|
| BR-SYS-106-01 | Locale code format must be ISO 639-1 + ISO 3166-1 alpha-2 (e.g. `vi-VN`, `en-US`) | MUST |
| BR-SYS-106-02 | Date pattern must match one of the pre-defined patterns in the date-format registry | MUST |
| BR-SYS-106-03 | Currency symbol must be a valid ISO 4217 currency code (3-letter) | MUST |
| BR-SYS-106-04 | Decimal separator and thousand separator must be different characters | MUST |
| BR-SYS-106-05 | At least one locale must be marked as active | INVARIANT |
| BR-SYS-106-06 | Locale JSON file must contain all required namespace keys | MUST |
| BR-SYS-106-07 | Thousand separator must not equal decimal separator | MUST |
| BR-SYS-106-08 | Currency decimal places must be 0-4 | MUST |
| BR-SYS-106-09 | Date pattern must contain valid strftime tokens | MUST |
| BR-SYS-106-10 | Locale update triggers cache invalidation for all sessions using that locale | MUST |
| BR-SYS-106-11 | System default locale (vi-VN) cannot be deactivated | MUST |
| BR-SYS-106-12 | Language code must be lowercase, country code must be uppercase | MUST |
| BR-SYS-106-13 | New locale must not duplicate existing locale code | MUST |
| BR-SYS-106-14 | Locale resource JSON must be valid UTF-8 | MUST |
| BR-SYS-106-15 | Number format must handle zero-value display correctly | MUST |
| BR-SYS-106-16 | Currency symbol position must be consistent for positive and negative | MUST |
| BR-SYS-106-17 | Date format must produce non-ambiguous output (day/month distinction) | MUST |
| BR-SYS-106-18 | Locale switching requires all open forms to re-validate | SHOULD |
| BR-SYS-106-19 | Default decimal separator for vi-VN is comma (,) | DEFAULT |
| BR-SYS-106-20 | Default thousand separator for vi-VN is dot (.) | DEFAULT |

### §6.2 Data Flow

- **Produces for:** All BCs (upstream supplier — locale data is consumed by every BC)
- **Consumes from:** No upstream BC dependency

### §6.3 Locale Keys (sys_106_ prefix)

| Key | Label |
|-----|-------|
| `sys_106_header` | Cài đặt Ngôn ngữ & Địa phương |
| `sys_106_title` | Cài đặt Ngôn ngữ |
| `sys_106_locale_code` | Mã địa phương |
| `sys_106_language` | Ngôn ngữ |
| `sys_106_country` | Quốc gia |
| `sys_106_date_format` | Định dạng ngày |
| `sys_106_currency_symbol` | Ký hiệu tiền tệ |
| `sys_106_decimal_separator` | Dấu thập phân |
| `sys_106_thousand_separator` | Dấu phân nghìn |
| `sys_106_save` | Lưu |
| `sys_106_cancel` | Hủy |
| `sys_106_activate` | Kích hoạt |
| `sys_106_deactivate` | Vô hiệu hóa |
| `sys_106_preview` | Xem trước |
| `sys_106_example_number` | Ví dụ số |
| `sys_106_example_date` | Ví dụ ngày |
| `sys_106_example_currency` | Ví dụ tiền tệ |

## §7. Domain State

```
LOADED     → User has loaded locale data and is viewing it
EDITING    → User is modifying locale configuration
SAVED      → Configuration has been persisted
ERROR      → Validation failed or file load error
```

## §8. TypeScript Signatures

```typescript
// Load locale data from JSON resource files
function loadLocaleData(localeId: string): Promise<LocaleSetting>;

// Save locale configuration
function saveLocaleData(locale: LocaleSetting): Promise<LocaleDataUpdated>;

// Validate locale format configuration
function validateLocaleFormat(
  dateFormat: DatePatternVO,
  currencyFormat: CurrencyFormatVO
): ValidationResult[];

// Refresh locale cache across all sessions
function refreshLocaleCache(localeId: string): Promise<void>;

// Set active locale
function setActiveLocale(localeId: string): Promise<LocaleDataUpdated>;

// Preview formatted output
function previewLocaleOutput(
  locale: LocaleSetting,
  sampleNumber: number,
  sampleDate: Date
): { formattedNumber: string; formattedDate: string; formattedCurrency: string };
```

## §9. §36B Audit Checklist

| # | Checklist Item | Status | Source |
|---|---------------|--------|--------|
| 1 | Bounded Context mapping: BC=SYS, Subdomain=Locale Data, Type=Generic, Pattern=Transaction Script | PASS | §1 |
| 2 | Domain Events: LocaleDataLoaded, LocaleDataUpdated with complete payloads | PASS | §2 |
| 3 | Entity/VO definitions: LocaleResource, LocaleKey, LocaleValue, LocaleFormat, CurrencyFormat, DateFormat | PASS | §3 |
| 4 | VO specs: LocaleKeyVO, LocaleValueVO, CurrencyFormatVO, DatePatternVO with field-level types | PASS | §4 |
| 5 | AR: LocaleSetting with all fields, PK, timestamps | PASS | §5 |
| 6 | Business rules: 20 rules covering locale code, date pattern, currency, separators, cache, activation | PASS | §6 |
| 7 | Domain state: LOADED/EDITING/SAVED/ERROR with transitions | PASS | §7 |
| 8 | TypeScript signatures: loadLocaleData, saveLocaleData, validateLocaleFormat, previewLocaleOutput | PASS | §8 |
| 9 | §6.2: Produces locale data for all BCs; §6.3: 16 locale keys with sys_106_ prefix | PASS | §6.2-6.3 |
| 10 | §10 ALGO index: ALGO-SYS-106-001, ALGO-SYS-106-002 defined | PASS | §10 |

**Audit Result: PASS** — All §36B items satisfied.

## §10. ALGO Index

| ALGO ID | Name | Description |
|---------|------|-------------|
| ALGO-SYS-106-001 | Locale Data Load | Load and parse locale JSON resource file, merge with defaults, validate all required keys present |
| ALGO-SYS-106-002 | Locale Format Validation | Validate date pattern, currency format, number separators; return formatted preview |

---

## §6.1 Screen Item Traceability (canonical SoT)

> **Screen**: SYS-106 — Locale Settings Data
> **Screen Type**: S3 Settings | **Density**: D3 | **Anchor**: localeForm
> **Screen Role**: settings | **Pattern**: PATTERN-006 (Form with Sections)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction | BC |
|---|----------------|------|----------------|-----------|------|----------|-------|-------------|-----|
| 1 | headerTitle | DISPLAY | Page title - Cài đặt Ngôn ngữ & Địa phương | — | — | Static | LOADED | — | — |
| 2 | localeCodeDropdown | SELECT | LocaleSetting.localeId — mã địa phương | LocaleDataDTO.localeId | ALGO-SYS-106-001 | UC-SYS-106-002 | LOADED/EDITING | Change → reload locale JSON | BC-1 |
| 3 | languageDisplay | DISPLAY | LocaleSetting.language — ISO 639-1 | LocaleDataDTO.language | — | UC-SYS-106-001 | LOADED | — (readonly, derived from localeId) | — |
| 4 | countryDisplay | DISPLAY | LocaleSetting.country — ISO 3166-1 alpha-2 | LocaleDataDTO.country | — | UC-SYS-106-001 | LOADED | — (readonly, derived from localeId) | — |
| 5 | dateFormatDropdown | SELECT | DatePatternVO.pattern | LocaleDataDTO.dateFormat.pattern | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING | Change → recompute example | BC-1 |
| 6 | dateExampleDisplay | DISPLAY | Computed sample date | — | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING | — (computed) | — |
| 7 | decimalSepDropdown | SELECT | LocaleSetting.decimalSeparator | LocaleDataDTO.decimalSeparator | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING | Change → validate ≠ thousandSep | BC-1 |
| 8 | thousandSepDropdown | SELECT | LocaleSetting.thousandSeparator | LocaleDataDTO.thousandSeparator | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING | Change → validate ≠ decimalSep | BC-1 |
| 9 | numberExampleDisplay | DISPLAY | Computed sample number | — | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING | — (computed) | — |
| 10 | currencySymbolInput | INPUT | CurrencyFormatVO.symbol — ISO 4217 | LocaleDataDTO.currencyFormat.symbol | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING | Change → validate ISO 4217 | BC-1 |
| 11 | symbolPositionDropdown | SELECT | CurrencyFormatVO.symbolPosition | LocaleDataDTO.currencyFormat.symbolPosition | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING | Change → recompute example | BC-1 |
| 12 | decimalPlacesDropdown | SELECT | CurrencyFormatVO.decimalPlaces 0–4 | LocaleDataDTO.currencyFormat.decimalPlaces | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING | Change → recompute example | BC-1 |
| 13 | currencyExampleDisplay | DISPLAY | Computed sample currency | — | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING | — (computed) | — |
| 14 | previewPanel | DISPLAY | LocaleFormat composite preview (number + date + currency) | — | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING | — (live computed) | — |
| 15 | saveBtn | COMMAND | saveLocaleData + refreshLocaleCache | UpdateLocaleDataDTO | ALGO-SYS-106-001/002 | UC-SYS-106-002 | EDITING | Click → validate → save | BC-1 |
| 16 | cancelBtn | COMMAND | DiscardChanges | — | — | — | EDITING | Click → discard → LOADED | — |
| 17 | errorState | FEEDBACK | ValidationResult[] / LOCALE_FILE_INVALID | — | ALGO-SYS-106-001 | UC-SYS-106-001/002 | ERROR | — + retry | — |

**Total: 17 screen items. Target: >= 10. Status: PASS.**

### ALGO-SYS-106-001: Locale Data Load

```
INPUT:  localeId (string)
OUTPUT: LocaleSetting (AR)

STEPS:
  1. Read locale JSON file from /locales/{localeId}.json
  2. Parse JSON; if parse error → throw LOCALE_FILE_INVALID
  3. Extract language from localeId (split "-"[0])
  4. Extract country from localeId (split "-"[1])
  5. Validate locale code format against ISO 639-1 + ISO 3166-1 alpha-2 (BR-SYS-106-01, BR-SYS-106-12)
  6. Validate dateFormat matches registry (BR-SYS-106-02)
  7. Validate currency symbol is ISO 4217 (BR-SYS-106-03)
  8. Validate decimal/thousand separators differ (BR-SYS-106-04, BR-SYS-106-07)
  9. Validate currency decimal places in [0,4] (BR-SYS-106-08)
  10. Validate date pattern tokens (BR-SYS-106-09)
  11. Build LocaleSetting AR with loaded values
  12. RETURN LocaleSetting
```

### ALGO-SYS-106-002: Locale Format Validation

```
INPUT:  dateFormat (DatePatternVO), currencyFormat (CurrencyFormatVO), localeId (string)
OUTPUT: ValidationResult[]

STEPS:
  1. results = []
  2. Validate dateFormat.pattern against allowed token set (BR-SYS-106-09)
     → If invalid: results.push({ rule: "BR-SYS-106-09", error: "INVALID_DATE_PATTERN" })
  3. Validate dateFormat produces non-ambiguous output (BR-SYS-106-17)
     → If ambiguous (e.g. "MM/dd/yy" for 01/02/03): results.push({ rule: "BR-SYS-106-17" })
  4. Validate currencyFormat.symbol is ISO 4217 (BR-SYS-106-03)
     → If invalid: results.push({ rule: "BR-SYS-106-03" })
  5. Validate decimalPlaces in [0,4] (BR-SYS-106-08)
     → If out of range: results.push({ rule: "BR-SYS-106-08" })
  6. Validate decimalSeparator != thousandSeparator (BR-SYS-106-07)
     → If equal: results.push({ rule: "BR-SYS-106-07" })
  7. Generate sample formatted outputs using previewLocaleOutput()
  8. RETURN results
```
