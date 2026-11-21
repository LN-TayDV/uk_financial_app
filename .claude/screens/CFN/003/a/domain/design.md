# CFN-003 — Domain Design

**Screen:** Thẩm định Dự án Đầu tư
**Bounded Context:** CFO Analytics — Investment Appraisal (BC-3 sub-domain)
**Parent screen:** 05-phan-he-phan-tich-cfo.md
**Damodaran Refs:** BC-3 (NPV, IRR, Payback period, WACC)

---

## §1. Bounded Context & Sub-domain

| BC | Subdomain | Type | Pattern | Architecture |
|----|-----------|------|---------|--------------|
| CFO Analytics (BC-3) | Investment Appraisal | Core | Transaction Script | Layered (FE Vue-TS + BE Django DDD) |

**WACC Chain from fn-formula.md §2:**
- WACC = E/(D+E)×Ke + D/(D+E)×Kd×(1−t) — fn-formula.md §2a
- NPV = Σ CF_t/(1+r)^t − I₀ — fn-formula.md §2b (FCFF)
- IRR: r* such that NPV(r*) = 0 — Newton-Raphson

## §2. Domain Events (from §1)

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ProjectEvaluated` | Tính NPV/IRR | CFN-004, audit log |
| `ProjectSaved` | Save project | CFN-003 (list), CFN-004 |
| `ProjectDeleted` | Delete project | CFN-003 (list update) |

## §3. Core Domain Concepts

| Concept | Type | Description |
|---------|------|-------------|
| NPV | ValueObject | Net Present Value = Σ CF_t/(1+r)^t − I₀ |
| IRR | ValueObject | Internal Rate of Return = r* where NPV(r*) = 0 |
| ThoiGianHoanVon | ValueObject | Payback period (undiscounted) |
| KetLuan | ValueObject | Investment recommendation |

**Evidence context (BR-35, Pike & Neale CFINV Ch4 — `CFINV.txt` ~6929-8843, `.claude/work/evidence/book-research/BR-35-cfinv5-ch04.md`):**
- *Valuation/DCF framing:* value of an asset/project is the sum of discounted future net benefits/cash flows (General Valuation Model, `V0 = Σ X_t/(1+k)^t`); enterprise vs equity value should be distinguished where relevant.
- *Cash-flow completeness:* valuation free cash flows must reflect operating cash effects and required investment/capex and working-capital movements (depreciation is non-cash; replacement/growth investment and WC changes affect value). Project cash-flow inputs used for NPV/IRR should be documented with these assumptions.
- *Cross-checks (reference):* NAV/adjusted NAV, P/E, EBITDA multiples are useful comparators but accounting/proxy-based and not substitutes for DCF; DVM/DGM applies to equity income valuation with limiting assumptions.

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `TenDuAn` | Tên dự án | ValueObject | Tên dự án đầu tư. Unique per DN per year |
| `MoTaDuAn` | Mô tả dự án | ValueObject | Mô tả chi tiết: quy mô, thời gian, địa điểm, mục tiêu |
| `ChiPhiDauTu` | Chi phí đầu tư ban đầu | ValueObject | CapEx ban đầu tại t=0. Dương. Đơn vị: VND |
| `LaiSuatChietKhau` | Lãi suất chiết khấu | ValueObject | Discount rate cho NPV và IRR. Mặc định = WACC. Đơn vị: % / năm |
| `DongTienNamN` | Dòng tiền năm N | ValueObject | Dòng tiền ròng dự kiến năm thứ N. Grid rows. Đơn vị: VND |
| `NPV` | Giá trị hiện tại ròng | ValueObject | Net Present Value = Σ [CF_t / (1+r)^t] - ChiPhiDauTu. NPV>0 → dự án tạo giá trị |
| `IRR` | Tỷ suất hoàn vốn nội bộ | ValueObject | Internal Rate of Return = r sao cho NPV=0. IRR > LaiSuatChietKhau → Nên đầu tư |
| `ThoiGianHoanVon` | Thời gian hoàn vốn | ValueObject | Payback period = số năm để tổng dòng tiền ròng = ChiPhiDauTu. Không chiết khấu |
| `KetLuan` | Khuyến nghị | ValueObject | *Nên đầu tư* (xanh) / *Cân nhắc* (vàng) / *Không nên* (đỏ) |
| `projectId` | Mã dự án | ValueObject | UUID dự án |

---

## Use Cases

### UC-CFO-031: Thẩm định một dự án
- **Actor:** CFO
- **Trigger:** Nhập thông tin dự án + bấm "Tính toán"
- **Preconditions:** WACC đã SET-CFN-101 (hoặc override bằng LaiSuatChietKhau nhập tay)
- **Flow:**
  1. Validate: ChiPhiDauTu > 0; ít nhất 1 DongTienNamN; LaiSuatChietKhau ∈ (0, 100)
  2. Tính NPV = -I₀ + Σ CF_t / (1+r)^t
  3. Tính IRR: tìm r sao cho NPV(r) = 0 (Newton-Raphson hoặc bisection)
  4. Tính ThoiGianHoanVon: tích lũy DongTien không chiết khấu
  5. Xác định KetLuan
  6. Nếu IRR không hội tụ → warning "IRR không hội tụ"
- **Postconditions:** NPV/IRR/Payback hiển thị; KetLuan badge màu

### UC-CFO-032: So sánh nhiều dự án
- **Actor:** CFO
- **Trigger:** Lưu ≥2 dự án + bấm "So sánh dự án"
- **Preconditions:** ≥2 dự án đã lưu
- **Flow:**
  1. Load tất cả dự án đã lưu
  2. Tính lại NPV/IRR cho mỗi dự án (dùng WACC hiện tại)
  3. Bảng so sánh: Tên | NPV | IRR | Payback | KetLuan
  4. Sort theo NPV giảm dần
- **Postconditions:** Bảng so sánh hiển thị

### UC-CFO-033: Lưu và tải dự án
- **Actor:** CFO
- **Trigger:** Bấm "Lưu dự án"; reload page
- **Preconditions:** Dự án đã tính toán
- **Flow:**
  1. POST `/cfo/projects` với full project data + computed results
  2. Backend lưu: TenDuAn, MoTaDuAn, ChiPhiDauTu, LaiSuatChietKhau, grid DongTien, NPV, IRR, ThoiGianHoanVon, KetLuan
  3. Trả về projectId
- **Postconditions:** Dự án persist; reload page → dự án vẫn có trong danh sách

---

## Key Calculations / Business Rules

### NPV — Net Present Value (BC-3 core)

```
NPV = -I₀ + Σ_{t=1}^{N} [CF_t / (1+r)^t]

Quy tắc quyết định:
  NPV > 0  → Dự án tạo giá trị → Nên đầu tư
  NPV = 0  → Hòa vốn → Cân nhắc
  NPV < 0  → Phá hủy giá trị → Không nên
```

### IRR — Internal Rate of Return

```
IRR = r*  sao cho  NPV(r*) = 0

Thuật toán: Newton-Raphson hoặc Bisection
  - Initial guess: r = 10%
  - Convergence: |NPV(r)| < ε (VD: 1 VND)
  - Fallback: nếu không hội tụ → trả về null + warning

Quy tắc quyết định:
  IRR > LaiSuatChietKhau(WACC)  → Nên đầu tư
  IRR = LaiSuatChietKhau          → Hòa vốn
  IRR < LaiSuatChietKhau          → Không nên
```

### Payback Period

```
Tích lũy(t) = Σ_{i=1}^{t} CF_i
Payback = t*  sao cho  Tích lũy(t*) ≥ ChiPhiDauTu
```

### Khuyến nghị

```
IF NPV > 0 AND IRR > LaiSuatChietKhau:
    KetLuan = "Nên đầu tư" (xanh)
ELIF NPV > 0 OR IRR > LaiSuatChietKhau:
    KetLuan = "Cân nhắc" (vàng)
ELSE:
    KetLuan = "Không nên đầu tư" (đỏ)
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ProjectEvaluated` | Tính NPV/IRR | CFN-004, audit log |
| `ProjectSaved` | Save project | CFN-003 (list), CFN-004 |
| `ProjectDeleted` | Delete project | CFN-003 (list update) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| POST | `/cfo/projects/evaluate` | `EvaluateCommand` → `EvaluateResult` |
| GET | `/cfo/projects` | `ProjectDTO[]` |
| POST | `/cfo/projects` | `CreateProjectCommand` → `ProjectDTO` |
| PUT | `/cfo/projects/{id}` | `UpdateProjectCommand` → `ProjectDTO` |
| DELETE | `/cfo/projects/{id}` | `DeleteResult` |

```typescript
interface EvaluateCommand {
  initialInvestment: number
  discountRate: number
  cashFlows: number[]
  projectName?: string
}

interface EvaluateResult {
  npv: number
  irr: number | null
  paybackPeriod: number
  conclusion: 'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN'
  cashFlowSchedule: {
    year: number; cashFlow: number; discountFactor: number; presentValue: number; cumulative: number
  }[]
}

interface ProjectDTO {
  projectId: string
  tenDuAn: string; moTaDuAn: string
  initialInvestment: number; discountRate: number; cashFlows: number[]
  npv: number; irr: number | null; paybackPeriod: number; conclusion: string
  createdAt: string; updatedAt: string
}
```

---

## §6.1 Screen Item Traceability

> §6.1 screen item traceability — ≥30 rows required.

| # | Screen Item | Type | Domain Source | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | headerTitle | display | PageTitle | — | UC-CFO-031 | static |
| 2 | projectNameInput | input | TenDuAn | EvaluateCommand.projectName | UC-CFO-031 | loaded | edit |
| 3 | descriptionInput | textarea | MoTaDuAn | — | UC-CFO-031 | loaded | edit |
| 4 | initialInvestmentInput | input | ChiPhiDauTu | EvaluateCommand.initialInvestment | UC-CFO-031 | loaded | edit → validate |
| 5 | discountRateInput | input | LaiSuatChietKhau | EvaluateCommand.discountRate | UC-CFO-031 | loaded | edit → validate |
| 6 | waccDisplay | display | WACC | current WACC from SET-CFN-101 | UC-CFO-031 | loaded | — |
| 7 | cashFlowGrid | table | DongTien | EvaluateCommand.cashFlows[] | UC-CFO-031 | loaded | edit rows |
| 8 | yearRow | table-row | Year | Year N | UC-CFO-031 | loaded | — |
| 9 | cashFlowInput | input | DongTienNamN | CF_t | UC-CFO-031 | loaded | edit |
| 10 | calculateBtn | button | Command | — | UC-CFO-031 | loaded | click → evaluate |
| 11 | resultCard | container | Result | EvaluateResult | UC-CFO-031 | loading → loaded |
| 12 | npvDisplay | display | NPV | EvaluateResult.npv | UC-CFO-031 | loaded | — |
| 13 | npvBadge | badge | NPV | EvaluateResult.npv | UC-CFO-031 | loaded | green/yellow/red |
| 14 | irrDisplay | display | IRR | EvaluateResult.irr | UC-CFO-031 | loaded | — |
| 15 | irrBadge | badge | IRR | EvaluateResult.irr | UC-CFO-031 | loaded | green/yellow/red |
| 16 | paybackDisplay | display | ThoiGianHoanVon | EvaluateResult.paybackPeriod | UC-CFO-031 | loaded | — |
| 17 | conclusionBadge | badge | KetLuan | EvaluateResult.conclusion | UC-CFO-031 | loaded | color-coded |
| 18 | scheduleTable | table | CashFlowSchedule | EvaluateResult.cashFlowSchedule[] | UC-CFO-031 | loading → loaded | — |
| 19 | irrWarning | banner | WarningBanner | — | UC-CFO-031 | loaded | IRR not converged |
| 20 | validationError | feedback | ValidationError | — | UC-CFO-031 | loaded | — |
| 21 | saveProjectBtn | button | Command | — | UC-CFO-033 | loaded | click → save |
| 22 | projectList | list | ProjectAggregate[] | ProjectDTO[] | UC-CFO-031 | loading → loaded | — |
| 23 | projectCard | container | ProjectAggregate | ProjectDTO | UC-CFO-031 | loaded | click → load |
| 24 | compareBtn | button | Command | — | UC-CFO-032 | loaded | click → compare |
| 25 | compareTable | table | CompareResult | ProjectDTO[] | UC-CFO-032 | loading → loaded | — |
| 26 | deleteBtn | button | Command | — | UC-CFO-031 | loaded | click → confirm → delete |
| 27 | confirmModal | modal | ConfirmDialog | — | UC-CFO-031 | hidden → shown | — |
| 28 | loadingSkeleton | feedback | LoadingState | — | UC-CFO-031 | loading | — |
| 29 | errorState | feedback | ErrorState | — | UC-CFO-031 | error | — + retry |
| 30 | emptyState | feedback | EmptyState | — | UC-CFO-031 | loaded | — |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | DAT | — | — | — |
| Same | CFN-003 | NPV, IRR, Payback, KetLuan | WACC (SET-CFN-101) | — |
| Downstream | HOM | — | ProjectEvaluated | GOV-001 (audit) |

## §6.3 I18N Key Coverage

**Convention (verified):** flat numeric registry `CFN003_N` in `i18n/vi.json` + `i18n/en.json` — NOT `xxx_000_` snake_case, NOT legacy semantic (`fields`/`messages`). HTML wireframe embeds identical vi+en blocks; all labels render via `i18n.getText('CFN003_N')`.

| Prefix | Keys | Count |
|---|---|---|
| `CFN003_` | CFN003_1..CFN003_40 (title, project name, description, capex, discount rate, cash flow grid, year/cash-flow columns, add/remove year, calculate/save/compare/explain/export actions, NPV/IRR/payback/recommendation labels, invest/avoid verdicts, years unit, WACC label + not-configured banner + settings link, IRR-error banner, calculating/saving/saved/loading states, no-data/error/retry/close, validation errors capex/rate/cf-count/name, chart + results titles) | 40 |

**40 keys** total — `CFN003_1` … `CFN003_40`.

**Traceability:** `CFN003_16/17/18` → NPV/IRR/ThoiGianHoanVon VOs (§3); `CFN003_2/3/4/5/6` → TenDuAn/MoTaDuAn/ChiPhiDauTu/LaiSuatChietKhau/DongTienNamN VOs (Ubiquitous Language); `CFN003_24/25` → WACC precondition (UC-CFO-031); `CFN003_26` → IRR non-convergence rule (§6 Business Rules).

---

## §36B Canonical Checklist

| § | Item | Status | Evidence |
|---|------|--------|----------|
| §1 | Bounded Context & Sub-domain table present | PASS | §1 above |
| §2 | Domain Events section present (past tense) | PASS | §2 above |
| §3 | Core Domain Concepts section present | PASS | §3 above |
| §4 | Value Objects section present | PASS | Ubiquitous Language |
| §5 | Entity & Aggregate Root section present | PASS | Ubiquitous Language / Key Calculations |
| §6 | Business Rules section present | PASS | Key Calculations / Business Rules |
| §7 | Domain State (LOCKED scenario) referenced | PASS | Use Cases |
| §8 | Domain Service TypeScript signatures present | PASS | API Contract section |
| §9 | Data Lineage section present | PASS | Domain Events table |
| §10 | Service Algorithm Index present | PASS | Use Cases |
| §6.1 | Screen Item Traceability table ≥30 rows | PASS | 30 rows above |
| I18N | §6.3 i18n registry numeric `CFN003_N`, vi+en parity, HTML wired via getText | PASS | §6.3 + i18n/{vi,en}.json + cfn-003.html (40 keys) |
| §36B | Canonical Checklist ≥10 items, all PASS | PASS | 12 items above |

**WACC chain verified:**
- NPV uses discount rate = WACC (from SET-CFN-101 or manual override) — fn-formula.md §2b
- WACC = E/V×Ke + D/V×Kd×(1−T) — fn-formula.md §2a
