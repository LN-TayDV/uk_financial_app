# STEP 1 — VIETNAM LEGAL & POLICY → FINANCIAL COMPUTATIONAL DOMAIN DISCOVERY

## 0. MỤC TIÊU TỐI CAO

Xây dựng nền tảng **Legal → Policy → Computational → Financial → Investment → Domain Knowledge** để STEP 2 có thể thiết kế một **Financial / Investment Domain Model sâu, đúng bản chất và có khả năng mô hình hóa tác động của thay đổi pháp luật/chính sách lên doanh nghiệp, tài chính, định giá, rủi ro và portfolio**.

Đây KHÔNG phải nhiệm vụ:

* đọc và tóm tắt luật;
* xây Legal Database;
* xây Policy Database;
* liệt kê các điều luật;
* tạo Entity theo tên luật;
* mapping `Law → Entity`;
* chỉ nghiên cứu Tax;
* chỉ nghiên cứu các policy có công thức rõ ràng.

Mục tiêu là xây dựng:

```text
VIETNAM LEGAL SYSTEM
        ↓
LEGAL STRUCTURE
        ↓
LEGAL DEPENDENCY GRAPH
        ↓
POLICY / REGULATORY GRAPH
        ↓
RULE / CONDITION / CONSTRAINT
        ↓
TEMPORAL MODEL
        ↓
COMPUTATIONAL SEMANTICS
        ↓
MATHEMATICAL SEMANTICS
        ↓
FINANCIAL SEMANTICS
        ↓
CAUSAL / TRANSMISSION MODEL
        ↓
COMPANY / INDUSTRY EXPOSURE
        ↓
POLICY CHANGE / SHOCK
        ↓
CASH FLOW / CAPITAL / RISK / VALUATION
        ↓
PORTFOLIO IMPACT
        ↓
DOMAIN CONCEPT DISCOVERY
        ↓
STEP 2 — DDD DOMAIN DESIGN
```

---

# 1. CORE RESEARCH QUESTION

STEP 1 phải trả lời được:

> **Hệ thống pháp luật và chính sách của Việt Nam có những cấu trúc, quy tắc, điều kiện, giới hạn, quyền, nghĩa vụ, cơ chế cấp phép, cơ chế thị trường, nghĩa vụ tài chính và các constraint nào có thể ảnh hưởng trực tiếp hoặc gián tiếp đến Financial Analysis, Investment Analysis, Financial Modeling, Valuation, Risk, Capital Allocation và Portfolio?**

Sau đó phải trả lời tiếp:

> **Những tác động đó được truyền qua những biến tài chính, phép tính, quan hệ nhân quả, exposure và mathematical structures nào?**

Cuối cùng:

> **Những khái niệm Domain sâu nào cần tồn tại để mô hình hóa toàn bộ hệ thống đó?**

---

# 2. FINANCIAL DOMAIN = PHẠM VI RỘNG

Không được giới hạn research vào Tax.

Financial / Investment Domain phải xem xét tối thiểu:

```text
Corporate Finance
Investment
Securities
Capital Markets
Banking
Credit
Insurance
Accounting
Tax
Monetary Policy
Foreign Exchange
Interest Rate
Capital Flow
Corporate Governance
Ownership
M&A
Fund Management
Portfolio
Risk
Valuation
Financial Reporting
Cash Flow
Financing
Capital Structure
Real Estate Finance
Infrastructure Finance
Project Finance
Public Investment
PPP
Commodity / Price Regulation
Trade / Import / Export
Labor Cost
Environmental Liability
Government Incentive
Subsidy
Regulatory Constraint
```

Một luật không có “từ finance” trong tên vẫn có thể có Financial Impact.

Ví dụ:

```text
Land Law
→ Land Cost
→ CAPEX
→ Project Feasibility
→ Cash Flow
→ Valuation
```

```text
Environmental Regulation
→ Compliance CAPEX
→ Operating Cost
→ Liability
→ Cash Flow
→ Risk
→ Valuation
```

```text
Labor Law
→ Labor Cost
→ OPEX
→ EBITDA
→ Cash Flow
→ Valuation
```

Do đó:

```text
LAW NAME ≠ DOMAIN SCOPE
```

Phải nghiên cứu theo **economic / financial transmission**, không theo tên luật.

---

# 3. MANDATORY LEGAL / REGULATORY SCOPE

Phải xây một **Legal Coverage Matrix** trước khi nghiên cứu chi tiết.

Tối thiểu phải khảo sát các nhóm sau.

## A. CORPORATE / BUSINESS

```text
Luật Doanh nghiệp
Luật Đầu tư
Luật Hợp tác xã
Pháp luật về M&A
Pháp luật về sở hữu
Pháp luật về quản trị doanh nghiệp
Pháp luật về phá sản
```

Cần tìm:

```text
Ownership
Capital
Equity
Share
Capital Contribution
M&A
Control
Governance
Dividend
Corporate Rights
Corporate Restrictions
Insolvency
```

---

# 4. SECURITIES / CAPITAL MARKET

Đây là nhóm BẮT BUỘC vì hệ thống là Investment / Financial Domain.

Phải nghiên cứu tối thiểu:

```text
Luật Chứng khoán
Văn bản hướng dẫn Luật Chứng khoán
Quy định về phát hành
Quy định về niêm yết
Quy định về giao dịch
Quy định về công bố thông tin
Quy định về công ty đại chúng
Quy định về nhà đầu tư
Quy định về quỹ đầu tư
Quy định về công ty chứng khoán
Quy định về quản lý danh mục
Quy định về thị trường trái phiếu
Quy định về trái phiếu doanh nghiệp
Quy định về phái sinh
Quy định về lưu ký / thanh toán
```

Phải tìm các Domain Concepts như:

```text
Security
Equity
Bond
Derivative
Issuer
Investor
PublicCompany
Listing
Exchange
Order
Trade
Settlement
Custody
Fund
Portfolio
InvestmentMandate
Disclosure
MarketConstraint
OwnershipLimit
TradingRestriction
```

Nhưng CHƯA được quyết định chúng là Entity / VO / Aggregate.

---

# 5. INVESTMENT

Phải nghiên cứu:

```text
Luật Đầu tư
Văn bản hướng dẫn
Đầu tư trong nước
Đầu tư nước ngoài
Điều kiện đầu tư
Ngành nghề kinh doanh có điều kiện
Hạn chế tiếp cận thị trường
Ưu đãi đầu tư
Địa bàn ưu đãi
Ngành nghề ưu đãi
Thủ tục dự án
Giấy phép
Điều kiện vốn
Điều kiện sở hữu
```

Tìm:

```text
InvestmentEligibility
InvestmentCondition
InvestmentIncentive
InvestmentRestriction
MarketAccessCondition
OwnershipRestriction
ProjectConstraint
CapitalRequirement
```

---

# 6. BANKING / CREDIT / MONETARY

Bắt buộc nghiên cứu:

```text
Luật Các tổ chức tín dụng
Luật Ngân hàng Nhà nước
Quy định về tín dụng
Quy định về an toàn vốn
Quy định về tỷ lệ cấp tín dụng
Quy định về phân loại nợ
Quy định về dự phòng
Quy định về lãi suất
Quy định về bảo đảm
Quy định về hạn mức
Quy định về ngoại hối
Quy định về thanh toán
```

Tìm:

```text
Credit
Loan
Debt
InterestRate
Collateral
CreditLimit
CapitalAdequacy
Liquidity
Provision
NonPerformingLoan
CreditExposure
MonetaryExposure
```

Không được chỉ nghiên cứu:

```text
InterestRate
```

mà phải tìm transmission:

```text
InterestRate
→ Debt Cost
→ Interest Expense
→ Cash Flow
→ Profit
→ WACC
→ Valuation
```

---

# 7. TAX

Nghiên cứu tối thiểu:

```text
Thuế thu nhập doanh nghiệp
Thuế thu nhập cá nhân
Thuế giá trị gia tăng
Thuế tiêu thụ đặc biệt
Thuế xuất nhập khẩu
Quản lý thuế
Thuế tài nguyên
Các khoản thu / phí / lệ phí có tác động tài chính
```

Không lưu đơn giản:

```text
TaxRate = 20%
```

Phải tìm:

```text
TaxBase
TaxRate
TaxBracket
Threshold
Deduction
Exemption
Eligibility
TaxCredit
TaxIncentive
TaxPeriod
TaxTiming
TaxTreatment
```

và:

```text
Tax
→ Tax Expense
→ NOPAT
→ Cash Flow
→ FCFF
→ Valuation
```

---

# 8. ACCOUNTING / FINANCIAL REPORTING

Bắt buộc nghiên cứu:

```text
Luật Kế toán
Chuẩn mực kế toán liên quan
Chế độ kế toán
Quy định công bố thông tin
Quy định báo cáo tài chính
```

Mục tiêu không phải xây Accounting System.

Mục tiêu là tìm:

```text
Recognition
Measurement
Classification
Disclosure
ReportingPeriod
Asset
Liability
Equity
Revenue
Expense
Profit
CashFlow
```

và ảnh hưởng đến:

```text
FinancialStatement
FinancialRatio
CashFlow
Valuation
Risk
```

---

# 9. FOREIGN EXCHANGE / INTERNATIONAL CAPITAL

Nghiên cứu:

```text
Pháp luật ngoại hối
Đầu tư ra nước ngoài
Đầu tư nước ngoài vào Việt Nam
Chuyển vốn
Chuyển lợi nhuận
Thanh toán quốc tế
Tài khoản vốn
Tỷ giá
Quản lý ngoại tệ
```

Tìm:

```text
FXExposure
Currency
ExchangeRate
CapitalFlow
Repatriation
ForeignOwnership
ForeignInvestment
```

Transmission:

```text
FX Rule
→ FX Exposure
→ Revenue / Cost
→ FX Gain/Loss
→ Cash Flow
→ Valuation
```

---

# 10. LAND / REAL ESTATE / INFRASTRUCTURE

Bắt buộc khảo sát:

```text
Luật Đất đai
Luật Kinh doanh bất động sản
Luật Nhà ở
Luật Xây dựng
Luật PPP
Quy định về dự án
```

Tìm:

```text
LandAccess
LandCost
LandUse
ProjectApproval
DevelopmentConstraint
ConstructionCost
ProjectCapital
InfrastructureInvestment
```

Transmission:

```text
Land Policy
→ Land Cost
→ CAPEX
→ Project Cash Flow
→ IRR
→ NPV
→ Valuation
```

---

# 11. TRADE / IMPORT / EXPORT / PRICE

Nghiên cứu:

```text
Luật Thương mại
Xuất nhập khẩu
Thuế / phí / tariff
Giá
Quản lý giá
Điều kiện kinh doanh
```

Tìm:

```text
Tariff
ImportCost
ExportRestriction
PriceControl
PriceCeiling
PriceFloor
TradeConstraint
```

Transmission:

```text
Tariff
→ Cost
→ Margin
→ EBITDA
→ Cash Flow
→ Valuation
```

---

# 12. LABOR

Nghiên cứu:

```text
Bộ luật Lao động
Bảo hiểm bắt buộc
Tiền lương
Thời giờ
Trợ cấp
Nghĩa vụ của doanh nghiệp
```

Tìm:

```text
LaborCost
Wage
Benefit
Contribution
EmploymentConstraint
Severance
```

Transmission:

```text
Labor Rule
→ OPEX
→ EBITDA
→ Cash Flow
→ Valuation
```

---

# 13. ENVIRONMENT / ENERGY / INDUSTRY REGULATION

Không được bỏ qua.

Nghiên cứu:

```text
Luật Bảo vệ môi trường
Pháp luật năng lượng
Pháp luật điện
Pháp luật dầu khí
Pháp luật khoáng sản
Quy định ngành đặc thù
```

Tìm:

```text
ComplianceCost
EnvironmentalLiability
CarbonConstraint
EmissionLimit
Permit
EnergyCost
ResourceConstraint
IndustryConstraint
```

Transmission:

```text
Regulation
→ CAPEX
→ OPEX
→ Liability
→ Cash Flow
→ Risk
→ Valuation
```

---

# 14. PUBLIC INVESTMENT / PPP / GOVERNMENT SPENDING

Nghiên cứu:

```text
Luật Đầu tư công
Luật PPP
Luật Ngân sách nhà nước
Luật Đấu thầu
```

Tìm:

```text
PublicInvestment
Procurement
GovernmentContract
PPPProject
BudgetConstraint
ProjectSelection
CapitalAllocation
```

Transmission:

```text
Government Spending
→ Demand
→ Revenue
→ Industry
→ Cash Flow
→ Investment
```

---

# 15. COMPETITION / MARKET STRUCTURE

Nghiên cứu:

```text
Luật Cạnh tranh
Quy định độc quyền
Tập trung kinh tế
M&A restrictions
Market dominance
```

Tìm:

```text
MarketPower
CompetitionConstraint
MergerConstraint
MarketConcentration
PricingPower
```

Transmission:

```text
Competition Regulation
→ Market Structure
→ Pricing Power
→ Margin
→ Cash Flow
→ Valuation
```

---

# 16. PHẢI TÌM CẢ LUẬT "GIÁN TIẾP"

Không được chỉ nghiên cứu luật có chữ:

```text
Finance
Tax
Investment
Securities
Bank
```

Phải phát hiện:

```text
Indirect Financial Impact
```

Ví dụ:

```text
Environmental Law
→ Compliance CAPEX
→ Cash Flow
```

```text
Labor Law
→ Wage Cost
→ EBITDA
```

```text
Land Law
→ Project Cost
→ IRR
```

```text
Competition Law
→ Pricing Power
→ Margin
```

```text
Investment Law
→ Ownership Restriction
→ Capital Structure
```

Đây là nguyên tắc:

```text
FINANCIAL IMPACT ≠ LAW NAME
```

---

# 17. LEGAL COVERAGE MATRIX

Trước khi nghiên cứu sâu phải tạo:

| Legal Domain | Relevant | Direct Impact | Indirect Impact | Financial Area       | Research Status |
| ------------ | -------: | ------------: | --------------: | -------------------- | --------------- |
| Securities   |        ✓ |             ✓ |               ✓ | Market / Portfolio   |                 |
| Investment   |        ✓ |             ✓ |               ✓ | CAPEX / Valuation    |                 |
| Enterprise   |        ✓ |             ✓ |               ✓ | Capital / Governance |                 |
| Tax          |        ✓ |             ✓ |               ✓ | Cash Flow            |                 |
| Banking      |        ✓ |             ✓ |               ✓ | Debt / Risk          |                 |
| Accounting   |        ✓ |             ✓ |               ✓ | Statements           |                 |
| FX           |        ✓ |             ✓ |               ✓ | Currency / Cash Flow |                 |
| Land         |        ✓ |             ✓ |               ✓ | CAPEX / Valuation    |                 |
| Labor        |        ✓ |               |               ✓ | OPEX                 |                 |
| Environment  |        ✓ |               |               ✓ | CAPEX / Risk         |                 |
| Competition  |        ✓ |               |               ✓ | Margin / Valuation   |                 |
| PPP          |        ✓ |             ✓ |               ✓ | Investment           |                 |
| Trade        |        ✓ |             ✓ |               ✓ | Revenue / Cost       |                 |

Không được bỏ một nhóm lớn chỉ vì chưa thấy tác động ngay.

---

# 18. LEGAL GRAPH

Mỗi document phải được biểu diễn trong Legal Graph:

```text
LAW
 ↓
ARTICLE
 ↓
CLAUSE
 ↓
RULE
```

và:

```text
LAW
 ↓
DELEGATES
 ↓
DECREE
 ↓
IMPLEMENTATION
 ↓
CIRCULAR
```

và:

```text
DOCUMENT
 ↓
AMENDED BY
 ↓
AMENDMENT
```

và:

```text
DOCUMENT
 ↓
REPLACED BY
 ↓
NEW VERSION
```

và:

```text
DOCUMENT
 ↓
REPEALED BY
 ↓
REPEAL
```

---

# 19. POLICY / REGULATORY GRAPH

```text
Legal Source
 ↓
Policy
 ↓
Rule
 ↓
Parameter
 ↓
Condition
 ↓
Exception
 ↓
Constraint
 ↓
Applicability
```

Mỗi Rule phải trả lời:

```text
WHO
WHAT
WHEN
WHERE
CONDITION
EXCEPTION
LIMIT
```

---

# 20. TEMPORAL MODEL

Phải phân biệt:

```text
Issued
Effective
Amended
Suspended
Expired
Repealed
Replaced
```

Policy phải được resolve theo:

```text
CalculationDate
+
EffectivePeriod
+
AmendmentHistory
+
LegalPrecedence
```

Không dùng:

```text
LATEST
CURRENT
NEWEST
```

một cách mù quáng.

---

# 21. COMPUTATIONAL MODEL

Mọi rule có thể tính toán phải được biểu diễn:

```text
INPUT
→ CONDITION
→ TRANSFORMATION
→ OPERATION
→ OUTPUT
```

Có thể là:

```text
Formula
Lookup
Piecewise
Threshold
Conditional
Weighted
Aggregation
Constraint
OptimizationConstraint
StateTransition
TimeSeries
```

---

# 22. MATHEMATICAL MODEL

Phải phát hiện:

```text
SCALAR
VECTOR
MATRIX
ARRAY
TABLE
TIME_SERIES
WEIGHT_VECTOR
COVARIANCE_MATRIX
CORRELATION_MATRIX
```

Operations:

```text
Add
Subtract
Multiply
Divide
DotProduct
MatrixMultiply
Transpose
Inverse
Mean
WeightedMean
Variance
StandardDeviation
Covariance
Correlation
Regression
Discount
Compound
Normalize
Optimize
```

Không được flatten:

```text
Piecewise Function
Threshold Function
Lookup
Constraint
Optimization
```

thành một Scalar nếu bản chất không phải Scalar.

---

# 23. UNIT / DIMENSION MODEL

Phải bảo toàn:

```text
Currency
Percentage
Rate
Ratio
Multiple
Amount
Quantity
Days
Years
Weight
Probability
Threshold
Limit
```

Kiểm tra:

```text
Input Dimension
→ Operation
→ Output Dimension
```

Sai dimension:

```text
DIMENSION_ERROR
```

---

# 24. FINANCIAL MODEL

Map sang:

```text
Revenue
COGS
OPEX
EBITDA
EBIT
EBT
Tax
NOPAT
Net Income
Operating Cash Flow
CAPEX
Working Capital
Debt
Interest Expense
Equity
WACC
Cost of Debt
Cost of Equity
Terminal Value
NPV
IRR
XIRR
CAGR
Risk
Portfolio Return
Portfolio Risk
Valuation
```

Không được tạo mapping nếu không có evidence hoặc explicit modeling assumption.

---

# 25. FINANCIAL CAUSAL GRAPH

Phải xây:

```text
POLICY
 ↓
RULE
 ↓
PARAMETER
 ↓
BUSINESS DRIVER
 ↓
FINANCIAL VARIABLE
 ↓
FINANCIAL STATEMENT
 ↓
CASH FLOW
 ↓
VALUATION
 ↓
INVESTMENT DECISION
```

Ví dụ:

```text
Tax Policy
→ Tax Rate
→ Tax Expense
→ NOPAT
→ FCFF
→ DCF
→ Enterprise Value
```

---

# 26. FIRST / SECOND ORDER IMPACT

Phân loại:

```text
DIRECT
INDIRECT
SECOND_ORDER
FEEDBACK
OPTIONALITY
CONSTRAINT
```

Ví dụ:

```text
Tax ↑
→ Tax Expense ↑
→ Cash Flow ↓
→ Debt Capacity ↓
→ Financing Cost ↑
→ WACC ↑
→ Valuation ↓
```

Không chỉ lưu bước đầu tiên.

---

# 27. POLICY SHOCK

Phải mô hình hóa Policy Change:

```text
Policy State
+
Policy Change
=
Policy Shock
```

Ví dụ:

```text
Tax Rate
20% → 22%
```

thành:

```text
ΔTaxRate = +2%
```

Shock có thể là:

```text
ΔRate
ΔThreshold
ΔLimit
ΔEligibility
ΔConstraint
ΔRequirement
ΔEffectiveDate
```

---

# 28. COMPANY EXPOSURE

Phải phát hiện:

```text
Company
→ Financial Profile
→ Industry
→ Policy Exposure
```

Ví dụ:

```text
Bank
→ Interest Exposure
→ Credit Regulation Exposure
→ Capital Requirement Exposure
```

```text
Exporter
→ FX Exposure
→ Trade Exposure
→ Tariff Exposure
```

```text
Real Estate Company
→ Land Exposure
→ Credit Exposure
→ Interest Exposure
```

---

# 29. EXPOSURE VECTOR

Có thể biểu diễn:

```text
E_company =
[
TaxExposure,
InterestExposure,
FXExposure,
ImportExposure,
CAPEXExposure,
CreditExposure,
LaborExposure,
LandExposure,
EnvironmentalExposure
]
```

Policy Shock:

```text
ΔP =
[
ΔTaxRate,
ΔInterestRate,
ΔFXRule,
ΔImportCost,
ΔCAPEXConstraint,
ΔCreditLimit,
...
]
```

Linear approximation chỉ được dùng khi phù hợp:

```text
Impact ≈ E × ΔP
```

Mô hình tổng quát:

```text
Impact =
f(
Policy,
Company,
Industry,
Time,
FinancialState,
Exposure,
Constraints
)
```

Không giả định mọi quan hệ là linear.

---

# 30. PORTFOLIO IMPACT

Phải nghiên cứu:

```text
Portfolio
 ↓
Weight Vector
 ↓
Company Exposure Matrix
 ↓
Policy Shock Vector
 ↓
Company Impact
 ↓
Portfolio Impact
```

Có thể phát hiện:

```text
Policy Concentration
Policy Exposure
Sector Exposure
Regulatory Risk
Scenario Impact
Portfolio Sensitivity
```

---

# 31. VALUATION TRANSMISSION

Phải tìm transmission channels:

```text
Policy
→ Revenue
→ Margin
→ Tax
→ CAPEX
→ Working Capital
→ Debt
→ Cost of Capital
→ Terminal Value
→ NPV
```

và:

```text
Policy
→ Risk
→ Beta
→ Cost of Equity
→ WACC
→ Valuation
```

---

# 32. SCENARIO / SENSITIVITY

Phải phát hiện domain concepts cần cho:

```text
BASELINE
POLICY_CHANGE
STRESS
OPTIMISTIC
PESSIMISTIC
```

Ví dụ:

```text
Base Tax = 20%
Scenario A = 22%
Scenario B = 24%
```

Transmission:

```text
Policy Scenario
→ Financial Model
→ Cash Flow
→ Valuation
→ Portfolio Impact
```

---

# 33. DOMAIN DISCOVERY

Đây là bước quan trọng nhất.

Không:

```text
Law Name
→ Entity Name
```

Mà:

```text
Legal Concept
+
Policy Concept
+
Computational Concept
+
Mathematical Concept
+
Financial Concept
+
Causal Relationship
+
Temporal Behavior
+
Exposure
+
Constraint
+
Shock
```

→ Domain Candidate.

Candidate có thể là:

```text
ENTITY
VALUE_OBJECT
AGGREGATE_CANDIDATE
DOMAIN_SERVICE_CANDIDATE
SPECIFICATION_CANDIDATE
POLICY_CANDIDATE
CALCULATION_CANDIDATE
PROJECTION_CANDIDATE
EVENT_CANDIDATE
REFERENCE_DATA
CONSTRAINT
MATHEMATICAL_PRIMITIVE
```

---

# 34. DEEP DOMAIN CONCEPT DISCOVERY

Đặc biệt phải tìm các concept có khả năng dùng xuyên nhiều domain:

```text
Rate
Amount
Currency
Period
TimeSeries
Threshold
Limit
Weight
Exposure
Constraint
Return
Risk
Probability
Scenario
Shock
Sensitivity
Eligibility
```

và:

```text
Vector
Matrix
CovarianceMatrix
CorrelationMatrix
RegressionModel
OptimizationProblem
DiscountFactor
GrowthRate
```

Không được tạo nhiều Entity riêng nếu thực chất chúng dùng cùng một abstraction.

---

# 35. FINANCIAL / INVESTMENT DOMAIN INTEGRATION

Phải kiểm tra khả năng kết nối với:

```text
Portfolio
Security
Order
Account
Tax
Market Data
Financial Model
Cash Flow
Risk
Valuation
Analytics
Governance
```

và các mô hình:

```text
DCF
DDM
FCFF
FCFE
WACC
CAPM
NPV
IRR
XIRR
CAGR
Regression
Risk
Portfolio Optimization
MPT
Factor Models
Correlation
Covariance
```

Mục tiêu là tìm **shared underlying concepts**.

Không tạo silo:

```text
Tax Domain
Policy Domain
DCF Domain
WACC Domain
Securities Domain
```

nếu chúng có shared domain concepts.

---

# 36. EXCEL RECONCILIATION

Nếu có Excel models:

```text
Excel Formula
↔ Computational Model
↔ Financial Model
↔ Policy
↔ Legal Source
```

Trạng thái:

```text
VERIFIED
DERIVED
EXCEL_ASSUMPTION
UNRESOLVED_POLICY_ASSUMPTION
POLICY_NOT_USED
CONFLICT
UNKNOWN
```

Không sửa Excel trong STEP 1.

---

# 37. PROVENANCE

Mọi Critical Knowledge phải có:

```text
KnowledgeID
SourceDocument
Article
Clause
Evidence
EffectiveDate
ExtractionMethod
Confidence
```

Không có source:

```text
UNKNOWN
```

Không được biến UNKNOWN thành:

```text
SCALAR
GLOBAL_CONSTANT
CURRENT_POLICY
```

---

# 38. CONFLICT RESOLUTION

Khi có:

```text
Law
Decree
Circular
Amendment
Replacement
Repeal
```

phải kiểm tra:

```text
Authority
EffectiveDate
Scope
Amendment
Replacement
Repeal
Applicability
```

Không resolve được:

```text
CONFLICT_UNRESOLVED
```

---

# 39. REQUIRED REGISTRIES

Bắt buộc tạo:

### 1. Legal Registry

```text
Document
Article
Clause
Version
Amendment
Replacement
Repeal
```

### 2. Policy Registry

```text
Policy
Rule
Parameter
Condition
Exception
Constraint
Applicability
```

### 3. Computational Registry

```text
Input
Operation
Transformation
Output
Function
DataShape
Unit
Dimension
Dependency
```

### 4. Financial Registry

```text
FinancialVariable
FinancialStatement
CashFlow
ValuationVariable
RiskVariable
PortfolioVariable
```

### 5. Causal Registry

```text
Policy
→ Driver
→ Variable
→ Calculation
→ Result
```

### 6. Exposure Registry

```text
Company
Industry
Exposure
Sensitivity
```

### 7. Shock Registry

```text
PolicyState
PolicyChange
PolicyShock
FinancialShock
ValuationShock
PortfolioShock
```

### 8. Domain Candidate Registry

```text
Concept
DomainRole
Reason
Evidence
Dependencies
```

### 9. Provenance Registry

```text
Knowledge
Source
Article
Evidence
```

### 10. Conflict Registry

```text
Conflict
Documents
Rules
TemporalScope
Resolution
```

### 11. Gap Registry

```text
Gap
Why
Impact
AffectedModel
NextResearch
Status
```

---

# 40. REQUIRED MATRICES

Phải xây tối thiểu:

```text
Legal Dependency Matrix
Policy × Rule Matrix
Policy × Parameter Matrix
Policy × Computational Operation Matrix
Policy × Financial Variable Matrix
Policy Impact Matrix
Company × Policy Exposure Matrix
Industry × Policy Exposure Matrix
Portfolio × Policy Exposure Matrix
Policy Shock × Financial Impact Matrix
Concept × Domain Role Matrix
Concept × Source Matrix
```

Policy Impact Matrix phải có:

```text
Direction
Magnitude
Function
Evidence
Confidence
```

---

# 41. REQUIRED GRAPHS

Không chỉ tạo Markdown table.

Phải thiết kế graph model:

```text
LEGAL GRAPH
POLICY GRAPH
COMPUTATIONAL GRAPH
MATHEMATICAL GRAPH
FINANCIAL GRAPH
CAUSAL GRAPH
EXPOSURE GRAPH
SHOCK GRAPH
DOMAIN GRAPH
```

Tất cả phải liên kết bằng stable IDs.

Ví dụ:

```text
DOC-001
ART-001
RULE-001
POL-001
PARAM-001
COMP-001
FIN-001
EXP-001
SHOCK-001
DOM-001
```

Không dùng tên text làm identity.

---

# 42. SOURCE DOCUMENT RULE

Mỗi văn bản:

```text
ONE CANONICAL DOCUMENT
ONE DOCUMENT ID
ONE PRIMARY LOCATION
```

Không duplicate.

Không xóa Original Source.

Phải có khả năng:

```text
Financial Result
→ Calculation
→ Policy Rule
→ Article
→ Document
→ Original File
```

---

# 43. RESEARCH QUALITY LOOP

Sau mỗi Legal / Policy Group:

```text
DISCOVER
↓
IDENTIFY OFFICIAL SOURCE
↓
DOWNLOAD
↓
VERIFY
↓
PARSE
↓
LEGAL GRAPH
↓
POLICY GRAPH
↓
COMPUTATIONAL MODEL
↓
MATHEMATICAL MODEL
↓
FINANCIAL MODEL
↓
CAUSAL MODEL
↓
EXPOSURE MODEL
↓
SHOCK MODEL
↓
DOMAIN DISCOVERY
↓
REVERSE TRACE
↓
DEEP REVIEW
```

Nếu phát hiện lỗi:

```text
STOP
↓
ROOT CAUSE
↓
RESEARCH AGAIN
↓
CORRECT
↓
REBUILD AFFECTED NODES
↓
REBUILD AFFECTED EDGES
↓
RE-CHECK
↓
CONTINUE
```

Không được chỉ ghi:

```text
Need more research.
```

Phải ghi:

```text
GAP
WHY
IMPACT
AFFECTED NODES
AFFECTED CALCULATIONS
NEXT REQUIRED RESEARCH
```

---

# 44. ROOT-CAUSE RULE

Nếu Domain Candidate sai:

Không sửa tên Entity trước.

Phải trace:

```text
Domain Candidate
← Financial Concept
← Mathematical Concept
← Computational Concept
← Policy Rule
← Legal Source
```

Xác định layer gây lỗi.

Có thể lỗi ở:

```text
Legal Extraction
Policy Interpretation
Temporal Resolution
Applicability
Mathematical Interpretation
Financial Interpretation
Causal Modeling
Exposure Modeling
Domain Modeling
```

Sửa root cause thay vì patch output.

---

# 45. ANTI-OVERMODELING

Không tạo Entity cho:

```text
Article
Clause
Sentence
Parameter
Excel Cell
Policy Sentence
```

trừ khi có domain justification.

Có thể trở thành:

```text
Value Object
Attribute
Reference Data
Specification
Constraint
Calculation Input
Policy Parameter
Projection
```

Mục tiêu:

```text
FEW
DEEP
CONNECTED
REUSABLE
TRACEABLE
```

Không:

```text
MANY
SHALLOW
DUPLICATED
```

---

# 46. DOMAIN QUALITY TEST

Mỗi Domain Candidate phải được kiểm tra:

```text
1. Reusability
2. Identity
3. Invariant
4. Behavior
5. Temporal Behavior
6. Mathematical Meaning
7. Financial Meaning
8. Causal Role
9. Exposure Role
10. Provenance
11. Reverse Trace
12. Duplication
13. Boundary
14. Dependency
```

Không đủ evidence:

```text
DOMAIN_CANDIDATE_UNCERTAIN
```

---

# 47. STEP 1 / STEP 2 BOUNDARY

STEP 1 tạo:

```text
LEGAL KNOWLEDGE
POLICY KNOWLEDGE
COMPUTATIONAL KNOWLEDGE
MATHEMATICAL KNOWLEDGE
FINANCIAL KNOWLEDGE
CAUSAL KNOWLEDGE
EXPOSURE KNOWLEDGE
SHOCK KNOWLEDGE
DOMAIN CANDIDATES
```

STEP 2 mới quyết định:

```text
Entity
Value Object
Aggregate
Aggregate Boundary
Domain Service
Specification
Policy
Calculation
Projection
Event
Repository
Application Service
Bounded Context
```

STEP 1 KHÔNG được tự ý hoàn thiện DDD architecture.

Nhưng STEP 1 phải cung cấp đủ evidence để STEP 2 **không phải đoán**.

---

# 48. CRITICAL RULES

```text
RULE 1
UNKNOWN > WRONG

RULE 2
Official Source > Secondary Source

RULE 3
Original Document > Search Snippet

RULE 4
Financial Domain ≠ Tax Domain

RULE 5
Law Name ≠ Financial Impact

RULE 6
Direct Impact ≠ Total Impact

RULE 7
Policy must be time-aware

RULE 8
Applicability must be explicit

RULE 9
Do not flatten mathematical semantics

RULE 10
Do not hard-code policy constants

RULE 11
Do not invent financial formulas

RULE 12
Do not create Entity from noun frequency

RULE 13
Do not create Entity from Law name

RULE 14
Do not use LATEST as temporal semantics

RULE 15
Every critical concept must have provenance

RULE 16
Every important result must support reverse trace

RULE 17
Conflict must remain explicit until resolved

RULE 18
Indirect / second-order impact must be preserved

RULE 19
Policy change must be modeled as a potential shock

RULE 20
Shared concepts must be identified across domains

RULE 21
Do not duplicate the same concept under different names

RULE 22
Root cause > patch

RULE 23
Step 1 creates evidence and candidates

RULE 24
Step 2 creates final DDD architecture
```

---

# 49. FINAL QUALITY MATRIX

STEP 1 chỉ được đánh giá hoàn chỉnh khi kiểm tra được:

| Dimension               | Required |
| ----------------------- | -------: |
| Legal Coverage          |        ✓ |
| Official Source         |        ✓ |
| Original Document       |        ✓ |
| Legal Version           |        ✓ |
| Article / Clause        |        ✓ |
| Policy                  |        ✓ |
| Rule                    |        ✓ |
| Parameter               |        ✓ |
| Applicability           |        ✓ |
| Temporal Semantics      |        ✓ |
| Computational Semantics |        ✓ |
| Mathematical Semantics  |        ✓ |
| Unit / Dimension        |        ✓ |
| Financial Semantics     |        ✓ |
| Causal Relationship     |        ✓ |
| First-order Impact      |        ✓ |
| Second-order Impact     |        ✓ |
| Exposure                |        ✓ |
| Policy Shock            |        ✓ |
| Scenario                |        ✓ |
| Valuation Transmission  |        ✓ |
| Portfolio Transmission  |        ✓ |
| Domain Candidate        |        ✓ |
| Provenance              |        ✓ |
| Reverse Trace           |        ✓ |
| Conflict Handling       |        ✓ |
| Gap Registry            |        ✓ |

---

# 50. FINAL VERDICT

## SOUND

Khi:

```text
Legal Source
→ Legal Graph
→ Policy Graph
→ Computational Graph
→ Mathematical Model
→ Financial Model
→ Causal Model
→ Exposure Model
→ Shock Model
→ Domain Candidates
```

được xây dựng đầy đủ, có provenance và reverse trace.

## SOUND WITH EXPLICIT GAPS

Khi còn thiếu dữ liệu nhưng mỗi gap có:

```text
GAP
WHY
IMPACT
AFFECTED MODEL
NEXT RESEARCH
```

và không có silent assumption.

## FUNDAMENTALLY UNSOUND

Nếu:

```text
Legal Source
```

bị mất;

hoặc:

```text
Policy → Financial Impact
```

được tạo bằng suy đoán;

hoặc:

```text
UNKNOWN → assumed constant
```

hoặc:

```text
Law → Entity
```

mà không có domain justification;

hoặc không thể:

```text
Financial Result
→ Calculation
→ Policy
→ Article
→ Legal Source
```

---

# 51. FINAL DELIVERABLE

Sau toàn bộ STEP 1 phải tạo được một **Financial Regulatory Computational Knowledge Model** có khả năng biểu diễn:

```text
WHAT IS THE LAW?
        ↓
WHAT RULE DOES IT CREATE?
        ↓
WHO DOES IT APPLY TO?
        ↓
WHEN IS IT VALID?
        ↓
WHAT PARAMETER / CONSTRAINT DOES IT CREATE?
        ↓
WHAT MATHEMATICAL STRUCTURE DOES IT HAVE?
        ↓
WHAT FINANCIAL VARIABLE DOES IT AFFECT?
        ↓
THROUGH WHICH TRANSMISSION CHANNEL?
        ↓
WHAT COMPANY / INDUSTRY IS EXPOSED?
        ↓
WHAT HAPPENS IF THE POLICY CHANGES?
        ↓
WHAT HAPPENS TO CASH FLOW?
        ↓
WHAT HAPPENS TO RISK?
        ↓
WHAT HAPPENS TO VALUATION?
        ↓
WHAT HAPPENS TO PORTFOLIO?
        ↓
WHAT DOMAIN CONCEPTS ARE REQUIRED?
        ↓
WHAT SHOULD STEP 2 MODEL?
```

---

# 52. FINAL PRINCIPLE

Mục tiêu cuối cùng KHÔNG phải:

> Agent đọc được rất nhiều luật.

Cũng không phải:

> Agent tạo được rất nhiều Policy Entity.

Mà phải đạt được:

> **Agent có thể xây dựng một mô hình có khả năng giải thích và tính toán đường truyền từ một thay đổi trong hệ thống pháp luật Việt Nam đến thay đổi trong hành vi kinh tế, financial state, cash flow, risk, valuation và portfolio; đồng thời chứng minh từng bước của mô hình bằng nguồn pháp lý và computational evidence.**

Kiến trúc mục tiêu:

```text
                         VIETNAM
                       LEGAL SYSTEM
                            │
                            ▼
                     ┌─────────────┐
                     │ LEGAL GRAPH │
                     └──────┬──────┘
                            │
                            ▼
                    ┌──────────────┐
                    │ POLICY GRAPH │
                    └──────┬───────┘
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
        TEMPORAL       APPLICABILITY   CONSTRAINT
           MODEL           MODEL         MODEL
              └────────────┼────────────┘
                           ▼
                 COMPUTATIONAL MODEL
                           │
                  ┌────────┴────────┐
                  ▼                 ▼
             MATHEMATICS       FINANCIAL
               MODEL            SEMANTICS
                  └────────┬────────┘
                           ▼
                    CAUSAL MODEL
                           │
             ┌─────────────┼─────────────┐
             ▼             ▼             ▼
          COMPANY       INDUSTRY      MARKET
             │             │             │
             └─────────────┼─────────────┘
                           ▼
                    EXPOSURE MODEL
                           │
                           ▼
                     POLICY SHOCK
                           │
             ┌─────────────┼─────────────┐
             ▼             ▼             ▼
         CASH FLOW       RISK        VALUATION
             │             │             │
             └─────────────┼─────────────┘
                           ▼
                       PORTFOLIO
                           │
                           ▼
                  DOMAIN DISCOVERY
                           │
                           ▼
                    STEP 2 — DDD
```

**Đây mới là mục tiêu của STEP 1: không biến pháp luật thành một đống Entity, mà biến hệ thống pháp luật thành một nguồn computational knowledge có thể truyền dẫn vào Financial & Investment Domain.**
