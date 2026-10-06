# CFN-003 — Domain Design

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | CFN (CFO Analysis) |
| Sub-domain | Capital Budgeting |
| Sub-domain Type | Core |
| Business Logic Pattern | Domain Model |
| Architecture | Ports & Adapters |
| Screen mapping | CFN-003 (parent) → CFN-004 (compare projects) |

## 2. Domain Events

| Event | Description |
|---|---|
| `ProjectEvaluated` | NPV/IRR/Payback computed for a project; emitted after UC-CFO-031 flow completes |
| `ProjectSaved` | InvestmentProject persisted to storage; emitted after POST /cfo/projects |
| `ProjectDeleted` | InvestmentProject removed from storage; emitted after DELETE /cfo/projects/{id} |
| `WACCChanged` | SET-CFO-101 WACC updated; triggers recompute of NPV for all saved projects |

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| `InvestmentProject` | Aggregate root representing a capital investment proposal under appraisal | SPEC.md §7 · entity/design.md |
| `CashFlowEntry` | Single-year projected cash flow row within an InvestmentProject | SPEC.md §7 · entity/design.md |
| `CashFlowSchedule` | Ordered collection of CashFlowEntry forming the project's timeline | SPEC.md §7 |
| `NPV` | Net Present Value — sum of discounted cash inflows minus initial outlay | fn-formula.md §6 (#154) |
| `IRR` | Internal Rate of Return — discount rate that zeroes out NPV | fn-formula.md §6 (#157) |
| `PaybackPeriod` | Elapsed years before cumulative undiscounted cash flows recover I₀ | fn-formula.md §6 (#181) |
| `DiscountedPayback` | Elapsed years before cumulative discounted cash flows recover I₀ | fn-formula.md §6 |
| `ProfitabilityIndex` | PV(inflows) / I₀ — accept if PI > 1 | fn-formula.md §6 (#183) |
| `KetLuan` | Investment recommendation derived from NPV and IRR vs WACC | SPEC.md §8 |
| `LaiSuatChietKhau` | Discount rate — defaults to WACC from SET-CFO-101, manually overridable | fn-formula.md §2 |
| `WACC` | Weighted Average Cost of Capital — default discount rate source | fn-formula.md §2 · SET-CFO-101 |

## 4. Value Objects

### ChiPhiDauTu

| Field | Type | Invariant |
|---|---|---|
| value | MonetaryAmount (VND) | > 0; I₀ = CapEx at t=0 |

### LaiSuatChietKhau

| Field | Type | Invariant |
|---|---|---|
| value | Percentage | 0 < value < 100; default = WACC from SET-CFO-101 |
| source | string | "SET-CFO-101" \| "manual" |

### NPV

| Field | Type | Formula |
|---|---|---|
| value | MonetaryAmount | Σ CF_t/(1+r)^t − I₀ (#154) |
| isPositive | boolean | NPV > 0 |
| formulaId | string | #154 |

### IRR

| Field | Type | Formula |
|---|---|---|
| value | Percentage | solve r where NPV(r) = 0 (#157) |
| isConverged | boolean | true if Newton-Raphson converges within tol=1e-10, max=100 iterations |
| note | string | null if converged; "IRR khong hoi tu" if not |
| formulaId | string | #157 |

### ThoiGianHoanVon

| Field | Type | Formula |
|---|---|---|
| value | number (years) | smallest t where Σ CF_i ≥ I₀ (#181) |
| isExact | boolean | true if Σ CF at t-1 < I₀ ≤ Σ CF at t |
| formulaId | string | #181 |

### ThoiGianHoanVonChietKhau

| Field | Type | Formula |
|---|---|---|
| value | number (years) | smallest t where Σ CF_i/(1+r)^i ≥ I₀ |
| isExact | boolean | true if cumulative discounted CF at t-1 < I₀ ≤ at t |

### ChiSoSinhLoi

| Field | Type | Formula |
|---|---|---|
| value | ratio | PV(inflows) / I₀ (#183) |
| isAcceptable | boolean | PI > 1 |

### KetLuan

| Field | Type | Rule |
|---|---|---|
| value | enum KetLuan | NEN_DAU_TU / CAN_NHAC / KHONG_NEN |
| label | string | "Nen dau tu" / "Can nhac" / "Khong nen" |
| color | string | xanh / vang / do |
| npvCondition | boolean | NPV > 0 |
| irrCondition | boolean | IRR > LaiSuatChietKhau |
| rule | string | NPV>0 AND IRR>WACC → NEN; NPV>0 OR IRR>WACC → CAN; else → KHONG |

## 5. Entity & Aggregate Root

### InvestmentProject (Aggregate Root)

| Field | Type | Validation | Description |
|---|---|---|---|
| projectId | UUID | PK, auto | Project identity |
| organizationId | UUID | required | Owning organization |
| tenDuAn | string | required, unique/org+year | Project name |
| moTaDuAn | string | nullable | Description: scale, duration, location, objectives |
| chiPhiDauTu | ChiPhiDauTu | > 0 | I₀ = CapEx at t=0, VND |
| laiSuatChietKhau | LaiSuatChietKhau | (0, 100) | Discount rate; default from SET-CFO-101 |
| cashFlows | CashFlowEntry[] | min 1 entry | Year-by-year projected cash flows |
| npv | NPV | computed | Net Present Value |
| irr | IRR | nullable, computed | Internal Rate of Return |
| paybackPeriod | ThoiGianHoanVon | computed | Payback period (undiscounted) |
| discountedPayback | ThoiGianHoanVonChietKhau | computed | Discounted payback |
| profitabilityIndex | ChiSoSinhLoi | computed | PI |
| conclusion | KetLuan | computed | Recommendation |
| status | ProjectStatus | default DRAFT | DRAFT / EVALUATED / APPROVED |
| createdAt | datetime | required | Creation timestamp |
| updatedAt | datetime | required | Last modification |
| createdBy | UUID | required | Actor who created |

**Invariant:** projectId persists across sessions. npv, irr, paybackPeriod are recomputed whenever LaiSuatChietKhau changes.

### CashFlowEntry

| Field | Type | Validation | Description |
|---|---|---|---|
| id | UUID | PK, auto | Entry identity |
| projectId | UUID | FK | Parent InvestmentProject |
| year | integer | 1 to N | Year index |
| cashFlow | MonetaryAmount | required | Net cash flow for year N, VND |
| discountFactor | number | computed | 1/(1+r)^year |
| presentValue | MonetaryAmount | computed | CF × discountFactor |
| cumulative | MonetaryAmount | computed | Σ CF_i (undiscounted) |
| discountedCumulative | MonetaryAmount | computed | Σ CF_i/(1+r)^i |

### CashFlowSchedule

| Field | Type | Description |
|---|---|---|
| id | UUID | PK |
| projectId | UUID | FK |
| entries | CashFlowEntry[] | Ordered timeline |
| totalPV | MonetaryAmount | Σ presentValue |
| cumulativePath | MonetaryAmount[] | For chart rendering |
| discountedCumulativePath | MonetaryAmount[] | For discounted payback chart |

### Enums

#### KetLuan

| Value | i18n key | Color | Rule |
|---|---|---|---|
| NEN_DAU_TU | CFN003_RECOMMEND_INVEST | xanh | NPV > 0 AND IRR > WACC |
| CAN_NHAC | CFN003_RECOMMEND_CONSIDER | vang | NPV > 0 OR IRR > WACC |
| KHONG_NEN | CFN003_RECOMMEND_REJECT | do | NPV <= 0 AND IRR <= WACC |

#### ProjectStatus

| Value | i18n key | Description |
|---|---|---|
| DRAFT | CFN003_STATUS_DRAFT | Nhap — input in progress, not yet evaluated |
| EVALUATED | CFN003_STATUS_EVALUATED | Da danh gia — NPV/IRR computed |
| APPROVED | CFN003_STATUS_APPROVED | Da duyet — CFO approved |

## 6. Business Rules & Invariants

| Rule ID | Statement | Priority |
|---|---|---|
| BR-CFN003-01 | ChiPhiDauTu > 0 | MUST |
| BR-CFN003-02 | cashFlows must contain at least 1 entry | MUST |
| BR-CFN003-03 | LaiSuatChietKhau ∈ (0, 100) | MUST |
| BR-CFN003-04 | Default LaiSuatChietKhau = WACC from SET-CFO-101 | DEFAULT |
| BR-CFN003-05 | NPV > 0 AND IRR > WACC → KetLuan = NEN_DAU_TU | MUST |
| BR-CFN003-06 | NPV > 0 OR IRR > WACC → KetLuan = CAN_NHAC | MUST |
| BR-CFN003-07 | NPV <= 0 AND IRR <= WACC → KetLuan = KHONG_NEN | MUST |
| BR-CFN003-08 | IRR solver: Newton-Raphson, tol=1e-10, max 100 iterations; if not converged, irr.value = null | MUST |
| BR-CFN003-09 | IRR not converged → display warning "IRR khong hoi tu — kiem tra dong tien" | MUST |
| BR-CFN003-10 | projectId persists across sessions; npv/irr recompute on WACC change | INVARIANT |
| BR-CFN003-11 | TenDuAn unique per organization per year | INVARIANT |

## 7. Domain State (LOCKED scenario)

A locked InvestmentProject has status = APPROVED. When WACC changes:

```
WACCChanged event received
  → For each InvestmentProject where status = APPROVED:
      → flag as "stale" (WACC drift detected)
      → do NOT auto-recompute — require explicit re-evaluation by CFO
      → display "WACC da thay doi, can xem lai du an" banner
```

## 8. Domain Service

```typescript
// TypeScript signatures

interface IInvestmentAppraisalService {
  // UC-CFO-031: Evaluate a single project
  evaluate(command: EvaluateCommand): EvaluateResult;

  // UC-CFO-032: Compare multiple projects
  compare(projectIds: string[]): CompareResult;

  // UC-CFO-033: Persist a project
  save(command: CreateProjectCommand): ProjectDTO;
  update(command: UpdateProjectCommand): ProjectDTO;
  delete(command: DeleteProjectCommand): void;

  // List saved projects
  findAll(query: ProjectQuery): ProjectDTO[];
  findById(projectId: string): ProjectDTO | null;

  // WACC recompute
  recomputeAll(): void;
  recomputeStale(): number;
}

interface EvaluateCommand {
  initialInvestment: number;    // ChiPhiDauTu
  discountRate: number;         // LaiSuatChietKhau (%)
  cashFlows: number[];           // CF_1..CF_N
  projectName?: string;          // TenDuAn
}

interface EvaluateResult {
  npv: number;
  irr: number | null;
  paybackPeriod: number;
  discountedPaybackPeriod: number | null;
  profitabilityIndex: number;
  conclusion: 'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN';
  cashFlowSchedule: CashFlowScheduleDTO[];
}

interface CashFlowScheduleDTO {
  year: number;
  cashFlow: number;
  discountFactor: number;
  presentValue: number;
  cumulative: number;
  discountedCumulative: number;
}

interface CompareResult {
  projects: ProjectDTO[];
  npvRank: number[];
  irrRank: number[];
  paybackRank: number[];
  piRank: number[];
}

interface ProjectDTO {
  projectId: string;
  tenDuAn: string;
  moTaDuAn: string | null;
  initialInvestment: number;
  discountRate: number;
  cashFlows: CashFlowScheduleDTO[];
  npv: number | null;
  irr: number | null;
  paybackPeriod: number | null;
  discountedPaybackPeriod: number | null;
  profitabilityIndex: number | null;
  conclusion: 'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN';
  status: 'DRAFT' | 'EVALUATED' | 'APPROVED';
  createdAt: string;
  updatedAt: string;
}
```

## 9. Data Lineage

```
WACC (SET-CFO-101)
  └── LaiSuatChietKhau.value (default)
        ├── NPV.value = Σ CF_t/(1+r)^t − I₀  [#154]
        ├── IRR.value = solve(NPV=0)         [#157]
        ├── ThoiGianHoanVon.value            [#181]
        ├── ThoiGianHoanVonChietKhau.value   [#181 variant]
        └── ChiSoSinhLoi.value = PV(inflows)/I₀ [#183]
              └── KetLuan.value
                    ├── NPV > 0 AND IRR > WACC → NEN_DAU_TU
                    ├── NPV > 0 OR IRR > WACC → CAN_NHAC
                    └── else → KHONG_NEN
```

### §6.1 Screen Item Traceability

| Screen Item | Domain Concept | VO / Entity | Source |
|---|---|---|---|
| Tên dự án | TenDuAn | InvestmentProject.tenDuAn | user |
| Chi phí đầu tư ban đầu | ChiPhiDauTu | InvestmentProject.chiPhiDauTu | user |
| Lãi suất chiết khấu | LaiSuatChietKhau | InvestmentProject.laiSuatChietKhau | SET-CFO-101 / user |
| Grid dòng tiền | CashFlowEntry[] | InvestmentProject.cashFlows | user |
| NPV | NPV | InvestmentProject.npv | UC-CFN-031 |
| IRR | IRR | InvestmentProject.irr | UC-CFN-031 |
| Thời gian hoàn vốn | ThoiGianHoanVon | InvestmentProject.paybackPeriod | UC-CFN-031 |
| Khuyến nghị | KetLuan | InvestmentProject.conclusion | UC-CFN-031 |
| Nút Tính toán | EvaluateCommand | — | UC-CFN-031 |
| Nút Lưu dự án | CreateProjectCommand | — | UC-CFN-033 |
| Nút So sánh | CompareResult | — | UC-CFN-032 |

### §6.2 Domain Traceability Summary

| Domain Concept | File | Formula ID |
|---|---|---|
| NPV | fn-formula.md §6 | #154 |
| IRR (XIRR) | fn-formula.md §6 | #157 |
| Payback Period | fn-formula.md §6 | #181 |
| Discounted Payback | fn-formula.md §6 | — |
| Profitability Index | fn-formula.md §6 | #183 |
| WACC | fn-formula.md §2 | #88 |
| IRR Newton-Raphson | fn-formula.md §1 | #157 |

### §6.3 I18N Key Coverage

| i18n Key | VN | EN | Used By |
|---|---|---|---|
| CFN003_SCREEN_NAME | Thẩm định Dự án Đầu tư | Project Investment Appraisal | Screen title |
| CFN003_FIELD_TEN_DU_AN | Tên dự án | Project Name | InvestmentProject.tenDuAn |
| CFN003_FIELD_CHI_PHI_DAU_TU | Chi phí đầu tư ban đầu | Initial Investment | InvestmentProject.chiPhiDauTu |
| CFN003_FIELD_LAI_SUAT | Lãi suất chiết khấu | Discount Rate | InvestmentProject.laiSuatChietKhau |
| CFN003_FIELD_DONG_TIEN | Dòng tiền | Cash Flow | CashFlowEntry.cashFlow |
| CFN003_RESULT_NPV | NPV | NPV | InvestmentProject.npv |
| CFN003_RESULT_IRR | IRR | IRR | InvestmentProject.irr |
| CFN003_RESULT_PAYBACK | Thời gian hoàn vốn | Payback Period | InvestmentProject.paybackPeriod |
| CFN003_RECOMMEND_INVEST | Nên đầu tư | Invest | KetLuan.NEN_DAU_TU |
| CFN003_RECOMMEND_CONSIDER | Cân nhắc | Consider | KetLuan.CAN_NHAC |
| CFN003_RECOMMEND_REJECT | Không nên đầu tư | Reject | KetLuan.KHONG_NEN |
| CFN003_STATUS_DRAFT | Nháp | Draft | ProjectStatus.DRAFT |
| CFN003_STATUS_EVALUATED | Đã đánh giá | Evaluated | ProjectStatus.EVALUATED |
| CFN003_STATUS_APPROVED | Đã duyệt | Approved | ProjectStatus.APPROVED |
| CFN003_BTN_CALCULATE | Tính toán | Calculate | Action |
| CFN003_BTN_SAVE | Lưu dự án | Save Project | Action |
| CFN003_BTN_COMPARE | So sánh dự án | Compare Projects | Action |
| CFN003_BTN_EXPLAIN | Giải thích | Explain | Action |
| CFN003_ERR_IRR_NOT_CONVERGED | Không tính được IRR — kiểm tra dòng tiền | IRR did not converge — check cash flows | IRR exception |
| CFN003_ERR_NO_WACC | Chưa cấu hình WACC | WACC not configured | WACC missing |
| CFN003_WARN_WACC_CHANGED | WACC đã thay đổi, cần xem lại dự án | WACC changed, review required | WACC drift |

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-NPV-001 | calculate_npv | initialInvestment, discountRate, cashFlows[] | {npv, cashFlowSchedule} | formula/native/calculate_npv.py |
| ALGO-IRR-001 | calculate_irr | cashFlows[], initialInvestment | {irr, isConverged, note} | formula/native/calculate_irr.py |
| ALGO-IRR-002 | calculate_xirr | cashFlows[], dates[], initialInvestment | {xirr, isConverged} | formula/native/calculate_xirr.py |
| ALGO-PB-001 | calculate_payback_period | initialInvestment, cashFlows[] | {paybackPeriod, isExact} | formula/native/calculate_payback.py |
| ALGO-DPB-001 | calculate_discounted_payback | initialInvestment, discountRate, cashFlows[] | {discountedPayback, isExact} | formula/native/calculate_payback.py |
| ALGO-PI-001 | calculate_profitability_index | initialInvestment, discountRate, cashFlows[] | {pi, isAcceptable} | formula/native/calculate_pi.py |
| ALGO-CONC-001 | determine_conclusion | npv, irr, wacc | KetLuan | domain/service/conclusion_service.py |
| ALGO-WACC-001 | get_wacc | organizationId | WACCDTO | domain/service/wacc_service.py (SET-CFO-101) |
| ALGO-SCHED-001 | build_cash_flow_schedule | cashFlows[], discountRate, initialInvestment | CashFlowScheduleDTO[] | domain/service/schedule_service.py |
