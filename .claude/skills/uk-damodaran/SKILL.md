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
domain: INVESTMENT
status: ACTIVE
inputs: [41 Damodaran Excel workbooks]
outputs: [EXTRACTION_MATRIX, CONCEPT_CATALOG, DOMAIN_MAP, RELATIONSHIP_GRAPH in archive/docs/excel/]
depends_on: [uk-doc, uk-research]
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

### Đã hoàn thành (2026-10-03 · index cập nhật 2026-10-04)

**4 artifact gốc** — output chính thức của skill này:

| # | Artifact | File | Dòng | Status |
|---|----------|------|------|--------|
| 1 | Extraction Matrix | `archive/docs/excel/EXTRACTION_MATRIX.md` | 985 | ✅ Complete |
| 2 | Concept Catalog | `archive/docs/excel/FINANCIAL_CONCEPT_CATALOG.md` | 848 | ✅ Complete |
| 3 | DDD Domain Map | `archive/docs/excel/DDD_DOMAIN_MAP.md` | 1371 | ✅ Complete |
| 4 | Relationship Graph | `archive/docs/excel/CONCEPT_RELATIONSHIP_GRAPH.md` | 1103 | ✅ Complete |

**6 artifact bổ sung** — sinh ở layer sau, **không** nằm trong 4 artifact gốc.
Phải biết để không tạo trùng lặp:

| Artifact | File | Dòng | Giá trị duy nhất — không có ở artifact gốc |
|----------|------|------|--------------------------------------------|
| Domain Extraction | `archive/docs/excel/DAMODARAN_DOMAIN_EXTRACTION.md` | 2048 | Cell-level evidence — nguồn cho mọi audit |
| Domain Audit | `archive/docs/excel/DAMODARAN_DOMAIN_AUDIT.md` | 352 | **BC-1…15 map + 24 cờ `MISSING` + quality ★** |
| Catalog Gap Analysis | `archive/docs/excel/DAMODARAN_CATALOG_GAP_ANALYSIS.md` | 802 | Coverage theo **từng Excel file** (không theo domain) |
| BC Integration Plan | `archive/docs/excel/BOUNDED_CONTEXT_INTEGRATION_PLAN.md` | 1418 | **Code-grounded nhất** — FormulaCatalog band + dependency matrix + effort |
| Business Workflows Vision | `archive/docs/excel/DAMODARAN_BUSINESS_WORKFLOWS_VISION.md` | 526 | 8 workflow end-to-end (vision, không phải authority) |
| BC input/formula catalog | `skills/uk-doc/damodaran-input-formula-bc-map.md` | 3070 | **CANONICAL BC-N catalog** — xem §5.1 |

> Tất cả đều ở `archive/` = **derived evidence**, không phải SoT.
> Xem `investment-architecture/ARCHITECTURE.md` §53 CANONICAL SOURCE AUTHORITY.
> ⚠️ **24 Excel file được reference nhưng chưa tải** (liệt kê trong `DAMODARAN_DOMAIN_AUDIT.md`)
> → BC-15 Private Firm = **0 evidence**.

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
    """Extract structural general-info from a single workbook."""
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

## 5. BOUNDED CONTEXTS — AUTHORITY LÀ `uk-doc`, KHÔNG PHẢI FILE NÀY

> **Consolidated 2026-10-04.** Section này **không còn là BC map**. 600 dòng nội dung cũ
> (15 "Domains") đã bị thay bằng pointer. Lý do: file này và
> `uk-doc/damodaran-input-formula-bc-map.md` định nghĩa **hai hệ thống khác nhau** dưới
> cùng cái tên "bounded context" → conflict không thể resolve bằng cách chọn bừa.

### 5.1 BC-1…BC-15 là SUBDOMAIN, không phải BOUNDED CONTEXT

Canonical: [`uk-doc/damodaran-input-formula-bc-map.md`](../uk-doc/damodaran-input-formula-bc-map.md)
§4.1 — bảng 15 dòng: `BC · Subdomain · Inputs · Formulas · Outputs · Priority`.

| BC | Subdomain | Priority | Code đã có |
|----|-----------|----------|-----------|
| BC-1 | Cost of Capital | P1 | `formula/capital` ✅ |
| BC-2 | Capital Structure | P1 | `formula/capitalstructure` ✅ |
| BC-3 | Firm Valuation — FCFF | P1 | `formula/models` (partial) |
| BC-4 | Firm Valuation — FCFE | P1 | `formula/models` (partial) |
| BC-5 | Equity Valuation — DDM | P2 | ❌ |
| BC-6 | Relative Valuation | P2 | `formula/models` ✅ |
| BC-7 | Capital Budgeting | P1 | `formula/budgeting` ✅ |
| BC-8 | LBO & M&A | P2 | `formula/cbm` (partial) |
| BC-9 | Financial Options | P1 | `formula/options` ✅ |
| BC-10 | Real Options | P2 | `formula/trinomial` (partial) |
| BC-11 | Risk & Beta | P2 | `formula/risk` ✅ |
| BC-12 | Credit Risk | P2 | `formula/credit` ✅ |
| BC-13 | Duration | P3 | ❌ |
| BC-14 | Dividend Policy | P3 | ❌ |
| BC-15 | Private Firm | P4 | ❌ — **4 Excel file MISSING** |

**Tại sao là subdomain, không phải bounded context** — theo
`.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md` R-102, cần **1 trong 4** tiêu chí:

| Tiêu chí R-102 | Thực tế ở project này |
|---|---|
| Language conflict | ❌ Không — dùng chung ubiquitous language (FCFF · WACC · EV · CapitalInvested) |
| Team autonomy | ❌ Không — 1 team, 1 skill (`uk-doc` → `uk-business`) |
| Independent deployment | ❌ Không — **1 deployment unit duy nhất**: `fn.ctx/func` |
| Consistency boundary | ❌ Không — FCFF / FCFE / EVA **dùng chung** `CapitalInvested` để reconcile |

→ Cả 15 là **capability của MỘT bounded context** (`Corporate Finance Valuation`).
Theo R-101: *subdomain được **khám phá**, bounded context được **thiết kế***.
`BC-N` là **số thứ tự trong catalog nghiên cứu**, không phải identity của context.

Số BC-N giống nhau ở 3 file — đây là **cùng một map** kể 3 lần, không phải 3 map:
`archive/docs/excel/DAMODARAN_DOMAIN_AUDIT.md` §"BOUNDED CONTEXT MAP" (thêm cột
file + quality + MISSING flag) · `uk-doc` map (đầy đủ 15 + input/formula/output) ·
`uk-business/domain/damodaran-bc-domain.md` (chi tiết entity/VO/UC/DTO cho BC-1/3/4/9).

### 5.2 Phân loại theo R-101 (subdomain type)

| BC-N | Type | Căn cứ |
|------|------|--------|
| BC-1, BC-2, BC-3, BC-4, BC-5, BC-9, BC-10 | **Core** | Công thức quyết định giá trị. Dùng sai → ra giá trị sai → lỗi quyết định đầu tư. |
| BC-6, BC-7, BC-8, BC-11, BC-12, BC-13, BC-14 | **CHƯA CHỐT** | Core hoặc Generic — cần business decision. Xem §11 OPEN QUESTION. |

### 5.3 7 concept trong section cũ KHÔNG có Excel nào

Section 5 cũ liệt kê 15 "Domain". 8 cái trùng BC-1…15; **7 cái còn lại không có một
dòng Excel nào và phần lớn không có code**:

| Concept cũ | Có Excel? | Có code? | Trạng thái ĐÚNG |
|------------|-----------|----------|-----------------|
| CostOfCapital · CapitalStructure · Valuation | ✅ BC-1/2/3 | ✅ | → BC-1 / BC-2 / BC-3 |
| RelativeValuation | ✅ BC-6 | ✅ `formula/models` | → BC-6 |
| M&A | ✅ BC-8 | ✅ `formula/cbm` | → BC-8 |
| RealOptions | ✅ BC-9/10 | ✅ `formula/options` | → BC-9 / BC-10 |
| Risk | ✅ BC-11/12 | ✅ `formula/risk`, `credit` | → BC-11 / BC-12 |
| **Company** | ❌ | ❌ | **CANDIDATE DOMAIN** — chưa có evidence |
| **Security** | ❌ | ❌ | **CANDIDATE DOMAIN** — chưa có code |
| **FinancialStatement** | ❌ | ✅ `formula/statements` | **CANDIDATE DOMAIN** |
| **MarketData** | ❌ | ❌ | **CANDIDATE DOMAIN** |
| **Portfolio** | ❌ | ✅ `formula/portfolio` | **CANDIDATE DOMAIN** |
| **Forecast** | ❌ | ✅ `ffr.dom.cashflow.CashFlowForecast` | → thuộc BC **`ffr`** (đã có code) |
| **CashFlow** | ❌ | ✅ `ffr.dom.cashflow` | → thuộc BC **`ffr`** (đã có code) |
| **Scenario** | ❌ | ✅ `formula/scenario` | **CALCULATION MODULE** — không phải domain |

`Company` / `Security` / `FinancialStatement` / `MarketData` / `Portfolio` chỉ được
nâng lên **domain** khi có evidence (Excel **hoặc** runtime code). Xem
`investment-architecture/ARCHITECTURE.md` §4.

### 5.4 `fn.ctx/func` KHÔNG phải bounded context

`uk.fn/fn.ctx/func` có **0 entity · 0 repository · 0 invariant · 0 state** (verified
2026-10-04). Theo **R-105.2** (pure calculation trên domain concept) và **R-101**
(Generic — solution có sẵn, `FormulaCatalog` #1–521), nó là **Shared Calculation
Kernel**, không phải BC. `fn.ctx/func` là **tên container**, không phải identity.

Bằng chứng đối chiếu: `ffr/dom/` có 6 AggregateRoot/Entity + 4 repository thật →
đó mới là bounded context duy nhất đã implement.

### 5.5 Domain event — đã sửa

Section cũ liệt kê `CompanyUpdated`, `IndustryChanged`, `PriceUpdated`,
`StatementUploaded`, `StatementPeriodChanged`. **Tất cả vi phạm R-106**:
*"Not every CRUD update. Not `PortfolioUpdated` for every field change."*

Event hợp lệ phải nêu **business significance**:

```
ValuationCompleted            CapitalStructureRecalculated
CostOfCapitalRefreshed        ReconciliationFailed  (|EVA_EV−FCFF_EV|/FCFF_EV > 1%)
CashFlowActualRecorded        DividendReceived
```

Danh sách event + payload + event type (Private/Public/Notification/ECST) cho
BC-1/3/4/9: `uk-business/domain/damodaran-bc-domain.md` §e.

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

## 7. OUTPUT ARTIFACTS — ĐƯỜNG DẪN THẬT

> **Fixed 2026-10-04.** Section cũ trỏ `.domain/` — thư mục **không tồn tại**. Toàn bộ output
> thật nằm ở `archive/docs/excel/`. Đường dẫn YAML dưới đây là **thiết kế dự kiến**, chưa
> được tạo — đừng đi tìm.

### Artifact 1: Excel Evidence Catalog — ✅ ĐÃ TẠO

```
.claude/archive/docs/excel/
├── damodaran/                 ← 41 file Excel gốc (2.8 MB) + README
├── DAMODARAN_DOMAIN_EXTRACTION.md   ← cell-level evidence cho từng file
├── EXTRACTION_MATRIX.md             ← workbook/sheet/cell/formula/input/output
└── DAMODARAN_DOMAIN_AUDIT.md        ← verification vs extraction + 24 cờ MISSING
```

### Artifact 2: Financial Concept Catalog — ✅ ĐÃ TẠO

```
.claude/archive/docs/excel/
├── FINANCIAL_CONCEPT_CATALOG.md     ← concept/definition/source/inputs/outputs
└── DAMODARAN_CATALOG_GAP_ANALYSIS.md ← coverage theo từng Excel file
```

### Artifact 3: Domain Map — ✅ ĐÃ TẠO, nhưng **KHÔNG phải BC map**

```
.claude/archive/docs/excel/
├── DDD_DOMAIN_MAP.md                 ← 9 context, DCF-centric. ARCHIVE, không phải SoT.
└── (canonical BC-N catalog)
    .claude/skills/uk-doc/damodaran-input-formula-bc-map.md §4.1  ← 15 dòng
```

> ⚠️ `DDD_DOMAIN_MAP.md` có **9** context, **không phải 15**. Nhiều tài liệu cũ (vd
> `.claude/MEMORY.md`) ghi sai là 15 → đã sửa ở batch này.
> Số BC ở 3 file là **cùng một map** kể 3 lần, xem §5.1.

### Artifact 4: Relationship Graph — ✅ ĐÃ TẠO

```
.claude/archive/docs/excel/CONCEPT_RELATIONSHIP_GRAPH.md
└── DCF chain · WACC · EVA · LBO · Real Options · input→output tracing
```

### Artifact 5: Code Integration Plan — ✅ ĐÃ TẠO

```
.claude/archive/docs/excel/BOUNDED_CONTEXT_INTEGRATION_PLAN.md
├── §1  FormulaCatalog band #1–521 (đã verify khớp code)
├── §2  Damodaran gap analysis + formula collision
├── §9  Cross-file dependency matrix
└── §11 Priority + effort estimate
```

### Artifact 6: Workflow Vision — ✅ ĐÃ TẠO

```
.claude/archive/docs/excel/DAMODARAN_BUSINESS_WORKFLOWS_VISION.md
└── 8 workflow end-to-end. Vision layer — KHÔNG dùng làm authority.
```

### Quy tắc path

| Loại | Path | Authority |
|------|------|-----------|
| Raw Excel (evidence gốc) | `.claude/archive/docs/excel/damodaran/*.xls` | **A — verified external** |
| Derived markdown | `.claude/archive/docs/excel/*.md` | Derived — **không** phải SoT |
| BC-N catalog | `.claude/skills/uk-doc/damodaran-input-formula-bc-map.md` | **Canonical** cho BC-N |
| Entity/VO/UC/DTO chi tiết | `.claude/skills/uk-business/domain/damodaran-bc-domain.md` | Canonical cho BC-1/3/4/9 |
| Entity/rule quyết định | `.claude/skills/investment-architecture/ARCHITECTURE.md` §8A | **Design SoT** |
| Số học thực thi | `uk.fn/fn.ctx/func/dom/formula/formula_catalog.py` | **Runtime SoT** |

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
  [ ] DDD Domain Map hoàn chỉnh (9 context — xem §5.1, KHÔNG phải 15 BC)
  [ ] Relationship Graph hoàn chỉnh
  [ ] BC-N catalog (uk-doc §4.1) khớp với Domain Map — 15 dòng, 1 nguồn
  [ ] 24 Excel file MISSING đã được ghi nhận (chưa bắt buộc tải, phải ghi rõ)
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
