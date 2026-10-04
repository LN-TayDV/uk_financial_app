# SYS-102 — Domain Design

**Screen:** SYS-102 — Thuế suất mô hình (TNDN / VAT tham chiếu)
**Bounded Context:** Settings (Supporting — Generic)
**Damodaran Refs:** BC-12 (Tax / Cost of Capital)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `ThueSuatTNDN` | Thuế TNDN (%) cho WACC `(1−T)` và NPV |
| `PhuongPhapVAT` | Phương pháp VAT tham chiếu: DIRECT / INDIRECT |
| `KyKeKhaiVAT` | Kỳ kê khai VAT: MONTHLY / QUARTERLY |

### UC-SYS-001: View/Edit Tax Model Settings
**Actor:** KTT, QTV
**Flow:** Load settings → render form → validate range → save

## Business Rules

| Rule | Constraint | BC |
|------|-----------|-----|
| BR-SYS-102-01 | Thuế TNDN 0–50% | BC-12 |
| BR-SYS-102-02 | Default 20% nếu chưa lưu | BC-12 |

## API Contract

```typescript
enum PhuongPhapVAT {
  Direct = 1,    // Trực tiếp
  Indirect = 2,  // Gián tiếp (khấu trừ)
}

enum KyKeKhaiVAT {
  Monthly = 1,
  Quarterly = 2,
}

interface TaxModelSettingsDTO {
  taxRate: number;          // 0–50 (%)
  vatMethod: PhuongPhapVAT;
  vatPeriod: KyKeKhaiVAT;
  updatedAt: string;
  updatedBy: string;
}

interface UpdateTaxModelSettingsDTO {
  taxRate?: number;
  vatMethod?: PhuongPhapVAT;
  vatPeriod?: KyKeKhaiVAT;
}
```

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/settings/sys/tax-model` | `TaxModelSettingsDTO` |
| PUT | `/settings/sys/tax-model` | `UpdateTaxModelSettingsDTO` → `TaxModelSettingsDTO` |