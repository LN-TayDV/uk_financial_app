# DDD Domain Map — Damodaran Excel → Domain Model

> **Source:** Damodaran Excel (41 files, fully read)
> **Purpose:** Classify financial concepts into DDD bounded contexts, entities, VOs, services, events
> **Approach:** Domain-Driven Design — each bounded context = one coherent subdomain

---

## BOUNDED CONTEXT OVERVIEW

```
┌─────────────────────────────────────────────────────────────┐
│  INVESTMENT ANALYSIS SYSTEM (Aggregate Root)                │
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐    │
│  │ Valuation   │  │ Risk &      │  │ Financial       │    │
│  │ Context     │  │ Cost of     │  │ Reporting        │    │
│  │             │  │ Capital     │  │ Context         │    │
│  │ DCF, FCFF,  │  │ WACC, Beta │  │ Multiples, EVA  │    │
│  │ DDM, FCFE   │  │ ERP, Rating │  │                 │    │
│  └─────────────┘  └─────────────┘  └─────────────────┘    │
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐    │
│  │ Capital     │  │ Option      │  │ M&A and        │    │
│  │ Structure   │  │ Valuation   │  │ Acquisition     │    │
│  │ Context     │  │ Context     │  │ Context         │    │
│  │             │  │             │  │                │    │
│  │ Optimal D/E │  │ BS, Real    │  │ LBO, Synergy   │    │
│  │ Leverage    │  │ Options     │  │ Valuation       │    │
│  └─────────────┘  └─────────────┘  └─────────────────┘    │
│                                                              │
│  ┌─────────────┐  ┌─────────────┐                          │
│  │ Financial   │  │ Market      │                          │
│  │ Adjustment  │  │ Reference   │                          │
│  │ Context     │  │ Context     │                          │
│  │             │  │             │                          │
│  │ R&D, Lease │  │ Industry,   │                          │
│  │ Capitalize  │  │ Country ERP │                          │
│  └─────────────┘  └─────────────┘                          │
└─────────────────────────────────────────────────────────────┘
```

---

## CONTEXT 1: VALUATION (DCF Core)

**Bounded Context:** `Valuation`
**Subdomain:** Core Domain — DCF Valuation Engine
**Primary Files:** fcffst.xls, fcff2st.xls, fcff3st.xls, fcffgen.xls, fcffneg.xls, fcffginzu.xlsx, fcffsimpleginzu.xlsx, ddmst.xls, ddm2st.xls, ddm3st.xls, fcfest.xls, fcfe2st.xls, fcfe3st.xls, fcfeginzu.xls

### Entities

#### ValuationModel (Aggregate Root)
```python
class ValuationModel:
    id: ValuationModelId
    company: Company
    approach: ValuationApproach  # enum: FCFF, FCFE, DDM
    stages: List[GrowthStage]
    currency: Currency
    valuation_date: Date
    status: ModelStatus

    def calculate_enterprise_value() -> Money
    def calculate_equity_value() -> Money
    def calculate_value_per_share() -> Money
    def get_terminal_value() -> Money
    def get_pv_cash_flows() -> List[PresentValueCashFlow]
```

#### GrowthStage
```python
class GrowthStage:
    stage_type: StageType  # enum: HIGH_GROWTH, TRANSITION, STABLE
    period_years: int
    start_year: int
    end_year: int
    revenue_growth_rate: Percentage
    operating_margin: Percentage
    tax_rate: Percentage
    wacc: Percentage
    reinvestment_rate: Percentage

    def calculate_fcff(
        revenue: Money,
        capex: Money,
        depreciation: Money,
        working_capital_change: Money
    ) -> Money

    def calculate_roc() -> Percentage
```

#### CashFlowProjection
```python
class CashFlowProjection:
    year: int
    revenue: Money
    ebit: Money
    nopat: Money
    depreciation: Money
    capex: Money
    working_capital_change: Money
    fcff: Money
    pv_factor: Decimal
    pv_fcff: Money
```

### Value Objects

#### DiscountRate
```python
@dataclass(frozen=True)
class DiscountRate:
    wacc: Percentage          # Weighted Average Cost of Capital
    cost_of_equity: Percentage  # Ke = Rf + β × ERP
    cost_of_debt: Percentage  # Kd = Rf + Default Spread
    risk_free_rate: Percentage  # Rf
    equity_risk_premium: Percentage  # ERP
    beta_levered: Decimal
    beta_unlevered: Decimal

    def validate() -> ValidationResult:
        # WACC must be > growth rate
        # Beta must be positive
        # All components must be valid percentages
```

#### TerminalValue
```python
@dataclass(frozen=True)
class TerminalValue:
    amount: Money
    method: TerminalValueMethod  # enum: GORDON_GROWTH, EXIT_MULTIPLE
    growth_rate: Percentage
    exit_multiple: Optional[Decimal]
    exit_year: int
    wacc: Percentage

    def validate() -> ValidationResult:
        # WACC > growth rate constraint
        # Growth rate must be reasonable for stable phase
```

#### ValuationResult
```python
@dataclass(frozen=True)
class ValuationResult:
    enterprise_value: Money
    equity_value: Money
    value_per_share: Money
    currency: Currency
    confidence: ConfidenceLevel
    sensitivities: List[SensitivityResult]

    def get_upside_downside(current_price: Money) -> Percentage
    def get_implied_share_count(shares_outstanding: Decimal) -> Money
```

#### CostOfCapitalInputs
```python
@dataclass(frozen=True)
class CostOfCapitalInputs:
    unlevered_beta: Decimal
    debt_to_equity: Percentage
    marginal_tax_rate: Percentage
    risk_free_rate: Percentage
    equity_risk_premium: Percentage
    pre_tax_cost_of_debt: Percentage
    country_risk_premium: Percentage

    def calculate_levered_beta() -> Decimal
    def calculate_wacc(
        market_value_equity: Money,
        market_value_debt: Money,
        market_value_preferred: Money
    ) -> DiscountRate
```

### Domain Services

#### DCFValuationService
```python
class DCFValuationService:
    def valuation_fcff(
        model: ValuationModel,
        inputs: CostOfCapitalInputs,
        projections: List[CashFlowProjection]
    ) -> ValuationResult:
        # 1. Calculate WACC
        # 2. Project FCFF for each year
        # 3. Calculate Terminal Value
        # 4. PV all cash flows
        # 5. Sum PVs to get Enterprise Value
        # 6. Bridge to Equity Value
        # 7. Calculate per share

    def valuation_fcfe(
        model: ValuationModel,
        projections: List[FCFEProjection]
    ) -> ValuationResult:
        # FCFE approach: discount equity cash flows
        # Use cost of equity as discount rate

    def valuation_ddm(
        model: ValuationModel,
        dividends: List[DividendProjection]
    ) -> ValuationResult:
        # DDM approach: discount dividends to equity holders
```

#### TerminalValueService
```python
class TerminalValueService:
    def calculate_gordon_growth(
        terminal_fcff: Money,
        stable_growth_rate: Percentage,
        stable_wacc: Percentage
    ) -> TerminalValue:
        # TV = FCFF × (1 + g) / (WACC - g)
        # Constraint: WACC > g

    def calculate_exit_multiple(
        terminal_ebitda: Money,
        exit_multiple: Decimal,
        exit_year: int
    ) -> TerminalValue:
        # TV = EBITDA × multiple
```

#### GrowthProjectionService
```python
class GrowthProjectionService:
    def project_revenue(
        base_revenue: Money,
        growth_rate: Percentage,
        stage: GrowthStage
    ) -> Money:
        # Revenue(t) = Revenue(t-1) × (1 + g_t)

    def project_ebit(
        revenue: Money,
        operating_margin: Percentage
    ) -> Money:
        # EBIT = Revenue × Margin

    def project_fcff(
        ebit: Money,
        tax_rate: Percentage,
        depreciation: Money,
        capex: Money,
        working_capital_change: Money
    ) -> Money:
        # FCFF = EBIT × (1-t) + D&A - CapEx - ΔWC

    def calculate_reinvestment(
        current_ic: Money,
        roc: Percentage,
        growth_rate: Percentage
    ) -> Money:
        # Reinvestment = IC × (g / ROC)
```

### Domain Events

```python
# Events published by Valuation Context
ValuationCompleted(model_id, result: ValuationResult, timestamp)
TerminalValueCalculated(model_id, tv: TerminalValue, method: str)
GrowthRateConverged(model_id, from_margin, to_margin, years)
WACCConstraintViolated(model_id, wacc, growth_rate, violation)
SensitivityAnalysisRequested(model_id, variable, range)
```

### Validation Rules

```
Valuation Rules:
  ✓ WACC_stable > g_stable (required for Gordon Growth)
  ✓ Terminal FCFF > 0 (cannot have negative terminal cash flow)
  ✓ All cash flows positive in terminal year
  ✓ Revenue growth rates declining over time
  ✓ Operating margins converging to industry norms
  ✓ PV(TV) < 60% of total EV (Rule of 40)
  ✓ Reinvestment Rate consistent with growth (g = ROC × RR)

FCFF Formula:
  FCFF = EBIT × (1 - Tax) + D&A - CapEx - ΔWC
  FCFF = NOPAT + D&A - CapEx - ΔWC

FCFE Formula:
  FCFE = FCFF - Interest × (1-t) + Net Borrowing
  FCFE = Net Income - (CapEx - D&A) × (1 - Debt%) - ΔWC × (1 - Debt%)

Terminal Value:
  TV = FCFF(N+1) / (WACC - g) [Gordon Growth]
  TV = EBITDA(N) × Exit_Multiple [Exit Multiple]
```

---

## CONTEXT 2: RISK & COST OF CAPITAL

**Bounded Context:** `RiskAndCostOfCapital`
**Subdomain:** Supporting Domain — Risk quantification
**Primary Files:** wacccalc.xls, levbeta.xls, ratings.xls, risk.xls, implprem.xls

### Entities

#### CostOfCapitalModel (Aggregate Root)
```python
class CostOfCapitalModel:
    id: ModelId
    company: Company
    calculation_date: Date
    inputs: CostOfCapitalInputs
    components: CostOfCapitalComponents
    result: WACCResult

    def calculate_wacc() -> WACCResult
    def recalculate_with_new_leverage(target_de: Ratio)
    def get_beta_table() -> List[BetaAtLeverage]
```

#### BetaAnalysis
```python
class BetaAnalysis:
    unlevered_beta: Decimal
    levered_beta: Decimal
    debt_to_equity: Ratio
    marginal_tax_rate: Percentage
    market_value_equity: Money
    market_value_debt: Money

    def unlever(current_beta: Decimal, de_ratio: Ratio, tax: Percentage) -> Decimal
    def relever(unlevered_beta: Decimal, target_de: Ratio, tax: Percentage) -> Decimal

    # β_U = β_L / (1 + D/E × (1-t))
    # β_L = β_U × (1 + D/E × (1-t))
```

#### SyntheticRating
```python
class SyntheticRating:
    interest_coverage_ratio: Decimal
    rating_type: RatingType  # enum: LARGE_MANUFACTURING, SMALLER_RISKY
    estimated_rating: BondRating
    default_spread: Percentage
    country_spread: Percentage
    estimated_cost_of_debt: Percentage

    def estimate_from_ebit(
        ebit: Money,
        interest_expense: Money,
        risk_free_rate: Percentage
    ) -> SyntheticRating:
        # ICR = EBIT / Interest
        # Rating = Lookup from coverage table
        # Cost of Debt = Rf + Default Spread
```

#### ERPAnalysis
```python
class ERPAnalysis:
    mature_market_erp: Percentage
    country: Country
    country_premium: Percentage
    company_erp: Percentage
    method: ERPMethod  # enum: HISTORICAL, IMPPLIED, SURVEY

    def calculate_implied_erp(
        current_index: Decimal,
        dividend_yield: Percentage,
        expected_growth: Percentage,
        risk_free_rate: Percentage
    ) -> Percentage:
        # Solver: find ERP where intrinsic value = current index

    def calculate_country_premium(
        country_default_spread: Percentage,
        beta: Decimal
    ) -> Percentage:
        # Country Premium = Default Spread × (β_U / 0.55)
```

### Value Objects

#### BetaAtLeverage
```python
@dataclass(frozen=True)
class BetaAtLeverage:
    debt_to_capital: Percentage
    debt_to_equity: Ratio
    beta: Decimal
    effect_of_leverage: Decimal
    cost_of_equity: Percentage
```

#### WACCComponents
```python
@dataclass(frozen=True)
class WACCComponents:
    market_value_equity: Money
    market_value_debt: Money
    market_value_preferred: Money
    total_capital: Money
    weight_equity: Percentage
    weight_debt: Percentage
    weight_preferred: Percentage
    cost_of_equity: Percentage
    after_tax_cost_of_debt: Percentage
    cost_of_preferred: Percentage
    wacc: Percentage
```

#### BondRating
```python
class BondRating(NamedTuple):
    moodys: str      # e.g., "Aaa", "Aa2", "B3"
    sp: str          # e.g., "AAA", "AA", "B-"
    is_investment_grade: bool

RATING_TABLE = {
    # Large Manufacturing Firms
    (8.5, 99999): BondRating("Aaa", "AAA", True),
    (6.5, 8.499): BondRating("Aa2", "AA", True),
    (5.5, 6.499): BondRating("A1", "A+", True),
    (4.25, 5.499): BondRating("A2", "A", True),
    (3.0, 4.249): BondRating("A3", "A-", True),
    (2.5, 2.999): BondRating("Baa2", "BBB", True),
    (2.25, 2.499): BondRating("Ba1", "BB+", False),
    (2.0, 2.249): BondRating("Ba2", "BB", False),
    (1.75, 1.999): BondRating("B1", "B+", False),
    (1.5, 1.749): BondRating("B2", "B", False),
    (1.25, 1.499): BondRating("B3", "B-", False),
    (0.8, 1.249): BondRating("Caa", "CCC", False),
    (0.2, 0.799): BondRating("Ca", "CC", False),
    (-99999, 0.199): BondRating("C", "D", False),
}
```

#### InterestCoverageRatio
```python
@dataclass(frozen=True)
class InterestCoverageRatio:
    ebit: Money
    interest_expense: Money
    ratio: Decimal

    def classify() -> CoverageClassification:
        # STRONG: ICR > 5
        # ADEQUATE: 2 < ICR <= 5
        # WEAK: 1 < ICR <= 2
        # DISTRESS: ICR <= 1
```

### Domain Services

#### BetaService
```python
class BetaService:
    def calculate_from_historical_returns(
        stock_prices: List[PricePoint],
        market_returns: List[ReturnPoint],
        risk_free_rate: Percentage
    ) -> BetaResult:
        # β = Cov(Ri, Rm) / Var(Rm)

    def unlever_beta(
        levered_beta: Decimal,
        debt_to_equity: Ratio,
        tax_rate: Percentage
    ) -> Decimal:
        return β_L / (1 + D/E × (1-t))

    def relevel_beta(
        unlevered_beta: Decimal,
        target_de: Ratio,
        tax_rate: Percentage
    ) -> Decimal:
        return β_U × (1 + D/E × (1-t))

    def estimate_from_industry(
        industry_code: IndustryCode,
        financial_data: CompanyFinancials
    ) -> Decimal:
        # Use industry unlevered beta, adjust for company-specific factors
```

#### WACCService
```python
class WACCService:
    def calculate_wacc(
        equity_value: Money,
        debt_value: Money,
        preferred_value: Money,
        cost_of_equity: Percentage,
        cost_of_debt: Percentage,
        tax_rate: Percentage
    ) -> WACCResult:
        # We = MV_E / (MV_E + MV_D + MV_P)
        # Wd = MV_D / (MV_E + MV_D + MV_P)
        # WACC = We × Ke + Wd × Kd × (1-t)

    def estimate_market_value_of_debt(
        book_value_debt: Money,
        interest_expense: Money,
        maturity: int,
        cost_of_debt: Percentage
    ) -> Money:
        # PV of future interest + principal at Kd
        # MV_D = Σ Interest_t / (1+Kd)^t + Principal / (1+Kd)^n

    def estimate_levered_beta(
        unlevered_beta: Decimal,
        market_value_debt: Money,
        market_value_equity: Money,
        tax_rate: Percentage
    ) -> Decimal:
        # D/E = MV_D / MV_E
        # β_L = β_U × (1 + D/E × (1-t))
```

#### RatingService
```python
class RatingService:
    def estimate_synthetic_rating(
        ebit: Money,
        interest_expense: Money,
        risk_free_rate: Percentage,
        rating_type: RatingType,
        country_default_spread: Percentage
    ) -> SyntheticRating:
        icr = ebit / interest_expense
        rating = lookup_rating(icr, rating_type)
        spread = lookup_spread(rating)
        cost_of_debt = risk_free_rate + spread + country_default_spread
        return SyntheticRating(icr, rating, spread, cost_of_debt)
```

#### ERPServices
```python
class ERPService:
    def get_mature_market_erp(as_of_date: Date) -> Percentage:
        # Damodaran data: 4.23% (January 2026)

    def get_country_erp(country: Country, beta: Decimal) -> Percentage:
        # ERP_country = ERP_mature + Country_Premium
        # Country_Premium = Default_Spread × (β / 0.55)

    def calculate_weighted_erp(
        country_revenues: List[Tuple[Country, Money]],
        base_erp: Percentage
    ) -> Percentage:
        # For multi-national companies
        # Weight each country's ERP by revenue proportion
```

### Validation Rules

```
Beta Rules:
  ✓ Unlevered Beta > 0
  ✓ β_L > β_U (for positive D/E)
  ✓ β_L consistent with industry range
  ✓ Beta regression has sufficient R²

WACC Rules:
  ✓ WACC > 0
  ✓ WACC > growth rate (for stable phase)
  ✓ Market values used (not book values)
  ✓ Weights sum to 1.0
  ✓ Marginal tax rate used (not effective rate)

Rating Rules:
  ✓ ICR > 0 (EBIT and Interest must be positive)
  ✓ ICR < 1000 (sanity check)
  ✓ Rating must be in standard scale (AAA to D)
```

---

## CONTEXT 3: EVA & FINANCIAL REPORTING

**Bounded Context:** `FinancialReporting`
**Subdomain:** Supporting Domain — Performance measurement
**Primary Files:** fcffeva.xls, evavaln.xls, eqmult.xls, firmmult.xls

### Entities

#### EVAModel (Aggregate Root)
```python
class EVAModel:
    id: ModelId
    projections: List[EVAYearlyProjection]
    capital_base: Money
    wacc: Percentage

    def calculate_economic_profit() -> Money:
        # EVA = NOPAT - WACC × Capital_Invested

    def calculate_value_contribution() -> ValueBreakdown:
        # EV = Capital + PV(EVA)
```

#### MultiplesAnalysis
```python
class MultiplesAnalysis:
    company_ev: Money
    peer_multiples: List[PeerMultiple]
    implied_share_price: Money

    def calculate_ev_ebitda(peer_ev: Money, peer_ebitda: Money) -> Decimal
    def calculate_p_e(peer_price: Money, peer_earnings: Money) -> Decimal
    def apply_multiples_to_subject(
        metric: str,  # "EBITDA", "EBIT", "Revenue"
        multiple: Decimal,
        subject_metric: Money
    ) -> Money
```

### Value Objects

#### EconomicValueAdded
```python
@dataclass(frozen=True)
class EconomicValueAdded:
    year: int
    nopat: Money
    wacc: Percentage
    capital_invested_begin: Money
    capital_invested_end: Money
    eva: Money
    value_created: bool  # EVA > 0

    def is_positive() -> bool
    def spread() -> Percentage:
        # Spread = ROC - WACC
```

#### PeerMultiple
```python
@dataclass(frozen=True)
class PeerMultiple:
    peer_name: str
    metric_type: MetricType  # EV/EBITDA, P/E, P/B, P/S
    metric_value: Decimal
    multiple_value: Decimal
    currency: Currency
```

#### ImpliedValuation
```python
@dataclass(frozen=True)
class ImpliedValuation:
    multiple_type: str
    peer_multiple: Decimal
    subject_metric: Money
    implied_ev: Money
    implied_equity: Money
    implied_share_price: Money
```

### Domain Services

#### EVAService
```python
class EVAService:
    def calculate_economic_profit(
        nopat: Money,
        capital_invested: Money,
        wacc: Percentage
    ) -> EconomicValueAdded:
        # EVA = NOPAT - WACC × IC
        # Positive EVA = Value creation
        # Negative EVA = Value destruction

    def project_eva_series(
        base_nopat: Money,
        base_ic: Money,
        growth_rate: Percentage,
        wacc: Percentage,
        years: int
    ) -> List[EconomicValueAdded]:
        # Project EVA for each year
        # Track capital accumulation

    def calculate_value_from_eva(
        capital_invested: Money,
        eva_projections: List[EconomicValueAdded],
        terminal_growth: Percentage,
        terminal_wacc: Percentage
    ) -> Money:
        # EV = IC + PV(EVA) + PV(Terminal EVA)
```

#### MultiplesService
```python
class MultiplesService:
    def calculate_ev_ebitda(ev: Money, ebitda: Money) -> Decimal
    def calculate_pe(price: Money, earnings: Money) -> Decimal
    def calculate_pb(price: Money, book_equity: Money) -> Decimal
    def calculate_ps(price: Money, sales: Money) -> Decimal

    def value_from_multiple(
        multiple_type: str,
        multiple: Decimal,
        subject_metric: Money
    ) -> ImpliedValuation:
        # Implied Value = Multiple × Subject Metric
```

---

## CONTEXT 4: CAPITAL STRUCTURE

**Bounded Context:** `CapitalStructure`
**Subdomain:** Supporting Domain — Optimal financing
**Primary Files:** capstru.xlsx, capstruo.xls

### Entities

#### CapitalStructureModel (Aggregate Root)
```python
class CapitalStructureModel:
    id: ModelId
    company: Company
    current_structure: CapitalStructure
    optimal_structure: OptimalCapitalStructure
    sensitivity_table: List[StructureScenario]

    def find_optimal_debt_ratio(
        ebit: Money,
        tax_rate: Percentage,
        unlevered_beta: Decimal,
        risk_free_rate: Percentage,
        erp: Percentage
    ) -> OptimalCapitalStructure:
        # Test each D/Capital from 0% to 90%
        # Calculate WACC at each level
        # Find minimum WACC / maximum value
```

#### StructureScenario
```python
class StructureScenario:
    debt_to_capital: Percentage
    debt_to_equity: Ratio
    dollar_debt: Money
    interest_coverage: Decimal
    bond_rating: BondRating
    cost_of_equity: Percentage
    cost_of_debt: Percentage
    wacc: Percentage
    implied_enterprise_value: Money
```

### Value Objects

#### CapitalStructure
```python
@dataclass(frozen=True)
class CapitalStructure:
    market_value_equity: Money
    market_value_debt: Money
    market_value_preferred: Money
    total_capital: Money
    debt_to_equity: Percentage
    debt_to_capital: Percentage
    equity_to_capital: Percentage
```

#### OptimalDebtTarget
```python
@dataclass(frozen=True)
class OptimalDebtTarget:
    target_debt_to_capital: Percentage
    target_dollar_debt: Money
    wacc_at_optimal: Percentage
    value_at_optimal: Money
    improvement_vs_current: Money
```

### Domain Services

#### CapitalStructureOptimizationService
```python
class CapitalStructureOptimizationService:
    def optimize_capital_structure(
        ebit: Money,
        tax_rate: Percentage,
        beta_unlevered: Decimal,
        risk_free_rate: Percentage,
        erp: Percentage,
        current_equity: Money
    ) -> List[StructureScenario]:
        # For each D/C from 0% to 90%:
        # 1. Calculate debt amount
        # 2. Compute interest = Debt × Kd
        # 3. Compute ICR = EBIT / Interest
        # 4. Lookup rating from ICR
        # 5. Lookup spread from rating
        # 6. Calculate Kd = Rf + Spread
        # 7. Calculate Ke = Rf + β_L × ERP
        # 8. Calculate WACC
        # 9. Calculate Firm Value = EBIT(1-t) / WACC
        # Return all scenarios
```

---

## CONTEXT 5: OPTION VALUATION

**Bounded Context:** `OptionValuation`
**Subdomain:** Core Domain — Real Options
**Primary Files:** expand.xls, delay.xls, abandon.xls, flexval.xls, equity.xls, natres.xls, project.xls, optst.xls, optlt.xls, warrant.xls, fcffginzu.xlsx Option Value sheet

### Entities

#### RealOption (Aggregate Root)
```python
class RealOption:
    id: OptionId
    option_type: RealOptionType  # EXPAND, DELAY, ABANDON, FLEXIBILITY
    underlying_value: Money      # S
    strike_value: Money          # X
    time_to_expiry: Decimal      # T (years)
    volatility: Percentage        # σ
    risk_free_rate: Percentage   # r
    dividend_yield: Percentage    # q (for delay option)

    def value() -> OptionValue
    def get_greeks() -> OptionGreeks
```

#### WarrantValuation
```python
class WarrantValuation:
    stock_price: Money
    strike_price: Money
    expiration_years: Decimal
    volatility: Percentage
    risk_free_rate: Percentage
    dividend_yield: Percentage
    number_of_warrants: Decimal
    shares_outstanding: Decimal

    def calculate_dilution_adjustment() -> Decimal
    def value_per_warrant() -> Money
    def total_warrant_value() -> Money
```

### Value Objects

#### BlackScholesParameters
```python
@dataclass(frozen=True)
class BlackScholesParameters:
    stock_price: Money          # S
    strike_price: Money        # X
    time_to_expiry: Decimal    # T
    volatility: Decimal        # σ
    risk_free_rate: Percentage # r
    dividend_yield: Percentage # q (optional)

    def calculate_d1() -> Decimal:
        # d1 = [ln(S/X) + (r + σ²/2) × T] / (σ × √T)

    def calculate_d2() -> Decimal:
        # d2 = d1 - σ × √T

    def calculate_call_price() -> Money:
        # Call = S × N(d1) - X × e^(-rT) × N(d2)
```

#### OptionValue
```python
@dataclass(frozen=True)
class OptionValue:
    value: Money
    delta: Decimal
    gamma: Decimal
    theta: Decimal
    vega: Decimal
    rho: Decimal
    probability_of_exercise: Percentage
```

### Domain Services

#### BlackScholesService
```python
class BlackScholesService:
    def price_call(
        s: Decimal, x: Decimal, t: Decimal,
        r: Decimal, sigma: Decimal
    ) -> Decimal:
        d1 = (ln(s/x) + (r + sigma**2/2)*t) / (sigma*sqrt(t))
        d2 = d1 - sigma*sqrt(t)
        return s * N(d1) - x * exp(-r*t) * N(d2)

    def price_put(
        s: Decimal, x: Decimal, t: Decimal,
        r: Decimal, sigma: Decimal
    ) -> Decimal:
        d1 = (ln(s/x) + (r + sigma**2/2)*t) / (sigma*sqrt(t))
        d2 = d1 - sigma*sqrt(t)
        return x * exp(-r*t) * N(-d2) - s * N(-d1)

    def price_call_with_dividend(
        s: Decimal, x: Decimal, t: Decimal,
        r: Decimal, sigma: Decimal, q: Decimal
    ) -> Decimal:
        # Adjust for continuous dividend yield
        # Call = S × e^(-qT) × N(d1) - X × e^(-rT) × N(d2)
```

#### RealOptionService
```python
class RealOptionService:
    def value_expansion_option(
        project_pv: Money,
        expansion_cost: Money,
        years_until_decision: Decimal,
        project_volatility: Percentage,
        risk_free_rate: Percentage
    ) -> OptionValue:
        # Treat as call option on project value
        # S = PV of expansion benefits
        # X = Cost of expansion
        return bs_service.price_call(S, X, T, r, σ)

    def value_delay_option(
        project_pv: Money,
        project_cost: Money,
        years_delay: Decimal,
        annual_cash_flow: Money,
        volatility: Percentage,
        risk_free_rate: Percentage
    ) -> OptionValue:
        # Dividend yield = forgone cash flows / project value
        # q = CF_annual / S
        return bs_service.price_call_with_dividend(S, X, T, r, σ, q)

    def value_abandon_option(
        continuation_value: Money,
        salvage_value: Money,
        years_remaining: Decimal,
        volatility: Percentage,
        risk_free_rate: Percentage
    ) -> OptionValue:
        # Put option: abandon = max(Continue, Salvage)
        # X = Salvage value (what you receive)
        # S = Continuation value (give up if you abandon)
        return bs_service.price_put(S, X, T, r, σ)
```

#### WarrantService
```python
class WarrantService:
    def value_warrants_with_dilution(
        stock_price: Money,
        strike_price: Money,
        expiration: Decimal,
        volatility: Decimal,
        risk_free_rate: Percentage,
        dividend_yield: Percentage,
        n_warrants: Decimal,
        n_shares: Decimal
    ) -> WarrantValue:
        # Treasury stock method adjusted for warrants
        dilution_factor = n_shares / (n_shares + n_warrants * (1 - K/S))
        adjusted_s = stock_price * dilution_factor
        call_value = black_scholes.price_call(
            adjusted_s, strike_price, expiration, volatility, risk_free_rate
        )
        value_per_warrant = call_value * (n_shares + n_warrants) / n_warrants
        return WarrantValue(total=value_per_warrant * n_warrants)
```

#### EquityAsOptionService
```python
class EquityAsOptionService:
    def value_equity_as_option(
        firm_value: Money,
        debt_face_value: Money,
        debt_duration: Decimal,
        firm_volatility: Decimal,
        risk_free_rate: Percentage
    ) -> Money:
        # Equity = Call(S, X, T, σ, r)
        # S = Firm value
        # X = Debt (strike = what equity holders owe bondholders)
        # T = Duration of debt
        # σ = Firm volatility (estimated from stock σ × correlation)
        return bs_service.price_call(
            firm_value, debt_face_value,
            debt_duration, firm_volatility, risk_free_rate
        )
```

### Validation Rules

```
Option Rules:
  ✓ S > 0 (underlying value must be positive)
  ✓ X > 0 (strike must be positive)
  ✓ T > 0 (time to expiry must be positive)
  ✓ σ > 0 (volatility must be positive)
  ✓ σ < 5 (volatility must be reasonable, sanity check)
  ✓ r > -1% (negative rates allowed but unusual)
```

---

## CONTEXT 6: M&A & ACQUISITION

**Bounded Context:** `Acquisition`
**Subdomain:** Supporting Domain — Deal valuation
**Primary Files:** lboval.xls, synergyvaluation.xls

### Entities

#### LBOModel (Aggregate Root)
```python
class LBOModel:
    id: ModelId
    entry_ebitda: Money
    entry_multiple: Decimal
    purchase_price: Money
    leverage: LBO Leverage structure
    hold_period: int
    exit_multiple: Decimal
    projected_fcfs: List[LBOYearCashFlow]

    def calculate_irr() -> Percentage:
    def calculate_moic() -> Decimal
    def get_debt_paydown_schedule() -> List[DebtPayment]
```

#### SynergyAnalysis
```python
class SynergyAnalysis:
    acquirer_value: Money
    target_value: Money
    combined_value: Money
    synergies: List[SynergyStream]
    total_synergy_value: Money

    def calculate_synergy_value() -> Money:
        # Synergy = V_combined - (V_acquirer + V_target)
```

### Value Objects

#### LBOLeverage
```python
@dataclass(frozen=True)
class LBOLeverage:
    total_debt: Money
    senior_debt: Money
    mezzanine_debt: Money
    equity_contribution: Money
    leverage_ratio: Decimal  # Debt/Equity or Debt/EBITDA
    interest_rate: Percentage
    amortization_schedule: AmortizationSchedule
```

#### SynergyStream
```python
@dataclass(frozen=True)
class SynergyStream:
    synergy_type: SynergyType  # REVENUE, COST, TAX, GROWTH
    annual_value: Money
    probability: Percentage
    duration_years: int
    discount_rate: Percentage
    npv: Money
```

### Domain Services

#### LBOService
```python
class LBOService:
    def price_purchase(
        ebitda: Money,
        entry_multiple: Decimal,
        debt_percent: Percentage
    ) -> PurchasePrice:
        # Purchase Price = EBITDA × Multiple
        # Debt = Purchase Price × Leverage%
        # Equity = Purchase Price - Debt

    def project_cash_flows(
        ebitda: Money,
        growth_rate: Percentage,
        tax_rate: Percentage,
        capex_percent: Decimal,
        debt_service: DebtService,
        years: int
    ) -> List[LBOYearCashFlow]:
        # Project EBITDA growth
        # Calculate debt paydown from FCF
        # Track remaining debt at exit

    def calculate_returns(
        equity_in: Money,
        equity_out: Money,
        hold_years: int
    ) -> LBO returns:
        # IRR = (Equity_Out / Equity_In)^(1/years) - 1
        # MOIC = Equity_Out / Equity_In
```

#### SynergyService
```python
class SynergyService:
    def value_synergies(
        acquirer: CompanyProfile,
        target: CompanyProfile,
        combined: CompanyProfile,
        integration_costs: Money,
        synergy_timeline: List[Synergy]
    ) -> SynergyAnalysis:
        # Value each synergy type separately
        # Apply probability weighting
        # Discount to present value
```

---

## CONTEXT 7: FINANCIAL ADJUSTMENTS

**Bounded Context:** `FinancialAdjustments`
**Subdomain:** Supporting Domain — GAAP to economic reality
**Primary Files:** fcffginzu.xlsx (R&D converter, Operating lease converter), fcffsimpleginzu.xlsx

### Entities

#### FinancialAdjustment (Aggregate Root)
```python
class FinancialAdjustment:
    id: AdjustmentId
    adjustment_type: AdjustmentType  # RD_CAPITALIZATION, OPERATING_LEASE, OTHER
    original_value: Money
    adjusted_value: Money
    impact_on_ebit: Money
    impact_on_debt: Money
    impact_on_capital: Money
```

#### RDCapitalization
```python
class RDCapitalization:
    amortization_period: int  # years (industry-dependent)
    historical_rd: List[HistoricalRD]  # 10 years back
    current_rd_expense: Money
    unamortized_balance: Money
    current_amortization: Money
    ebit_adjustment: Money

    def calculate(
        rd_expense: Money,
        rd_history: List[HistoricalRD],
        industry: IndustryCode
    ) -> RDCapitalization:
        # Amortize R&D over industry standard period
        # Adjust EBIT: add back R&D expense, subtract amortization
```

#### OperatingLeaseConversion
```python
class OperatingLeaseConversion:
    current_lease_expense: Money
    commitments: List[LeaseCommitment]  # Years 1-5 + beyond
    pre_tax_cost_of_debt: Percentage
    lease_debt_equivalent: Money
    annual_depreciation: Money
    ebit_adjustment: Money
    debt_adjustment: Money

    def calculate(
        commitments: List[LeaseCommitment],
        marginal_cost_of_debt: Percentage
    ) -> OperatingLeaseConversion:
        # PV each year's commitment at Kd
        # Year 6+: treat as perpetuity
        # Lease_Debt = Σ Commitment_t / (1+Kd)^t
```

### Domain Services

#### RDAdjustmentService
```python
class RDAdjustmentService:
    def capitalize_rd(
        rd_expense: Money,
        rd_history: List[HistoricalRD],
        industry: IndustryCode
    ) -> RDCapitalization:
        # Get amortization period from industry table
        # Calculate unamortized balance
        # Calculate current year amortization
        # Adjust EBIT: +RD expense - amortization

    def get_amortization_period(industry: IndustryCode) -> int:
        # Advertising: 2 years
        # Tech Services: 3 years
        # Heavy Manufacturing: 10 years
        # Research with Patenting: 10 years
```

#### LeaseAdjustmentService
```python
class LeaseAdjustmentService:
    def convert_operating_leases(
        commitments: List[LeaseCommitment],
        marginal_cost_of_debt: Percentage
    ) -> OperatingLeaseConversion:
        # Year 1-5: discount each commitment
        # Year 6+: estimate perpetuity value
        # PV = Σ(commitment / (1+Kd)^t) + perpetuity / (1+Kd)^5
        # Adjust EBIT: +Lease expense - Depreciation
        # Adjust Debt: +Lease debt equivalent
```

---

## CONTEXT 8: MARKET REFERENCE DATA

**Bounded Context:** `MarketReference`
**Subdomain:** Generic Subdomain — Reference data
**Primary Files:** fcffginzu.xlsx (US Industry averages, Global Industry averages, Country ERP), macrodur.xls

### Entities

#### IndustryBenchmark (Aggregate Root)
```python
class IndustryBenchmark:
    industry_code: IndustryCode
    industry_name: str
    number_of_firms: int
    region: Region  # US or Global
    beta_unlevered: Decimal
    revenue_growth_5y: Percentage
    operating_margin: Percentage
    after_tax_roc: Percentage
    effective_tax_rate: Percentage
    country: Optional[Country]
```

#### CountryRiskData
```python
class CountryRiskData:
    country: Country
    moodys_rating: str
    adjusted_default_spread: Percentage
    equity_risk_premium: Percentage
    country_risk_premium: Percentage
    corporate_tax_rate: Percentage
    as_of_date: Date
```

#### MacroSensitivity
```python
class MacroSensitivity:
    company: Company
    asset_duration: Decimal
    cyclicality: Percentage  # beta vs GDP
    inflation_beta: Decimal
    dollar_beta: Decimal
    regression_r_squared: Decimal
```

### Value Objects

#### IndustryAverage
```python
@dataclass(frozen=True)
class IndustryAverage:
    unlevered_beta: Decimal
    revenue_growth: Percentage
    operating_margin: Percentage
    after_tax_roc: Percentage
    tax_rate: Percentage
    source: str  # "Damodaran Jan 2026"
```

### Domain Services

#### IndustryDataService
```python
class IndustryDataService:
    def get_industry_benchmark(
        industry_code: IndustryCode,
        region: Region
    ) -> IndustryBenchmark:
        # Return Damodaran industry data

    def get_beta_for_cap_structure(
        industry_code: IndustryCode,
        target_leverage: Ratio
    ) -> Decimal:
        # Get unlevered beta, relever at target D/E

    def get_operating_margin(
        industry_code: IndustryCode
    ) -> Percentage:
        # For margin normalization
```

#### CountryRiskService
```python
class CountryRiskService:
    def get_country_erp(country: Country, beta: Decimal) -> CountryRiskData:
        # Return: Moody's rating, default spread, country ERP

    def calculate_multinational_erp(
        revenue_by_country: Dict[Country, Money],
        base_erp: Percentage
    ) -> Percentage:
        # Revenue-weighted average ERP across countries
```

---

## CONTEXT 9: CAPITAL BUDGETING

**Bounded Context:** `CapitalBudgeting`
**Subdomain:** Supporting Domain — Project evaluation
**Primary Files:** capbudg.xls

### Entities

#### ProjectEvaluation (Aggregate Root)
```python
class ProjectEvaluation:
    id: ProjectId
    initial_investment: Money
    project_life: int
    salvage_value: Money
    depreciation_method: DepreciationMethod
    discount_rate: Percentage
    tax_rate: Percentage
    cash_flows: List[ProjectCashFlow]

    def calculate_npv() -> Money:
    def calculate_irr() -> Percentage:
    def calculate_payback_period() -> int
    def calculate_profitability_index() -> Decimal
```

### Value Objects

#### ProjectCashFlow
```python
@dataclass(frozen=True)
class ProjectCashFlow:
    year: int
    revenue: Money
    variable_expenses: Money
    fixed_expenses: Money
    ebitda: Money
    depreciation: Money
    ebit: Money
    taxes: Money
    after_tax_ncf: Money
    working_capital: Money
    net_cash_flow: Money
    discount_factor: Decimal
    pv_cash_flow: Money
```

### Domain Services

#### CapitalBudgetingService
```python
class CapitalBudgetingService:
    def calculate_npv(
        initial_investment: Money,
        cash_flows: List[Money],
        discount_rate: Percentage
    ) -> Money:
        # NPV = -I + Σ CF_t / (1+r)^t

    def calculate_irr(
        initial_investment: Money,
        cash_flows: List[Money]
    ) -> Percentage:
        # IRR: NPV = 0 at this rate
        # Use Newton-Raphson or bisection method

    def calculate_payback(
        initial_investment: Money,
        cash_flows: List[Money]
    ) -> int:
        # Years until cumulative CF > initial investment

    def calculate_profitability_index(
        cash_flows: List[Money],
        discount_rate: Percentage,
        initial_investment: Money
    ) -> Decimal:
        # PI = PV(benefits) / PV(costs)
```

---

## CONTEXT 10: PORTFOLIO MANAGEMENT

**Bounded Context:** `PortfolioManagement`
**Subdomain:** Core Domain — Portfolio construction & optimization
**Primary Sources:**
- `MODERN_PORTFOLIO.txt` — Elton, Gruber, Brown, Goetzmann (9th ed., Wiley 2014)
- `portfolio-optimization-book.txt` — Daniel P. Palomar (Cambridge UP 2025)
- `Active Portfolio Management.txt` — Grinold & Kahn (notes by Zhipeng Yan)

**Evidence Batch:** K1 (Portfolio theory books, extracted to `.claude/knowledge/books/txt-extract/`)

### Domain Logic (from K1 extraction)

The PortfolioManagement context handles optimal portfolio construction:
- Mean–variance optimization (Markowitz 1952)
- Maximum Sharpe ratio (tangency portfolio)
- Utility-based optimization (risk aversion parameterized)
- CAPM equilibrium pricing
- Alpha generation and Information Ratio measurement
- Fundamental Law of Active Management (IR = IC × BR)

### Entities

#### Portfolio (Aggregate Root)
```python
class Portfolio:
    id: PortfolioId
    benchmark: Benchmark
    weights: Dict[AssetId, Weight]       # w_i, sum = 1
    expected_return: Percentage          # w'μ
    expected_risk: Percentage            # sqrt(w'Σw)
    sharpe_ratio: SharpeRatio            # (E[R] - Rf) / σ
    alpha: Percentage                    # residual return vs CAPM
    beta: Beta                           # systematic risk vs benchmark
    information_ratio: InformationRatio  # alpha / residual_risk
    is_efficient: bool                   # on efficient frontier?
    created_at: Timestamp
    rebalanced_at: Optional[Timestamp]

    def calculate_expected_return(mu: Dict[AssetId, Percentage]) -> Percentage
    def calculate_variance(cov: CovarianceMatrix) -> Percentage
    def calculate_sharpe_ratio(rf: Percentage) -> SharpeRatio
    def calculate_alpha(capm: CAPMModel) -> Percentage
    def calculate_information_ratio(alpha: Percentage, residual_risk: Percentage) -> InformationRatio
    def is_on_efficient_frontier(frontier: EfficientFrontier) -> bool
```

#### EfficientFrontier
```python
class EfficientFrontier:
    id: FrontierId
    assets: List[Asset]
    expected_returns: Dict[AssetId, Percentage]  # μ
    covariance_matrix: CovarianceMatrix          # Σ
    risk_free_rate: Percentage                   # Rf
    portfolios: List[Portfolio]                  # frontier portfolios
    tangency_portfolio: Portfolio                # max Sharpe ratio
    min_variance_portfolio: Portfolio            # min risk

    def get_portfolio_for_risk(target_risk: Percentage) -> Portfolio
    def get_portfolio_for_return(target_return: Percentage) -> Portfolio
    def is_efficient(portfolio: Portfolio) -> bool
```

### Value Objects

#### Weight
```python
@dataclass(frozen=True)
class Weight:
    value: Decimal  # w_i ∈ [0, 1] (or [-1, 1] if shorting allowed)
    asset_id: AssetId

    def __post_init__(self):
        if not -1 <= self.value <= 1:
            raise ValueError("Weight must be in [-1, 1]")
```

#### SharpeRatio
```python
@dataclass(frozen=True)
class SharpeRatio:
    value: Decimal  # (E[R] - Rf) / σ

    def is_attractive(self, threshold: Decimal = Decimal("1.0")) -> bool:
        return self.value >= threshold
```

#### InformationRatio
```python
@dataclass(frozen=True)
class InformationRatio:
    value: Decimal  # α / ω (residual return / residual risk)
    ic: Optional[InformationCoefficient] = None  # forecasting skill
    breadth: Optional[int] = None  # independent forecasts per year

    @property
    def fundamental_law_check(self) -> bool:
        # IR ≈ IC × BR (within approximation tolerance)
        if self.ic and self.breadth:
            expected = self.ic.value * self.breadth
            return abs(self.value - expected) < Decimal("0.1")
        return True
```

#### InformationCoefficient
```python
@dataclass(frozen=True)
class InformationCoefficient:
    value: Decimal  # correlation between forecasts and actual outcomes, [-1, 1]

    def skill_level(self) -> str:
        if abs(self.value) >= Decimal("0.1"): return "high"
        if abs(self.value) >= Decimal("0.05"): return "moderate"
        return "low"
```

### Domain Services

#### PortfolioOptimizationService
```python
class PortfolioOptimizationService:
    def mean_variance_optimize(
        self,
        mu: Dict[AssetId, Percentage],
        sigma: CovarianceMatrix,
        target_risk: Optional[Percentage] = None,
        target_return: Optional[Percentage] = None,
        no_shorting: bool = True
    ) -> Portfolio:
        # Markowitz 1952: max w'μ s.t. w'Σw ≤ σ², w'1 = 1
        # Source: Palomar Ch.7 §7.1

    def max_sharpe_ratio(
        self,
        mu: Dict[AssetId, Percentage],
        sigma: CovarianceMatrix,
        rf: Percentage
    ) -> Portfolio:
        # max (w'μ - Rf) / sqrt(w'Σw) s.t. w'1 = 1
        # Source: Palomar Ch.7 §7.2

    def utility_optimize(
        self,
        mu: Dict[AssetId, Percentage],
        sigma: CovarianceMatrix,
        risk_aversion: Decimal  # λ
    ) -> Portfolio:
        # max w'μ - (λ/2) × w'Σw
        # Closed-form: w* = (1/λ) Σ^(-1) μ
        # Source: Palomar Ch.7 §7.3
```

#### CAPMService
```python
class CAPMService:
    def expected_return(
        self,
        beta: Beta,
        rf: Percentage,
        market_risk_premium: Percentage
    ) -> Percentage:
        # E[R] = Rf + β × ERP
        # Source: Grinold & Kahn Ch.2

    def alpha(
        self,
        actual_return: Percentage,
        expected_return: Percentage
    ) -> Percentage:
        # α = R_actual - E[R_CAPM]
        # Source: Grinold & Kahn Ch.5

    def security_market_line(
        self,
        betas: List[Beta]
    ) -> List[Tuple[Beta, Percentage]]:
        # Returns (β, E[R]) pairs on the SML
```

#### FundamentalLawService
```python
class FundamentalLawService:
    def information_ratio(
        self,
        ic: InformationCoefficient,
        breadth: int
    ) -> InformationRatio:
        # IR = IC × BR
        # Source: Grinold & Kahn Ch.6, formula (6.1)

    def optimal_aggressiveness(
        self,
        ir: InformationRatio,
        risk_aversion: Decimal  # λ
    ) -> Percentage:
        # ω* = IR / (2λ)
        # Source: Grinold & Kahn Ch.6

    def optimal_value_added(
        self,
        ir: InformationRatio,
        risk_aversion: Decimal  # λ
    ) -> Decimal:
        # VA* = IR² / (4λR)
        # Source: Grinold & Kahn Ch.6

    def check_additivity(
        self,
        components: List[Tuple[int, Decimal]]  # (BR, IC) pairs
    ) -> Decimal:
        # IR² = Σ BR_i × IC_i²
        # Source: Grinold & Kahn Ch.6 §II
```

### Business Rules (from K1 extraction)

1. **BR-PORT-001** — Portfolio weights must sum to 1 (fully invested constraint)
2. **BR-PORT-002** — Efficient frontier portfolios are not dominated (no portfolio with higher return at same/lower risk)
3. **BR-PORT-003** — Sharpe ratio requires risk-free rate input; tangency portfolio is investor-invariant (separation theorem)
4. **BR-PORT-004** — Alpha is benchmark-relative: alpha of benchmark = 0, alpha of risk-free = 0
5. **BR-PORT-005** — Information Ratio = IC × BR (Fundamental Law, approximate)
6. **BR-PORT-006** — Value added increases with square of Information Ratio: VA* ∝ IR²
7. **BR-PORT-007** — Forecasts must be independent for Fundamental Law to hold (no correlated information sources)
8. **BR-PORT-008** — Diversification benefit requires correlation < 1 between assets

---

## CROSS-CONTEXT RELATIONSHIPS

```
┌──────────────────────────────────────────────────────────┐
│                    VALUE FLOW                             │
│                                                          │
│  Market Data                                             │
│  (β_U, ERP, Rf, Kd)                                     │
│         │                                                │
│         ▼                                                │
│  Risk & Cost of Capital                                  │
│  (WACC, β_L, Ke)                                       │
│         │                                                │
│         ▼                                                │
│  Valuation Context                                       │
│  (FCFF, FCFE, DDM projections)                          │
│         │                                                │
│         ├──► Financial Adjustments ──► Adjusted Values  │
│         │                           (R&D, Leases)        │
│         ▼                                                │
│  EVA & Reporting                                         │
│  (EVA, Multiples)                                       │
│         │                                                │
│         ▼                                                │
│  M&A Context                                             │
│  (LBO, Synergies)                                        │
│                                                          │
│  ┌─────────────────────────────────────────────────┐    │
│  │         Option Context (parallel)               │    │
│  │  Real Options ↔ DCF Valuation                   │    │
│  │  Expand/Delay/Abandon = adjustments to FCFF     │    │
│  └─────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│                 AGGREGATE ROOTS                           │
│                                                          │
│  ValuationModel ◄── needs ──► CostOfCapitalModel         │
│       │                           │                      │
│       └── uses ──────────────────►                       │
│                                                          │
│  EVAModel ◄── derives from ──► ValuationModel           │
│       │                                                   │
│       └── confirms ──► Multiples                        │
│                                                          │
│  CapitalStructureModel ◄── optimizes ──► WACCService     │
│       │                                                   │
│       └── informs ──► ValuationModel                    │
│                                                          │
│  RealOption ◄── overlays ──► DCFValuation               │
│       │                                                   │
│       └── adds optionality ──► Total Value               │
└──────────────────────────────────────────────────────────┘
```

---

## AGGREGATE MAP

```
AGGREGATE                        | CONTEXT          | BOUNDED CONTEXT
---------------------------------|------------------|------------------
ValuationModel                  | VALUATION        | Aggregate Root
GrowthStage                     | VALUATION        | Part of Valuation
CashFlowProjection              | VALUATION        | Value Object
DiscountRate                    | VALUATION        | Value Object
TerminalValue                   | VALUATION        | Value Object
ValuationResult                  | VALUATION        | Value Object

CostOfCapitalModel              | RISK_COC         | Aggregate Root
BetaAnalysis                    | RISK_COC         | Entity
SyntheticRating                | RISK_COC         | Entity
ERPAnalysis                     | RISK_COC         | Entity
WACCComponents                  | RISK_COC         | Value Object
BondRating                      | RISK_COC         | Value Object
BetaAtLeverage                  | RISK_COC         | Value Object

EVAModel                        | EVA_REPORTING    | Aggregate Root
MultiplesAnalysis                | EVA_REPORTING    | Entity
EconomicValueAdded               | EVA_REPORTING    | Value Object
PeerMultiple                    | EVA_REPORTING    | Value Object

CapitalStructureModel            | CAP_STRUCTURE    | Aggregate Root
StructureScenario                | CAP_STRUCTURE    | Entity
CapitalStructure                 | CAP_STRUCTURE    | Value Object
OptimalDebtTarget               | CAP_STRUCTURE    | Value Object

RealOption                      | OPTIONS          | Aggregate Root
WarrantValuation                | OPTIONS          | Entity
BlackScholesParameters           | OPTIONS          | Value Object
OptionValue                     | OPTIONS          | Value Object

LBOModel                        | MERGERS_ACQ      | Aggregate Root
SynergyAnalysis                 | MERGERS_ACQ      | Entity
LBOLeverage                     | MERGERS_ACQ      | Value Object
SynergyStream                   | MERGERS_ACQ      | Value Object

FinancialAdjustment             | ADJUSTMENTS      | Aggregate Root
RDCapitalization                | ADJUSTMENTS      | Entity
OperatingLeaseConversion         | ADJUSTMENTS      | Entity

ProjectEvaluation               | CAP_BUDGETING    | Aggregate Root
ProjectCashFlow                 | CAP_BUDGETING    | Value Object

IndustryBenchmark               | MARKET_REF       | Aggregate Root
CountryRiskData                 | MARKET_REF       | Entity
MacroSensitivity               | MARKET_REF       | Entity
```

---

## FACTORY PATTERNS

```python
# Factory for creating a complete DCF valuation
class DCFValuationFactory:
    def create_valuation(
        company_data: CompanyFinancials,
        market_data: MarketData,
        industry_code: IndustryCode,
        country: Country
    ) -> ValuationModel:
        # 1. Get industry benchmarks
        # 2. Calculate beta (unlever from industry, relever with company D/E)
        # 3. Calculate WACC
        # 4. Normalize earnings (if needed)
        # 5. Create growth stages
        # 6. Project cash flows
        # 7. Calculate terminal value
        # 8. Return complete ValuationModel

# Factory for creating option-adjusted valuation
class RealOptionsValuationFactory:
    def add_real_options(
        base_valuation: ValuationModel,
        expansion_project: ExpansionProject,
        abandonment_project: AbandonmentProject
    ) -> RealOptionsValuation:
        # 1. Value expansion option
        # 2. Value delay option
        # 3. Value abandonment option
        # 4. Add to base DCF value
        # 5. Return option-adjusted valuation
```

---

## BOUNDED CONTEXT INTEGRATION

```
┌─────────────────────────────────────────────────────────────────┐
│                    INTEGRATION PATTERNS                          │
│                                                                  │
│  Shared Kernel (between Risk_COC and Valuation):                 │
│    • BondRating (used in both WACC calc and valuation)          │
│    • Beta (calculated in Risk, used in valuation)                │
│                                                                  │
│  Conformist (Market Reference → all contexts):                    │
│    • Industry benchmarks published by Market Reference            │
│    • All contexts read from this source                          │
│                                                                  │
│  Customer-Supplier (Valuation ← Capital Structure):               │
│    • Capital Structure suggests optimal D/E                      │
│    • Valuation consumes WACC at optimal D/E                      │
│                                                                  │
│  Anticorruption (all contexts ↔ Damodaran Source):              │
│    • DamodaranSourceAdapter translates Excel → Domain Model      │
│    • Prevents source domain concepts leaking into our model      │
│                                                                  │
│  Open Host Service (DamodaranSource → all contexts):             │
│    • DamodaranSourceAdapter = OHS implementation                │
│    • All 41 files parsed through single adapter                  │
│    • Each context uses only the interface it needs               │
└─────────────────────────────────────────────────────────────────┘
```
