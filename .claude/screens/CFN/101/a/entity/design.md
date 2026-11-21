# CFN-101 — Entity Design

**Screen:** Tham số WACC & CAPM
**Bounded Context:** CFO Analytics — BC-3 (FCFF/EVA)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: WACCParameters (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Parameters identity | system |
| organizationId | UUID | required, FK | Tổ chức | system |
| laiSuatPhiRuiRo | Percentage | 0-30% | Rf — Lãi suất phi rủi ro | user input |
| phanBuRuiRo | Percentage | 0-20% | Rm-Rf — Phần bù rủi ro thị trường | user input |
| beta | number | 0-5 | Systematic risk | user input |
| tyLeNoVCSH | Percentage | 0-80% | D/V — Nợ/(nợ+VCSH) | user input |
| chiPhiVayTruocThue | Percentage | 0-30% | Rd — Chi phí vay trước thuế | user input |
| thueSuatTNDN | Percentage | readonly | T — Thuế TNDN | SET-SYS-02 |
| chiPhiVonCoPhan | Percentage | computed | Re = Rf + β×(Rm-Rf) | UC-CFO-111 |
| chiPhiVaySauThue | Percentage | computed | Rd × (1-T) | UC-CFO-111 |
| wacc | Percentage | computed | E/V×Re + D/V×Rd×(1-T) | UC-CFO-111 |
| paramHash | string | computed on cert | SHA-256 of sorted inputs | UC-CFO-111 |
| isCertified | boolean | default false | Đã CERT trên GOV? | GOV-001 |
| updatedAt | datetime | required | Ngày cập nhật | system |
| updatedBy | UUID | required | Actor | system |

**Invariant:** Re, Rd_sau_thue, WACC are ALWAYS computed (never manual input). WACC is the primary output.

---

## Value Objects

### LaiSuatPhiRuiRo (Rf)

| Field | Type | Description |
|---|---|---|
| value | Percentage | Risk-free rate (%) |
| source | string | Trái phiếu chính phủ VN 10Y |
| label | string | "Rf (%)" |

### PhanBuRuiRoTM (Rm-Rf)

| Field | Type | Description |
|---|---|---|
| value | Percentage | Market risk premium (%) |
| source | string | VN-Index equity premium |
| label | string | "Rm-Rf (%)" |

### Beta

| Field | Type | Description |
|---|---|---|
| value | number | Systematic risk |
| range | string | 0-5 |
| warning | string | Beta > 3 → warn "Beta cao" |

### TyLeNoVCSH (D/V)

| Field | Type | Description |
|---|---|---|
| value | Percentage | Debt / (Debt + Equity) |
| equityRatio | number | E/V = 1 - D/V |

### ChiPhiVayTruocThue (Rd)

| Field | Type | Description |
|---|---|---|
| value | Percentage | Pre-tax cost of debt (%) |
| source | string | Lãi suất vay thực tế hoặc thị trường |

### ThueSuatTNDN (T)

| Field | Type | Description |
|---|---|---|
| value | Percentage | Thuế suất TNDN (%) |
| source | string | SET-SYS-02 (readonly) |

### ChiPhiVonCoPhan (Re)

| Field | Type | Description |
|---|---|---|
| value | Percentage | Cost of equity = Rf + β×(Rm-Rf) |
| formula | string | CAPM model |
| isComputed | boolean | Always computed, never manual |

### ChiPhiVaySauThue

| Field | Type | Description |
|---|---|---|
| value | Percentage | Rd × (1-T) |
| formula | string | After-tax cost of debt |

### WACC

| Field | Type | Description |
|---|---|---|
| value | Percentage | WACC = E/V×Re + D/V×Rd×(1-T) |
| formula | string | Weighted Average Cost of Capital |
| isComputed | boolean | Always computed, never manual |
| usage | string | Feed: CFN-003 (NPV), CFN-004 (simulation), GOV (paramHash) |

### paramHash

| Field | Type | Description |
|---|---|---|
| value | string | SHA-256(sorted(Rf, Rm-Rf, Beta, D/V, Rd, T)) |
| purpose | string | Tamper-evident audit at CERT time |
| computedAt | datetime | Timestamp when hash was computed |

---

## Enums

### WACCValidationRange

| Field | Min | Max | Warning/Error |
|---|---|---|---|
| Rf | 0% | 30% | Error outside |
| Rm-Rf | 0% | 20% | Error outside |
| Beta | 0 | 5 | Warning if > 3 |
| D/V | 0% | 80% | Error outside |
| Rd | 0% | 30% | Error outside |

---

## Relationships

```
WACCParameters (aggregate root)
  ├── LaiSuatPhiRuiRo (value object)
  ├── PhanBuRuiRoTM (value object)
  ├── Beta (value object)
  ├── TyLeNoVCSH (value object)
  ├── ChiPhiVayTruocThue (value object)
  ├── ThueSuatTNDN (value object — readonly from SET-SYS-02)
  ├── ChiPhiVonCoPhan (computed VO)
  ├── ChiPhiVaySauThue (computed VO)
  ├── WACC (computed VO — primary output)
  └── paramHash (tamper-evident hash for GOV CERT)
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `WACCQuery` | organizationId | GET /settings/cfo/wacc |
| `PreviewWACCQuery` | laiSuatPhiRuiRo?, phanBuRuiRo?, beta?, tyLeNoVCSH?, chiPhiVayTruocThue? | GET /settings/cfo/wacc/preview |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `WACCDTO` | id, laiSuatPhiRuiRo, phanBuRuiRo, beta, tyLeNoVCSH, chiPhiVayTruocThue, thueSuatTNDN, chiPhiVonCoPhan, chiPhiVaySauThue, wacc, paramHash, updatedAt, updatedBy | WACCParameters |
| `WACCPreviewDTO` | chiPhiVonCoPhan, chiPhiVaySauThue, wacc (recomputed with preview inputs) | UC-CFO-112 |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `UpdateWACCCommand` | laiSuatPhiRuiRo, phanBuRuiRo, beta, tyLeNoVCSH, chiPhiVayTruocThue | PUT /settings/cfo/wacc |
| `PreviewWACCCommand` | laiSuatPhiRuiRo?, phanBuRuiRo?, beta?, tyLeNoVCSH?, chiPhiVayTruocThue? | GET /settings/cfo/wacc/preview |

---

## Data Source

- **User input**: Rf, Rm-Rf, Beta, D/V, Rd
- **SET-SYS-02**: Thuế suất TNDN (T) — readonly
- **SET-SYS-03**: Market data (P1: Rf from market)
- **Consumers**: CFN-003 (IRR comparison), CFN-004 (WACC simulation), GOV-001 (paramHash)
- **BC Reference:** BC-3 (#88 WACC, CAPM model)
