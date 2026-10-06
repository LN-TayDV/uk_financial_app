# CAS-003 — Entity Design

> ⚠️ CORRECTION 2026-10-06: Previous "VAS 03 (TT200/99)" was WRONG throughout.
> - VAS 03 = Tài sản cố định hữu hình (QĐ 149/2001) — NOT cash flow
> - TT200/99 does not exist (no such circular)
> - Cash flow statement standard = VAS 24 (QĐ 100/2005/QĐ-BTC)
> - Accounting guidance: TT 133/2016/TT-BTC (active) or TT 200/2014/TT-BTC (superseded)

**Screen:** Báo cáo Lưu chuyển Tiền tệ (B03)
**Bounded Context:** Cash Flow (CF) — BC-14 (Portfolio NAV / Liquidity)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: B03Report (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Report identity | system |
| periodId | string | required, FK | Kỳ báo cáo (KyBaoCao) | BCTC import |
| method | PhuongPhap | required | TT (Trực tiếp) / GT (Gián tiếp) | user/input |
| accountingStandard | CheDoKeToan | required | VAS 24 (QĐ 100/2005/QĐ-BTC) | SET-SYS-01 |
| companyHeader | CompanyHeader | required | Tên DN, MST, địa chỉ | SET-SYS-01 |
| cashBeginning | MonetaryAmount | required | Tiền đầu kỳ (111+112) | B01 lines |
| cashEnding | MonetaryAmount | required | Tiền cuối kỳ (111+112) | B01 lines |
| cashEndingCertified | boolean | default false | Đã đối chiếu CF-01? | UC-CF-033 |
| sourceData | string | required | IMPORT / GENERATED | DATA-02 / compute |

**Invariant:** `cashEnding(B03) = cashEnding(CF-01, same period)` — cross-check validation.

---

## Entity: B03Row

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Row identity | system |
| reportId | UUID | FK, required | Parent B03Report | FK |
| group | B03Group | required | I / II / III | VAS 24 |
| code | string | required | Mã dòng B03 (VD: "01", "02") | VAS 24 |
| label | string | required | Nhãn tiếng Việt | VAS 24 |
| currentYear | MonetaryAmount | nullable | Giá trị năm nay | BCTC |
| priorYear | MonetaryAmount | nullable | Giá trị năm trước | BCTC |
| isTotal | boolean | default false | Là dòng tổng cộng? | VAS 24 |
| displayOrder | integer | required | Thứ tự hiển thị | VAS 24 |

---

## Entity: B03FiveYearMatrix (View Model)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| anchorYear | integer | required | Năm của KyBaoCao (anchor) | SPEC §5 |
| years | integer[] | size=5 | [anchor-4, ..., anchor] | UC-CF-031 |
| rows | B03RowDTO[] | per group | B03 rows × 5 năm | UC-CF-031 |
| cashEndingSeries | CashEndingSeries[] | 5 items | TienCuoiKy theo 5 năm | UC-CF-031 |

---

## Value Objects

### KyBaoCao

| Field | Type | Description |
|---|---|---|
| periodId | string | VD: "2026-Q2", "2025" |
| grain | enum | Q / Y |
| label | string | Nhãn hiển thị |

### PhuongPhap

| Field | Type | Description |
|---|---|---|
| value | enum | TT / GT |
| label | string | Trực tiếp / Gián tiếp |

### CheDoKeToan

| Field | Type | Description |
|---|---|---|
| value | string | TT133_2016 / TT200_2014 |
| label | string | Nhãn |

### DongTienKD (Nhóm I)

| Field | Type | Description |
|---|---|---|
| label | string | "Dòng tiền từ hoạt động kinh doanh" |
| rows | B03Row[] | Các dòng thuộc Nhóm I |
| total | MonetaryAmount | Tổng Nhóm I |

### DT (Nhóm II)

| Field | Type | Description |
|---|---|---|
| label | string | "Dòng tiền từ hoạt động đầu tư" |
| rows | B03Row[] | Các dòng thuộc Nhóm II |
| total | MonetaryAmount | Tổng Nhóm II |

### TC (Nhóm III)

| Field | Type | Description |
|---|---|---|
| label | string | "Dòng tiền từ hoạt động tài chính" |
| rows | B03Row[] | Các dòng thuộc Nhóm III |
| total | MonetaryAmount | Tổng Nhóm III |

### TienDauKy

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | Số dư 111+112 đầu kỳ |
| sourceAccount | string | "111" / "112" |

### TienCuoiKy

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | Số dư 111+112 cuối kỳ |
| sourceAccount | string | "111" / "112" |
| crossCheckStatus | enum | MATCHED / MISMATCHED / PENDING |

### ViewMode

| Field | Type | Description |
|---|---|---|
| value | enum | RANGE_5Y / FILING_2COL |
| label | string | Nhãn chế độ |

### DongTienThuan

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | I + II + III |
| formula | string | I + II + III |

### MucLoiNhuanKeToan

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | LNST từ B02 |
| source | string | B02 |

---

## Enums

### B03Group

| Value | i18n | Description |
|---|---|---|
| I | Nhom I | Dòng tiền từ hoạt động kinh doanh |
| II | Nhom II | Dòng tiền từ hoạt động đầu tư |
| III | Nhom III | Dòng tiền từ hoạt động tài chính |

### PhuongPhapEnum

| Value | i18n | Description |
|---|---|---|
| TT | Truc tiep | Phương pháp trực tiếp |
| GT | Gian tiep | Phương pháp gián tiếp |

### ViewModeEnum

| Value | i18n | Description |
|---|---|---|
| RANGE_5Y | Range 5 nam | 5 cột năm — default khi mở màn |
| FILING_2COL | 2 cot | Năm nay \| Năm trước — cho PDF nộp |

### CheDoKeToanEnum

| Value | i18n | Description |
|---|---|---|
| TT200_2014 | TT 200/2014 | Thông tư 200/2014/TT-BTC (superseded) |
| TT133_2016 | TT 133 | Thông tư 133/2016/TT-BTC (active) |

---

## Relationships

```
B03Report (aggregate root)
  1──n B03Row
  ├── B03FiveYearMatrix (view model, aggregates multiple B03Report)
  ├── PhuongPhap (enum)
  ├── CheDoKeToan (enum)
  ├── ViewMode (enum)
  ├── TienDauKy (value object)
  ├── TienCuoiKy (value object)
  └── DongTienThuan (computed VO)
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `B03Query` | periodId, method | GET /cf/b03 — FILING_2COL |
| `B03RangeQuery` | toYear, years=5, method | GET /cf/b03/range — 5Y matrix |
| `B03ExportQuery` | periodId | GET /cf/b03/export/pdf |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `B03FilingDTO` | periodId, method, accountingStandard, header, rows[], cashBeginning, cashEnding, priorYear | B03Report |
| `B03RowDTO` | group, code, label, currentYear, priorYear, isTotal | B03Row |
| `B03RangeDTO` | anchorYear, years[], rows[] | B03FiveYearMatrix |
| `B03GenerateResult` | rows[], cashBeginning, cashEnding | Computed GT method |
| `CrossCheckResult` | b03Ending, cf01Ending, delta, status | UC-CF-033 |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `B03GenerateCommand` | periodId, method | POST /cf/b03/generate |
| `B03ImportCommand` | periodId, rows[], source | Import from DATA-02 |

---

## Data Source

- **DATA-02**: B03 import từ BCTC (ưu tiên cao nhất)
- **DATA-06**: Bulk B03 cho dải 5 năm
- **B01**: TienDauKy, TienCuoiKy (111+112)
- **SET-SYS-01**: CompanyHeader (tên DN, MST, địa chỉ)
- **CF-01**: Cross-check TienCuoiKy vs SoDuHienTai
- **BC Reference:** BC-14 (Cash Flow Statement — VAS 24 (QĐ 100/2005/QĐ-BTC) standard format)
