# SYS-107 — Domain Design

**Screen:** SYS-107 — Ngôn ngữ & định dạng
**Bounded Context:** Settings (Supporting — Generic)
**Damodaran Refs:** BC-1 (System Setup)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `NgonNgu` | Locale language: vi-VN (MVP lock) |
| `DinhDangNgay` | Date format: dd/MM/yyyy (MVP lock) |
| `DinhDangTien` | Currency format: #.### ₫ (MVP lock) |
| `DonViTienMacDinh` | VND / USD |

> MVP lock: chỉ cho đổi `DonViTienMacDinh`. Ngôn ngữ và format là read-only.

### UC-SYS-006: View/Edit Locale Settings
**Actor:** QTV
**Flow:** Load settings → render form → save (chỉ `defaultCurrency` editable)

## Side Effect
Thay đổi locale → update global state → tất cả display + PDF export dùng format mới.

## API Contract

```typescript
enum NgonNgu {
  ViVN = 1,    // Tiếng Việt (MVP only)
}

enum DinhDangNgay {
  ddMMyyyy = 1,    // MVP only
}

enum DinhDangTien {
  VND_DotHash = 1,  // #.### ₫ (MVP only)
}

enum Currency {
  VND = 1,
  USD = 2,
}

interface LocaleSettingsDTO {
  language: NgonNgu;
  dateFormat: DinhDangNgay;
  currencyFormat: DinhDangTien;
  defaultCurrency: Currency;
  updatedAt: string;
}

interface UpdateLocaleSettingsDTO {
  defaultCurrency?: Currency;  // chỉ field này editable MVP
}
```

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/settings/sys/locale` | `LocaleSettingsDTO` |
| PUT | `/settings/sys/locale` | `UpdateLocaleSettingsDTO` → `LocaleSettingsDTO` |