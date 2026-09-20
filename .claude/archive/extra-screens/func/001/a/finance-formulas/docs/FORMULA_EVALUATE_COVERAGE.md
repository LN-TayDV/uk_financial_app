# Formula Evaluate & API Coverage (510 formulas)

> AUTO-GENERATED — `node scripts/audit-formula-evaluate-coverage.mjs --write`

## Định nghĩa

| Cột                    | Ý nghĩa                                                              |
|------------------------|----------------------------------------------------------------------|
| **REST**               | Endpoint POST riêng trong `FormulaWebService` (ngoài evaluate chung) |
| **EVAL**               | `POST ctx/func/formula/evaluate` + spec từ `evaluate/specs?phase=N`  |
| **UI**                 | `FormulaPhaseCalculatorPanel` → `FormulaParamForm` (tab phase-1…5)   |
| **params / cashFlows** | Loại input trên form                                                 |

## Tóm tắt 10 phase review

| Phase | Range    | Active | Reserved | REST riêng | Evaluate+spec | UI input | Gaps |
|-------|----------|--------|----------|------------|---------------|----------|------|
| P1    | #1–50    | 50     | 0        | 0          | 50            | 50       | 0    |
| P2    | #51–100  | 48     | 2        | 2          | 48            | 48       | 0    |
| P3    | #101–150 | 50     | 0        | 1          | 50            | 50       | 0    |
| P4    | #151–200 | 41     | 9        | 0          | 41            | 41       | 0    |
| P5    | #201–250 | 49     | 1        | 1          | 49            | 49       | 0    |
| P6    | #251–300 | 46     | 4        | 0          | 46            | 46       | 0    |
| P7    | #301–350 | 50     | 0        | 0          | 50            | 50       | 0    |
| P8    | #351–400 | 50     | 0        | 0          | 50            | 50       | 0    |
| P9    | #401–450 | 50     | 0        | 0          | 50            | 50       | 0    |
| P10   | #451–510 | 60     | 0        | 9          | 60            | 60       | 0    |

## REST riêng theo phase

- **P2**: #53, #62
- **P3**: #106
- **P5**: #221
- **P10**: #487, #488, #489, #490, #492, #493, #498, #501, #506

## Gaps toàn catalog

- #69: reserved-slot
- #70: reserved-slot
- #151: reserved-slot
- #152: reserved-slot
- #153: reserved-slot
- #154: reserved-slot
- #155: reserved-slot
- #156: reserved-slot
- #157: reserved-slot
- #158: reserved-slot
- #159: reserved-slot
- #250: reserved-slot
- #251: reserved-slot
- #252: reserved-slot
- #253: reserved-slot
- #254: reserved-slot

## Chi tiết theo phase

### Review P1 (#1–50)

- #001 [EVAL+UI] params=2 inputs=params — NWC = CA - CL
- #002 [EVAL+UI] params=2 inputs=params — ΔNWC = Ending NWC - Beginning NWC
- #003 [EVAL+UI] params=3 inputs=params — OCF cash-basis (legacy): EBIT + Depreciation - Taxes. @deprecated Prefer…
- #004 [EVAL+UI] params=3 inputs=params — OCF = EBIT(1-T) + Depreciation (Ross / CFA preferred)
- #005 [EVAL+UI] params=3 inputs=params — CFFA = OCF - NCS - ΔNWC
- #006 [EVAL+UI] params=2 inputs=params — Cash Flow to Creditors = Interest Paid - Net New Borrowing
- #007 [EVAL+UI] params=2 inputs=params — Cash Flow to Stockholders = Dividends - Net New Equity Raised
- #008 [EVAL+UI] params=3 inputs=params — Net Capital Spending = Ending NFA - Beginning NFA + Depreciation
- #009 [EVAL+UI] params=2 inputs=params — Tax Shield = Depreciation × Tax Rate
- #010 [EVAL+UI] params=3 inputs=params — Free Cash Flow = OCF - Capital Spending - ΔNWC
- #011 [EVAL+UI] params=2 inputs=params — Current Ratio = CA / CL
- #012 [EVAL+UI] params=3 inputs=params — Quick Ratio = (CA - Inventory) / CL
- #013 [EVAL+UI] params=2 inputs=params — Cash Ratio = Cash / CL
- #014 [EVAL+UI] params=2 inputs=params — Inventory Turnover = COGS / Inventory
- #015 [EVAL+UI] params=1 inputs=params — Days Inventory = 365 / Inventory Turnover
- #016 [EVAL+UI] params=2 inputs=params — Receivable Turnover = Sales / AR
- #017 [EVAL+UI] params=1 inputs=params — DSO = 365 / Receivable Turnover
- #018 [EVAL+UI] params=2 inputs=params — Payable Turnover = COGS / AP
- #019 [EVAL+UI] params=1 inputs=params — DPO = 365 / Payable Turnover
- #020 [EVAL+UI] params=2 inputs=params — Total Asset Turnover = Sales / Total Assets
- #021 [EVAL+UI] params=2 inputs=params — Fixed Asset Turnover = Sales / Net Fixed Assets
- #022 [EVAL+UI] params=2 inputs=params — Profit Margin = Net Income / Sales
- #023 [EVAL+UI] params=2 inputs=params — Operating Margin = EBIT / Sales
- #024 [EVAL+UI] params=2 inputs=params — ROA = Net Income / Total Assets
- #025 [EVAL+UI] params=2 inputs=params — ROE = Net Income / Equity
- #026 [EVAL+UI] params=2 inputs=params — EPS = Net Income / Shares Outstanding
- #027 [EVAL+UI] params=2 inputs=params — PE Ratio = Price / EPS
- #028 [EVAL+UI] params=2 inputs=params — Market-to-Book = Market Value Equity / Book Equity
- #029 [EVAL+UI] params=2 inputs=params — Equity Multiplier = Assets / Equity
- #030 [EVAL+UI] params=3 inputs=params — ROE = Profit Margin × Asset Turnover × Equity Multiplier (DuPont)
- #031 [EVAL+UI] params=2 inputs=params,periods — FV = PV(1+r)^n
- #032 [EVAL+UI] params=2 inputs=params,periods — PV = FV/(1+r)^n
- #033 [EVAL+UI] params=2 inputs=params,periods — r = (FV/PV)^(1/n)-1
- #034 [EVAL+UI] params=3 inputs=params — n = ln(FV/PV)/ln(1+r)
- #035 [EVAL+UI] params=2 inputs=params,periods — FV Annuity = PMT[((1+r)^n-1)/r]
- #036 [EVAL+UI] params=2 inputs=params,periods — PV Annuity = PMT[(1-(1+r)^-n)/r]
- #037 [EVAL+UI] params=2 inputs=params,periods — FV Annuity Due = FV Annuity × (1+r)
- #038 [EVAL+UI] params=2 inputs=params,periods — PV Annuity Due = PV Annuity × (1+r)
- #039 [EVAL+UI] params=2 inputs=params — PV Perpetuity = C/r
- #040 [EVAL+UI] params=3 inputs=params — PV Growing Perpetuity = C1/(r-g); requires r > g (RWJ/BMA).
- #041 [EVAL+UI] params=3 inputs=params,periods — PV Growing Annuity = PMT/(r-g)[1-((1+g)/(1+r))^n]; requires r > g.
- #042 [EVAL+UI] params=1 inputs=params,periods — EAR = (1+APR/m)^m - 1
- #043 [EVAL+UI] params=1 inputs=params,periods — APR = m[(1+EAR)^(1/m)-1]
- #044 [EVAL+UI] params=3 inputs=params — Continuous Compounding FV = PV e^(rt)
- #045 [EVAL+UI] params=3 inputs=params,periods — Bond Price = PV(Coupons) + PV(Face Value) @param couponPerPeriod
  coupon …
- #046 [EVAL+UI] params=2 inputs=params — Coupon = Coupon Rate × Face Value
- #047 [EVAL+UI] params=2 inputs=params — Current Yield = Annual Coupon / Bond Price
- #048 [EVAL+UI] params=3 inputs=params,periods — YTM
- #049 [EVAL+UI] params=2 inputs=params — Capital Gain Yield = YTM - Current Yield
- #050 [EVAL+UI] params=3 inputs=params,cashFlows,periods — Macaulay Duration = Σ[t × PV(CF)] / Price @param cashFlows
  per-period ca…

### Review P2 (#51–100)

- #051 [EVAL+UI] params=2 inputs=params — Modified Duration = Duration / (1 + YTM)
- #052 [EVAL+UI] params=3 inputs=params,cashFlows,periods — Convexity = Σ[PV(CF) t(t+1)] / [P(1+y)^2]
- #053 [REST+EVAL+UI] params=3 inputs=params REST=gordon-growth — P0 = D1/(k-g)
- #054 [EVAL+UI] params=2 inputs=params — D1 = D0(1+g)
- #055 [EVAL+UI] params=2 inputs=params — Dividend Yield = D1/P0
- #056 [EVAL+UI] params=1 inputs=params — Capital Gain Yield = g
- #057 [EVAL+UI] params=2 inputs=params — Total Return = Dividend Yield + Capital Gain Yield
- #058 [EVAL+UI] params=3 inputs=params — k = D1/P0 + g
- #059 [EVAL+UI] params=2 inputs=params — Sustainable Growth = ROE × Retention Ratio
- #060 [EVAL+UI] params=1 inputs=params — Retention Ratio = 1 - Dividend Payout Ratio
- #061 [EVAL+UI] params=2 inputs=params — Dividend Payout = Dividends / Net Income
- #062 [REST+EVAL+UI] params=1 inputs=params,cashFlows REST=npv — NPV = Σ CFt / (1+r)^t -CF[0] typically initial
  investment (negative)
- #063 [EVAL+UI] params=0 inputs=cashFlows — IRR -rate where NPV = 0 (secant/finite-diff fallback).
- #064 [EVAL+UI] params=2 inputs=params,cashFlows,periods — MIRR -modified internal rate of return @param financeRate
  cost of capita…
- #065 [EVAL+UI] params=1 inputs=params,cashFlows — PI = PV Inflows / Initial Investment (absolute value of t=0 outflow)
- #066 [EVAL+UI] params=0 inputs=cashFlows — Payback Period -periods until cumulative CF ≥ 0
- #067 [EVAL+UI] params=1 inputs=params,cashFlows — Discounted Payback Period
- #068 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — Incremental CF = CF with project - CF without project
- #069 [RESERVED+EVAL+UI] params=2 inputs=params,periods — (reserved —catalog slot)
- #070 [RESERVED+EVAL+UI] params=2 inputs=params,periods — (reserved —catalog slot)
- #071 [EVAL+UI] params=3 inputs=params — Holding Period Return = (P1 - P0 + D) / P0
- #072 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — Expected Return = Σ Pi Ri
- #073 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — Variance = Σ Pi (Ri - E(R))²
- #074 [EVAL+UI] params=1 inputs=params — Std Dev = √Variance
- #075 [EVAL+UI] params=2 inputs=params — Coefficient of Variation = σ/ E(R)
- #076 [EVAL+UI] params=0 inputs=none — Covariance = Σ Pi (Ri - E(Ri))(Rm - E(Rm))
- #077 [EVAL+UI] params=3 inputs=params — Correlation = Cov / (σi σm)
- #078 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — Portfolio Return = Σ Wi Ri
- #079 [EVAL+UI] params=5 inputs=params — Portfolio Variance = Σ Wi² σi² + Σ Σ Wi Wj Covij @param weights asset we…
- #080 [EVAL+UI] params=2 inputs=params — Beta = Cov(Ri, Rm) / Var(Rm)
- #081 [EVAL+UI] params=3 inputs=params — CAPM = Rf + β(Rm - Rf)
- #082 [EVAL+UI] params=3 inputs=params — Sharpe Ratio = (Rp - Rf) / σp
- #083 [EVAL+UI] params=2 inputs=params — Cost of Debt = Interest / Market Value Debt
- #084 [EVAL+UI] params=2 inputs=params — After-tax Cost Debt = Kd(1-T)
- #085 [EVAL+UI] params=2 inputs=params — Cost Preferred = Dp / Pp
- #086 [EVAL+UI] params=3 inputs=params — Cost Equity = D1/P0 + g
- #087 [EVAL+UI] params=3 inputs=params — Cost Equity (CAPM) = Rf + β(Rm - Rf)
- #088 [EVAL+UI] params=7 inputs=params — WACC = Wd Kd(1-T) + Wp Kp + We Ke
- #089 [EVAL+UI] params=3 inputs=params — Unlevered Beta = Levered Beta / [1 + (1-T)(D/E)]
- #090 [EVAL+UI] params=3 inputs=params — Levered Beta = βU [1 + (1-T)(D/E)]
- #091 [EVAL+UI] params=2 inputs=params — DOL = %ΔEBIT / %ΔSales
- #092 [EVAL+UI] params=2 inputs=params — DFL = %ΔEPS / %ΔEBIT
- #093 [EVAL+UI] params=2 inputs=params — DTL = DOL × DFL
- #094 [EVAL+UI] params=3 inputs=params — EPS = (NI - Preferred Dividends) / Shares
- #095 [EVAL+UI] params=2 inputs=params — Interest Tax Shield = Debt × Tax Rate
- #096 [EVAL+UI] params=2 inputs=params — PV(Tax Shield) = Tc × Debt
- #097 [EVAL+UI] params=3 inputs=params — CCC = Inventory Period + Receivable Period - Payable Period
- #098 [EVAL+UI] params=2 inputs=params — Inventory Period = Inventory / COGS × 365
- #099 [EVAL+UI] params=2 inputs=params — Receivable Period = AR / Sales × 365
- #100 [EVAL+UI] params=2 inputs=params — Payable Period = AP / COGS × 365

### Review P3 (#101–150)

- #101 [EVAL+UI] params=2 inputs=params — NWC = CA - CL
- #102 [EVAL+UI] params=2 inputs=params — Working Capital Turnover = Sales / NWC
- #103 [EVAL+UI] params=3 inputs=params — EOQ = √(2DS/H)
- #104 [EVAL+UI] params=2 inputs=params — Reorder Point = Demand × Lead Time
- #105 [EVAL+UI] params=3 inputs=params — Baumol Cash Model C* = √(2FT/i)
- #106 [REST+EVAL+UI] params=2 inputs=params REST=black-scholes-call — Call Payoff = max(S - K, 0)
- #107 [EVAL+UI] params=2 inputs=params — Put Payoff = max(K - S, 0)
- #108 [EVAL+UI] params=2 inputs=params — Call Profit = Payoff - Premium
- #109 [EVAL+UI] params=2 inputs=params — Put Profit = Payoff - Premium
- #110 [EVAL+UI] params=5 inputs=params,periods — Put-Call Parity check residual: C + PV(K) - P - S (should be ≈ 0)
- #111 [EVAL+UI] params=6 inputs=params — One-step binomial call option price @param upFactor u (>1), downFactor d…
- #112 [EVAL+UI] params=6 inputs=params — Black-Scholes-Merton Call (q=0); see overload with dividend yield
- #113 [EVAL+UI] params=2 inputs=params — Forward Premium = (F - S) / S
- #114 [EVAL+UI] params=3 inputs=params — Interest Rate Parity implied forward: F = S × (1+id)/(1+if)
- #115 [EVAL+UI] params=3 inputs=params — PPP implied spot ratio: S = S0 × (1+infl_d)/(1+infl_f)
- #116 [EVAL+UI] params=2 inputs=params — Cross Rate = (A/B) × (B/C)
- #117 [EVAL+UI] params=3 inputs=params — Enterprise Value = Equity + Debt - Cash
- #118 [EVAL+UI] params=3 inputs=params — EBITDA = EBIT + Depreciation + Amortization
- #119 [EVAL+UI] params=5 inputs=params — FCFF = EBIT(1-T) + Dep - ΔNWC - Capex
- #120 [EVAL+UI] params=4 inputs=params — FCFE = FCFF - Interest(1-T) + Net Borrowing
- #121 [EVAL+UI] params=3 inputs=params — Economic Profit = NOPAT - (Capital *WACC)
- #122 [EVAL+UI] params=2 inputs=params — NOPAT = EBIT(1-T)
- #123 [EVAL+UI] params=2 inputs=params — Book Value per Share = Equity / Shares
- #124 [EVAL+UI] params=2 inputs=params — Market Cap = Price *Shares
- #125 [EVAL+UI] params=2 inputs=params — PEG = (P/E) / Growth
- #126 [EVAL+UI] params=2 inputs=params — Debt Ratio = Debt / Assets
- #127 [EVAL+UI] params=2 inputs=params — Debt-to-Equity = Debt / Equity
- #128 [EVAL+UI] params=2 inputs=params — Times Interest Earned = EBIT / Interest
- #129 [EVAL+UI] params=3 inputs=params — Cash Coverage = (EBIT + Dep) / Interest
- #130 [EVAL+UI] params=2 inputs=params — Gross Margin = (Sales - COGS) / Sales
- #131 [EVAL+UI] params=2 inputs=params — Net Margin = NI / Sales
- #132 [EVAL+UI] params=2 inputs=params — Asset Growth = (Ending - Beginning) / Beginning
- #133 [EVAL+UI] params=2 inputs=params — Revenue Growth = (Current - Prior) / Prior
- #134 [EVAL+UI] params=2 inputs=params,periods — CAGR = (Ending/Beginning)^(1/n) - 1
- #135 [EVAL+UI] params=2 inputs=params — Real Return = (1+Nominal)/(1+Inflation) - 1
- #136 [EVAL+UI] params=2 inputs=params — Fisher: (1+r) = (1+real)(1+inflation) -returns nominal r
- #137 [EVAL+UI] params=3 inputs=params — Break-even Quantity = Fixed Cost / (Price - Variable Cost)
- #138 [EVAL+UI] params=2 inputs=params — Contribution Margin = Price - Variable Cost
- #139 [EVAL+UI] params=4 inputs=params — Accounting Break-even = FC / (Price - VC - D&A/Q)
- #140 [EVAL+UI] params=2 inputs=params — Market Value Added = MVE - Book Equity
- #141 [EVAL+UI] params=2 inputs=params — EVA = NOPAT - Capital Charge
- #142 [EVAL+UI] params=2 inputs=params — Capital Charge = WACC *Invested Capital
- #143 [EVAL+UI] params=2 inputs=params — Retention Ratio = (NI - Dividends) / NI
- #144 [EVAL+UI] params=2 inputs=params — Dividend Payout = Dividends / NI
- #145 [EVAL+UI] params=2 inputs=params — Internal Growth Rate = (ROA *b) / (1 - ROA *b)
- #146 [EVAL+UI] params=2 inputs=params — Sustainable Growth = ROE *b (Ross; constant D/E, no new equity)
- #147 [EVAL+UI] params=2 inputs=params — Price-to-Sales = Market Cap / Sales
- #148 [EVAL+UI] params=2 inputs=params — EV/EBITDA = Enterprise Value / EBITDA
- #149 [EVAL+UI] params=2 inputs=params — Tobin\
- #150 [EVAL+UI] params=4 inputs=params — Jensen Alpha = Actual Return - CAPM Return

### Review P4 (#151–200)

- #151 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #152 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #153 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #154 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #155 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #156 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #157 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #158 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #159 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #160 [EVAL+UI] params=3 inputs=params — Hedge fund net return (simplified 2/20)
- #161 [EVAL+UI] params=2 inputs=params — DPI = cumulative distributions / paid-in capital
- #162 [EVAL+UI] params=2 inputs=params — RVPI = NAV / paid-in capital
- #163 [EVAL+UI] params=2 inputs=params — TVPI = DPI + RVPI
- #164 [EVAL+UI] params=2 inputs=params — Commodity roll yield >=(Spot - Futures) / Spot
- #165 [EVAL+UI] params=5 inputs=params — FCFF = EBIT(1-T) + Dep - ΔNWC - Capex
- #166 [EVAL+UI] params=4 inputs=params — FCFE = FCFF - Interest(1-T) + Net Borrowing
- #167 [EVAL+UI] params=2 inputs=params — Cash flow from operations ratio = OCF / Current Liabilities
- #168 [EVAL+UI] params=2 inputs=params — Cash flow margin = OCF / Sales
- #169 [EVAL+UI] params=2 inputs=params — Cash flow to debt = OCF / Total Debt
- #170 [EVAL+UI] params=2 inputs=params — Cash interest coverage = (OCF + Interest Paid) / Interest Paid
- #171 [EVAL+UI] params=2 inputs=params — Cash conversion efficiency = OCF / Net Income
- #172 [EVAL+UI] params=2 inputs=params — Defensive interval = (Cash + Marketable Securities) / Daily Cash Outflow
- #173 [EVAL+UI] params=2 inputs=params,periods — Cash burn rate (monthly) = (Beginning Cash - Ending Cash) / months
- #174 [EVAL+UI] params=2 inputs=params — Cash runway (months) = Cash / Monthly Burn
- #175 [EVAL+UI] params=2 inputs=params — Dividend coverage (cash) = OCF / Dividends Paid
- #176 [EVAL+UI] params=2 inputs=params — Capex to depreciation = Capex / Depreciation
- #177 [EVAL+UI] params=3 inputs=params — Reinvestment rate = (Capex + ΔNWC) / OCF
- #178 [EVAL+UI] params=3 inputs=params — Cash flow at risk (parametric) = μ - z×σ
- #179 [EVAL+UI] params=2 inputs=params — Net debt = Total Debt - Cash
- #180 [EVAL+UI] params=3 inputs=params — Miller-Orr spread h = 3×∛(3Fσ²/4i); return point offset = h/3 (Ross)
- #181 [EVAL+UI] params=2 inputs=params — Miller-Orr return point = L + spread/3
- #182 [EVAL+UI] params=2 inputs=params — Miller-Orr upper cash = L + spread
- #183 [EVAL+UI] params=4 inputs=params — Cash flow identity check residual = OCF + CFI + CFF - ΔCash
- #184 [EVAL+UI] params=2 inputs=params — Quality of earnings = OCF / Net Income
- #185 [EVAL+UI] params=2 inputs=params — NWC turnover alias
- #186 [EVAL+UI] params=2 inputs=params — Effective tax rate = Taxes / Pre-tax Income
- #187 [EVAL+UI] params=2 inputs=params — Cash tax rate = Cash Taxes / Pre-tax Income
- #188 [EVAL+UI] params=2 inputs=params — NOPAT = EBIT × (1 - T)
- #189 [EVAL+UI] params=2 inputs=params — Interest tax shield (annual) = Interest × T
- #190 [EVAL+UI] params=2 inputs=params — Depreciation tax shield = Depreciation × T
- #191 [EVAL+UI] params=2 inputs=params — PV interest tax shield (perpetuity) = T × D
- #192 [EVAL+UI] params=3 inputs=params,periods — PV interest tax shield (finite) = T × D × [1 - (1+Kd)^-n] / Kd
- #193 [EVAL+UI] params=2 inputs=params — After-tax cost of debt = Kd × (1 - T)
- #194 [EVAL+UI] params=2 inputs=params — Taxable income = EBIT - Interest (simplified)
- #195 [EVAL+UI] params=2 inputs=params — Taxes payable = Taxable Income × T (if positive)
- #196 [EVAL+UI] params=2 inputs=params — NOL carryforward shield value = NOL × T
- #197 [EVAL+UI] params=3 inputs=params — Deferred tax liability change impact on cash tax
- #198 [EVAL+UI] params=2 inputs=params — Dividend tax drag = Dividend × Td
- #199 [EVAL+UI] params=3 inputs=params — Personal tax WACC adjustment factor (Miller 1977 simplified)
- #200 [EVAL+UI] params=1 inputs=params — APV tax shield component = PV(Tc × Interest stream)

### Review P5 (#201–250)

- #201 [EVAL+UI] params=2 inputs=params — Capital gains tax on sale = Gain × Tcg
- #202 [EVAL+UI] params=3 inputs=params — After-tax salvage = Salvage - max(0, Salvage - Book) × T (Ross NPV tax)
- #203 [EVAL+UI] params=3 inputs=params — After-tax operating cash flow = OCF × (1 - T) + Dep × T
- #204 [EVAL+UI] params=1 inputs=params — Marginal tax rate (given bracket)
- #205 [EVAL+UI] params=2 inputs=params — Transfer pricing markup = Cost × (1 + markup)
- #206 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — Portfolio beta = Σ Wi βi
- #207 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — Portfolio expected return = Σ Wi E(Ri)
- #208 [EVAL+UI] params=1 inputs=params — Portfolio std dev from variance
- #209 [EVAL+UI] params=4 inputs=params — Capital market line return = Rf + [(Rm-Rf)/σm]×σp
- #210 [EVAL+UI] params=3 inputs=params — Security market line expected return = Rf + β(Rm-Rf)
- #211 [EVAL+UI] params=6 inputs=params — Tangency portfolio weight (asset 1, two-asset)
- #212 [EVAL+UI] params=0 inputs=cashFlows — Herfindahl-Hirschman Index = Σ Wi²
- #213 [EVAL+UI] params=1 inputs=params — Effective number of bets = 1 / HHI
- #214 [EVAL+UI] params=1 inputs=params,cashFlows,cashFlows2 — Diversification ratio = Σ Wi σi / σp
- #215 [EVAL+UI] params=3 inputs=params — Rebalance trade amount = |target - current| *portfolio value
- #216 [EVAL+UI] params=3 inputs=params — Risk contribution (marginal) >=Wi *Cov(i,p) / σp
- #217 [EVAL+UI] params=3 inputs=params — Optimal risky portfolio Sharpe
- #218 [EVAL+UI] params=3 inputs=params — Bond stock mix -equity weight from target beta
- #219 [EVAL+UI] params=2 inputs=params — Liability-relative surplus = Assets - PV(Liabilities)
- #220 [EVAL+UI] params=3 inputs=params — Immunization -duration match residual
- #221 [REST+EVAL+UI] params=4 inputs=params REST=dollar-var — Dollar VaR (parametric, positive loss) -CFA convention
- #222 [EVAL+UI] params=2 inputs=params — Maximum drawdown = (Peak - Trough) / Peak
- #223 [EVAL+UI] params=1 inputs=params,cashFlows — Downside deviation from MAR (full sample, CFA Sortino)
- #224 [EVAL+UI] params=2 inputs=params,cashFlows — Sortino (computed)
- #225 [EVAL+UI] params=3 inputs=params — Black-Litterman implied equilibrium return >=δ Σ w (simplified: CAPM agg…
- #226 [EVAL+UI] params=3 inputs=params — APV = NPV(unlevered) + PV(tax shields) - PV(distress costs)
- #227 [EVAL+UI] params=1 inputs=params,cashFlows — Unlevered firm value = Σ UFCF / (1+Ru)^t (flows start period 1)
- #228 [EVAL+UI] params=2 inputs=params,cashFlows — WACC valuation
- #229 [EVAL+UI] params=2 inputs=params — Terminal value
- #230 [EVAL+UI] params=3 inputs=params,cashFlows — Two-stage DCF
- #231 [EVAL+UI] params=3 inputs=params — Modigliani-Miller with taxes
- #232 [EVAL+UI] params=3 inputs=params — Hamada equation
- #233 [EVAL+UI] params=2 inputs=params — Economic spread = ROIC - WACC
- #234 [EVAL+UI] params=2 inputs=params — ROIC = NOPAT / Invested Capital
- #235 [EVAL+UI] params=3 inputs=params — Invested capital = Debt + Equity - Cash
- #236 [EVAL+UI] params=5 inputs=params — Altman Z-score (public manufacturing)
- #237 [EVAL+UI] params=2 inputs=params — Merger accretion/dilution
- #238 [EVAL+UI] params=2 inputs=params — Synergy NPV = PV(synergies) - Premium paid
- #239 [EVAL+UI] params=2 inputs=params — LBO equity MOIC = Exit Equity / Equity Invested
- #240 [EVAL+UI] params=2 inputs=params — Real option
- #241 [EVAL+UI] params=3 inputs=params — Dividend discount two-stage terminal
- #242 [EVAL+UI] params=1 inputs=params,cashFlows — Flow-to-equity NPV (FCFE from period 1)
- #243 [EVAL+UI] params=3 inputs=params — APV unlevered cost check
- #244 [EVAL+UI] params=2 inputs=params — Tax-adjusted cost of equity (personal taxes simplified)
- #245 [EVAL+UI] params=2 inputs=params — Break-even credit spread ≈ (Interest coverage target × Debt) risk premiu…
- #246 [EVAL+UI] params=1 inputs=params,cashFlows — Lease liability at commencement = PV(lease payments)
- #247 [EVAL+UI] params=2 inputs=params,periods — Level payment annuity PV (equal payments each period)
- #248 [EVAL+UI] params=4 inputs=params — ROU asset = Liability + initial direct costs + prepaid - incentives
- #249 [EVAL+UI] params=2 inputs=params — Short-term/low-value exemption check (policy flag + months)
- #250 [RESERVED] params=0 inputs=— — (reserved —catalog slot)

### Review P6 (#251–300)

- #251 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #252 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #253 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #254 [RESERVED] params=0 inputs=— — (reserved —catalog slot)
- #255 [EVAL+UI] params=2 inputs=params,cashFlows — Total interest over lease term from schedule
- #256 [EVAL+UI] params=5 inputs=params — Altman Z-score (private / non-manufacturing Z\
- #257 [EVAL+UI] params=4 inputs=params — Altman Z\
- #258 [EVAL+UI] params=5 inputs=params — Public manufacturing Z (reuse)
- #259 [EVAL+UI] params=1 inputs=params — Distress zone flag: Z < 1.81
- #260 [EVAL+UI] params=5 inputs=params — Merton distance to default
- #261 [EVAL+UI] params=1 inputs=params — Merton / KMV-style risk-neutral default probability = N(-DD)
- #262 [EVAL+UI] params=3 inputs=params — Expected loss = PD × LGD × EAD
- #263 [EVAL+UI] params=3 inputs=params — Credit VaR (parametric) = EL + unexpected loss proxy = EL + z×σ(EAD× LGD…
- #264 [EVAL+UI] params=2 inputs=params — Spread-implied PD (simplified): PD ≈ spread / (1-R)
- #265 [EVAL+UI] params=2 inputs=params — Point-in-time vs through-the-cycle scaling
- #266 [EVAL+UI] params=5 inputs=params — Single-asset GBM terminal price: S_T = S_0 *exp((μ-σ²/2)T + σ * T× Z)
- #267 [EVAL+UI] params=7 inputs=params — Monte Carlo dollar VaR (positive loss) from simulated terminal wealth
- #268 [EVAL+UI] params=7 inputs=params — Expected shortfall (CVaR) dollar loss from simulated distribution
- #269 [EVAL+UI] params=2 inputs=params — Stress scenario P&L = Portfolio Value *scenario return shock
- #270 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — Multi-factor stress = Σ sensitivity_i *shock_i
- #271 [EVAL+UI] params=2 inputs=params — Reverse stress -loss as % of capital
- #272 [EVAL+UI] params=2 inputs=params — Box-Muller standard normal draw from uniform [0,1)
- #273 [EVAL+UI] params=3 inputs=params — Cornish-Fisher adjusted VaR quantile (skew/kurtosis adjustment)
- #274 [EVAL+UI] params=3 inputs=params — Gap risk stress = rate shock *duration *market value
- #275 [EVAL+UI] params=2 inputs=params — Liquidity stress haircut loss = MV *additional haircut
- #276 [EVAL+UI] params=3 inputs=params — Net interest margin = (Interest income - Interest expense) / Avg earning…
- #277 [EVAL+UI] params=2 inputs=params — Net interest income
- #278 [EVAL+UI] params=2 inputs=params — Cost-to-income ratio = Operating costs / Operating income
- #279 [EVAL+UI] params=2 inputs=params — Loan-to-deposit ratio = Loans / Deposits
- #280 [EVAL+UI] params=2 inputs=params — Liquidity Coverage Ratio = HQLA / Net cash outflows (30-day)
- #281 [EVAL+UI] params=2 inputs=params — Net stable funding ratio = Available stable funding / Required stable fu…
- #282 [EVAL+UI] params=2 inputs=params — Tier 1 capital ratio = Tier 1 / RWA
- #283 [EVAL+UI] params=2 inputs=params — Common equity Tier 1 ratio
- #284 [EVAL+UI] params=2 inputs=params — Net cash outflows (30d) per Basel III: outflows - min(inflows, 75% × out…
- #285 [EVAL+UI] params=2 inputs=params — Return on risk-weighted assets = Net income / RWA
- #286 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — Weighted average coupon = Σ(w_i *rate_i)
- #287 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — Weighted average maturity (months) = Σ(w_i *term_i)
- #288 [EVAL+UI] params=2 inputs=params — Pool factor = Current collateral balance / Original balance
- #289 [EVAL+UI] params=2 inputs=params — Overcollateralization = Collateral / Tranche notional
- #290 [EVAL+UI] params=2 inputs=params — Subordination credit enhancement = Junior tranche / Total pool
- #291 [EVAL+UI] params=2 inputs=params — First-loss piece allocation
- #292 [EVAL+UI] params=2 inputs=params — Residual loss to senior tranche after subordination
- #293 [EVAL+UI] params=3 inputs=params — ABS yield (simplified) = (Coupon + amortization) / Price
- #294 [EVAL+UI] params=1 inputs=params — Prepayment rate (CPR) from SMM: CPR = 1-(1-SMM)^12
- #295 [EVAL+UI] params=1 inputs=params — Default rate annualized from MDR: ADR = 1-(1-MDR)^12
- #296 [EVAL+UI] params=2 inputs=params — Carbon cost = Emissions × Carbon price
- #297 [EVAL+UI] params=2 inputs=params — Carbon intensity = Emissions / Revenue
- #298 [EVAL+UI] params=2 inputs=params — Emissions reduction value = Reduced tonnes × Carbon price
- #299 [EVAL+UI] params=3 inputs=params,periods — Shadow carbon price NPV over horizon
- #300 [EVAL+UI] params=2 inputs=params — Social cost adjustment to discount rate (simplified)

### Review P7 (#301–350)

- #301 [EVAL+UI] params=2 inputs=params — Green capex share = Green capex / Total capex
- #302 [EVAL+UI] params=2 inputs=params — Transition risk VaR proxy = Carbon cost shock × emissions
- #303 [EVAL+UI] params=2 inputs=params — Physical risk provision = Expected loss × climate scenario weight
- #304 [EVAL+UI] params=3 inputs=params — ESG-linked KPI payout = Base × (1 + k × KPI outperformance)
- #305 [EVAL+UI] params=3 inputs=params — Internal carbon price for investment hurdle
- #306 [EVAL+UI] params=0 inputs=cashFlows — Arithmetic mean return
- #307 [EVAL+UI] params=0 inputs=none — Geometric mean return
- #308 [EVAL+UI] params=0 inputs=cashFlows — Harmonic mean
- #309 [EVAL+UI] params=0 inputs=cashFlows — Time-weighted return -chain-link (1+HPR) factors
- #310 [EVAL+UI] params=0 inputs=cashFlows — Money-weighted return = IRR on cash flows
- #311 [EVAL+UI] params=3 inputs=params — Roy safety-first ratio = (E(Rp)-RL)/σp
- #312 [EVAL+UI] params=1 inputs=params — Chebyshev min % within kσ= 1 - 1/k²
- #313 [EVAL+UI] params=0 inputs=cashFlows — Sample variance (n-1)
- #314 [EVAL+UI] params=0 inputs=cashFlows — Sample standard deviation
- #315 [EVAL+UI] params=0 inputs=cashFlows — Standard error of the mean
- #316 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — OLS regression slope
- #317 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — OLS intercept
- #318 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — R-squared
- #319 [EVAL+UI] params=0 inputs=cashFlows — Tracking error = σactive returns)
- #320 [EVAL+UI] params=5 inputs=params — Two-asset portfolio variance
- #321 [EVAL+UI] params=5 inputs=params — Two-asset portfolio std dev
- #322 [EVAL+UI] params=3 inputs=params — Global minimum-variance weight (asset 1, two-asset case)
- #323 [EVAL+UI] params=3 inputs=params — Treynor ratio = (Rp-Rf)/β
- #324 [EVAL+UI] params=3 inputs=params — Sortino ratio = (Rp-MAR)/downside deviation
- #325 [EVAL+UI] params=3 inputs=params — Information ratio = (Rp-Rb)/TE
- #326 [EVAL+UI] params=4 inputs=params — M² = Rf + Sharpe×σm
- #327 [EVAL+UI] params=2 inputs=params — Active return = Rp - Rb
- #328 [EVAL+UI] params=3 inputs=params — Parametric VaR return quantile = μ - z×σ()
- #329 [EVAL+UI] params=4 inputs=params — Expected shortfall (normal approximation)
- #330 [EVAL+UI] params=2 inputs=params — Appraisal ratio = α/TE
- #331 [EVAL+UI] params=2 inputs=params — Implementation shortfall
- #332 [EVAL+UI] params=2 inputs=params — Effective spread = 2|Trade - Mid|
- #333 [EVAL+UI] params=2 inputs=params — Up-market capture ratio
- #334 [EVAL+UI] params=2 inputs=params — Down-market capture ratio
- #335 [EVAL+UI] params=4 inputs=params — Capital allocation line return
- #336 [EVAL+UI] params=2 inputs=params — Liquidity-adjusted value = MV*1-haircut)
- #337 [EVAL+UI] params=3 inputs=params — Levered portfolio return
- #338 [EVAL+UI] params=2 inputs=params — Weight drift |current - target|
- #339 [EVAL+UI] params=3 inputs=params — Approximate % price change: -ModDur×Δy + ½C× (Δy)²
- #340 [EVAL+UI] params=2 inputs=params — Money duration = ModDur × Price
- #341 [EVAL+UI] params=1 inputs=params — Price value of a basis point
- #342 [EVAL+UI] params=2 inputs=params — One-period forward rate from spot rates
- #343 [EVAL+UI] params=2 inputs=params — Credit spread = YTM - benchmark
- #344 [EVAL+UI] params=5 inputs=params — H-model price (two-stage DDM)
- #345 [EVAL+UI] params=3 inputs=params — Justified leading P/E = (1-b)/(r-g)
- #346 [EVAL+UI] params=3 inputs=params — Justified trailing P/E
- #347 [EVAL+UI] params=3 inputs=params — Justified P/B = (ROE-g)/(r-g)
- #348 [EVAL+UI] params=3 inputs=params — Residual income (single period)
- #349 [EVAL+UI] params=2 inputs=params,cashFlows — Residual income equity value
- #350 [EVAL+UI] params=7 inputs=params — Altman Z-score (public manufacturing)

### Review P8 (#351–400)

- #351 [EVAL+UI] params=3 inputs=params — Accruals ratio = (NI - CFO) / Avg total assets
- #352 [EVAL+UI] params=2 inputs=params — Cash flow to net income
- #353 [EVAL+UI] params=4 inputs=params — Defensive interval ratio
- #354 [EVAL+UI] params=2 inputs=params — Financial leverage = Avg assets / Avg equity
- #355 [EVAL+UI] params=2 inputs=params — Common-size percentage
- #356 [EVAL+UI] params=2 inputs=params — Tax burden = NI / EBT
- #357 [EVAL+UI] params=2 inputs=params — Interest burden = EBT / EBIT
- #358 [EVAL+UI] params=5 inputs=params — Extended DuPont ROE (5-factor)
- #359 [EVAL+UI] params=2 inputs=params,periods — Required return for goal: r from FV/PV over n periods
- #360 [EVAL+UI] params=2 inputs=params,periods — Required periodic contribution (ordinary annuity to FV)
- #361 [EVAL+UI] params=2 inputs=params,periods — Sustainable withdrawal from portfolio value
- #362 [EVAL+UI] params=2 inputs=params — Tax-equivalent yield = Muni yield / (1 - tax rate)
- #363 [EVAL+UI] params=2 inputs=params — After-tax return
- #364 [EVAL+UI] params=4 inputs=params,periods — Put-call parity
- #365 [EVAL+UI] params=4 inputs=params,periods — Put-call parity
- #366 [EVAL+UI] params=2 inputs=params,periods — Forward price (discrete): F = S(1+r)^T
- #367 [EVAL+UI] params=3 inputs=params — Forward price (continuous): F = S× e^(rT)
- #368 [EVAL+UI] params=6 inputs=params — Black-Scholes-Merton put (continuous put-call parity)
- #369 [EVAL+UI] params=6 inputs=params — Call delta = e^(-qT) N(d1)
- #370 [EVAL+UI] params=6 inputs=params — Put delta = e^(-qT)(N(d1) - 1)
- #371 [EVAL+UI] params=6 inputs=params — Gamma = e^(-qT) φ(d1) / (S σ √T)
- #372 [EVAL+UI] params=6 inputs=params — Vega = S e^(-qT) φ(d1) √T (per 1.0 vol unit)
- #373 [EVAL+UI] params=6 inputs=params — Theta call (per year, continuous BSM)
- #374 [EVAL+UI] params=6 inputs=params — Rho call = K T e^(-rT) N(d2)
- #375 [EVAL+UI] params=6 inputs=params — Rho put = -K T e^(-rT) N(-d2)
- #376 [EVAL+UI] params=2 inputs=params — GDP deflator = Nominal GDP / Real GDP
- #377 [EVAL+UI] params=2 inputs=params — Inflation rate = (CPI1 - CPI0) / CPI0
- #378 [EVAL+UI] params=1 inputs=params — Money multiplier = 1 / reserve requirement ratio
- #379 [EVAL+UI] params=2 inputs=params — Price elasticity of demand
- #380 [EVAL+UI] params=2 inputs=params — Income elasticity
- #381 [EVAL+UI] params=4 inputs=params — Taylor rule (simplified target rate)
- #382 [EVAL+UI] params=2 inputs=params — Unemployment rate
- #383 [EVAL+UI] params=2 inputs=params — Marginal propensity to consume
- #384 [EVAL+UI] params=1 inputs=params — Marginal propensity to save = 1 - MPC
- #385 [EVAL+UI] params=2 inputs=params,cashFlows — FCFF enterprise value = Σ FCFF/(1+WACC)^t + PV(TV)
- #386 [EVAL+UI] params=1 inputs=params,cashFlows — FCFE equity value = Σ FCFE/(1+Re)^t
- #387 [EVAL+UI] params=3 inputs=params — Gordon terminal value = FCFF/(WACC-g)
- #388 [EVAL+UI] params=1 inputs=params,cashFlows,cashFlows2 — Multi-factor expected return = Rf + Σβi× RPi
- #389 [EVAL+UI] params=3 inputs=params — Residual income terminal value
- #390 [EVAL+UI] params=4 inputs=params,cashFlows — Equity value -RI model with terminal value
- #391 [EVAL+UI] params=2 inputs=params — Net operating income (real estate)
- #392 [EVAL+UI] params=2 inputs=params — Capitalization rate = NOI / Value
- #393 [EVAL+UI] params=2 inputs=params — Property value from cap rate
- #394 [EVAL+UI] params=2 inputs=params — DOL at point = Contribution / EBIT
- #395 [EVAL+UI] params=2 inputs=params — DFL at point = EBIT / (EBIT - Interest)
- #396 [EVAL+UI] params=2 inputs=params — Breakeven revenue = FC / (1 - VC/Sales)
- #397 [EVAL+UI] params=2 inputs=params — Debt / EBITDA
- #398 [EVAL+UI] params=2 inputs=params — Net debt / EBITDA
- #399 [EVAL+UI] params=3 inputs=params — Debt service coverage = (EBITDA - Capex) / (Interest + Principal)
- #400 [EVAL+UI] params=3 inputs=params — Fixed charge coverage = (EBIT + Fixed Charges) / (Fixed Charges + Intere…

### Review P9 (#401–450)

- #401 [EVAL+UI] params=2 inputs=params — Financial leverage = Total Assets / Equity
- #402 [EVAL+UI] params=2 inputs=params — Interest coverage = EBIT / Interest
- #403 [EVAL+UI] params=3 inputs=params — Combined leverage at point = DOL × DFL
- #404 [EVAL+UI] params=4 inputs=params — EBIT-EPS indifference (simplified): higher EPS with debt if ROA > Kd(1-T…
- #405 [EVAL+UI] params=3 inputs=params — EBIT-EPS without debt
- #406 [EVAL+UI] params=2 inputs=params — Log return = ln(P1/P0) - Ch.5.
- #407 [EVAL+UI] params=3 inputs=params — Continuous compounding PV -delegates to TVM (BKM Ch.5).
- #408 [EVAL+UI] params=2 inputs=params — Fisher exact real rate: (1+r_real) = (1+r_nom)/(1+π) -BMA Ch.14 / RWJ Ch…
- #409 [EVAL+UI] params=2 inputs=params — Fisher approximation: r_nom >=r_real + π -BKM Ch.5.
- #410 [EVAL+UI] params=1 inputs=params — MM Proposition I (no tax): VL = VU -BMA Ch.17.
- #411 [EVAL+UI] params=3 inputs=params — MM Proposition II (no tax): Re = R0 + (R0 - Rd)(D/E) -BMA Ch.17.
- #412 [EVAL+UI] params=7 inputs=params — Fama-French three-factor expected return -BKM Ch.10. E(R) = Rf + b_m(Rm-…
- #413 [EVAL+UI] params=5 inputs=params,periods — Cox-Ross-Rubinstein binomial European call (n steps) -Hull Ch.13.
  @param…
- #414 [EVAL+UI] params=7 inputs=params — WACC with target market-value weights -BMA Ch.17 / Damodaran. Weights mu…
- #415 [EVAL+UI] params=1 inputs=params,cashFlows — Two-asset portfolio expected return at weight w1 -BKM Ch.7.
- #416 [EVAL+UI] params=2 inputs=params — Immunization: asset allocation weight = liability duration / asset durat…
- #417 [EVAL+UI] params=0 inputs=none — Bootstrap spot rate from zero-coupon prices -BKM Ch.15 / Hull Ch.4. @par…
- #418 [EVAL+UI] params=0 inputs=cashFlows — NPV with analytic Newton-Raphson IRR seed -BMA Ch.5 (preferred IRR).
- #419 [EVAL+UI] params=1 inputs=params,periods — Sharpe ratio annualized from periodic -BKM: multiply by sqrt(periods
  per…
- #420 [EVAL+UI] params=3 inputs=params — Covariance from correlation: σ*σ *σ -BKM Ch.7.
- #421 [EVAL+UI] params=1 inputs=params,cashFlows — Minimum-variance portfolio return (two assets) -BKM Ch.7.
- #422 [EVAL+UI] params=3 inputs=params — Damodaran cost of equity via CAPM (alias for curriculum consistency).
- #423 [EVAL+UI] params=4 inputs=params — Interest rate parity continuous: F = S *e^((r_d - r_f)T) -RWJ Ch.21.
- #424 [EVAL+UI] params=4 inputs=params — Covered interest arbitrage profit per unit -BMA Ch.27.
- #425 [EVAL+UI] params=3 inputs=params — Bond price change with duration + convexity (BKM) -delegates to bond mod…
- #426 [EVAL+UI] params=3 inputs=params — Tangency portfolio Sharpe -BKM Ch.7.
- #427 [EVAL+UI] params=5 inputs=params — Real option: defer project value = call on V with strike I -Damodaran Ch…
- #428 [EVAL+UI] params=3 inputs=params — Gordon model terminal value FCFF -Damodaran / RWJ.
- #429 [EVAL+UI] params=2 inputs=params — EBIT breakeven (accounting) = Fixed costs / contribution margin ratio -R…
- #430 [EVAL+UI] params=1 inputs=params — Financial breakeven EBIT (no preferred): EPS = 0 =>EBIT = Interest -RWJ.
- #431 [EVAL+UI] params=3 inputs=params — Global minimum-variance portfolio weights: w = Σ⁻¹1 / (1′Σ⁻¹1).
- #432 [EVAL+UI] params=4 inputs=params — Tangency portfolio weights (N risky assets, with risk-free) -BKM Ch.7. w…
- #433 [EVAL+UI] params=4 inputs=params — Efficient frontier portfolio for target return μ* (N assets, fully inves…
- #434 [EVAL+UI] params=3 inputs=params — Portfolio variance w′Σw.
- #435 [EVAL+UI] params=3 inputs=params — Portfolio standard deviation from weights.
- #436 [EVAL+UI] params=4 inputs=params — GMVP expected return μ_g.
- #437 [EVAL+UI] params=3 inputs=params — GMVP standard deviation σ_g.
- #438 [EVAL+UI] params=5 inputs=params — Efficient frontier expected return at given σ(two-asset analytic shortcu…
- #439 [EVAL+UI] params=4 inputs=params — Full APV = PV(UFCF at Ku) + PV(tax shields) - PV(expected distress costs…
- #440 [EVAL+UI] params=2 inputs=params,cashFlows — PV interest tax shield schedule: Σ Tc× Interest_t / (1+r)^t.
- #441 [EVAL+UI] params=1 inputs=params,cashFlows,cashFlows2 — PV expected distress costs: Σ P(distress_t)× Cost_t / (
  1+r)^t.
- #442 [EVAL+UI] params=1 inputs=params — Distress probability from interest coverage (BMA-style step function). C…
- #443 [EVAL+UI] params=2 inputs=params — Direct bankruptcy cost as fraction of firm value (BMA).
- #444 [EVAL+UI] params=2 inputs=params — APV net of agency / indirect distress (BMA indirect cost add-on).
- #445 [EVAL+UI] params=6 inputs=params,periods — Trinomial American call -Hull Ch.21 (equal-probability center branch).
- #446 [EVAL+UI] params=6 inputs=params,periods — Trinomial American put -Hull Ch.21.
- #447 [EVAL+UI] params=6 inputs=params,periods — Trinomial European call (same tree, no early exercise).
- #448 [EVAL+UI] params=4 inputs=params — Trinomial parameters: Δx = σ * (3Δt) -Hull spacing.
- #449 [EVAL+UI] params=6 inputs=params — Risk-neutral up probability (Hull trinomial branch).
- #450 [EVAL+UI] params=2 inputs=params — Early-exercise premium = American - European.

### Review P10 (#451–510)

- #451 [EVAL+UI] params=11 inputs=params — Fama-French 5-factor expected return. E(R) = Rf + β_m(Rm-Rf) + β_s(SMB) …
- #452 [EVAL+UI] params=13 inputs=params — Fama-French 6-factor (FF5 + momentum UMD) -Carhart (1997). E(R) = FF5 + …
- #453 [EVAL+UI] params=2 inputs=params — Factor contribution = β *factor premium.
- #454 [EVAL+UI] params=0 inputs=cashFlows,cashFlows2 — Active factor risk premium sum (multi-factor alpha
  decomposition).
- #455 [EVAL+UI] params=1 inputs=params,cashFlows,cashFlows2 — Expected return with custom factor set (generic N-factor
  model).
- #456 [EVAL+UI] params=2 inputs=params — Debt-to-equity D/E.
- #457 [EVAL+UI] params=2 inputs=params — Equity-to-debt E/D.
- #458 [EVAL+UI] params=2 inputs=params — Debt weight Wd = D / (D + E).
- #459 [EVAL+UI] params=2 inputs=params — Equity weight We = E / (D + E).
- #460 [EVAL+UI] params=4 inputs=params — MM Proposition II with taxes: Re = Ru + (D/E)(Ru − Rd)(1 − T)
- #461 [EVAL+UI] params=5 inputs=params — WACC (debt + equity only): Wd× Kd(1−T) + We× Ke.
- #462 [EVAL+UI] params=7 inputs=params — WACC from capital structure with relevered beta (Hamada + CAPM)
- #463 [EVAL+UI] params=4 inputs=params — Net income = (EBIT − Interest)(1 − T) − Preferred dividends.
- #464 [EVAL+UI] params=5 inputs=params — EPS with debt, tax, preferred dividends.
- #465 [EVAL+UI] params=4 inputs=params — EBIT-EPS indifference: (EBIT − I_a)(1−T)/S_a = (EBIT − I_b)(1−T)/S_b
- #466 [EVAL+UI] params=2 inputs=params — Interest expense = Kd × Debt.
- #467 [EVAL+UI] params=2 inputs=params — Shares repurchased = Debt proceeds / Share price.
- #468 [EVAL+UI] params=2 inputs=params — Post-repurchase shares outstanding.
- #469 [EVAL+UI] params=2 inputs=params — EPS accretion/dilution % = (EPS_new − EPS_old) / EPS_old.
- #470 [EVAL+UI] params=2 inputs=params — Debt / Enterprise Value.
- #471 [EVAL+UI] params=2 inputs=params — Net debt / Enterprise Value.
- #472 [EVAL+UI] params=2 inputs=params — Equity value = Firm value − Debt (MM identity).
- #473 [EVAL+UI] params=2 inputs=params — Firm value = Debt + Equity.
- #474 [EVAL+UI] params=2 inputs=params — Return on equity = Net Income / Equity.
- #475 [EVAL+UI] params=2 inputs=params — DFL at operating point (delegates to leverage module).
- #476 [EVAL+UI] params=2 inputs=params — Percent ΔEPS from percent ΔEBIT via DFL.
- #477 [EVAL+UI] params=3 inputs=params — MM levered firm value with tax shield: VL = VU + Tc× D.
- #478 [EVAL+UI] params=5 inputs=params — Cost of equity from relevered Hamada beta + CAPM.
- #479 [EVAL+UI] params=3 inputs=params — Financial breakeven EBIT (interest + preferred/(1−T)).
- #480 [EVAL+UI] params=2 inputs=params — Cash flow to creditors = Interest − Net new borrowing (RWJ).
- #481 [EVAL+UI] params=2 inputs=params — Cash flow to stockholders = Dividends − Net new equity (RWJ).
- #482 [EVAL+UI] params=1 inputs=params — Equity multiplier = Assets / Equity = 1 + D/E.
- #483 [EVAL+UI] params=2 inputs=params — Target debt from D/V target: D = target Wd × V.
- #484 [EVAL+UI] params=2 inputs=params — Distress probability proxy from interest coverage (BMA Ch.18).
- #485 [EVAL+UI] params=2 inputs=params — Operating leverage DOL at point (contribution / EBIT).
- #486 [EVAL+UI] params=2 inputs=params,cashFlows — Single scenario at target debt (MM: V constant, E = V √D). Share
  count a…
- #487 [REST+EVAL+UI] params=0 inputs=cashFlows REST=debt-scenarios — Debt capital structure sweep across target debt
  levels.
- #488 [REST+EVAL+UI] params=0 inputs=cashFlows REST=ebit-stress — EBIT stress scenarios at fixed debt.
- #489 [REST+EVAL+UI] params=0 inputs=cashFlows REST=min-wacc — Debt level that minimizes WACC in the sweep.
- #490 [REST+EVAL+UI] params=0 inputs=none REST=compare-plans — Compare two financing plans at given EBIT.
- #491 [EVAL+UI] params=2 inputs=params,cashFlows,cashFlows3 — Evaluate capital structure at target debt with full APV (
  #439–#444).
- #492 [REST+EVAL+UI] params=0 inputs=cashFlows,cashFlows3 REST=apv-debt-scenarios — Debt sweep with APV at each
  leverage level.
- #493 [REST+EVAL+UI] params=0 inputs=cashFlows,cashFlows3 REST=max-apv — Debt level that maximizes full APV in the
  sweep.
- #494 [EVAL+UI] params=0 inputs=cashFlows,cashFlows3 — APV components only (tax shield + distress schedule).
- #495 [EVAL+UI] params=0 inputs=cashFlows,cashFlows3 — Compare optimal debt by APV vs by WACC.
- #496 [EVAL+UI] params=0 inputs=none — Evaluate portfolio metrics at given weights.
- #497 [EVAL+UI] params=0 inputs=none — Rebalance trade plan: current →target weights.
- #498 [REST+EVAL+UI] params=0 inputs=none REST=rebalance-tangency — Rebalance scenario to tangency portfolio (max
  Sharpe).
- #499 [EVAL+UI] params=1 inputs=params — Efficient frontier point at target return.
- #500 [EVAL+UI] params=0 inputs=none — Global minimum variance rebalance scenario.
- #501 [REST+EVAL+UI] params=0 inputs=none REST=return-stress — Return stress scenarios: apply return shocks to current
  portfolio.
- #502 [EVAL+UI] params=1 inputs=params — Volatility stress: scale covariance by shock factor.
- #503 [EVAL+UI] params=0 inputs=none — Sweep target returns on efficient frontier.
- #504 [EVAL+UI] params=0 inputs=none — Total rebalance notional = Σ |trade_i|.
- #505 [EVAL+UI] params=0 inputs=none — Turnover ratio = total rebalance notional / (2 *portfolio value).
- #506 [REST+EVAL+UI] params=0 inputs=cashFlows,cashFlows3 REST=integrated — Integrated analysis: debt sweep (APV) +
  portfolio tangency rebalance.
- #507 [EVAL+UI] params=0 inputs=cashFlows,cashFlows3 — Full capital & portfolio plan: optimal APV debt + tangency
  rebalance tra…
- #508 [EVAL+UI] params=0 inputs=none — Leverage + portfolio risk snapshot at current state.
- #509 [EVAL+UI] params=0 inputs=none — Stress both EBIT (leverage) and portfolio returns simultaneously.
- #510 [EVAL+UI] params=0 inputs=none — Compare GMVP vs tangency rebalance (risk reduction vs return enhancement…
