# Evidence File: Corporate Finance and Investment (Pike & Neale 5th Ed) - Chapter 5: Investment Appraisal Methods

**Book**: Corporate Finance and Investment: Decisions & Strategies, 5th Edition (Richard Pike & Bill Neale)
**Chapter**: 5 - Investment Appraisal Methods
**Source Location**: CFINV.txt lines 8843-10439 (Chapter 5 spans lines 8843-10439; Chapter 6 starts at line 10437)
**Evidence ID**: BR-33
**Date Extracted**: 2026-11-16

---

## Chapter Summary
Chapter 5 presents the main methods of investment appraisal, their strengths and limitations, and how to handle capital rationing. It covers cash flow analysis, three DCF methods (NPV, IRR, PI), non-discounting methods (payback, ARR), ranking mutually exclusive projects (scale differences, variable discount rates, unconventional cash flows), NPV vs IRR reinvestment assumptions, modified IRR (MIRR), and capital rationing (hard vs soft, single-period using PI, multi-period using linear/integer programming). Worked examples throughout (Lara/Carling/Bruno, Mervtech, Flintoff plc).

---

## Key Concepts and Formulas

### 5.1 Introduction
- **Core Principle**: Invest in projects with positive NPV to create shareholder wealth
- **Company Practice**: "Measure all potential projects by their cash flow merit. Discount projected cash flows back to present value... to determine if it will add incremental value after compensating for a given level of risk."

### 5.2 Cash Flow Analysis

#### Cash Flow vs Profit
- **Profit** based on accounting concepts (matching principle) - includes accruals, depreciation
- **Cash Flow** considers actual inflows/outflows; non-cash items (depreciation) excluded
- **Oval Furniture Example**: £60K profit but 2-year credit terms → no cash for 2 years

#### Timing of Cash Flows
- Initial outlay = Year 0 (start of project)
- Subsequent cash flows treated as year-end (conservative, slightly understates NPV)

#### Incremental Analysis
- **Formula**: Project CFt = CFt (firm with project) - CFt (firm without project)
- Only incremental cash flows matter

### 5.3 Net Present Value (NPV)

#### NPV Formula
- NPV = Σ(Xt / (1+k)^t) - I
- Xt = net cash flow at end of year t
- I = initial outlay (Year 0)
- k = required rate of return (discount rate)

#### Lara/Carling Example (Required return = 14%)
| Project | Outlay | Annual Savings | NPV at 14% |
|---------|--------|----------------|------------|
| Lara | £40,000 | 16K, 16K, 16K, 12K | **+£4,252** (Accept) |
| Carling | £50,000 | 17K × 4 years (annuity) | **-£467** (Reject) |

#### NPV Interpretation (Table 5.2)
- Firm could borrow £44,252 (cost + NPV), pay £4,252 dividend today
- Project cash flows cover interest (14%) and repayments exactly
- Shareholders better off by £4,252 immediately

### 5.4 Internal Rate of Return (IRR)

#### Definition
- **IRR (DCF Yield)**: Discount rate r that produces NPV = 0
- Σ(Xt / (1+r)^t) - I = 0
- Accept if r > k (required return)

#### Calculation Methods
1. **Trial and Error + Linear Interpolation**:
   - IRR = r1 + [N1 / (N1 - N2)] × (r2 - r1)
   - Where N1, N2 = NPVs at rates r1, r2
   
2. **Annuity Shortcut** (constant cash flows):
   - PVIFA(r, n) = I / Annual Cash Flow
   - Look up in tables

3. **Spreadsheet**: Financial/IRR function

#### Lara Example
- At 18%: NPV = +£976
- At 20%: NPV = -£510
- **IRR = 18% + (976/(976+510)) × 2% = 19.31%**
- Well above 14% required → Accept

#### Carling Example (Annuity)
- PVIFA(r,4) = £50,000/£17,000 = 2.9411
- Between 13% (2.9745) and 14% (2.9137) → **IRR ≈ 13.5%**
- Below 14% → Reject

### 5.5 Profitability Index (PI) / Benefit-Cost Ratio

#### Formula
- **PI** = PV of Benefits / PV of Outlay = 1 + NPV / PV of Outlay
- **Decision Rule**: Accept if PI > 1.0
- Higher PI = more attractive

#### Lara/Carling PI
| Project | PV Benefits | PV Outlay | PI |
|---------|-------------|-----------|-----|
| Lara | £44,252 | £40,000 | **1.106** |
| Carling | £49,533 | £50,000 | **0.991** |

### 5.6 Payback Period

#### Simple Payback
- Time for cumulative cash inflows to equal initial outlay
- **Lara**: 2.5 years (£8K/£16K into Year 3)
- **Carling**: 2.9 years (£16K/£17K into Year 3)

#### Discounted Payback
- Time for cumulative *discounted* cash flows to equal outlay
- **Lara at 14%**: ~3.5 years (recoups only in final year)

#### Problems with Payback
1. Ignores time-value of money (except discounted payback)
2. Ignores cash flows after payback period
3. Arbitrary payback criteria (no theoretical basis for 2-year vs 3-year)

### 5.7 Accounting Rate of Return (ARR)

#### Formulas
- **ARR (Total Investment)** = Average Annual Profit / Initial Capital Invested × 100
- **ARR (Average Investment)** = Average Annual Profit / Average Capital Invested × 100
- Average Investment = (Opening + Closing Book Value) / 2

#### Lara/Carling Example (Straight-line depreciation)
| Project | Annual Depreciation | Annual Profit | Avg Profit | ARR (Initial) | ARR (Average) |
|---------|---------------------|---------------|------------|---------------|---------------|
| Lara | £10,000 | £6K, £6K, £6K, £2K | £5,000 | **12.5%** | 25% |
| Carling | £12,500 | £4,500 × 4 | £4,500 | **9%** | 18% |

#### Problems with ARR
1. Based on profits, not cash flows
2. Ignores timing of cash flows
3. Ignores size and life of investment
4. **Paradox**: Adding a profitable Year 5 (£1K) *reduces* ARR from 25% to 21% (averaging over more years)

### 5.8 Ranking Mutually Exclusive Projects

#### Scale Problem (Lara vs Bruno)
| Metric | Lara | Bruno (50% larger) | Carling |
|--------|------|-------------------|---------|
| NPV | £4,252 | **£6,378** | -£467 |
| IRR | 19.3% | 19.3% | 13.5% |
| PI | 1.1 | 1.1 | 0.99 |
| Payback | 2.5 | 2.5 | 2.9 |
| ARR | 25% | 25% | 18% |

- **IRR/PI/Payback/ARR identical for Lara and Bruno** (ratio/percentage measures)
- **NPV differs**: Bruno creates £2,126 more wealth → **NPV preferred for mutually exclusive projects of different scale/duration**

#### Three Situations Where NPV ≠ IRR
1. **Mutually exclusive projects** (scale/duration differences) → NPV preferred
2. **Variable discount rates** → NPV handles (different rates per period); IRR compares to single rate
3. **Unconventional cash flows** (multiple sign changes) → Multiple IRRs possible

#### Cash Flow Patterns
| Type | Pattern | Example |
|------|---------|---------|
| Conventional | Outlay → Inflows (- + + +) | Capital project |
| Reverse | Inflow → Outflows (+ - - -) | Loan |
| Unconventional | Multiple sign changes (- + - +) | Two-stage development |

- **Reverse flows**: Lower IRR better (accept if IRR < required rate)
- **Unconventional flows**: Multiple IRRs = as many as sign changes
- Example: -£100K, +£360K, -£432K, +£173K → NPV=0 at 10%, 20%, 30% (three IRRs!)

#### NPV vs IRR: Reinvestment Assumption
- **NPV assumes**: Reinvestment at cost of capital (k) - opportunity cost
- **IRR assumes**: Reinvestment at project's IRR (r) - unrealistic for high-IRR projects
- **Error**: IRR includes "bonus" from reinvesting at r > k
- **Example (Table 5.7)**: Project X (IRR 25%, NPV £6,463) vs Y (IRR 22%, NPV £8,290) at 10% cost of capital
  - X has higher IRR but lower NPV
  - Cross-over rate ≈ 17% where rankings switch

### 5.9 Investment Evaluation and Capital Rationing

#### Capital Rationing Definition
- Allocating scarce capital among competing value-creating projects
- Constraints: capital, skilled labour, management time, working capital, approval backlogs

#### Hard vs Soft Rationing
| Type | Source | Wilson Committee (1980) / Pike (1983) Findings |
|------|--------|------------------------------------------------|
| **Hard** | External - cannot obtain funds at market rates | No general shortage of finance at prevailing rates |
| **Soft** | Internal - management-imposed constraints | Most constraints internally imposed; more acute for smaller/higher-risk firms |

#### Reasons for Soft Rationing
1. Borrowing limits / unwilling to raise equity
2. Stable growth policy
3. Divisional capital budget ceilings
4. Risk-aversion (select only highly profitable projects)

#### Information Asymmetry & Transaction Costs
- **Asymmetry**: Management knows more than investors → cannot convince sceptical investors
- **Transaction costs**: Fixed costs of raising capital → raise larger sums less frequently → rationing in between

### Single-Period Capital Rationing (Mervtech plc)

#### Setup
- Budget: £20M; Cost of capital: 10%
- 5 projects (A-E), positive NPV projects A-D total £60M outlay, £44M NPV

#### Solution: Profitability Index Ranking
| Project | NPV | Outlay | PI | Rank | Decision |
|---------|-----|--------|-----|------|----------|
| B | £8M | £5M | **2.6** | 1 | Accept (£5M) |
| D | £12M | £8M | **2.5** | 2 | Accept (£8M) |
| A | £15M | £15M | 2.0 | 3 | 7/15 (£7M) |
| C | £9M | £12M | 1.7 | 4 | Reject |
| E | -£3M | £20M | 0.8 | 5 | Reject |

**Total NPV = £27M** (B:£8M + D:£12M + A:£7M = £27M)
- Optimal if projects **divisible and independent**, single-period constraint

#### Limitations of PI
1. Few projects truly divisible (scaling reduces profitability)
2. If **indivisible**: Best combo = A + B = £23M NPV (D excluded!)
3. Only works for **single-period** rationing

### Multi-Period Capital Rationing (Flintoff plc) - Linear Programming

#### Problem
- 6 projects (A-F), 5-year horizon
- Annual capital constraint: £300K/year (Years 0-3)
- Projects independent, divisible (0-1), cannot delay

#### LP Formulation
**Objective**: Maximize NPV = 130A + 184B + 35C + 42D + 186E + 280F

**Constraints** (annual outlays ≤ £300K):
- Year 0: 200A + 220C + 110D + 24E ≤ 300
- Year 1: 220A + 220B + 100C + 150D + 48E ≤ 300
- Year 2: 66B + 50C + 500F ≤ 300
- Year 3: 200E ≤ 300

**Bounds**: 0 ≤ A,B,C,D,E,F ≤ 1

#### LP Solution (Table 5.12)
| Project | Proportion | NPV (£K) | Year 0 | Year 1 | Year 2 | Year 3 |
|---------|------------|----------|--------|--------|--------|--------|
| A | 0.145 | 19 | 29 | 32 | - | - |
| B | 1.0 | 184 | - | 220 | 66 | - |
| C | 0 | - | - | - | - | - |
| D | 0 | - | - | - | - | - |
| E | 1.0 | 186 | 29 | 48 | - | 200 |
| F | 0.468 | 131 | - | - | 234 | - |
| **Total** | | **520** | **58** | **300** | **300** | **200** |

**Total NPV = £520K** (vs £857K unconstrained)

#### Shadow Prices (Dual Values)
| Year | Shadow Price | Constraint |
|------|-------------|------------|
| 0 | £0 | Non-binding |
| 1 | £0.59 | Binding |
| 2 | £0.56 | Binding |
| 3 | £0 | Non-binding |

- £1 extra in Year 1 → +£0.59 NPV; £1 extra in Year 2 → +£0.56 NPV
- Valid within ranges: Year 1 (£-36K to +£188K), Year 2...

#### Sensitivity Analysis
- Max permitted fall in project NPV before optimal mix changes:
  - A: -£68K, B: -£17K, E: -£158K, F: -£280K

#### LP Assumptions & Relaxations
| Assumption | Relaxation Method |
|------------|-------------------|
| Certain inputs | Stochastic LP |
| Single objective | Goal programming |
| Linear equations | Quadratic programming |
| Continuous variables | **Integer programming** (0 or 1) |
| Independence | More complex models |

#### Integer Programming (Non-divisible Projects)
- Change bounds: A,B,C,D,E,F ∈ {0, 1}
- **Flintoff IP Solution**: Only B and E accepted → **NPV = £370K** (vs £520K LP)
- Well under half of unconstrained £857K → shareholders should question constraints!

### Appendix I: Modified IRR (MIRR)

#### Definition
- MIRR: Rate equating initial outlay to terminal value of cash flows reinvested at **cost of capital**
- Fixes IRR's unrealistic reinvestment assumption

#### Two-Stage Calculation
1. **Terminal Value**: Compound all interim cash flows at cost of capital to project end
2. **MIRR**: Find rate equating terminal value to initial outlay

#### Lara Example (Cost of capital = 14%)
| Year | Cash Flow | FV Factor @14% | Terminal Value |
|------|-----------|----------------|----------------|
| 1 | £16,000 | (1.14)^3 = 1.4815 | £23,704 |
| 2 | £16,000 | (1.14)^2 = 1.2996 | £20,794 |
| 3 | £16,000 | 1.14 | £18,240 |
| 4 | £12,000 | 1.00 | £12,000 |
| **Total** | | | **£74,738** |

- PVIF(x%, 4yrs) = £40,000 / £74,738 = 0.535
- From tables: **MIRR ≈ 17%** (vs IRR 19.3%)
- For more profitable projects, MIRR-IRR gap larger
- Excel: `=MIRR(values, finance_rate, reinvestment_rate)`

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| Incremental Cash Flow Analysis | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| NPV Formula & Decision Rule | CFN, ANL, ORD | CFN-001, ANL-001, ORD-001 |
| IRR Definition & Calculation | CFN, ANL | CFN-001, ANL-001 |
| Linear Interpolation for IRR | CFN, ANL | CFN-001, ANL-001 |
| Profitability Index (PI) | CFN, ORD, ANL | CFN-001, ORD-001 |
| Payback Period (Simple) | CFN, ORD | CFN-001 |
| Discounted Payback | CFN, ORD, FRM | CFN-001, FRM-001 |
| Accounting Rate of Return (ARR) | CFN, ACC, ANL | CFN-001, ACC-001 |
| Mutually Exclusive Projects | CFN, ORD, ANL | CFN-001, ORD-001 |
| Scale Problem (NPV vs IRR) | CFN, ANL | CFN-001, ANL-001 |
| Variable Discount Rates | CFN, FRM, ORD | CFN-001, FRM-001 |
| Unconventional Cash Flows | CFN, ANL | CFN-001, ANL-001 |
| Multiple IRRs | CFN, ANL | CFN-001, ANL-001 |
| Reverse Cash Flows (Loans) | CFN, CAS | CFN-001, CAS-001 |
| Reinvestment Assumption (NPV vs IRR) | CFN, FRM, ANL | CFN-001, FRM-001 |
| Cross-over Rate | CFN, ANL | CFN-001, ANL-001 |
| Capital Rationing (Hard/Soft) | CFN, ORD, CAS | CFN-001, ORD-001, CAS-001 |
| Information Asymmetry | CFN, GOV | CFN-001, GOV-001 |
| Transaction Costs | CFN, CAS | CFN-001, CAS-001 |
| Single-Period Rationing (PI) | CFN, ORD | CFN-001, ORD-001 |
| Multi-Period Rationing (LP) | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| Linear Programming Formulation | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| Shadow Prices / Dual Values | CFN, ORD, ANL | CFN-001, ORD-001 |
| Sensitivity Analysis (LP) | CFN, FRM, ANL | CFN-001, FRM-001, ANL-001 |
| Integer Programming | CFN, ORD | CFN-001, ORD-001 |
| Modified IRR (MIRR) | CFN, ANL, FRM | CFN-001, ANL-001 |
| MIRR Calculation (2-stage) | CFN, ANL | CFN-001, ANL-001 |

---

## Evidence Quotes

> "The investment decision is the decision to commit the firm's financial and other resources to a particular course of action... it is helpful for us to concentrate here on the former category, usually referred to as capital investment." (Lines 8906-8912)

> "Cash flow analysis considers all the cash inflows and outflows resulting from the investment decision. Non-cash flows, such as depreciation charges and other accounting policy adjustments, are not relevant to the decision." (Lines 8938-8941)

> "Project CFt = CFt for firm with project - CFt for firm without project." (Line 8975)

> "The IRR is that discount rate, r, which, when applied to project cash flows, produces a net present value of zero." (Lines 9100-9101)

> "The profitability index is the ratio of the present value of project benefits to the present value of investment costs. The decision rule is to accept projects with a PI greater than 1." (Lines 9270-9272)

> "The NPV approach is viewed as more sound than the IRR method because it assumes reinvestment at the required return rather than the project's IRR." (Lines 9939-9940)

> "The modified IRR (MIRR) is that rate of return which, when the initial outlay is compared with the terminal value of the project's cash flows reinvested at the cost of capital, gives an NPV of zero." (Lines 9941-9943)

> "Capital rationing may arise either because a firm cannot obtain funds at market rates of return, or because of internally imposed financial constraints by management. Externally imposed constraints are referred to as hard rationing and internally imposed constraints as soft rationing." (Lines 9720-9723)

> "The Wilson Committee (1980) found no evidence of any general shortage of finance for industry at prevailing rates of interest and levels of demand." (Lines 9724-9725)

> "A mathematical programming approach to solving more complex capital rationing problems is provided in Appendix II to this chapter." (Lines 9903-9904)

> "Shadow prices show how much the decision-maker would be willing to pay to acquire one additional unit of each constrained resource." (Lines 10157-10159)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR33-0001 | Incremental Cash Flow Formula | Project CFt = CFt(with) - CFt(without) | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| KI-BR33-0002 | Cash Flow vs Profit | CF ignores depreciation/accruals; profit includes them | CFN, ACC, ANL | CFN-001, ACC-001 |
| KI-BR33-0003 | Timing Convention | Outlay=Year 0, Inflows=Year-end (conservative) | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0004 | NPV Formula | NPV = Σ(Xt/(1+k)^t) - I | CFN, ANL, ORD | CFN-001, ANL-001, ORD-001 |
| KI-BR33-0005 | NPV Decision Rule | +NPV→Accept, -NPV→Reject | CFN, ANL, ORD | CFN-001, ANL-001, ORD-001 |
| KI-BR33-0006 | Lara Example NPV | £40K outlay, 16K/16K/16K/12K, 14% → +£4,252 | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0007 | Carling Example NPV | £50K outlay, 17K×4 annuity, 14% → -£467 | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0008 | NPV Shareholder Interpretation | Borrow cost+NPV, pay NPV as dividend, CFs cover interest/repayment | CFN, GOV | CFN-001, GOV-001 |
| KI-BR33-0009 | IRR Definition | Discount rate r where NPV=0: Σ(Xt/(1+r)^t) = I | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0010 | IRR Decision Rule | Accept if IRR > required rate (k) | CFN, ANL, ORD | CFN-001, ANL-001, ORD-001 |
| KI-BR33-0011 | IRR Linear Interpolation | IRR = r1 + [N1/(N1-N2)]×(r2-r1) | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0012 | IRR Annuity Shortcut | PVIFA(r,n) = I / Annual CF → lookup | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0013 | Lara IRR Example | 18%→+976, 20%→-510 → IRR=19.31% | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0014 | Carling IRR Example | PVIFA(r,4)=2.9411 → between 13-14% → ~13.5% | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0015 | Profitability Index (PI) | PI = PV Benefits / PV Outlay = 1 + NPV/PV Outlay | CFN, ORD, ANL | CFN-001, ORD-001 |
| KI-BR33-0016 | PI Decision Rule | Accept if PI > 1.0 | CFN, ORD, ANL | CFN-001, ORD-001 |
| KI-BR33-0017 | Lara PI | £44,252/£40,000 = 1.106 | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0018 | Carling PI | £49,533/£50,000 = 0.991 | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0019 | Simple Payback Period | Years until cumulative CF = outlay | CFN, ORD | CFN-001 |
| KI-BR33-0020 | Lara Payback | 2.5 years (8K/16K into Year 3) | CFN, ANL | CFN-001 |
| KI-BR33-0021 | Carling Payback | 2.9 years (16K/17K into Year 3) | CFN, ANL | CFN-001 |
| KI-BR33-0022 | Discounted Payback | Years until cumulative discounted CF = outlay | CFN, ORD, FRM | CFN-001, FRM-001 |
| KI-BR33-0023 | Lara Discounted Payback @14% | ~3.5 years (recoups in final year) | CFN, FRM | CFN-001 |
| KI-BR33-0024 | Payback Problems | 1) Ignores TVM (except discounted), 2) Ignores post-payback CFs, 3) Arbitrary criteria | CFN, FRM, ANL | CFN-001, FRM-001 |
| KI-BR33-0025 | ARR (Total Investment) | Avg Annual Profit / Initial Capital × 100 | CFN, ACC, ANL | CFN-001, ACC-001 |
| KI-BR33-0026 | ARR (Average Investment) | Avg Annual Profit / Avg Capital × 100 | CFN, ACC, ANL | CFN-001, ACC-001 |
| KI-BR33-0027 | Lara ARR | Dep £10K, Profits 6K/6K/6K/2K → Avg £5K → 12.5% (initial), 25% (avg) | CFN, ACC, ANL | CFN-001, ACC-001 |
| KI-BR33-0028 | Carling ARR | Dep £12.5K, Profits 4.5K×4 → Avg £4.5K → 9% (initial), 18% (avg) | CFN, ACC, ANL | CFN-001, ACC-001 |
| KI-BR33-0029 | ARR Paradox | Adding profitable Year 5 (£1K) REDUCES ARR from 25% to 21% | CFN, ACC, ANL | CFN-001, ACC-001 |
| KI-BR33-0030 | ARR Problems | 1) Profit-based not cash, 2) Ignores timing, 3) Ignores size/life, 4) Averaging distortion | CFN, ACC, ANL | CFN-001, ACC-001 |
| KI-BR33-0031 | Mutually Exclusive Projects | Only one can be chosen (e.g., warehouse vs sports center) | CFN, ORD, ANL | CFN-001, ORD-001 |
| KI-BR33-0032 | Scale Problem | Bruno 50% larger than Lara: same IRR/PI/Payback/ARR, NPV 50% higher | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0033 | NPV Preferred for Mutually Exclusive | Captures scale/duration; ratio methods don't | CFN, ANL, ORD | CFN-001, ANL-001, ORD-001 |
| KI-BR33-0034 | Three NPV≠IRR Situations | 1) Mutually exclusive, 2) Variable discount rates, 3) Unconventional CFs | CFN, ANL, FRM | CFN-001, ANL-001, FRM-001 |
| KI-BR33-0035 | Variable Discount Rates | NPV handles (different k per period); IRR compares to single rate | CFN, FRM, ORD | CFN-001, FRM-001 |
| KI-BR33-0036 | Cash Flow Patterns | Conventional (-+++), Reverse (+---), Unconventional (-+-+) | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0037 | Reverse CF (Loans) | Lower IRR better; accept if IRR < required rate | CFN, CAS | CFN-001, CAS-001 |
| KI-BR33-0038 | Unconventional CF Multiple IRRs | As many IRRs as sign changes (e.g., 3 sign changes → 3 IRRs) | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0039 | Unconventional Example | -100, +360, -432, +173 → IRRs at 10%, 20%, 30% | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0040 | NPV Reinvestment Assumption | Reinvest at cost of capital (k) - opportunity cost | CFN, FRM, ANL | CFN-001, FRM-001 |
| KI-BR33-0041 | IRR Reinvestment Assumption | Reinvest at project IRR (r) - unrealistic for high IRR | CFN, FRM, ANL | CFN-001, FRM-001 |
| KI-BR33-0042 | Cross-over Rate Example | Project X: IRR 25%, NPV £6,463; Y: IRR 22%, NPV £8,290 at 10% → cross at ~17% | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0043 | Capital Rationing Definition | Allocate scarce capital among competing +NPV projects | CFN, ORD, CAS | CFN-001, ORD-001, CAS-001 |
| KI-BR33-0044 | Hard Rationing | External - cannot obtain funds at market rates | CFN, CAS, FRM | CFN-001, CAS-001 |
| KI-BR33-0045 | Soft Rationing | Internal - management-imposed constraints | CFN, ORD, GOV | CFN-001, ORD-001, GOV-001 |
| KI-BR33-0046 | Wilson Committee Finding | No general finance shortage; constraints mainly internal | CFN, CAS | CFN-001, CAS-001 |
| KI-BR33-0047 | Soft Rationing Reasons | 1) Borrowing limits, 2) Stable growth, 3) Divisional ceilings, 4) Risk-aversion | CFN, ORD, GOV | CFN-001, ORD-001, GOV-001 |
| KI-BR33-0048 | Information Asymmetry | Management knows more → cannot convince sceptical investors | CFN, GOV | CFN-001, GOV-001 |
| KI-BR33-0049 | Transaction Costs | Fixed costs of raising capital → larger, less frequent issues → interim rationing | CFN, CAS | CFN-001, CAS-001 |
| KI-BR33-0050 | Single-Period Rationing (PI) | Rank by PI, accept highest until budget exhausted | CFN, ORD | CFN-001, ORD-001 |
| KI-BR33-0051 | Mervtech Example | Budget £20M: B(2.6)→D(2.5)→A(2.0) = £27M NPV (divisible) | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| KI-BR33-0052 | PI Limitations | 1) Few projects divisible, 2) Indivisible→different combo (A+B=£23M), 3) Single-period only | CFN, ORD, ANL | CFN-001, ORD-001 |
| KI-BR33-0053 | Multi-Period Rationing (LP) | Maximize NPV s.t. annual capital constraints; variables 0-1 (divisible) | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| KI-BR33-0054 | Flintoff LP Formulation | Max 130A+184B+35C+42D+186E+280F s.t. annual outlay ≤300K | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| KI-BR33-0055 | Flintoff LP Solution | B(1.0)+E(1.0)+A(0.145)+F(0.468) = £520K NPV (vs £857K unconstrained) | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| KI-BR33-0056 | Shadow Prices (Dual Values) | Year 1: £0.59, Year 2: £0.56; Years 0,3: £0 (non-binding) | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| KI-BR33-0057 | Shadow Price Meaning | £1 extra in binding year → +shadow price in NPV | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| KI-BR33-0058 | LP Sensitivity Analysis | Max fall in project NPV before optimal mix changes | CFN, FRM, ANL | CFN-001, FRM-001, ANL-001 |
| KI-BR33-0059 | LP Assumptions | 1) Certainty, 2) Single objective, 3) Linearity, 4) Divisibility, 5) Independence | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| KI-BR33-0060 | Integer Programming | Variables ∈ {0,1} for non-divisible projects | CFN, ORD | CFN-001, ORD-001 |
| KI-BR33-0061 | Flintoff IP Solution | B+E only = £370K NPV (vs £520K LP, £857K unconstrained) | CFN, ORD, ANL | CFN-001, ORD-001, ANL-001 |
| KI-BR33-0062 | Modified IRR (MIRR) | Rate equating outlay to terminal value of CFs reinvested at cost of capital | CFN, ANL, FRM | CFN-001, ANL-001 |
| KI-BR33-0063 | MIRR 2-Stage Calculation | 1) Terminal value @ k, 2) Rate equating TV to outlay | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0064 | Lara MIRR Example | Terminal value £74,738 @14% → MIRR ≈ 17% (vs IRR 19.3%) | CFN, ANL | CFN-001, ANL-001 |
| KI-BR33-0065 | MIRR vs IRR Gap | Larger for more profitable projects (higher IRR above k) | CFN, ANL, FRM | CFN-001, ANL-001 |

---

## Cross-References
- **Builds on**: Chapter 3 (PV/TVM, PVIFA, PVIF), Chapter 4 (Valuation)
- **Applied in**: Chapter 6 (Project appraisal applications), Chapter 7 (Investment strategy/risk), Chapter 12 (Real options), Chapter 16 (Long-term finance)
- **Related to**: Ross Ch5 (NPV/IRR/PI/Payback/ARR, mutually exclusive, capital rationing), Bodie Ch6 (Capital allocation), Damodaran Investment Analysis templates
- **Finora Domain Connections**: CFN (core), ORD (investment decisions), ANL (analysis methods), FRM (risk-adjusted rates), CAS (capital rationing/cash), ACC (ARR/profit vs cash), GOV (information asymmetry, soft rationing)

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate (CFINV.txt lines 8843-10439)
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas
- ✅ Evidence file created as BR-33-cfinv5-ch05.md