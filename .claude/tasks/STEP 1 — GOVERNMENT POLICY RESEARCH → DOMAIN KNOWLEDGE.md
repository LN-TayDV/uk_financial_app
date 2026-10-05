# STEP 1 — VIETNAM LEGAL → FINANCIAL REGULATORY COMPUTATIONAL DOMAIN MODEL

## 0. MỤC TIÊU TỐI CAO

Xây dựng nền tảng nghiên cứu để STEP 2 có thể thiết kế một **Financial / Investment Domain Model sâu, đúng bản chất, có khả năng mô hình hóa tác động của thay đổi pháp luật và chính sách Việt Nam lên doanh nghiệp, thị trường, dòng tiền, vốn, rủi ro, định giá và danh mục đầu tư.**

Đây KHÔNG phải nhiệm vụ:

* đọc và tóm tắt luật;
* xây một Legal Database đơn thuần;
* xây một Policy Database đơn thuần;
* liệt kê Điều/Khoản;
* tạo Entity theo tên luật;
* chỉ nghiên cứu Tax;
* chỉ tìm các policy có công thức;
* tạo thật nhiều Markdown;
* tạo DDD architecture hoàn chỉnh ở STEP 1.

Mục tiêu là xây dựng một **Financial Regulatory Computational Model** có khả năng biểu diễn:

```text
LEGAL SYSTEM
    ↓
LEGAL STRUCTURE
    ↓
LEGAL DEPENDENCY GRAPH
    ↓
REGULATORY / POLICY GRAPH
    ↓
RULE / CONDITION / EXCEPTION / CONSTRAINT
    ↓
TEMPORAL MODEL
    ↓
APPLICABILITY MODEL
    ↓
COMPUTATIONAL MODEL
    ↓
MATHEMATICAL MODEL
    ↓
FINANCIAL SEMANTICS
    ↓
CAUSAL / TRANSMISSION MODEL
    ↓
COMPANY / INDUSTRY / MARKET EXPOSURE
    ↓
POLICY CHANGE / SHOCK
    ↓
SCENARIO / SENSITIVITY
    ↓
CASH FLOW / CAPITAL / RISK / VALUATION
    ↓
PORTFOLIO IMPACT
    ↓
DOMAIN CONCEPT DISCOVERY
    ↓
STEP 2 — DDD DOMAIN DESIGN
```

### Câu hỏi tối cao

Hệ thống phải trả lời được:

> Nếu một quy định pháp luật hoặc chính sách của Việt Nam thay đổi, **thay đổi đó truyền qua những rule, constraint, business driver, financial variable, calculation, exposure và causal relationship nào để cuối cùng ảnh hưởng đến doanh nghiệp, ngành, định giá, rủi ro và portfolio?**

Và phải có khả năng reverse:

```text
Portfolio Impact
→ Company Impact
→ Financial Variable
→ Causal Chain
→ Policy Rule
→ Legal Article
→ Legal Document
→ Original Source
```

---

# 1. KIẾN TRÚC MỤC TIÊU

Không xây các hệ thống rời rạc.

Phải nghiên cứu chúng như **một connected model**:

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
        TEMPORAL     APPLICABILITY  CONSTRAINT
          MODEL          MODEL         MODEL
             └────────────┼────────────┘
                          ▼
                 COMPUTATIONAL MODEL
                          │
                  ┌───────┴───────┐
                  ▼               ▼
             MATHEMATICAL     FINANCIAL
                MODEL          SEMANTICS
                  └───────┬───────┘
                          ▼
                    CAUSAL MODEL
                          │
             ┌────────────┼────────────┐
             ▼            ▼            ▼
          COMPANY       INDUSTRY      MARKET
             │            │            │
             └────────────┼────────────┘
                          ▼
                    EXPOSURE MODEL
                          │
                          ▼
                     POLICY SHOCK
                          │
             ┌────────────┼────────────┐
             ▼            ▼            ▼
         CASH FLOW       RISK       VALUATION
             │            │            │
             └────────────┼────────────┘
                          ▼
                       PORTFOLIO
                          │
                          ▼
                  DOMAIN DISCOVERY
                          │
                          ▼
                    STEP 2 — DDD
```

Đây là **một mô hình liên thông**, không phải 10 database độc lập.

---

# 2. NGUYÊN TẮC NGHIÊN CỨU

## 2.1 UNKNOWN > WRONG

Nếu chưa đủ evidence:

```text
UNKNOWN
```

tốt hơn:

```text
WRONG
```

Không được biến:

```text
UNKNOWN
→ SCALAR
→ GLOBAL CONSTANT
→ CURRENT POLICY
```

---

## 2.2 SOURCE OF TRUTH

Ưu tiên:

```text
P0 — Luật / văn bản pháp luật chính thức
P1 — Nghị định
P1 — Thông tư
P1 — Văn bản sửa đổi / bổ sung / thay thế
P2 — Cơ quan nhà nước / cơ quan ban hành
P3 — Tài liệu giải thích chính thức
P4 — Nguồn thứ cấp
```

Nguồn thứ cấp chỉ được dùng để:

```text
DISCOVER
CROSS-CHECK
IDENTIFY POSSIBLE DOCUMENTS
```

Critical knowledge phải được verify bằng nguồn chính thức.

Không coi:

* search snippet;
* blog;
* báo chí;
* website tư vấn;
* AI summary;
* forum

là source of truth nếu chưa truy ngược được về văn bản gốc.

---

# 3. BẮT BUỘC GIỮ ORIGINAL SOURCE

Phải thực hiện:

```text
SEARCH
→ IDENTIFY OFFICIAL DOCUMENT
→ DOWNLOAD ORIGINAL
→ STORE CANONICAL FILE
→ HASH
→ PARSE
→ EXTRACT
→ MODEL
```

Không được:

```text
Search
→ đọc snippet
→ summary
→ tạo Policy
```

Mỗi văn bản:

```text
ONE DOCUMENT ID
ONE CANONICAL FILE
ONE PRIMARY LOCATION
ONE PROVENANCE
```

Không duplicate source.

Không xóa original.

Mọi critical result phải reverse trace được:

```text
Financial / Portfolio Result
→ Calculation
→ Policy Rule
→ Article / Clause
→ Legal Document
→ Original File
```

---

# 4. LEGAL COVERAGE — PHẢI NGHIÊN CỨU TOÀN DIỆN

Không xác định phạm vi bằng tên luật.

Nguyên tắc:

```text
LAW NAME ≠ FINANCIAL IMPACT
```

Một luật không có chữ Finance vẫn có thể ảnh hưởng mạnh đến:

```text
Revenue
Cost
CAPEX
OPEX
Cash Flow
Debt
Capital
Risk
Valuation
Portfolio
```

## 4.1 Corporate / Business

Khảo sát:

* Luật Doanh nghiệp;
* Luật Đầu tư;
* pháp luật về sở hữu;
* quản trị doanh nghiệp;
* M&A;
* cổ phần;
* vốn góp;
* cổ tức;
* phá sản;
* kiểm soát doanh nghiệp.

Tìm:

```text
Ownership
Capital
Equity
Share
CapitalContribution
Control
Governance
Dividend
M&A
Insolvency
```

---

# 5. SECURITIES / CAPITAL MARKETS

Đây là nhóm CORE của Investment Domain.

Phải nghiên cứu:

* Luật Chứng khoán;
* văn bản hướng dẫn;
* phát hành;
* niêm yết;
* giao dịch;
* công bố thông tin;
* công ty đại chúng;
* nhà đầu tư;
* quỹ đầu tư;
* công ty chứng khoán;
* quản lý danh mục;
* trái phiếu;
* trái phiếu doanh nghiệp;
* phái sinh;
* lưu ký;
* thanh toán;
* thị trường chứng khoán.

Tìm các concept:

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
OwnershipLimit
TradingRestriction
MarketConstraint
```

Đặc biệt phải nghiên cứu các quy định có thể tác động:

```text
Investor Eligibility
Foreign Ownership
Ownership Limit
Trading Restriction
Disclosure Requirement
Listing Requirement
Issuance Requirement
Margin / Collateral
Settlement
Fund Constraint
Portfolio Constraint
```

---

# 6. INVESTMENT

Nghiên cứu:

* Luật Đầu tư;
* đầu tư trong nước;
* đầu tư nước ngoài;
* ngành nghề kinh doanh có điều kiện;
* hạn chế tiếp cận thị trường;
* ưu đãi đầu tư;
* điều kiện dự án;
* giấy phép;
* điều kiện vốn;
* điều kiện sở hữu;
* địa bàn ưu đãi;
* ngành nghề ưu đãi.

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

# 7. BANKING / CREDIT / MONETARY

Nghiên cứu:

* Luật Các tổ chức tín dụng;
* Luật Ngân hàng Nhà nước;
* tín dụng;
* lãi suất;
* an toàn vốn;
* hạn mức;
* phân loại nợ;
* dự phòng;
* tài sản bảo đảm;
* thanh khoản;
* ngoại hối;
* thanh toán.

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

Phải mô hình hóa transmission:

```text
Interest Rate
→ Debt Cost
→ Interest Expense
→ Cash Flow
→ Profit
→ Debt Capacity
→ WACC
→ Valuation
```

---

# 8. TAX

Nghiên cứu tối thiểu:

* Thuế thu nhập doanh nghiệp;
* Thuế thu nhập cá nhân;
* VAT;
* thuế tiêu thụ đặc biệt;
* thuế xuất nhập khẩu;
* quản lý thuế;
* thuế tài nguyên;
* phí / lệ phí và nghĩa vụ tài chính liên quan.

Không lưu:

```text
TaxRate = 20%
```

một cách đơn giản.

Phải xác định:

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

Transmission:

```text
Tax Rule
→ Tax Base
→ Tax Expense
→ NOPAT
→ Cash Flow
→ FCFF
→ Valuation
```

---

# 9. ACCOUNTING / FINANCIAL REPORTING

Khảo sát:

* Luật Kế toán;
* chuẩn mực kế toán liên quan;
* chế độ kế toán;
* báo cáo tài chính;
* công bố thông tin;
* measurement;
* recognition;
* classification.

Tìm:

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

Mục tiêu là hiểu tác động đến:

```text
Financial Statement
→ Financial Ratio
→ Cash Flow
→ Valuation
→ Risk
```

Không biến STEP 1 thành Accounting System.

---

# 10. FOREIGN EXCHANGE / INTERNATIONAL CAPITAL

Nghiên cứu:

* pháp luật ngoại hối;
* đầu tư nước ngoài;
* đầu tư ra nước ngoài;
* chuyển vốn;
* chuyển lợi nhuận;
* thanh toán quốc tế;
* tài khoản vốn;
* tỷ giá;
* quản lý ngoại tệ.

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

# 11. LAND / REAL ESTATE / INFRASTRUCTURE

Khảo sát:

* Luật Đất đai;
* Luật Kinh doanh bất động sản;
* Luật Nhà ở;
* Luật Xây dựng;
* PPP;
* quy định dự án;
* quy hoạch;
* phê duyệt dự án.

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
Land Rule
→ Land Cost
→ CAPEX
→ Project Cash Flow
→ IRR
→ NPV
→ Valuation
```

---

# 12. TRADE / IMPORT / EXPORT / PRICE

Khảo sát:

* thương mại;
* xuất nhập khẩu;
* tariff;
* giá;
* quản lý giá;
* điều kiện kinh doanh.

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

# 13. LABOR

Khảo sát:

* Bộ luật Lao động;
* tiền lương;
* bảo hiểm;
* trợ cấp;
* nghĩa vụ doanh nghiệp;
* điều kiện lao động.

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

# 14. ENVIRONMENT / ENERGY / INDUSTRY

Khảo sát:

* môi trường;
* năng lượng;
* điện;
* dầu khí;
* khoáng sản;
* quy định ngành đặc thù.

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

# 15. PUBLIC INVESTMENT / PPP / PROCUREMENT

Khảo sát:

* đầu tư công;
* PPP;
* ngân sách;
* đấu thầu;
* hợp đồng Chính phủ.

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

# 16. COMPETITION / MARKET STRUCTURE

Khảo sát:

* cạnh tranh;
* tập trung kinh tế;
* độc quyền;
* M&A;
* market dominance.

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
Competition Rule
→ Market Structure
→ Pricing Power
→ Margin
→ Cash Flow
→ Valuation
```

---

# 17. INDIRECT FINANCIAL IMPACT

Không được bỏ qua các luật không có vẻ là luật tài chính.

Phải chủ động tìm:

```text
INDIRECT FINANCIAL IMPACT
```

Ví dụ:

```text
Land Law
→ Land Cost
→ CAPEX
→ Project IRR
→ Valuation
```

```text
Labor Law
→ Wage
→ OPEX
→ EBITDA
→ Cash Flow
```

```text
Environmental Law
→ Compliance CAPEX
→ Liability
→ Risk
→ Valuation
```

```text
Competition Law
→ Pricing Power
→ Margin
→ Cash Flow
```

```text
Investment Law
→ Ownership Restriction
→ Capital Allocation
→ Portfolio Constraint
```

---

# 18. LEGAL GRAPH

Không lưu pháp luật chỉ dưới dạng text.

Phải tạo graph:

```text
DOCUMENT
→ ARTICLE
→ CLAUSE
→ LEGAL RULE
```

và:

```text
LAW
→ DELEGATES_TO
→ DECREE
→ IMPLEMENTED_BY
→ CIRCULAR
```

và:

```text
DOCUMENT
→ AMENDED_BY
→ AMENDMENT
```

```text
DOCUMENT
→ REPLACED_BY
→ NEW_VERSION
```

```text
DOCUMENT
→ REPEALED_BY
→ REPEAL
```

Mọi node phải có stable ID.

Ví dụ:

```text
DOC-001
ART-001
CLAUSE-001
```

Không dùng tên text làm identity.

---

# 19. REGULATORY / POLICY GRAPH

Từ Legal Graph xây:

```text
LEGAL SOURCE
→ POLICY
→ RULE
→ PARAMETER
→ CONDITION
→ EXCEPTION
→ CONSTRAINT
→ APPLICABILITY
```

Mỗi rule phải trả lời:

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

Phải mô hình hóa:

```text
Issued
Effective
Amended
Suspended
Expired
Repealed
Replaced
```

Policy resolution phải dựa trên:

```text
CalculationDate
+
EffectivePeriod
+
AmendmentHistory
+
LegalPrecedence
+
Applicability
```

Không dùng:

```text
LATEST
CURRENT
NEWEST
```

một cách mù quáng.

Một policy có thể có:

```text
Version A
Version B
Version C
```

và mỗi version có tác động tài chính khác nhau.

---

# 21. APPLICABILITY MODEL

Không biến policy có điều kiện thành Global Constant.

Phải mô hình hóa:

```text
Entity
Industry
Location
Revenue
Ownership
Transaction
Asset
Period
Eligibility
TaxStatus
InvestmentType
CompanyType
InvestorType
```

Ví dụ:

```text
Policy Rule
→ Applicable To
→ Condition
→ Threshold
→ Exclusion
→ Exception
```

---

# 22. COMPUTATIONAL MODEL

Mọi rule có khả năng tính toán hoặc ảnh hưởng đến calculation phải được biểu diễn:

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

Không tự tạo formula chỉ vì “có vẻ hợp lý”.

Nếu formula là modeling assumption:

```text
EXPLICIT_ASSUMPTION
```

Nếu chưa biết:

```text
UNKNOWN
```

---

# 23. MATHEMATICAL MODEL

Phải phát hiện data shape:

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

Và operations:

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

Đặc biệt phải bảo toàn:

```text
Piecewise Function
Threshold Function
Lookup
Constraint
Optimization Problem
State Transition
```

Không được flatten thành Scalar nếu bản chất không phải Scalar.

---

# 24. UNIT / DIMENSION MODEL

Bảo toàn:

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

Phải kiểm tra:

```text
Input Dimension
→ Operation
→ Output Dimension
```

Nếu sai:

```text
DIMENSION_ERROR
```

---

# 25. FINANCIAL SEMANTICS

Map regulatory impact vào:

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

Không được tạo mapping nếu:

```text
NO EVIDENCE
```

hoặc chưa đánh dấu rõ:

```text
MODELING ASSUMPTION
```

---

# 26. FINANCIAL CAUSAL / TRANSMISSION GRAPH

Đây là phần CORE nhất.

Phải xây:

```text
POLICY
↓
RULE
↓
PARAMETER / CONSTRAINT
↓
BUSINESS DRIVER
↓
FINANCIAL VARIABLE
↓
FINANCIAL STATEMENT
↓
CASH FLOW / CAPITAL
↓
RISK
↓
VALUATION
↓
INVESTMENT DECISION
↓
PORTFOLIO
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
→ Equity Value
→ Portfolio Weight / Return
```

Ví dụ khác:

```text
Interest Regulation
→ Interest Rate
→ Debt Cost
→ Interest Expense
→ Cash Flow
→ Default Risk
→ Cost of Debt
→ WACC
→ Valuation
```

---

# 27. FIRST / SECOND / HIGHER-ORDER IMPACT

Không dừng ở direct impact.

Phải phân loại:

```text
DIRECT
INDIRECT
SECOND_ORDER
THIRD_ORDER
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
→ Portfolio Value ↓
```

Đây chính là nơi tạo ra giá trị của graph.

---

# 28. POLICY SHOCK MODEL

Phải mô hình hóa thay đổi chính sách:

```text
POLICY STATE
+
POLICY CHANGE
=
POLICY SHOCK
```

Ví dụ:

```text
Tax Rate
20% → 22%
```

tạo:

```text
ΔTaxRate = +2 percentage points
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
ΔOwnershipLimit
ΔCapitalRequirement
ΔTaxTreatment
```

Không giả định mọi shock có quan hệ tuyến tính.

---

# 29. COMPANY EXPOSURE MODEL

Phải xây:

```text
Company
→ Financial Profile
→ Industry
→ Regulatory Exposure
```

Ví dụ:

```text
Bank
→ Interest Exposure
→ Credit Regulation Exposure
→ Capital Requirement Exposure
→ Liquidity Exposure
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
→ Interest Exposure
→ Credit Exposure
→ Project Approval Exposure
```

---

# 30. EXPOSURE VECTOR / MATRIX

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

Policy shock:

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

Linear approximation:

```text
Impact ≈ E × ΔP
```

CHỈ sử dụng khi evidence/model cho phép.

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

Không mặc định mọi quan hệ là linear.

---

# 31. PORTFOLIO IMPACT GRAPH

Đây là một deliverable bắt buộc.

Phải mô hình hóa:

```text
PORTFOLIO
↓
WEIGHT VECTOR
↓
COMPANY EXPOSURE MATRIX
↓
POLICY SHOCK VECTOR
↓
COMPANY IMPACT
↓
PORTFOLIO IMPACT
```

Phải có khả năng phát hiện:

```text
Policy Concentration
Regulatory Exposure
Sector Exposure
Policy Sensitivity
Scenario Impact
Regulatory Risk
Portfolio Vulnerability
Portfolio Diversification
```

Ví dụ:

```text
Portfolio
├── Bank A
├── Real Estate B
├── Exporter C
└── Energy D
```

Một policy shock:

```text
Interest Rate ↑
```

có thể tạo:

```text
Bank A       → positive / negative
Real Estate B → negative
Exporter C   → mixed
Energy D     → mixed
```

Sau đó:

```text
Company Impact
→ Weighted Portfolio Impact
```

---

# 32. VALUATION TRANSMISSION

Phải phát hiện các transmission channel:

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

và:

```text
Policy
→ Constraint
→ Investment Opportunity Set
→ Capital Allocation
→ Portfolio
```

---

# 33. SCENARIO / SENSITIVITY MODEL

Phải hỗ trợ:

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
→ Risk
→ Valuation
→ Portfolio Impact
```

Scenario phải là một phần của model, không chỉ là bảng Excel.

---

# 34. MARKET / INDUSTRY TRANSMISSION

Không chỉ:

```text
Policy → Company
```

Phải nghiên cứu:

```text
Policy
→ Industry Structure
→ Supply / Demand
→ Price
→ Margin
→ Capital Requirement
→ Investment
→ Company
```

Ví dụ:

```text
Environmental Regulation
→ Industry Compliance Requirement
→ Industry CAPEX
→ Cost Curve
→ Margin
→ Company Valuation
```

Do đó graph phải hỗ trợ:

```text
Government
→ Market
→ Industry
→ Company
→ Portfolio
```

---

# 35. DOMAIN DISCOVERY

Đây là bước quan trọng nhất.

KHÔNG:

```text
Law Name
→ Entity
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
Applicability
+
Exposure
+
Constraint
+
Shock
+
Scenario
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

# 36. SHARED DOMAIN CONCEPT DISCOVERY

Phải chủ động tìm concept dùng xuyên nhiều domain.

Ví dụ:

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
TaxRate
InterestRate
FXRate
DiscountRate
```

đều trở thành những abstraction hoàn toàn riêng nếu chúng có underlying mathematical/domain semantics có thể dùng chung.

Nhưng cũng không được ép chúng thành cùng một concept nếu domain meaning khác nhau.

Phải xác định:

```text
SHARED
SPECIALIZED
COMPOSED
```

dựa trên evidence.

---

# 37. FINANCIAL / INVESTMENT DOMAIN INTEGRATION

Phải kiểm tra graph có thể kết nối với:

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

và:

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
MPT
Factor Models
Correlation
Covariance
Optimization
```

Mục tiêu không phải tạo:

```text
Tax Domain
Policy Domain
DCF Domain
WACC Domain
Securities Domain
```

thành những silo độc lập.

Phải tìm **shared underlying concepts + relationships**.

---

# 38. EXCEL RECONCILIATION

Nếu Excel models tồn tại:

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

Mục tiêu là xác định:

```text
Excel đang giả định gì?
Policy chính thức nói gì?
Computational model nói gì?
Chúng khớp hay không?
```

---

# 39. PROVENANCE

Mọi critical node/edge phải có:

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

Quan trọng hơn:

**EDGE cũng phải có provenance nếu edge là một claim.**

Ví dụ:

```text
Policy → TaxExpense
```

không chỉ cần source cho Policy.

Phải biết:

```text
WHY DOES THIS EDGE EXIST?
WHAT EVIDENCE SUPPORTS IT?
IS IT LEGAL?
IS IT COMPUTATIONAL?
IS IT FINANCIAL?
IS IT AN ASSUMPTION?
```

Phân biệt:

```text
LEGAL_FACT
DERIVED_RELATION
MODEL_ASSUMPTION
EMPIRICAL_RELATION
UNKNOWN
```

---

# 40. CONFLICT MODEL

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
Applicability
Amendment
Replacement
Repeal
```

Không resolve được:

```text
CONFLICT_UNRESOLVED
```

Không chọn đại một version.

---

# 41. REQUIRED GRAPH TYPES

Phải xây một graph architecture thống nhất gồm tối thiểu:

```text
1. LEGAL GRAPH
2. POLICY GRAPH
3. TEMPORAL GRAPH
4. APPLICABILITY GRAPH
5. COMPUTATIONAL GRAPH
6. MATHEMATICAL GRAPH
7. FINANCIAL GRAPH
8. CAUSAL GRAPH
9. EXPOSURE GRAPH
10. SHOCK GRAPH
11. SCENARIO GRAPH
12. PORTFOLIO GRAPH
13. DOMAIN GRAPH
```

Không nhất thiết tạo 13 database.

Tốt hơn là một **Unified Knowledge Graph** với các node/edge type khác nhau.

---

# 42. UNIFIED KNOWLEDGE GRAPH

Thiết kế conceptual model:

```text
NODE TYPES
──────────

LegalDocument
LegalArticle
LegalClause
LegalVersion

Policy
Rule
Parameter
Condition
Exception
Constraint

Company
Industry
Market
Security
Portfolio

FinancialVariable
FinancialStatement
CashFlowVariable
RiskVariable
ValuationVariable

MathematicalObject
MathematicalOperation

Exposure
Shock
Scenario
Calculation
Projection
DomainConcept
```

EDGE TYPES:

```text
AMENDS
REPLACES
REPEALS
DELEGATES
IMPLEMENTS

CONTAINS
DEFINES
APPLIES_TO
CONSTRAINS
REQUIRES
EXEMPTS

DEPENDS_ON
CALCULATES
TRANSFORMS_TO
AFFECTS
DRIVES
INCREASES
DECREASES

EXPOSES
SENSITIVE_TO
SHOCKS
PROPAGATES_TO

VALUES
WEIGHS
CONSTRAINS_PORTFOLIO

CANDIDATE_FOR
DERIVED_FROM
SUPPORTED_BY
```

Không được coi danh sách này là final schema.

Phải nghiên cứu để xác định graph primitives thực sự cần thiết.

---

# 43. NODE / EDGE IDENTITY

Mọi node phải có stable ID.

Ví dụ:

```text
DOC-001
ART-001
RULE-001
POL-001
PARAM-001
COMP-001
MATH-001
FIN-001
CAUSE-001
EXP-001
SHOCK-001
SCEN-001
DOM-001
```

Không dùng display name làm identity.

Một concept có nhiều tên pháp lý / tài chính vẫn phải xác định:

```text
SAME_CONCEPT
SPECIALIZATION
ALIAS
RELATED_CONCEPT
```

---

# 44. REQUIRED REGISTRIES

Tối thiểu:

### Legal Registry

```text
Document
Article
Clause
Version
Amendment
Replacement
Repeal
```

### Policy Registry

```text
Policy
Rule
Parameter
Condition
Exception
Constraint
Applicability
```

### Computational Registry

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

### Financial Registry

```text
FinancialVariable
FinancialStatement
CashFlow
ValuationVariable
RiskVariable
PortfolioVariable
```

### Causal Registry

```text
Driver
Cause
Effect
Transmission
```

### Exposure Registry

```text
Company
Industry
Exposure
Sensitivity
```

### Shock Registry

```text
PolicyState
PolicyChange
PolicyShock
FinancialShock
ValuationShock
PortfolioShock
```

### Scenario Registry

```text
Baseline
Scenario
Assumption
Shock
Outcome
```

### Domain Candidate Registry

```text
Concept
DomainRole
Reason
Evidence
Dependencies
```

### Provenance Registry

```text
Knowledge
Source
Evidence
Confidence
```

### Conflict Registry

```text
Conflict
Documents
Rules
TemporalScope
Resolution
```

### Gap Registry

```text
Gap
Why
Impact
AffectedNodes
AffectedCalculations
NextResearch
Status
```

---

# 45. REQUIRED MATRICES

Tối thiểu:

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
Policy Shock × Valuation Impact Matrix
Policy Shock × Portfolio Impact Matrix
Concept × Domain Role Matrix
Concept × Source Matrix
```

Policy Impact phải có:

```text
Direction
Mechanism
Magnitude
Evidence
Confidence
Order
```

---

# 46. RESEARCH PROCESS

Mỗi Legal / Policy Group phải chạy:

```text
DISCOVER
↓
IDENTIFY OFFICIAL SOURCE
↓
DOWNLOAD ORIGINAL
↓
VERIFY
↓
PARSE
↓
LEGAL GRAPH
↓
POLICY GRAPH
↓
TEMPORAL MODEL
↓
APPLICABILITY MODEL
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
SCENARIO MODEL
↓
PORTFOLIO TRANSMISSION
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
CORRECT SOURCE / MODEL
↓
REBUILD AFFECTED NODES
↓
REBUILD AFFECTED EDGES
↓
RE-CHECK DOWNSTREAM IMPACT
↓
CONTINUE
```

Không được patch output mà không sửa root cause.

---

# 47. ROOT-CAUSE DEBUGGING

Nếu Domain Candidate sai:

Không sửa tên Entity ngay.

Trace ngược:

```text
Domain Candidate
← Financial Concept
← Mathematical Concept
← Computational Concept
← Policy Rule
← Legal Source
```

Tìm layer gây lỗi:

```text
Legal Extraction
Policy Interpretation
Temporal Resolution
Applicability
Mathematical Interpretation
Financial Interpretation
Causal Modeling
Exposure Modeling
Shock Modeling
Domain Modeling
```

Sửa root cause.

Sau đó phải rebuild toàn bộ affected graph downstream.

---

# 48. ANTI-OVERMODELING

Không tạo Entity chỉ vì xuất hiện một noun.

Không tự tạo Entity cho:

```text
Article
Clause
Sentence
Parameter
Excel Cell
Policy Sentence
```

trừ khi có domain justification.

Có thể là:

```text
Value Object
Reference Data
Specification
Constraint
Calculation Input
Projection
Policy Parameter
```

Mục tiêu:

```text
FEW
DEEP
CONNECTED
REUSABLE
TRACEABLE
```

---

# 49. DOMAIN QUALITY TEST

Mỗi Domain Candidate phải kiểm tra:

```text
Identity
Boundary
Reusability
Invariant
Behavior
Temporal Behavior
Mathematical Meaning
Financial Meaning
Causal Role
Exposure Role
Dependencies
Provenance
Reverse Trace
Duplication
```

Nếu chưa đủ:

```text
DOMAIN_CANDIDATE_UNCERTAIN
```

---

# 50. STEP 1 / STEP 2 BOUNDARY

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
SCENARIO KNOWLEDGE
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

STEP 1 KHÔNG tự hoàn thiện DDD architecture.

Nhưng STEP 1 phải cung cấp đủ evidence để STEP 2 không phải đoán.

---

# 51. CRITICAL RULES

```text
RULE 1
UNKNOWN > WRONG

RULE 2
Official Source > Secondary Source

RULE 3
Original Document > Search Snippet

RULE 4
Law Name ≠ Financial Impact

RULE 5
Financial Domain ≠ Tax Domain

RULE 6
Direct Impact ≠ Total Impact

RULE 7
Indirect and second-order impacts must be preserved

RULE 8
Policy is time-aware

RULE 9
Applicability must be explicit

RULE 10
Do not flatten mathematical semantics

RULE 11
Do not hard-code policy constants

RULE 12
Do not invent financial formulas

RULE 13
Do not create Entity from noun frequency

RULE 14
Do not create Entity from Law name

RULE 15
Do not use LATEST as temporal semantics

RULE 16
Every critical node must have provenance

RULE 17
Every critical causal edge must have evidence or explicit model status

RULE 18
Every important financial result must support reverse trace

RULE 19
Conflicts remain explicit until resolved

RULE 20
Policy changes must be representable as shocks

RULE 21
Indirect / second-order effects must be representable

RULE 22
Company exposure must be representable

RULE 23
Portfolio exposure must be representable

RULE 24
Shared concepts must be identified across domains

RULE 25
Do not duplicate the same underlying concept under different names

RULE 26
Root cause > patch

RULE 27
Step 1 creates evidence and candidates

RULE 28
Step 2 creates final DDD architecture

RULE 29
Do not build a collection of disconnected registries

RULE 30
The final model must be graph-connected
```

---

# 52. FINAL QUALITY GATE

STEP 1 chỉ được xem là SOUND khi có thể trace:

```text
LEGAL SOURCE
→ POLICY
→ RULE
→ PARAMETER / CONSTRAINT
→ APPLICABILITY
→ TEMPORAL STATE
→ COMPUTATIONAL OPERATION
→ MATHEMATICAL OBJECT
→ FINANCIAL VARIABLE
→ CAUSAL TRANSMISSION
→ EXPOSURE
→ POLICY SHOCK
→ FINANCIAL IMPACT
→ VALUATION / RISK
→ PORTFOLIO IMPACT
→ DOMAIN CANDIDATE
```

Và reverse:

```text
PORTFOLIO IMPACT
→ COMPANY
→ EXPOSURE
→ CAUSAL CHAIN
→ FINANCIAL VARIABLE
→ CALCULATION
→ POLICY
→ RULE
→ ARTICLE
→ DOCUMENT
→ ORIGINAL SOURCE
```

---

# 53. FINAL VERDICT

## SOUND

Khi:

```text
Legal Graph
+
Policy Graph
+
Temporal Model
+
Applicability Model
+
Computational Model
+
Mathematical Model
+
Financial Model
+
Causal Model
+
Exposure Model
+
Shock Model
+
Scenario Model
+
Portfolio Transmission
+
Domain Candidates
```

được xây dựng và liên kết bằng stable IDs, provenance và reverse trace.

## SOUND WITH EXPLICIT GAPS

Cho phép thiếu dữ liệu nếu mọi gap đều có:

```text
GAP
WHY
IMPACT
AFFECTED NODES
AFFECTED CALCULATIONS
AFFECTED DOMAIN
NEXT REQUIRED RESEARCH
```

Không được có silent assumption.

## FUNDAMENTALLY UNSOUND

Nếu:

```text
Legal Source bị mất
```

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

hoặc:

```text
Policy Change
```

không thể truyền qua graph;

hoặc:

```text
Portfolio Impact
```

không reverse trace được về legal source.

---

# 54. FINAL DELIVERABLE

Không gọi deliverable cuối cùng là:

```text
Policy Knowledge Base
```

Mà phải tạo:

# FINANCIAL REGULATORY COMPUTATIONAL KNOWLEDGE GRAPH

Nó phải có khả năng trả lời:

```text
WHAT LAW?
     ↓
WHAT RULE?
     ↓
WHO IS AFFECTED?
     ↓
WHEN?
     ↓
WHAT CONSTRAINT / PARAMETER?
     ↓
WHAT MATHEMATICAL STRUCTURE?
     ↓
WHAT BUSINESS DRIVER?
     ↓
WHAT FINANCIAL VARIABLE?
     ↓
WHAT TRANSMISSION CHANNEL?
     ↓
WHICH COMPANY / INDUSTRY?
     ↓
WHAT EXPOSURE?
     ↓
WHAT IF THE POLICY CHANGES?
     ↓
WHAT POLICY SHOCK?
     ↓
WHAT HAPPENS TO CASH FLOW?
     ↓
WHAT HAPPENS TO CAPITAL?
     ↓
WHAT HAPPENS TO RISK?
     ↓
WHAT HAPPENS TO VALUATION?
     ↓
WHAT HAPPENS TO PORTFOLIO?
     ↓
WHAT DOMAIN CONCEPTS ARE REQUIRED?
```

---

# 55. ĐỊNH NGHĨA THÀNH CÔNG

STEP 1 thành công KHÔNG phải khi Agent nói:

> “Tôi đã nghiên cứu 500 văn bản pháp luật.”

STEP 1 thành công khi Agent có thể chứng minh:

> **Một thay đổi cụ thể trong hệ thống pháp luật Việt Nam có thể được biểu diễn thành một thay đổi có cấu trúc trong Regulatory Graph; thay đổi đó được truyền qua các rule, constraint, mathematical/computational relationships và financial causal relationships để xác định exposure của doanh nghiệp/ngành; từ đó mô hình hóa policy shock, cash-flow impact, risk impact, valuation impact và portfolio impact; đồng thời toàn bộ chuỗi có thể reverse trace về văn bản pháp luật gốc.**

Ví dụ tối thiểu phải có thể biểu diễn:

```text
LAW / REGULATION
      ↓
RULE
      ↓
POLICY PARAMETER
      ↓
Δ POLICY
      ↓
POLICY SHOCK
      ↓
INDUSTRY EXPOSURE
      ↓
COMPANY EXPOSURE
      ↓
FINANCIAL TRANSMISSION
      ↓
CASH FLOW
      ↓
RISK
      ↓
VALUATION
      ↓
PORTFOLIO
```

Đây là **mô hình nền tảng cho STEP 2**, không phải một bộ sưu tập các Policy Entity.

---

# 56. FINAL PRINCIPLE

> **Không biến pháp luật thành một đống Entity.**
>
> **Biến hệ thống pháp luật thành một nguồn Regulatory Computational Knowledge có khả năng truyền dẫn qua Business → Financial → Risk → Valuation → Portfolio và có thể giải thích, mô phỏng và truy ngược toàn bộ chuỗi tác động.**

Mục tiêu cuối cùng:

```text
VIETNAM LEGAL SYSTEM
        ↓
REGULATORY KNOWLEDGE
        ↓
COMPUTATIONAL KNOWLEDGE
        ↓
FINANCIAL CAUSAL MODEL
        ↓
EXPOSURE MODEL
        ↓
POLICY SHOCK MODEL
        ↓
INVESTMENT / PORTFOLIO IMPACT
        ↓
DEEP DOMAIN DISCOVERY
        ↓
STEP 2 — DDD
```
