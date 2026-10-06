# CFN-004 — Domain Design

## 1. Bounded Context & Sub-domain
| Field | Value |
|---|---|
| Bounded Context | CFN (CFO Analysis) |
| Sub-domain | Strategic Simulation |
| Sub-domain Type | Core |
| Business Logic Pattern | Domain Model |
| Architecture | Ports & Adapters |
| Screen mapping | CFN-004 (parent) → [WC what-if] [Cơ cấu vốn / APV] [Thuê vs Mua] [Đòn bẩy & Hòa vốn] |

## 2. Domain Events
| Event | Description |
|---|---|
| `SimulationCompleted` | Fired after WC what-if or capital structure simulation recalculates ROE/WACC/FCFE |
| `StrategicPlanSaved` | Fired when CFO saves a scenario snapshot with DSO/DPO/D-V parameters |
| `LeverageCalculated` | Fired after DOL/DFL/DCL computation for Tab 4 |
| `ScenarioSwitched` | Fired when CFO switches APV stress scenario (coso / stress_vua / stress_nang) |

## 3. Core Domain Concepts
| Concept | Description | Consistent with parent |
|---|---|---|
| `WorkingCapitalScenario` | Parametric what-if: DSO, DPO, D/V ratio inputs and their derived effects on ROE/WACC/FCFE | `ffr.dom.cashflow` (ΔNWC) · `fn-formula.md §2` (WACC chain) |
| `StrategicPlan` | Named snapshot of simulation parameters (DSO, DPO, D/V) + computed outputs (ROE, WACC, FCFE) | `cfo/004/a` VM: `Cfo004SavedPlan` |
| `WhatIfAnalysis` | Analysis session that holds a set of simulation inputs and computed metrics | `cfo/004/a` VM: `Cfo004A` (ScreenModel) |
| `CapitalStructureScenario` | APV stress scenario: EBITDA offset (0% / -15% / -30%) + NĐ132 30%-EBITDA interest cap | `fn-formula.md §2b` (FCFE path) · `fn-formula.md §4c` (TerminalValue) |
| `LeaseComparison` | Financial vs operating lease PV comparison per VAS + VB-18 | `fn-formula.md §9` (BSM real option) |
| `LeverageMetrics` | DOL, DFL, DCL, breakeven revenue, margin of safety — from Extended DuPont | `fn-formula.md §1` (XIRR/CAGR) · STEP1_MASTER §B-1 |
| `StrategicRecommendation` | Vietnamese-language suggestion generated from FCFE gap analysis | `fn-formula.md §2` (FCFE chain #152, #166) |
| `APV (Adjusted Present Value)` | Firm value = unlevered value + PV(tax shield). Unlevered = EBITDA×(1−T)/WACC + annual tax shield | `fn-formula.md §2b` · `capstru.xlsx` (Optimal CS) |

## 4. Value Objects

| VO | Fields | Invariant |
|---|---|---|
| `DSO` | days: number | 0 ≤ days ≤ 365 |
| `DPO` | days: number | 0 ≤ days ≤ 365 |
| `DebtToValue` | ratio: number (0–100) | 0 ≤ ratio ≤ 100 |
| `ScenarioId` | 'coso' \| 'stress_vua' \| 'stress_nang' | — |
| `LeaseType` | 'tai_chinh' \| 'hoat_dong' | — |
| `EBITStressPct` | pct: number | one of {0, -15, -30} |
| `CITRate` | rate: number | fixed 20% per VBHN_2015 Điều 10 |
| `WaccPct` | pct: number | 0 ≤ pct ≤ 100 |
| `FcfE` | amount: number | — |
| `RoePct` | pct: number | — |
| `TranLaiVay` | maxAmount: number | = 0.3 × EBITDA (NĐ132/NĐ20-2025) |

## 5. Entity & Aggregate Root

**`StrategicPlan`** (Aggregate Root)
- Identity: `id: string` (UUID generated client-side)
- Fields: `ten`, `dso`, `dpo`, `tyLeVay`, `roe`, `wacc`, `fcfe`, `createdAt`
- Lifecycle: Draft → Saved → Retrieved (via GET /cfo/command/plans)
- Persisted via: `POST /cfo/command/save-plan` (mock client-side in Phase 0)

**`WhatIfAnalysis`** (not persisted — ephemeral ScreenModel)
- Identity: none (transient per session)
- Owns: `DSO` slider, `DPO` slider, `D/V` slider, computed `ROE`, `WACC`, `FCFE`
- Drives: Tab1 WC what-if, Tab2 APV, Tab3 Lease, Tab4 Leverage

## 6. Business Rules & Invariants

| Rule ID | Description | Source |
|---|---|---|
| BR-WC-01 | DSO slider bounded: \|ΔDSO\| ≤ 30 days from baseline | Screen spec §business-rules |
| BR-WC-02 | DPO slider bounded: \|ΔDPO\| ≤ 30 days from baseline | Screen spec §business-rules |
| BR-WC-03 | FCFE sim = FCFE_baseline + ΔWC_cash_effect + ΔNet_Borrowing | `fn-formula.md §2b` · `fn-formula.md §152` |
| BR-CS-01 | WACC simulation depends on D/V ratio — recalculated per slider move | `fn-formula.md §147` · `capstru.xlsx Optimal CS` |
| BR-CS-02 | APV tax shield: min(actual_interest, 30%×EBITDA) × T | NĐ132/NĐ20-2025 (30% EBITDA cap) · `fn-formula.md §2b` |
| BR-CS-03 | Unlevered firm value = EBITDA×(1−T)/WACC | APV core · `capstru.xlsx` Optimal CS |
| BR-CS-04 | g < WACC (terminal value) | `fn-formula.md §11` · `ARCHITECTURE.md §8A.2` R-108 |
| BR-LV-01 | Financial lease: PV of payments recognized as liability + ROU asset (VAS 06) | VB-18 (Decree 163/2017/NĐ-CP) |
| BR-LV-02 | Operating lease: payments expensed as opex, no asset/liability recognition | VAS 06 · VB-18 |
| BR-LV-03 | Lease PV = Σ(Payment_t / (1+r)^t) at implicit/discount rate | `fn-formula.md §9` · `capstru.xlsx` Operating leases |
| BR-LV-04 | Lease discount rate: implicit rate or incremental borrowing rate | VB-18 §8 |
| BR-LV-05 | DFL = EBIT / (EBIT − Interest) | `fn-formula.md §1` |
| BR-LV-06 | DOL = ContributionMargin / EBIT | Extended DuPont · STEP1_MASTER §B-1 |
| BR-LV-07 | DCL = DOL × DFL | STEP1_MASTER §B-1 · `fn-formula.md` §93 |
| BR-LV-08 | Breakeven Revenue = FixedCost / CM_ratio | Extended DuPont |
| BR-LV-09 | Margin of Safety = (Revenue − Breakeven) / Revenue | Extended DuPont |
| BR-TAX-01 | CIT rate = 20% (standard Vietnamese SME, effective 2016) | VBHN_2015 Điều 10 · `sys-tax-params.json` |
| BR-TAX-02 | NOPAT = EBIT × (1 − CIT) | `fn-formula.md §114` |
| BR-SIM-01 | ROE simulation via Extended DuPont: ROE = (ROA + D/E × (ROA − Kd_aftertax)) × (1 − T) | `fn-formula.md §30` · `capstru.xlsx` |
| BR-SIM-02 | WACC = We×Ke + Wd×Kd×(1−T) | `fn-formula.md §147` |
| BR-SIM-03 | FCFE = NOPAT + D&A − CapEx − ΔNWC − NetBorrowing + ΔDebt | `fn-formula.md §152` |

## 7. Domain State (LOCKED scenario)

Locked baseline parameters (canonical from STEP1_MASTER §B-1 + `cfo-001` Extended DuPont):

| Parameter | Value | Source |
|---|---|---|
| Doanh thu | 238,9 tỷ VND | `cfo-001` Extended DuPont canonical |
| Biên EBIT | 11,65% | `cfo-001` |
| EBIT | 27,833 tỷ | DOANH_THU × 11,65% |
| %CP biến đổi | 75% | `cfo-001` |
| Contribution Margin | 59,725 tỷ (ratio 25%) | DOANH_THU × 25% |
| D&A | 3,0 tỷ/năm | `cfo-004/a` (illustrative) |
| EBITDA baseline | 30,833 tỷ | EBIT + D&A |
| NOPAT | 19,6 tỷ | `cfo-001` |
| Invested Capital | 137,37 tỷ | `cfo-001` |
| ROE baseline | 18,5% | `cfo-001` |
| Re (Ke) | 12,825% | `cfo-101` (SET-CFO-01) |
| Rd (pre-tax Kd) | 9,8% | `cfo-101` |
| D/V baseline | 35% | `cfo-101` |
| WACC baseline | 11,08% | (1−35%)×12,825% + 35%×9,8%×80% |
| DSO baseline | 45 ngày | `cfo-004/a` (illustrative, no SPEC value) |
| DPO baseline | 30 ngày | `cfo-004/a` (illustrative, no SPEC value) |
| FCFE baseline | 18,0 tỷ | `cfo-004/a` (illustrative) |
| CIT rate | 20% | VBHN_2015 Điều 10 |
| NĐ132 interest cap | 30% × EBITDA | NĐ132/NĐ20-2025 |
| Lãi vay thực tế (APV) | 6,0 tỷ/năm | `cfo-004/a` (illustrative) |
| Interest (Tab4, DFL) | 3,353 tỷ/năm | Tuned to DFL=1,14 (UAT-CFO04-07) |
| Lease payment schedule | 1,0 tỷ × 5 năm | `cfo-004/a` (illustrative) |
| Lease discount rate | 8% | `cfo-004/a` (illustrative) |
| Mua nếu tự mua | 5,2 tỷ | `cfo-004/a` (illustrative) |

## 8. Domain Service
```typescript
// TypeScript signatures

// ALGO-CFN004-01: Working Capital What-If Simulation
interface WCSimulationInput {
  dso: number;        // days (slider value)
  dpo: number;        // days (slider value)
  dToValue: number;    // 0-100 (slider value)
}
interface WCSimulationResult {
  wcCashEffect: number;   // ΔWC_cash = (ΔDPO − ΔDSO) × Revenue/365
  netBorrowingEffect: number;  // ΔDebt × ΔD/V
  fcfe: number;           // FCFE baseline + effects
  wacc: number;           // % (0-100 scale)
  roe: number;            // % (0-100 scale)
}
function simulateWorkingCapital(
  input: WCSimulationInput,
  baseline: {re: number; rdPreTax: number; dvBaseline: number; cit: number;
             doanhThu: number; dsoBaseline: number; dpoBaseline: number;
             fcfeBaseline: number; investedCapital: number; roeBaseline: number}
): WCSimulationResult;

// ALGO-CFN004-02: APV Valuation
interface APVInput {
  ebitdaBase: number;        // EBITDA baseline (VND)
  ebitStressPct: number;     // −30 | −15 | 0
  interestActual: number;    // actual interest paid (VND)
  waccBaseline: number;       // WACC % (0-100 scale)
  cit: number;               // CIT rate (fraction)
}
interface APVResult {
  ebitdaStressed: number;       // EBITDA × (1 + stress%)
  interestCeiling: number;     // 30% × EBITDA_stressed
  interestAllowed: number;     // min(actual, ceiling)
  taxShieldAnnual: number;     // interestAllowed × CIT
  apvFirmValue: number;        // unlevered + PV(annual tax shield)
}
function calculateAPV(input: APVInput): APVResult;

// ALGO-CFN004-03: Lease vs Buy
interface LeaseInput {
  paymentSchedule: number[];  // annual payments VND (5-year illustrative)
  discountRate: number;       // % (0-100 scale)
  assetPrice: number;         // buy alternative VND
  leaseType: 'tai_chinh' | 'hoat_dong';
}
interface LeaseResult {
  pvLeasePayments: number;    // Σ Payment_t / (1+r)^t
  rOUAsset: number;           // = PV payments (financial lease)
  totalInterestCost: number;  // Σ payments − PV (financial lease)
  annualRentExpense: number;  // first payment (operating lease)
  buyNPV: number;             // −assetPrice (baseline)
}
function compareLeaseVsBuy(input: LeaseInput): LeaseResult;

// ALGO-CFN004-04: Leverage & Breakeven
interface LeverageInput {
  doanhThu: number;          // VND
  ebit: number;              // VND
  interest: number;           // VND
  bienDoiRatio: number;      // 0-100 (CP biến đổi %)
}
interface LeverageResult {
  cmRatio: number;           // 1 − bienDoi%
  contributionMargin: number; // Revenue × CM_ratio
  fixedCost: number;         // CM − EBIT
  breakevenRevenue: number;  // FixedCost / CM_ratio
  marginOfSafety: number;     // (Revenue − Breakeven) / Revenue (%)
  dol: number;               // CM / EBIT
  dfl: number;               // EBIT / (EBIT − Interest)
  dcl: number;               // DOL × DFL
}
function calculateLeverage(input: LeverageInput): LeverageResult;
```

## 9. Data Lineage

### §6.1 Screen Item Traceability

| Screen Item | View Model Field | Formula / Rule | fn-formula.md |
|---|---|---|---|
| Slider DSO | `giaDinhDSO` | BR-WC-01 | — |
| Slider DPO | `giaDinhDPO` | BR-WC-02 | — |
| Slider Tỷ lệ vay (D/V) | `giaDinhTyLeVay` | BR-CS-01 | #88 WACC |
| ROE mô phỏng | `roeMoPhong` | BR-SIM-01 · ALGO-CFN004-01 | #30 ROE |
| WACC mô phỏng | `waccMoPhong` | BR-SIM-02 · ALGO-CFN004-01 | #88 WACC |
| FCFE mô phỏng | `fcfeMoPhong` | BR-WC-03 · ALGO-CFN004-01 | #152 FCFE · #166 FCFE_residual |
| Gợi ý chiến lược VN | `deXuatChienLuoc` | BR-WC-03 (gap analysis) | — |
| APV (EBITDA stress) | `ebitdaMoPhong` | BR-CS-03 · ALGO-CFN004-02 | #152 FCFE |
| Trần lãi vay (NĐ132) | `tranLaiVayMoPhong` | BR-CS-02 (30%×EBITDA) | — |
| Lãi chắn thuế | `laiChanThueNam` | BR-CS-02 | — |
| Max APV | `maxApv` | BR-CS-03 · ALGO-CFN004-02 | — |
| PV thuê (tài chính) | `noThueGhiNhan` | BR-LV-01 · ALGO-CFN004-03 | #157 XIRR (lease rate solve) |
| Tài sản quyền sử dụng | `taiSanQuyenSuDung` | BR-LV-01 (ROU = PV payments) | — |
| Tổng lãi thời hạn thuê | `tongLaiThoiHanThue` | BR-LV-03 | — |
| Chi phí thuê tháng (hoạt động) | `chiPhiThueThang` | BR-LV-02 | — |
| DOL | `dol` | BR-LV-06 · ALGO-CFN004-04 | — |
| DFL | `dfl` | BR-LV-05 · ALGO-CFN004-04 | #395 DFL |
| DCL | `dcl` | BR-LV-07 · ALGO-CFN004-04 | #93 DCL |
| Điểm hòa vốn | `diemHoaVon` | BR-LV-08 · ALGO-CFN004-04 | — |
| Biên an toàn | `bienAnToan` | BR-LV-09 · ALGO-CFN004-04 | — |
| Heatmap ROE | `heatmap` | BR-SIM-01 (3×3 DSO×D/V matrix) | #30 ROE |
| Saved Plans | `savedPlans` | StrategicPlan entity | — |
| Kế hoạch chiến lược | `Cfo004SavedPlan` | Entity: id, ten, dso, dpo, tyLeVay, roe, wacc, fcfe | — |

### §6.2 Domain Traceability Summary

```
DSO ──────────────────┐
DPO ──────────────────┼──→ ΔWC ───→ FCFE ─────────────────────────┐
D/V ───────────────────────────────────────────────────────────────┐  │
                                                               │  │
Ke (Re) ───────────────────┐                                    │  │
Rd (pre-tax Kd) ───────────┼──→ WACC ─────────────────────────┐ │  │
CIT (20%) ─────────────────┤                                    │ │  │
EBIT ──────────────────────┼──→ NOPAT ──────────────────────┐  │ │  │
                                                               │  │  │
D/A ──────────────────────────────────────────────────────┐    │  │  │
ΔNWC ← (DSO, DPO) ───────────────────────────────────────┘    │  │  │
Net Borrowing ← D/V ─────────────────────────────────────────┘  │  │
ΔDebt ← D/V ───────────────────────────────────────────────────┘  │
                                                                            │
FCFE = NOPAT + D&A − CapEx − ΔNWC − NetBorrowing + ΔDebt ────────────────┘
                          │
                          ▼
              Gợi ý chiến lược tiếng Việt (gap analysis)

EBITDA ─────────────────────────────────────────────────────────┐
Interest (actual) ───┬──→ InterestAllowed = min(actual, 0.3×EBITDA)    │
                      │                                            │
                      ▼                                            │
          TaxShield = InterestAllowed × CIT (20%) ──────────────┘
                       │
                       ▼
          APV = EBITDA×(1−CIT)/WACC + PV(TaxShield) ──→ MaxAPV

Lease Payments ───→ PV(Lease) ──→ ROU Asset (tài chính)
                              └──→ Rent Expense (hoạt động)

Revenue ───→ CM = Revenue × (1 − bienDoi%) ──→ DOL = CM/EBIT
EBIT ──────────────────────────────────────────┼──→ DFL = EBIT/(EBIT−Interest)
Interest (Tab4) ───────────────────────────────┴──→ DCL = DOL × DFL

Revenue ───→ FixedCost = CM − EBIT ──→ Breakeven = FixedCost / CM_ratio
                                             └──→ MoS = (Revenue − Breakeven) / Revenue
```

### §6.3 I18N Key Coverage

| Key | Screen tab | Vietnamese |
|---|---|---|
| `cfn004.tab1.title` | Tab 1 | Vốn lưu động (What-if) |
| `cfn004.tab2.title` | Tab 2 | Cơ cấu vốn / APV |
| `cfn004.tab3.title` | Tab 3 | Thuê vs Mua |
| `cfn004.tab4.title` | Tab 4 | Đòn bẩy & Hòa vốn |
| `cfn004.dso.label` | Tab 1 | Số ngày phải thu (DSO) |
| `cfn004.dpo.label` | Tab 1 | Số ngày phải trả (DPO) |
| `cfn004.tyLevay.label` | Tab 1 | Tỷ lệ vay (D/V) |
| `cfn004.roe.label` | Tab 1/4 | ROE (%) |
| `cfn004.wacc.label` | Tab 1/2 | WACC (%) |
| `cfn004.fcfe.label` | Tab 1 | FCFE (tỷ VND) |
| `cfn004.ebitda.label` | Tab 2 | EBITDA (tỷ VND) |
| `cfn004.apv.label` | Tab 2 | APV (tỷ VND) |
| `cfn004.tranLaiVay.label` | Tab 2 | Trần lãi vay (NĐ132) |
| `cfn004.dol.label` | Tab 4 | Đòn bẩy hoạt động (DOL) |
| `cfn004.dfl.label` | Tab 4 | Đòn bẩy tài chính (DFL) |
| `cfn004.dcl.label` | Tab 4 | Đòn bẩy kết hợp (DCL) |
| `cfn004.hoaVon.label` | Tab 4 | Điểm hòa vốn (tỷ VND) |
| `cfn004.moS.label` | Tab 4 | Biên an toàn (%) |
| `cfn004.lease.compare.label` | Tab 3 | So sánh thuê vs mua |
| `cfn004.scenario.coso` | Tab 2 | Cơ sở (0%) |
| `cfn004.scenario.stress_vua` | Tab 2 | Stress vừa (−15%) |
| `cfn004.scenario.stress_nang` | Tab 2 | Stress nặng (−30%) |

## 10. Service Algorithm Index
| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-CFN004-01 | `simulateWorkingCapital` | DSO, DPO, D/V, baseline params | WC effect, FCFE, WACC, ROE | `cfo004.a.vm.ts` `fallbackSimulateWc()` |
| ALGO-CFN004-02 | `calculateAPV` | EBITDA stress, interest, WACC, CIT | APV firm value, tax shield | `cfo004.a.vm.ts` computed `maxApv` |
| ALGO-CFN004-03 | `compareLeaseVsBuy` | payment schedule, discount rate, asset price | PV lease, ROU, total interest | `cfo004.a.vm.ts` computed `noThueGhiNhan` |
| ALGO-CFN004-04 | `calculateLeverage` | Revenue, EBIT, Interest, bienDoi% | DOL, DFL, DCL, breakeven, MoS | `cfo004.a.vm.ts` computed `dol`/`dfl`/`dcl` |
| ALGO-005 | Extended DuPont ROE | ROA, D/E, Kd_aftertax, CIT | ROE | `fn-formula.md #30` |
| ALGO-006 | WACC formula | We, Wd, Ke, Kd, CIT | WACC | `fn-formula.md #147` · `formula_catalog.py #88` |
| ALGO-007 | FCFE | NOPAT, D&A, CapEx, ΔNWC, ΔNetBorrowing | FCFE | `fn-formula.md #152` · `formula_catalog.py #166` |
| ALGO-008 | NĐ132 Interest cap | EBITDA_stressed, actual_interest | allowed_interest | BR-CS-02 |
| ALGO-009 | Lease PV | payment schedule, discount rate | PV(payments) | BR-LV-03 |
| ALGO-010 | DFL | EBIT, Interest | DFL | `fn-formula.md #395` |
| ALGO-011 | DCL | DOL, DFL | DCL | `fn-formula.md #93` |
| ALGO-012 | NOPAT | EBIT, CIT rate | NOPAT | `fn-formula.md #114` |
