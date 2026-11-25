# Domain Design — Portfolio Management (Batch K1)

> **Bounded Context:** `PortfolioManagement`
> **Subdomain:** Core Domain — Portfolio construction & optimization
> **Source:** Batch K1 knowledge ingestion (3 portfolio theory books)
> **Evidence:** `.claude/archive/docs/excel/FINANCIAL_CONCEPT_CATALOG.md` §M
> **Evidence:** `.claude/archive/docs/excel/DDD_DOMAIN_MAP.md` §CONTEXT-10
> **Evidence:** `.claude/archive/docs/excel/CONCEPT_RELATIONSHIP_GRAPH.md` §3

---

## §1 Bounded Context Overview

```
PortfolioManagement Context
├── Aggregate: Portfolio
│   ├── weights: Weight[]
│   ├── expected_return: Percentage
│   ├── expected_risk: Percentage
│   ├── sharpe_ratio: SharpeRatio
│   ├── alpha: Percentage
│   ├── beta: Beta
│   └── information_ratio: InformationRatio
├── Aggregate: EfficientFrontier
│   ├── assets: Asset[]
│   ├── portfolios: Portfolio[]
│   ├── tangency_portfolio: Portfolio
│   └── min_variance_portfolio: Portfolio
├── Value Object: Weight (w_i ∈ [-1, 1], sum = 1)
├── Value Object: SharpeRatio ((E[R]-Rf)/σ)
├── Value Object: InformationRatio (α/ω)
├── Value Object: InformationCoefficient (correlation forecast↔actual)
├── Service: PortfolioOptimizationService (Markowitz, Sharpe, Utility)
├── Service: CAPMService (E[R]=Rf+β×ERP, alpha)
└── Service: FundamentalLawService (IR=IC×BR, ω*=IR/(2λ), VA*=IR²/(4λR))
```

**Primary Sources:**
- Elton, Gruber, Brown, Goetzmann — *Modern Portfolio Theory & Investment Analysis*, 9th ed., Wiley 2014
- Daniel P. Palomar — *Portfolio Optimization: Theory and Application*, Cambridge UP 2025
- Grinold & Kahn — *Active Portfolio Management* (notes by Zhipeng Yan)

---

## §2 Ubiquitous Language

| Term | Definition | Source |
|------|-----------|--------|
| Portfolio | Collection of weighted assets with expected return and risk | Elton/Gruber Part 2 |
| Efficient Frontier | Set of portfolios with max return for each risk level | Markowitz 1952, Palomar Ch.7 |
| Tangency Portfolio | Max Sharpe ratio portfolio on efficient frontier | Palomar Ch.7 §7.2 |
| Weight (w_i) | Proportion of portfolio invested in asset i | Markowitz 1952 |
| Expected Return (μ) | Forecasted return of asset or portfolio | Palomar Ch.7 §7.1 |
| Covariance Matrix (Σ) | Pairwise covariances of asset returns | Palomar Ch.7 §7.1 |
| Sharpe Ratio | (E[R] − Rf) / σ — risk-adjusted return | Palomar Ch.7 §7.2 |
| Beta (β) | Cov(Ri, Rm) / Var(Rm) — systematic risk | Grinold & Kahn Ch.2 |
| Alpha (α) | Residual return not explained by CAPM | Grinold & Kahn Ch.5 |
| Information Ratio (IR) | α / ω — residual return per unit residual risk | Grinold & Kahn Ch.5-6 |
| Information Coefficient (IC) | Correlation between forecasts and outcomes | Grinold & Kahn Ch.6 |
| Breadth (BR) | Number of independent forecasts per year | Grinold & Kahn Ch.6 |
| Fundamental Law | IR = IC × BR — connects skill and breadth to opportunity | Grinold & Kahn Ch.6 |
| Residual Risk (ω) | Volatility of residual returns (tracking error) | Grinold & Kahn Ch.5 |
| Value Added (VA*) | Risk-adjusted return from active management | Grinold & Kahn Ch.6 |

---

## §3 Business Rules

| Rule ID | Rule | Source |
|---------|------|--------|
| BR-PORT-001 | Portfolio weights must sum to 1 (fully invested) | Markowitz 1952 |
| BR-PORT-002 | Efficient frontier portfolios are not dominated | Markowitz 1952 |
| BR-PORT-003 | Tangency portfolio is investor-invariant (separation theorem) | Palomar Ch.7 §7.2 |
| BR-PORT-004 | Alpha of benchmark = 0; alpha of risk-free asset = 0 | Grinold & Kahn Ch.5 |
| BR-PORT-005 | Information Ratio = IC × BR (Fundamental Law, approximate) | Grinold & Kahn Ch.6 |
| BR-PORT-006 | Value added increases with square of IR: VA* ∝ IR² | Grinold & Kahn Ch.6 |
| BR-PORT-007 | Forecasts must be independent for Fundamental Law validity | Grinold & Kahn Ch.6 |
| BR-PORT-008 | Diversification benefit requires correlation < 1 | Elton/Gruber Part 2 |

---

## §4 Domain Model (TypeScript)

```typescript
// === Value Objects ===

export type Weight = number;        // w_i ∈ [-1, 1], Σw = 1
export type Percentage = number;    // decimal, e.g. 0.05 = 5%
export type AssetId = string;
export type PortfolioId = string;

export interface SharpeRatio {
    readonly value: number;         // (E[R] - Rf) / σ
    readonly isAttractive: (threshold?: number) => boolean;
}

export interface InformationRatio {
    readonly value: number;         // α / ω
    readonly ic?: InformationCoefficient;
    readonly breadth?: number;
}

export interface InformationCoefficient {
    readonly value: number;         // correlation [-1, 1]
}

export interface Beta {
    readonly value: number;         // systematic risk vs benchmark
}

// === Entities ===

export interface Asset {
    readonly id: AssetId;
    readonly expectedReturn: Percentage;
    readonly covarianceWith: Map<AssetId, number>; // row of Σ
}

export interface Portfolio {
    readonly id: PortfolioId;
    readonly benchmark: AssetId;
    readonly weights: Map<AssetId, Weight>;
    readonly expectedReturn: Percentage;
    readonly expectedRisk: Percentage;   // σ_p
    readonly sharpeRatio: SharpeRatio;
    readonly alpha: Percentage;
    readonly beta: Beta;
    readonly informationRatio: InformationRatio;
    readonly isEfficient: boolean;
}

export interface EfficientFrontier {
    readonly id: string;
    readonly assets: Asset[];
    readonly expectedReturns: Map<AssetId, Percentage>;
    readonly covarianceMatrix: Map<AssetId, Map<AssetId, number>>;
    readonly riskFreeRate: Percentage;
    readonly portfolios: Portfolio[];
    readonly tangencyPortfolio: Portfolio;
    readonly minVariancePortfolio: Portfolio;
}

// === Domain Services ===

export interface PortfolioOptimizationService {
    meanVarianceOptimize(
        mu: Map<AssetId, Percentage>,
        sigma: Map<AssetId, Map<AssetId, number>>,
        targetRisk?: Percentage,
        targetReturn?: Percentage,
        noShorting?: boolean,
    ): Portfolio;

    maxSharpeRatio(
        mu: Map<AssetId, Percentage>,
        sigma: Map<AssetId, Map<AssetId, number>>,
        rf: Percentage,
    ): Portfolio;

    utilityOptimize(
        mu: Map<AssetId, Percentage>,
        sigma: Map<AssetId, Map<AssetId, number>>,
        riskAversion: number, // λ
    ): Portfolio;
}

export interface CAPMService {
    expectedReturn(
        beta: Beta,
        rf: Percentage,
        marketRiskPremium: Percentage,
    ): Percentage;

    alpha(
        actualReturn: Percentage,
        expectedReturn: Percentage,
    ): Percentage;
}

export interface FundamentalLawService {
    informationRatio(
        ic: InformationCoefficient,
        breadth: number,
    ): InformationRatio;

    optimalAggressiveness(
        ir: InformationRatio,
        riskAversion: number, // λ
    ): Percentage; // ω* = IR / (2λ)

    optimalValueAdded(
        ir: InformationRatio,
        riskAversion: number, // λ
    ): number; // VA* = IR² / (4λR)
}
```

---

## §5 Formulas (with Evidence)

| # | Formula | Evidence | Book | Chapter |
|---|---------|----------|------|---------|
| F1 | max w'μ s.t. w'Σw ≤ σ², w'1 = 1 | Palomar Ch.7 §7.1 | Portfolio Optimization | 7.1 |
| F2 | max (w'μ − Rf)/σ_p s.t. w'1 = 1 | Palomar Ch.7 §7.2 | Portfolio Optimization | 7.2 |
| F3 | max w'μ − (λ/2)w'Σw | Palomar Ch.7 §7.3 | Portfolio Optimization | 7.3 |
| F4 | E[R] = Rf + β × ERP | Grinold & Kahn Ch.2 | Active Portfolio Management | 2 |
| F5 | R − Rf = α + β(Rm − Rf) + ε | Grinold & Kahn Ch.5 | Active Portfolio Management | 5 |
| F6 | IR = α / ω | Grinold & Kahn Ch.5 | Active Portfolio Management | 5 |
| F7 | IR = IC × BR | Grinold & Kahn Ch.6 (6.1) | Active Portfolio Management | 6 |
| F8 | ω* = IR / (2λ) | Grinold & Kahn Ch.6 | Active Portfolio Management | 6 |
| F9 | VA* = IR² / (4λR) | Grinold & Kahn Ch.6 | Active Portfolio Management | 6 |
| F10 | IR² = Σ BRᵢ × ICᵢ² | Grinold & Kahn Ch.6 §II | Active Portfolio Management | 6 |
| F11 | σ_p² = w'Σw | Elton/Gruber Part 2 | Modern Portfolio Theory | 5-6 |

---

## §6 Cross-Context Links

| Target Context | Relationship | Shared Kernel | Notes |
|---------------|-------------|---------------|-------|
| Risk & Cost of Capital | Upstream dependency | Beta, ERP, Rf | CAPM uses β, ERP, Rf from Risk context |
| Valuation | Downstream consumer | Portfolio weights | Portfolio optimization feeds into valuation inputs |
| Market Reference Data | Upstream dependency | Asset universe, benchmarks | Asset master data from reference context |

**Shared Kernel:**
- `Beta` — calculated in Risk context, consumed in Portfolio (CAPM beta)
- `ERP` — calculated in Risk context, consumed in Portfolio (CAPM expected return)
- `Rf` — calculated in Risk context, consumed in Portfolio (Sharpe ratio, CAPM)

**Anticorruption Layer:**
- `PortfolioDomainAdapter` — translates book concepts (IR, alpha, Fundamental Law) into domain model
- Prevents academic finance terminology from leaking into valuation context

---

## §7 Evidence Traceability (Batch K1)

| Concept | Book | Location | Evidence ID |
|---------|------|----------|-------------|
| Mean-Variance Optimization | Palomar | Ch.7 §7.1, pp. 175-183 | K1-PORT-001 |
| Max Sharpe Ratio | Palomar | Ch.7 §7.2, pp. 183-187 | K1-PORT-002 |
| Utility-Based Portfolios | Palomar | Ch.7 §7.3, pp. 187-191 | K1-PORT-003 |
| CAPM | Grinold & Kahn | Ch.2, pp. 2-3 | K1-PORT-004 |
| Alpha | Grinold & Kahn | Ch.5, pp. 5-6 | K1-PORT-005 |
| Information Ratio | Grinold & Kahn | Ch.5-6, pp. 5-9 | K1-PORT-006 |
| Fundamental Law (IR=IC×BR) | Grinold & Kahn | Ch.6, formula (6.1), p. 9 | K1-PORT-007 |
| Diversification | Elton/Gruber | Part 2, Ch.5-6 | K1-PORT-008 |
| Efficient Frontier | Markowitz 1952 / Palomar | Ch.7 §7.1 | K1-PORT-009 |
| Residual Frontier | Grinold & Kahn | Ch.5, pp. 5-6 | K1-PORT-010 |

**Cross-check with Damodaran (s3):**
- CAPM (Section A.4 of CONCEPT_CATALOG) — consistent
- Beta (Section A.3 of CONCEPT_CATALOG) — consistent
- ERP (Section A.2 of CONCEPT_CATALOG) — consistent
- No conflicts detected

**Status:** Batch K1 concept extraction complete. Domain model ready for implementation (s5/s7/s10).
