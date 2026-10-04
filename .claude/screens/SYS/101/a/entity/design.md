# Entity — SYS-101

**Screen:** SYS-101 — Doanh nghiệp & chế độ BCTC
**Bounded Context:** Data Governance (Supporting — Transaction Script)

---

## Entity List

| Entity | Type | Fields | Notes |
|--------|------|--------|-------|
| `Company` | Entity (Aggregate Root) | 13 fields | Singleton — single-tenant |
| `AddressVO` | Value Object | 4 fields | Immutable, embedded in Company |
| `LoaiHinhDN` | Enum | 8 values | TNHH/CTCP/DNNN/HOP TAC/TAM/KHAC |
| `CheDoKeToan` | Enum | 3 values | TT 99/TT 200/TT 133 |
| `Month` | Value Object | 1–12 | Fiscal year start constraint |

## Entity Detail

### Company (Aggregate Root)

```typescript
interface Company {
    // Identity — singleton, no explicit ID needed
    // All fields below are the identity attributes

    // Section 1: Thông tin pháp lý
    tenDoanhNghiep: string;       // Legal name, 1–200 chars
    maSoThue: string;             // 10 or 13 digits
    diaChiTruSo: string;          // Full address text
    quanThanhPho: string;          // District/City string
    maNganhKtqd: string | null;  // VSICP 2018, 5 digits (P1)
    loaiHinhDN: LoaiHinhDN;     // Enum §5.1
    soDkkd: string | null;       // Business registration number

    // Section 2: Thông tư BCTC
    cheDoKeToan: CheDoKeToan;    // Enum §5.2
    thangBatDau: number;         // 1–12
    ngayNiemYet: string | null;  // ISO date, for listed companies

    // Section 3: Liên hệ
    emailKtt: string | null;
    dienThoai: string | null;
    daiDienPhapLuat: string | null;

    // Audit
    updatedAt: string;           // ISO datetime
    updatedBy: string;           // User ID
}
```

## Relationships

```
Company (Aggregate Root)
  └─ References: LoaiHinhDN (enum), CheDoKeToan (enum)
  └─ Embeds: AddressVO (value object)
  └─ Consumed by: DAT-002 (BCTC import mapping)
  └─ Consumed by: SYS-105 (period spine)
  └─ Consumed by: CFN-001 (Dupont, Z-Score — for entity name in header)
  └─ Consumed by: CAS-003 (B03 cash flow statement header)
  └─ Consumed by: HOM-001 (company VM in decision hub)
  └─ Consumed by: All PDF export templates (report headers)
```

## Validation

| Field | Rule | Error Message |
|-------|------|---------------|
| `tenDoanhNghiep` | required, 1–200 chars | "Tên doanh nghiệp bắt buộc." |
| `maSoThue` | required, regex `^\d{10}$` or `^\d{13}$` | "MST phải là 10 hoặc 13 chữ số." |
| `diaChiTruSo` | required, 1–500 chars | "Địa chỉ bắt buộc." |
| `loaiHinhDN` | required, enum value | "Loại hình doanh nghiệp bắt buộc." |
| `cheDoKeToan` | required, enum value | "Thông tư bắt buộc." |
| `thangBatDau` | required, 1–12 | "Tháng bắt đầu năm tài chính bắt buộc." |
| `emailKtt` | optional, email format | "Email không đúng định dạng." |

## Lifecycle

- **Create:** One-time setup during deployment (SYS-07 wizard step 2)
- **Update:** QTV/KTT only — changes audit-logged
- **No Delete:** Company is never deleted (referenced by all reports)

## Invariants

1. Only one Company entity exists in the system (singleton)
2. `maSoThue` must be unique (enforced by CQ thuế)
3. `cheDoKeToan` change triggers `AccountingRegimeMigrated` event
