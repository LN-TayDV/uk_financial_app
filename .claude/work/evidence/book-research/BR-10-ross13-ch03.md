# Evidence: Corporate Finance 13th Edition - Chapter 3: Financial Statements Analysis and Financial Models

## Source
- Book: Corporate Finance, Thirteenth Edition
- Authors: Ross, Westerfield, Jaffe, Jordan
- Publisher: McGraw Hill LLC, 2022
- Chapter: 3
- Pages: 42-84 (PDF lines 7724-10423)
- Extracted: 2026-11-15

## Key Concepts Extracted

### Concept 1: Standardizing Financial Statements
- **Problem**: Cannot directly compare companies of different sizes (or same company across time if size changed)
- **Solution**: Common-Size Statements — express each item as percentage of a base
  - **Common-Size Balance Sheet**: Each item as % of Total Assets
  - **Common-Size Income Statement**: Each item as % of Total Sales
- **Example (Prufrock Corp)**: Current assets 19.7% of total assets (2022) vs 19.0% (2021); Equity rose from 68.2% to 72.2%
- **Page Reference**: pp. 42-46 (PDF lines 7724-7954)

### Concept 2: Ratio Analysis — Five Categories

#### I. Short-Term Solvency (Liquidity) Ratios
| Ratio | Formula | Prufrock 2022 | Interpretation |
|-------|---------|---------------|----------------|
| **Current Ratio** | Current Assets / Current Liabilities | $708/$540 = 1.31x | $1.31 current assets per $1 current liabilities |
| **Quick (Acid-Test) Ratio** | (Current Assets − Inventory) / Current Liabilities | ($708−$422)/$540 = 0.53x | Excludes least liquid current asset (inventory) |
| **Cash Ratio** | Cash / Current Liabilities | $98/$540 = 0.18x | Very short-term creditor perspective |

- **Key Insight**: Current ratio moves away from 1 when paying creditors (if >1, gets bigger; if <1, gets smaller)
- **Walmart vs ManpowerGroup**: Walmart current ratio 0.80, quick 0.23 (all inventory); ManpowerGroup current 1.44, quick 1.44 (no inventory)
- **Page Reference**: pp. 47-48 (PDF lines 8124-8237)

#### II. Long-Term Solvency (Financial Leverage) Ratios
| Ratio | Formula | Prufrock 2022 | Interpretation |
|-------|---------|---------------|----------------|
| **Total Debt Ratio** | (Total Assets − Total Equity) / Total Assets | ($3,588−$2,591)/$3,588 = 0.28x | 28% debt financing |
| **Debt-Equity Ratio** | Total Debt / Total Equity | 0.28/0.72 = 0.38x | $0.38 debt per $1 equity |
| **Equity Multiplier** | Total Assets / Total Equity | $3,588/$2,591 = 1.38x | 1 + Debt-Equity Ratio |
| **Times Interest Earned (TIE)** | EBIT / Interest | $600/$141 = 4.26x | Interest coverage |
| **Cash Coverage Ratio** | (EBIT + Depreciation & Amortization) / Interest = EBITDA / Interest | $876/$141 = 6.21x | Cash flow available for interest |
| **Interest-Bearing Debt / EBITDA** | (Notes Payable + LTD) / EBITDA | $653M/$876M = 0.75x | <1 = very strong, >5 = weak |

- **Key Relationship**: Equity Multiplier = 1 + Debt-Equity Ratio (always)
- **Page Reference**: pp. 48-50 (PDF lines 8239-8401)

#### III. Asset Management (Turnover) Ratios
| Ratio | Formula | Prufrock 2022 | Interpretation |
|-------|---------|---------------|----------------|
| **Inventory Turnover** | COGS / Inventory | $1,435/$422 = 3.40x | Turned inventory 3.4x/year |
| **Days' Sales in Inventory** | 365 / Inventory Turnover | 365/3.40 = 107.34 days | Inventory sits ~107 days |
| **Receivables Turnover** | Sales / Accounts Receivable | $2,311/$188 = 12.29x | Collected 12.29x/year |
| **Days' Sales in Receivables (ACP)** | 365 / Receivables Turnover | 365/12.29 = 29.69 days | Collect in ~30 days (Avg Collection Period) |
| **Payables Turnover** | COGS / Accounts Payable | $1,435/$344 = 4.17x | Pay bills every 87.5 days |
| **Total Asset Turnover** | Sales / Total Assets | $2,311/$3,588 = 0.64x | $0.64 sales per $1 assets |
| **Capital Intensity** | Total Assets / Sales | 1 / 0.64 = 1.56 | $1.56 assets per $1 sales |

- **Page Reference**: pp. 50-52 (PDF lines 8403-8570)

#### IV. Profitability Ratios
| Ratio | Formula | Prufrock 2022 | Interpretation |
|-------|---------|---------------|----------------|
| **Profit Margin** | Net Income / Sales | $363/$2,311 = 15.69% | ~16¢ net income per $1 sales |
| **EBITDA Margin** | EBITDA / Sales | $876/$2,311 = 37.91% | Operating cash flow margin |
| **Return on Assets (ROA)** | Net Income / Total Assets | $363/$3,588 = 10.11% | Profit per $1 assets |
| **Return on Equity (ROE)** | Net Income / Total Equity | $363/$2,591 = 13.99% | Stockholder return (accounting) |

- **ROA Alternative** (capital structure neutral): EBIT / Total Assets = $600/$3,588 = 16.72%
- **Industry Comparison** (Table 3.6): Manufacturing avg 9.04%, Broadcasting 23.37%, Scientific research -22.54%
- **Page Reference**: pp. 52-54 (PDF lines 8576-8755)

#### V. Market Value Ratios
| Ratio | Formula | Prufrock 2022 (33M shares, $88/share) | Interpretation |
|-------|---------|--------------------------------------|----------------|
| **EPS** | Net Income / Shares Outstanding | $363M/33M = $10.99 | Per-share earnings |
| **PE Ratio** | Price per Share / EPS | $88/$10.99 = 8.01x | Pay 8x earnings |
| **Market-to-Book** | Market Value per Share / Book Value per Share | $88/$78.5 = 1.12x | Market value vs cost |
| **Market Capitalization** | Price × Shares Outstanding | $88 × 33M = $2,904M | Cost to buy all equity |
| **Enterprise Value (EV)** | Market Cap + Interest-Bearing Debt − Cash | $2,904 + $653 − $98 = $3,459M | Cost to buy firm + pay debt |
| **EV Multiple** | EV / EBITDA | $3,459/$876 = 3.95x | Firm value vs operating cash flow |

- **EV Multiple Advantage**: Not directly affected by capital structure, taxes, capital spending differences
- **Page Reference**: pp. 54-56 (PDF lines 8756-8872)

### Concept 3: The DuPont Identity
- **Decomposition**: ROE = Profit Margin × Total Asset Turnover × Equity Multiplier
- **Derivation**:
  ```
  ROE = Net Income / Total Equity
      = (Net Income / Sales) × (Sales / Total Assets) × (Total Assets / Total Equity)
      = Profit Margin × Total Asset Turnover × Equity Multiplier
  ```
- **Three Drivers of ROE**:
  1. **Operating Efficiency** → Profit Margin
  2. **Asset Use Efficiency** → Total Asset Turnover
  3. **Financial Leverage** → Equity Multiplier (1 + Debt-Equity Ratio)
- **Verification (Prufrock)**: 15.69% × 0.64 × 1.38 = 13.99% ✓
- **Amazon vs Alibaba (2019)**:
  - Amazon: ROE 18.7% = 4.1% PM × 1.245 TAT × 3.63 EM (high leverage, high turnover, low margin)
  - Alibaba: ROE 34.9% = 35.2% PM × 0.507 TAT × 1.96 EM (high margin, low turnover, low leverage)
- **Page Reference**: pp. 56-58 (PDF lines 9071-9230)

### Concept 4: Problems with Financial Statement Analysis
1. **No Underlying Theory**: No guidance on which ratios matter most or benchmarks
2. **Conglomerates**: Consolidated statements don't fit neat industry categories (e.g., GE)
3. **Global Competitors**: Different accounting standards (GAAP vs IFRS) hinder comparison
4. **Industry Heterogeneity**: Even "same" industry firms differ (utilities: regulated vs competitive, different generation methods)
5. **Accounting Procedure Differences**: Inventory methods (FIFO/LIFO), fiscal year ends, one-time events
- **Quote**: "Financial statements are like fine perfume; to be sniffed but not swallowed" — Abraham Briloff
- **Page Reference**: pp. 58-59 (PDF lines 9306-9355)

### Concept 5: Financial Planning Models

#### A. Simple Financial Planning Model (Computerfield Corp)
- **Assumption**: All variables grow at same rate as sales (percentage of sales approach)
- **Sales Growth**: 20% ($1,000 → $1,200)
- **Plug Variable**: Dividends (if equity increase < net income) OR Debt (if no dividends)
- **Key Insight**: Interaction between sales growth and financial policy (financing + dividend decisions)
- **Page Reference**: pp. 59-61 (PDF lines 9357-9484)

#### B. Percentage of Sales Approach (Rosengarten Corp)
- **Method**: Separate accounts into two groups:
  - **Vary with Sales**: Express as % of sales (e.g., Inventory = 60% of sales, A/P = 30% of sales)
  - **Don't Vary with Sales**: Mark "n/a" (long-term debt, common stock, notes payable)
- **Capital Intensity Ratio**: Total Assets / Sales = 300% (reciprocal of Total Asset Turnover)
  - Means $3 assets needed per $1 sales
- **Dividend Payout Ratio**: Dividends / Net Income = $44/$132 = 33.33%
- **Retention (Plowback) Ratio**: 1 − Payout = 66.67%
- **Projected Addition to Retained Earnings**: Net Income × Retention Ratio
- **Page Reference**: pp. 61-64 (PDF lines 9486-9727)

#### C. External Financing Needed (EFN)
- **Formula (3.24)**:
  ```
  EFN = (Assets/Sales) × ΔSales − (Spontaneous Liabilities/Sales) × ΔSales − PM × Projected Sales × (1 − d)
  ```
  Where:
  - Assets/Sales = Capital Intensity Ratio
  - Spontaneous Liabilities = Liabilities that vary with sales (e.g., Accounts Payable)
  - PM = Profit Margin
  - d = Dividend Payout Ratio
- **Rosengarten Example**: ΔSales = $250, EFN = $565
  - Asset increase: 3.0 × $250 = $750
  - Spontaneous liability increase: 0.3 × $250 = $75
  - Addition to RE: 0.132 × $1,250 × 0.6667 = $110
  - EFN = $750 − $75 − $110 = $565
- **Page Reference**: pp. 63-65 (PDF lines 9707-9855)

#### D. EFN and Growth Relationship (Hoffman Company)
- **Internal Growth Rate** (max growth with NO external financing):
  ```
  Internal Growth Rate = (ROA × b) / (1 − ROA × b)
  ```
  Where b = plowback ratio
  - Hoffman: ROA = 13.2%, b = 66.67% → Internal Growth = 9.64%
  
- **Sustainable Growth Rate** (max growth with NO external EQUITY, constant debt-equity ratio):
  ```
  Sustainable Growth Rate = (ROE × b) / (1 − ROE × b)
  ```
  - Hoffman: ROE = 26.4%, b = 66.67% → Sustainable Growth = 21.34%
  
- **Key Difference**: Sustainable uses ROE (includes leverage effect), Internal uses ROA (no leverage)
- **Table 3.16**: At 0% growth → surplus $44, D/E 0.70; at 10% growth → near zero EFN; at 20% growth → deficit $47.2, D/E 0.98; at 25% growth → deficit $70, D/E 1.05
- **Microsoft Example**: 30%+ growth in 1990s + high margins + low dividends → $136B cash by 2020
- **Page Reference**: pp. 65-73 (PDF lines 9855-10423)

### Concept 6: Financial Policy and Growth
- **Direct Link**: Growth ↔ External Financing
- **Two Key Growth Rates**:
  1. **Internal Growth Rate**: Max growth with zero external financing (only retained earnings)
  2. **Sustainable Growth Rate**: Max growth with zero external equity, constant D/E ratio
- **Implication**: Financial policy (dividend payout, debt ratio) directly constrains achievable growth
- **Page Reference**: pp. 66-70 (PDF lines 9960-10354)

## Domain Mapping

| Finora Bounded Context | Business Capability | Entity/VO Impact | Calculation Spec Impact | Screen SPEC Trace |
|------------------------|---------------------|------------------|-------------------------|-------------------|
| **ANL** (Analytics) | Ratio Analysis | FinancialRatio, LiquidityRatio, LeverageRatio, TurnoverRatio, ProfitabilityRatio, MarketValueRatio | All 20+ ratio formulas (3.1-3.21) | ANL-001 to ANL-020 |
| **ANL** | DuPont Analysis | DuPontDecomposition, ROEComponent | ROE = PM × TAT × EM | ANL-021 |
| **ANL** | Common-Size Analysis | CommonSizeStatement, CommonSizeBalanceSheet, CommonSizeIncomeStatement | Standardization by % of assets/sales | ANL-022, ANL-023 |
| **CFN** (Corporate Finance) | Financial Planning | FinancialPlanningModel, ProFormaStatement, EFN | EFN formula (3.24), % of Sales method | CFN-011, CFN-012, CFN-013 |
| **CFN** | Growth Analysis | InternalGrowthRate, SustainableGrowthRate | Formulas (3.25), (3.26) | CFN-014, CFN-015 |
| **CFN** | Dividend Policy | DividendPayoutRatio, RetentionRatio | Payout = Div/NI, Retention = 1−Payout | CFN-016 |
| **ACC** (Accounting) | Financial Statement Standardization | StandardizedStatement | Common-size methodology | ACC-007, ACC-008 |
| **PFL** (Portfolio) | Market Valuation | MarketCap, EnterpriseValue, EVMultiple | EV = MktCap + Debt − Cash | PFL-001 |
| **FRM** (Financial Risk) | Liquidity/Solvency Assessment | SolvencyRatio, CoverageRatio | TIE, Cash Coverage, Debt/EBITDA | FRM-002, FRM-003 |
| **APA** (Asset Pricing) | Equity Valuation Multiples | PERatio, MarketToBook, EVMultiple | PE, M/B, EV/EBITDA | APA-002 |

## Traceability Links
- **Related SPEC.md screens**:
  - ANL domain: Ratio Analysis (ANL-001 to ANL-023), DuPont (ANL-024), Common-Size (ANL-025)
  - CFN domain: Financial Planning (CFN-011 to CFN-016), EFN Calculator (CFN-017), Growth Rates (CFN-018)
  - ACC domain: Common-Size Statements (ACC-007), Standardized Analysis (ACC-008)
  - PFL domain: Valuation Multiples (PFL-001 to PFL-003)
  - FRM domain: Solvency Assessment (FRM-002), Coverage Ratios (FRM-003)
- **Related Domain Designs**:
  - `.claude/screens/ANL/001/ratio-analysis/domain/design.md`
  - `.claude/screens/ANL/002/dupont-analysis/domain/design.md`
  - `.claude/screens/CFN/011/financial-planning/domain/design.md`
  - `.claude/screens/CFN/012/efn-calculator/domain/design.md`
  - `.claude/screens/CFN/013/growth-rates/domain/design.md`
  - `.claude/screens/ACC/007/common-size/domain/design.md`
  - `.claude/screens/PFL/001/valuation-multiples/domain/design.md`
- **Related Evidence**:
  - BR-08 (Ross Ch 1): Three questions of corporate finance → Ch 3 financial models answer Q3 (working capital)
  - BR-09 (Ross Ch 2): Financial statements → Ch 3 analyzes them
  - BR-07 WACC: ROE/ROA from DuPont feed into cost of equity estimation
  - Benninga Ch 3: Excel implementation of financial statements and ratios
  - Damodaran: Financial statement analysis for valuation inputs

## Researcher Notes

### Design Decisions Needed
1. **EFN Formula Variants**: Ross uses simplified balance sheet (no spontaneous current liabilities except A/P). Need Finora decision: support full spontaneous liabilities or simplified?
2. **Sustainable Growth Rate Assumptions**: Ross assumes constant profit margin, asset turnover, equity multiplier, and payout ratio. Need decision: which assumptions user-configurable?
3. **DuPont Decomposition Depth**: Ross shows 3-factor (PM × TAT × EM). Extended DuPont (5-factor) adds tax burden and interest burden. Need decision: support both?
4. **Ratio Calculation Standards**: Ross warns "different people compute ratios differently." Need Finora standard definitions library.
5. **Plug Variable Options**: Dividends vs Debt vs Equity vs Mixed. Need decision: support all as planning scenarios?

### Discrepancies with Other Sources
- **Benninga Ch 3**: Implements these ratios in Excel with spreadsheet models; Ross is textbook theory
- **Damodaran**: Uses similar ratios but emphasizes FCFF/FCFE more than accounting ratios for valuation
- **BR-07 WACC Domain**: Uses ROE for cost of equity (CAPM alternative) — DuPont ROE decomposition relevant
- **Investments 12th (Bodie) Ch 5-6**: Risk/return historical record uses similar profitability concepts

### Gaps Identified
- No treatment of **5-factor DuPont** (tax burden, interest burden, operating margin, asset turnover, leverage)
- No **Cash Conversion Cycle** (DSI + DSO − DPO) — implied but not explicit
- No **Z-Score** or bankruptcy prediction models
- No **EVA (Economic Value Added)** — mentioned in Appendix 13A but not in Ch 3
- No **segment-level ratio analysis** for conglomerates
- No **IFRS-specific ratio adjustments**

### Cross-References for Phase B Research
- **Next**: Chapter 4 (DCF Valuation) — uses financial statement data for valuation
- **Next**: Chapter 5 (NPV/Investment Rules) — uses cash flows from Ch 2-3
- **Later**: Chapter 6 (Capital Investment Decisions) — detailed cash flow estimation
- **Later**: Chapter 13 (WACC) — uses ROE, ROA, leverage from DuPont
- **Later**: Chapter 16-18 (Capital Structure) — uses leverage ratios, sustainable growth
- **Investments 12th Ch 5**: Historical risk/return → connects to ratio analysis for performance evaluation
- **Investments 12th Ch 24**: Portfolio Performance Evaluation → uses Sharpe, Treynor, M2 (different from accounting ratios)