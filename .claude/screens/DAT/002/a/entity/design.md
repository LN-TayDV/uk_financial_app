# DAT-002 — Entity Design

**Screen:** Bộ BCTC (B01 / B02 / B03)
**Bounded Context:** N/A (Data Management — Financial Statement sub-domain)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: BCTC (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Identity BCTC | system |
| periodId | string | PK part, required | Kỳ báo cáo | user selection |
| accountingStandard | AccountingStandard | required | TT99 / TT200 / TT133 | SET-SYS-01 |
| items | BCTCItem[] | required, min 20 | Danh sách chỉ tiêu | import |
| version | string | auto, required | v1, v2, v3... | system |
| status | CertificationStatus | required | DRAFT / CERTIFIED | GOV-001 |
| hash | string | auto | SHA-256(data payload) | system |
| createdAt | datetime | auto | Thời điểm import | system |
| createdBy | string | auto | Người import | system |

**Invariant:** items must include all mandatory fields for at least one active pack (Dupont or ZScore)

---

## Entity: BCTCItem (Entity, owned by BCTC)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| maChiTieu | string | PK, required | DT, LNST, EBIT, TS... | domain |
| nhanVN | string | required | Nhãn tiếng Việt | domain |
| giaTri | number | optional | Giá trị chỉ tiêu | import |
| donVi | string | required, default VND | đ / lần / % | domain |
| packBatBuoc | string[] | required | Pack cần chỉ tiêu này | domain |
| nguonCotFile | string | optional | Tên cột trong file import | import |
| loiValidate | string | optional | Mã lỗi V-BCTC-* | validation |
| deltaKyTruoc | number | computed, optional | Δ% kỳ trước | UC-DAT-023 |

---

## Value Objects

### KyBaoCao

| Field | Type | Description |
|---|---|---|
| periodId | string | VD: "2026-Q2" |
| label | string | VD: "Q2/2026" |
| grain | string | Q / M / Y |

### CheDoKeToan

| Field | Type | Description |
|---|---|---|
| standard | string | TT99 / TT200 / TT133 |
| mappingFile | string | Tên file mapping TT→internal codes |

### DeltaKyTruoc

| Field | Type | Description |
|---|---|---|
| pctChange | number | (GiaTri_hien_tai - GiaTri_ky_truoc) / |GiaTri_ky_truoc| × 100% |
| direction | string | up / down / flat |

### LoiValidate

| Field | Type | Description |
|---|---|---|
| code | string | V-BCTC-01 / V-BCTC-02 / V-BCTC-03 |
| row | number | Dòng lỗi |
| message | string | Mô tả lỗi |

---

## Enums

### AccountingStandard

| Value | i18n | Description |
|---|---|---|
| TT99 | TT99/2025 | Thông tư 99/2025 |
| TT200 | TT200/2014 | Thông tư 200/2014 |
| TT133 | TT133/2016 | Thông tư 133/2016 |

### CertificationStatus

| Value | i18n | Description |
|---|---|---|
| DRAFT | Nháp | Chưa chốt, cho phép sửa |
| CERTIFIED | Đã chốt | Đã CERT qua GOV-001, không sửa được |

---

## Relationships

```
BCTC (aggregate root)
  1──n BCTCItem
  ├── KyBaoCao (value object)
  ├── CheDoKeToan (value object)
  ├── DeltaKyTruoc (value object, per item)
  ├── LoiValidate (value object, per item)
  ├── AccountingStandard (enum)
  └── CertificationStatus (enum)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `BCTCQuery` | periodId | GET /data/bctc/{periodId} |
| `CompareQuery` | periodId, prevPeriodId | GET /data/bctc/{periodId}/compare |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `BCTCDTO` | periodId, accountingStandard, items[], version, status, hash | BCTC entity |
| `BCTCItemDTO` | maChiTieu, nhanVN, giaTri, donVi, packBatBuoc, nguonCotFile, loiValidate?, deltaKyTruoc? | BCTCItem |
| `BCTCVersionDTO[]` | version, hash, createdAt, createdBy | BCTC versions |
| `CompareDTO` | periodId, prevPeriodId, items[] with deltaKyTruoc | BCTC comparison |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ImportBCTCCommand` | fileContent, fileType | POST /data/bctc/import |
| `BCTCImportResult` | success, rowCount, errors[] | Import result |
| `PublishDraftCommand` | periodId | POST /data/bctc/{periodId}/publish-draft |

---

## Data Source

- **BCTC file import**: JSON/Excel matching IMPORT-SCHEMAS §2 schema
- **Mapping**: CheDoKeToan from SET-SYS-01 defines maChiTieu ↔ TT line codes
- **DeltaKyTruoc**: computed by comparing current period with same-grain previous period
- **BC Reference:** BC-3 (all financial KPIs sourced from BCTC)
