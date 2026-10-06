# Domain — SYS-101

**Screen:** SYS-101 — Doanh nghiệp & chế độ BCTC
**Bounded Context:** Data Governance (Supporting — Transaction Script)
**Source:** TT 99/2025/TT-BTC · TT 200/2014/TT-BTC · TT 133/2016/TT-BTC

---

## Ubiquitous Language

| Term             | Definition | Source |
|------------------|------------|--------|
| `Company`        | Thực thể doanh nghiệp — chủ thể pháp lý duy nhất, biểu diễn trên BCTC | TT 99/2025 Điều 4 |
| `MaSoThue`       | Mã số thuế — định danh pháp lý 10 hoặc 13 chữ số do CQ thuế cấp | TT 99/2025 Điều 4 |
| `CheDoKeToan`    | Chế độ kế toán — thông tư quy định cách lập BCTC (TT 99/TT 200/TT 133) | TT 99/2025 Điều 5 |
| `LoaiHinhDN`     | Loại hình doanh nghiệp — phân loại pháp lý (TNHH/CTCP/DNNN…) | Nghị định 01/2021/NĐ-CP |
| `ThangBatDau`    | Tháng bắt đầu năm tài chính — xác định period spine cho mọi phân tích | SET-TS-02 |
| `MaNganhKtqd`    | Mã ngành kinh tế quốc dân — bộ 5 chữ số phân loại ngành VN | QĐ 27/2018/QĐ-TTg (issued 2018-07-06, effective 2018-08-20) · Công báo entry confirmed |

## Value Objects

### Company (Entity Root — Aggregate)
```
Company
├── legalName: Text(1–200)
├── taxId: Text(10|13)          // MST 10 hoặc 13 chữ số
├── registeredAddress: AddressVO
├── districtCity: Text(1–100)
├── industryCode: Text(5) | null  // VSICP 2018: QĐ 27/2018/QĐ-TTg (5-level, 734 cấp 5 codes)
├── entityType: LoaiHinhDN        // Enum §5.1
├── businessRegNumber: Text | null // ĐKKD
├── accountingRegime: CheDoKeToan  // Enum §5.2
├── fiscalYearStartMonth: Month(1–12)
├── listingDate: Date | null       // Công ty CK
├── kttEmail: Email | null
├── phone: Phone | null
├── legalRepresentative: Text | null
└── updatedAt: DateTime
```

### AddressVO (Value Object)
```
AddressVO
├── street: Text
├── district: Text
├── city: Text          // Mã QTP
└── country: Text = "VN"
```

### LoaiHinhDN (Enum)
```
TNHH_1TV      // Công ty TNHH 1 thành viên
TNHH_2TV_PLUS // Công ty TNHH 2 thành viên trở lên
CTCP           // Công ty cổ phần
DNNN           // Doanh nghiệp nhà nước
DNNN_1TV      // DN nhà nước 1 thành viên
HOP_TAC       // Hợp tác xã
TAM            // Doanh nghiệp tư nhân
KHAC           // Khác
```

### CheDoKeToan (Enum)
```
TT_99_2025   // TT 99/2025/TT-BTC — DN đại chúng từ 2025
TT_200_2014   // TT 200/2014/TT-BTC — DN đại chúng trước 2025
TT_133_2016   // TT 133/2016/TT-BTC — DN nhỏ, siêu nhỏ
```

## Business Rules

| Rule ID | Condition | Action | Rationale |
|---------|-----------|--------|-----------|
| BR-SYS101-01 | `MaSoThue` ≠ 10 or 13 digits | Reject save + error | TT 99/2025: MST phải đúng 10 hoặc 13 số |
| BR-SYS101-02 | `CheDoKeToan` thay đổi | Modal confirm → trigger DAT-002 remap | Đổi TT → mapping dòng BCTC khác |
| BR-SYS101-03 | `LoaiHinhDN` = CTCP AND `NgayNiemYet` = null | Warning badge | Công ty CK phải có ngày niêm yết |
| BR-SYS101-04 | Field pháp lý thay đổi | Audit log | Header BCTC thay đổi |

## Domain Events

| Event | Trigger | Payload |
|-------|---------|---------|
| `CompanySettingsUpdated` | PUT /settings/sys/company | `{ companyId, changedFields[], changedBy }` |
| `AccountingRegimeMigrated` | CheDoKeToan changed | `{ companyId, from, to }` |

## API Contract

- `GET /settings/sys/company` → `CompanySettings` DTO
- `PUT /settings/sys/company` → `CompanySettings` DTO → emits `CompanySettingsUpdated`

## Boundary

Company là **Singleton Entity** — chỉ có 1 Company trong hệ thống (single-tenant assumption). Không có CRUD list. Chỉ có Read + Update.

## Aggregate

```
Company (Aggregate Root)
  └─ Value Objects: AddressVO, LoaiHinhDN, CheDoKeToan
```

Company là aggregate root vì:
- Identity: duy nhất trong hệ thống (không cần ID tường minh)
- Invariant: BR-SYS101-01 (MST format)
- All mutations đi qua Company entity
