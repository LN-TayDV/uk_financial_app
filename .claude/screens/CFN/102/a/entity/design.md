# CFN-102 — Entity Design

**Screen:** Cam kết Tín dụng (Covenant)
**Bounded Context:** CFO Analytics — BC-3 (FCFF/EVA) + BC-6 (Solvency)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: Covenant (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| covenantId | UUID | PK, auto | Covenant identity | system |
| organizationId | UUID | required, FK | Tổ chức | system |
| tenNganHangVay | string | required | Ngân hàng cho vay | user input |
| icrToiThieu | number | > 0 | ICR minimum threshold (lần) | user input |
| noTrenEbitdaToiDa | number | > 0 | Nợ/EBITDA maximum threshold (lần) | user input |
| heSoThanhToanToiThieu | number | > 0 | Current ratio minimum threshold (lần) | user input |
| nguongCanhBao | Percentage | 50-100% | % headroom còn lại trước alert | user input |
| active | boolean | default true | Covenant có hiệu lực? | user input |
| createdAt | datetime | required | Ngày tạo | system |
| updatedAt | datetime | required | Ngày cập nhật | system |
| createdBy | UUID | required | Actor | system |

**Invariant:** One active covenant per bank per organization. `nguongCanhBao` default 90%.

---

## Entity: CovenantHeadroom (View Model — recomputed per period)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Headroom identity | system |
| covenantId | UUID | FK, required | Parent Covenant | FK |
| periodId | string | required | Kỳ tính headroom | UC-CFO-122 |
| icrActual | number | nullable | ICR thực tế kỳ này | B03 + B02 |
| icrHeadroomPct | number | computed | % còn tới ngưỡng ICR | UC-CFO-122 |
| icrStatus | CovenantStatus | computed | OK / WARNING / BREACH | UC-CFO-122 |
| debtEbitdaActual | number | nullable | Debt/EBITDA thực tế | B02 |
| debtEbitdaHeadroomPct | number | computed | % còn tới ngưỡng Debt/EBITDA | UC-CFO-122 |
| debtEbitdaStatus | CovenantStatus | computed | OK / WARNING / BREACH | UC-CFO-122 |
| currentRatioActual | number | nullable | Current ratio thực tế | B01 |
| currentRatioHeadroomPct | number | computed | % còn tới ngưỡng CR | UC-CFO-122 |
| currentRatioStatus | CovenantStatus | computed | OK / WARNING / BREACH | UC-CFO-122 |

---

## Value Objects

### TenNganHangVay

| Field | Type | Description |
|---|---|---|
| value | string | Tên ngân hàng cho vay |
| uniquenessScope | string | Per active covenant per organization |

### ICRToiThieu

| Field | Type | Description |
|---|---|---|
| value | number | Interest Coverage Ratio minimum (lần) |
| label | string | "ICR tối thiểu" |
| example | string | VD: ≥ 2.0 lần |
| usage | string | CFN-002 tab headroom |

### NoTrenEBITDAToiDa

| Field | Type | Description |
|---|---|---|
| value | number | Net Debt / EBITDA maximum (lần) |
| label | string | "Nợ/EBITDA tối đa" |
| example | string | VD: ≤ 3.5 lần |
| usage | string | CFN-002 tab headroom |

### HeSoThanhToanToiThieu

| Field | Type | Description |
|---|---|---|
| value | number | Current ratio minimum (lần) |
| label | string | "Hệ số thanh toán tối thiểu" |
| example | string | VD: ≥ 1.2 lần |

### NguongCanhBao

| Field | Type | Description |
|---|---|---|
| value | Percentage | 50-100% (default 90%) |
| label | string | "Ngưỡng cảnh báo" |
| logic | string | Nếu HeadroomPct < (100% - NguongCanhBao) → WARNING |

### HeadroomPct

| Field | Type | Description |
|---|---|---|
| icr | number | (ICR_actual - ICRToiThieu) / ICRToiThieu × 100% |
| debtEbitda | number | (DebtEBITDA_actual - NoTrenEBITDAToiDa) / NoTrenEBITDAToiDa × 100% |
| currentRatio | number | (CR_actual - HeSoThanhToanToiThieu) / HeSoThanhToanToiThieu × 100% |

### covenantId

| Field | Type | Description |
|---|---|---|
| id | UUID | Internal covenant identifier |

---

## Enums

### CovenantStatusEnum

| Value | i18n | Color | Condition |
|---|---|---|---|
| OK | Tot | xanh | HeadroomPct >= NguongCanhBao |
| WARNING | Canh bao | vang | 0 < HeadroomPct < NguongCanhBao |
| BREACH | Vi pham | do | actual < threshold |

---

## Relationships

```
Covenant (aggregate root)
  1──n CovenantHeadroom (view model, recomputed per period)
  ├── ICRToiThieu, NoTrenEBITDAToiDa, HeSoThanhToanToiThieu, NguongCanhBao (value objects)
  ├── HeadroomPct (computed VO)
  ├── TenNganHangVay (value object)
  └── Triggers → CovenantCreated/Updated/Deleted event → HOME (badge), CFN-002 (headroom tab)
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `CovenantQuery` | organizationId | GET /settings/cfo/covenants |
| `HeadroomQuery` | periodId, organizationId | GET /analytics/covenant/headroom |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `CovenantDTO` | covenantId, tenNganHangVay, icrToiThieu, noTrenEbitdaToiDa, heSoThanhToanToiThieu, nguongCanhBao, active, createdAt, updatedAt | Covenant |
| `CovenantListDTO` | CovenantDTO[] | GET /settings/cfo/covenants |
| `CovenantHeadroomDTO` | covenantId, tenNganHangVay, metricName, actual, threshold, headroomPct, status | CovenantHeadroom |
| `HeadroomResultDTO` | periodId, covenants[] ( CovenantHeadroomDTO[] ) | GET /analytics/covenant/headroom |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `CreateCovenantCommand` | tenNganHangVay, icrToiThieu, noTrenEbitdaToiDa, heSoThanhToanToiThieu, nguongCanhBao | POST /settings/cfo/covenants |
| `UpdateCovenantCommand` | covenantId, tenNganHangVay, icrToiThieu, noTrenEbitdaToiDa, heSoThanhToanToiThieu, nguongCanhBao, active | PUT /settings/cfo/covenants |
| `DeleteCovenantCommand` | covenantId | DELETE /settings/cfo/covenants/{id} |

---

## Data Source

- **User input**: All Covenant fields (from loan contract)
- **B01 BCTC**: Current ratio actual (Tài sản lưu động / Nợ ngắn hạn)
- **B02 BCTC**: EBIT, Interest expense → ICR; Revenue, EBITDA → Debt/EBITDA
- **B03 BCTC**: Interest expense → ICR (#128)
- **Consumers**: HOME (covenant widget), CFN-002 (headroom tab)
- **BC Reference:** BC-3 (#128 ICR) + BC-6 (#397 Debt/EBITDA, #399 DSCR covenant thresholds)
