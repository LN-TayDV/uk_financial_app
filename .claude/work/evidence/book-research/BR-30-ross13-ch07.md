# Evidence File: Ross 13th Edition - Chapter 7: Risk Analysis, Real Options, and Capital Budgeting

**Book**: Corporate Finance (Ross, Westerfield, Jaffe), 13th Edition
**Chapter**: 7 - Risk Analysis, Real Options, and Capital Budgeting
**Source Location**: CF_ROSS13.txt lines 22002-24319 (Chapter 7 spans lines 22002-24319; Chapter 8 starts at line 24329)
**Evidence ID**: BR-30
**Date Extracted**: 2026-11-16

---

## Chapter Summary
Chapter 7 extends the NPV framework from Chapters 4-6 to address risk in capital budgeting. It covers sensitivity analysis, scenario analysis, break-even analysis (accounting vs. financial), Monte Carlo simulation, real options (option to expand, option to abandon, timing options), and decision trees as a framework for valuing projects with embedded managerial flexibility.

---

## Key Concepts and Formulas

### 7.1 Sensitivity Analysis, Scenario Analysis, and Break-Even Analysis

#### Sensitivity Analysis
- **Purpose**: Shows how NPV changes when one variable changes while others held constant
- **Table 7.3 Example**: Solar jet engine project - varies market size, market share, price, variable cost, fixed cost, investment
- **Limitations**:
  1. Modifies one variable at a time (variables often move together)
  2. May give false sense of security if all pessimistic NPVs are positive
  3. Treats variables in isolation when they're likely correlated

#### Scenario Analysis
- **Definition**: Examines a number of different likely scenarios where each scenario involves a confluence of factors
- **Example**: Plane crash scenario - reduces market size to 7,000 (70% of expectation) and market share to 20% (2/3 of expectation)
- **NPV Calculation**: −$2,719 = −$1,500 − $364 × PVIFA(15%,5)
- **Advantage over sensitivity**: Captures variable interactions

#### Break-Even Analysis
- **Accounting Break-Even Point**: Sales level where accounting profit = 0
  - Formula: Q = (Fixed Costs + Depreciation) / (Price - Variable Cost)
  - Solar jet example: Q = ($1,940M + $300M) / ($2M - $1M) = 2,240 engines
  
- **Cash Break-Even Point**: Sales level where operating cash flow = 0
  - Formula: Q = Fixed Costs × (1 - T_c) / ((Price - Variable Cost) × (1 - T_c))
  - Or simply: Q = Fixed Costs / (Price - Variable Cost) [taxes cancel out]
  
- **Financial Break-Even Point**: Sales level where NPV = 0
  - Uses Equivalent Annual Cost (EAC) of initial investment
  - EAC = Initial Investment / PVIFA(r, n)
  - Solar jet example: EAC = $1,500M / 3.3522 = $447.5M
  - Formula: Q = [EAC + Fixed Costs × (1 - T_c) - Depreciation × T_c] / [(Price - Variable Cost) × (1 - T_c)]
  - Solar jet example: Q = $1,917.1M / $0.79M = 2,427 engines

#### Key Insight
- **Order of Break-Even Points**: Accounting < Financial (usually)
- Accounting break-even ignores opportunity cost of capital
- Financial break-even includes EAC which reflects opportunity cost
- Companies breaking even on accounting basis are losing money (opportunity cost not recovered)

### 7.2 Monte Carlo Simulation

#### Five Basic Steps
1. **Specify the Basic Model**: Break cash flow into components (revenue, costs, investment)
2. **Specify a Distribution for Each Variable**: Probability distributions for each uncertain variable
3. **The Computer Draws One Outcome**: Random draw from each distribution
4. **Repeat the Procedure**: Generate thousands/millions of outcomes
5. **Calculate NPV**: Discount expected cash flows from simulated distribution

#### Key Features
- **Variable Interactions**: Explicitly modeled (e.g., price depends on industry sales)
- **Output**: Distribution of cash flows for each future year
- **Example (BBI Hydrogen Grill)**:
  - Industry sales: 20% prob 10M, 60% prob 10.5M, 20% prob 11M
  - Market share: skewed distribution (10% at 1%, 20% at 2%, 30% at 3%, 25% at 4%, 10% at 5%, 5% at 8%)
  - Price = $190 + 1 × Industry Sales (millions) ± $3 (50/50)
- **Usage**: Only ~15% of firms use Monte Carlo (Graham & Harvey)
- **Limitations**: Modeling complexity; output lacks economic intuition

### 7.3 Real Options

#### Core Concept
- **Traditional NPV ignores managerial flexibility** after project initiation
- **Real Options**: Options to expand, abandon, delay, or modify projects
- **Result**: NPV underestimates true value if real options not considered

#### Option to Expand
- **Ice Hotel Example**: 
  - Initial NPV = -$2M (perpetual cash flows of $2M/year, $12M investment, 20% discount)
  - 50% chance $3M/year (optimistic), 50% chance $1M/year (pessimistic)
  - If optimistic and 10 locations available: NPV = 0.5 × 10 × $3M + 0.5 × (-$7M) = $11.5M
- **Value**: Option to scale up successful pilot projects

#### Option to Abandon
- **Ice Hotel Example (Modified)**:
  - 50% chance $6M/year, 50% chance -$2M/year
  - Without abandonment: NPV = 0.5 × $18M + 0.5 × (-$22M) = -$2M (reject)
  - With abandonment after Year 1: NPV = 0.5 × $18M + 0.5 × (-$12M - $2M/1.2) = $2.17M (accept)
- **Movie Industry Example**: Scripts → Production → Release with abandonment options at each stage
- **Euro Disney Case**: Multiple real options exercised (reformulate, expand, abandon, bailout)
- **Pharma Industry**: 88% of drugs fail clinical trials - abandonment option critical

#### Timing Options
- **Vacant Land Example**: 
  - Office building NPV = -$100,000 currently (construction $1M, rent $90K, r=10%)
  - Urban revitalization may increase rents → timing option to wait
  - Land has value today due to option to build later if rents rise
- **Mining Operations**: Copper mine unprofitable now, but may be profitable if copper prices rise

### 7.4 Decision Trees

#### Framework
- **Represents sequential decisions** under uncertainty
- **Squares** = decision points, **Circles** = chance nodes (receipt of information)
- **Backward Induction**: Solve from end to beginning

#### SEC Solar Jet Engine Example
- **Year 0 Decision**: Invest $100M in test marketing (75% success probability)
- **Year 1 Decision**: If successful, invest $1,500M for full production (NPV = $1,518M at Year 1)
- **If unsuccessful**: Don't invest (NPV = -$3,611M)
- **Backward Solution**:
  - Year 1 expected payoff = 0.75 × $1,518M + 0.25 × $0 = $1,139M
  - Year 0 NPV = -$100M + $1,139M / 1.15 = $890M (positive → test)
- **Warning**: Higher discount rate may be appropriate for riskier test marketing phase

---

## Key Formulas

| Concept | Formula |
|---------|---------|
| Accounting Break-Even | Q = (FC + Dep) / (P - VC) |
| Cash Break-Even | Q = FC / (P - VC) |
| EAC | Initial Investment / PVIFA(r, n) |
| Financial Break-Even | Q = [EAC + FC×(1-T_c) - Dep×T_c] / [(P - VC)×(1-T_c)] |
| Pretax Contribution Margin | P - VC |
| After-tax Contribution Margin | (P - VC) × (1 - T_c) |
| Monte Carlo Step 3 Probability | Π P(component) for independent variables |
| Decision Tree Expected Payoff | Σ P(outcome) × Payoff(outcome) |
| Option to Expand Value | P(success) × NPV(expanded) + P(failure) × NPV(not expanded) |
| Option to Abandon Value | P(success) × NPV(continue) + P(failure) × NPV(abandon) |

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| Sensitivity Analysis | CFN, ANL, FRM | CFN-004, ANL-001 |
| Scenario Analysis | CFN, ANL, FRM | CFN-004, ANL-001 |
| Accounting Break-Even | CFN, ACC, ORD | CFN-004 |
| Cash Break-Even | CFN, CAS | CFN-004 |
| Financial Break-Even | CFN, ANL | CFN-004 |
| EAC (Equivalent Annual Cost) | CFN, ANL | CFN-004 |
| Monte Carlo Simulation | CFN, FRM, ANL | CFN-004, FRM-001 |
| Probability Distributions | FRM, ANL | FRM-001, ANL-001 |
| Real Options (Expand) | CFN, ORD, ANL | CFN-004, ORD-001 |
| Real Options (Abandon) | CFN, ORD, CAS | CFN-004, ORD-001 |
| Timing Options | CFN, ORD | CFN-004 |
| Decision Trees | CFN, ANL, ORD | CFN-004, ANL-001 |
| Backward Induction | ANL, ORD | ANL-001 |

---

## Evidence Quotes

> "Sensitivity analysis shows NPV under varying assumptions, giving managers a better feel for the project's risks. Unfortunately, sensitivity analysis modifies only one variable at a time, but many variables are likely to vary together in the real world." (Lines 23507-23510)

> "Monte Carlo simulation begins with a model of the firm's cash flows, based on both the interactions between different variables and the movement of each individual variable over time. Random sampling generates a distribution of these cash flows for each period, leading to a net present value calculation." (Lines 23514-23517)

> "We analyzed the hidden options in capital budgeting, such as the option to expand, the option to abandon, and timing options." (Lines 23517-23519)

> "Decision trees represent an approach for valuing projects with these hidden, or real, options." (Lines 23519-23520)

> "Companies that just break even on an accounting basis are not recovering the opportunity cost of the initial investment." (Line 22616-22617)

> "The abandonment option increases the value of any potential project." (Line 23102-23103)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR30-0001 | Sensitivity Analysis Definition | Vary one input, hold others constant | CFN, ANL, FRM | CFN-004 |
| KI-BR30-0002 | Sensitivity Analysis Limitation 1 | One variable at a time | CFN, FRM | CFN-004 |
| KI-BR30-0003 | Sensitivity Analysis Limitation 2 | False sense of security | CFN, FRM | CFN-004 |
| KI-BR30-0004 | Sensitivity Analysis Limitation 3 | Variables treated in isolation | CFN, FRM | CFN-004 |
| KI-BR30-0005 | Scenario Analysis Definition | Multiple variables change together | CFN, ANL, FRM | CFN-004 |
| KI-BR30-0006 | Accounting Break-Even | Q = (FC + Dep) / (P - VC) | CFN, ACC, ORD | CFN-004 |
| KI-BR30-0007 | Cash Break-Even | Q = FC / (P - VC) | CFN, CAS | CFN-004 |
| KI-BR30-0008 | Financial Break-Even | Q = [EAC + FC(1-T) - Dep×T] / [(P-VC)(1-T)] | CFN, ANL | CFN-004 |
| KI-BR30-0009 | EAC Formula | Initial Investment / PVIFA(r, n) | CFN, ANL | CFN-004 |
| KI-BR30-0010 | Pretax Contribution Margin | P - VC | CFN, ORD | CFN-004 |
| KI-BR30-0011 | After-tax Contribution Margin | (P - VC) × (1 - T_c) | CFN, TAX | CFN-004 |
| KI-BR30-0012 | Break-Even Order | Accounting < Financial | CFN, ANL | CFN-004 |
| KI-BR30-0013 | Accounting vs Financial BE | Accounting ignores opportunity cost | CFN, ANL | CFN-004 |
| KI-BR30-0014 | Monte Carlo Step 1 | Specify basic cash flow model | CFN, FRM, ANL | CFN-004 |
| KI-BR30-0015 | Monte Carlo Step 2 | Specify distribution for each variable | FRM, ANL | FRM-001 |
| KI-BR30-0016 | Monte Carlo Step 3 | Computer draws one outcome | FRM, ANL | FRM-001 |
| KI-BR30-0017 | Monte Carlo Step 4 | Repeat procedure (thousands of outcomes) | FRM, ANL | FRM-001 |
| KI-BR30-0018 | Monte Carlo Step 5 | Calculate NPV from distribution | CFN, FRM, ANL | CFN-004 |
| KI-BR30-0019 | Monte Carlo Variable Interactions | Explicitly modeled | FRM, ANL | FRM-001 |
| KI-BR30-0020 | Monte Carlo Usage | ~15% of firms (Graham & Harvey) | CFN, FRM | CFN-004 |
| KI-BR30-0021 | Real Options Definition | Managerial flexibility after initiation | CFN, ORD, ANL | CFN-004 |
| KI-BR30-0022 | NPV Underestimates without Real Options | Traditional NPV ignores adjustments | CFN, ANL | CFN-004 |
| KI-BR30-0023 | Option to Expand | Scale up successful pilots | CFN, ORD, ANL | CFN-004, ORD-001 |
| KI-BR30-0024 | Option to Expand Example | Ice hotel: 10 locations if optimistic | CFN, ORD | CFN-004 |
| KI-BR30-0025 | Option to Abandon | Terminate failing projects | CFN, ORD, CAS | CFN-004, ORD-001 |
| KI-BR30-0026 | Option to Abandon Example | Ice hotel: abandon after Year 1 if -$2M | CFN, ORD | CFN-004 |
| KI-BR30-0027 | Abandonment Increases Project Value | Option value positive | CFN, ORD | CFN-004 |
| KI-BR30-0028 | Movie Industry Abandonment | Scripts (80%+ abandoned), production, release | CFN, ORD | CFN-004 |
| KI-BR30-0029 | Euro Disney Real Options | Reformulate, expand, abandon, bailout | CFN, ORD | CFN-004 |
| KI-BR30-0030 | Pharma Abandonment | 88% fail clinical trials, 97% oncology | CFN, ORD | CFN-004 |
| KI-BR30-0031 | Timing Option | Wait to invest until conditions improve | CFN, ORD | CFN-004 |
| KI-BR30-0032 | Vacant Land Timing Option | Land value from future build option | CFN, ORD | CFN-004 |
| KI-BR30-0033 | Mining Timing Option | Wait for commodity price increase | CFN, ORD | CFN-004 |
| KI-BR30-0034 | Decision Tree Framework | Sequential decisions under uncertainty | CFN, ANL, ORD | CFN-004 |
| KI-BR30-0035 | Decision Tree Nodes | Squares=decisions, Circles=chance | ANL, ORD | ANL-001 |
| KI-BR30-0036 | Backward Induction | Solve from end to beginning | ANL, ORD | ANL-001 |
| KI-BR30-0037 | SEC Decision Tree Example | Test ($100M) → Invest ($1,500M) | CFN, ANL, ORD | CFN-004 |
| KI-BR30-0038 | Decision Tree NPV Calculation | Year 0 NPV = -Test Cost + E[Payoff]/(1+r) | CFN, ANL | CFN-004 |
| KI-BR30-0039 | Test Marketing Discount Rate Warning | Higher rate for riskier test phase | CFN, FRM | CFN-004 |

---

## Cross-References
- **Builds on**: Ross Ch4 (DCF, EAC), Ch5 (NPV, IRR), Ch6 (Capital budgeting, incremental CFs)
- **Applied in**: Ross Ch13 (WACC for discount rate), Ch18 (APV, FTE, WACC for levered firm)
- **Related to**: Bodie Ch6 (Capital allocation), Ch7 (Optimal risky portfolios)
- **Damodaran**: Real options valuation templates

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate (CF_ROSS13.txt lines 22002-24319)
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas
- ✅ Evidence file created as BR-30-ross13-ch07.md