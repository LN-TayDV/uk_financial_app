# CFN-101 — Domain Design

**Screen:** Tham số WACC & CAPM
**Bounded Context:** CFO Analytics — WACC Configuration (CFN sub-domain)
**Parent screen:** CFO Analysis hub (phan-he-phan-tich-cfo.md)
**Damodaran Refs:** BC-3 (#140 Ke=CAPM, #147 WACC, #136 beta levering, #126 Kd)
**Research source:** fn-formula.md §2a WACC Chain; reference_data_damodaran.md §11

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| **Bounded Context** | CFN (CFO Analytics) |
| **Sub-domain** | WACC Configuration |
| **Sub-domain Type** | Core |
| **Business Logic Pattern** | Domain Model |
| **Architecture** | Ports & Adapters |
| **Screen mapping** | CFN-101 (WACC settings) → CFN-003 (NPV/project appraisal) · CFN-004 (DCF/valuation) · GOV-001 (tamper-evident paramHash) |

---

## 2. Domain Events

| Event | Description | Consumers |
|---|---|---|
| `WACCParamsUpdated` | Emitted after PUT `/settings/cfo/wacc` succeeds | CFN-003 (project NPV), CFN-004 (DCF), GOV-001 (paramHash audit) |
| `WACCParamHashComputed` | Computed at CERT time for tamper-evident audit trail | GOV-001 (paramHash freeze) |
| `WACCPreviewRequested` | Emitted when any CAPM input changes → preview refresh | FE (real-time display) |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| **WACCParams** | Aggregate of all CAPM inputs and computed cost-of-capital outputs | fn-formula.md §2a |
| **CAPM** | Capital Asset Pricing Model — Re = Rf + β × ERP | fn-formula.md §2a, Ke (#140) |
| **WACC** | Weighted Average Cost of Capital = E/V × Re + D/V × Rd × (1 − T) | fn-formula.md §2a (#147) |
| **ParamHash** | SHA-256(sorted inputs) at CERT time — tamper-evident | GOV-001 |
| **Synthetic Rating** | Rating derived from ICR via 15-band tables | fn-formula.md §11 |
| **Beta Levered** | β_L = β_U × (1 + D/E × (1 − T)) — Hamada | fn-formula.md §2a (#136) |
| **CITRate** | Corporate Income Tax Rate — sourced from SYS-02 readonly | STEP1_MASTER.md §B-2 |

---

## 4. Value Objects

```
LaiSuatPhiRuiRo (Rf)        — % ∈ [0, 30]. Risk-free rate (10Y VN government bond).
PhanBuRuiRoTM (ERP)         — % ∈ [0, 20]. Equity Risk Premium = Rm − Rf.
Beta                        — [0, 5]. Systematic risk (levered). Warn if > 3.
TyLeNoVCSH (D/V)            — % ∈ [0, 80]. Debt / (Debt + Equity).
ChiPhiVayTruocThue (Rd)     — % ∈ [0, 30]. Pre-tax cost of debt.
ThueSuatTNDN (T)            — % readonly from SYS-02. Vietnam standard = 20%.
ChiPhiVonCoPhan (Re)        — % computed auto. Cost of equity via CAPM.
ChiPhiVaySauThue (Rd*(1-T)) — % computed auto. After-tax cost of debt.
WACC                        — % computed auto. Weighted Average Cost of Capital.
ParamHash                   — string. SHA-256(sorted inputs) for tamper evidence.
```

**Dtos → Value Object mapping:**

| DTO field | Value Object | Formula |
|---|---|---|
| `laiSuatPhiRuiRo` | `LaiSuatPhiRuiRo` | Input |
| `phanBuRuiRo` | `PhanBuRuiRoTM` | Input (ERP) |
| `beta` | `Beta` | Input |
| `tyLeNoVCSH` | `TyLeNoVCSH` | Input (D/V) |
| `chiPhiVayTruocThue` | `ChiPhiVayTruocThue` | Input |
| `thueSuatTNDN` | `ThueSuatTNDN` | Readonly from SYS-02 |
| `chiPhiVonCoPhan` | `ChiPhiVonCoPhan` | Re = Rf + β × ERP |
| `chiPhiVaySauThue` | `ChiPhiVaySauThue` | Rd × (1 − T) |
| `wacc` | `WACC` | E/V × Re + D/V × Rd × (1 − T) |

---

## 5. Entity & Aggregate Root

```
WACCConfiguration (Aggregate Root, single per company)
  ├── id: string                    — UUID
  ├── laiSuatPhiRuiRo: LaiSuatPhiRuiRo  — required
  ├── phanBuRuiRo: PhanBuRuiRoTM         — required
  ├── beta: Beta                        — required
  ├── tyLeNoVCSH: TyLeNoVCSH            — required
  ├── chiPhiVayTruocThue: ChiPhiVayTruocThue — required
  ├── thueSuatTNDN: ThueSuatTNDN         — readonly (SYS-02)
  ├── chiPhiVonCoPhan: ChiPhiVonCoPhan   — computed
  ├── chiPhiVaySauThue: ChiPhiVaySauThue  — computed
  ├── wacc: WACC                         — computed
  ├── paramHash: ParamHash               — SHA-256 at CERT time
  ├── updatedAt: string                  — ISO datetime
  └── updatedBy: string                  — userId
```

**Invariant:** WACC is always consistent with inputs: `wacc = (1 − D/V) × Re + D/V × Rd × (1 − T)`. The FE never sends `Re`, `Rd*`, or `WACC` — these are BE-computed only.

---

## 6. Business Rules & Invariants

| BR-ID | Rule | Type | Source |
|---|---|---|---|
| BR-CFN101-01 | `Rf ∈ [0, 30]` (%) — error outside range | Invariant | SPEC §7.3 |
| BR-CFN101-02 | `ERP ∈ [0, 20]` (%) — error outside range | Invariant | SPEC §7.3 |
| BR-CFN101-03 | `Beta ∈ [0, 5]` — error outside range; warn if > 3 | Invariant | SPEC §7.3 |
| BR-CFN101-04 | `D/V ∈ [0, 80]` (%) — error outside range | Invariant | SPEC §7.3 |
| BR-CFN101-05 | `Rd ∈ [0, 30]` (%) — error outside range | Invariant | SPEC §7.3 |
| BR-CFN101-06 | `CIT rate` (T) is readonly — sourced from SET-SYS-02 | Business Rule | SPEC §5 |
| BR-CFN101-07 | `Re`, `Rd*(1-T)`, `WACC` are computed auto — FE display only, never editable | Business Rule | SPEC §8 |
| BR-CFN101-08 | Post-CERT param change → banner warning: GOV reopen required | Business Rule | SPEC §10 |
| BR-CFN101-09 | Dirty form → Hủy asks confirm before discard | UI Rule | SPEC §8 |
| BR-CFN101-10 | Beta > 1.5 → tooltip hint: "DN nhạy hơn thị trường" | Hint | Damodaran practice |
| BR-CFN101-11 | D/V > 60% → tooltip hint: "Cơ cấu nợ cao — cân nhắc synthetic rating" | Hint | fn-formula.md §11 |

---

## 7. Domain State (LOCKED scenario)

**LOCKED scenario:** Company ABC, Q3 2026 — pre-configured WACC params

| Field | Value | Unit |
|---|---|---|
| `laiSuatPhiRuiRo` (Rf) | 4.5 | % |
| `phanBuRuiRo` (ERP) | 7.5 | % |
| `beta` | 1.2 | — |
| `tyLeNoVCSH` (D/V) | 40 | % |
| `chiPhiVayTruocThue` (Rd) | 10.0 | % |
| `thueSuatTNDN` (T) | 20 | % (readonly) |
| `chiPhiVonCoPhan` (Re) | **13.5** | % (= 4.5 + 1.2×7.5) |
| `chiPhiVaySauThue` | **8.0** | % (= 10.0×0.8) |
| `WACC` | **11.3** | % (= 0.6×13.5 + 0.4×8.0) |

**Verification:**
```
E/V = 1 − 0.40 = 0.60
Re  = 4.5 + 1.2 × 7.5 = 13.5%
Rd* = 10.0 × (1 − 0.20) = 8.0%
WACC = 0.60 × 13.5% + 0.40 × 8.0%
     = 8.1% + 3.2%
     = 11.3% ✓
```

---

## 8. Domain Service

```typescript
// WACC calculation service (ports & adapters — domain logic lives here)
class WACCService {
  /** CAPM: Cost of Equity */
  computeRe(rf: LaiSuatPhiRuiRo, beta: Beta, erp: PhanBuRuiRoTM): ChiPhiVonCoPhan;

  /** After-tax cost of debt */
  computeAfterTaxRd(rd: ChiPhiVayTruocThue, t: ThueSuatTNDN): ChiPhiVaySauThue;

  /** WACC = E/V × Re + D/V × Rd × (1 − T) */
  computeWACC(
    re: ChiPhiVonCoPhan,
    rd: ChiPhiVayTruocThue,
    dv: TyLeNoVCSH,
    t: ThueSuatTNDN,
  ): WACC;

  /** Full recompute from raw inputs */
  recompute(params: WACCInputParams): WACCComputedResult;

  /** Generate tamper-evident hash */
  computeParamHash(params: WACCInputParams): ParamHash;
}

interface WACCInputParams {
  laiSuatPhiRuiRo: number;
  phanBuRuiRo: number;
  beta: number;
  tyLeNoVCSH: number;
  chiPhiVayTruocThue: number;
  thueSuatTNDN: number; // readonly from SYS-02
}

interface WACCComputedResult {
  chiPhiVonCoPhan: number;   // Re
  chiPhiVaySauThue: number;  // Rd × (1 − T)
  wacc: number;
}

interface WACCConfigurationService {
  getWACC(organizationId?: string): WACCDTO;
  updateWACC(cmd: UpdateWACCCommand, userId: string): WACCDTO;
  previewWACC(query: PreviewWACCQuery): WACCPreviewDTO;
  computeParamHash(params: WACCInputParams): string;
}
```

---

## 9. Data Lineage

```
SYS-02 (SET-SYS-02)
  └── ThueSuatTNDN → CFN-101.thueSuatTNDN (readonly)

CFN-101 (WACC Configuration)
  ├── Re → CFN-003 (LaiSuatChietKhau default)
  ├── Re → CFN-004 (DCF discount rate)
  ├── WACC → CFN-003 (project NPV)
  ├── WACC → CFN-004 (terminal value discount)
  └── ParamHash → GOV-001 (certification audit)

WACC ↔ CFN-003 ↔ CFN-004 ↔ GOV-001 (circular dependency: WACC is a shared parameter)
```

### Data Lineage Summary

| Field | Source | Consumed by |
|---|---|---|
| `laiSuatPhiRuiRo` | User input / future SET-MKT | Re computation |
| `phanBuRuiRo` | User input | Re computation |
| `beta` | User input / Damodaran industry avg | Re computation |
| `tyLeNoVCSH` | User input | WACC, E/V |
| `chiPhiVayTruocThue` | User input | Rd* computation |
| `thueSuatTNDN` | SET-SYS-02 (readonly) | Rd*, WACC |
| `chiPhiVonCoPhan` (Re) | Computed | WACC, CFN-003 |
| `chiPhiVaySauThue` | Computed | WACC |
| `WACC` | Computed | CFN-003, CFN-004, EVA spread |
| `paramHash` | Computed (CERT time) | GOV-001 tamper-evident |


---

## §6.1 Screen Item Traceability

> **Screen**: CFN-101 — Tham số WACC & CAPM
> **Screen Type**: S3 Setting | **Density**: D2 | **Anchor**: formCard
> **Screen Role**: main | **Pattern**: 3-card stacked form + sticky action bar

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | DISPLAY | "Tham số WACC & CAPM" header | — | — | Static | — |
| 2 | certBanner | FEEDBACK | Post-CERT warning banner | — | BR-CFN101-08 | Hidden/Visible | Dismissible |
| 3 | capmCard | DISPLAY | CAPM input card wrapper | — | — | Static | — |
| 4 | rfInput | INPUT | Rf (%) — risk-free rate | `laiSuatPhiRuiRo` | UC-CFN111 | Empty/Filled/Error | Type → live preview |
| 5 | rfLabel | DISPLAY | "Rf (%)" label | — | — | Static | Tooltip: Rf source |
| 6 | erpInput | INPUT | ERP (%) — equity risk premium | `phanBuRuiRo` | UC-CFN111 | Empty/Filled/Error | Type → live preview |
| 7 | erpLabel | DISPLAY | "Rm−Rf (%)" label | — | — | Static | Tooltip: ERP definition |
| 8 | betaInput | INPUT | Beta — systematic risk | `beta` | UC-CFN111 | Empty/Filled/Error | Type → live preview; warn if > 3 |
| 9 | betaLabel | DISPLAY | "Beta" label | — | — | Static | Tooltip: beta meaning |
| 10 | debtCard | DISPLAY | Debt/capital structure card wrapper | — | — | Static | — |
| 11 | dvInput | INPUT | D/V (%) — debt ratio | `tyLeNoVCSH` | UC-CFN111 | Empty/Filled/Error | Type → live preview |
| 12 | dvLabel | DISPLAY | "Nợ/(nợ+VCSH) (%)" label | — | — | Static | Tooltip: E/V = 1−D/V |
| 13 | rdInput | INPUT | Rd (%) — pre-tax cost of debt | `chiPhiVayTruocThue` | UC-CFN111 | Empty/Filled/Error | Type → live preview |
| 14 | rdLabel | DISPLAY | "Chi phí vay TT (%)" label | — | — | Static | — |
| 15 | citInput | DISPLAY | CIT rate (%) — readonly from SYS-02 | `thueSuatTNDN` | BR-CFN101-06 | Loaded (readonly) | Disabled |
| 16 | citLabel | DISPLAY | "Thuế TNDN (%)" label | — | — | Static | — |
| 17 | resultCard | DISPLAY | Computed results card wrapper | — | — | Static | — |
| 18 | reDisplay | DISPLAY | Re (%) — auto-computed cost of equity | `chiPhiVonCoPhan` | UC-CFN111 | Computed/Error | Readonly; tooltip formula |
| 19 | rdStarDisplay | DISPLAY | Rd*(1−T) (%) — after-tax cost of debt | `chiPhiVaySauThue` | UC-CFN111 | Computed/Error | Readonly; tooltip formula |
| 20 | waccDisplay | DISPLAY | WACC (%) — auto-computed | `wacc` | UC-CFN111 | Computed/Error | Readonly; tooltip formula |
| 21 | waccBadge | DISPLAY | WACC prominent badge | `wacc` | — | Loaded | Color: normal/high (>12%)/low (<8%) |
| 22 | saveBtn | COMMAND | Persist WACC params | `UpdateWACCCommand` | UC-CFN111 | Default/Loading/Disabled | Click → PUT → success/error |
| 23 | cancelBtn | COMMAND | Discard changes | — | UC-CFN111 | Default/Active (dirty) | Click → confirm if dirty → reset |
| 24 | fetchRfBtn | COMMAND | Fetch Rf from market (P1 SET-MKT) | — | — | Default/Loading | Click → prefill Rf |
| 25 | previewLoader | FEEDBACK | Loading spinner on preview | — | UC-CFN112 | Loading/Idle | — |
| 26 | validationError | FEEDBACK | Field validation error message | — | BR-CFN101-0x | Hidden/Visible | Inline below field |
| 27 | betaWarning | FEEDBACK | Beta > 3 warning | — | BR-CFN101-03 | Hidden/Visible | Yellow badge on beta |
| 28 | emptyState | FEEDBACK | No WACC configured yet | — | — | Hidden/Visible | Message + defaults hint |

**Total: 28 items. Target: >= 20. Status: PASS.**

### §6.2 Domain Traceability Summary

| Domain Layer | CFN-101 Mapping |
|---|---|
| **Bounded Context** | CFN (CFO Analytics) |
| **Sub-domain** | WACC Configuration (Core) |
| **Entity / Aggregate Root** | `WACCConfiguration` |
| **Value Objects** | `LaiSuatPhiRuiRo`, `PhanBuRuiRoTM`, `Beta`, `TyLeNoVCSH`, `ChiPhiVayTruocThue`, `ThueSuatTNDN`, `ChiPhiVonCoPhan`, `ChiPhiVaySauThue`, `WACC`, `ParamHash` |
| **Domain Service** | `WACCService` (computeRe, computeAfterTaxRd, computeWACC, recompute, computeParamHash) |
| **External Dependency** | SYS-02 (CIT rate), SET-MKT (future Rf live feed) |
| **Domain Events** | `WACCParamsUpdated`, `WACCParamHashComputed`, `WACCPreviewRequested` |
| **Invariants** | Rf∈[0,30], ERP∈[0,20], Beta∈[0,5], D/V∈[0,80], Rd∈[0,30] |
| **Formula IDs** | #140 (Ke=CAPM), #147 (WACC), #136 (beta levering), #126 (Kd) |

### §6.3 I18N Key Coverage

| i18n Key Prefix | Screen Item | Count |
|---|---|---|
| CFN101_pageTitle | Page title | 1 key |
| CFN101_field_* | Labels (Rf, ERP, Beta, D/V, Rd, CIT, Re, Rd*, WACC) | 10 keys |
| CFN101_validation_* | Error/warning messages | 5 keys |
| CFN101_banner_* | Post-CERT banner, empty state | 2 keys |
| CFN101_tooltip_* | Formula tooltips for Re, WACC | 2 keys |
| CFN101_btn_* | Buttons (Lưu, Hủy, Lấy Rf) | 3 keys |
| **Total** | | **~25 keys** |


---

## 10. Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | Formula Ref | File |
|---|---|---|---|---|---|
| ALGO-CFN101-01 | computeRe | Rf, Beta, ERP | Re (%) | #140 (CAPM) | fn-formula catalog |
| ALGO-CFN101-02 | computeAfterTaxRd | Rd, T | Rd*(1−T) | — | fn-formula catalog |
| ALGO-CFN101-03 | computeWACC | Re, Rd, D/V, T | WACC (%) | #147 | fn-formula catalog |
| ALGO-CFN101-04 | previewWACC | PreviewWACCQuery | WACCPreviewDTO | ALGO-01+02+03 | BE preview endpoint |
| ALGO-CFN101-05 | computeParamHash | WACCInputParams | SHA-256 hex | GOV tamper-evident | GOV domain |
| ALGO-CFN101-06 | getWACC | organizationId? | WACCDTO | — | BE GET endpoint |
| ALGO-CFN101-07 | updateWACC | UpdateWACCCommand, userId | WACCDTO | — | BE PUT endpoint |
