---

name: uk-design
description: >-
Domain-Driven Screen Design SoT cho toàn bộ màn hình: Domain→Entity→Use Case→DTO/View Model→Screen→Screen Item→State→Interaction, kết hợp UI/UX, screen architecture, layout, grid/density, component, visual system, responsive, implementation và UI QA. Dùng cho sửa màn, thiết kế màn mới, reconstruct screen/group, /fn-fix, /fn-set, /fn-main, /fn-ui, /fn-audit, /screen. Không tự phát minh business meaning khi domain chưa được xác định; phải lấy domain từ investment-architecture hoặc nguồn SoT tương ứng.

## version: 3.0

# uk-design — Domain-Driven Screen Design SoT

## 1. PURPOSE

`uk-design` là Source of Truth cho việc **biến domain/use case thành một màn hình có thể sử dụng được**, không chỉ là visual mockup.

Mọi màn hình phải đi theo chuỗi:

```text
DOMAIN
  ↓
BOUNDED CONTEXT
  ↓
ENTITY / VALUE OBJECT / ENUM
  ↓
RELATIONSHIP
  ↓
INVARIANT / DOMAIN RULE
  ↓
DOMAIN SERVICE (nếu cần)
  ↓
USE CASE / APPLICATION SERVICE
  ↓
REQUEST DTO
  ↓
RESULT DTO / VIEW MODEL
  ↓
SCREEN
  ↓
SCREEN ITEM
  ↓
STATE
  ↓
INTERACTION
  ↓
UI / VISUAL
```

### Nguyên tắc cốt lõi

> **Không có UI item mồ côi khỏi domain.**

Một UI element chỉ được tồn tại khi xác định được:

```text
Screen Item
→ Domain Meaning
→ DTO / View Model field
→ Use Case / Query / Command
→ State
→ Interaction
```

Không được thiết kế UI trước rồi cố "gán domain" vào sau.

---

# 2. SCOPE

| Thuộc skill này                          | Nguồn / skill phối hợp                  |
| ---------------------------------------- | --------------------------------------- |
| Domain-driven screen design              | `investment-architecture`               |
| Screen architecture                      | `uk-design`                             |
| Entity → Screen mapping                  | `uk-design` + `investment-architecture` |
| Use Case → Screen mapping                | `uk-design`                             |
| Request DTO / Result DTO / View Model    | `uk-design` + backend DDD               |
| Table domain mapping                     | `uk-design`                             |
| Form / input mapping                     | `uk-design`                             |
| Filter / selection / checkbox mapping    | `uk-design`                             |
| Button → Use Case mapping                | `uk-design`                             |
| Modal / drawer → domain/use case mapping | `uk-design`                             |
| Chart / KPI → analytical result mapping  | `uk-design`                             |
| State machine của màn hình               | `uk-design`                             |
| Layout / grid / density                  | `uk-design`                             |
| Component / interaction                  | `uk-design`                             |
| Visual system                            | `uk-design`                             |
| Responsive / viewport                    | `uk-design`                             |
| UI implementation                        | `uk-design`                             |
| UI QA / audit                            | `uk-design`                             |
| Business meaning / domain authority      | `investment-architecture`               |
| Financial formula authority              | `fn-formula` / domain source            |
| Persistence / database authority         | backend architecture                    |

`uk-design` không được tự phát minh domain khi domain chưa rõ.

Nhưng một khi domain đã được xác định, `uk-design` **phải đưa domain đó xuống tận Screen Item**.

---

# 3. DESIGN PRINCIPLE

## 3.1 Domain trước UI

Không bắt đầu bằng:

```text
"Dashboard này nên có 5 card."
```

Phải bắt đầu bằng:

```text
Portfolio
→ Portfolio Summary
→ PortfolioSummaryDTO
→ marketValue
→ Screen KPI
```

---

## 3.2 UI không phải decoration

Mỗi thành phần UI phải có vai trò:

```text
DISPLAY
INPUT
FILTER
SELECTION
COMMAND
NAVIGATION
ANALYSIS
STATUS
FEEDBACK
```

và phải có domain meaning tương ứng.

---

## 3.3 Không có "fake UI"

Không tạo:

* card chỉ để làm đẹp
* KPI không có nguồn dữ liệu
* table không có domain object
* button không có use case
* checkbox không có ý nghĩa nghiệp vụ
* select chứa option giả
* chart không có analytical source
* modal chỉ để chứa nội dung
* status badge không có state/domain meaning
* tab chỉ để chia layout
* pagination không gắn với query
* filter không gắn với query/filter DTO

---

# 4. PRECEDENCE

```text
USER MESSAGE
    ↓
.claude/LAW.md
    ↓
investment-architecture
    ↓
uk-design/RULES.md
    ↓
uk-design/<group>/<file>.md
    ↓
path-scoped FE rules
    ↓
archive
```

### Authority

`investment-architecture` quyết định:

```text
Domain
Entity
Value Object
Enum
Business Rule
Invariant
Calculation
Analytics
Business relationship
```

`uk-design` quyết định:

```text
Screen
Screen Architecture
Screen Item
Layout
Presentation
Interaction
State presentation
View Model consumption
UX
Responsive
Visual
Implementation
UI QA
```

### Handoff

```text
investment-architecture
        │
        │ Domain / Entity / Rule / Use Case / DTO
        ▼
    uk-design
        │
        │ Screen / Item / State / Interaction / UI
        ▼
   Vue / HTML / CSS
```

---

# 5. READ POLICY

## READ FIRST

```text
.claude/LAW.md
```

## READ DOMAIN SOURCE WHEN NEEDED

Chỉ đọc phần domain cần thiết từ:

```text
investment-architecture
```

Không đọc toàn bộ.

## READ UI SOURCE WHEN NEEDED

Chọn đúng section:

```text
RULES.md
screen/architecture.md
screen/form.md
screen/table.md
screen/dashboard.md
design/layout-grid-density.md
design/visual-system.md
design/spatial-relational.md
design/principles.md
design/accessibility.md
implementation/patterns.md
implementation/ui-stack.md
implementation/interaction.md
responsive/viewport.md
responsive/responsive-rules.md
qa/audit.md
qa/review.md
qa/testing.md
workflow/discovery.md
workflow/design.md
workflow/implementation.md
```

## SCREEN SPEC

Chỉ đọc:

```text
.claude/screens/{CTX}/{NNN}/{sec}/SPEC.md
```

của đúng màn hình đang làm.

## DO NOT READ

Không tự động đọc:

```text
toàn bộ investment-architecture
toàn bộ .claude/screens
toàn bộ skill
archive
backend
database
docs
```

trừ khi có dependency trực tiếp.

---

# 6. CASCADE-READ GUARD

Trước khi đọc file tiếp theo:

```text
File này có materially ảnh hưởng đến task hiện tại không?
```

Nếu:

```text
NO → STOP
YES → READ
```

Không đọc project theo kiểu:

```text
đọc file có mà chết
```

Mục tiêu là:

```text
minimum necessary context
→ maximum domain correctness
```

---

# 7. MANDATORY SCREEN WORKFLOW

Mọi màn hình phải đi qua:

```text
1. CLASSIFY SCREEN
       ↓
2. IDENTIFY BOUNDED CONTEXT
       ↓
3. IDENTIFY DOMAIN OBJECTS
       ↓
4. IDENTIFY RELATIONSHIPS
       ↓
5. IDENTIFY RULES / INVARIANTS
       ↓
6. IDENTIFY USE CASES
       ↓
7. DEFINE REQUEST DTO
       ↓
8. DEFINE RESULT DTO / VIEW MODEL
       ↓
9. DESIGN SCREEN
       ↓
10. MAP EVERY SCREEN ITEM
       ↓
11. DEFINE STATES
       ↓
12. DEFINE INTERACTIONS
       ↓
13. DESIGN DATA CONSISTENCY
       ↓
14. DESIGN UX
       ↓
15. VISUAL POLISH
       ↓
16. IMPLEMENT
       ↓
17. VERIFY
       ↓
18. STOP
```

Không đảo thứ tự để bắt đầu bằng visual.

---

# 8. DOMAIN → SCREEN CONTRACT

Mỗi screen phải có mapping:

```text
Domain
→ Use Case
→ DTO
→ Screen
```

Ví dụ:

```text
Portfolio
  ↓
Get Portfolio Summary
  ↓
PortfolioSummaryDTO
  ↓
Portfolio Dashboard
```

---

# 9. SCREEN → SCREEN ITEM CONTRACT

Mỗi screen item phải có:

```text
Screen Item
├── Type
├── Domain Meaning
├── Source DTO / View Model
├── Field / Property
├── Use Case
├── State
├── Interaction
└── Display Rule
```

Ví dụ:

```text
KPI: Market Value

Type:
  KPI

Domain:
  Portfolio Market Value

DTO:
  PortfolioSummaryDTO.marketValue

Use Case:
  GetPortfolioSummary

State:
  Loading / Loaded / Error

Display:
  Currency

Interaction:
  Click → Portfolio Holdings
```

---

# 10. ENTITY / VALUE OBJECT / ENUM MAPPING

Không được coi tất cả domain data là string/number.

Phải phân biệt:

```text
Entity
Value Object
Enum
Collection
Derived Metric
Command
Query
Result
```

Ví dụ:

```text
Portfolio
Holding
Asset
Transaction
Benchmark
Money
Quantity
Percentage
DateRange
AssetType
TransactionType
RiskMetric
OptimizationConstraint
```

UI phải tôn trọng semantic type.

Ví dụ:

```text
Money
≠
Quantity
≠
Percentage
≠
Date
≠
Identifier
```

---

# 11. RELATIONSHIP → UI

Domain relationship phải xuất hiện trong navigation hoặc workflow khi cần.

Ví dụ:

```text
Portfolio
   ↓
Holdings
   ↓
Asset
   ↓
Transactions
```

hoặc:

```text
Portfolio
   ↓
Risk
   ↓
Risk Contribution
   ↓
Holding
```

UI không được phá vỡ domain relationship chỉ vì layout thuận tiện.

---

# 12. TABLE DESIGN

## Table không phải generic component.

Table là:

```text
Domain Projection
```

Mỗi table phải xác định:

```text
Table
├── Domain Object / Query Result
├── Row Identity
├── Column Meaning
├── DTO field
├── Formatting
├── Sorting
├── Filtering
├── Selection
├── Drill-down
├── Actions
└── State
```

### Row

Mỗi row phải đại diện cho một:

```text
Entity
Value Object
Domain Result
Analytical Result
```

Không dùng row chỉ để "fill table".

### Column

Mỗi column phải trả lời:

```text
Nó đại diện cho domain property nào?
```

Ví dụ:

```text
Holding Table

Asset
→ holding.assetId

Quantity
→ holding.quantity

Average Cost
→ holding.averageCost

Market Value
→ holding.marketValue

Allocation
→ holding.allocation

P&L
→ holding.unrealizedPnL
```

---

# 13. CHECKBOX DESIGN

Checkbox phải map vào domain input hoặc use-case option.

Ví dụ:

```text
☑ Include Cash

→ OptimizationConstraint.includeCash
→ RunPortfolioOptimization
```

hoặc:

```text
☑ BTC
☑ VNM
☑ FPT

→ OptimizationInput.selectedAssets[]
```

Không tạo checkbox chỉ vì UI "trông đầy đủ".

---

# 14. SELECT DESIGN

Mỗi select phải có:

```text
Selected Value
→ Semantic Type
→ DTO Field
→ Query / Command
```

Ví dụ:

```text
Benchmark Select

Selected:
  benchmarkId

DTO:
  PerformanceAnalysisRequest.benchmarkId

Use Case:
  AnalyzePerformance
```

---

# 15. FILTER DESIGN

Filter phải là một phần của Query DTO.

Ví dụ:

```text
Asset Type
→ AssetType
→ HoldingsFilterDTO.assetType
→ GetHoldings
```

Không tạo filter không ảnh hưởng dữ liệu.

---

# 16. INPUT DESIGN

Mỗi input phải xác định:

```text
Input
→ Value Object / Primitive
→ Validation
→ DTO
→ Use Case
```

Ví dụ:

```text
Target Return
→ Percentage
→ 8%
→ OptimizationRequest.targetReturn
→ RunOptimization
```

Validation phải phản ánh domain rule nếu rule đã được xác định.

---

# 17. BUTTON → USE CASE

Không dùng button như decoration.

Mỗi command button phải map vào use case.

Ví dụ:

```text
Add Transaction
→ CreateTransaction

Edit Holding
→ UpdateHolding / relevant command

Run Optimization
→ RunPortfolioOptimization

Rebalance
→ RebalancePortfolio

Analyze Risk
→ AnalyzePortfolioRisk

Export
→ ExportPortfolioReport
```

Nếu chưa xác định use case:

```text
không được giả lập business action
```

---

# 18. TAB DESIGN

Tab phải đại diện cho:

```text
Domain View
Use Case View
Analysis View
```

Không dùng tab chỉ vì muốn chia content.

Ví dụ:

```text
Portfolio

Overview
Holdings
Transactions
Performance
Risk
Optimization
```

có thể hợp lệ nếu mỗi tab là một bounded/use-case view có ý nghĩa.

---

# 19. MODAL / DRAWER DESIGN

Modal hoặc drawer phải có semantic purpose.

Ví dụ:

```text
Transaction Detail
→ Transaction entity

Add Transaction
→ CreateTransaction use case

Holding Detail
→ Holding + Asset

Optimization Result
→ OptimizationResultDTO
```

Không tạo modal chỉ để chứa thêm text.

---

# 20. CHART DESIGN

Chart phải có:

```text
Domain Source
→ Calculation / Analytical Model
→ DTO
→ Series
→ Metric
→ Visualization
```

Ví dụ:

```text
Portfolio
→ Performance Calculation
→ PerformanceSeriesDTO
→ cumulativeReturn
→ Line Chart
```

Risk:

```text
Portfolio
→ Risk Analysis
→ RiskMetricsDTO
→ volatility / drawdown / VaR
→ Chart
```

Chart phải giải thích được:

```text
Chart đang biểu diễn cái gì?
Nguồn dữ liệu ở đâu?
Metric là gì?
Time range là gì?
Unit là gì?
```

---

# 21. KPI / CARD DESIGN

KPI không phải "pretty card".

Mỗi KPI phải có:

```text
Domain Meaning
Source
DTO Field
Calculation Origin
Unit
Time Context
State
```

Ví dụ:

```text
Portfolio Market Value

PortfolioSummaryDTO.marketValue
→ Money
→ Current Portfolio Value
```

---

# 22. ANALYTICS SCREEN

Các màn:

```text
Returns
Performance
Risk
Correlation
Covariance
CAPM
MPT
Optimization
Benchmark
Allocation
Valuation
```

phải theo:

```text
DOMAIN DATA
    ↓
ANALYTICAL MODEL
    ↓
CALCULATION
    ↓
RESULT DTO
    ↓
METRIC
    ↓
TABLE / CHART / KPI
    ↓
INTERPRETATION
    ↓
ACTION
```

Không được tạo analytics screen chỉ từ một danh sách KPI.

---

# 23. FINANCIAL DATA LINEAGE

Các màn tài chính phải giữ được lineage:

```text
SOURCE DATA
    ↓
DATA
    ↓
CALCULATION
    ↓
RESULT
    ↓
TABLE
    ↓
CHART
```

Ví dụ:

```text
Transaction
→ Position
→ Market Value
→ Allocation
→ Return
→ Risk
→ Portfolio Analytics
```

Nếu một màn hình dùng metric nhưng không truy được nguồn của metric:

```text
DESIGN INCOMPLETE
```

---

# 24. MOCK DATA CONSISTENCY

Mock không có nghĩa là dữ liệu tùy ý.

Tất cả mock screen phải dùng cùng domain universe.

Ví dụ:

```text
Portfolio P001

Holding H001
→ Asset FPT

Transaction T001
→ Portfolio P001
→ Asset FPT

Market Value
→ Quantity × Current Price

Portfolio Value
→ Σ Holding Market Value + Cash

Allocation
→ Holding Market Value / Portfolio Value
```

IDs phải nhất quán:

```text
Portfolio ID
Holding ID
Asset ID
Transaction ID
Benchmark ID
```

Không được:

```text
screen A: FPT = A001
screen B: FPT = STOCK-09
screen C: FPT = random
```

---

# 25. STATE DESIGN

Mỗi screen/use case phải xác định state.

Tối thiểu:

```text
Initial
Loading
Loaded
Empty
Partial
Invalid
Processing
Success
Error
```

Command flow:

```text
Idle
 ↓
Running
 ↓
Completed
 ↓
Result
```

Ví dụ transaction:

```text
Draft
 ↓
Submitting
 ↓
Created
 ↓
Portfolio Updated
```

State không chỉ là CSS class.

State phải phản ánh application/domain workflow.

---

# 26. I18N / DOMAIN VOCABULARY

i18n phải phản ánh domain.

Không tạo key generic chỉ để làm UI đẹp:

```text
overview
data
details
analysis
info
```

nếu không có semantic meaning.

Ưu tiên:

```text
portfolio.marketValue
portfolio.costBasis
holding.quantity
holding.averageCost
holding.marketValue
transaction.tradeDate
transaction.quantity
risk.volatility
risk.maxDrawdown
optimization.targetReturn
optimization.constraints
```

Vocabulary phải nhất quán giữa:

```text
Domain
DTO
i18n
Screen
Table
Chart
Tooltip
Action
```

---

# 27. UI ARCHITECTURE

Sau khi domain mapping hoàn tất mới quyết định:

```text
Screen Type
Layout
Grid
Density
Hierarchy
Component
Spacing
Visual
Responsive
```

Có thể sử dụng:

```text
S1–S12
Dashboard
Table
Form
Detail
Analysis
Wizard
Workspace
```

nhưng Screen Type phải phục vụ domain/use case.

---

# 28. RESPONSIVE / VIEWPORT

Responsive không được làm mất domain information.

Khi viewport nhỏ:

```text
priority:
domain-critical information
→ primary action
→ relationship/navigation
→ secondary information
→ decoration
```

Không được chỉ:

```text
hide random columns
```

mà phải xác định:

```text
information priority
```

---

# 29. ACCESSIBILITY

A11y phải giữ được semantic meaning.

Đặc biệt:

```text
label
input
select
checkbox
button
table header
table row
status
error
loading
dialog
navigation
```

phải có relationship rõ ràng.

---

# 30. IMPLEMENTATION

Implementation phải phản ánh design contract:

```text
Domain
→ DTO/View Model
→ Screen State
→ UI
```

Không biến mock thành hard-coded HTML không có data model.

Mock frontend có thể dùng local/mock service nhưng phải giữ interface tương tự:

```text
Mock Service
→ Request DTO
→ Use Case
→ Result DTO
→ Screen State
```

Ví dụ:

```text
runOptimization(request)
→ OptimizationResultDTO
→ Optimization Result Screen
```

Backend chưa tồn tại không phải lý do để bỏ qua domain contract.

---

# 31. DOMAIN SERVICE

Không tạo Domain Service chỉ để làm code "trông DDD".

Chỉ dùng khi logic:

```text
không thuộc tự nhiên về một Entity
không thuộc Value Object
và cần domain behavior thực sự
```

UI không tự tạo Domain Service.

---

# 32. CRUD SCREENS

CRUD không được hiểu đơn giản là:

```text
List
Add
Edit
Delete
```

Phải xác định:

```text
Entity
→ Lifecycle
→ Commands
→ Queries
→ Validation
→ State
→ Related Entities
→ Side Effects
```

Ví dụ:

```text
Transaction
→ Create
→ Portfolio Updated
→ Holding Updated
→ Performance potentially affected
```

UI phải phản ánh relationship đó khi cần.

---

# 33. SCREEN RELATIONSHIP

Mỗi screen phải xác định vị trí trong domain workflow.

Ví dụ:

```text
Portfolio
├── Overview
├── Holdings
│   └── Holding Detail
├── Transactions
│   └── Transaction Detail
├── Performance
├── Risk
├── Allocation
└── Optimization
```

Navigation không chỉ là URL structure.

Nó phải phản ánh domain relationship.

---

# 34. DESIGN PRIORITY

Thứ tự ưu tiên bắt buộc:

```text
1. Domain correctness
2. Business correctness
3. Entity / Value Object / Enum
4. Relationship
5. Domain Rule / Invariant
6. Domain Service nếu cần
7. Use Case
8. Request DTO
9. Result DTO / View Model
10. Screen mapping
11. Screen Item mapping
12. State
13. Interaction
14. Data consistency
15. UX
16. Accessibility
17. Visual design
18. Polish
```

Không được đảo thành:

```text
visual
→ animation
→ card
→ màu
→ sau đó mới tìm domain
```

---

# 35. SCREEN ITEM TRACEABILITY

Mỗi screen item phải truy được:

```text
Screen
→ Item
→ Domain Concept
→ DTO Field
→ Use Case
→ State
→ Interaction
```

Ví dụ:

```text
Screen:
Portfolio Overview

Item:
Market Value KPI

Domain:
Portfolio.marketValue

DTO:
PortfolioSummaryDTO.marketValue

Use Case:
GetPortfolioSummary

State:
Loaded

Interaction:
Click → Holdings
```

Nếu không trả lời được chuỗi trên:

```text
ITEM = ORPHAN
```

và phải sửa hoặc loại bỏ.

---

# 36. NO-ORPHAN UI CHECK

Trước khi hoàn thành screen, kiểm tra:

```text
[ ] Every KPI has domain meaning
[ ] Every card has domain meaning
[ ] Every table has domain source
[ ] Every column maps to DTO
[ ] Every row has identity
[ ] Every checkbox maps to domain input
[ ] Every select maps to semantic value
[ ] Every filter maps to query DTO
[ ] Every input maps to request DTO
[ ] Every button maps to use case
[ ] Every modal maps to entity/use case
[ ] Every drawer maps to entity/use case
[ ] Every tab has semantic meaning
[ ] Every chart has analytical source
[ ] Every badge maps to state/enum
[ ] Every pagination maps to query semantics
[ ] Every empty state has domain meaning
[ ] Every error state has operation meaning
[ ] Every loading state has source operation
```

---

# 37. UI QA

QA phải kiểm tra theo 5 lớp:

## Layer 1 — Domain

```text
Entity correct?
Relationship correct?
Invariant respected?
```

## Layer 2 — Application

```text
Use Case correct?
Request DTO correct?
Result DTO correct?
```

## Layer 3 — Screen

```text
Screen mapping correct?
Screen items correct?
State correct?
```

## Layer 4 — UX

```text
Interaction correct?
Navigation correct?
Feedback correct?
```

## Layer 5 — Visual

```text
Layout
Grid
Spacing
Density
Responsive
A11y
```

Visual QA không được thay thế domain QA.

---

# 38. AUDIT SCOPE

Audit phải chốt target trước.

```text
audit PFL-002
→ chỉ PFL-002

audit PFL-002
→ không tự kéo PFL-001
→ không kéo SEC
→ không kéo ORD
→ không kéo TAX
→ không kéo archive
→ không kéo backend
→ không kéo DB
```

Chỉ mở rộng khi có dependency trực tiếp.

---

# 39. WORKFLOW COMMANDS

## `/screen`

```text
Identify Domain
→ Identify Use Case
→ Define DTO
→ Design Screen
→ Map Items
→ Define States
→ Implement
→ Verify
```

## `/fn-ui`

Thiết kế/reconstruct một group:

```text
Group Domain
→ Screen Architecture
→ Screen Mapping
→ Shared Components
→ Individual Screens
→ Consistency
→ QA
```

## `/fn-fix`

Chỉ sửa lỗi được yêu cầu.

Không refactor lan sang màn chưa có bug.

## `/fn-audit`

Mặc định:

```text
AUDIT
→ REPORT
→ STOP
```

Chỉ fix khi user yêu cầu.

---

# 40. STOP CONDITION

Sau khi:

```text
Domain mapping correct
AND
Screen mapping correct
AND
Screen item mapping complete
AND
States defined
AND
Interactions defined
AND
Data consistent
AND
UX verified
AND
Visual QA passed
```

thì:

```text
STOP
```

Không tự:

```text
audit thêm
refactor thêm
rewrite thêm
đọc thêm project
tạo thêm documentation
tạo thêm skill
```

trừ khi user yêu cầu.

---

# 41. NO EXTRA DOCUMENTATION

Khi làm screen:

```text
KHÔNG tự tạo:
- audit report mới
- architecture report mới
- TODO mới
- planning.md
- design.md
- specification.md
- skill mới
- rule mới
```

trừ khi task yêu cầu rõ.

Nếu đã có:

```text
SPEC
RULE
SKILL
LAW
ARCHITECTURE
```

thì dùng chúng.

Chỉ sửa SoT khi phát hiện:

```text
rule sai
mapping sai
contract thiếu
```

và user/task cho phép sửa.

---

# 42. RULE CREATION

Không thêm rule chỉ vì gặp một trường hợp.

Trước khi thêm rule:

```text
1. Có phải pattern lặp lại không?
2. Có áp dụng cho nhiều screen không?
3. Có cần trở thành invariant của design system không?
4. Rule hiện tại đã bao phủ chưa?
```

Nếu chưa vượt qua abstraction test:

```text
DO NOT CREATE RULE
```

---

# 43. WRITE / FILE SAFETY

Khi sửa file:

```text
1. Kiểm tra tool schema hiện tại.
2. Xác định đúng file path.
3. Xác định đúng content/payload.
4. Không đoán schema của tool.
5. Nếu tool trả validation error → dừng và kiểm tra schema.
6. Không lặp lại cùng một invalid call.
```

Không vì write failure mà tự ý thay đổi kiến trúc.

---

# 44. DEFINITION OF DONE

Một screen chỉ được coi là hoàn thành khi:

```text
DOMAIN
[ ] Bounded Context identified
[ ] Entity identified
[ ] Value Object identified
[ ] Enum identified
[ ] Relationships identified
[ ] Rules / invariants identified

APPLICATION
[ ] Use Cases identified
[ ] Request DTO defined
[ ] Result DTO / View Model defined

SCREEN
[ ] Screen purpose defined
[ ] Screen architecture defined
[ ] Every screen item mapped
[ ] Tables mapped
[ ] Columns mapped
[ ] Rows mapped
[ ] Inputs mapped
[ ] Filters mapped
[ ] Selections mapped
[ ] Buttons mapped
[ ] Modals mapped
[ ] Charts mapped
[ ] KPIs mapped

STATE
[ ] Initial
[ ] Loading
[ ] Loaded
[ ] Empty
[ ] Processing
[ ] Success
[ ] Error
[ ] Invalid where applicable

DATA
[ ] Mock data consistent
[ ] IDs consistent
[ ] Calculations consistent
[ ] Relationships consistent
[ ] Data lineage traceable

UX
[ ] Navigation meaningful
[ ] Interaction meaningful
[ ] Feedback meaningful
[ ] Accessibility considered
[ ] Responsive behavior defined

UI
[ ] Layout
[ ] Grid
[ ] Density
[ ] Visual hierarchy
[ ] Component consistency
[ ] Responsive
[ ] Visual QA

FINAL
[ ] No orphan UI
[ ] No fake business action
[ ] No unexplained metric
[ ] No unexplained table
[ ] No arbitrary control
[ ] No unnecessary documentation
```

---

# 45. CORE RULE

> **A screen is not a collection of UI components.**

A screen is a projection of the application domain and its use cases:

```text
DOMAIN
   ↓
USE CASE
   ↓
DTO / VIEW MODEL
   ↓
SCREEN
   ↓
SCREEN ITEM
   ↓
STATE
   ↓
INTERACTION
```

Therefore:

```text
Table
≠ just table

Column
≠ just column

Checkbox
≠ just checkbox

Select
≠ just select

Button
≠ just button

Chart
≠ just chart

KPI
≠ just card

Modal
≠ just modal

Tab
≠ just layout
```

Tất cả đều phải có **domain meaning + mapping + behavior**.

---

# 46. FINAL DESIGN PHILOSOPHY

```text
Do not start with:
"What should the screen look like?"

Start with:
"What domain/use case is this screen exposing?"

Then:

What is the entity?
What is the relationship?
What is the rule?
What is the use case?
What is the request?
What is the result?
What does the screen project?
What does each item mean?
What state is it in?
What happens when the user interacts?
Only then:
How should it look?
```

## **Domain correctness → Screen correctness → UX correctness → Visual polish.**

## END
