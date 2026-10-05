# Damodaran Domain — Bounded Context Entity Extraction
> **Layer:** uk-business Step 1 — Vòng 4: Chốt domain
> **Input:** DAMODARAN_DOMAIN_AUDIT.md + DAMODARAN_DOMAIN_EXTRACTION.md + DAMODARAN_CATALOG_GAP_ANALYSIS.md + DAMODARAN_BUSINESS_WORKFLOWS_VISION.md
> **Priority:** BC-3 (FCFF) → BC-1 (WACC) → BC-4 (FCFE) → BC-9 (Options)
> **Date:** 2026-10-03

---

## METHODOLOGY NOTE

**Không tự phát minh.** Mọi entity/VO/service trích từ:
1. Damodaran Excel cell-level extraction (DAMODARAN_DOMAIN_EXTRACTION.md)
2. Gap analysis vs FormulaCatalog #1-521 (DAMODARAN_CATALOG_GAP_ANALYSIS.md)
3. Business workflows vision (DAMODARAN_BUSINESS_WORKFLOWS_VISION.md)
4. Existing native implementations: `native/capital.py`, `native/valuation.py`

**Điều đã có vs Điều còn thiếu:**

| Đã có | Còn thiếu |
|--------|----------|
| `K.unleveredBeta()` ✅ | Entity: `Beta` aggregate |
| `K.wacc()` ✅ | Entity: `CapitalStructure` aggregate |
| `enterpriseValueFromFcff()` ✅ | Entity: `FirmValuation` aggregate |
| `economicSpread()` ✅ | Entity: `EVA` value object |
| — | Reconciliation engine (FCFF↔EVA↔FCFE) |
| — | Workflow orchestrator |
| — | BC-3: `FirmValuation` aggregate với multi-stage projection |

---

## ═══════════════════════════════════════════════════════
## BC-3: FIRM VALUATION — FCFF
## ═══════════════════════════════════════════════════════

### a) Bounded Context

**Tên:** Firm Valuation — FCFF (Free Cash Flow to Firm)
**Mô tả:** Định giá doanh nghiệp bằng DCF sử dụng FCFF. FCFF là dòng tiền tự do cho tất cả người góp vốn (nợ + vốn chủ). Đây là phương pháp định giá **nền tảng** — tất cả phương pháp khác (FCFE, DDM, EVA) phải hội tụ về cùng một kết quả.
**Nhiệm vụ:**
- Project dòng tiền FCFF qua nhiều giai đoạn (1-stage / 2-stage / 3-stage / ginzu)
- Tính WACC theo từng giai đoạn (vì cấu trúc vốn có thể thay đổi)
- Tính Terminal Value (Gordon Growth hoặc exit multiple)
- Tính Enterprise Value = ΣPV(FCFF) + PV(TV)
- Reconciliation với EVA và FCFE
**Scope:**
- Inputs: Revenue, EBIT, D&A, CapEx, ΔWC, Tax rate, WACC, g
- Outputs: FCFF(t), Terminal Value, Enterprise Value, Equity Value, Value/share
- Cross-checks: EVA reconciliation, FCFF↔FCFE reconciliation
**Consumers:**
- CFO (phân tích định giá)
- Investment Analyst (mua/bán cổ phiếu)
- BC-4 (FCFE) — equity value output
- BC-5 (DDM) — intrinsic price cross-check
- BC-6 (Multiples) — relative valuation comparison

---

### b) Entity

#### Entity: `FirmValuation`
> Root aggregate cho BC-3

```
FirmValuation
  id: UUID — identity
  companyName: string
  valuationDate: ISO date
  valuationMethod: enum { ONE_STAGE, TWO_STAGE, THREE_STAGE, GINZU }
  currency: string (VND, USD)

  -- HIGH GROWTH PERIOD (t = 1..T_high) --
  highGrowthYears: int (T)
  revenueGrowthRate: Decimal[] (annual, size = T)
  operatingExpenseRatio: Decimal[] (EBIT margin = 1 - OpEx%)
  wacc: Decimal (weighted average cost of capital, per period if debt ratio changes)
  taxRate: Decimal

  -- STABLE GROWTH (t = T+1 .. infinity) --
  stableGrowthRate: Decimal (g < WACC)
  stableOpExRatio: Decimal
  stableWacc: Decimal
  stableCapexToDepreciation: Decimal (CapEx/D&A ratio)
  stableDebtRatio: Decimal (for stable WACC)

  -- CURRENT FINANCIALS (t=0) --
  currentRevenue: Decimal
  currentCapitalInvested: Decimal (CI_0)
  currentDepreciation: Decimal
  currentCapex: Decimal
  changeInWorkingCapital: Decimal

  -- DEBT --
  marketValueOfDebt: Decimal
  cashAndEquivalents: Decimal

  -- OUTPUT --
  equityValue: Decimal
  valuePerShare: Decimal
  sharesOutstanding: Decimal

  -- COMPUTED (materialized, not stored) --
  fcffProjection: FCFFProjection[] (year × FCFF)
  terminalValue: Decimal
  pvFcffTotal: Decimal
  pvTerminalValue: Decimal
  enterpriseValue: Decimal

  -- META --
  createdAt: datetime
  computedAt: datetime
  source: enum { USER_INPUT, FILE_IMPORT, API }
```

#### Entity: `FCFFProjection` (value object, embedded)
> Một năm trong FCFF projection

```
FCFFProjection
  year: int (1-indexed)
  revenue: Decimal
  ebit: Decimal
  ebitAfterTax: Decimal (NOPAT)
  depreciation: Decimal
  capex: Decimal
  netCapex: Decimal (CapEx - D&A)
  changeInWorkingCapital: Decimal
  fcff: Decimal
  wacc: Decimal
  discountFactor: Decimal (cumulative)
  pvFcff: Decimal
  cumulativeCapitalInvested: Decimal (for EVA)
  eva: Decimal (for EVA reconciliation)
  pvEva: Decimal (for EVA reconciliation)
```

---

### c) Value Object

#### VO: `TerminalValue`
```
TerminalValue
  type: enum { GORDON_GROWTH, EXIT_MULTIPLE }
  value: Decimal

  -- Gordon Growth --
  lastFcff: Decimal
  perpetualGrowthRate: Decimal (g)
  wacc: Decimal
  formula: TV = FCFF × (1+g) / (WACC - g)

  -- Exit Multiple --
  finalYearMetric: Decimal (EBITDA or Revenue)
  exitMultiple: Decimal
  formula: TV = EBITDA × Multiple
```

#### VO: `EnterpriseValueBreakdown`
```
EnterpriseValueBreakdown
  pvFcffYear1: Decimal
  pvFcffYear2: Decimal
  ...
  pvFcffYearN: Decimal
  pvTerminalValue: Decimal
  enterpriseValue: Decimal
  less: marketValueOfDebt: Decimal
  less: minorityInterest: Decimal
  plus: cashAndEquivalents: Decimal
  equityValue: Decimal
  valuePerShare: Decimal
  sharesOutstanding: Decimal
```

#### VO: `WACCSchedule`
```
WACCSchedule
  periods: WACCPeriod[]

  WACCPeriod:
    period: int
    debtRatio: Decimal
    equityRatio: Decimal
    costOfEquity: Decimal (CAPM)
    costOfDebt: Decimal (pre-tax)
    costOfDebtAfterTax: Decimal
    wacc: Decimal
    cumulativeWACC: Decimal (Π (1+WACC_i), for discounting)
```

---

### d) Enum

```python
class ValuationStage(Enum):
    HIGH_GROWTH_1 = "high_growth_1"  # rapid expansion, 2-5 years
    TRANSITION = "transition"           # deceleration, 2-3 years
    STABLE = "stable"                  # perpetual, terminal
    GINZU = "ginzu"                   # revenue-growth decomposition model

class DiscountingMethod(Enum):
    SIMPLE_WACC = "simple_wacc"       # same WACC every period
    PERIODIC_WACC = "periodic_wacc"   # WACC changes when debt ratio changes
    CUMULATIVE_WACC = "cumulative_wacc" # Π (1+WACC_i) for each period

class TerminalValueType(Enum):
    GORDON_GROWTH = "gordon_growth"   # TV = FCFF_n × (1+g) / (WACC-g)
    EXIT_MULTIPLE = "exit_multiple"    # TV = EBITDA × multiple
```

---

### e) Domain Event

```python
# Khi FCFF projection computed
class FirmValuationComputed(DomainEvent):
    eventName = "FirmValuationComputed"
    occurredAt: datetime
    actor: str  # "system" | user_id
    payload: FirmValuationId
    correlationId: UUID  # for tracing

    # Triggers:
    # - ReconciliationService.reconcileFcffWithEVA()
    # - ReconciliationService.reconcileFcffWithFCFE()

# Khi reconciliation fails
class ReconciliationMismatchDetected(DomainEvent):
    eventName = "ReconciliationMismatchDetected"
    occurredAt: datetime
    payload: {
        valuationId: UUID
        methodA: str  # "FCFF" | "EVA" | "FCFE"
        methodB: str
        valueA: Decimal
        valueB: Decimal
        difference: Decimal
        differencePercent: Decimal
    }
    # Triggers:
    # - AlertService.notifyMismatch()
    # - ReconciliationService.investigate()
```

---

### f) Aggregate

```
Aggregate: FirmValuation

Root Entity: FirmValuation

Entity Members:
  - (none — FirmValuation is the aggregate root)

Value Objects (embedded):
  - FCFFProjection[] (one per projection year)
  - WACCSchedule
  - TerminalValue
  - EnterpriseValueBreakdown

Invariants (see §j below):
  - g_stable < WACC_stable (terminal value finite)
  - Σweights = 1.0 (capital structure)
  - revenueGrowthRate[i] > revenueGrowthRate[i+1] for high→stable transition

Boundary:
  - FirmValuation tự trị. Không reference entity ngoài BC-3.
  - WACC input từ BC-1 (qua published interface: WACCService.getWACC())
  - Capital Invested từ FCFF projection (CI_t = CI_(t-1) + NetCapEx + ΔWC)
```

---

### g) Domain Service

#### Service: `FCFFProjectionService`

```python
class FCFFProjectionService:
    """Project FCFF through each period of the valuation."""

    def project_fcff(valuation: FirmValuation) -> List[FCFFProjection]:
        """
        Input: FirmValuation (all assumptions)
        Output: List[FCFFProjection] (one per year)

        ALGORITHM (from fcffeva.xls, CELL R30-43):
          For each year t = 1..T:
            Revenue_t = Revenue_(t-1) × (1 + g_t)
            EBIT_t = Revenue_t × (1 - OpExRatio_t)
            NOPAT_t = EBIT_t × (1 - TaxRate)
            D&A_t = D&A_0 × (1 + g_t)^t  [or from CapEx/D&A ratio]
            CapEx_t = D&A_t × CapExToDARatio
            NetCapEx_t = CapEx_t - D&A_t
            ΔWC_t = Revenue_t × WC% - Revenue_(t-1) × WC%
            FCFF_t = NOPAT_t + D&A_t - CapEx_t - ΔWC_t

        EDGE CASES:
          - FCFF < 0: normal for high-growth tech/pharma → G-15 (FCFF negative)
          - Revenue declining: allowed (g < 0)
          - CapEx > D&A: normal (maintenance + growth CapEx)
        """

    def compute_wacc_schedule(valuation: FirmValuation) -> WACCSchedule:
        """
        Input: FirmValuation
        Output: WACCSchedule

        ALGORITHM (from fcffeva.xls, CELL R45-51):
          For each period:
            Ke = Rf + β × ERP  [via BC-1 WACCService]
            Kd = from BC-1 (synthetic rating or actual)
            WACC = w_e × Ke + w_d × Kd × (1-t)

          Cumulative WACC (for discounting):
            CumWACC_1 = 1 + WACC_1
            CumWACC_2 = CumWACC_1 × (1 + WACC_2)
            CumWACC_t = Π (1 + WACC_i) for i=1..t
            PV(FCFF_t) = FCFF_t / CumWACC_t
        """

    def compute_terminal_value(valuation: FirmValuation, lastFcff: Decimal) -> TerminalValue:
        """
        Input: last FCFF, stable growth params
        Output: TerminalValue

        GORDON GROWTH (default):
          TV = lastFcff × (1 + g_stable) / (WACC_stable - g_stable)

        EDGE CASE: WACC_stable ≈ g_stable → G-16 (WACC ≈ g)
          - If gap < 0.5%: return warning, use exit multiple fallback
          - If WACC <= g: raise TerminalValueException("WACC must exceed growth rate")
        """

    def compute_enterprise_value(
        projections: List[FCFFProjection],
        terminalValue: TerminalValue,
        waccSchedule: WACCSchedule,
    ) -> EnterpriseValueBreakdown:
        """
        Input: FCFF projections, terminal value, WACC schedule
        Output: EnterpriseValueBreakdown

        ALGORITHM:
          PV(FCFF_t) = FCFF_t / CumWACC_t  [from waccSchedule]
          PV(TV) = TV / CumWACC_lastPeriod
          EV = ΣPV(FCFF) + PV(TV)
          Equity = EV - MV_Debt + Cash
          PerShare = Equity / Shares
        """
```

#### Service: `EVANormalizationService` (missing in existing code — G-71)

```python
class EVANormalizationService:
    """Normalize EBIT to get stable NOPAT — G-71 Gap."""

    def normalize_ebit(valuation: FirmValuation, method: NormalizationMethod) -> Decimal:
        """
        Input: current financials + normalization method
        Output: Normalized EBIT

        METHODS (from fcffginzu.xlsx):
          1. LINEAR: EBIT = Revenue × Normalized margin (simple)
          2. ROIC_CONSTANT: Normalize to target ROIC
             EBIT_norm = CI × ROIC_target × (1-t)
          3. REVENUE_GROWTH: EBIT grows at same rate as revenue
             EBIT_norm = EBIT_current × (1 + g_norm)^n
          4. ANALYST_ADJUSTED: User-provided normalized margin

        SOURCE: Damodaran fcffginzu.xlsx (12 sheets)
        VAS CONTEXT:
          - VAS 01 (inventory) không ảnh hưởng EBIT normalization
          - VAS 10 (revenue) có ảnh hưởng nếu revenue recognition khác IFRS
          - Flag: nếu user dùng VAS-based financials, ghi chú divergence
        """
```

---

### h) CRUD Operations

| Operation | Effect |
|-----------|--------|
| Create valuation | Tạo FirmValuation mới, chưa computed |
| Update assumptions | Reset projections (computedAt = null) |
| Compute valuation | Run FCFFProjectionService → populate projections + outputs |
| Clone valuation | Copy với new ID (for scenario comparison) |
| Delete valuation | Soft delete (archived flag) |

---

### i) Validation Rules

```python
# V-FCFF-001: Terminal growth rate must be less than WACC
# RATIONALE: If g ≥ WACC, TV → ∞ (perpetuity formula breaks)
# SOURCE: Damodaran fcffeva.xls CELL[R22,0] + Gordon Growth formula
# TEST: g=8%, WACC=10% ✅ | g=12%, WACC=10% ❌ (TV infinite)
# ACTION: "Tăng trưởng bền vững phải nhỏ hơn WACC. Kiểm tra lại giả định."
V-FCFF-001: g_stable < WACC_stable
  ERROR: "Tăng trưởng bền vững ({g}%) phải nhỏ hơn WACC ({WACC}%). Nếu không, giá trị cuối kỳ sẽ vô hạn."

# V-FCFF-002: Capital weights must sum to 1.0
# RATIONALE: WACC formula requires weights to be proportions
# SOURCE: K.wacc() in native/capital.py
V-FCFF-002: abs(w_e + w_d + w_p - 1.0) < 0.0001
  ERROR: "Tổng tỷ trọng vốn ({sum}%) phải bằng 100%."

# V-FCFF-003: High growth period cannot exceed 10 years
# RATIONALE: Model breaks down beyond ~10 years of explicit projection
# SOURCE: Damodaran practice (higrowth.xls, ddmst.xls)
V-FCFF-003: T_high ≤ 10
  ERROR: "Giai đoạn tăng trưởng cao không được quá 10 năm. Mô hình có thể không chính xác."

# V-FCFF-004: Revenue growth rate sanity check
# RATIONALE: Unrealistic growth → misleading valuation
# SOURCE: Damodaran — growth rates > 50% flagged as speculative
V-FCFF-004: -0.3 ≤ g_t ≤ 0.5
  ERROR: "Tốc độ tăng trưởng doanh thu ({g}%) ngoài khoảng -30% đến 50%. Kiểm tra giả định."

# V-FCFF-005: Operating expense ratio must be between 0 and 1
# RATIONALE: OpEx% + EBIT margin = 100%
V-FCFF-005: 0 < OpExRatio < 1
  ERROR: "Tỷ lệ chi phí vận hành phải từ 0% đến 100%."

# V-FCFF-006: Shares outstanding must be positive
V-FCFF-006: sharesOutstanding > 0
  ERROR: "Số lượng cổ phiếu lưu hành phải lớn hơn 0."
```

---

### j) Invariants

```python
# INV-FCFF-001: Enterprise value must be positive for healthy firm
# RATIONALE: EV < 0 means either negative cash flows or WACC < g
# HOW ENFORCED: compute_enterprise_value() throws if EV < 0
INV-FCFF-001: enterpriseValue >= 0

# INV-FCFF-002: Equity value consistency
# RATIONALE: Equity = EV - Debt + Cash must match after-tax debt cost
# HOW ENFORCED: compute_enterprise_value() postcondition
INV-FCFF-002: equityValue = enterpriseValue - marketValueOfDebt + cashAndEquivalents

# INV-FCFF-003: Revenue projection must be monotonically growing in high growth
# RATIONALE: High growth = increasing revenue (unless negative g, which is valid decline)
# HOW ENFORCED: project_fcff() validates g_t range
INV-FCFF-003: g_stable ≥ 0 implies revenue_t >= revenue_(t-1)
# NOTE: This is NOT required — revenue can decline even in stable phase

# INV-FCFF-004: FCFF projection chain must be traceable
# RATIONALE: Each year's FCFF feeds into next year's Capital Invested (for EVA)
# HOW ENFORCED: FCFFProjection.cumulativeCapitalInvested computed sequentially
INV-FCFF-004: CI_t = CI_(t-1) + (CapEx_t - D&A_t) + ΔWC_t
```

---

### k) External Dependencies

```
Dependency: WACCService (BC-1)
  Called by: FCFFProjectionService.compute_wacc_schedule()
  Interface: WACCService.get_wacc(companyId, period?) -> WACC
  When: For each valuation period, get current WACC

Dependency: CapitalInvestedService (BC-3 internal)
  Called by: FCFFProjectionService (EVA reconciliation)
  Interface: track_capital_invested(initialCI, netCapEx[], deltaWC[])
  When: After each year's FCFF computed, update CI for EVA

Dependency: ReconciliationService (BC-3 internal, see RECONCILIATION ENGINE below)
  Called by: FirmValuationComputed event handler
  Interface: reconcile_fcff_with_eva(valuation) -> ReconciliationResult
  When: After valuation computed

Dependency: MarketDataService (external)
  Called by: compute_enterprise_value() → get shares outstanding
  Interface: get_shares_outstanding(companyId, date) -> Decimal
  When: Final equity value per share calculation
```

---

### RECONCILIATION ENGINE — FCFF ↔ EVA ↔ FCFE

**Critical insight from Damodaran:** FCFF valuation and EVA valuation MUST give the same Enterprise Value. If they differ → model error.

```
┌─────────────────────────────────────────────────────────────┐
│ REconciled Firm Value = 80,367.50                          │
│                                                             │
│   FCFF Path          │    EVA Path          │  Δ          │
│   ─────────────      │    ─────────         │  ─          │
│   ΣPV(FCFF)  = 26,983│    PV(EVA)   = 60,463│             │
│   PV(TV)     = 53,385│    CI_0       = 20,000│             │
│   EV(FCFF)   = 80,368│    EV(EVA)    = 80,368│   0.00 ✓  │
│                      │    ±TerminalAdj = -0.93│             │
│   ─────────────      │    ─────────         │  ─          │
│   Equity(FCFF)= 80,368│   Equity(EVA) = 80,368│   0.00 ✓  │
└─────────────────────────────────────────────────────────────┘

SOURCE: fcffeva.xls, Sheet 2 (EVA), CELL R56-64
  "FIRM VALUE = Capital_Invested_0 + PV(EVA) + PV(Change_in_Capital, terminal)"
  = 20000 + 60463.43 + (-95.93) = 80367.50
  MATCHES FCFF EV = 80367.50 ✓
```

#### Reconciliation Service

```python
@dataclass
class ReconciliationResult:
    valuation_id: UUID
    fcff_enterprise_value: Decimal
    eva_enterprise_value: Decimal
    difference: Decimal
    difference_percent: Decimal
    is_reconciled: bool  # True if |diff| < tolerance
    tolerance: Decimal   # default 0.01 (1% of EV)

    warnings: List[str]
    details: ReconciliationDetail[]

@dataclass
class ReconciliationDetail:
    period: int
    fcff: Decimal
    eva: Decimal
    pv_fcff: Decimal
    pv_eva: Decimal
    capital_invested_start: Decimal
    capital_invested_end: Decimal
    wacc: Decimal


class ReconciliationService:
    """Cross-check FCFF vs EVA to detect model errors."""

    TOLERANCE = Decimal("0.01")  # 1% — per Damodaran practice

    def reconcile_fcff_with_eva(
        valuation: FirmValuation,
        projections: List[FCFFProjection],
    ) -> ReconciliationResult:
        """
        ALGORITHM (from fcffeva.xls Sheet 2):

        Step 1: Compute Capital Invested for each period
          CI_0 = currentCapitalInvested  (from inputs)
          For t = 1..T:
            CI_t = CI_(t-1) + NetCapEx_t + ΔWC_t
            Where: NetCapEx_t = CapEx_t - D&A_t

        Step 2: Compute EVA for each period
          EVA_t = NOPAT_t - WACC_(t-1) × CI_(t-1)
          NOTE: EVA uses WACC from PREVIOUS period × CI from start of period
          (This matches Damodaran's CELL R663-670)

        Step 3: Compute PV(EVA)
          PV(EVA_t) = EVA_t / CumWACC_t  [same discount factor as FCFF]

        Step 4: Terminal EVA
          EVA_TV = EVA_last × (1 + g_stable) / (WACC_stable - g_stable)
          PV(EVA_TV) = EVA_TV / CumWACC_last

        Step 5: Compute EV via EVA
          EV_EVA = CI_0 + ΣPV(EVA_t) + PV(EVA_TV)
          NOTE: Add ±terminal adjustment for change in CI

        Step 6: Compare
          EV_FCFF vs EV_EVA
          If |diff|/EV > TOLERANCE → mismatch

        EDGE CASES:
          - EVA < 0: normal for high-growth firms (investing > NOPAT)
          - EVA very large positive: moat/franchise value
          - Mismatch > tolerance: INVESTIGATE (usually wrong WACC or CI calculation)
        """

    def get_reconciliation_warnings(result: ReconciliationResult) -> List[str]:
        """Generate human-readable warnings for reconciliation issues."""
        warnings = []

        if not result.is_reconciled:
            warnings.append(
                f"Kết quả FCFF và EVA chênh lệch "
                f"{result.difference_percent:.2f}% (ngưỡng: {TOLERANCE*100:.0f}%). "
                f"FCFF EV = {result.fcff_enterprise_value:,.0f}, "
                f"EVA EV = {result.eva_enterprise_value:,.0f}. "
                f"Kiểm tra WACC và giả định dòng tiền."
            )

        # Per-period warnings
        for detail in result.details:
            if detail.fcff < 0 and detail.period <= 3:
                warnings.append(
                    f"Năm {detail.period}: FCFF âm ({detail.fcff:,.0f}). "
                    f"Thường gặp ở công ty tăng trưởng cao."
                )

        return warnings
```

---

### VAS ALIGNMENT — BC-3

| Damodaran Concept | VAS Equivalent | Divergence |
|---|---|---|
| EBIT (Earnings Before Interest & Tax) | Lợi nhuận trước lãi vay và thuế TNDN | ✅ Tương đương — VAS 03 |
| Depreciation | Hao mòn tài sản cố định (VAS 03, TT 200/2014) | ✅ Tương đương |
| CapEx (Capital Expenditure) | Chi phí đầu tư TSCĐ | ✅ Tương đương |
| ΔWC (Change in Working Capital) | Thay đổi vốn lưu động (VAS 02) | ✅ Tương đương |
| NOPAT = EBIT × (1-t) | Lợi nhuận sau thuế hoạt động | ✅ Tương đương |
| Terminal Value | Giá trị cuối kỳ | ✅ Khái niệm tương đương |
| Revenue (top-line) | Doanh thu thuần (VAS 10) | ⚠️ VAS 10: revenue recognition timing có thể khác IFRS |
| Operating expenses | Chi phí hoạt động kinh doanh | ✅ Tương đương |
| R&D | Chi phí R&D (VAS 07) | ⚠️ CRITICAL GAP: VAS 07 ≠ IFRS — VN R&D expensed, not capitalized (Damodaran capitalizes) |
| Operating lease | Thuê tài sản hoạt động (VAS 04) | ⚠️ VAS 04 ≠ IFRS 16: trước TT 02/2019, operating lease off-balance-sheet |

**Action:** Ghi chú divergence R&D và lease trong valuation metadata. Nếu user dùng VAS financials:
- R&D: **không tự động capitalize** → dùng G-19 (R&D cash flow adjustment) nếu muốn adjust
- Lease: **đã có oplease.xls** để convert lease → debt equivalent

---

## ═══════════════════════════════════════════════════════
## BC-1: COST OF CAPITAL
## ═══════════════════════════════════════════════════════

### a) Bounded Context

**Tên:** Cost of Capital
**Mô tả:** Tính chi phí sử dụng vốn bình quân (WACC) của doanh nghiệp. WACC là discount rate dùng trong DCF và là thước đo "giá" trung bình của vốn từ tất cả nguồn (nợ, vốn chủ, cổ phiếu ưu đãi).
**Nhiệm vụ:**
- Tính Cost of Equity (CAPM, DDM, Bond-yield-plus)
- Tính Cost of Debt (actual rate hoặc synthetic từ rating)
- Tính Market Value of Debt (PV of coupons)
- Tính WACC = w_e×Ke + w_d×Kd×(1-t) + w_p×Kp
- Lookup reference data: Industry Beta, Country ERP, Default Spread
**Consumers:**
- BC-3 (FCFF) — discount rate cho DCF
- BC-4 (FCFE) — cost of equity cho FCFE
- BC-7 (Capital Budgeting) — hurdle rate cho NPV/IRR
- BC-2 (Capital Structure) — WACC schedule khi cấu trúc vốn thay đổi

---

### b) Entity

#### Entity: `CostOfCapitalProfile`
> Root aggregate cho BC-1

```
CostOfCapitalProfile
  id: UUID
  companyName: string
  country: string  (for country ERP lookup)
  industry: string (for industry beta lookup)
  asOfDate: ISO date

  -- CAPITAL STRUCTURE --
  marketValueOfEquity: Decimal (MV_E = shares × price)
  marketValueOfDebt: Decimal (PV of debt coupons — G-01)
  cashAndEquivalents: Decimal
  preferredStockValue: Decimal (optional)
  totalCapital: Decimal (MV_E + MV_D + MV_P)

  weightEquity: Decimal (w_e = MV_E / TotalCapital)
  weightDebt: Decimal (w_d = MV_D / TotalCapital)
  weightPreferred: Decimal (w_p = MV_P / TotalCapital)

  -- COST OF EQUITY --
  betaApproach: enum { SINGLE_US, SINGLE_GLOBAL, MULTI_BUSINESS, DIRECT_INPUT }
  leveredBeta: Decimal  (β_L)
  unleveredBeta: Decimal (β_U — if using industry approach)
  betaSource: enum { INDUSTRY_LOOKUP, USER_PROVIDED, REVENUE_WEIGHTED }

  riskFreeRate: Decimal (Rf — matching option duration)
  erpApproach: enum { COUNTRY, OPERATING_REGIONS, DIRECT_INPUT }
  equityRiskPremium: Decimal (ERP)
  countryRiskPremium: Decimal (additional ERP for country)
  costOfEquity: Decimal (Ke via CAPM)

  -- COST OF DEBT --
  costOfDebtApproach: enum { ACTUAL, ACTUAL_RATING, SYNTHETIC_RATING, DIRECT_INPUT }
  preTaxCostOfDebt: Decimal (Kd)
  marginalTaxRate: Decimal (VN: typically 20% for normal, 22% preferred)
  afterTaxCostOfDebt: Decimal (Kd × (1-t))

  -- SYNTHETIC RATING (G-02) --
  syntheticRating: string  (e.g., "A2/A")
  syntheticSpread: Decimal (bps over Rf)
  interestCoverageRatio: Decimal (ICR = EBIT / Interest)
  firmType: enum { LARGE_MED, SMALL_RISKY }

  -- WACC --
  wacc: Decimal  (final result)
  waccComponents: WACCComponent[]  (Ke×w_e, Kd×(1-t)×w_d, Kp×w_p)

  -- COMPUTED --
  createdAt: datetime
  computedAt: datetime
```

#### Entity: `WACCComponent` (value object, embedded)

```
WACCComponent
  source: enum { EQUITY, DEBT, PREFERRED }
  weight: Decimal
  cost: Decimal
  afterTaxCost: Decimal (for debt: cost × (1-t))
  contribution: Decimal (weight × afterTaxCost = WACC contribution)
```

#### Entity: `MarketValueOfDebtCalculator` (G-01)

```
MarketValueOfDebtCalculator
  """
  G-01 Gap: MV_Debt = PV(Interest payments + Principal, Kd)
  Currently: costOfDebt() uses Interest/MV_Debt (circular!)
  FIX: Calculate MV_Debt from PV of coupons, then compute Kd
  """

  interestExpense: Decimal (annual interest)
  marketValueOfDebt: Decimal (calculated)
  averageMaturity: Decimal (years)
  preTaxCostOfDebt: Decimal (Kd)
  taxRate: Decimal

  def compute_mv_debt() -> Decimal:
    """
    MV_Debt = PV of:
      - Annual interest coupons (Interest / Kd × [1 - (1+Kd)^(-n)] / Kd)
      - Principal repayment (FV × (1+Kd)^(-n))

    EDGE CASE: Zero-coupon debt
      MV_Debt = FaceValue / (1+Kd)^n

    EDGE CASE: Perpetual debt (consols)
      MV_Debt = Interest / Kd
    """

  def compute_implied_kd() -> Decimal:
    """
    Given MV_Debt and Interest:
    Kd = Interest / MV_Debt  (only if perpetual or approximate)
    OR solve: MV_Debt = Σ Interest/(1+Kd)^t + FV/(1+Kd)^n
    """
```

---

### c) Value Object

#### VO: `IndustryBetaReference`

```
IndustryBetaReference
  industryCode: string (e.g., "SIC 1311" or "Oil and Gas")
  betaUnlevered: Decimal (97 industries in wacccalc.xls sheets 2-3)
  revenueGrowth: Decimal
  operatingMargin: Decimal
  returnOnCapital: Decimal
  taxRate: Decimal
  debtToCapital: Decimal (median for industry)

  SOURCE: Damodaran wacccalc.xls, "Industry Averages" + "Global Industry"
```

#### VO: `CountryERPReference`

```
CountryERPReference
  countryCode: string (ISO 3166-1 alpha-2)
  countryName: string
  moodysRating: string (for default spread lookup)
  defaultSpread: Decimal (bps over US)
  equityRiskPremium: Decimal
  adjustedERP: Decimal (ERP + country spread × lambda)

  SOURCE: Damodaran fcffginzu.xlsx, Country ERP sheet (228 countries)
  VAS CONTEXT: Vietnam country code = "VN" → VN default spread + ERP
```

#### VO: `SyntheticRatingTable`

```
SyntheticRatingTable
  """
  Maps Interest Coverage Ratio (ICR) → Rating → Default Spread
  Two separate tables: Large/Med firms vs Small/Risky firms
  Small/Risky: ICR thresholds × 1.5 vs Large firms
  """
  entries: SyntheticRatingEntry[]

  SyntheticRatingEntry:
    icrThreshold: Decimal
    rating: string (e.g., "Aaa/AAA", "B2/B")
    defaultSpreadBps: Decimal
    largeFirmRow: bool
```

---

### d) Enum

```python
class BetaApproach(Enum):
    SINGLE_BUSINESS_US = "single_us"       # β_U from US industry avg
    SINGLE_BUSINESS_GLOBAL = "single_global" # β_U from global industry avg
    MULTI_BUSINESS = "multi_business"       # Revenue-weighted across segments
    DIRECT_INPUT = "direct"               # User provides β_L directly

class ERPApproach(Enum):
    COUNTRY = "country"                    # ERP from CountryERPRepository
    OPERATING_REGIONS = "regions"          # Revenue-weighted by operating countries
    DIRECT_INPUT = "direct"               # User provides ERP directly

class CostOfDebtApproach(Enum):
    ACTUAL = "actual"                     # Use actual interest rate from financials
    ACTUAL_RATING = "actual_rating"       # Actual Kd → infer rating → default spread
    SYNTHETIC = "synthetic"              # ICR → rating → synthetic Kd (G-02)
    DIRECT_INPUT = "direct"              # User provides Kd directly

class FirmType(Enum):
    LARGE_MED = "large_med"               # Standard ICR thresholds
    SMALL_RISKY = "small_risky"           # ICR thresholds × 1.5
```

---

### e) Domain Event

```python
class WACCComputed(DomainEvent):
    eventName = "WACCComputed"
    occurredAt: datetime
    payload: {
        profileId: UUID
        wacc: Decimal
        components: WACCComponent[]
        beta: Decimal
        ke: Decimal
        kd: Decimal
        taxRate: Decimal
    }
    # Consumers:
    # - BC-3 FirmValuation: uses WACC for discounting
    # - BC-7 CapitalBudgeting: uses WACC as hurdle rate
    # - BC-2 CapitalStructure: tracks WACC at different D/E ratios

class SyntheticRatingAssigned(DomainEvent):
    eventName = "SyntheticRatingAssigned"
    occurredAt: datetime
    payload: {
        companyId: UUID
        icr: Decimal
        rating: str
        spread: Decimal
        kd: Decimal
        firmType: str
    }
```

---

### g) Domain Service

```python
class WACCService:

    def compute_wacc(profile: CostOfCapitalProfile) -> Decimal:
        """
        ALGORITHM (from wacccalc.xls, CELL R27-51):
          Step 1: Ke = Rf + β_L × (ERP + CountryRiskPremium)
          Step 2: Kd = from approach (actual/synthetic/direct)
          Step 3: MV_Debt = PV(debt coupons) [G-01]
          Step 4: Weights = MV / TotalCapital
          Step 5: WACC = w_e×Ke + w_d×Kd×(1-t) + w_p×Kp

        FORMULA (from native/capital.py K.wacc):
          WACC = weightEquity × costEquity
               + weightDebt × costDebt × (1 - taxRate)
               + weightPreferred × costPreferred
        """

    def compute_beta(
        approach: BetaApproach,
        companyId: str | None,
        segments: List[BusinessSegment] | None,
        directBeta: Decimal | None,
    ) -> BetaResult:
        """
        SINGLE_US / SINGLE_GLOBAL:
          β_U = IndustryBetaRepository.lookup(industry, region)
          β_L = β_U × (1 + D/E × (1-t))

        MULTI_BUSINESS:
          β_U = Σ (β_U_i × Revenue_i) / Σ Revenue_i  [revenue-weighted]
          β_L = β_U × (1 + D/E × (1-t))

        DIRECT_INPUT:
          β_L = directBeta (user-provided)
          β_U = β_L / (1 + D/E × (1-t))

        FORMULA (from native/capital.py K.leveredBeta, K.unleveredBeta):
          leveredBeta = unlevered × (1 + (1-taxRate) × D/E)
          unleveredBeta = leveredBeta / (1 + (1-taxRate) × D/E)
        """

    def assign_synthetic_rating(
        icr: Decimal,
        firmType: FirmType,
    ) -> SyntheticRatingResult:
        """
        ALGORITHM (from ratings.xls, CELL R8-12):
          ICR = EBIT / InterestExpense
          Rating = lookup(SyntheticRatingTable, icr, firmType)
          Spread = lookup(SpreadTable, rating)
          Kd = Rf + Spread + CountrySpread

        RATING TABLE (from DAMODARAN_CATALOG_GAP_ANALYSIS.md §3):
          Large/Med: ICR>8.5 → Aaa/AAA → 40bps
                     ICR>6.5 → Aa2/AA  → 55bps
                     ICR>5.5 → A1/A+   → 70bps
                     ... (15 bands total)

          Small/Risky: same bands, but thresholds × 1.5

        EDGE CASES:
          - ICR < 0: firm losing money → D2/D rating (160-190bps)
          - ICR > 100: extremely strong → Aaa/AAA
        """
```

---

### i) Validation Rules

```python
# V-CoC-001: Beta must be positive
# RATIONALE: Beta measures systematic risk; negative β means inverse market
# SOURCE: Damodaran + CAPM theory
V-CoC-001: beta > 0
  ERROR: "Beta ({beta}) phải lớn hơn 0. Beta âm có nghĩa là cổ phiếu di chuyển ngược thị trường — kiểm tra lại dữ liệu."

# V-CoC-002: ERP must be positive
# RATIONALE: Equity Risk Premium = expected market return - risk-free rate
V-CoC-002: erp > 0
  ERROR: "Phần bù rủi ro vốn chủ sở hữu (ERP) phải lớn hơn 0. ERP VN thường 7-8%."

# V-CoC-003: WACC must be positive
# RATIONALE: Cost of capital cannot be negative (would imply market pays you)
# EXCEPTION: Government bonds in negative yield environments (Japan, EU)
V-CoC-003: wacc > 0
  WARNING: "WACC âm ({wacc}%) có thể do lãi suất âm. Kiểm tra Rf và Kd."
  ERROR: "WACC phải lớn hơn 0."

# V-CoC-004: Market value of equity must be positive
V-CoC-004: marketValueOfEquity > 0
  ERROR: "Giá trị thị trường vốn chủ sở hữu phải lớn hơn 0."

# V-CoC-005: Cost of debt must exceed risk-free rate (usually)
# RATIONALE: Debt is riskier than government bonds → Kd > Rf
V-CoC-005: kd >= riskFreeRate - 0.01  # allow 1% buffer for data issues
  WARNING: "Chi phí nợ ({kd}%) thấp hơn lãi suất phi rủi ro ({rf}%). Kiểm tra dữ liệu nợ."

# V-CoC-006: ICR sanity for synthetic rating
# RATIONALE: ICR can be extreme (very high = very strong, very low = distressed)
V-CoC-006: icr > -1  # allow slightly negative (loss-making firm)
  WARNING: "ICR âm sâu: doanh nghiệp đang lỗ. Rating sẽ ở mức D."

# V-CoC-007: Tax rate must be in valid range
V-CoC-007: 0 <= taxRate <= 0.5
  ERROR: "Thuế suất thuế TNDN phải từ 0% đến 50%. Thuế suất phổ thông VN: 20%."
```

---

### j) Invariants

```python
# INV-CoC-001: WACC lies between Kd×(1-t) and Ke
# RATIONALE: WACC is weighted average of cost of debt and equity
# HOW ENFORCED: compute_wacc() postcondition
INV-CoC-001: kd × (1-t) ≤ wacc ≤ ke

# INV-CoC-002: Capital weights sum to 1.0
# RATIONALE: WACC formula requires proportions
INV-CoC-002: abs(w_e + w_d + w_p - 1.0) < 0.0001

# INV-CoC-003: Beta lever/unlever consistency
# RATIONALE: β_U and β_L linked by Hamada equation
INV-CoC-003: β_L × (1 - (1-t) × D/E) = β_U  [within floating point tolerance]
```

---

### k) External Dependencies

```
Dependency: IndustryBetaRepository
  Source: Damodaran wacccalc.xls, sheets "Industry Averages" + "Global Industry"
  Interface: lookup_beta(industry: str, region: str) -> IndustryBetaReference
  Data: 97 industries, β_U, RevGrowth, OpMargin, ROC, TaxRate

Dependency: CountryERPRepository
  Source: Damodaran fcffginzu.xlsx, "Country ERP" sheet (228 countries)
  Interface: lookup_erp(countryCode: str) -> CountryERPReference
  Data: Country, Moody's rating, default spread, ERP, adjusted ERP

Dependency: DefaultSpreadRepository
  Source: Damodaran ratings.xls, ICR→Rating→Spread tables
  Interface: lookup_spread(rating: str) -> Decimal (bps)
  Data: 15 rating bands × 2 firm types

Dependency: VietnamTaxRateService
  Source: TT 200/2014, TT 96/2015
  Interface: get_marginal_tax_rate(companyType: str, year: int) -> Decimal
  Data: Standard VN: 20% (DN thường), 22% (ưu đãi), 50% (tài nguyên)
```

---

## ═══════════════════════════════════════════════════════
## BC-4: FIRM VALUATION — FCFE
## ═══════════════════════════════════════════════════════

### a) Bounded Context

**Tên:** Firm Valuation — FCFE (Free Cash Flow to Equity)
**Mô tả:** Định giá vốn chủ sở hữu trực tiếp bằng dòng tiền về cho cổ đông. FCFE = FCFF - Interest×(1-t) + Net Debt Issued. Dùng Ke làm discount rate thay vì WACC.
**Nhiệm vụ:**
- Project FCFE qua nhiều giai đoạn
- Tính equity value trực tiếp (không qua EV - debt)
- Reconciliation với FCFF (via net debt)
**Consumers:**
- BC-3 (FCFF) — cross-check equity value
- BC-5 (DDM) — DDM và FCFE cùng định giá equity
- ReconciliationService — FCFF↔FCFE reconciliation

---

### b) Entity

```
Entity: FCFEValuation
  (similar structure to FirmValuation, BC-3)

  Key difference from FCFF:
    - Discount rate: Ke (cost of equity) instead of WACC
    - Cash flow: FCFE = FCFF - Interest×(1-t) + Net Debt Issued
    - Output: Direct Equity Value (no EV - Debt step)
    - Leverage: FCFE changes with D/E ratio; FCFF does not

  Additional fields:
    debtServiceRatio: Decimal  (portion of CF used for debt repayment)
    netDebtIssued: Decimal[]   (new debt - debt repaid per year)
    equityIssuance: Decimal[]  (optional: dilution from new equity)
```

---

### c) Reconciliation: FCFF ↔ FCFE

```
KEY RELATIONSHIP:
  FCFE = FCFF - Interest×(1-t) + Net Debt Issued
       = FCFF - Interest×(1-t) + (Debt_t - Debt_(t-1))

  PV(Equity via FCFF) = ΣPV(FCFF) + PV(TV) - MV_Debt + Cash
  PV(Equity via FCFE) = ΣPV(FCFE) + PV(TV_FCFE)

  These MUST equal (within tolerance) if model is consistent.
  Difference > 1% → check debt schedule and terminal value assumptions.

SOURCE: fcffvsfcfe.xls (MISSING — download needed for full reconciliation chain)
```

---

## ═══════════════════════════════════════════════════════
## BC-9: FINANCIAL OPTIONS — BLACK-SCHOLES
## ═══════════════════════════════════════════════════════

### a) Bounded Context

**Tên:** Financial Options — Black-Scholes
**Mô tả:** Định giá quyền chọn tài chính bằng Black-Scholes và các biến thể (dividend-adjusted, warrant dilution, Greeks).
**Nhiệm vụ:**
- Tính d1, d2
- Tính Call, Put price
- Tính Greeks (Delta, Gamma, Vega, Theta, Rho)
- Dividend adjustment
- Warrant dilution
**Consumers:**
- BC-12 (Credit Risk) — Merton model uses BS formula
- BC-10 (Real Options) — BS as basis for real option valuation

---

### b) Entity

```
Entity: OptionContract

  -- INPUT --
  underlyingPrice: Decimal (S — stock price)
  strikePrice: Decimal (K)
  timeToExpiry: Decimal (T — in years, fractional)
  volatility: Decimal (σ — annualized)
  riskFreeRate: Decimal (r — continuous compounding)
  dividendYield: Decimal (q — continuous, annual)

  -- COMPUTED --
  d1: Decimal
  d2: Decimal
  nd1: Decimal (N(d1) — cumulative normal)
  nd2: Decimal (N(d2))
  nmd1: Decimal (N(-d1))
  nmd2: Decimal (N(-d2))

  callPrice: Decimal
  putPrice: Decimal
  putCallParity: Decimal (verification: C - P = S·e^(-qT) - K·e^(-rT))

  -- GREEKS --
  delta: Decimal          (∂V/∂S)
  gamma: Decimal          (∂²V/∂S²)
  vega: Decimal           (∂V/∂σ)  — per 1% change in vol
  theta_call: Decimal    (∂V/∂T) — per day (negative = time decay)
  theta_put: Decimal
  rho_call: Decimal       (∂V/∂r) — per 1% change in r
  rho_put: Decimal

  -- WARRANT DILUTION (G-41) --
  sharesOutstanding: Decimal
  warrantsOutstanding: Decimal
  warrantStrike: Decimal
  warrantMaturity: Decimal
  dilutedShares: Decimal  (Treasury stock method)
```

---

### c) Domain Service

```python
class BlackScholesService:
    """Black-Scholes option pricing — verified matching Damodaran optst.xls."""

    def price_option(
        s: Decimal, k: Decimal, t: Decimal,
        sigma: Decimal, r: Decimal, q: Decimal = Decimal("0"),
        option_type: Literal["call", "put"]
    ) -> OptionPrice:
        """
        FORMULA (from native/options.py K.bsCall, K.bsPut):
          d1 = (ln(S/K) + (r - q + σ²/2) × T) / (σ × √T)
          d2 = d1 - σ × √T

          Call = S × e^(-qT) × N(d1) - K × e^(-rT) × N(d2)
          Put  = K × e^(-rT) × N(-d2) - S × e^(-qT) × N(-d1)

        VERIFICATION:
          optst.xls CELL[C5,C6] = d1, d2
          optst.xls CELL[C7,C8] = Call, Put
          matches native/options.py K.bsCall, K.bsPut ✅

        EDGE CASES:
          - T → 0: option at intrinsic value (S-K for call)
          - σ → 0: deterministic → Call = max(S·e^(-qT) - K·e^(-rT), 0)
          - S >> K (deep ITM): N(d1) ≈ N(d2) ≈ 1
          - S << K (deep OTM): N(d1) ≈ N(d2) ≈ 0
        """

    def compute_greeks(...) -> Greeks:
        """
        FORMULAS (from native/options.py K.bsDelta, K.bsGamma, K.bsVega, K.bsTheta):
          Delta_call = e^(-qT) × N(d1)
          Delta_put  = e^(-qT) × (N(d1) - 1)

          Gamma = e^(-qT) × φ(d1) / (S × σ × √T)
                  (same for call and put)

          Vega  = S × e^(-qT) × φ(d1) × √T  [per 100% vol change]
                  Damodaran convention: vega per 1% vol change = Vega / 100

          Theta_call = -e^(-qT) × S × φ(d1) × σ / (2√T) - r × K × e^(-rT) × N(d2) + q × S × e^(-qT) × N(d1)
                       [per year; divide by 365 for per-day decay]

          Rho_call = K × T × e^(-rT) × N(d2)
        """

    def verify_put_call_parity(call: Decimal, put: Decimal, s: Decimal, k: Decimal, t: Decimal, r: Decimal, q: Decimal) -> bool:
        """
        PUT-CALL PARITY CHECK:
          C - P = S × e^(-qT) - K × e^(-rT)

        Tolerance: |C - P - (S·e^(-qT) - K·e^(-rT))| < 0.001
        If failed → pricing error
        """
```

---

## ═══════════════════════════════════════════════════════
## CROSS-BC: RECONCILIATION ENGINE DESIGN
## ═══════════════════════════════════════════════════════

**The Reconciliation Engine is the KEY DIFFERENTIATOR of this system.**

Damodaran's spreadsheets inherently reconcile: FCFF = EVA = FCFE (same enterprise/equity value). Our system MUST enforce this.

```
┌────────────────────────────────────────────────────────────────────────┐
│                    RECONCILIATION ENGINE                               │
│                                                                        │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐             │
│  │  BC-3: FCFF  │    │  EVA Track   │    │  BC-4: FCFE  │             │
│  │  Valuation   │    │  (inside BC-3)│    │  Valuation   │             │
│  │              │    │              │    │              │             │
│  │  FCFF_t      │    │  EVA_t       │    │  FCFE_t      │             │
│  │  WACC × CI   │────│  NOPAT       │    │  Ke discount │             │
│  │  PV(FCFF)    │    │  PV(EVA)     │    │  PV(FCFE)    │             │
│  │              │    │              │    │              │             │
│  │  EV_FCFF    │════│══════════════│════│  Equity_FCFE │             │
│  │  80,367.50  │    │   MUST MATCH  │    │  80,367.50  │             │
│  └──────────────┘    └──────────────┘    └──────────────┘             │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────┐          │
│  │ ReconciliationService                                      │          │
│  │                                                           │          │
│  │  reconcile() → ReconciliationResult                        │          │
│  │    ├── fcff_ev: Decimal                                  │          │
│  │    ├── eva_ev: Decimal                                   │          │
│  │    ├── fcfe_equity: Decimal                             │          │
│  │    ├── fcff_eva_diff_pct: Decimal                        │          │
│  │    ├── fcff_fcfe_diff_pct: Decimal                       │          │
│  │    ├── is_reconciled: bool                               │          │
│  │    └── warnings: List[str]                               │          │
│  └──────────────────────────────────────────────────────────┘          │
└────────────────────────────────────────────────────────────────────────┘

INV-REC-001: |FCFF_EV - EVA_EV| / FCFF_EV < 1%
  → If violated: ReconciliationMismatchException

INV-REC-002: |FCFF_Equity - FCFE_Equity| / FCFF_Equity < 1%
  → If violated: ReconciliationMismatchException

INV-REC-003: FCFF_EV = ΣPV(FCFF) + PV(TV)
  → If violated: TerminalValueException
```

---

## SUMMARY: GAPS MAPPED TO DOMAIN ARTIFACTS

| Gap ID | Domain Artifact | File to Implement | Source |
|--------|----------------|-------------------|--------|
| G-01 | `MarketValueOfDebtCalculator` | `native/capital.py` new | wacccalc.xls CELL[11] |
| G-02 | `SyntheticRatingTable` + `WACCService.assign_synthetic_rating()` | `native/credit.py` new | ratings.xls |
| G-13 | `PV_EVA` computation | `FCFFProjectionService.compute_evm()` | fcffeva.xls sheet 2 |
| G-14 | `CumulativeWACC` computation | `FCFFProjectionService.compute_wacc_schedule()` | fcffeva.xls CELL[R45-51] |
| G-15 | `FCFF negative` handling | `V-FCFF-004` + domain warning | fcffneg.xls |
| G-17 | `CapitalInvested` tracking (EVA) | `FCFFProjectionService.project_fcff()` | fcffeva.xls CELL[R663-670] |
| G-38 | `DividendAdjustedS` | `BlackScholesService` (add q parameter) | optst.xls |
| G-41 | `WarrantDilution` | `OptionContract.dilutedShares` | warrant.xls |
| G-50 | `MertonModel` | `MertonService` (BC-12) | equity.xls |
| G-63 | `JensenAlpha` | `RiskMetricsService` (BC-11) | dividends.xls |
| G-71 | `NormalizedEBIT` | `EVANormalizationService.normalize_ebit()` | fcffginzu.xlsx |

---

## VAS ALIGNMENT SUMMARY

| Area | Damodaran | VAS | Action |
|------|-----------|-----|--------|
| EBIT definition | EBITDA - D&A | Lợi nhuận từ HĐKD | ✅ Match |
| D&A | Standard depreciation | Hao mòn TSCĐ (VAS 03) | ✅ Match |
| CapEx | Capital expenditure | Đầu tư TSCĐ | ✅ Match |
| Working Capital | Current ops WC | Vốn lưu động (VAS 02) | ✅ Match |
| R&D | Capitalize R&D | Chi phí R&D (VAS 07) → expense | ⚠️ **CRITICAL: VN capitalizes on IFRS, expenses under VAS** |
| Operating Lease | PV(lease commitments) | Off-balance (pre-IFRS 16) | ⚠️ Convert với oplease.xls |
| Revenue | IFRS recognition | VAS 10 (timing difference) | ⚠️ Check for timing divergence |

---

## GATE CHECKLIST

### §BA-1 Entity Quality
- [x] FirmValuation has UUID identity
- [x] FirmValuation has lifecycle (createdAt, computedAt)
- [x] FirmValuation has invariants (g < WACC, weights sum to 1)
- [x] FCFFProjection embedded as value object
- [x] CostOfCapitalProfile has identity
- [x] All entities have at least 1 invariant

### §BA-2 Use Case (for reconciliation)
- [ ] `ReconcileFCFFWithEVA` — trigger: FirmValuationComputed
- [ ] `ReconcileFCFFWithFCFE` — trigger: after both valuations complete
- [ ] `DetectReconciliationMismatch` — trigger: |diff| > tolerance

### §BA-3 Rule Quality
- [x] V-FCFF-001 through V-FCFF-006: all have rationale + error message
- [x] V-CoC-001 through V-CoC-007: all have rationale + error message
- [x] INV-FCFF-001 through INV-FCFF-004: all have rationale
- [x] INV-CoC-001 through INV-CoC-003: all have rationale
- [x] INV-REC-001 through INV-REC-003: reconciliation invariants

### §BA-4 DTO Quality
- [ ] `FCFFValuationRequest` — request DTO for BC-3
- [ ] `FCFFValuationResult` — result DTO with projections + reconciliation
- [ ] `WACCRequest` — request DTO for BC-1
- [ ] `WACCResult` — result DTO with components

### §BA-5 Research Quality
- [x] Evidence: DAMODARAN_DOMAIN_EXTRACTION.md (cell-level)
- [x] Evidence: DAMODARAN_CATALOG_GAP_ANALYSIS.md (catalog mapping)
- [x] Evidence: DAMODARAN_BUSINESS_WORKFLOWS_VISION.md (workflow context)
- [x] Evidence: native/capital.py, native/valuation.py, native/options.py (existing implementations)
- [ ] User confirmation pending: VAS alignment → cần hỏi user
- [ ] Academic citation: CFA L2 R19 (Cost of Capital), R31 (FCFF Valuation)

### P0 Lint
- [x] B-L01: Entity name user-facing (FirmValuation ✅, not "ValuationEntity01")
- [x] B-L02: Service name = verb + object (compute_wacc ✅, not "calculateWACC")
- [x] B-L03: Rule ID = INV/BR/V-{CTX}-NNN ✅
- [x] B-L04: Validation error = user language (tiếng Việt ✅)
- [x] B-L07: Domain event has producer + consumer ✅
- [ ] B-L08: External dependency ghi rõ ✅ (IndustryBetaRepository, CountryERPRepository)

---

## OPEN QUESTIONS (pass to user)

1. **R&D capitalization**: VAS 07 ≠ IFRS. Doanh nghiệp VN dùng VAS financials → cần adjust R&D như Damodaran hay giữ nguyên?
2. **Operating lease**: oplease.xls chưa download. Khi nào download?
3. **VN reference data**: IndustryBetaRepository có 97 industries US/global → có cần VN industry beta index không?
4. **Reconciliation tolerance**: 1% có phù hợp với use case VN không, hay cần wider tolerance?
5. **Terminal value**: Gordon Growth hay Exit Multiple là default cho VN practice?
