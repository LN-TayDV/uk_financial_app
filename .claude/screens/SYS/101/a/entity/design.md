# SYS-101 — Entity Design

**Screen:** SYS-101 — Cấu hình doanh nghiệp (entry point của nhóm SYS)
**Bounded Context:** SYS — System Configuration (shared platform)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.core/fixtures/api_registry/sys-enterprise-profile.json`

---

## Value Objects

### EnterpriseProfileVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| name | string | required, 1–200 ký tự (BR-SYS101-04) | Tên pháp lý | `enterprise.name` |
| taxId | string | required, `/^\d{10}$/` hoặc `/^\d{13}$/` (BR-SYS101-01) | Mã số thuế | `enterprise.taxId` |
| address | string | — | Địa chỉ trụ sở | `enterprise.address` |
| industryCode | string | optional, 4 hoặc 5 chữ số nếu có (BR-SYS101-06) | Mã ngành VSICP | `enterprise.industryCode` |
| industryLabel | string | — | Tên ngành | `enterprise.industryLabel` |
| entityType | string | contract chỉ hiểu `'SME'` (GAP-04) | Loại hình DN | `enterprise.entityType` |
| bctcCircular | string | `'TT99' \| 'TT200' \| 'TT133'`, đổi phải xác nhận (BR-SYS101-02) | Thông tư BCTC | `enterprise.bctcCircular` |
| fiscalYearStartMonth | number | integer 1–12 (BR-SYS101-07) | Tháng bắt đầu năm tài chính | `enterprise.fiscalYearStartMonth` |

### StatusTileVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| key | string | `'C2'…'C6'` | Capability | system |
| capability | string | required | Mã capability | system |
| label | string | required | Nhãn hiển thị | i18n |
| value | string | required | Giá trị hiện hành | derived từ contract |
| detail | string | — | Diễn giải (ví dụ `1−T = 0.80`) | derived |
| targetScreen | string \| null | `SYS-102`…`SYS-106` | Cross-link | system |
| unavailable | boolean | — | Nguồn dữ liệu không tải được | derived |

### Trường **không có trong contract** (DOMAIN_GAP-03)

`businessLicenseNo`, `legalRepresentative`, `email`, `phone`, `listingDate`, `districtCity`,
`updatedAt`, `updatedBy` → **không có trong `sys-enterprise-profile.json`** → không đưa vào form MVP.

---

## Entity (Aggregate Root)

### CompanyProfile

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| profileId | string | PK, cố định `'default'` | Định danh singleton | system |
| name | string | required, 1–200 | Tên pháp lý | contract |
| taxId | string | 10/13 chữ số | Mã số thuế | contract |
| address | string | — | Địa chỉ trụ sở | contract |
| industryCode | string | 4 hoặc 5 chữ số nếu có | Mã ngành | contract |
| industryLabel | string | — | Tên ngành | contract |
| entityType | string | `'SME'` (contract) | Loại hình DN | contract |
| bctcCircular | string | TT99/TT200/TT133 | Chế độ BCTC | contract |
| fiscalYearStartMonth | number | 1–12 | Tháng bắt đầu FY | contract |
| updatedAt | string | read-only | Thời điểm sửa | system (chưa có trong contract) |
| updatedBy | string | read-only | Người sửa | system (chưa có trong contract) |

**Invariants**
- `taxId` ∈ {10 chữ số, 13 chữ số} — BR-SYS101-01.
- `name` khác rỗng và ≤ 200 ký tự — BR-SYS101-04.
- `bctcCircular` chỉ đổi được qua `applyCircularRegime()` sau khi người dùng xác nhận — BR-SYS101-02.
- `industryCode` rỗng hoặc đúng 4 hoặc 5 chữ số — BR-SYS101-06.
- `fiscalYearStartMonth` ∈ [1, 12] — BR-SYS101-07.

---

## DTOs (SPEC §7 — contract thật)

### Response DTO

| DTO | Fields | Source |
|---|---|---|
| `EnterpriseProfileResponse` | sourceClass, source, how, enterprise{...}, quality, links | `GET /api/v1/sys/enterprise` |

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `EnterpriseProfileUpdateRequest` | enterprise{name, taxId, address, industryCode, industryLabel, entityType, bctcCircular, fiscalYearStartMonth} | `PUT /api/v1/sys/enterprise` |

> ⚠ `PUT` là fixture passthrough (overlay in-memory, không persist, không validate) — GAP-01.

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|---|---|---|
| `ERROR` (load) | "Đã xảy ra lỗi. [Thử lại]" | `GET` thất bại |
| `ERROR` (save) | "Không lưu được cấu hình doanh nghiệp." | `PUT` thất bại |
| validation tên | "Tên pháp lý là bắt buộc, tối đa 200 ký tự." | BR-SYS101-04 |
| validation MST | "Mã số thuế phải có 10 hoặc 13 chữ số." | BR-SYS101-01 |
| validation ngành | "Mã ngành VSICP phải có 4 hoặc 5 chữ số." | BR-SYS101-06 |
| validation tháng | "Tháng bắt đầu năm tài chính phải từ 1 đến 12." | BR-SYS101-07 |
| tile unavailable | "Không tải được" | Nguồn C2–C6 lỗi → tile cục bộ, không chặn form |

---

## Data Source

- **Hồ sơ DN:** `GET /api/v1/sys/enterprise` → `enterprise{}`.
- **Status strip:** 5 nguồn — `sys-tax-params`, `sys-rbac`, `sys-period`, `sys-locale`, `sys-coa-defaults`.
- **BC Reference:** BC-1 (Data Sources).
- **Consumed by:** CFN-101 (CIT → WACC), CAS-101/001 (TK thanh khoản), TSX-102 (period spine),
  mọi màn insight (locale/date/number format).
