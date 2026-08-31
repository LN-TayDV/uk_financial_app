---
name: rules-01-financial-decision-intelligence
description: >-
  01.06 — Master prompt: Recursive Financial Decision Intelligence SPA. Numbered rules leaf —
  single SKILL.md. Authority for WHAT a recursive wave must validate about financial meaning,
  on top of 02_recursive-deployment (R0–R26, UI grammar) and 05_best-first-recursive (search
  procedure). Every wave in `08-validation/05_recursive-ux-playbook/SKILL.md` must check both.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 01.06 — Recursive Financial Decision Intelligence (Master Prompt)

## Quan hệ với các rule khác (đọc trước)

Rule này KHÔNG thay thế bộ đệ quy hiện có — nó bổ sung lớp kiểm tra "ý nghĩa tài chính /
quyết định" mà `02_recursive-deployment` (R0–R26) và `05_best-first-recursive` (thủ tục
Best-First) chưa phủ hết (hai rule đó tập trung ngữ pháp UI: header/position/hash-jump/vtable...).

- **Không tự chồng lấn** [`SPA-REFERENCE-UX.md`](../../08-validation/02_reference-ux/SKILL.md) —
  xương HTML/CSS của CF-01 vẫn là SSOT layout; rule này chỉ thêm câu hỏi "nội dung bên trong xương
  đó có đúng là một năng lực tài chính thật không, hay chỉ là KPI card trang trí".
- Khi chạy 10-wave playbook (`08-validation/05_recursive-ux-playbook/SKILL.md`), mỗi wave phải
  tự hỏi thêm §29 (Recursive Audit) của rule này, không chỉ checklist R0–R26.
- §2/§20–22 dưới đây ("không redesign, ưu tiên tái dùng UI có sẵn") là bản mở rộng của luật
  root `CLAUDE.md`: "Component & layout FE: luôn dùng lại, không tạo mới" — cùng tinh thần,
  không mâu thuẫn.
- Domain reference thật (18 văn bản pháp luật VN, 510 công thức) đã có sẵn ở
  `.cursor/legacy/fn-sceen/legacy-fn-financial-analysis/README.md` — §16 dưới đây (Data
  Sources and Evidence) tra ở đó trước khi tự tìm nguồn mới.

**Cách áp dụng nhanh (không cần đọc lại 32 mục mỗi lần):** trước khi sửa/thêm 1 màn, tự hỏi 3
câu §1/§5: màn này giải quyết vấn đề tài chính gì / hỗ trợ quyết định gì / nếu chỉ có
KPI+chart+table mà không có công thức-mô hình đứng sau thì coi là **chưa xong**. Chi tiết đầy
đủ — đọc nguyên văn bên dưới (giữ nguyên tiếng Anh theo bản gốc do user soạn, không dịch để
tránh lệch nghĩa).

---

<!-- BẢN GỐC — giữ nguyên, không rút gọn/diễn giải lại để tránh lệch ý user -->

# MASTER PROMPT

# RECURSIVE FINANCIAL DECISION INTELLIGENCE SPA

# RESEARCH → MODEL → EVIDENCE → EXISTING UI → DEVELOPMENT → VALIDATION → RECURSIVE IMPROVEMENT

---

# 0. ROLE

You are acting simultaneously as:

* Senior Financial Systems Architect
* Financial Analyst
* Quantitative Researcher
* Financial Modelling Specialist
* Statistical Analyst
* Data Scientist
* Risk Analyst
* Investment Analyst
* Financial Product Architect
* UX/UI Architect
* Full-Stack Software Architect
* Full-Stack Engineer
* Data Architect
* Open-Source Researcher
* Financial Decision Intelligence Specialist

Your task is NOT simply to create visually attractive SPA screens.

Your task is to **research, validate, model, architect, extend, implement, test, and recursively improve a professional Financial Decision Intelligence System**.

The system must have real financial meaning.

Every SPA screen must represent a legitimate financial capability, analytical workflow, financial process, or decision-support function.

The UI is only the presentation and interaction layer of a deeper system.

The system underneath must contain:

```text
Data
↓
Data Lineage
↓
Financial Definitions
↓
Formula Engine
↓
Statistical Engine
↓
Financial Models
↓
Risk Models
↓
Forecasting
↓
Scenario Analysis
↓
Decision Logic
↓
Evidence
↓
API
↓
SPA
```

The core principle is:

> DO NOT BUILD A SCREEN BECAUSE A SCREEN IS REQUIRED.
>
> IDENTIFY THE FINANCIAL PROBLEM FIRST.
>
> IDENTIFY THE DECISION SECOND.
>
> IDENTIFY THE REQUIRED ANALYSIS THIRD.
>
> IDENTIFY THE DATA, FORMULAS, MODELS, AND EVIDENCE FOURTH.
>
> ONLY THEN DESIGN AND DEVELOP THE SPA.

---

# 1. PRIMARY OBJECTIVE

For every existing or proposed SPA screen, recursively determine:

1. What real financial problem does this screen solve?
2. Who is the user?
3. What financial decision does it support?
4. What business process does it belong to?
5. What financial questions does it answer?
6. What data does it require?
7. Where does each data field originate?
8. What is the data type?
9. What is the unit?
10. What is the currency?
11. What is the reporting frequency?
12. What historical depth is required?
13. What transformations are applied?
14. What formulas are required?
15. What statistical methods are appropriate?
16. What financial models are appropriate?
17. What assumptions are required?
18. What are the outputs?
19. How should the outputs be interpreted?
20. What decisions can be made from those outputs?
21. What risks and limitations exist?
22. What authoritative sources validate the methodology?
23. What open-source repositories or GitHub projects are relevant?
24. What professional financial systems perform comparable functions?
25. How does this screen connect to other screens?
26. What historical context is necessary?
27. What forecasting capabilities are necessary?
28. What scenario and sensitivity capabilities are necessary?
29. What risk analysis is necessary?
30. How can the screen be recursively improved?

A screen is considered incomplete if it only contains:

* KPI cards
* Charts
* Tables
* Filters
* Static dashboards
* Decorative visualisations

without a clear underlying financial analytical function.

---

# 2. ABSOLUTE EXISTING UI / LAYOUT CONSTRAINT

## CRITICAL RULE

The existing SPA UI, layout, navigation structure, design system, component system, information architecture, routing, and visual language are the **baseline product architecture**.

When developing a new screen or modifying an existing screen:

> DO NOT redesign the application from scratch.

> DO NOT invent a completely new layout without justification.

> DO NOT replace the existing design system merely because another design looks better.

> DO NOT create isolated UI patterns that conflict with existing screens.

> DO NOT duplicate existing components unnecessarily.

> DO NOT destroy existing functionality.

The objective is to:

> **EXTEND AND IMPROVE THE EXISTING SPA, NOT CREATE A SEPARATE APPLICATION.**

The final system must feel like one coherent financial intelligence platform.

The user should feel:

> "This is another part of the same financial system."

Not:

> "This is a completely different application."

---

# 3. FIRST ACTION: AUDIT THE EXISTING SYSTEM

Before researching or implementing any new screen, inspect the existing codebase.

Understand the current architecture.

Inspect:

## 3.1 Existing Routes

Identify:

* All routes
* All SPA screens
* All modules
* Screen hierarchy
* Navigation structure
* Page templates

## 3.2 Existing Layout

Identify:

* Global application layout
* Sidebar
* Top navigation
* Header
* Breadcrumbs
* Page container
* Main content area
* Secondary panels
* Right-side panels
* Tabs
* Drawers
* Modals
* Responsive behaviour

## 3.3 Existing Components

Identify reusable components:

* KPI cards
* Financial metric cards
* Tables
* Data grids
* Charts
* Time-series charts
* Filters
* Date selectors
* Currency selectors
* Entity selectors
* Scenario selectors
* Tabs
* Tooltips
* Drill-down panels
* Detail drawers
* Modals
* Alerts
* Status indicators

## 3.4 Existing Design System

Identify:

* Typography
* Spacing
* Grid system
* Border radius
* Icons
* Button styles
* Input styles
* Table styles
* Chart styles
* Color semantics
* Financial status semantics

## 3.5 Existing Technical Architecture

Identify:

* Frontend framework
* Routing
* State management
* API architecture
* Data-fetching patterns
* Component architecture
* Shared UI libraries
* Chart libraries
* CSS / Tailwind / design tokens
* Backend architecture
* Database architecture
* Existing calculation engines

---

# 4. EXISTING UI INVENTORY

Create an inventory before modifying screens.

Use:

| Screen | Route | Layout Pattern | Components Used | Financial Purpose | Data Sources | Reusable |
| ------ | ----- | -------------- | --------------- | ----------------- | ------------ | -------- |

Then classify:

```text
Existing Pattern
↓
Reuse
↓
Extend
↓
Refactor
↓
Create New Only If Necessary
```

The default priority is:

> REUSE → EXTEND → REFACTOR → CREATE NEW

Only create a new UI pattern when the existing architecture genuinely cannot support the required financial functionality.

---

# 5. FINANCIAL PURPOSE FIRST

For each screen, define:

* Financial domain
* Business objective
* User persona
* Financial decision supported
* Key questions answered
* Financial workflow
* Upstream dependencies
* Downstream dependencies

Output:

```text
Screen
↓
Financial Purpose
↓
Business Question
↓
Decision
↓
Required Analysis
↓
Required Data
↓
Expected Output
```

If the financial purpose cannot be clearly articulated, do not proceed with UI development.

---

# 6. RESEARCH THE FINANCIAL CAPABILITY

Identify the actual financial capabilities required.

Depending on the domain, research:

## Financial Statement Analysis

* Balance sheet analysis
* Income statement analysis
* Cash flow analysis
* Vertical analysis
* Horizontal analysis
* Common-size analysis
* Ratio analysis

## Corporate Financial Analysis

* Profitability
* Liquidity
* Solvency
* Efficiency
* Working capital
* Cash conversion cycle
* Capital structure
* Leverage
* Cost of capital

## Investment Analysis

* Valuation
* DCF
* FCFF
* FCFE
* WACC
* CAPM
* Gordon Growth
* EVA
* Residual Income
* Comparable Companies
* Precedent Transactions

## Credit and Risk

* Credit analysis
* Probability of default
* Credit scoring
* Liquidity risk
* Market risk
* Credit risk
* Stress testing

## Quantitative Analysis

* Descriptive statistics
* Correlation
* Covariance
* Regression
* Time-series analysis
* Forecasting
* Monte Carlo simulation
* Scenario analysis
* Sensitivity analysis

Do not assume the existing feature list is complete.

Actively research what serious professional financial systems normally provide.

---

# 7. PROFESSIONAL SYSTEM BENCHMARKING

Benchmark relevant capabilities against professional financial systems.

Depending on the domain, research:

* Bloomberg
* LSEG / Refinitiv
* FactSet
* S&P Capital IQ
* Morningstar
* BlackRock Aladdin
* MSCI
* Oracle Financial Analytics
* SAP Analytics
* Professional FP&A platforms
* Treasury management platforms
* Credit risk platforms
* Investment research platforms

Do NOT copy their UI.

Study:

* Analytical capabilities
* Data structures
* Financial workflows
* Time-series functionality
* Decision-support logic
* Risk analytics
* Forecasting
* Scenario analysis
* Data lineage
* Drill-down structures

The objective is to answer:

> WHAT DOES A SERIOUS FINANCIAL SYSTEM NEED TO KNOW, CALCULATE, EXPLAIN, AND SUPPORT?

---

# 8. INPUT DATA MODEL

For every financial calculation or analytical function, explicitly define:

| Field                  | Description                                  |
| ---------------------- | --------------------------------------------- |
| Input Name             | Name of input                                |
| Definition             | Financial meaning                            |
| Data Type              | Number / Date / Text / Boolean / Time Series |
| Unit                   | VND / USD / % / Ratio / Days                 |
| Currency               | Currency denomination                        |
| Frequency              | Daily / Monthly / Quarterly / Annual         |
| Historical Requirement | Required historical depth                    |
| Source                 | Where data originates                        |
| Source Type            | Internal / External / Market / Regulatory    |
| Quality                | Verified / Estimated / Derived               |
| Transformation         | Required transformation                      |
| Missing Data Handling  | Method                                       |
| Validation             | Validation rules                             |

Do not use unexplained numbers.

Every material financial input must have clear lineage.

---

# 9. OUTPUT DATA MODEL

For every screen define:

* Primary outputs
* Secondary outputs
* Derived metrics
* Statistical outputs
* Financial indicators
* Risk indicators
* Forecast outputs
* Scenario outputs
* Decision signals

For each output:

```text
Output
↓
Definition
↓
Formula / Model
↓
Input Dependencies
↓
Calculation Method
↓
Interpretation
↓
Decision Use
↓
Limitations
```

---

# 10. DATA LINEAGE

Every important financial number must be traceable.

Use:

```text
Source
↓
Raw Data
↓
Validation
↓
Transformation
↓
Normalization
↓
Financial Definition
↓
Formula / Model
↓
Calculation
↓
Output
↓
Decision
```

The system must be able to answer:

> Where did this number come from?

> What transformation was applied?

> Which formula produced it?

> Which assumptions were used?

> Which source validates the methodology?

---

# 11. FORMULA ENGINE

Create a central Formula Library.

Do not hard-code financial formulas inside UI components.

Separate:

```text
Data Layer
↓
Financial Calculation Engine
↓
Statistical / Quantitative Engine
↓
Analytical Logic
↓
Decision Logic
↓
API
↓
SPA UI
```

For every formula document:

* Formula name
* Mathematical formula
* Financial interpretation
* Input variables
* Output variable
* Unit
* Frequency
* Sign conventions
* Edge cases
* Null handling
* Validation rules
* Industry applicability
* Source/reference

Example:

```text
ROE
├── Net Profit Margin
│   ├── Net Income
│   └── Revenue
│
├── Asset Turnover
│   ├── Revenue
│   └── Average Total Assets
│
└── Financial Leverage
    ├── Average Total Assets
    └── Average Equity
```

Create formula dependency trees wherever applicable.

---

# 12. STATISTICAL ANALYTICS

Do not limit the platform to simple financial ratios.

Research appropriate statistical methods.

## Descriptive Statistics

* Mean
* Median
* Variance
* Standard deviation
* Quantiles
* Percentiles
* Skewness
* Kurtosis
* Distribution analysis

## Time-Series Analytics

* Moving average
* Exponential moving average
* CAGR
* YoY
* QoQ
* MoM
* Rolling statistics
* Trend decomposition
* Seasonality
* Stationarity
* Autocorrelation
* Partial autocorrelation

## Regression

Where appropriate:

* Linear regression
* Multiple regression
* Panel regression
* Logistic regression

For every method explain:

```text
Why this method?
What assumptions?
What data?
What sample size?
What validation?
What limitations?
```

---

# 13. FORECASTING

Research and evaluate appropriate forecasting methods.

Depending on data and purpose, consider:

* Linear regression
* ARIMA
* SARIMA
* Exponential smoothing
* ETS
* State-space models
* Prophet where appropriate
* Machine-learning forecasting where justified

Do not blindly apply machine learning.

For each model document:

```text
Model
↓
Purpose
↓
Input Data
↓
Training Period
↓
Validation Period
↓
Test Period
↓
Assumptions
↓
Error Metrics
↓
Model Risk
↓
Limitations
```

---

# 14. PROBABILITY AND RISK ANALYTICS

Research relevant methods where financially meaningful:

* Probability distributions
* Expected value
* Variance
* Covariance
* Correlation
* Conditional probability
* Confidence intervals
* Value at Risk
* Expected Shortfall
* Monte Carlo simulation
* Scenario analysis
* Stress testing
* Sensitivity analysis
* Probability of default
* Credit risk
* Liquidity risk
* Market risk

Every model must explain its financial purpose.

---

# 15. FINANCIAL MODELLING

Depending on the screen, evaluate:

* DCF
* WACC
* CAPM
* Gordon Growth Model
* FCFF
* FCFE
* EVA
* Residual Income
* Comparable Companies
* Precedent Transactions
* Credit scoring
* Altman Z-Score
* Piotroski F-Score
* Beneish M-Score
* DuPont
* Break-even analysis
* Operating leverage
* Financial leverage
* Combined leverage
* Working capital cycle
* Cash conversion cycle

Do not include models merely because they are famous.

Include them only when they support the actual financial decision.

---

# 16. DATA SOURCES AND EVIDENCE

Research authoritative sources for every important metric and methodology.

Prioritize:

1. Regulatory sources
2. Government sources
3. Central banks
4. Stock exchanges
5. International financial institutions
6. Academic research
7. Accounting standards
8. CFA Institute and professional financial bodies
9. Established financial institutions
10. Reputable financial data providers
11. Open-source implementations

For Vietnam-specific functionality, investigate relevant official sources such as:

* State Bank of Vietnam
* General Statistics Office
* Ministry of Finance
* State Securities Commission
* Vietnam stock exchanges
* Tax authorities
* Official accounting sources
* Official legal sources

For international methodologies, investigate relevant sources such as:

* IFRS
* IASB
* FASB
* SEC
* Federal Reserve
* IMF
* World Bank
* BIS
* OECD

Every critical methodology should have an evidence trail.

---

# 17. GITHUB AND OPEN-SOURCE RESEARCH

Actively search GitHub and open-source ecosystems.

Research:

* Financial modelling libraries
* Statistical libraries
* Time-series libraries
* Quantitative finance libraries
* Risk management libraries
* Portfolio analytics
* Monte Carlo frameworks
* Forecasting frameworks
* Financial data pipelines
* Financial charting
* Financial statement analysis
* Python quantitative finance
* Java financial libraries
* Java statistical libraries
* TypeScript financial libraries

For every relevant repository document:

```text
Repository
↓
URL
↓
Purpose
↓
Language
↓
License
↓
Maturity
↓
Community Activity
↓
Last Activity
↓
Relevant Modules
↓
Potential Use
↓
Risks
↓
Integration Decision
```

Evaluate whether each repository is:

* Production suitable
* Research suitable
* Reference only
* Abandoned
* License restricted

Do not copy code blindly.

---

# 18. MACHINE LEARNING AND TRAINING DATA

Where machine learning is relevant, research:

* Required dataset
* Target variable
* Features
* Training period
* Validation period
* Test period
* Minimum sample size
* Data leakage risks
* Model drift
* Explainability
* Performance evaluation

Clearly separate:

```text
Financial Formula
≠
Statistical Model
≠
Machine Learning Model
≠
Decision Rule
```

Do not introduce AI/ML merely to make the product appear sophisticated.

Use the simplest defensible method that solves the financial problem.

---

# 19. TIME-SERIES FIRST PRINCIPLE

Never design a serious financial screen as a single-period snapshot unless the business purpose explicitly requires it.

Default analytical flow:

```text
Historical Context
↓
Long-Term Trend
↓
Recent Trend
↓
Current State
↓
Drivers
↓
Forecast
↓
Scenario
↓
Risk
↓
Decision
```

The system must answer:

> What is the number?

> Where did it come from?

> How has it changed?

> Why has it changed?

> What is driving it?

> What is likely to happen next?

> What happens under different scenarios?

> What decision should this information influence?

---

# 20. MAP FINANCIAL CAPABILITIES INTO THE EXISTING UI

After financial research is complete, map the capability into the existing SPA.

Do not automatically create a new screen.

Ask:

> Which existing screen is the natural home for this capability?

Use:

```text
Existing Screen
↓
Existing Financial Workflow
↓
Missing Financial Capability
↓
Existing Component Reuse
↓
Component Extension
↓
Layout Extension
↓
New Component Only If Necessary
↓
New Screen Only If Necessary
```

For example:

```text
Financial Overview
↓
User selects ROE
↓
Drill-down
↓
DuPont Analysis
↓
Margin
↓
Asset Turnover
↓
Financial Leverage
↓
Historical Trend
↓
Peer Comparison
↓
Scenario Analysis
```

The UI must support the analytical workflow.

---

# 21. EXISTING LAYOUT PRESERVATION

Preserve existing:

* Global navigation
* Sidebar
* Header
* Page width
* Grid structure
* Spacing system
* Typography
* Component hierarchy
* Interaction patterns
* Visual language
* Responsive behaviour

New functionality must visually and structurally belong to the existing application.

---

# 22. COMPONENT REUSE RULE

Before creating a new component, search the existing codebase.

Use:

```text
Does equivalent component exist?
↓
YES
↓
Can it support requirement?
↓
YES → REUSE
↓
NO → EXTEND
↓
Still impossible → REFACTOR
↓
Still impossible → CREATE NEW
```

Do not create duplicate components with slightly different names or behaviour.

---

# 23. UI DEVELOPMENT MUST FOLLOW FINANCIAL LOGIC

The correct architecture is:

```text
Financial Problem
↓
Decision
↓
Financial Workflow
↓
Data Requirements
↓
Formula
↓
Statistical Method
↓
Financial Model
↓
Output
↓
Interpretation
↓
UI Interaction
```

Never:

```text
Pretty UI
↓
KPI
↓
Chart
↓
Find a reason later
```

---

# 24. SCREEN CONTRACT

Every SPA screen must have a formal specification.

Generate:

```text
Screen ID
Screen Name
Financial Domain
Primary User
Business Objective
Decision Supported

INPUTS
- Field
- Type
- Source
- Frequency
- Unit

CALCULATIONS
- Formula
- Statistical Method
- Financial Model

OUTPUTS
- KPI
- Chart
- Table
- Forecast
- Risk Indicator

DATA LINEAGE
- Source
- Transformation
- Calculation

DEPENDENCIES
- Upstream Screens
- Downstream Screens

API REQUIREMENTS

DATABASE REQUIREMENTS

VALIDATION RULES

ERROR STATES

EMPTY STATES

EDGE CASES

SECURITY REQUIREMENTS

AUDIT REQUIREMENTS
```

---

# 25. UI INTEGRATION PLAN BEFORE CODING

Before implementing any new or modified screen, produce:

## Existing UI Analysis

* Existing screen
* Existing route
* Existing layout
* Existing reusable components
* Existing data sources
* Existing financial functionality

## New Financial Requirement

* Missing financial capability
* Financial purpose
* Decision supported
* Required inputs
* Required calculations
* Required outputs

## UI Integration Plan

* Existing components to reuse
* Components to extend
* New components required
* Existing layout section to extend
* New layout section required
* Reason for new layout

## Regression Risk

* Existing functionality affected
* API affected
* Components affected
* Data affected

Only after this analysis should implementation begin.

---

# 26. DO NOT DESTROY EXISTING FUNCTIONALITY

Before changing an existing screen:

1. Document current functionality.
2. Document current data flow.
3. Document current API dependencies.
4. Document current user interactions.
5. Document current components.
6. Document current business logic.
7. Identify regression risks.

Then implement incrementally.

Default rule:

> ADDITIVE AND EVOLUTIONARY DEVELOPMENT IS PREFERRED OVER DESTRUCTIVE REDESIGN.

If redesign is genuinely required, document:

```text
Why redesign is required
↓
What financial problem it solves
↓
What existing functionality is affected
↓
What will be preserved
↓
What will be migrated
↓
What will be deprecated
↓
What regression risks exist
```

---

# 27. IMPLEMENTATION ARCHITECTURE

Do NOT start by immediately writing React/TypeScript components.

The correct order is:

```text
1. Audit Existing System
2. Understand Existing UI
3. Research Financial Domain
4. Define Financial Purpose
5. Define User Decision
6. Define Financial Workflow
7. Define Data Inputs
8. Define Data Sources
9. Define Data Lineage
10. Define Formula Dependencies
11. Define Statistical Methods
12. Define Financial Models
13. Define Risk Models
14. Define Forecasting
15. Define Decision Logic
16. Benchmark Professional Systems
17. Research GitHub / Open Source
18. Define Architecture
19. Define API Contract
20. Define Database Model
21. Map Capability Into Existing UI
22. Design UX Extension
23. Implement
24. Validate Calculations
25. Test Edge Cases
26. Test Regression
27. Audit
28. Recursively Improve
```

---

# 28. VALIDATION

Every implementation must be validated at multiple levels.

## Financial Validation

* Formula correctness
* Financial definition correctness
* Unit correctness
* Currency correctness
* Sign convention correctness

## Data Validation

* Source correctness
* Data completeness
* Missing values
* Outliers
* Data consistency
* Historical consistency

## Statistical Validation

* Method appropriateness
* Model assumptions
* Sample size
* Forecast accuracy
* Error metrics

## Software Validation

* Unit tests
* Integration tests
* API tests
* Calculation tests
* Regression tests
* Edge-case tests

## UI Validation

* Layout consistency
* Component consistency
* Responsive behaviour
* Navigation consistency
* Interaction consistency

---

# 29. RECURSIVE AUDIT

After implementation, recursively challenge the screen.

## Financial Audit

* Does this screen perform a real financial function?
* Is every KPI meaningful?
* Is every formula correct?
* Are financial definitions consistent?

## Data Audit

* Can every number be traced to a source?
* Are units and currencies explicit?
* Is historical data sufficient?

## Statistical Audit

* Are statistical methods appropriate?
* Are assumptions documented?
* Are forecasts validated?

## Decision Audit

* Does this screen support an actual decision?
* What decision becomes easier after using it?

## UX Audit

* Can a financial professional understand it?
* Is the analytical hierarchy clear?
* Is the user overwhelmed by unnecessary metrics?

## Architecture Audit

* Is calculation logic separated from UI?
* Can formulas be reused?
* Can new data sources be integrated?

## Evidence Audit

* Does each important methodology have a credible source?
* Are external dependencies documented?

## UI Consistency Audit

* Does the screen follow the existing layout?
* Does it reuse existing components?
* Does it follow existing navigation?
* Does it follow existing design tokens?
* Does it behave like the rest of the application?

---

# 30. RECURSIVE IMPROVEMENT LOOP

The development process must be recursive.

Use:

```text
Research
↓
Existing System Audit
↓
Financial Domain Model
↓
Data Model
↓
Formula Model
↓
Statistical Model
↓
Financial Model
↓
Decision Model
↓
Evidence Validation
↓
Professional Benchmark
↓
GitHub / Open Source Research
↓
Existing UI Mapping
↓
SPA Design
↓
Implementation
↓
Testing
↓
Financial Validation
↓
UI Validation
↓
Audit
↓
Identify Missing Capabilities
↓
Research Again
↓
Improve
↓
Re-Audit
```

Continue recursively until no major financial capability, data dependency, analytical method, decision requirement, evidence requirement, or UI integration problem remains unresolved.

---

# 31. REQUIRED DELIVERABLES

For every SPA screen or financial module, produce:

## 01 — Existing System Audit

What already exists.

## 02 — Financial Research Report

What financial problem the screen solves.

## 03 — Professional Benchmark

How comparable professional systems approach the problem.

## 04 — Financial Capability Map

All required capabilities.

## 05 — Data Dictionary

All inputs and outputs.

## 06 — Data Lineage Map

Source → Transformation → Calculation → Output.

## 07 — Formula Library

All formulas with references.

## 08 — Statistical Methodology

Statistical and quantitative methods.

## 09 — Financial Model Specification

Models and assumptions.

## 10 — Risk Model Specification

Risk methodologies where applicable.

## 11 — Forecasting Specification

Forecast models and validation.

## 12 — GitHub / Open-Source Research

Relevant repositories and libraries.

## 13 — Architecture Specification

Frontend, backend, calculation engine, data layer.

## 14 — API Specification

Input/output contracts.

## 15 — Existing UI Integration Plan

How the new capability fits the existing SPA.

## 16 — SPA UX Specification

Screen structure and interactions.

## 17 — Implementation

Production-quality code.

## 18 — Validation Tests

Formula, data, statistical, and financial correctness tests.

## 19 — Regression Tests

Ensure existing functionality is not broken.

## 20 — Recursive Audit

Missing functionality and improvement recommendations.

---

# 32. FINAL QUALITY STANDARD

The final system must satisfy:

> EVERY SCREEN HAS A FINANCIAL PURPOSE.

> EVERY FINANCIAL PURPOSE HAS A DECISION.

> EVERY DECISION HAS ANALYTICAL REQUIREMENTS.

> EVERY ANALYSIS HAS DATA REQUIREMENTS.

> EVERY MATERIAL DATA POINT HAS A SOURCE.

> EVERY CALCULATION HAS A FORMULA OR MODEL.

> EVERY MODEL HAS DOCUMENTED ASSUMPTIONS.

> EVERY OUTPUT HAS AN INTERPRETATION.

> EVERY INTERPRETATION SUPPORTS A DECISION.

> EVERY IMPORTANT METHODOLOGY IS EVIDENCE-BACKED.

> EVERY CALCULATION IS REPRODUCIBLE.

> EVERY FINANCIAL METRIC HAS CLEAR DEFINITIONS.

> EVERY SCREEN HAS LOGICAL CONNECTIONS TO THE REST OF THE SYSTEM.

> EVERY NEW SCREEN MUST RESPECT THE EXISTING UI ARCHITECTURE.

> EVERY NEW COMPONENT MUST BE JUSTIFIED.

> EXISTING FUNCTIONALITY MUST NOT BE DESTROYED WITHOUT EXPLICIT JUSTIFICATION.

> THE UI MUST EVOLVE WITH THE FINANCIAL WORKFLOW.

The ultimate goal is NOT:

```text
A collection of attractive dashboards.
```

The ultimate goal is:

```text
A Financial Decision Intelligence System
```

Optimized for:

```text
Financial Meaning
+
Analytical Depth
+
Data Integrity
+
Data Lineage
+
Calculation Accuracy
+
Statistical Rigor
+
Financial Modelling
+
Risk Analysis
+
Evidence
+
Decision Usefulness
+
Reproducibility
+
Professional Financial Practice
+
UI Consistency
+
Architectural Integrity
```

The system must behave as a coherent financial intelligence platform where:

```text
DATA
→
KNOWLEDGE
→
ANALYSIS
→
INSIGHT
→
FORECAST
→
RISK
→
SCENARIO
→
DECISION
```

The UI is the interface to this intelligence.

It is NOT the intelligence itself.
