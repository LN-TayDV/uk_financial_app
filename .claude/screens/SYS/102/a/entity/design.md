# SYS-102 — Entity Design

**Screen:** Thuế suất mô hình (TNDN / VAT tham chiếu)
**Bounded Context:** Settings (Supporting — Generic)
**Spec:** `../SPEC.md` §5, §7

---

## Value Objects

### TaxRateVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| rate | number | required, 0..50 | Thuế suất TNDN (%) | UI number input |
| unit | string | fixed '%' | Đơn vị | UI |
| defaultRate | number | fixed 20 | Giá trị mặc định | WACC model |

**Invariant:** `rate >= 0 AND rate <= 50` (BR-SYS-102-01)

### VatMethodVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | VatMethodEnum | required | Phương pháp VAT | UI dropdown |

### VatPeriodVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | VatPeriodEnum | required | Kỳ kê khai VAT | UI dropdown |

### TaxModelSettings (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| settingsId | string | PK | Settings identity | system |
| taxRate | TaxRateVO | required, default 20 | Thuế suất TNDN | UI |
| vatMethod | VatMethodVO | nullable | PP VAT | UI dropdown |
| vatPeriod | VatPeriodVO | nullable | Kỳ kê khai VAT | UI dropdown |
| updatedAt | date | required | Last modified | system |
| updatedBy | string | required | Last modifier | system |

**Invariant:** `taxRate.rate` used in WACC: `Rd × (1 - T)` — must be accurate
**Invariant:** `vatMethod` and `vatPeriod` are meta-reference only (no calculation dependency)

---

## Enums

### VatMethodEnum

| Value | i18n | Description |
|---|---|---|
| DIRECT | Truc tiep | Phương pháp khấu trừ trực tiếp |
| INDIRECT | Gian tiep | Phương pháp khấu trừ gián tiếp |

### VatPeriodEnum

| Value | i18n | Description |
|---|---|---|
| MONTHLY | Hang thang | Kê khai hàng tháng |
| QUARTERLY | Hang quy | Kê khai hàng quý |

---

## DTOs (from SPEC.md §7)

### Result DTO

| DTO | Fields | Source |
|---|---|---|
| `TaxModelSettingsDTO` | taxRate, vatMethod, vatPeriod, updatedAt, updatedBy | GET /settings/sys/tax-model |

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `UpdateTaxModelSettingsDTO` | taxRate?, vatMethod?, vatPeriod? | PUT /settings/sys/tax-model |

---

## Downstream Consumers

| Screen | Usage | Formula Reference |
|---|---|---|
| CFN-001 (WACC tab) | Cost of debt: `Rd × (1 - T)` | TaxModelSettings.taxRate |
| CFN-101 (WACC) | WACC calculation | TaxModelSettings.taxRate |
| CFN-003 (NPV) | NPV discount factor | TaxModelSettings.taxRate |
| Tax domain | Metadata reference | TaxModelSettings.vatMethod, vatPeriod |

---

## Data Source

- **Tax rate:** used in WACC formula — feeds into `(1 − T)` in cost of debt
- **VAT fields:** meta-reference only, no calculation dependency
- **BC Reference:** BC-1 (WACC / Cost of Capital)
- **Default:** 20% (standard Vietnamese CIT rate)
