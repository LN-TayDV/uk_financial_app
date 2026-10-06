# CFN-102 — Domain Design

## 1. Bounded Context & Sub-domain
| Field | Value |
|---|---|
| Bounded Context | CFN (CFO Analysis) |
| Sub-domain | Covenant Management |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Transaction Script |
| Architecture | Layered |
| Screen mapping | CFN-102 (parent: 05-phan-he-phan-tich-cfo) |

## 2. Domain Events
| Event | Description |
|---|---|
| `CovenantCreated` | Fired when a new covenant record is persisted via PUT /settings/cfo/covenants (create path) |
| `CovenantUpdated` | Fired when an existing covenant record is modified via PUT /settings/cfo/covenants (update path) |
| `CovenantDeleted` | Fired when a covenant record is removed via DELETE /settings/cfo/covenants/{id} |

## 3. Core Domain Concepts
| Concept | Description | Consistent with parent |
|---|---|---|
| `Covenant` | A contractual financial threshold set per lending bank. Represents the constraint boundary that triggers WARNING or BREACH states when actual metrics approach or cross it | SPEC.md: covenant hợp đồng vay; fn-formula.md: ICR #128, Debt/EBITDA #397, DSCR #399 |
| `TenNganHangVay` | Name of the lending bank. Uniquely identifies a covenant grouping within a company. Each bank may have at most one active covenant at a time | SPEC.md: "Moi NH cho vay toi da 1 bo covenant active" |
| `ICRToiThieu` | Interest Coverage Ratio minimum threshold from loan contract. Actual ICR sourced from BCTC; threshold sourced from this screen. Reference: fn-formula.md #128 | fn-formula.md #128 ICR = EBIT / Interest Expense |
| `NoTrenEBITDAToiDa` | Net Debt / EBITDA maximum threshold from loan contract. Reference: fn-formula.md #397 | fn-formula.md #397 Debt/EBITDA |
| `HeSoThanhToanToiThieu` | Current ratio minimum threshold. Also known as Liquidity Ratio. Reference: fn-formula.md #399 DSCR | fn-formula.md #399 DSCR |
| `NguongCanhBao` | Warning threshold expressed as a percentage of remaining headroom. Default: 90%. Meaning: alert triggers when headroom falls below (100% - NguongCanhBao) of the threshold gap | SPEC.md: "NguongCanhBao mac dinh 90%" |
| `HeadroomPct` | Percentage of distance remaining between the actual metric value and its covenant threshold: (actual - threshold) / threshold x 100%. Positive = safe buffer; zero = at threshold; negative = breach | SPEC.md: HeadroomPct formula |
| `CovenantStatus` | Derived state: OK (headroom > NguongCanhBao), WARNING (0 < headroom <= NguongCanhBao), BREACH (actual < threshold) | SPEC.md: CovenantStatus enum OK/WARNING/BREACH |
| `WACC` | Weighted Average Cost of Capital — shared input from CFN-101 for any discount-rate-adjusted covenant calculations | CFN-101 domain design |

## 4. Value Objects
| VO | Fields | Invariant |
|---|---|---|
| `CovenantThreshold` | `icrToiThieu: number (>0)`, `noTrenEbitdaToiDa: number (>0)`, `heSoThanhToanToiThieu: number (>0)` | Each threshold > 0 |
| `WarningThreshold` | `nguongCanhBao: number ([50, 100])` | Default 90; must be in range [50, 100] |
| `BankIdentity` | `tenNganHangVay: string (non-empty, max 200)` | Non-empty; uniquely identifies a lender |
| `HeadroomValue` | `metricName: string`, `actual: number`, `threshold: number`, `headroomPct: number` | headroomPct = (actual - threshold) / threshold x 100% |

## 5. Entity & Aggregate Root

```
Company (root context)
  └── CovenantAggregate (Aggregate Root)
        ├── CovenantId        — UUID primary key
        ├── TenNganHangVay   — lending bank name (unique constraint: max 1 active per bank)
        ├── ICRToiThieu      — Interest Coverage Ratio minimum (x:1)
        ├── NoTrenEBITDAToiDa — Debt/EBITDA maximum (x:1)
        ├── HeSoThanhToanToiThieu — Current ratio minimum (x:1)
        ├── NguongCanhBao    — warning threshold % (default 90)
        ├── Active           — boolean (only 1 active covenant per bank)
        ├── CreatedAt        — timestamp
        ├── UpdatedAt        — timestamp
        └── CreatedBy        — user id

  Domain Policy: "One active covenant per bank" — enforced at application layer
```

## 6. Business Rules & Invariants

| ID | Rule | Type |
|---|---|---|
| BR-CFN-102-01 | `icrToiThieu > 0` | Invariant |
| BR-CFN-102-02 | `noTrenEbitdaToiDa > 0` | Invariant |
| BR-CFN-102-03 | `heSoThanhToanToiThieu > 0` | Invariant |
| BR-CFN-102-04 | `nguongCanhBao ∈ [50, 100]` | Invariant |
| BR-CFN-102-05 | `tenNganHangVay` is non-empty, max 200 characters | Invariant |
| BR-CFN-102-06 | Per bank: at most 1 active covenant exists at any time (after save) | Domain Policy |
| BR-CFN-102-07 | `CovenantStatus = BREACH` when `actual < threshold` | Derived |
| BR-CFN-102-08 | `CovenantStatus = WARNING` when `0 <= headroomPct <= (100 - nguongCanhBao)` | Derived |
| BR-CFN-102-09 | `CovenantStatus = OK` when `headroomPct > (100 - nguongCanhBao)` | Derived |

## 7. Domain State (LOCKED scenario)

| Scenario | ICR actual | ICR threshold | HeadroomPct | NguongCanhBao | Status | Action |
|---|---|---|---|---|---|---|
| Safe | 3.5x | 2.0x | +75% | 90% | OK | No alert |
| Warning | 2.1x | 2.0x | +5% | 90% | WARNING | HOME alert |
| Breach | 1.8x | 2.0x | -10% | 90% | BREACH | HOME alert + red badge |
| Exactly at threshold | 2.0x | 2.0x | 0% | 90% | WARNING | HOME alert |

## 8. Domain Service
```typescript
// CovenantHeadroomService — calculates headroom and status for a single metric
interface CovenantHeadroomInput {
  actual: number;
  threshold: number;
  nguongCanhBao: number; // 50-100
}

interface CovenantHeadroomResult {
  headroomPct: number;  // (actual - threshold) / threshold * 100
  status: 'OK' | 'WARNING' | 'BREACH';
  warningBoundary: number; // threshold * (1 - nguongCanhBao/100)
}

// Domain method signature
function computeHeadroom(input: CovenantHeadroomInput): CovenantHeadroomResult

// Batch headroom computation for all metrics of a covenant
interface CovenantHeadroomBatchInput {
  icrActual: number;
  debtEbitdaActual: number;
  currentRatioActual: number;
  icrThreshold: number;
  debtEbitdaThreshold: number;
  currentRatioThreshold: number;
  nguongCanhBao: number;
}

interface CovenantHeadroomBatchResult {
  icrHeadroom: CovenantHeadroomResult;
  debtEbitdaHeadroom: CovenantHeadroomResult;
  currentRatioHeadroom: CovenantHeadroomResult;
  overallStatus: 'OK' | 'WARNING' | 'BREACH'; // worst of three
}
```

## 9. Data Lineage

### §9.1 Screen Item Traceability

| Screen Item | Type | Domain Concept | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Page title | DISPLAY | — | — | UC-00 | Loaded | — |
| "Them covenant" btn | ACTION | — | — | UC-02 Create | Default/Hover | Click -> show form |
| Table: Danh sach covenant | DISPLAY | `Covenant[]` | `CovenantDTO[]` | UC-01 List | Loading/Loaded/Empty/Error | — |
| Table col: Ngan hang | DISPLAY | `TenNganHangVay` | `CovenantDTO.tenNganHangVay` | UC-01 List | — | — |
| Table col: ICR toi thieu | DISPLAY | `ICRToiThieu` | `CovenantDTO.icrToiThieu` | UC-01 List | — | Sortable |
| Table col: No/EBITDA toi da | DISPLAY | `NoTrenEBITDAToiDa` | `CovenantDTO.noTrenEbitdaToiDa` | UC-01 List | — | Sortable |
| Table col: HSTT toi thieu | DISPLAY | `HeSoThanhToanToiThieu` | `CovenantDTO.heSoThanhToanToiThieu` | UC-01 List | — | Sortable |
| Table col: Nguong canh bao | DISPLAY | `NguongCanhBao` | `CovenantDTO.nguongCanhBao` | UC-01 List | — | — |
| Table col: Trang thai | STATUS | `CovenantStatus` | `CovenantHeadroomDTO.status` | UC-01 List | — | Color badge |
| Row action: Sua | ACTION | — | `CovenantDTO.covenantId` | UC-03 Edit | Default/Hover | Click -> populate form |
| Row action: Xoa | ACTION | — | `CovenantDTO.covenantId` | UC-04 Delete | Default/Hover | Click -> confirm |
| Form card | DISPLAY/INPUT | `Covenant` | `UpsertCovenantDto` | UC-02/UC-03 | Hidden/Shown | — |
| Form: Ngan hang | INPUT | `TenNganHangVay` | `UpsertCovenantDto.tenNganHangVay` | UC-02/UC-03 | Empty/Filled/Error | Type |
| Form: ICR toi thieu | INPUT | `ICRToiThieu` | `UpsertCovenantDto.icrToiThieu` | UC-02/UC-03 | Empty/Filled/Error | Type |
| Form: No/EBITDA toi da | INPUT | `NoTrenEBITDAToiDa` | `UpsertCovenantDto.noTrenEbitdaToiDa` | UC-02/UC-03 | Empty/Filled/Error | Type |
| Form: HSTT toi thieu | INPUT | `HeSoThanhToanToiThieu` | `UpsertCovenantDto.heSoThanhToanToiThieu` | UC-02/UC-03 | Empty/Filled/Error | Type |
| Form: Nguong canh bao (%) | INPUT | `NguongCanhBao` | `UpsertCovenantDto.nguongCanhBao` | UC-02/UC-03 | Empty/Filled/Error | Type |
| Form: Active | CHECKBOX | `Active` | `UpsertCovenantDto.active` | UC-02/UC-03 | Checked/Unchecked | Toggle |
| Form btn: Luu | COMMAND | — | `UpsertCovenantDto` | UC-02/UC-03 | Default/Loading/Disabled | Click -> persist |
| Form btn: Huy | COMMAND | — | — | UC-03 Cancel | Default | Click -> clear/hide |
| Empty state | FEEDBACK | `Covenant[]` | — | UC-01 | Empty | — |
| Error state | FEEDBACK | — | — | UC-01 | Error | Click retry |
| Loading state | FEEDBACK | — | — | UC-01 | Loading | Skeleton |

### §9.2 Domain Traceability Summary

| Domain Concept | Source Screen | Target Screen | Formula Ref |
|---|---|---|---|
| `ICRToiThieu` | CFN-102 (input) | CFN-002 headroom tab (output) | fn-formula #128 |
| `NoTrenEBITDAToiDa` | CFN-102 (input) | CFN-002 headroom tab (output) | fn-formula #397 |
| `HeSoThanhToanToiThieu` | CFN-102 (input) | CFN-002 headroom tab (output) | fn-formula #399 |
| `CovenantStatus` | CFN-102 (derived) | HOME (badge count) | BR-CFN-102-07/08/09 |
| `HeadroomPct` | CFN-102 (computed) | CFN-002 headroom tab, HOME widget | (actual-threshold)/threshold*100 |
| `WACC` | CFN-101 (shared) | CFN-102 (reference) | fn-formula #88 |

### §9.3 I18N Key Coverage

| I18N Key | Default (VI) | Domain Concept |
|---|---|---|
| `cfn102.title` | Cam ket Tin dung (Covenant) | Screen title |
| `cfn102.col.bank` | Ngan hang | `TenNganHangVay` |
| `cfn102.col.icr` | ICR toi thieu | `ICRToiThieu` |
| `cfn102.col.debtEbitda` | No/EBITDA toi da | `NoTrenEBITDAToiDa` |
| `cfn102.col.currentRatio` | HSTT toi thieu | `HeSoThanhToanToiThieu` |
| `cfn102.col.warningThreshold` | Nguong canh bao | `NguongCanhBao` |
| `cfn102.col.status` | Trang thai | `CovenantStatus` |
| `cfn102.status.ok` | Dat | `CovenantStatus.OK` |
| `cfn102.status.warning` | Canh bao | `CovenantStatus.WARNING` |
| `cfn102.status.breach` | Vi pham | `CovenantStatus.BREACH` |
| `cfn102.btn.add` | Them covenant | UC-02 Create |
| `cfn102.btn.save` | Luu | UC-02/UC-03 persist |
| `cfn102.btn.cancel` | Huy | UC-03 Cancel |
| `cfn102.btn.delete` | Xoa | UC-04 Delete |
| `cfn102.err.bankRequired` | Vui long nhap ten ngan hang | BR-CFN-102-05 |
| `cfn102.err.duplicateBank` | Moi ngan hang chi co 1 covenant active | BR-CFN-102-06 |
| `cfn102.err.thresholdPositive` | Nguong phai lon hon 0 | BR-CFN-102-01/02/03 |
| `cfn102.err.warningRange` | Nguong canh bao phai 50-100% | BR-CFN-102-04 |

## 10. Service Algorithm Index
| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-CFN-102-01 | `computeHeadroom(actual, threshold, nguongCanhBao)` | `CovenantHeadroomInput` | `CovenantHeadroomResult` | `uk.fn/fn.ctx/.../covenant/domain_service.py` |
| ALGO-CFN-102-02 | `computeBatchHeadroom(metrics, thresholds, nguongCanhBao)` | `CovenantHeadroomBatchInput` | `CovenantHeadroomBatchResult` | `uk.fn/fn.ctx/.../covenant/domain_service.py` |
| ALGO-CFN-102-03 | `deriveStatus(headroomPct, nguongCanhBao)` | `headroomPct: number, nguongCanhBao: number` | `CovenantStatus` | `uk.fn/fn.ctx/.../covenant/domain_service.py` |
| ALGO-CFN-102-04 | `validateBankUniqueness(bankName, existingIds)` | `tenNganHangVay: string, existingCovenantIds: string[]` | `boolean` (true if unique) | `uk.fn/fn.ctx/.../covenant/application_service.py` |
