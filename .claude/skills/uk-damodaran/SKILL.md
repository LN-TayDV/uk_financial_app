---
name: uk-damodaran
description: >-
  Phân tích toàn bộ Damodaran Excel files và chuyển thành Domain Model chuẩn DDD.
  Đọc 41 Excel files đã download → Extract business knowledge → Tạo Domain Model
  (Entity, VO, Aggregate, Service, Validation, Event, Relationship).
  Skill này chỉ làm NGHIỆP VỤ PHÂN TÍCH — không tạo UI.
  Output: 4 artifacts trong archive/docs/excel/.
  Dùng khi cần extract domain từ Damodaran Excel.
  Đã hoàn thành: EXTRACTION_MATRIX, CONCEPT_CATALOG, DOMAIN_MAP, RELATIONSHIP_GRAPH.

version: 1.0
---

# uk-damodaran — Damodaran Excel → DDD Domain Model

## 1. PURPOSE

`uk-damodaran` phân tích toàn bộ Damodaran Excel files và chuyển thành **Domain Model chuẩn DDD**.

```
Damodaran Excel (41 files)
    ↓ [Phase 1: Structural Extraction]
EXTRACTION_MATRIX.md       — workbook/sheet/cell/formula/input/output
    ↓ [Phase 2: Semantic Extraction]
FINANCIAL_CONCEPT_CATALOG.md — concept/definition/sources/inputs/outputs
    ↓ [Phase 3: Domain Classification]
DDD_DOMAIN_MAP.md          — entity/VO/service/validation/event/aggregate
    ↓ [Phase 4: Relationship Mapping]
CONCEPT_RELATIONSHIP_GRAPH.md — calculation flow, dependencies
    ↓
Hệ thống Investment Analysis
```

### Đã hoàn thành (2026-10-03)

| Artifact | File | Status |
|----------|------|--------|
| Extraction Matrix | `archive/docs/excel/EXTRACTION_MATRIX.md` | ✅ Complete |
| Concept Catalog | `archive/docs/excel/FINANCIAL_CONCEPT_CATALOG.md` | ✅ Complete |
| DDD Domain Map | `archive/docs/excel/DDD_DOMAIN_MAP.md` | ✅ Complete |
| Relationship Graph | `archive/docs/excel/CONCEPT_RELATIONSHIP_GRAPH.md` | ✅ Complete |

### Mối quan hệ với các skill khác

```
uk-damodaran (trích xuất Domain từ Excel)
    ↓
uk-business (thiết kế domain chi tiết)
    ↓
uk-design (thiết kế HTML)
    ↓
uk-code-* (implement)
```

---

## 2. SCOPE

### 2.1 Thuộc skill này

| Nhiệm vụ | Mô tả |
|-----------|--------|
| Structural Extraction | Đọc workbook/sheet/cell/formula/input/output |
| Semantic Mapping | Map cell label → financial concept |
| Domain Classification | Entity / VO / Service / Validation / Event / Aggregate |
| Concept Relationship | Revenue → EBIT → NOPAT → FCFF → ... |
| DDD Artifact Creation | Evidence Catalog, Domain Map, Relationship Graph |

### 2.2 KHÔNG thuộc skill này

| Nhiệm vụ | Thuộc skill |
|-----------|-------------|
| UI/Screen design | `uk-design` |
| Domain detail design | `uk-business` |
| Code implementation | `uk-code-*` |
| Mock data creation | Sau khi domain xong |

### 2.3 Điều kiện tiên quyết

- [ ] Damodaran Excel files đã download vào `.claude/archive/docs/excel/damodaran/`
- [ ] Biết Python với xlrd/openpyxl để đọc Excel
- [ ] Hiểu DDD: Entity, VO, Aggregate, Service, Validation, Event

---

## 3. EXCEL SOURCE LOCATION

```
.claude/archive/docs/excel/damodaran/
├── README.md
├── wacccalc.xls          ← WACC + Cost of Capital
├── capstru.xlsx           ← Capital Structure + Rating
├── levbeta.xls           ← Beta (Lever/Unlever)
├── ratings.xls           ← Credit Rating
├── risk.xls             ← Risk Analysis
├── implprem.xls         ← Implied ERP
├── dividends.xls         ← Dividend Policy + FCFE
├── macrodur.xls          ← Duration
├── fcffst.xls           ← FCFF Stable Growth
├── fcff2st.xls          ← FCFF Two-Stage
├── fcff3st.xls          ← FCFF Three-Stage
├── fcffgen.xls          ← FCFF Generalized
├── fcffginzu.xlsx       ← FCFF Ginzu (Full)
├── fcffsimpleginzu.xlsx  ← FCFF Simple Ginzu
├── fcffginzulambda.xls  ← FCFF + Country Risk
├── fcffneg.xls          ← FCFF Negative Earnings
├── fcfest.xls           ← FCFE Stable
├── fcfe2st.xls          ← FCFE Two-Stage
├── fcfe3st.xls          ← FCFE Three-Stage
├── fcfeginzu.xls        ← FCFE Ginzu
├── ddmst.xls            ← DDM Stable
├── ddm2st.xls           ← DDM Two-Stage
├── ddm3st.xls           ← DDM Three-Stage
├── evavaln.xls          ← EVA Valuation
├── fcffeva.xls          ← FCFF vs EVA
├── eqmult.xls           ← Equity Multiples
├── firmmult.xls          ← Firm Multiples
├── lboval.xls           ← LBO Valuation
├── synergyvaluation.xls   ← Synergy Valuation
├── optst.xls            ← Short-term Options
├── optlt.xls            ← Long-term Options
├── warrant.xls          ← Warrants
├── expand.xls           ← Option to Expand
├── delay.xls            ← Option to Delay
├── abandon.xls          ← Option to Abandon
├── flexval.xls          ← Financial Flexibility
├── equity.xls           ← Equity as Option
├── natres.xls           ← Natural Resources
├── project.xls          ← Project Options
├── capbudg.xls          ← Capital Budgeting
└── ... (41 files total)
```

---

## 4. EXTRACTION METHODOLOGY

### 4.1 Bước 1: Structural Extraction

Đọc từng Excel file và extract:

```yaml
workbook: wacccalc.xls
  sheet: Cost of Capital worksheet
    section: Inputs
      row: 23
        cell: B23
        label: "Riskfree Rate"
        value: 0.025
        type: input
    section: Output
      row: 64
        cell: D64
        label: "Cost of Capital"
        formula: "=D63*D64+C63*C64"
        type: output
```

**Python script cho extraction:**

```python
import xlrd
import openpyxl
from pathlib import Path

DAMODARAN_PATH = Path(".claude/archive/docs/excel/damodaran")

def extract_workbook(filepath):
    """Extract structural info from a single workbook."""
    result = {
        "file": filepath.name,
        "sheets": []
    }

    if filepath.suffix == ".xlsx":
        wb = openpyxl.load_workbook(filepath, data_only=False)
        for sheet_name in wb.sheetnames:
            ws = wb[sheet_name]
            result["sheets"].append(extract_sheet_xlsx(ws, sheet_name))
    else:
        wb = xlrd.open_workbook(filepath)
        for sheet_name in wb.sheet_names():
            ws = wb.sheet_by_name(sheet_name)
            result["sheets"].append(extract_sheet_xls(ws, sheet_name))

    return result

def extract_sheet_xls(ws, name):
    """Extract from .xls sheet."""
    sheet_data = {
        "name": name,
        "rows": [],
        "named_ranges": []
    }

    for row_idx in range(ws.nrows):
        row_data = []
        for col_idx in range(ws.ncols):
            cell = ws.cell(row_idx, col_idx)
            if cell.value:
                row_data.append({
                    "cell": xlrd.colname(col_idx) + str(row_idx + 1),
                    "value": str(cell.value)[:100],
                    "type": infer_cell_type(cell)
                })
        if row_data:
            sheet_data["rows"].append(row_data)

    return sheet_data
```

### 4.2 Bước 2: Semantic Mapping

Map mỗi label → financial concept:

```yaml
# Ví dụ mapping từ wacccalc.xls

"Beta"                    → FinancialMetric(type=Beta)
"Riskfree Rate"           → MarketData(type=RiskFreeRate)
"Equity Risk Premium"     → MarketData(type=ERP)
"Debt"                    → BalanceSheetItem(type=Debt)
"Tax Rate"                → Assumption(type=TaxRate)
"WACC"                    → CostOfCapital(type=WACC, isOutput=true)
"Cost of Equity"          → CostOfCapital(type=CostOfEquity, isOutput=true)
"Cost of Debt"            → CostOfCapital(type=CostOfDebt, isOutput=true)
"Market Value"            → BalanceSheetItem(type=MarketValue)
"Weight"                  → CapitalStructure(type=Weight)
```

**Financial Concept Dictionary:**

```yaml
CONCEPTS:
  # Balance Sheet
  - id: cash
    name: Cash and Cash Equivalents
    type: balance_sheet_item
    category: asset

  - id: debt
    name: Total Debt
    type: balance_sheet_item
    category: liability

  - id: equity
    name: Shareholders' Equity
    type: balance_sheet_item
    category: equity

  - id: accounts_payable
    name: Accounts Payable
    type: balance_sheet_item
    category: liability

  - id: accounts_receivable
    name: Accounts Receivable
    type: balance_sheet_item
    category: asset

  - id: inventory
    name: Inventory
    type: balance_sheet_item
    category: asset

  # Income Statement
  - id: revenue
    name: Revenue
    type: income_statement_item

  - id: cogs
    name: Cost of Goods Sold
    type: income_statement_item

  - id: ebit
    name: Earnings Before Interest and Taxes
    type: income_statement_item

  - id: ebitda
    name: EBITDA
    type: income_statement_item

  - id: net_income
    name: Net Income
    type: income_statement_item

  # Market Data
  - id: risk_free_rate
    name: Risk-Free Rate
    type: market_data

  - id: erp
    name: Equity Risk Premium
    type: market_data

  - id: beta
    name: Beta
    type: market_data

  - id: market_cap
    name: Market Capitalization
    type: market_data

  # Cost of Capital
  - id: cost_of_equity
    name: Cost of Equity (CAPM)
    type: cost_of_capital

  - id: cost_of_debt
    name: Pre-tax Cost of Debt
    type: cost_of_capital

  - id: after_tax_cost_of_debt
    name: After-tax Cost of Debt
    type: cost_of_capital

  - id: wacc
    name: Weighted Average Cost of Capital
    type: cost_of_capital

  # Cash Flow
  - id: fcf
    name: Free Cash Flow
    type: cash_flow

  - id: fcff
    name: Free Cash Flow to Firm
    type: cash_flow

  - id: fcfe
    name: Free Cash Flow to Equity
    type: cash_flow

  # Valuation
  - id: terminal_value
    name: Terminal Value
    type: valuation_output

  - id: enterprise_value
    name: Enterprise Value
    type: valuation_output

  - id: equity_value
    name: Equity Value
    type: valuation_output

  - id: value_per_share
    name: Value Per Share
    type: valuation_output

  # Multiples
  - id: pe_ratio
    name: P/E Ratio
    type: multiple

  - id: ev_ebitda
    name: EV/EBITDA
    type: multiple

  # Ratios
  - id: dpo
    name: Days Payable Outstanding
    type: ratio

  - id: dso
    name: Days Sales Outstanding
    type: ratio

  - id: dio
    name: Days Inventory Outstanding
    type: ratio

  - id: ccc
    name: Cash Conversion Cycle
    type: ratio

  - id: roe
    name: Return on Equity
    type: ratio

  - id: roa
    name: Return on Assets
    type: ratio

  - id: roic
    name: Return on Invested Capital
    type: ratio
```

### 4.3 Bước 3: Domain Classification

Map concept → DDD artifact:

```yaml
CLASSIFICATION_RULES:
  # ENTITY — có identity, lifecycle
  - condition: "is_company || is_security || is_portfolio || is_order || is_position"
    type: ENTITY
    aggregate: Company | Security | Portfolio

  - condition: "is_financial_statement && has_period && has_currency"
    type: ENTITY
    aggregate: FinancialStatement

  # VALUE OBJECT — không có identity, immutable
  - condition: "is_metric && !has_lifecycle"
    type: VALUE_OBJECT

  - condition: "is_ratio || is_multiple"
    type: VALUE_OBJECT

  - condition: "is_price || is_percentage"
    type: VALUE_OBJECT

  # CALCULATION RESULT — kết quả tính toán
  - condition: "is_output && has_formula"
    type: CALCULATION_RESULT

  # ASSUMPTION — input không đổi
  - condition: "is_input && is_hardcoded"
    type: ASSUMPTION

  # REFERENCE DATA — lookup table
  - condition: "is_industry_avg || is_rating_table"
    type: REFERENCE_DATA

  # DOMAIN SERVICE — business logic không thuộc entity
  - condition: "calculates_wacc || calculates_beta || calculates_fcff"
    type: DOMAIN_SERVICE

  # DOMAIN EVENT — điều gì đó xảy ra
  - condition: "is_trigger || is_state_change"
    type: DOMAIN_EVENT
```

### 4.4 Bước 4: Relationship Mapping

Map calculation flow:

```
INPUT                           OUTPUT
  │                               ▲
  │                               │
  ▼                               │
Revenue ──► EBIT ──► NOPAT ──► FCFF ──► PV(FCFF)
  │         │         │              │
  │         │         │              ▼
  │         │         │         Terminal Value
  │         │         │              │
  │         │         │              ▼
  │         │         │         Enterprise Value
  │         │         │              │
  │         │         │              ▼
  │         │         │         Equity Value
  │         │         │              │
  │         │         │              ▼
  │         │         │         Value Per Share
```

---

## 5. BOUNDED CONTEXTS (15 Domains)

### 5.1 Context Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        INVESTMENT SYSTEM DOMAINS                            │
├─────────────┬─────────────┬─────────────┬─────────────┬─────────────────┤
│  Company    │  Security   │  Financial  │  Market     │  Risk            │
│             │             │  Statement  │  Data       │                  │
├─────────────┼─────────────┼─────────────┼─────────────┼─────────────────┤
│  Capital    │  Cost of    │  Forecast   │  Cash Flow  │  Valuation       │
│  Structure  │  Capital    │             │             │                  │
├─────────────┼─────────────┼─────────────┼─────────────┼─────────────────┤
│  Relative   │  Portfolio  │  M&A        │  Real       │  Scenario        │
│  Valuation  │             │             │  Options    │                  │
└─────────────┴─────────────┴─────────────┴─────────────┴─────────────────┘
```

### 5.2 Context Details

#### Context 01: Company

```yaml
BOUNDED_CONTEXT: Company

ENTITIES:
  - Company
    attributes:
      - company_id: UUID
      - name: string
      - industry: string
      - country: string
      - currency: Currency
      - fiscal_year_end: Month

AGGREGATES:
  - Company (Aggregate Root)
      └── FinancialStatements[]
      └── MarketData
      └── CapitalStructure
      └── Valuations[]

DOMAIN_EVENTS:
  - CompanyCreated
  - CompanyUpdated
  - IndustryChanged
```

#### Context 02: Security

```yaml
BOUNDED_CONTEXT: Security

ENTITIES:
  - Security
    attributes:
      - security_id: UUID
      - ticker: string
      - security_type: SecurityType (Stock, Bond, Option)
      - exchange: string
      - currency: Currency

AGGREGATES:
  - Security (Aggregate Root)
      └── PriceHistory[]
      └── Positions[]

DOMAIN_EVENTS:
  - SecurityListed
  - PriceUpdated
```

#### Context 03: FinancialStatement

```yaml
BOUNDED_CONTEXT: FinancialStatement

ENTITIES:
  - FinancialStatement
    attributes:
      - statement_id: UUID
      - company_id: UUID
      - period: Period
      - statement_type: StatementType (Income, Balance, CashFlow)

VALUE_OBJECTS:
  - IncomeStatement
      └── revenue: Money
      └── cogs: Money
      └── ebit: Money
      └── ebitda: Money
      └── net_income: Money
      └── taxes: Money

  - BalanceSheet
      └── cash: Money
      └── debt: Money
      └── equity: Money
      └── current_assets: Money
      └── current_liabilities: Money

  - CashFlowStatement
      └── operating_cf: Money
      └── capex: Money
      └── depreciation: Money
      └── fcf: Money

DOMAIN_EVENTS:
  - StatementUploaded
  - StatementPeriodChanged
```

#### Context 04: MarketData

```yaml
BOUNDED_CONTEXT: MarketData

VALUE_OBJECTS:
  - Price
      └── amount: decimal
      └── currency: Currency
      └── date: date

  - MarketCapitalization
      └── price: Price
      └── shares_outstanding: decimal

  - Beta
      └── value: decimal
      └── levered: boolean
      └── source: string

  - RiskFreeRate
      └── rate: percentage
      └── tenor: string (10Y, 5Y)

  - EquityRiskPremium
      └── value: percentage
      └── country: string

DOMAIN_EVENTS:
  - PriceUpdated
  - MarketDataRefreshed
```

#### Context 05: Risk

```yaml
BOUNDED_CONTEXT: Risk

VALUE_OBJECTS:
  - Beta
      └── unlevered_beta: decimal
      └── levered_beta: decimal
      └── beta_source: BetaSource (Regression, CAPM, ADR)

  - MarketRiskPremium
      └── erp: percentage
      └── country_risk_premium: percentage

  - CountryRisk
      └── country_code: string
      └── risk_premium: percentage
      └── rating: CreditRating

CALCULATION_RESULTS:
  - CostOfEquity (CAPM)
      inputs: [risk_free_rate, beta, erp]
      formula: "rf + beta * erp"

DOMAIN_SERVICES:
  - BetaCalculationService
      methods:
        - calculate_unlevered_beta(levered_beta, de_ratio, tax_rate)
        - calculate_levered_beta(unlevered_beta, de_ratio, tax_rate)
        - calculate_beta_from_regression(returns, market_returns)
```

#### Context 06: CapitalStructure

```yaml
BOUNDED_CONTEXT: CapitalStructure

VALUE_OBJECTS:
  - DebtToEquity
      └── ratio: decimal

  - DebtToCapital
      └── ratio: decimal

  - CapitalWeights
      └── equity_weight: percentage
      └── debt_weight: percentage
      └── preferred_weight: percentage

  - CreditRating
      └── rating: string (AAA, AA, A, BBB, ...)
      └── outlook: string (Positive, Negative, Stable)

AGGREGATES:
  - CapitalStructure (Aggregate Root)
      └── company_id: UUID
      └── debt: Money
      └── equity: Money
      └── preferred: Money
      └── weights: CapitalWeights
      └── rating: CreditRating

DOMAIN_SERVICES:
  - CapitalStructureService
      methods:
        - calculate_weights(market_values)
        - estimate_optimal_structure(financials)

DOMAIN_EVENTS:
  - CapitalStructureChanged
  - CreditRatingChanged
```

#### Context 07: CostOfCapital

```yaml
BOUNDED_CONTEXT: CostOfCapital

VALUE_OBJECTS:
  - CostOfEquity
      └── rate: percentage
      └── method: CalculationMethod

  - CostOfDebt
      └── pre_tax_rate: percentage
      └── after_tax_rate: percentage
      └── method: CalculationMethod

  - WACC
      └── rate: percentage
      └── components: [CostOfEquity, CostOfDebt, Weights]

CALCULATION_RESULTS:
  - WACC
      inputs: [cost_of_equity, cost_of_debt, weights, tax_rate]
      formula: "we * ke + wd * kd * (1-t)"

DOMAIN_SERVICES:
  - WACCService
      methods:
        - calculate_wacc(cost_of_equity, cost_of_debt, weights, tax_rate)
        - calculate_cost_of_equity(risk_free, beta, erp)
        - calculate_cost_of_debt(rating, risk_free)

VALIDATIONS:
  - "WACC must be between 0% and 50%"
  - "Cost of equity must be positive"
  - "Weights must sum to 100%"
```

#### Context 08: Forecast

```yaml
BOUNDED_CONTEXT: Forecast

ENTITIES:
  - ForecastScenario
    attributes:
      - scenario_id: UUID
      - scenario_type: ScenarioType (Bear, Base, Bull)
      - company_id: UUID

VALUE_OBJECTS:
  - RevenueForecast
      └── base_revenue: Money
      └── growth_rate: percentage
      └── projected_revenues: Map[Year, Money]

  - MarginForecast
      └── ebitda_margin: percentage
      └── net_margin: percentage
      └── tax_rate: percentage

  - TerminalGrowthRate
      └── rate: percentage
      └── rationale: string

AGGREGATES:
  - Forecast (Aggregate Root)
      └── scenario: ForecastScenario
      └── revenues: RevenueForecast[]
      └── margins: MarginForecast[]
      └── terminal_growth: TerminalGrowthRate
      └── forecast_period: Period

DOMAIN_EVENTS:
  - ForecastCreated
  - ForecastUpdated
```

#### Context 09: CashFlow

```yaml
BOUNDED_CONTEXT: CashFlow

VALUE_OBJECTS:
  - FCFF (Free Cash Flow to Firm)
      └── ebit: Money
      └── tax_rate: percentage
      └── depreciation: Money
      └── capex: Money
      └── change_in_working_capital: Money
      formula: "EBIT * (1-tax) + D&A - CapEx - ΔWC"

  - FCFE (Free Cash Flow to Equity)
      └── fcff: Money
      └── net_borrowing: Money
      formula: "FCFF - Net Borrowing"

  - WorkingCapitalChange
      └── accounts_receivable_change: Money
      └── inventory_change: Money
      └── accounts_payable_change: Money

CALCULATION_RESULTS:
  - OperatingCashFlow
  - InvestmentCashFlow
  - FinancingCashFlow

DOMAIN_SERVICES:
  - CashFlowService
      methods:
        - calculate_fcff(ebit, tax, depreciation, capex, wc_change)
        - calculate_fcfe(fcff, net_borrowing)
        - project_cash_flows(forecast, assumptions)
```

#### Context 10: Valuation (DCF)

```yaml
BOUNDED_CONTEXT: Valuation

ENTITIES:
  - ValuationCase
    attributes:
      - valuation_id: UUID
      - company_id: UUID
      - valuation_date: date
      - methodology: ValuationMethod (DCF, DD, Comparables)

VALUE_OBJECTS:
  - DiscountedCashFlow
      └── forecast_cash_flows: FCFF[]
      └── discount_rate: WACC
      └── terminal_growth: TerminalGrowthRate
      └── terminal_value: Money
      └── pv_of_cash_flows: Money

  - EnterpriseValue
      └── pv_of_forecast: Money
      └── pv_of_terminal: Money

  - EquityValue
      └── enterprise_value: Money
      └── debt: Money
      └── cash: Money
      └── minority_interest: Money
      formula: "EV - Debt + Cash - Minority"

  - ValuePerShare
      └── equity_value: Money
      └── shares_outstanding: decimal

AGGREGATES:
  - DCFValuation (Aggregate Root)
      └── valuation_id: UUID
      └── forecast: Forecast
      └── wacc: WACC
      └── cash_flows: FCFF[]
      └── terminal_value: TerminalValue
      └── enterprise_value: EnterpriseValue
      └── equity_value: EquityValue
      └── value_per_share: ValuePerShare

DOMAIN_SERVICES:
  - DCFValuationService
      methods:
        - calculate_terminal_value(fcf, growth_rate, wacc)
        - discount_cash_flows(cash_flows, wacc)
        - calculate_enterprise_value(pv_forecast, pv_terminal)
        - calculate_equity_value(ev, debt, cash)

DOMAIN_EVENTS:
  - ValuationCompleted
  - ValuationScenarioCreated
```

#### Context 11: RelativeValuation (Multiples)

```yaml
BOUNDED_CONTEXT: RelativeValuation

VALUE_OBJECTS:
  - EquityMultiple
      └── type: MultipleType (PE, PBV, PS, PEG)
      └── value: decimal
      └── numerator: Money
      └── denominator: Money

  - EnterpriseMultiple
      └── type: MultipleType (EV/EBITDA, EV/EBIT, EV/Sales, EV/FCF)
      └── value: decimal
      └── numerator: Money (EV)
      └── denominator: Money (EBITDA, etc.)

  - ComparableSet
      └── comparables: Company[]
      └── median_multiple: decimal
      └── mean_multiple: decimal

CALCULATION_RESULTS:
  - ImpliedValueFromMultiples
      └── multiple_type: string
      └── comparable_multiple: decimal
      └── target_metric: Money
      └── implied_value: Money

DOMAIN_SERVICES:
  - MultiplesService
      methods:
        - calculate_pe(price, earnings)
        - calculate_ev_ebitda(ev, ebitda)
        - find_comparable_companies(company, criteria)
        - derive_implied_value(multiple, target_metric)
```

#### Context 12: Portfolio

```yaml
BOUNDED_CONTEXT: Portfolio

ENTITIES:
  - Portfolio
    attributes:
      - portfolio_id: UUID
      - name: string
      - currency: Currency

  - Position
    attributes:
      - position_id: UUID
      - security_id: UUID
      - quantity: decimal
      - average_cost: Money
      └── current_value: Money

  - Order
    attributes:
      - order_id: UUID
      - security_id: UUID
      - order_type: OrderType (Buy, Sell)
      - quantity: decimal
      └── price: Money

AGGREGATES:
  - Portfolio (Aggregate Root)
      └── positions: Position[]
      └── cash_balance: Money
      └── total_value: Money
      └── returns: PortfolioReturns

DOMAIN_SERVICES:
  - PortfolioService
      methods:
        - calculate_position_value(security, quantity)
        - calculate_portfolio_value(positions)
        - calculate_returns(positions, current_prices)

DOMAIN_EVENTS:
  - PositionOpened
  - PositionClosed
  - OrderExecuted
```

#### Context 13: M&A

```yaml
BOUNDED_CONTEXT: MAndA

ENTITIES:
  - Acquisition
    attributes:
      - acquisition_id: UUID
      - target_company_id: UUID
      - acquirer_company_id: UUID
      - announcement_date: date
      └── deal_value: Money

VALUE_OBJECTS:
  - Synergy
      └── revenue_synergy: Money
      └── cost_synergy: Money
      └── total_synergy: Money

  - AcquisitionPremium
      └── deal_price: Money
      └── unaffected_price: Money
      └── premium_percentage: percentage

AGGREGATES:
  - Acquisition (Aggregate Root)
      └── target_company: Company
      └── acquirer: Company
      └── deal_value: Money
      └── synergies: Synergy[]
      └── financing: FinancingStructure
      └── acquisition_premium: AcquisitionPremium

DOMAIN_SERVICES:
  - MAndAService
      methods:
        - calculate_acquisition_premium(deal_price, unaffected_price)
        - calculate_synergy_value(revenue_synergy, cost_synergy)
        - analyze_lbo(company, debt_ratio, exit_multiple)
```

#### Context 14: RealOptions

```yaml
BOUNDED_CONTEXT: RealOptions

VALUE_OBJECTS:
  - OptionType
      └── type: Expand | Delay | Abandon | Flexibility | Project

  - OptionParameters
      └── underlying_value: Money
      └── exercise_price: Money
      └── time_to_expiration: Year
      └── volatility: percentage
      └── risk_free_rate: percentage

  - OptionValue
      └── value: Money
      └── method: BlackScholes | Binomial | MonteCarlo

AGGREGATES:
  - RealOption (Aggregate Root)
      └── option_id: UUID
      └── option_type: OptionType
      └── underlying_asset: string
      └── parameters: OptionParameters
      └── calculated_value: OptionValue

DOMAIN_SERVICES:
  - RealOptionService
      methods:
        - calculate_expansion_option(underlying, exercise_price, volatility, time)
        - calculate_abandonment_option(underlying, salvage_value, time)
        - calculate_delay_option(underlying, exercise_price, time, volatility)
```

#### Context 15: Scenario

```yaml
BOUNDED_CONTEXT: Scenario

ENTITIES:
  - AnalysisSession
    attributes:
      - session_id: UUID
      - analyst_id: UUID
      - created_at: datetime
      └── status: AnalysisStatus

VALUE_OBJECTS:
  - ScenarioSet
      └── bear_scenario: ForecastScenario
      └── base_scenario: ForecastScenario
      └── bull_scenario: ForecastScenario

  - SensitivityAnalysis
      └── variable: string
      └── base_value: decimal
      └── low_value: decimal
      └── high_value: decimal
      └── impact_on_value: Map[value, result]

AGGREGATES:
  - Analysis (Aggregate Root)
      └── company: Company
      └── current_valuation: ValuationCase
      └── scenario_set: ScenarioSet
      └── sensitivity_analysis: SensitivityAnalysis[]

DOMAIN_EVENTS:
  - AnalysisStarted
  - ScenarioAdded
  - SensitivityAnalysisCompleted
```

---

## 6. EXTRACTION WORKFLOW

### Phase 1: Excel Archaeology

```
Bước 1.1: Đọc tất cả Excel files
├── Liệt kê files trong damodaran/
├── Đọc từng file (.xls + .xlsx)
└── Extract: sheets, rows, cells, formulas

Bước 1.2: Classify từng cell
├── Input cells (màu vàng, user nhập)
├── Output cells (formula, tính toán)
├── Assumption cells (hardcoded values)
└── Label cells (text mô tả)

Bước 1.3: Tạo Evidence Catalog
├── Workbook Evidence
├── Sheet Evidence
├── Cell Evidence
└── Formula Evidence
```

### Phase 2: Concept Catalog

```
Bước 2.1: Semantic Mapping
├── Map label → Financial Concept
├── Map formula → Calculation
└── Map output → Result

Bước 2.2: Merge Concepts
├── fcffst.xls
├── fcff2st.xls
├── fcffginzu.xlsx
├── fcffsimpleginzu.xlsx
└── MERGE → FCFF Concept

Bước 2.3: Tạo Concept Catalog
├── Concept Definition
├── Concept Sources (từ哪些 Excel)
├── Concept Inputs
├── Concept Outputs
└── Concept Relationships
```

### Phase 3: Domain Model

```
Bước 3.1: DDD Classification
├── ENTITY
├── VALUE_OBJECT
├── CALCULATION_RESULT
├── ASSUMPTION
├── REFERENCE_DATA
├── DOMAIN_SERVICE
├── DOMAIN_EVENT
└── AGGREGATE

Bước 3.2: Define Aggregates
├── Company Aggregate
├── FinancialStatement Aggregate
├── Valuation Aggregate
├── CapitalStructure Aggregate
└── Portfolio Aggregate

Bước 3.3: Define Relationships
├── Association
├── Aggregation
├── Composition
└── Dependency
```

### Phase 4: Relationship Graph

```
Bước 4.1: Map Calculation Flow
├── Revenue → EBIT → NOPAT
├── NOPAT → FCFF → PV(FCFF)
├── Terminal Value → Enterprise Value
└── Enterprise Value → Equity Value

Bước 4.2: Map Domain Dependencies
├── Valuation depends on CashFlow
├── CashFlow depends on FinancialStatement
├── FinancialStatement depends on Company
└── MarketData is shared across contexts

Bước 4.3: Tạo Domain Map Artifact
├── Bounded Context Map
├── Context Relationships
└── Integration Patterns
```

---

## 7. OUTPUT ARTIFACTS

### Artifact 1: Excel Evidence Catalog

```
.claude/archive/docs/excel/damodaran/
├── evidence-catalog.md
└── workbook-evidence/
    ├── wacccalc.yaml
    ├── capstru.yaml
    ├── fcffginzu.yaml
    └── ...
```

### Artifact 2: Financial Concept Catalog

```
.claude/archive/docs/excel/damodaran/
├── concept-catalog.md
└── concepts/
    ├── revenue.yaml
    ├── ebit.yaml
    ├── wacc.yaml
    └── ...
```

### Artifact 3: DDD Domain Map

```
.domain/
├── 01-company/
│   ├── company.yaml
│   └── company.events.yaml
├── 02-security/
├── 03-financial-statement/
├── 04-market-data/
├── 05-risk/
├── 06-capital-structure/
├── 07-cost-of-capital/
├── 08-forecast/
├── 09-cash-flow/
├── 10-valuation/
├── 11-relative-valuation/
├── 12-portfolio/
├── 13-mna/
├── 14-real-options/
└── 15-scenario/
```

### Artifact 4: Relationship Graph

```
.domain/
├── context-map.yaml
├── relationship-graph.yaml
└── calculation-flow.yaml
```

---

## 8. EXAMPLE OUTPUT

### Example: WACC Extraction

**Input (wacccalc.xls):**

```
R23: Riskfree Rate = 0.025
R26: ERP = 0.07127
R32: Pre-tax Cost of Debt = 0.035
R40: Tax Rate = 0.40
R59: Levered Beta = 1.1124
R62: Market Value Equity = 90334.71
R63: Market Value Debt = 2186.75
R64: WACC = 0.1023
```

**Output (Domain Model):**

```yaml
# Domain: CostOfCapital

AGGREGATE: CostOfCapital (Aggregate Root)
  └── company_id: UUID
  └── wacc_rate: Percentage (CALCULATION_RESULT)
  └── cost_of_equity: Percentage (CALCULATION_RESULT)
  └── cost_of_debt_after_tax: Percentage (CALCULATION_RESULT)

VALUE_OBJECTS:
  - RiskFreeRate (REFERENCE_DATA)
      └── value: 0.025
      └── tenor: "10Y"

  - EquityRiskPremium (REFERENCE_DATA)
      └── value: 0.07127

  - Beta (MARKET_DATA)
      └── levered: 1.1124
      └── unlevered: 0.8715

  - CapitalWeights (VALUE_OBJECT)
      └── equity_weight: 0.9764
      └── debt_weight: 0.0236

  - TaxRate (ASSUMPTION)
      └── marginal_rate: 0.40

CALCULATION_RESULTS:
  - CostOfEquity
      inputs: [risk_free_rate, beta, erp]
      formula: "rf + beta * erp"
      value: 0.1043

  - CostOfDebtAfterTax
      inputs: [pre_tax_cost_of_debt, tax_rate]
      formula: "kd * (1 - t)"
      value: 0.021

  - WACC
      inputs: [cost_of_equity, cost_of_debt_after_tax, weights]
      formula: "we * ke + wd * kd * (1-t)"
      value: 0.1023

DOMAIN_SERVICE: WACCService
  methods:
    calculate_wacc(cost_of_equity, cost_of_debt, weights, tax_rate) -> Percentage
    calculate_cost_of_equity(rf, beta, erp) -> Percentage
    estimate_cost_of_debt(rating) -> Percentage

VALIDATIONS:
  - "WACC must be positive"
  - "WACC must be less than 50%"
  - "Beta must be positive"
  - "ERP must be non-negative"

DOMAIN_EVENTS:
  - WACCCalculated
      attributes: [company_id, wacc_rate, calculated_at]

RELATIONSHIPS:
  - Company "1" --- "has" ---> CostOfCapital
  - CostOfCapital "uses" ---> Beta (from Risk context)
  - CostOfCapital "uses" ---> CapitalStructure
```

---

## 9. STOP CONDITION

```
DONE khi:
  [ ] Tất cả 41 Excel files đã được extract
  [ ] Evidence Catalog hoàn chỉnh
  [ ] Concept Catalog hoàn chỉnh
  [ ] DDD Domain Map hoàn chỉnh (15 bounded contexts)
  [ ] Relationship Graph hoàn chỉnh
  [ ] Mỗi concept có: definition, sources, inputs, outputs, relationships

NOT DONE khi:
  - Còn Excel file chưa extract
  - Còn concept chưa classified
  - Còn relationship chưa mapped
```

---

## 10. NEXT: uk-business

Sau khi uk-damodaran hoàn thành → chuyển cho uk-business:

```
uk-damodaran (extract)
    ↓
uk-business (detail design)
    ↓
    - Entity detail (attributes, invariants)
    - Service method signatures
    - Event definitions
    - Validation rules
    ↓
uk-design (HTML)
    ↓
uk-code-* (implement)
```

---

**Mục tiêu cuối cùng:**
```
Damodaran Excel (nguồn học)
    ↓
Domain Model (chuẩn DDD)
    ↓
Investment Analysis System (tốt hơn Excel)
```
