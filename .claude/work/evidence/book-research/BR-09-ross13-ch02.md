# Evidence: Corporate Finance 13th Edition - Chapter 2: Financial Statements and Cash Flow

## Source
- Book: Corporate Finance, Thirteenth Edition
- Authors: Ross, Westerfield, Jaffe, Jordan
- Publisher: McGraw Hill LLC, 2022
- Chapter: 2
- Pages: 20-41 (PDF lines 5775-6674)
- Extracted: 2026-11-15

## Key Concepts Extracted

### Concept 1: Balance Sheet Fundamentals
- **Definition**: Accountant's snapshot of firm's accounting value at a point in time
- **Accounting Identity**: Assets ≡ Liabilities + Stockholders' Equity (three-line equality = must always hold by definition)
- **Stockholders' Equity**: Defined as difference between assets and liabilities; residual claim
- **Asset Classification** (by liquidity):
  - Current Assets: Cash, Accounts Receivable, Inventory (convert to cash within 1 year)
  - Fixed Assets: Tangible (PP&E), Intangible (patents, trademarks)
- **Liability/Equity Classification** (by payment priority):
  - Current Liabilities: Accounts Payable (due within 1 year)
  - Long-term Liabilities: Deferred Taxes, Long-term Debt
  - Stockholders' Equity: Preferred Stock, Common Stock, Capital Surplus, Retained Earnings, less Treasury Stock
- **Page Reference**: pp. 20-22 (PDF lines 5775-5866)

### Concept 2: Three Concerns in Balance Sheet Analysis
1. **Liquidity**: Ease/quickness of converting assets to cash without significant loss
   - Current assets most liquid; fixed assets least liquid
   - Trade-off: liquid assets have lower returns (cash generates no investment income)
2. **Debt vs Equity**: 
   - Liabilities = contractual obligations with fixed cash burdens (debt service)
   - Equity = residual claim, not fixed
   - Bondholders have first claim on cash flow; can force bankruptcy
3. **Value vs Cost (Book vs Market Value)**:
   - Book value = carrying value = historical cost under GAAP
   - Market value = price willing buyers/sellers would trade at
   - Management's job: create market value exceeding cost
   - Example 2.1 (Cooney Corp): Book equity $600 vs Market equity $1,100 (nearly 2x)
- **Page Reference**: pp. 22-23 (PDF lines 5950-6047)

### Concept 3: Income Statement Fundamentals
- **Definition**: Performance over a period (video vs balance sheet snapshot)
- **Accounting Identity**: Revenue − Expenses ≡ Income
- **Key Sections**:
  - Operations: Revenues and expenses from principal operations
  - EBIT (Earnings Before Interest and Taxes): Operating income before financing costs
  - Non-operating: Financing costs (interest expense)
  - Taxes: Current + Deferred
  - Net Income: Bottom line
- **GAAP Principles**:
  - Revenue recognition: when earnings process virtually complete + exchange occurred
  - Matching principle: revenues matched with expenses (accrual accounting)
- **Noncash Items**:
  - **Depreciation**: Accountant's estimate of equipment cost used up (finance view: actual cash outflow at acquisition)
  - **Deferred Taxes**: Difference between accounting income and taxable income (not a cash outflow)
  - Example: Quad/Graphics Q2 2020: -$15M accounting income, +$51M cash flow ($66M difference)
- **Time and Costs**:
  - Short run: some fixed costs (bond interest, overhead, property taxes)
  - Long run: all costs variable
  - Accounting: Product costs (COGS: raw materials, direct labor, manufacturing overhead) vs Period costs (SG&A)
- **Page Reference**: pp. 23-26 (PDF lines 6105-6280)

### Concept 4: Corporate and Personal Tax Rates (2021)
- **Corporate Tax**: Flat 21% federal (post Tax Cuts and Jobs Act 2017)
- **Personal Tax Brackets** (Unmarried Individuals, 2021):
  | Taxable Income | Rate |
  |----------------|------|
  | 0 – 9,950 | 10% |
  | 9,950 – 40,525 | 12% |
  | 40,525 – 86,375 | 22% |
  | 86,375 – 164,925 | 24% |
  | 164,925 – 209,425 | 32% |
  | 209,425 – 523,600 | 35% |
  | 523,600+ | 37% |
- **Average vs Marginal Tax Rate**:
  - Average = Tax Bill / Taxable Income
  - Marginal = Tax on next dollar earned
  - Marginal rate relevant for financial decisions (new cash flows taxed at marginal rate)
  - Flat tax (corporate): Average = Marginal
- **Example 2.2**: $80,000 income → Tax $13,348.50, Average 16.69%, Marginal 22%
- **Page Reference**: pp. 26-27 (PDF lines 6283-6397)

### Concept 5: Net Working Capital (NWC)
- **Definition**: Current Assets − Current Liabilities
- **Positive NWC**: Cash available in next 12 months > cash to be paid out
- **Change in NWC**: Investment in net working capital
  - U.S. Composite: 2021 NWC = $252M, 2022 NWC = $271M, Change = $19M
- **Page Reference**: pp. 27-28 (PDF lines 6399-6452)

### Concept 6: Cash Flow of the Firm (Financial Perspective)
- **Fundamental Identity**: CF(A) ≡ CF(B) + CF(S)
  - CF(A) = Cash flow from assets (operating activities)
  - CF(B) = Cash flow to creditors (debt)
  - CF(S) = Cash flow to stockholders (equity)
- **Operating Cash Flow (OCF)** = EBIT + Depreciation − Current Taxes
  - U.S. Composite 2022: $159 + $90 − $15 = $234M
  - Note: Excludes interest (financing), capital spending, NWC changes
- **Capital Spending** = Acquisition of Fixed Assets − Sales of Fixed Assets
  - Alternative: Ending Net Fixed Assets − Beginning Net Fixed Assets + Depreciation
  - U.S. Composite 2022: $198 − $25 = $173M
- **Additions to NWC** = Change in NWC = $19M
- **Total Cash Flow of Firm** = OCF − Capital Spending − Additions to NWC
  - U.S. Composite: $234 − $173 − $19 = $42M
- **Cash Flow to Creditors** = Interest Paid − Net New Borrowing
  - = Interest − (Ending LTD − Beginning LTD)
  - U.S. Composite: $49 − ($471 − $458) = $36M
- **Cash Flow to Stockholders** = Dividends Paid − Net New Equity Raised
  - = Dividends − (Stock Sold − Stock Repurchased)
  - U.S. Composite: $43 − ($43 − $6) = $6M
- **Page Reference**: pp. 28-31 (PDF lines 6454-6674)

### Concept 7: Statement of Cash Flows (Accounting Perspective)
- **Operating Activities**: Net income + noncash expenses + changes in working capital
- **Investing Activities**: Capital expenditures, acquisitions, asset sales
- **Financing Activities**: Debt/equity issuance, repayment, dividends, repurchases
- **Reconciliation**: Explains change in cash and equivalents
- **Page Reference**: pp. 31-34 (PDF lines 6675-6800)

## Domain Mapping

| Finora Bounded Context | Business Capability | Entity/VO Impact | Calculation Spec Impact | Screen SPEC Trace |
|------------------------|---------------------|------------------|-------------------------|-------------------|
| **ACC** (Accounting) | Balance Sheet Construction | BalanceSheet, Asset, Liability, Equity | Book Value, Accounting Identity | ACC-001, ACC-002 |
| **ACC** | Income Statement Construction | IncomeStatement, Revenue, Expense, EBIT, NetIncome | GAAP Revenue Recognition, Matching | ACC-003, ACC-004 |
| **ACC** | Cash Flow Statement | CashFlowStatement, Operating/Investing/Financing CashFlow | OCF, Capital Spending, NWC Change | ACC-005, ACC-006 |
| **CFN** (Corporate Finance) | Cash Flow Analysis | FirmCashFlow, OperatingCashFlow, CapitalSpending | CF(A)=CF(B)+CF(S), OCF Formula | CFN-001, CFN-002 |
| **CFN** | Working Capital Management | NetWorkingCapital, CurrentAsset, CurrentLiability | NWC = CA - CL, ΔNWC | CAS-001, CAS-002 |
| **TAX** (Taxation) | Corporate Tax Calculation | TaxEntity, TaxRate, TaxBracket | Flat 21% Corp, Marginal vs Average | TAX-001, TAX-002 |
| **TAX** | Personal Tax Calculation | Taxpayer, TaxBracket | Progressive brackets, Marginal decision-making | TAX-003 |
| **TAX** | Deferred Tax Accounting | DeferredTaxAsset, DeferredTaxLiability | Timing differences, Non-cash | TAX-004 |
| **SEC** (Securities) | Market vs Book Value | MarketValue, BookValue, EquityValue | Market Value > Book Value goal | SEC-001 |
| **FRM** (Financial Risk) | Liquidity Risk | LiquidityRatio, CurrentRatio, QuickRatio | Liquidity assessment | FRM-001 |
| **ANL** (Analytics) | Financial Statement Analysis | Ratio, CommonSizeStatement | Standardization for comparison | ANL-001 |

## Traceability Links
- **Related SPEC.md screens**:
  - ACC domain: Financial Statements (ACC-001), Income Statement (ACC-003), Cash Flow Statement (ACC-005)
  - CFN domain: Cash Flow Analysis (CFN-001), Working Capital (CAS-001)
  - TAX domain: Corporate Tax (TAX-001), Personal Tax (TAX-003), Deferred Tax (TAX-004)
  - SEC domain: Valuation (SEC-001)
- **Related Domain Designs**:
  - `.claude/screens/ACC/001/financial-statements/domain/design.md`
  - `.claude/screens/ACC/003/income-statement/domain/design.md`
  - `.claude/screens/ACC/005/cash-flow-statement/domain/design.md`
  - `.claude/screens/CFN/011/cash-flow-analysis/domain/design.md`
  - `.claude/screens/CAS/001/working-capital/domain/design.md`
  - `.claude/screens/TAX/001/corporate-tax/domain/design.md`
- **Related Evidence**:
  - BR-01: Book inventory confirms Ross 13th 1057 pages
  - BR-07-domain-models: WACC domain model uses tax shield from Ch 2
  - Benninga Ch 3 (Financial Statements) - aligns with Ross Ch 2-3
  - Damodaran WACC - cross-reference with Ross Ch 13

## Researcher Notes

### Design Decisions Needed
1. **Operating vs Financial Cash Flow Separation**: Ross defines OCF = EBIT + Dep - Current Taxes (excludes interest). Need Finora decision: follow this convention or use alternative (e.g., CFO from accounting statement)?
2. **NWC Definition**: Ross notes "operating NWC" excludes interest-bearing short-term debt. Need decision: which NWC definition for CAS domain?
3. **Deferred Tax Treatment**: Ross emphasizes deferred tax is non-cash but creates liability. Need decision: model as separate TaxLiability entity or embed in TaxCalculation?
4. **Market vs Book Value**: Ross states "whenever we refer to value, we mean market value." Need decision: all Finora valuations default to market value?

### Discrepancies with Other Sources
- **Benninga Ch 3**: More Excel-focused implementation of financial statements; Ross is conceptual framework
- **Damodaran**: Corporate finance first principles align, but Damodaran emphasizes FCFF/FCFE more explicitly
- **BR-07 WACC**: Uses 21% corporate tax rate from Ross Ch 2; consistent

### Gaps Identified
- No explicit treatment of IFRS vs GAAP differences beyond "convergence off the table"
- No quarterly/interim statement analysis
- No segment reporting discussion
- No non-GAAP metrics (adjusted EBITDA, etc.)

### Cross-References for Phase B Research
- **Next**: Chapter 3 (Financial Statements Analysis) - builds on Ch 2 statements with ratios, DuPont, financial models
- **Later**: Chapter 6 (Capital Investment Decisions) - uses OCF, capital spending, NWC concepts
- **Later**: Chapter 13 (WACC) - uses tax rate, interest tax shield from Ch 2
- **Later**: Chapter 26-28 (Short-term Finance) - builds on NWC, cash management