# Tầm nhìn: Từ 521 Formulas → Hệ thống nghiệp vụ

> **Câu hỏi gốc:** "521 công thức nhưng không biết cách biến thành domain, màn hình, hệ thống"
> **Insight:** 521 formulas = KHỐI GẠCH. Chúng KHÔNG phải hệ thống. Hệ thống = WORKFLOW + DATA FLOW + SCREEN.
> **Date:** 2026-10-03

---

## VẤN ĐỀ CỐT LÕI

```
HIỆN TẠI (thực tế):
  FormulaCatalog (#1–521)
    → FormulaEvaluateEngine (POST /evaluate { formulaNumber, params })
    → *Formulas.method()
    → native/*.py kernel
    → BigDecimal result

→ ĐÂY LÀ: Máy tính công thức (calculator). KHÔNG phải hệ thống nghiệp vụ.

→ VẤN ĐỀ: User nhập số, nhận kết quả. Xong. Không có ngữ cảnh.
→ VẤN ĐỀ: Mỗi formula đứng độc lập. Không có chain.
→ VẤN ĐỀ: Không có screen/workflow/decision context.
```

---

## TẦM NHÌN: WORKFLOW-DRIVEN ARCHITECTURE

### Nguyên tắc vàng

> **Formula WITHOUT workflow = dead code.**
> **Workflow WITHOUT domain = fake UI.**
> **Domain WITHOUT screen = invisible value.**

**Chuỗi biến hóa bắt buộc:**

```
BUSINESS QUESTION (câu hỏi nghiệp vụ)
    ↓
WORKFLOW (chuỗi bước người dùng làm)
    ↓
DOMAIN (entity, value object, aggregate)
    ↓
FORMULA (công thức tính toán)
    ↓
SCREEN (màn hình người dùng)
    ↓
INSIGHT (câu trả lời bằng nghiệp vụ)
```

---

## 8 CORE WORKFLOWS (từ Damodaran extraction)

Mỗi workflow = một **business question** + chain formulas + screen.

---

### WORKFLOW 1: "Doanh nghiệp này trả bao nhiêu cho vốn?"

**Business question:**
> "WACC của Vingroup hiện tại là bao nhiêu? Cao hơn hay thấp hơn ngành?"

**Formulas chain:**
```
INPUT: Beta, Rf, ERP, D/E, Kd, TaxRate
    ↓ #83-90: CostOfCapital
    → CostOfEquity = Rf + β×ERP
    → CostOfDebt = Rf + Spread(rating)
    → MV_Debt = PV(debt coupons)
    → WACC = w_e×Ke + w_d×Kd×(1-t)
    ↓ #85: SyntheticRating (MISSING)
    → ICR → Rating → Spread
    ↓ #86: OperatingLease (MISSING)
    → Lease PV → Debt adjustment
OUTPUT: WACC, Ke, Kd, Beta, Rating, Weights
```

**Screen mapping:**
```
CFO-001: WACC Dashboard
  ├─ KPI: WACC hiện tại (%)
  ├─ KPI: Ke vs Kd vs WACC
  ├─ KPI: Beta (Unlevered)
  ├─ Table: So sánh vs Industry average
  ├─ Chart: WACC breakdown (Ke × We + Kd × Wd)
  └─ INPUT PANEL: Beta approach | Rf | ERP | D/E | Tax

Entity chain: Company → IndustryBeta → Beta → CostOfEquity → CostOfDebt → WACC
```

---

### WORKFLOW 2: "Công ty này đáng giá bao nhiêu?"

**Business question:**
> "Giá trị nội tại của cổ phiếu FPT dựa trên dòng tiền tự do là bao nhiêu? Giá thị trường 90k có rẻ hơn giá trị không?"

**3 phương pháp → 3 màn hình:**

#### 2A: FCFF Valuation
```
INPUT: Revenue, EBIT, D&A, CapEx, ΔWC, Tax, WACC, g
    ↓ #227-230: DCF
    → NOPAT = EBIT × (1-Tax)
    → FCFF = NOPAT + D&A - CapEx - ΔWC
    → Terminal Value = FCFF_n × (1+g) / (WACC-g)
    → PV(FCFF) = Σ FCFF_t / (1+WACC)^t
    → Enterprise Value = ΣPV + PV(TV)
    → Equity Value = EV - Net Debt
    → Value/share
    ↓ #235-237: EVA (MISSING - G-13)
    → EVA = NOPAT - WACC × CapitalInvested
    → PV(EVA) + CI_0 = Firm Value (cross-check)
OUTPUT: EV, Equity Value, Value/share, WACC, FCFF, TV
```

#### 2B: FCFE Valuation
```
INPUT: Net Income, CapEx, D&A, ΔWC, DebtRatio
    ↓ #228-229: FCFE
    → FCFE = NI - (CapEx-D&A)×(1-Debt%) - ΔWC×(1-Debt%)
    → PV(FCFE) = Σ FCFE_t / (1+Ke)^t
    → Equity Value (FCFE approach)
    ↓ Cross-check
    → FCFF Equity = FCFE Equity? (MISSING - G-18)
OUTPUT: Equity Value (FCFE), Cross-check vs FCFF
```

#### 2C: DDM + Multiples
```
INPUT: EPS, Payout, ROE, Ke, g, Price
    ↓ #53-61: Stock
    → D_1 = EPS × Payout × (1+g)
    → V = D_1 / (Ke - g)
    → P/B = (ROE-g) / (Ke-g)
    → P/E = 1/Ke + PVGO/EPS
    → Forward P/S (MISSING - G-20)
OUTPUT: Intrinsic value, P/B, P/E, P/S
```

**Screen mapping:**
```
CFO-010: Valuation Engine (GINZU master)
  ├─ INPUT PANEL:
  │   ├─ Approach: FCFF | FCFE | DDM | Multiples
  │   ├─ Company data: Revenue, EBIT, CapEx, WC, NI, D&A
  │   ├─ Assumptions: WACC, g, Debt ratio, Tax rate
  │   └─ Growth: High growth period | Transition | Stable
  ├─ KPI STRIP: Enterprise Value | Equity Value | Value/share
  ├─ KPI STRIP: FCFF | NOPAT | CapEx | ΔWC | TV
  ├─ CHART: FCFF projection (5-10 năm)
  ├─ CHART: WACC schedule (nếu debt ratio thay đổi)
  ├─ TABLE: Reconciliation
  │   ├─ FCFF EV = EVA EV? (cross-check)
  │   ├─ FCFF EV = ΣPV(FCFE) + NetDebt? (cross-check)
  │   └─ Model vs Market price
  └─ OUTPUT: Sensitivity analysis (WACC × g)
```

---

### WORKFLOW 3: "Dự án này có nên đầu tư không?"

**Business question:**
> "Mở nhà máy 200 tỷ ở Bình Dương có NPV dương không? IRR bao nhiêu?"

**Formulas chain:**
```
INPUT: Initial investment, Revenue growth, OpEx, Tax, WACC, Life, Salvage
    ↓ #62-70: CapitalBudgeting
    → NPV = Σ CF_t / (1+IRR)^t (Newton's method)
    → IRR: Σ CF_t × (1+IRR)^(-t) = 0
    → Payback, Discounted Payback
    → Profitability Index = NPV / Investment
    → ROC = Avg EBIT_afterTax / Avg Investment
    ↓ #231-233: DCF terminal
    → Terminal value nếu perpetual
    ↓ Depreciation schedule (MISSING - G-09)
    → DDB: Dep_t = BV_t × (2/Life)
    → Dep tax shield = Dep × TaxRate (MISSING - G-10)
OUTPUT: NPV, IRR, Payback, PI, ROC
```

**Screen mapping:**
```
CFO-005: Capital Budgeting
  ├─ INPUT PANEL:
  │   ├─ Initial Investment, Salvage, Life
  │   ├─ Revenue: Year 1 | Growth rate
  │   ├─ Costs: Fixed %, Variable %
  │   ├─ Tax rate, WACC
  │   └─ Working Capital requirement
  ├─ KPI STRIP: NPV | IRR | Payback | Discounted Payback | PI
  ├─ TABLE: Cash flow per year (Revenue → EBITDA → EBIT → CF)
  ├─ CHART: Cumulative CF (payback visualization)
  └─ OUTPUT: ACCEPT / REJECT
```

---

### WORKFLOW 4: "Công ty có bao nhiêu nợ là tối ưu?"

**Business question:**
> "Vingroup nên giữ tỷ lệ D/E bao nhiêu để tối đa hóa giá trị doanh nghiệp?"

**Formulas chain:**
```
INPUT: EBIT, EBITDA, Tax, β_U, Rf, ERP
    ↓ #83-90: WACC at each D/Cap
    For each D/Cap from 0% to 90%:
      → β_L = β_U × (1 + D/E × (1-T))
      → Ke = Rf + β_L × ERP
      → ICR = EBITDA / Interest(D)
      → Rating = SyntheticRating(ICR)
      → Kd = Rf + Spread(Rating)
      → WACC = w_e×Ke + w_d×Kd×(1-T)
      → V = FCFF / (WACC - g)  [với FCFF = EBIT×(1-T)]
    Find: D/Cap that maximizes V
    ↓ #456-490: CapitalStructureAnalysis
OUTPUT: Optimal D/(D+E), Optimal WACC, Optimal V, Rating at each level
```

**Screen mapping:**
```
CFO-007: Capital Structure Optimizer
  ├─ INPUT PANEL:
  │   ├─ Current: MV Equity, MV Debt, Beta
  │   ├─ Assumptions: EBIT, Tax rate, Rf, ERP, g
  │   └─ Search range: 0-90% D/Cap
  ├─ KPI STRIP: Optimal D/Cap | Optimal WACC | Optimal Firm Value
  ├─ TABLE: Structure schedule (D/Cap | D/E | Beta | Ke | Kd | WACC | V)
  ├─ CHART: U-shaped WACC curve
  ├─ CHART: Firm Value hill (inverted U)
  └─ OUTPUT: Current vs Optimal gap
```

---

### WORKFLOW 5: "Mua lại công ty này có tạo giá trị không?"

**Business question:**
> "Mua FPT giá 50,000 tỷ có hợp lý không? Synergy là bao nhiêu? IRR bao nhiêu?"

**Formulas chain:**
```
INPUT: Deal price, Financing structure, Revenue, EBITDA, Tax, WACC, Exit multiple

Deal Structure:
    ↓ #98: MOIC
    → Equity_in = Purchase price - Debt
    → Debt tranches: Senior (rate), Mezzanine (rate)
    → Interest_t = Σ tranche × rate
    ↓ #63: IRR from equity CF (MISSING - G-28)
    → EBITDA → EBIT → Interest → NI → FCFE
    → Equity CF per year
    → IRR = IRR(equity CFs)
    → MOIC = Exit equity / Equity in
    ↓ Synergy (MISSING - G-35)
    → Combined WACC (revenue-weighted beta)
    → V_combined = DCF(combined FCFF)
    → V_standalone = V_acquirer + V_target
    → Synergy NPV = V_combined - V_standalone
OUTPUT: IRR, MOIC, Equity value at exit, Synergy NPV
```

**Screen mapping:**
```
CFO-011: M&A / LBO Analyzer
  ├─ TAB: Deal Structure
  │   ├─ INPUT: Purchase price, Equity %, Debt tranches
  │   ├─ TABLE: Financing waterfall
  │   └─ KPI: Equity in, Debt in, Total
  ├─ TAB: LBO Model
  │   ├─ INPUT: Revenue growth, Margins, Tax, Exit multiple
  │   ├─ TABLE: Annual P&L + Debt service (per tranche)
  │   ├─ KPI: IRR | MOIC | Equity at exit
  │   └─ CHART: Debt paydown schedule
  ├─ TAB: Synergy
  │   ├─ INPUT: Revenue synergy, Cost synergy
  │   ├─ KPI: Synergy NPV | IRR including synergy
  │   └─ CHART: Value bridge (standalone → combined)
  └─ OUTPUT: DO THE DEAL / DON'T DO THE DEAL
```

---

### WORKFLOW 6: "Giá cổ phiếu có thể tăng bao nhiêu với quyền chọn?"

**Business question:**
> "VPBank 2027 strike 60k, premium bao nhiêu? Nếu stock lên 80k thì lời bao nhiêu?"

**Formulas chain:**
```
INPUT: S (stock), K (strike), T (years), σ (vol), r (Rf), q (div yield)

Option Pricing:
    ↓ #364-375: Black-Scholes
    → d1 = (ln(S/K) + (r-q+σ²/2)×T) / (σ√T)
    → d2 = d1 - σ√T
    → Call = S×e^(-qT)×N(d1) - K×e^(-rT)×N(d2)
    → Put = K×e^(-rT)×N(-d2) - S×e^(-qT)×N(-d1)
    → Delta = e^(-qT)×N(d1)
    → Gamma = e^(-qT)×φ(d1) / (S×σ×√T)
    → Vega = S×e^(-qT)×φ(d1)×√T
    ↓ #372-375: Greeks
    → Rho, Theta per expiry
    ↓ Warrant dilution (MISSING - G-41)
    → S_adj = treasury stock BS method
    → Diluted shares = N + W×N(d1)/S×e^(-rT)
OUTPUT: Call, Put, Delta, Gamma, Vega, Rho, Theta
```

**Screen mapping:**
```
CFO-003: Options & Derivatives
  ├─ TAB: Single Option (Black-Scholes)
  │   ├─ INPUT: S, K, T, σ, r, q (optional)
  │   ├─ KPI: Call | Put | Delta | Gamma | Vega
  │   ├─ CHART: Payoff diagram at expiry
  │   └─ CHART: Option value sensitivity (S changing)
  ├─ TAB: Options Chain
  │   ├─ TABLE: Call/Put at multiple strikes/expiries
  │   └─ KPI: Max pain, Put/Call ratio
  ├─ TAB: Real Options
  │   ├─ INPUT: Project PV (S), Investment (K), σ, T
  │   ├─ KPI: Expansion option value
  │   └─ Use cases: Expand / Delay / Abandon
  └─ TAB: Warrants
      ├─ INPUT: Warrant count, strike, maturity, σ
      ├─ OUTPUT: Diluted value, Total warrant value
```

---

### WORKFLOW 7: "Rủi ro doanh nghiệp này là bao nhiêu?"

**Business question:**
> "Cổ phiếu Vingroup có beta bao nhiêu? VaR 1 ngày là bao nhiêu? Default probability là bao nhiêu?"

**Formulas chain:**
```
INPUT: Historical returns, Market returns, Rf, Firm value, Debt, σ_E

Risk Metrics:
    ↓ #71-82: RiskCore
    → σ = StdDev(returns)
    → Covariance = Σ(R_i - μ)(R_m - μ) / (n-1)
    → β = Cov / Var(Market)
    → VaR = μ - z×σ (95%, 99%)
    ↓ #306-338: VaR extended
    → Historical VaR, Parametric VaR, Monte Carlo VaR
    ↓ Merton Model (MISSING - G-50)
    → Equity = BS_Call(V, D, T, σ_V, r)
    → σ_V = f(σ_E, D/V, σ_D, ρ)
    → Default probability = N(-d2)
    → Implied Kd = (D/MV_debt)^(1/T) - 1
OUTPUT: Beta, σ, VaR, Default probability, Credit rating
```

**Screen mapping:**
```
CFO-004: Risk Dashboard
  ├─ TAB: Systematic Risk
  │   ├─ INPUT: Historical returns (file upload), Market index
  │   ├─ KPI: Beta | σ | Correlation | R²
  │   ├─ CHART: Rolling beta (12 months)
  │   └─ CHART: Return distribution histogram
  ├─ TAB: VaR & Extreme
  │   ├─ KPI: VaR 95% (1-day, 10-day) | CVaR
  │   ├─ CHART: Historical P&L distribution
  │   └─ TABLE: Scenario stress test
  ├─ TAB: Credit Risk (Merton)
  │   ├─ INPUT: Firm value, Debt face, Duration, σ_E
  │   ├─ KPI: Equity value (model) | Default probability | Implied Kd
  │   └─ CHART: Distance to default
```

---

### WORKFLOW 8: "Chiến lược cổ tức nào bền vững?"

**Business question:**
> "Vingroup nên trả cổ tức bao nhiêu % lợi nhuận? FCFE có đủ để trả cổ tức không?"

**Formulas chain:**
```
INPUT: Net Income, CapEx, D&A, ΔWC, Debt ratio, Payout ratio

Dividend Analysis:
    ↓ FCFE chain
    → FCFE = NI - (CapEx-D&A)×(1-Debt%) - ΔWC×(1-Debt%)
    ↓ Payout analysis
    → Payout = Dividends / NI
    → Cash Payout = (Div + Buybacks) / FCFE (MISSING - G-64)
    ↓ Sustainability check
    → If FCFE > Dividends → sustainable
    → If FCFE < Dividends → borrowing to pay dividends
    ↓ Jensen's alpha (MISSING - G-63)
    → α = Actual Return - (Rf + β×ERP)
OUTPUT: FCFE, Payout ratio, Sustainability, Jensen's alpha
```

**Screen mapping:**
```
CFO-009: Dividend Policy
  ├─ INPUT PANEL:
  │   ├─ Net Income, CapEx, D&A, ΔWC projection
  │   └─ Target payout ratio
  ├─ KPI STRIP: FCFE | Payout ratio | Sustainability
  ├─ TABLE: FCFE forecast (5 năm)
  ├─ CHART: FCFE vs Dividends trend
  └─ OUTPUT: Recommendation (increase / maintain / cut)
```

---

## TỔNG HỢP: WORKFLOW → SCREEN → FORMULA

```
┌─────────────────────────────────────────────────────────────────────────┐
│ WORKFLOW                        SCREEN           FORMULA CLUSTER        │
├─────────────────────────────────────────────────────────────────────────┤
│ 1. WACC Analysis              → CFO-001         #83-90 CoC            │
│ 2A. FCFF Valuation           → CFO-010         #227-233 DCF          │
│ 2B. FCFE Valuation           → CFO-010         #228-229 FCFE         │
│ 2C. Multiples/Relativ        → CFO-010         #53-61, #344-358      │
│ 3. Capital Budgeting          → CFO-005         #62-70 Budgeting     │
│ 4. Capital Structure Opt      → CFO-007         #456-490 CapStruct    │
│ 5. LBO / M&A                  → CFO-011         #98, G-28-33 LBO      │
│ 6. Options Pricing            → CFO-003         #364-375 Options      │
│ 7. Risk Metrics               → CFO-004         #71-82, G-50 VaR    │
│ 8. Dividend Policy            → CFO-009         G-63-65 Dividend     │
└─────────────────────────────────────────────────────────────────────────┘

Missing formulas tạo KHOẢNG TRỐNG trong workflow (từ GAP ANALYSIS):
  G-01: MV_Debt         → CFO-001 (WACC breakdown), CFO-007
  G-02: SyntheticRating → CFO-001, CFO-007
  G-13: PV(EVA)        → CFO-010 (cross-check reconciliation)
  G-28: LBO IRR        → CFO-011 (LBO tab)
  G-50: Merton          → CFO-004 (credit risk tab)
  G-44: Real Options    → CFO-003 (real options tab)
  G-58: Duration       → CFO-004 (macro risk tab)
  G-66: Implied ERP     → CFO-001 (ERP reference)
```

---

## ARCHITECTURE: FORMULA CHAIN ENGINE

```
┌─────────────────────────────────────────────────────┐
│ WORKFLOW ORCHESTRATOR                               │
│ (Business process: CFO-010 Valuation Engine)      │
│                                                     │
│  Step 1: Load company financials                    │
│  Step 2: Calculate WACC (#83-90)                   │
│  Step 3: Project FCFF (#227-230)                  │
│  Step 4: Calculate TV (#231)                      │
│  Step 5: Discount → EV (#228)                      │
│  Step 6: Calculate EVA (#235-237, MISSING)        │
│  Step 7: Reconciliation check (MISSING)           │
│  Step 8: Sensitivity analysis                      │
│  Step 9: Output DTO                               │
└─────────────────────────────────────────────────────┘
           ↓ Chain
┌─────────────────────────────────────────────────────┐
│ FORMULA EVALUATE ENGINE                            │
│                                                     │
│  POST /evaluate { formulaNumber: 88, params: {} }  │
│                                                     │
│  #88 WACC:                                         │
│    → needs: weightDebt, costDebt, taxRate,         │
│             weightPreferred, costPreferred,          │
│             weightEquity, costEquity                │
│    → formula: w_d×K_d×(1-t) + w_p×K_p + w_e×K_e   │
│    → returns: BigDecimal                            │
└─────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────┐
│ VALUE OBJECT / ENTITY                               │
│                                                     │
│  class WACCResult:                                 │
│    total: Decimal                                  │
│    costOfEquity: Decimal                           │
│    costOfDebt: Decimal                             │
│    weights: CapitalStructureWeights                 │
│    formulaChain: List[str]  ← ["#83", "#87", "#88"]│
│    computedAt: datetime                            │
└─────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────┐
│ SCREEN STATE                                        │
│                                                     │
│  WACC_LOADING → WACC_LOADED                        │
│                                                     │
│  KPIs:                                             │
│    WACC: 9.57%  (↑ 0.3% vs last quarter)          │
│    Ke:     12.3%  (Rf 3.9% + β 1.02 × 8.2%)     │
│    Kd:     6.9%                                    │
│    Beta:   1.02  (Unlevered: 0.85)                │
│                                                     │
│  Chart data:                                        │
│    [{ period: "Q1/26", wacc: 9.27% }, ...]       │
└─────────────────────────────────────────────────────┘
```

---

## KEY INSIGHT: TẠI SAO "521 FORMULAS" CHƯA THÀNH HỆ THỐNG

```
VẤN ĐỀ:

  FormulaCatalog = Dictionary
  Screen = Application

  Mối quan hệ hiện tại:
    User → Screen → nhập params → gọi POST /evaluate{formulaNumber} → nhận số

  ĐÂY LÀ: Máy tính bỏ túi (calculator)
  → Mỗi lần gọi = 1 formula = 1 kết quả
  → KHÔNG có state, KHÔNG có context, KHÔNG có chain

  Mối quan hệ CẦN CÓ:
    User → Screen (workflow context)
      → Workflow Orchestrator
        → Formula Chain (nhiều formula gọi nhau)
          → Data Flow (output formula này = input formula kia)
            → Result DTO (câu trả lời nghiệp vụ)
              → Screen Update (insight, không phải số)
```

---

## ACTION PLAN: Biến Formula → System

```
Phase 1: Xác định 8 core workflows (đã done)
  ✅ Đã extract từ Damodaran
  ✅ Đã map formulas → workflows

Phase 2: Xây workflow orchestrator
  → Mỗi workflow = sequence of formula calls + data routing
  → Input A → Formula #X → Output B → Formula #Y → ...
  → Chain thay vì isolated calls

Phase 3: Xây reconciliation engine
  → FCFF EV = EVA EV? → Cross-check tự động
  → Mismatch = warning cho user
  → Đây là value của domain (không chỉ là số)

Phase 4: Screen per workflow
  → 8 screens cover ~90% use cases
  → Mỗi screen = workflow + data + KPIs + charts
  → Không cần 521 màn hình — cần 8 màn hình CHÍNH

Phase 5: Dashboard tổng hợp
  → HOM = Overview tất cả 8 workflows
  → Drill-down từ HOM → specific workflow
```

---

## CÁCH ĐỌC "521 FORMULAS" ĐÚNG

```
ĐỪNG nghĩ: "Tôi có 521 công thức, làm sao thành hệ thống?"

HÃY nghĩ: "Tôi cần 8 workflows. Mỗi workflow cần X công thức."

→ WACC Analysis: Cần ~15 formulas (#83-90 + synthetic rating + reference data)
→ Valuation: Cần ~30 formulas (#227-245 + FCFE + DDM + multiples)
→ Capital Budgeting: Cần ~12 formulas (#62-70 + depreciation)
→ Capital Structure: Cần ~20 formulas (#456-490 + WACC chain)
→ LBO/M&A: Cần ~25 formulas (LBO + synergy + debt schedule)
→ Options: Cần ~20 formulas (#364-375 + real options + Merton)
→ Risk: Cần ~18 formulas (#71-82 + VaR + Merton + duration)
→ Dividend: Cần ~10 formulas (FCFE + payout + sustainability)

Total formulas cần cho 8 workflows: ~150 (subset của 521)
→ 371 formulas còn lại = edge cases, special scenarios, future use

MỖI WORKFLOW LÀ MỘT BOUNDED CONTEXT
→ Có Entity riêng, Value Object riêng, Aggregate riêng
→ Có Service để orchestrate formulas
→ Có Repository để load reference data (industry beta, country ERP)
→ Có Screen riêng
```

---

## KẾT LUẬN: TẦM NHÌN HOÀN CHỈNH

```
TRƯỚC (tư duy Cursor/code):
  FormulaCatalog (#1-521) → Python functions → API endpoint → FE display
  = "521 công thức"

SAU (tư duy domain/workflow/screen):
  WORKFLOW (8 core)
    ├─ Business Question
    ├─ Data Input
    ├─ Formula Chain
    ├─ Reconciliation
    ├─ Sensitivity
    └─ Output (Insight, không phải số)
         ↓
    SCREEN (8 main + N sub)
         ↓
    ENTITY AGGREGATE
         ↓
    FORMULA (15-30 per workflow)

  KẾT QUẢ:
  → User thấy CÂU TRẢ LỜI nghiệp vụ, không thấy CÔNG THỨC
  → CFO-010: "Cổ phiếu FPT đáng giá 95k, thị trường 90k → MUA"
  → CFO-007: "D/E tối ưu = 25%, hiện tại 40% → giảm nợ"
  → CFO-011: "LBO IRR = 22% > hurdle 15% → DO THE DEAL"
```

**Đây là cách biến 521 formulas → hệ thống nghiệp vụ thật sự.**
