# SYS-107 — Entity Design

**Screen:** Ngôn ngữ & định dạng
**Bounded Context:** Settings (Supporting — Generic)
**Spec:** `../SPEC.md` §5, §7

---

## Value Objects

### LanguageVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | string | fixed 'vi-VN' | Ngôn ngữ | MVP readonly |
| label | string | fixed 'Tiếng Việt' | Label | i18n |

### DateFormatVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | string | fixed 'dd/MM/yyyy' | Định dạng ngày | MVP readonly |
| label | string | computed | Display format | i18n |

### CurrencyFormatVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | string | fixed '#.### ₫' | Định dạng tiền | MVP readonly |
| label | string | computed | Display format | i18n |

### DefaultCurrencyVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | CurrencyEnum | required, VND/USD | Đơn vị tiền mặc định | UI dropdown |
| symbol | string | computed | ₫ hoặc $ | enum |

### LocaleSettings (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| settingsId | string | PK | Settings identity | system |
| language | LanguageVO | fixed 'vi-VN' | Ngôn ngữ | MVP readonly |
| dateFormat | DateFormatVO | fixed 'dd/MM/yyyy' | Định dạng ngày | MVP readonly |
| currencyFormat | CurrencyFormatVO | fixed '#.### ₫' | Định dạng tiền | MVP readonly |
| defaultCurrency | DefaultCurrencyVO | required, default VND | Đơn vị tiền | UI dropdown |
| updatedAt | date | required | Last modified | system |

**Invariant:** Language, dateFormat, currencyFormat are MVP-locked (readonly)
**Side effect:** Saving `defaultCurrency` affects all display + PDF export

---

## Enums

### LocaleEnum

| Value | i18n | Date Format | Currency Format |
|---|---|---|---|
| vi-VN | Tieng Viet | dd/MM/yyyy | #.### ₫ |

### CurrencyEnum

| Value | i18n | Symbol |
|---|---|---|
| VND | Viet Nam Dong | ₫ |
| USD | US Dollar | $ |

---

## DTOs (from SPEC.md §7)

| DTO | Fields | Source |
|---|---|---|
| `LocaleSettingsDTO` | language, dateFormat, currencyFormat, defaultCurrency, updatedAt | GET /settings/sys/locale |
| `UpdateLocaleSettingsDTO` | defaultCurrency? | PUT /settings/sys/locale |

---

## Data Source

- **Persistence:** Org-level locale settings
- **BC Reference:** Cross-cutting — affects all domains
- **Side effects:** All display formatting, PDF export, SYS-101 DN name
- **Default:** vi-VN / dd/MM/yyyy / #.### ₫ / VND
