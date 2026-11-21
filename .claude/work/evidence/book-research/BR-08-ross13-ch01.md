# Evidence: Corporate Finance 13th Edition - Chapter 1: Introduction to Corporate Finance

## Source
- Book: Corporate Finance, Thirteenth Edition
- Authors: Ross, Westerfield, Jaffe, Jordan
- Publisher: McGraw Hill LLC, 2022
- Chapter: 1
- Pages: 1-19 (PDF lines 4567-5200)
- Extracted: 2026-11-15

## Key Concepts Extracted

### Concept 1: Three Fundamental Questions of Corporate Finance (Balance Sheet Model)
- **Definition**: Corporate finance is the study of three questions derived from the balance sheet model of the firm
- **Business Rules**:
  1. **Capital Budgeting**: In what long-lived assets should the firm invest? (Left side of balance sheet - fixed assets)
  2. **Capital Structure**: How can the firm raise cash for required capital expenditures? (Right side - debt vs equity proportions)
  3. **Working Capital Management**: How should short-term operating cash flows be managed? (Upper portion - current assets vs current liabilities)
- **Page Reference**: pp. 2-3 (PDF lines 4629-4653)
- **Formula**: Net Working Capital = Current Assets - Current Liabilities (line 4650)

### Concept 2: Balance Sheet Model of the Firm
- **Definition**: Assets (left) = Liabilities + Shareholders' Equity (right)
- **Asset Classification**:
  - Fixed Assets: Tangible (machinery, buildings) + Intangible (patents, trademarks) - long-lived
  - Current Assets: Short-lived (inventory, cash)
- **Financing Classification**:
  - Current Liabilities: Short-term debt (repay within 1 year)
  - Long-term Debt: Debt not due within 1 year
  - Shareholders' Equity: Residual claim = Assets - Debt
- **Page Reference**: pp. 1-3 (PDF lines 4577-4627)

### Concept 3: The Financial Manager Organization
- **Structure**: CFO oversees Treasurer and Controller
- **Treasurer Responsibilities**: Cash flows, capital expenditure decisions, financial planning
- **Controller Responsibilities**: Accounting function (taxes, cost accounting, financial accounting, information systems)
- **Page Reference**: p. 4 (PDF lines 4710-4712)

### Concept 4: Forms of Business Organization
| Form | Liability | Life | Taxation | Ownership Transfer | Capital Raising |
|------|-----------|------|----------|-------------------|-----------------|
| Sole Proprietorship | Unlimited | Limited to owner | Personal income tax | Difficult | Limited to personal wealth |
| General Partnership | Unlimited (all partners) | Limited (ends on partner death/withdrawal) | Personal income tax | Difficult (requires all partners' agreement) | Limited to partners' contributions |
| Limited Partnership | Limited for limited partners | Limited | Personal income tax | Limited partners can sell interest | Limited |
| Corporation | Limited to investment | Perpetual | Double taxation (corporate + dividend) | Easy (shares) | Enhanced |
| LLC | Limited | Perpetual | Partnership taxation (if IRS criteria met) | Flexible | Enhanced |

- **Page Reference**: pp. 4-7 (PDF lines 4714-4844)

### Concept 5: Corporate Advantages and Disadvantages
- **Advantages**: (1) Transferable ownership, (2) Unlimited life, (3) Limited liability → Enhanced ability to raise cash
- **Disadvantage**: Double taxation (corporate income taxed, then dividends taxed at personal level)
- **Page Reference**: pp. 6-7 (PDF lines 4819-4834)

### Concept 6: Cash Flow Framework (Firm ↔ Financial Markets)
- **Flow A**: Firm sells debt/equity → Cash from financial markets to firm
- **Flow B**: Firm invests in assets (capital budgeting)
- **Flow C**: Firm generates cash from operations
- **Flow D**: Taxes paid to government
- **Flow E**: Retained cash flows (reinvestment)
- **Flow F**: Cash paid to shareholders (dividends) and bondholders (interest + principal)
- **Value Creation**: If F > A over time → value created
- **Page Reference**: pp. 8-9 (PDF lines 4982-5000)

### Concept 7: Accounting Profit vs Cash Flows (Example 1.1)
- **Scenario**: Sold gold for $1M (credit), acquired for $900K (cash paid)
- **Accounting Income**: Sales $1M - COGS $900K = $100K profit
- **Cash Flow**: Cash outflow $900K (purchase), Cash inflow $0 (not collected) = -$900K
- **Key Insight**: Accounting profit ≠ Cash flow; financial analysis extracts cash flows from accounting statements
- **Page Reference**: pp. 9-10 (PDF lines 5053-5070)

### Concept 8: Goal of Financial Management
- **Primary Goal**: Maximize the current value of the company's stock (share price)
- **More General Goal**: Maximize the market value of the equity (for non-public firms)
- **Why Not Profit Maximization?**: Accounting profit ≠ cash flow; timing and risk ignored
- **Why Not Maximize EPS?**: Ignores risk, timing, investment requirements
- **Page Reference**: pp. 10-12 (PDF lines 5070-5140)

### Concept 9: Agency Problem and Control of the Corporation
- **Agency Relationship**: Principal (shareholders) hires agent (management) to act on their behalf
- **Agency Problem**: Conflict of interest between principal and agent
- **Agency Costs**:
  - Indirect: Lost opportunities (e.g., rejecting risky positive-NPV projects to protect jobs)
  - Direct: (1) Expenditures benefiting management (e.g., corporate jet), (2) Monitoring costs (auditors)
- **Alignment Mechanisms**:
  1. **Managerial Compensation**: Stock options, performance-based pay (Apple: $12.2B stock comp in 2020)
  2. **Control Mechanisms**: Proxy fights, threat of takeover, board of directors
- **Stakeholders**: Employees, customers, suppliers, government (all have claims on cash flows)
- **Page Reference**: pp. 12-17 (PDF lines 5140-5250)

### Concept 10: Regulation
- **Securities Act of 1933**: Registration of new securities, disclosure to buyers
- **Securities Exchange Act of 1934**: Ongoing disclosure (10-K, 10-Q, 8-K), insider trading rules, created SEC
- **Sarbanes-Oxley (2002)**: Internal controls (Section 404), CEO/CFO certification, PCAOB, independent audit committees, clawbacks, deferred compensation
- **Compliance Costs** (2020): Large accelerated filer $1.37M, Accelerated $1.13M, Non-accelerated $0.89M
- **Page Reference**: pp. 17-18 (PDF lines 5250-5320)

## Domain Mapping

| Finora Bounded Context | Business Capability | Entity/VO Impact | Calculation Spec Impact | Screen SPEC Trace |
|------------------------|---------------------|------------------|-------------------------|-------------------|
| **CFN** (Corporate Finance) | Capital Budgeting | Project, Asset, CashFlow | NPV, IRR, Payback, Capital Budgeting Process | CFN-001, CFN-002, CFN-003 |
| **CFN** | Capital Structure | Debt, Equity, CapitalStructure | WACC, Cost of Capital, Leverage Ratios | CFN-004, CFN-005 |
| **CFN** | Working Capital Management | CurrentAsset, CurrentLiability, NetWorkingCapital | Cash Conversion Cycle, NWC Management | CAS-001, CAS-002 |
| **GOV** (Governance) | Agency Cost Management | Agent, Principal, AgencyCost, CompensationPlan | Agency Cost Measurement | GOV-001, GOV-002 |
| **GOV** | Corporate Governance | Board, Shareholder, Proxy, Takeover | Governance Metrics | GOV-003 |
| **ACC** (Accounting) | Financial Statement Extraction | FinancialStatement, AccountingProfit, CashFlow | Cash Flow from Accounting Data | ACC-001, ACC-002 |
| **TAX** (Taxation) | Corporate Taxation | TaxEntity, DoubleTaxation, DividendTax | Tax Shield, Effective Tax Rate | TAX-001, TAX-002 |
| **SEC** (Securities) | Security Issuance | DebtSecurity, EquitySecurity, IPO | Issuance Costs, Flotation Costs | SEC-001, TSX-001 |
| **FRM** (Financial Risk) | Agency Risk | AgencyRisk, MonitoringCost | Risk-Adjusted Decisions | FRM-001 |
| **APA** (Asset Pricing & Allocation) | Value Creation | FirmValue, ShareholderValue | Value Creation Metrics | APA-001 |

## Traceability Links
- **Related SPEC.md screens**: 
  - CFN domain screens: Capital Budgeting (CFN-001 to CFN-005), Capital Structure (CFN-006 to CFN-010), Working Capital (CAS-001 to CAS-005)
  - GOV domain screens: Governance Dashboard (GOV-001), Compensation (GOV-002), Board Management (GOV-003)
  - ACC domain screens: Financial Statements (ACC-001), Cash Flow Statement (ACC-002)
  - TAX domain screens: Corporate Tax (TAX-001), Dividend Tax (TAX-002)
- **Related Domain Designs**: 
  - `.claude/screens/CFN/001/capital-budgeting/domain/design.md`
  - `.claude/screens/CFN/004/capital-structure/domain/design.md`
  - `.claude/screens/GOV/001/governance/domain/design.md`
  - `.claude/screens/ACC/001/financial-statements/domain/design.md`
- **Related Evidence**: 
  - BR-07-domain-models (WACC, Portfolio, Risk) - Chapter 13 WACC builds on Ch 1 capital structure concepts
  - Benninga Ch 3 (Financial Statements) - aligns with Ch 2-3 of Ross
  - Damodaran WACC - cross-reference with Ross Ch 13

## Researcher Notes

### Design Decisions Needed
1. **Agency Cost Quantification**: Ross describes agency costs qualitatively (indirect = lost opportunities, direct = expenditures + monitoring). Need Finora design decision on whether to model agency costs as explicit entity attributes or implicit in decision rules.
2. **Double Taxation Modeling**: Ross notes double taxation as disadvantage of corporate form. Need to decide if Finora TAX domain models entity-level + shareholder-level tax separately or combined effective rate.
3. **SOX Compliance Cost**: Ross provides 2020 compliance cost data by filer status. Should Finora include SOX cost as explicit line item in CFN capital structure decisions?

### Discrepancies with Other Sources
- **Benninga Ch 3**: Focuses on financial statement mechanics (balance sheet, income statement, cash flow statement) - Ross Ch 1 is higher-level framework
- **Damodaran**: Corporate finance first principles align with Ross three questions, but Damodaran emphasizes "maximize firm value" vs Ross "maximize stock price" - need to reconcile for Finora goal function
- **BR-07 WACC Domain Model**: Uses CAPM for cost of equity - Ross Ch 1 introduces capital structure, Ch 13 details WACC. Need to ensure consistency.

### Gaps Identified
- Ross Ch 1 does not provide specific formulas for agency cost measurement
- No quantitative framework for stakeholder claim prioritization
- SOX costs are US-specific; international variants not covered

### Cross-References for Phase B Research
- **Next**: Chapter 2 (Financial Statements and Cash Flow) - provides accounting foundation for cash flow extraction
- **Next**: Chapter 3 (Financial Statements Analysis) - ratio analysis, DuPont, financial planning models
- **Later**: Chapter 13 (WACC) - builds on capital structure from Ch 1
- **Later**: Chapter 16-18 (Capital Structure) - MM propositions, APV, levered valuation