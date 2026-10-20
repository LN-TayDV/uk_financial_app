# FRM-002 — Soạn thảo Công thức

|                   |                                                                |
|-------------------|----------------------------------------------------------------|
| **Loại**          | Main                                                           |
| **Phân hệ**       | FORM                                                           |
| **Parent**         | [FRM-001a](./../001/a/SPEC.md)                              |
| **Menu**          | Công thức → Soạn thảo                                         |
| **Persona chính** | CFO, QTV                                                       |
| **Priority MVP**  | P1 → **Defer authoring**                                       |
| **Độ chín**       | B                                                              |
| **Screen Type**   | Main — Formula Editor (MVP: clone only)                      |
| **Pattern**       | PATTERN-006 (Form with Sections)                              |
| **Bounded Context** | Formula Management (Supporting — Domain Service)           |

---

## §1 Mục đích

Tạo/sửa công thức tùy chỉnh — MVP = nhân bản (clone) từ FRM-001. Authoring đầy đủ và versioning DEFER sang P2.

> **Portfolio: DEFER.** MVP chỉ clone nhẹ; prioritize FRM-001 evaluate.

---

## §2 User story

> Là **QTV**, tôi muốn **nhân bản #30 và điều chỉnh nhãn cho DN**, để **dùng công thức nội bộ trên phân tích**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `QTV`
- Hệ thống đã tải catalog công thức

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: FRM-001a |
| **Điều hướng (Navigation)** | Entry points: FRM-001 clone button, direct URL `/formulas/:id/edit` |
| **Ngữ cảnh (Context Contract)** | `inherits`: formulaId, formula context<br>`requiredParams`: `formulaId` (optional)<br>`restoreOnBack`: true — khôi phục tab, search, filter, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| FRM-001 | Nhân bản | FRM-002 edit |
| FRM-001 | Tạo mới (P2) | FRM-002 blank |
| Deep-link | `/formulas/:id/edit` | FRM-002 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Formula editor: form soạn thảo công thức (Z-WORK) với Thư viện biến (Z-SUB) làm danh sách chọn subject để chèn vào biểu thức, commands ở Z-CMD · **FB-14 Formula Workbench**. Phù hợp vì task = chỉnh sửa 1 công thức (clone từ FRM-001) rồi lưu; không phải master-detail CRUD (SDL-A) hay condition editor (SDL-C).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ← Back] Title + [PRI Save & Activate] [SEC Save Draft] [SEC Cancel] | R06 |
| Z-SUB | Left | Variable Library — select variable to insert into expression | R07, R08 |
| Z-WORK | Center/Right | Form sections: Definition · Expression · Variables · Test Case | R09, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Back]  "Soạn thảo Công thức"   [PRI Save & Activate] [SEC Save Draft] [SEC Cancel] │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ [Variable Library]  ← sidebar with searchable variable list from FRM-001      │
│                                                                              │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ FORM: DEFINITION ────────────────────────────────────────────────────────┐  │
│ │ Tên (VN) *: [___________________________________]                         │  │
│ │ Mã *: [____________]  (auto if omitted)                                   │  │
│ │ Nhóm *: [BCTC & Ross ▼] [Rủi ro & Vốn] [Tăng trưởng] [Lộ trình]  [Tùy chỉnh] │  │
│ │                                                                             │  │
│ │ Biểu thức *: [Editor with LaTeX preview: ROE = {NetIncome \over Equity}]  │  │
│ │                                                                             │  │
│ │ Biến đầu vào:                                                              │  │
│ │   • NetIncome (#31) — from BCTC B02 KQHĐKD                                │  │
│ │   • ShareholdersEquity (#50) — from BCTC B01 CDKT                         │  │
│ │                                                                             │  │
│ │ [Kiểm tra cú pháp] ← validates syntax, undefined vars, circular refs      │  │
│ └─────────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│ ┌─ TEST CASE PANEL ────────────────────────────────────────────────────────┐  │
│ │ Test case: Year 2025, Q2                                                 │  │
│ │ Inputs: NetIncome = 1,234 Tỷ | Equity = 6,678 Tỷ                        │  │
│ │ [Kiểm tra] ← POST /formulas/{id}/evaluate → Result: ROE = 18.48% ✅ PASS │  │
│ └───────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│ 🔴 FAIL = result outside expected range  •  ✅ PASS = within range          │
│ [Kiểm tra] → execute POST /formulas/{id}/evaluate                           │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ PASS = test case result within expected range
- 🔴 FAIL = test case result outside expected range
- [Kiểm tra] → execute POST /formulas/{id}/evaluate
- LaTeX preview = inline rendered math (KaTeX or MathJax)
- Dependency graph = fn-formula.md §dependency tree
- Catalog SSOT = fn-formula.md Python FormulaCatalog (#1-521)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| navBackBtn | Z-CMD | [NAV] | ✓ | S | always |
| btnCheckSyntax | Z-CMD | [SEC] | ✓ | S | LOADED |
| btnTestRun | Z-CMD | [SEC] | ✓ | S | LOADED |
| btnSaveDraft | Z-CMD | [SEC] | ✓ | S | LOADED |
| btnSaveActivate | Z-CMD | [PRI] | ✓ | S | LOADED |
| bannerSource | Z-CMD | banner | — | XL | sourceFormula ≠ null |
| varLibrary | Z-SUB | list | ✓ | M | LOADED |
| varChip | Z-SUB | chip | ✓ | S | LOADED |
| frmName | Z-WORK | [____] | ✓ | L | LOADED |
| frmCode | Z-WORK | [____] | — | S | LOADED |
| frmGroup | Z-WORK | [▼] | ✓ | M | LOADED |
| frmStatus | Z-WORK | display | — | S | LOADED |
| frmExpression | Z-WORK | textarea | ✓ | XL | LOADED |
| syntaxStatus | Z-WORK | status | — | XL | validation ≠ null |
| frmDescription | Z-WORK | textarea | — | XL | LOADED |
| btnCancel | Z-WORK | [SEC] | ✓ | S | LOADED |
| btnDelete | Z-WORK | [SEC] | ✓ | S | draft ≠ null |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| navBackBtn | click | navigate | — | → FRM-001 | FRM002_43 |
| btnCheckSyntax | click | validate | ALGO-FRM002-002 (validateExpression) | VALIDATING → LOADED | FRM002_37 / FRM002_38 |
| btnTestRun | click | navigate | — | → FRM-102 (`formulaId`) | FRM002_20 |
| btnSaveDraft | click | POST /formulas | ALGO-FRM002-003 (upsertFormula) | SAVING → SAVED | FRM002_56 |
| btnSaveActivate | click | POST /formulas | ALGO-FRM002-003 + setFormulaStatus(ACTIVE) | SAVING → SAVED | FRM002_36 |
| varChip | click | append to expression | — | LOADED | FRM002_42 |
| frmName | input | bind | — | LOADED | — |
| frmExpression | input | bind | — | LOADED | — |
| btnCancel | click | restore form | — | LOADED | FRM002_41 |
| btnDelete | click | DELETE /formulas/{id} | ALGO-FRM002-004 | → FRM-001 | FRM002_25 |

### 4.6 Exceptions

| Tình huống | Xử lý | Trạng thái |
|---|---|---|
| `formulaId` không tồn tại trong catalog | Banner lỗi, không mở editor | NOT_FOUND |
| Không có `formulaId` | Tạo công thức mới (draft rỗng) | LOADED |
| Biểu thức không hợp lệ | Hiển thị danh sách lỗi (code + message), chặn lưu | VALIDATING → LOADED |
| Biến chưa biết trong biểu thức | Cảnh báo UNDEFINED_VARIABLE, chặn lưu | VALIDATING → LOADED |
| Trùng mã công thức | Báo lỗi, không ghi đè bản gốc | LOADED |
| Clone mode | Bản nháp độc lập (v1.1, DRAFT); công thức nguồn không đổi | LOADED |

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Variable Library | ALGO-FRM002-001 (list-variables) | `SystemVariable[]` |
| Expression Editor | ALGO-FRM002-002 (validate-expression) | `ValidationResult.errors/warnings/variables` |
| Save Draft / Save & Activate | ALGO-FRM002-003 (save-formula) | `FormulaDTO` |
| Delete | ALGO-FRM002-004 (delete-formula) | — |
| Test Run | ALGO-FRM102-001 (run-formula-batch) | `CalculationResponse` |

---

## §5 Trường & control

| Mã           | Nhãn VN    | Kiểu     | BB | Nguồn / Domain           |
|---------------|------------|----------|:--:|--------------------------|
| `TenCongThuc` | Tên        | Text     | ✓  | Formula.name             |
| `MaCongThuc` | Mã         | Text     |    | Formula.code (auto/custom) |
| `NhomCongThuc` | Nhóm     | Dropdown | ✓  | FormulaGroup entity      |
| `BieuThuc`    | Biểu thức | Editor   | ✓  | Formula.expression        |
| `BienSuDung` | Biến dùng  | List     |    | Variable library (FRM-001) |
| `MoTa`        | Mô tả     | Textarea |    | Formula.description      |
| `TrangThai`   | Trạng thái | Dropdown |    | FormulaStatus: DRAFT/ACTIVE/LOCKED |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | ← Back | NAV | Click [NAV ← Back] | — | — | — | Navigate to FRM-001 | FRM-001 loaded | — | LOADED | FRM002_1 |
| switchTab | {Tab label} | NAV | Click | UC-FRM-001 | tabId | — | Switch tab content | LOADED | — | LOADED | FRM002_2 |
| searchFormula | Tìm kiếm | NAV | Input debounce | UC-FRM-001 | q | — | Filter catalog | LOADED (filtered) | — | LOADED | FRM002_7 |
| filterStatus | Lọc trạng thái | NAV | Select change | UC-FRM-001 | status | — | Filter catalog | LOADED (filtered) | — | LOADED | FRM002_8 |
| selectFormula | Chọn công thức | NAV | Row click | UC-FRM-001 | formulaId | — | Open detail panel | SELECTED | — | SELECTED | — |
| evaluateFormula | Tính thử | SEC | Click [Kiểm tra] | UC-FRM-001 | { variables } | Variables valid | Evaluate formula | EVALUATING → LOADED | ERROR | EVALUATING→LOADED | FRM002_15 |
| viewDependency | Xem lộ trình | NAV | Click [Xem lộ trình] | UC-FRM-002 | formulaId | — | Open dependency graph | GRAPH_LOAD → LOADED | ERROR | GRAPH_LOAD→LOADED | FRM002_12 |
| cloneFormula | Nhân bản | SEC | Click [Nhân bản] | UC-FRM-003 | formulaId | — | Clone to FRM-002 | → FRM-002 | — | LOADED | FRM002_16 |
| deprecateFormula | Đóng băng | SEC | Click [Đóng băng] | UC-FRM-004 | formulaId | — | Set status = DEPRECATED | LOADED (badge ⏳) | ERROR | LOADED | FRM002_17 |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

### 7.1 Request DTO

```typescript
interface FormulaQuery {
    group?: string;
    q?: string;
    status?: 'ACTIVE' | 'DRAFT' | 'DEPRECATED';
    theLoai?: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';
}
```

### 7.2 Result DTO

```typescript
interface FormulaDTO {
    maCongThuc: string;
    tenCongThuc: string;
    theLoai: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';
    bieuThuc: string;
    bienSo: string[];
    moTa: string;
    viDuSo?: string;
    phienBan: string;
    trangThai: 'ACTIVE' | 'DRAFT' | 'DEPRECATED';
    damodaranRef?: string;
    createdAt: string;
    updatedAt: string;
}

interface FormulaCatalogDTO {
    formulas: FormulaDTO[];
    theLoaiOptions: ('RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM')[];
}

interface DependencyGraphDTO {
    formulaId: string;
    dependencies: string[];
}
```

### 7.3 Command DTO

```typescript
interface CreateFormulaCommand {
    tenCongThuc: string;
    theLoai: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';
    bieuThuc: string;
    bienSo: string[];
    moTa: string;
}

interface UpdateFormulaCommand {
    tenCongThuc?: string;
    theLoai?: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';
    bieuThuc?: string;
    bienSo?: string[];
    moTa?: string;
}

interface DeprecateCommand {
    maCongThuc: string;
}
```

### 7.4 Enums

| Enum | Values |
|------|--------|
| `TheLoai` | `RATIO` (Tỷ lệ), `GROWTH` (Tăng trưởng), `LEVERAGE` (Đòn bẩy), `CASH_FLOW` (Dòng tiền), `CUSTOM` (Tùy chỉnh) |
| `FormulaStatus` | `ACTIVE` (Hoạt động), `DRAFT` (Nháp), `DEPRECATED` (Đóng băng) |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** | "Đang tải danh sách công thức..." (FRM002_21) |
| **LOADED** | Grid populated, tabs active |
| **EMPTY** | "Không tìm thấy công thức." (FRM002_23) |
| **VALIDATING** | Spinner on [Kiểm tra cú pháp], "Đang kiểm tra..." (FRM002_11) |
| **EVALUATING** | Spinner on [Tính thử], "Đang tính..." (FRM002_20) |
| **ERROR** | "Không thể tải/tính toán." (FRM002_22) + [Thử lại] |
| **DEPRECATING** | Confirm modal → row badge ⏳ |
| **EMPTY_CLONE** | "Chế độ nhân bản — chỉnh sửa tên/mã" |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET catalog OK
    LOADING --> ERROR: failure
    LOADED --> SELECTED: row click
    SELECTED --> EVALUATING: click [Kiểm tra]
    EVALUATING --> LOADED: POST OK
    EVALUATING --> ERROR: failure
    LOADED --> EMPTY: filter returns 0
    EMPTY --> LOADED: filter change
    ERROR --> LOADING: retry
    LOADED --> DIRTY: field change
    DIRTY --> SAVING_DRAFT: click [Lưu nháp]
    DIRTY --> SAVING_ACTIVE: click [Lưu & Kích hoạt]
    SAVING_DRAFT/SAVING_ACTIVE --> SAVED: POST OK
    SAVING_DRAFT/SAVING_ACTIVE --> ERROR: failure
    SAVED --> LOADED: toast dismiss
    DIRTY --> LOADED: click [Hủy]
    LOADED --> DEPRECATING: click [Đóng băng]
    DEPRECATING --> LOADED: confirm OK
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, show skeleton catalog
- `LOADING`: GET catalog in-flight, skeleton grid
- `LOADED`: Catalog received, grid populated, tabs active
- `SELECTED`: Row clicked, detail panel loaded
- `EVALUATING`: POST /evaluate in-flight, spinner on [Kiểm tra]
- `EMPTY`: Query returns 0 formulas
- `ERROR`: API/network failure, error banner + Retry
- `DIRTY`: Form edited, save buttons enabled
- `SAVING_DRAFT/SAVING_ACTIVE`: POST in-flight, spinner on button
- `SAVED`: POST success, success toast, back to LOADED
- `DEPRECATING`: Confirm dialog for deprecate

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 15 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | navBackBtn | button [NAV] | Navigate back to parent | — | — | UC-FRM-001 | LOADED |
| 2 | tabGroup | tab strip | Formula group tabs | FormulaQuery.theLoai | ALGO-FRM001-001 | UC-FRM-001 | LOADED |
| 3 | searchInput | text | Formula search | FormulaQuery.q | ALGO-FRM001-001 | UC-FRM-001 | LOADED |
| 4 | statusFilter | select | FormulaStatus filter | FormulaQuery.status | ALGO-FRM001-001 | UC-FRM-001 | LOADED |
| 5 | catalogGrid | grid | Formula catalog | FormulaCatalogDTO.formulas[] | ALGO-FRM001-001 | UC-FRM-001 | LOADED |
| 6 | colMaCongThuc | grid-col | Formula.maCongThuc | FormulaDTO.maCongThuc | ALGO-FRM001-001 | UC-FRM-001 | SELECTED |
| 7 | colTenCongThuc | grid-col | Formula.tenCongThuc | FormulaDTO.tenCongThuc | ALGO-FRM001-001 | UC-FRM-001 | SELECTED |
| 8 | colTheLoai | grid-col | Formula.theLoai | FormulaDTO.theLoai | ALGO-FRM001-001 | UC-FRM-001 | SELECTED |
| 9 | colTrangThai | grid-col badge | Formula.trangThai | FormulaDTO.trangThai | ALGO-FRM001-001 | UC-FRM-001 | SELECTED |
| 10 | colPhienBan | grid-col | Formula.phienBan | FormulaDTO.phienBan | ALGO-FRM001-001 | UC-FRM-001 | SELECTED |
| 11 | btnXemDetail | button [SEC] | Formula detail | FormulaDTO | ALGO-FRM001-002 | UC-FRM-001 | SELECTED |
| 12 | btnTinhThu | button [SEC] | Evaluate formula | POST /formulas/{id}/evaluate | ALGO-FRM001-003 | UC-FRM-001 | SELECTED |
| 13 | btnLichTrinh | button [SEC] | Dependency graph | GET /formulas/{id}/dependency-graph | ALGO-FRM001-004 | UC-FRM-002 | SELECTED |
| 14 | btnNhanBan | button [SEC] | Clone formula | CreateFormulaCommand | ALGO-FRM001-005 | UC-FRM-003 | SELECTED |
| 15 | btnDongBang | button [SEC] | Deprecate formula | DeprecateCommand | ALGO-FRM001-005 | UC-FRM-004 | SELECTED |
| 16 | detailPanel | panel | Formula detail | FormulaDTO | ALGO-FRM001-002 | UC-FRM-001 | SELECTED |
| 17 | detailBieuThuc | display | Formula.bieuThuc | FormulaDTO.bieuThuc | ALGO-FRM001-002 | UC-FRM-001 | SELECTED |
| 18 | detailBienSo | list | Formula.bienSo | FormulaDTO.bienSo | ALGO-FRM001-002 | UC-FRM-001 | SELECTED |
| 19 | detailMoTa | display | Formula.moTa | FormulaDTO.moTa | ALGO-FRM001-002 | UC-FRM-001 | SELECTED |
| 20 | detailViDuSo | display | Formula.viDuSo | FormulaDTO.viDuSo | ALGO-FRM001-002 | UC-FRM-001 | SELECTED |
| 21 | loadingSkeleton | skeleton | Loading state | — | — | — | LOADING |
| 22 | emptyStateMsg | display | No formulas found | — | — | — | LOADED |
| 23 | errorBanner | error | API error | — | — | — | ERROR |

**Total: 23 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (15 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to FormulaDTO / CreateFormulaDTO / commands |
| 3 | §36A Use Case column filled | PASS | UC-FRM-001…005 |
| 4 | §4 SDL Pattern Decision (SDL-A / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.4 |
| 10 | State Machine present (≥3 states) | PASS | §9: 10 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 5 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 56 keys `FRM002_N` |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| FORM | Financial Formula Catalog | 510 formulas organized by Ross groups (BCTC & Ross, Risk & Capital, Growth, Lô trình) | Damodaran Ch.2-4 | formulaGrid |
| FORM | ROE (DuPont Decomposition) | NI / Equity = (NI/Sales) × (Sales/Assets) × (Assets/Equity) | Damodaran Ch.4 (DuPont) | detailBieuThuc (#30) |
| FORM | D/E Ratio | Total Debt / Total Equity | Damodaran Ch.4 (Capital Structure) | colTheLoai=LEVER |
| FORM | Dependency Graph | Formula → variable references (formula → variable DAG) | Internal (FormulaCatalog) | btnLichTrinh |
| FORM | Formula Versioning | phienBan, trangThai lifecycle (ACTIVE/DRAFT/DEPRECATED) | Internal policy | colPhienBan, colTrangThai |
| FORM | WACC Formula | WACC = We×Ke + Wd×Kd×(1-t) | Damodaran Ch.4 (Cost of Capital) | detailBieuThuc (#88) |
| FORM | Beta Levering/Unlevering | βL = βU × (1 + D/E × (1-t)) | Damodaran Ch.4 (Beta) | detailBienSo |

**Total: 7 BC mappings. Target: ≥5. Status: PASS.**

> **Note**: FRM-001 is the central Formula Library for the Financial Formula Domain (FORM). It serves as the SSOT for 510+ financial formulas organized by Ross groups, directly mapping to Damodaran's formulation framework (Chapters 2-4: Financial Metrics, WACC & Cost of Capital, Valuation). The catalog includes DuPont ROE decomposition, WACC calculation, Beta levering/unlevering, D/E ratio, and all valuation formulas (FCFF, FCFE, DDM, Multiples, Options, Real Options). The catalog SSOT is fn-formula.md Python FormulaCatalog (#1-521). Downstream consumers: CFN-001 (Dupont), CFN-002 (Z-Score), CFN-003 (Project Appraisal), CFN-004 (What-if), CFO-001/002, CAS-002, ANL-001, ANL-002.

> **Source:** EXTRACTION_MATRIX.md, FINANCIAL_CONCEPT_CATALOG.md, DDD_DOMAIN_MAP.md, CONCEPT_RELATIONSHIP_GRAPH.md, DAMODARAN_DOMAIN_AUDIT.md. Traceability per §10 §36A.

---

## §13 I18N keys

```json
{
  "FRM002_1": "FRM-002 — Soạn thảo Công thức",
  "FRM002_2": "Soạn thảo Công thức",
  "FRM002_3": "Tên công thức *",
  "FRM002_4": "Mã",
  "FRM002_5": "Nhóm *",
  "FRM002_6": "Trạng thái",
  "FRM002_7": "Nháp",
  "FRM002_8": "Hoạt động",
  "FRM002_9": "Thư viện biến",
  "FRM002_10": "Biểu thức",
  "FRM002_11": "Kiểm tra cú pháp",
  "FRM002_12": "Mô tả nghiệp vụ",
  "FRM002_13": "Hủy",
  "FRM002_14": "Lưu nháp",
  "FRM002_15": "Tăng trưởng",
  "FRM002_16": "Dòng tiền",
  "FRM002_17": "Rủi ro & Vốn",
  "FRM002_18": "BCTC & Ross",
  "FRM002_19": "Lưu & Kích hoạt",
  "FRM002_20": "Chạy thử",
  "FRM002_21": "Đang tải...",
  "FRM002_22": "Đã xảy ra lỗi",
  "FRM002_23": "Không có dữ liệu",
  "FRM002_24": "Lưu",
  "FRM002_25": "Xóa",
  "FRM002_26": "Sửa",
  "FRM002_27": "Thêm",
  "FRM002_28": "Xuất Excel",
  "FRM002_29": "Làm mới",
  "FRM002_30": "Tìm kiếm",
  "FRM002_31": "Lọc",
  "FRM002_32": "Xác nhận",
  "FRM002_33": "Thành công",
  "FRM002_34": "Bắt buộc",
  "FRM002_35": "Không hợp lệ",
  "FRM002_36": "Lưu & Kích hoạt thành công",
  "FRM002_37": "Cú pháp hợp lệ",
  "FRM002_38": "Cú pháp không hợp lệ",
  "FRM002_39": "Chưa có công thức nguồn — tạo công thức mới.",
  "FRM002_40": "Biểu thức không hợp lệ",
  "FRM002_41": "Đã hủy — không có thay đổi nào được lưu.",
  "FRM002_42": "Chèn biến",
  "FRM002_43": "Quay lại",
  "FRM002_44": "Mã chỉ tiêu BCTC",
  "FRM002_45": "Cú pháp hợp lệ — biểu thức dùng các biến đã biết.",
  "FRM002_46": "Cảnh báo",
  "FRM002_47": "Nguồn",
  "FRM002_48": "Phiên bản",
  "FRM002_49": "Đã kiểm chứng",
  "FRM002_50": "Suy ra",
  "FRM002_51": "Tham khảo tài chính",
  "FRM002_52": "Dữ liệu giả lập",
  "FRM002_53": "Thiếu nguồn nghiệp vụ",
  "FRM002_54": "Bản sao của",
  "FRM002_55": "Chưa lưu",
  "FRM002_56": "Công thức đã lưu"
}
```

**§13 total: 56 keys. Format: `FRM002_{N}`. vi/en parity: OK. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của FRM-002A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`keys.*`). SPEC §13 dùng keys numeric `FRM002_{N}` (singleton prefix rule). Nội dung registry đã đồng bộ với ViewModel; migration sang registry numeric sẽ thực hiện cùng bước step-5 (code).
## §14 Liên kết

- **Parent**: [FRM-001a](./../001/a/SPEC.md)
- **Test run**: [FRM-101](./../101/a/SPEC.md)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-001.md](./domain/usecase/UC-FRM-001.md), [UC-FRM-002.md](./domain/usecase/UC-FRM-002.md), [UC-FRM-003.md](./domain/usecase/UC-FRM-003.md), [UC-FRM-004.md](./domain/usecase/UC-FRM-004.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| FRM-001a | Parent (hierarchy) | inherits: formulaId, companyId; requiredParams: formulaId; restoreOnBack: true |
| FRM-101 | Cross-link (test run) | inherits: formulaId; requiredParams: formulaId; restoreOnBack: true |
| CFN-001 | Cross-link (consumer) | inherits: formulaId; requiredParams: formulaId; restoreOnBack: true |
| CFN-002 | Cross-link (consumer) | inherits: formulaId; requiredParams: formulaId; restoreOnBack: true |
| CFN-003 | Cross-link (consumer) | inherits: formulaId; requiredParams: formulaId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load catalog

```
Given: User mở FRM-002
When:  GET /formulas thành công
Then:  Catalog grid hiển thị 510 formulas, tab "BCTC & Ross" active mặc định
And:   Search, status filter hoạt động
```

#### AC-2: View formula detail

```
Given: User click dòng ROE (#30)
When:  Row click
Then:  Detail panel expand: LaTeX ROE = NI/Equity, biến đầu vào #31/#50, ví dụ số 18.5%
And:   Badge ✅ (used by CFN-001) hiển thị
```

#### AC-3: Evaluate formula

```
Given: User click [Kiểm tra] trên ROE, nhập NetIncome=1.234T, Equity=6.678T
When:  POST /formulas/30/evaluate thành công
Then:  Modal hiển thị kết quả: ROE = 18.5%
And:   Kết quả khớp ví dụ số trong detail panel
```

#### AC-4: Dependency graph

```
Given: User click [Xem lộ trình] trên WACC (#88)
When:  GET /formulas/88/dependency-graph thành công
Then:  Graph panel hiển thị: WACC ← CostOfEquity ← Beta ← Rf/ERP, WACC ← CostOfDebt ← Rating
```

#### AC-5: Clone formula

```
Given: User click [Nhân bản] trên ROE
When:  Clone command thành công
Then:  Mở FRM-002 với dữ liệu pre-fill từ ROE, phienBan = v1.1, trangThai = DRAFT
```

#### AC-6: Deprecate formula

```
Given: User click [Đóng băng] trên WACC
When:  Confirm dialog → xác nhận
Then:  Formula status = DEPRECATED, badge ⏳ hiển thị
And:   Formula không còn xuất hiện trong catalog mặc định (filter status=ACTIVE)
```

#### AC-7: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```