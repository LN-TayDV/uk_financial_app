# FRM-002 — Domain Design

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | FRM — Formula Management |
| Sub-domain | Formula Authoring |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Domain Model |
| Architecture | Ports & Adapters |
| Screen mapping | FRM-001 (parent, clone source) → FRM-002 (edit/create) → FRM-101 (run test) |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `FormulaCreated` | Formula entity persisted with DRAFT/ACTIVE status |
| `FormulaUpdated` | Formula expression or metadata changed; version incremented |
| `FormulaActivated` | Formula status transitioned from DRAFT to ACTIVE |
| `FormulaLocked` | Formula status transitioned to LOCKED after ACTIVE use in FRM-101 |
| `FormulaSyntaxValidated` | Expression parsed and validated against VariableCatalog |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| `Formula` | Custom user-defined financial expression with name, expression, group, and lifecycle status | FRM-001 `FormulaCatalogDTO` (#1-521) |
| `FormulaGroup` | Category bucket for organizing formulas (RATIO / GROWTH / LEVERAGE / CASH_FLOW / CUSTOM) | FRM-001 `FormulaGroupDTO` |
| `VariableCatalog` | Predefined variables from FRM-001 SET-FORM-01 (e.g., `{LNST}`, `{DoanhThu}`) | FRM-101, `view/data/002/a/data002.a.vm.ts` |
| `Expression` | The formula string using variable tokens and arithmetic operators | Backend `formula_eval_flow_defaults.py` |
| `FormulaStatus` | Lifecycle state: DRAFT → ACTIVE → LOCKED | §7 |
| `ValidateResult` | AST parse tree + error list from syntax validation | `ValidateSyntaxDTO` in SPEC.md §7.4 |
| `ParseTreeNode` | AST node for display and execution | SPEC.md §7.4 |

---

## 4. Value Objects

| VO | Fields | Invariant |
|---|---|---|
| `FormulaId` | `value: string` | Non-empty UUID |
| `FormulaName` | `value: string` | Non-blank, max 200 chars |
| `FormulaExpression` | `value: string` | Validated via `ValidateSyntaxDTO`; all referenced variables must exist in VariableCatalog |
| `FormulaCode` | `value: string` | Auto-generated (FRM-{seq}) or user-supplied; unique within group |
| `GroupId` | `value: string` | FK to FormulaGroup; required |
| `TheLoai` | `value: enum` | One of: RATIO, GROWTH, LEVERAGE, CASH_FLOW, CUSTOM |

---

## 5. Entity & Aggregate Root

**Aggregate Root: `Formula`**

```
Formula (Aggregate Root)
├── id: FormulaId          (PK)
├── name: FormulaName      (required)
├── code: FormulaCode      (auto or custom)
├── groupId: GroupId       (required)
├── theLoai: TheLoai       (required)
├── expression: FormulaExpression (required)
├── description: string    (optional)
├── status: FormulaStatus  (DRAFT | ACTIVE | LOCKED)
├── version: int           (optimistic locking)
├── createdAt: datetime
├── updatedAt: datetime
└── lockedBy: string?     (set when status = LOCKED)
```

**Entity: `FormulaGroup`**

```
FormulaGroup (Entity)
├── id: GroupId
├── name: string
├── parentId: GroupId?     (hierarchical groups)
└── theLoai: TheLoai
```

**MV VM:** `Form102State` (screen VM, not domain)

```typescript
// vm.ts — NOT domain, FE-only
interface Form102State {
    mode: 'clone' | 'create' | 'edit';
    sourceFormulaId?: string;
    formula: {
        name: string;
        code: string;
        groupId: string;
        theLoai: TheLoai;
        expression: string;
        description: string;
        status: FormulaStatus;
    };
    groups: FormulaGroup[];
    variables: VariableEntry[];       // from FRM-001 / SET-FORM-01
    validationResult: ValidateResult | null;
    saving: boolean;
    dirty: boolean;
}
```

> **SSOT constraint:** Formula math (XIRR, WACC, ROE, etc.) lives in Python `FormulaCatalog` (`fn.ctx/func/dom/formula/eval/`). VM must NOT duplicate formula logic when a catalog #ID exists — use the ID instead.

---

## 6. Business Rules & Invariants

| Rule ID | Description | Enforcement |
|---|---|---|
| BR-FRM-001 | All variables referenced in `expression` must exist in VariableCatalog | ValidateSyntax API — `undefinedVariables` field |
| BR-FRM-002 | `expression` must parse without syntax errors (balanced parens, valid ops) | ValidateSyntax API — `errors` field |
| BR-FRM-003 | `name` is required and non-blank | FE + BE guard |
| BR-FRM-004 | `groupId` is required | FE + BE guard |
| BR-FRM-005 | LOCKED formulas cannot be updated or deleted | BE: check status before persist |
| BR-FRM-006 | Clone from LOCKED formula is allowed; clone inherits DRAFT status | UC-FRM-001 |
| BR-FRM-007 | No circular references between formulas | ValidateSyntax API — `circularRefDetected` |
| BR-FRM-008 | Status transition: DRAFT → ACTIVE is allowed; ACTIVE → DRAFT not allowed via UI | UI guard + BE guard |

---

## 7. Domain State (LOCKED scenario)

Formula lifecycle state machine:

```
   ┌──────────────────────────────────────────────────────┐
   │                                                      │
   ┌─► DRAFT ──────────► ACTIVE ──────────► LOCKED      │
   │   (editable)         (usable in          (read-only  │
   │                       FRM-101)             after use)│
   └──────────────────────────────────────────────────────┘

Transitions:
  DRAFT ──save──► DRAFT     (save draft)
  DRAFT ──activate──► ACTIVE
  ACTIVE ──used──► LOCKED   (BE: after successful evaluation in FRM-101)
  LOCKED ──clone──► DRAFT   (new formula, same expression)
```

**LOCKED behavior:**
- All write operations blocked: PUT `/api/formulas/:id` returns 409 Conflict
- UI: all form fields become read-only; action buttons disabled
- UI shows badge: "Cong thuc da dong bang — chi xem"
- Clone action remains enabled (opens FRM-002 pre-populated)

---

## 8. Domain Service

```typescript
// TypeScript signatures — FE domain ports

interface FormulaRepository {
    findById(id: string): Promise<Formula | null>;
    findAll(): Promise<Formula[]>;
    findByGroupId(groupId: string): Promise<Formula[]>;
    save(formula: Formula): Promise<Formula>;
    update(id: string, dto: UpdateFormulaDTO): Promise<Formula>;
    delete(id: string): Promise<void>;
}

interface FormulaGroupRepository {
    findAll(): Promise<FormulaGroup[]>;
    findById(id: string): Promise<FormulaGroup | null>;
}

interface SyntaxValidationService {
    validate(dto: ValidateSyntaxDTO): Promise<ValidateResult>;
}

interface FormulaExecutionService {
    execute(dto: ExecuteFormulaDTO): Promise<ExecuteResult>;
}

// UC-FRM-001: Clone formula
async function cloneFormula(sourceId: string): Promise<Formula>;

// UC-FRM-002: Validate syntax
async function validateSyntax(bieuThuc: string): Promise<ValidateResult>;

// UC-FRM-003: Save as DRAFT
async function saveAsDraft(dto: CreateFormulaDTO | UpdateFormulaDTO): Promise<Formula>;

// UC-FRM-004: Activate formula
async function activateFormula(id: string): Promise<Formula>;

// UC-FRM-005: Run formula (test)
async function runFormula(id: string, variables: Record<string, number>): Promise<ExecuteResult>;
```

---

## 9. Data Lineage

### §9.1 Screen Item Traceability

| Screen item | Domain concept | DTO / API | Source system |
|---|---|---|---|
| Field: TenCongThuc | Formula.name | `CreateFormulaDTO.name` | User input |
| Field: MaCongThuc | Formula.code | `CreateFormulaDTO.code` | Auto or user |
| Field: NhomCongThuc | FormulaGroup FK | `CreateFormulaDTO.groupId` | GET /api/formulas/groups |
| Field: TheLoai | Formula.theLoai | `CreateFormulaDTO.theLoai` | Enum dropdown |
| Field: BieuThuc | Formula.expression | `CreateFormulaDTO.expression` | User input |
| Field: BienSuDung | VariableCatalog | Loaded from FRM-001 | FRM-001 / SET-FORM-01 |
| Field: MoTa | Formula.description | `CreateFormulaDTO.description` | User input |
| Field: TrangThai | Formula.status | `CreateFormulaDTO.status` | Enum (DRAFT/ACTIVE) |
| Button: Kiem tra | SyntaxValidationService | POST /api/formulas/validate-syntax | Client + BE |
| Button: Luu náp | saveAsDraft | POST /api/formulas | Client + BE |
| Button: Kích hoat | activateFormula | POST /api/formulas (status=ACTIVE) | Client + BE |
| Button: Chay thu | runFormula | Navigate to FRM-101 | Client routing |

**§6.1 total: 12 items**

### §9.2 Domain Traceability Summary

| Domain concept | Entity/VO | Aggregate root? | Screen(s) |
|---|---|---|---|
| Formula | Entity (AR) | Yes | FRM-001, FRM-002, FRM-101 |
| FormulaGroup | Entity | No | FRM-001, FRM-002 |
| VariableCatalog | Reference | No | FRM-001, FRM-002, FRM-101 |
| FormulaStatus | VO / Enum | No | FRM-001, FRM-002 |
| TheLoai | VO / Enum | No | FRM-001, FRM-002 |
| ValidateResult | DTO | No | FRM-002, FRM-101 |
| ParseTreeNode | VO | No | FRM-002, FRM-101 |

### §9.3 I18N Key Coverage

| Key | Label VN | Used in |
|---|---|---|
| `frm.002.field.name` | Tên | Input label |
| `frm.002.field.code` | Mã | Input label |
| `frm.002.field.group` | Nhóm | Dropdown label |
| `frm.002.field.theloai` | Thể loại | Dropdown label |
| `frm.002.field.expression` | Biểu thức | Editor label |
| `frm.002.field.description` | Mô tả | Textarea label |
| `frm.002.field.status` | Trạng thái | Badge/dropdown |
| `frm.002.btn.validate` | Kiểm tra cú pháp | Button |
| `frm.002.btn.save_draft` | Lưu nháp | Button |
| `frm.002.btn.activate` | Lưu & Kích hoạt | Button |
| `frm.002.btn.test` | Chạy thử | Button |
| `frm.002.btn.cancel` | Hủy | Button |
| `frm.002.status.draft` | Nháp | Badge |
| `frm.002.status.active` | Hoạt động | Badge |
| `frm.002.status.locked` | Đóng băng | Badge |
| `frm.002.error.name_required` | Tên công thức là bắt buộc | Validation message |
| `frm.002.error.group_required` | Nhóm là bắt buộc | Validation message |
| `frm.002.error.var_not_found` | Biến {X} không tồn tại | Validation message |
| `frm.002.error.syntax` | Ngoặc không khớp | Validation message |
| `frm.002.error.locked` | Công thức đã đóng băng — không lưu | Action blocked |

---

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-FRM-002-01 | `validateSyntax` | `ValidateSyntaxDTO` | `ValidateResult` (AST + errors) | BE: `fn.ctx/func/dom/formula/eval/` |
| ALGO-FRM-002-02 | `cloneFormula` | `sourceId: string` | `Formula` (new, DRAFT) | BE: formula CRUD service |
| ALGO-FRM-002-03 | `saveFormula` | `CreateFormulaDTO \| UpdateFormulaDTO` | `Formula` | BE: formula repository |
| ALGO-FRM-002-04 | `activateFormula` | `id: string` | `Formula` (ACTIVE) | BE: formula service |
| ALGO-FRM-002-05 | `executeFormula` | `ExecuteFormulaDTO` | `ExecuteResult` | BE: `formula_evaluate_engine_checks.py` |
| ALGO-FRM-002-06 | `checkLocked` | `formulaId: string` | `boolean` | BE: pre-write guard |
| ALGO-FRM-002-07 | `getGroups` | — | `FormulaGroup[]` | BE: group repository |
| ALGO-FRM-002-08 | `getVariables` | — | `VariableEntry[]` | FRM-101 / SET-FORM-01 (shared) |
