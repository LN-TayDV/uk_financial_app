# FRM-001 — Domain Design

> **Bounded Context**: FRM (Formula Management) — Formula Library sub-domain
> **Screen mapping**: FRM-001 (catalog list, main) → FRM-002 (formula editor) · FRM-101 (variable management) · FRM-102 (test execution)
> **Aggregate Root**: `Formula` (Aggregate Root) · **Entity**: `FormulaGroup`
> **Damodaran Refs**: STEP1_MASTER.md §E — 37 workbooks, 7,399 labeled formulas (#1–521)
> **Formula SSOT**: `.claude/fn-formula.md` §0 — `formula_module.py` = 27 enum matching 27 sub-packages

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | FRM (Formula Management) |
| Sub-domain | Formula Catalog (Formula Library) |
| Sub-domain Type | Core |
| Business Logic Pattern | Domain Model (formula = entity with expression + dependencies) |
| Architecture | Ports & Adapters (FE: Vue-TS / BE: Python Django) |
| Screen mapping | FRM-001 (catalog list, main) → FRM-002 (formula editor) · FRM-101 (variable management) · FRM-102 (test execution) |
| Child screens | FRM-002 (clone/edit formula) · FRM-102 (evaluate formula) |
| Parent screens | Menu: Cong thuc → Thu vien |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `FormulaLibraryAccessed` | Raised when FRM-001 screen is opened |
| `FormulaSearchPerformed` | Raised when user types search query or changes filters |
| `FormulaFilterApplied` | Raised when category or status filter changes |
| `FormulaDetailViewed` | Raised when user clicks a formula card (navigates to detail or expands panel) |
| `FormulaCalculationRequested` | Raised when "Tinh thu" is triggered from FRM-001 card |
| `FormulaCalculationCompleted` | Raised on successful formula evaluation |
| `FormulaCalculationFailed` | Raised when evaluation returns error (division by zero, NaN, overflow) |
| `FormulaCreated` | Raised when QTV creates a new formula (via FRM-002) |
| `FormulaUpdated` | Raised when formula expression or metadata is modified |
| `FormulaDeprecated` | Raised when QTV deprecates a formula |
| `FormulaCatalogRefreshed` | Raised when cache is invalidated |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| `Formula` | Aggregate Root — a named financial formula with expression, variables, and status | Maps to `FormulaCatalog` in `fn-formula.md` §0; #1–521 |
| `FormulaGroup` | Grouping entity — maps to `FormulaModule` enum in `formula_module.py` (27 modules) | 27 sub-packages in `fn-formula.md` §0 |
| `BieuThuc` | Expression string — e.g., `(E/V)*Re + (D/V)*Rd*(1-T)` | Used by formula evaluator (FRM-102) |
| `BienSo` | Variable token referenced in expression — maps `{maBien}` token to data-source path | Maps to `Formula101Variable` in FRM-101 |
| `TheLoai` | Category enum: RATIO / GROWTH / LEVERAGE / CASH_FLOW / CUSTOM | SPEC §7.4; aligns with Damodaran workbook groupings |
| `FormulaStatus` | Lifecycle badge: ACTIVE / DRAFT / DEPRECATED | SPEC §7.4 |
| `DamodaranRef` | Reference to Damodaran workbook formula number (e.g., #88 for WACC) | fn-formula.md §2a (wacccalc CoC E64) |
| `PhienBan` | Version string (v1, v2…) — incremented on each save | Audit trail in `FormulaDetailResponse` |

---

## 4. Value Objects

```typescript
// TheLoai — formula category
type TheLoai = 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';

// FormulaStatus — lifecycle state
type FormulaStatus = 'ACTIVE' | 'DRAFT' | 'DEPRECATED';

// BieuThuc — expression string (immutable value object)
interface BieuThuc {
    raw: string;           // Original expression string
    tokens: string[];      // Extracted variable tokens (operator-split)
    variableCount: number; // Count of distinct variables
    operatorCount: number; // Count of operators (+, -, *, /, ^)
}

// MoTa — bilingual description
interface MoTa {
    vn: string;  // Vietnamese description
    en?: string; // English description (optional)
}

// FormulaQuery — search/filter criteria
interface FormulaQuery {
    group?: string;               // FormulaModule enum name
    q?: string;                   // Free-text search (name, code, description)
    status?: FormulaStatus;
    theLoai?: TheLoai;
    page?: number;               // Default 1
    pageSize?: number;           // Default 20, max 100
}

// EvaluateRequest — calculation input
interface EvaluateRequest {
    formulaCode: string;
    variables: Record<string, number>; // maBien → value
    periodId?: string;
    companyId?: string;
}

// EvaluateResponse — calculation output
interface EvaluateResponse {
    formulaCode: string;
    result: number;
    unit: string;
    inputs: {
        code: string;
        value: number;
        source: 'USER_INPUT' | 'BCTC' | 'MARKET_DATA' | 'DEFAULT';
        period: string | null;
    }[];
    calculatedAt: string;
    isValid: boolean;
    validationErrors: string[];
}

// DependencyGraph — formula dependency chain
interface DependencyGraph {
    formulaId: string;
    dependencies: string[]; // Formula codes this formula depends on
}
```

---

## 5. Entity & Aggregate Root

### Formula (Aggregate Root)

```typescript
// FORMULA — Aggregate Root
// Source: `.claude/screens/FRM/001/a/entity/design.md` · `fn-formula.md` §0

interface Formula {
    // Identity
    maCongThuc: string;         // Primary key — e.g., "FRM.WACC.CAPM", "FRM.ROE.3FACTOR"
    tenCongThuc: string;        // Display name — unique per scope
    damodaranRef?: string;      // Damodaran formula number — e.g., "#88" for WACC

    // Classification
    theLoai: TheLoai;          // RATIO | GROWTH | LEVERAGE | CASH_FLOW | CUSTOM
    nhomCongThuc: string;      // FormulaModule enum name — maps to 27 modules

    // Expression
    bieuThuc: string;          // Expression string — e.g., "(E/V)*Re + (D/V)*Rd*(1-T)"
    bienSo: string[];          // Variable codes referenced in expression — e.g., ["E", "V", "Re", "Rd", "T"]

    // Metadata
    moTa: string;              // Vietnamese description
    phienBan: string;          // Version — "v1", "v2"... auto-incremented on save
    trangThai: FormulaStatus;  // ACTIVE | DRAFT | DEPRECATED

    // Audit
    createdAt: string;         // ISO timestamp
    createdBy: string;         // User who created
    updatedAt: string;          // ISO timestamp
    updatedBy?: string;         // User who last modified
    auditTrail?: AuditEntry[]; // Version history
}

interface AuditEntry {
    changedBy: string;
    changedAt: string;
    changeType: 'CREATE' | 'UPDATE' | 'DEPRECATE';
    previousValue?: string;
    newValue?: string;
}
```

**Key identity invariants:**
- `maCongThuc` is the sole identity key — globally unique across the catalog
- `tenCongThuc` must be unique per scope
- `bieuThuc` must be parseable by the expression evaluator
- `bienSo` must be a subset of the variable catalog (FRM-101 variables)
- `trangThai = 'DEPRECATED'` does not block execution (backward compatibility) but hides from CFO bind

---

## 6. Business Rules & Invariants

| Rule ID | Statement | Type |
|---|---|---|
| BR-FRM-001 | `TheLoai` must be one of: RATIO, GROWTH, LEVERAGE, CASH_FLOW, CUSTOM | Invariant |
| BR-FRM-002 | `FormulaStatus` must be one of: ACTIVE, DRAFT, DEPRECATED | Invariant |
| BR-FRM-003 | DRAFT formulas are visible only to KTT and QTV roles — filtered for CFO persona | Invariant |
| BR-FRM-004 | ACTIVE formulas with ACTIVE status are shown on CFO analysis screens | Invariant |
| BR-FRM-005 | DEPRECATED formulas are NOT shown in FRM-002 editor dropdowns | Invariant |
| BR-FRM-006 | DEPRECATED formulas ARE executable (backward compatibility) but show a deprecation warning | Invariant |
| BR-FRM-007 | DRAFT formulas CANNOT be calculated — POST /formulas/{id}/evaluate returns error | Invariant |
| BR-FRM-008 | `bieuThuc` must pass syntax validation before being saved (ALGO-002 in FRM-002) | Invariant |
| BR-FRM-009 | `bienSo` must reference only variables defined in the variable catalog (FRM-101) | Invariant |
| BR-FRM-010 | `PhienBan` is auto-incremented on every save (v1 → v2 → v3…) | Invariant |
| BR-FRM-011 | `maCongThuc` format must follow `{DOMAIN}.{NAME}.{VARIANT}` convention — e.g., FRM.WACC.CAPM | Business Rule |
| BR-FRM-012 | Division by zero in evaluation → returns `isValid=false` with error message | Calculation Rule |
| BR-FRM-013 | Result of NaN or Infinity → returns `isValid=false` with specific error | Calculation Rule |
| BR-FRM-014 | Formula number range: #1–#521 per `FormulaCatalog.MIN`/`MAX` in `formula_catalog.py` | Range Rule |

---

## 7. Domain State (LOCKED scenario)

```
FRM-001 Screen State (FE, reactive):
  formulas: Formula[]              — loaded at mount, filtered on search
  selectedFormula: Formula | null — current selection (detail panel)
  searchQuery: string             — free-text search input
  activeGroup: string | null      — tab filter (FormulaModule)
  activeStatus: FormulaStatus | null — status filter dropdown
  isLoading: boolean              — catalog loading indicator
  errorMessage: string | null     — error/success feedback
  calculateModalOpen: boolean     — "Tinh thu" modal visibility
  calculateInputs: Record<string, number> — variable values for evaluation
  calculateResult: EvaluateResponse | null — evaluation result

Lifecycle:
  mount() → searchFormulas()                    // Load all formulas (paginated)
  onSearchInput(q) → debounce → searchFormulas()  // Filter by name/code/description
  onGroupTabClick(group) → filter → searchFormulas() // Filter by FormulaModule
  onStatusFilter(status) → filter → searchFormulas() // Filter by status
  onRowClick(formula) → selectedFormula = formula  // Expand detail panel
  onCalculateClick() → calculateModalOpen = true   // Open evaluation modal
  onEvaluate(variables) → POST /formulas/{id}/evaluate → calculateResult

LOCKED: formulas[] is source-of-truth for FE mock.
  Real BE: GET /formulas?group=&q=&status= → BE becomes SSOT.
  Until then, formulas[] = full catalog from fn-formula.md §1–12.

Formula number → FormulaModule mapping (formula_module.py):
  #1-10   FINANCIAL_STATEMENTS   | #11-30  FINANCIAL_RATIOS    | #31-44  TIME_VALUE_OF_MONEY
  #45-52  BOND_VALUATION         | #53-61  STOCK_VALUATION     | #62-70  CAPITAL_BUDGETING
  #71-82  RISK_RETURN            | #83-90  COST_OF_CAPITAL      | #91-96  CAPITAL_STRUCTURE
  #97-105 WORKING_CAPITAL        | #106-112 OPTIONS             | #113-116 INTERNATIONAL
  #117-164 ADDITIONAL_CORE       | #165-185 CASH_FLOW_MGMT     | #186-205 CORPORATE_TAX
  #206-225 PORTFOLIO_MGMT       | #226-245 VALUATION_MODELS   | #246-255 IFRS16_LEASE
  #256-265 CREDIT_RISK           | #266-275 MONTE_CARLO        | #276-285 BANKING_METRICS
  #286-295 STRUCTURED_PRODUCTS   | #296-305 ESG_CARBON          | #306-338 RISK_EXTENDED
  #339-343 BOND_EXTENDED         | #344-349 STOCK_EXTENDED      | #350-358 RATIO_EXTENDED
  #359-363 TVM_EXTENDED          | #364-375 OPTIONS_EXTENDED    | #376-384 INTERNATIONAL_EXTENDED
  #385-393 CORE_EXTENDED         | #394-405 LEVERAGE_EXTENDED    | #406-430 ACADEMIC_FINANCE
  #431-438 PORTFOLIO_EXTENDED   | #439-444 VALUATION_EXTENDED  | #445-455 unassigned
  #456-490 CAPITAL_STRUCTURE_EXT | #491-495 unassigned           | #496-505 PORTFOLIO_MGMT_EXT
  #506-510 unassigned            | #511-519 STATISTICAL_DIAG   | #520-521 CBM_VALUATION_MODEL
```

---

## 8. Domain Service

```typescript
// TypeScript signatures (from SPEC.md §7 API)

class FormulaService {
    // UC-FRM-001: Search formula catalog
    searchFormulas(query: FormulaQuery): FormulaSearchResponse;

    // UC-FRM-002: View formula detail
    getFormulaDetail(formulaCode: string): FormulaDetailResponse;

    // UC-FRM-003: Evaluate formula
    evaluateFormula(request: EvaluateRequest): EvaluateResponse;

    // UC-FRM-003: Get dependency graph
    getDependencyGraph(formulaCode: string): DependencyGraph;
}

interface FormulaSearchResponse {
    formulas: {
        id: string;
        code: string;
        name: string;
        category: TheLoai;
        description: string;
        variableCount: number;
        status: FormulaStatus;
        version: string;
    }[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
    suggestions: string[];  // Levenshtein suggestions when no exact match
}

interface FormulaDetailResponse {
    formula: {
        id: string;
        code: string;
        name: string;
        category: TheLoai;
        expression: string;
        description: string;
        variables: {
            code: string;
            name: string;
            unit: string;
            source: string;
        }[];
        version: string;
        status: FormulaStatus;
        createdAt: string;
        updatedAt: string;
        auditTrail: AuditEntry[];
    };
}
```

---

## 9. Data Lineage

```
FRM-001 Data Sources:

Formula Catalog (SSOT — 510+ formulas)
  Source: fn-formula.md §0–12 — 37 Damodaran workbooks, 7,399 labeled formulas
  Modules: FormulaModule enum — 27 sub-packages covering all financial domains
  Key chains:
    §2a WACC: Rf → ERP → CRP → β_U → β_L → Ke → WACC (#83-90)
    §3 EVA: NOPAT → ROIC → Spread → EVA → EVA_TV → PV(EVA) (#155 variant)
    §4 DDM: DPS → Ke → P_0 (#160 Gordon; #161-163 2-stage; #164-167 3-stage)
    §6 NPV/IRR/XIRR: CF_t → NPV / IRR accept/reject (#62-70)
    §7 Risk: Sharpe / Beta / VaR / Duration (#71-82)
    §8 Equity Multiples: PE / PB / EV/EBITDA / EV/Sales / PEG (#11-30)

Variable Resolution
  Source: FRM-101 (Formula101Variable)
  Flow: FRM-001 search → user selects formula → "Tinh thu" modal → FRM-102 evaluation
        FRM-102 resolves {maBien} tokens → maps to duongDanBCTC → fetches BCTC values
        BCTC source: view/data/002/a/data002.a.vm.ts FLAT_META + PERIOD_VALUES

Formula Consumption Chain
  FRM-001 (catalog browse + evaluate)
    ↓
  FRM-002 (formula editor — CREATE/UPDATE/DEPRECATE)
    ↓
  FRM-101 (variable management — define {maBien} tokens + duongDanBCTC mapping)
    ↓
  FRM-102 (batch evaluation — POST /formulas/{id}/evaluate)
    ↓
  fn-formula.md §1-12 (calculation kernel — 27 sub-packages, #1-521)
```

---

## §6.1 Screen Item Traceability

> **Screen**: FRM-001 — Thu vien Cong thuc
> **Screen Type**: S1 Master-Detail | **Density**: D2 | **Anchor**: formulaGrid
> **Screen Role**: main | **Pattern**: R-tab-S2 (tabbed category + master-detail grid)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | DISPLAY | Thu vien Cong thuc — Tra cuu 510+ formulas | — | — | Loaded | — |
| 2 | groupTabs | NAVIGATION | 5 tab groups (Ross taxonomy) — FILTER by FormulaModule | — | UC-FRM-001 | Idle | Click → filter |
| 3 | searchInput | INPUT | Tim kiem theo Ten / #Ma / Mo ta | `q` | UC-FRM-001 | Idle | Type → debounce search |
| 4 | statusFilter | SELECT | Loc trang thai: ACTIVE / DRAFT / DEPRECATED | `status` | UC-FRM-001 | Idle | Change → filter |
| 5 | formulaGrid | DISPLAY | Danh sach cong thuc — paginated grid | `formulas[]` | UC-FRM-001 | Loaded/Loading/Empty | — |
| 6 | colMa | DISPLAY | Ma cong thuc — e.g., FRM.WACC.CAPM | `code` | UC-FRM-001 | — | — |
| 7 | colTen | DISPLAY | Ten hien thi — tieng Viet | `name` | UC-FRM-001 | — | — |
| 8 | colNhom | DISPLAY | Nhom the loai | `category` (TheLoai) | UC-FRM-001 | — | Badge |
| 9 | colStatus | STATUS | Trang thai — ACTIVE/DRAFT/DEPRECATED badge | `status` | UC-FRM-001 | — | Color-coded badge |
| 10 | colVersion | DISPLAY | Phien ban — v1, v2… | `version` | UC-FRM-001 | — | — |
| 11 | colActions | COMMAND | Hanh dong — [Xem] [Tinh] | — | UC-FRM-002 / UC-FRM-003 | Idle | Click → panel or modal |
| 12 | pagination | NAVIGATION | Phan trang — page / totalPages | `page` / `pageSize` | UC-FRM-001 | Loaded | Click → reload |
| 13 | detailPanel | DISPLAY | Panel chi tiet cong thuc — expands on row select | `selectedFormula` | UC-FRM-002 | Empty/Loaded | — |
| 14 | detailBieuThuc | DISPLAY | Bieu thuc — full expression string | `expression` | UC-FRM-002 | Loaded | — |
| 15 | detailMoTa | DISPLAY | Mo ta tieng Viet | `description` | UC-FRM-002 | Loaded | — |
| 16 | detailBienSo | DISPLAY | Danh sach bien dau vao — code, name, unit, source | `variables[]` | UC-FRM-002 | Loaded | — |
| 17 | detailViDu | DISPLAY | Vi du so — sample calculation | — | UC-FRM-003 | Loaded | — |
| 18 | detailPhienBan | DISPLAY | Phien ban hien tai | `version` | UC-FRM-002 | Loaded | — |
| 19 | detailDamodaran | DISPLAY | Tham chieu Damodaran — e.g., #88 | `damodaranRef` | UC-FRM-002 | Loaded | — |
| 20 | calculateModal | COMMAND | Modal nhap bien — "Tinh thu" | — | UC-FRM-003 | Idle/Open | — |
| 21 | calculateResult | ANALYSIS | Ket qua tinh thu — so + don vi | `result` | UC-FRM-003 | Idle/Loading/Success/Error | — |
| 22 | calculateInputs | INPUT | Gia tri bien — maBien → value | `variables` | UC-FRM-003 | Empty/Filled | Type |
| 23 | cloneBtn | COMMAND | Nhan ban cong thuc → FRM-002 | — | — | Idle (QTV) | Click → FRM-002 |
| 24 | deprecateBtn | COMMAND | Dong bang cong thuc — QTV only | — | — | Idle (QTV) | Click → confirm |
| 25 | dependencyGraph | DISPLAY | Lo trinh phu thuoc — so do cong thuc lien quan | `dependencies[]` | UC-FRM-002 | Idle | Click → expand |
| 26 | emptyState | FEEDBACK | "Khong tim thay cong thuc." | — | UC-FRM-001 | Shown when total=0 | — |
| 27 | deprecatedBadge | STATUS | Badge "Dong bang" tren dong cong thuc DEPRECATED | `status=DEPRECATED` | UC-FRM-001 | Loaded | — |

**Total: 27 items. Target: >= 15. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Layer | FRM-001 Mapping |
|---|---|
| **Bounded Context** | FRM (Formula Management) |
| **Sub-domain** | Formula Catalog (Formula Library) |
| **Aggregate Root** | Formula — expression, variables, status, version |
| **Entity** | FormulaGroup (grouping — maps to FormulaModule) |
| **Value Objects** | TheLoai, FormulaStatus, BieuThuc, MoTa, FormulaQuery, EvaluateRequest |
| **Domain Service** | FormulaService.searchFormulas() · getFormulaDetail() · evaluateFormula() · getDependencyGraph() |
| **Domain Events** | FormulaLibraryAccessed, FormulaSearchPerformed, FormulaFilterApplied, FormulaDetailViewed, FormulaCalculationRequested/Completed/Failed |
| **Business Rules** | BR-FRM-001..014 — category/status invariants, calculation rules |
| **Invariants** | trangThai=DEPRECATED blocks editor dropdown but allows execution; DRAFT blocks execution |
| **External Dependencies** | FRM-101 (variable catalog for bienSo resolution), FRM-002 (clone/edit), FRM-102 (evaluation), fn-formula.md (#1-521) |

---

## §6.3 I18N Key Coverage

| Key pattern | Screen text | I18N key |
|---|---|---|
| Screen title | Thu vien Cong thuc | `FRM_001_TITLE` |
| Tab: Danh muc | Danh muc | `FRM_001_TAB_CATALOG` |
| Tab: BCTC & Ross | BCTC & Ross | `FRM_001_TAB_BC` |
| Tab: Ri ro & van | Ri ro & van | `FRM_001_TAB_RISK` |
| Tab: Tai chinh | Tai chinh doanh nghiep | `FRM_001_TAB_FIN` |
| Tab: Nang cao | Nang cao | `FRM_001_TAB_ADV` |
| Search placeholder | Tim kiem theo ten, ma hoac #… | `FRM_001_SEARCH_PLACEHOLDER` |
| Filter: Status | Trang thai | `FRM_001_FILTER_STATUS` |
| Col: Ma | Ma | `FRM_001_COL_CODE` |
| Col: Ten | Ten | `FRM_001_COL_NAME` |
| Col: Nhom | Nhom | `FRM_001_COL_GROUP` |
| Col: Trang thai | Trang thai | `FRM_001_COL_STATUS` |
| Col: Phien ban | Phien ban | `FRM_001_COL_VERSION` |
| Col: Thao tac | Thao tac | `FRM_001_COL_ACTIONS` |
| Action: Xem | Xem | `FRM_001_ACTION_VIEW` |
| Action: Tinh thu | Tinh thu | `FRM_001_ACTION_CALCULATE` |
| Action: Nhan ban | Nhan ban | `FRM_001_ACTION_CLONE` |
| Action: Dong bang | Dong bang | `FRM_001_ACTION_DEPRECATE` |
| Detail: Bieu thuc | Bieu thuc | `FRM_001_DETAIL_EXPRESSION` |
| Detail: Mo ta | Mo ta | `FRM_001_DETAIL_DESCRIPTION` |
| Detail: Bien dau vao | Bien dau vao | `FRM_001_DETAIL_VARIABLES` |
| Detail: Vi du so | Vi du so | `FRM_001_DETAIL_EXAMPLE` |
| Detail: Tham chieu | Tham chieu | `FRM_001_DETAIL_REFERENCE` |
| Modal: Tinh thu | Tinh thu cong thuc | `FRM_001_MODAL_CALCULATE` |
| Result: Thanh cong | Ket qua: {result} {unit} | `FRM_001_RESULT_SUCCESS` |
| Result: Loi | Loi tinh toan | `FRM_001_RESULT_ERROR` |
| Error: Khong tim thay | Khong tim thay cong thuc. | `FRM_001_ERR_NOT_FOUND` |
| Error: Thieu bien | Thieu bien dau vao: {vars} | `FRM_001_ERR_MISSING_VAR` |
| Status: Hoat dong | Hoat dong | `FRM_001_STATUS_ACTIVE` |
| Status: Nhap | Nhap | `FRM_001_STATUS_DRAFT` |
| Status: Dong bang | Dong bang | `FRM_001_STATUS_DEPRECATED` |
| Empty: Danh sach | Chua co cong thuc nao… | `FRM_001_EMPTY_LIST` |
| Empty: Ket qua | Khong tim thay cong thuc phu hop. | `FRM_001_EMPTY_SEARCH` |
| Deprecated warning | Cong thuc nay da bi dong bang. | `FRM_001_WARN_DEPRECATED` |
| Draft warning | Cong thuc dang o trang thai nhap. | `FRM_001_WARN_DRAFT` |
| Confirm: Nhan ban | Nhan ban cong thuc nay? | `FRM_001_CONFIRM_CLONE` |
| Confirm: Dong bang | Dong bang cong thuc nay? | `FRM_001_CONFIRM_DEPRECATE` |
| Success: Tinh thu | Da tinh thu thanh cong. | `FRM_001_SUCCESS_CALCULATE` |

---

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-FRM-001-01 | `searchFormulas(query)` | `FormulaQuery` | `FormulaSearchResponse` | SPEC.md §7 API · ALGO-FRM-001.md |
| ALGO-FRM-001-02 | `getFormulaDetail(code)` | `formulaCode: string` | `FormulaDetailResponse` | SPEC.md §7 API · ALGO-FRM-002.md |
| ALGO-FRM-001-03 | `evaluateFormula(req)` | `EvaluateRequest` | `EvaluateResponse` | SPEC.md §7 API · ALGO-FRM-003.md |
| ALGO-FRM-001-04 | `getDependencyGraph(code)` | `formulaCode: string` | `DependencyGraph` | SPEC.md §7 API |
| ALGO-FRM-001-05 | Relevance scoring | `query, formulas[]` | `scored[]` | ALGO-001 §4 — Levenshtein + prefix match |
| ALGO-FRM-001-06 | Expression tokenization | `bieuThuc: string` | `tokens: string[]` | ALGO-002 §3 — operator-split parsing |
| ALGO-FRM-001-07 | Variable resolution | `bienSo[], periodId, companyId` | `Record<string, number>` | FRM-102 / fn-formula.md |
| ALGO-FRM-001-08 | Safe expression evaluation | `expression, params` | `result: number` | ALGO-003 §5-6 — AST parser, no eval() |
| ALGO-FRM-001-09 | `FormulaCatalog.validateNumber(n)` | `formulaNumber: int` | raises `FormulaErrors` | `formula_catalog.py` |
| ALGO-FRM-001-10 | `FormulaModule.of(n)` | `formulaNumber: int` | `FormulaModule` enum | `formula_module.py` |
