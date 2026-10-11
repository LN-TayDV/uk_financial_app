# -*- coding: utf-8 -*-
with open('.claude/screens/SYS/106/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.3 ASCII Wireframe')
rest = content[idx+3:]
next_idx = rest.index('### 4.4 Slot Sheet')

old_section = content[idx:idx+3+next_idx]

new_section = """### 4.3 ASCII Wireframe (SDL glyphs)

```
FULL SCREEN (SDL-G / T3 -- locale data editor, D3 density)
Domain grain: LocaleSetting (Aggregate Root) -- locale JSON from /locales/{localeId}.json
BC: System Settings (BC-1) -- Locale Data Management
VPs: LocaleKeyVO, LocaleValueVO, CurrencyFormatVO, DatePatternVO, previewLocaleOutput()

Z-CMD:
  [NAV Quay lui]  [SEC Lưu]  [SEC Hủy]

Z-WORK:
  L1 -- Locale identity section
  ┌─ LOCALE IDENTITY ───────────────────────────────────────────────────────┐
  │ Ma dia phuong: [vi-VN ▼]                    [⟷ Hoat dong] toggle       │
  │  vi-VN = active locale (used by app). Toggle to activate/deactivate.  │
  │  [Tai tu file] -> Load locale JSON from /locales/{localeId}.json      │
  │  Hoat dong = ON/OFF per BR-SYS106-05/11                                │
  └────────────────────────────────────────────────────────────────────────┘

  L2 -- Date format section
  ┌─ DATE FORMAT ───────────────────────────────────────────────────────────┐
  │ Pattern: [dd/MM/yyyy ▼]           Vi du: 06/10/2026                   │
  │   Valid patterns: dd/MM/yyyy, MM/dd/yyyy, yyyy-MM-dd (BR-SYS106-02)   │
  └─────────────────────────────────────────────────────────────────────────┘

  L3 -- Number format section
  ┌─ NUMBER FORMAT ──────────────────────────────────────────────────────────┐
  │ Dau thap phan: [,] ▼           Dau phan nghin: [.] ▼                   │
  │ Vi du: 1.234.567                                                        │
  │  ⚠ Dau thap phan va dau phan nghin phai khac nhau (BR-SYS106-04)     │
  └─────────────────────────────────────────────────────────────────────────┘

  L4 -- Currency format section
  ┌─ CURRENCY FORMAT ───────────────────────────────────────────────────────┐
  │ Ky hieu: [₫____] (ISO 4217: VND/USD/EUR)   Vi tri: [Truoc ▼]        │
  │ So thap phan: [0 ▼]                                                      │
  │ Vi du tien te: ₫1.234.567                                              │
  └─────────────────────────────────────────────────────────────────────────┘

  L5 -- Locale file editor (advanced -- expandable)
  ┌─ LOCALE FILE (JSON) ────────────────────────────────────────────────────┐
  │ [Toggle: Hien thi JSON]                                                 │
  │ {                                                                       │
  │   "localeId": "vi-VN",                                                  │
  │   "translations": {                                                    │
  │     "screenName.home": "Trang chủ",                                    │
  │     "fields.amount": "Số tiền",                                        │
  │     ...                                                                │
  │   }                                                                    │
  │ }                                                                       │
  │ [Tai tu file]  [Kiem tra UTF-8]  [Khoi phuc mac dinh]                  │
  │  UTF-8 check per BR-SYS106-14                                            │
  └─────────────────────────────────────────────────────────────────────────┘

  L6 -- Preview panel (live)
  ┌─ PREVIEW (live-computed from locale settings) ──────────────────────────┐
  │ So:      1.234.567                                                     │
  │ Ngay:    06/10/2026                                                    │
  │ Tien:    ₫1.234.567                                                   │
  │ Preview updates live as any field above changes                         │
  │ Formula: previewLocaleOutput(locale, sampleNumber, sampleDate) per domain §8 │
  └────────────────────────────────────────────────────────────────────────┘
```

### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| localeCodeDropdown | LocaleSetting.localeId | Locale selector; changing it loads new locale JSON (BR-SYS106-01) |
| Hoat dong toggle | LocaleSetting.isActive | Activate/deactivate locale per BR-SYS106-05/11; active = used by app |
| Tai tu file | BR-SYS106-10 | Load locale JSON from /locales/{localeId}.json |
| dateFormatDropdown | DatePatternVO.pattern | Date format pattern; valid: dd/MM/yyyy, MM/dd/yyyy, yyyy-MM-dd (BR-SYS106-02/09) |
| decimalSepDropdown | LocaleSetting.decimalSeparator | Decimal separator; must differ from thousandSep (BR-SYS106-04/07/19) |
| thousandSepDropdown | LocaleSetting.thousandSeparator | Thousand separator; must differ from decimalSep (BR-SYS106-04/07/20) |
| currencySymbolInput | CurrencyFormatVO.symbol | ISO 4217 symbol; validates against known currencies (BR-SYS106-03) |
| symbolPositionDropdown | CurrencyFormatVO.symbolPosition | BEFORE / AFTER amount (BR-SYS106-16) |
| decimalPlacesDropdown | CurrencyFormatVO.decimalPlaces | 0–4 decimal places (BR-SYS106-08) |
| Preview panel | previewLocaleOutput() | Live-computed preview of number/date/currency per domain §8 |
| UTF-8 check | BR-SYS106-14 | Locale file must be valid UTF-8; error if invalid |
| Khoi phuc mac dinh | BR-SYS106-10 | Restore locale from bundled default JSON |
| Cache invalidation | BR-SYS106-10 | Save triggers locale cache invalidation + global broadcast |
| Global broadcast | domain §9 | Locale change broadcasts to all screens; affects PDF export formatting |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| localeCodeDropdown | localeId | LocaleSetting.localeId |
| Hoat dong toggle | isActive | LocaleSetting.isActive |
| dateFormatDropdown | dateFormat.pattern | LocaleDataDTO.dateFormat.pattern |
| decimalSepDropdown | decimalSeparator | LocaleDataDTO.decimalSeparator |
| thousandSepDropdown | thousandSeparator | LocaleDataDTO.thousandSeparator |
| currencySymbolInput | currencyFormat.symbol | LocaleDataDTO.currencyFormat.symbol |
| symbolPositionDropdown | currencyFormat.symbolPosition | LocaleDataDTO.currencyFormat.symbolPosition |
| decimalPlacesDropdown | currencyFormat.decimalPlaces | LocaleDataDTO.currencyFormat.decimalPlaces |
| Preview panel | computed | previewLocaleOutput(locale, sampleNumber, sampleDate) per domain §8 |

"""

new_content = content[:idx] + new_section + content[idx+3+next_idx:]
with open('.claude/screens/SYS/106/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(new_content)
print("SYS-106 §4.3 expanded DONE")
