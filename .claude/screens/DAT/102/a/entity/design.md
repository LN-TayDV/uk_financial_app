# DAT-102 — Entity Design

**Screen:** Mapping chỉ tiêu & quy tắc validate
**Bounded Context:** N/A (Data Management — Data Mapping sub-domain)
**Spec:** `../SPEC.md` §5 · Domain: `../domain/design.md`

---

## Entity: BCTCMapping (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| mappingId | UUID | PK, auto | Identity mapping | system |
| thongTu | ThongTu | PK part, required | TT99 / TT200 / TT133 | SET-SYS-01 |
| status | MappingStatus | required | ACTIVE / DRAFT / DEPRECATED | domain |
| updatedAt | datetime | auto | Thời điểm cập nhật | system |
| updatedBy | string | auto | Người cập nhật | system |

---

## Entity: MappingRow (Entity, owned by BCTCMapping)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Identity row | system |
| mappingId | UUID | FK, required | Parent mapping | BCTCMapping |
| maNoiBo | string | required, unique per thongTu | Mã nội bộ (DT, LNST...) | domain |
| cotFile | string | required | Cột trong file Excel | user |
| maDongTT | string | optional | Mã dòng theo thông tư | domain |
| nhanVN | string | required | Nhãn tiếng Việt | domain |
| packBatBuoc | string[] | optional | Pack cần chỉ tiêu này | domain |
| choPhepTinhWCTuCA_CL | boolean | optional | Tính WC từ CA−CL nếu thiếu | user |

---

## Entity: PackFieldRule (Entity)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Identity rule | system |
| thongTu | ThongTu | required | Thông tư áp dụng | domain |
| packId | string | required | Dupont / ZScore / CF... | domain |
| maChiTieu | string | required | Mã chỉ tiêu | domain |
| batBuoc | boolean | required | Bắt buộc cho pack? | domain |
| kieuDuLieu | ValidationRule[] | required | Loại validation | domain |

---

## Value Objects

### ValidationRule

| Field | Type | Description |
|---|---|---|
| rule | string | REQUIRED / TYPE_NUMBER / NON_NEGATIVE / SUM_MATCH / DATE_ISO / ENUM_VALUE / POSITIVE_ONLY |
| label | string | Nhãn VN |

---

## Enums

### ThongTu

| Value | i18n | Description |
|---|---|---|
| TT99 | TT99/2025 | Thông tư 99/2025 |
| TT200 | TT200/2014 | Thông tư 200/2014 |
| TT133 | TT133/2016 | Thông tư 133/2016 |

### MappingStatus

| Value | i18n | Description |
|---|---|---|
| DRAFT | Nháp | Chưa active |
| ACTIVE | Hoạt động | Đang dùng |
| DEPRECATED | Không dùng | Đã thay thế |

### ValidationRule

| Value | i18n | Description |
|---|---|---|
| REQUIRED | Bắt buộc | Giá trị không được trống |
| TYPE_NUMBER | Kiểu số | Phải parse được number |
| NON_NEGATIVE | Không âm | Giá trị >= 0 |
| SUM_MATCH | Cân đối | Tổng tài sản = Tổng nguồn vốn |
| DATE_ISO | Ngày ISO | Format ngày hợp lệ |
| ENUM_VALUE | Giá trị enum | Nằm trong danh sách cho phép |
| POSITIVE_ONLY | Chỉ dương | Giá trị > 0 |

---

## Relationships

```
BCTCMapping (aggregate root)
  1──n MappingRow
       └── ValidationRule[] (value objects)
  ├── ThongTu (enum — part of aggregate identity)
  └── MappingStatus (enum)

PackFieldRule (standalone entity — referenced by mapping)
  └── ThongTu (enum)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `MappingQuery` | regime (thongTu) | GET /data/bctc/mapping |
| `PackRulesQuery` | — | GET /settings/data/pack-rules |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `MappingRowDTO` | maNoiBo, cotFile, maDongTT, nhanVN, packBatBuoc[], choPhepTinhWCTuCA_CL, status | MappingRow |
| `PackFieldRulesDTO` | thongTu, rules[] by pack | PackFieldRule[] |
| `ValidationResultDTO` | valid, rowCount, errors[], rules | validation result |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `UpdateMappingRequest` | rows[] | PUT /data/bctc/mapping |
| `ValidationRequest` | fileContent, thongTu | POST /data/bctc/validate |

---

## Data Source

- **Mapping rules**: stored per thongTu; consumed by DAT-002 import validation
- **Pack field rules**: from PackFieldRule entity, mirrors ma trận DATA-01 §2
- **BC Reference:** BC-1 (Data Sources), BC-5 (Performance KPIs)
