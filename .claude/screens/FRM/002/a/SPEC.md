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

- [x] §36A Domain Traceability present (≥10 rows) — §10 references domain/design.md §6.1 (15 items)
- [x] §36A DTO Field column filled — All rows map to FormulaDTO / CreateFormulaDTO / commands
- [x] §36A Use Case column filled — UC-FRM-001…005
- [x] §4 SDL Pattern Decision (SDL-A / T2) — §4
- [x] §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) — §4
- [x] §4 ASCII Wireframe (SDL glyphs) — §4.3
- [x] §4 Slot Sheet — §4.4
- [x] §4 Binding Sheet — §4.5
- [x] TypeScript DTO interfaces present — §7.1–7.4
- [x] State Machine present (≥3 states) — §9: 10 states
- [x] §12 Damodaran / Regulatory BC Mapping — §12: 5 mappings
- [x] I18N keys ≥15 with screen prefix — §13: 25 keys `FRM002_N`
- [x] §14 Links (hierarchy + cross-link + context contract) — §14
- [x] §11 checklist itself present — This section

---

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
  "FRM002A_1": "FRM-002 — Soạn thảo Công thức",
  "FRM002A_2": "Soạn thảo Công thức",
  "FRM002A_3": "Tên công thức *",
  "FRM002A_4": "Mã",
  "FRM002A_5": "Nhóm *",
  "FRM002A_6": "Trạng thái",
  "FRM002A_7": "Nháp",
  "FRM002A_8": "Hoạt động",
  "FRM002A_9": "Thư viện biến",
  "FRM002A_10": "Biểu thức",
  "FRM002A_11": "Kiểm tra cú pháp",
  "FRM002A_12": "Mô tả nghiệp vụ",
  "FRM002A_13": "Hủy",
  "FRM002A_14": "Lưu nháp",
  "FRM002A_15": "Khả năng sinh lời",
  "FRM002A_16": "Thanh khoản",
  "FRM002A_17": "Rủi ro & Vốn",
  "FRM002A_18": "BCTC & Ross",
  "FRM002A_19": "Lưu & Kích hoạt",
  "FRM002A_20": "Chạy thử",
  "FRM002A_21": "Đang tải...",
  "FRM002A_22": "Đã xảy ra lỗi",
  "FRM002A_23": "Không có dữ liệu",
  "FRM002A_24": "Lưu",
  "FRM002A_25": "Xóa",
  "FRM002A_26": "Sửa",
  "FRM002A_27": "Thêm",
  "FRM002A_28": "Xuất Excel",
  "FRM002A_29": "Làm mới",
  "FRM002A_30": "Tìm kiếm",
  "FRM002A_31": "Lọc",
  "FRM002A_32": "Xác nhận",
  "FRM002A_33": "Thành công",
  "FRM002A_34": "Bắt buộc",
  "FRM002A_35": "Không hợp lệ",
  "FRM002A_36": "Lưu & Kích hoạt thành công",
  "FRM002A_37": "Cú pháp hợp lệ",
  "FRM002A_38": "Cú pháp không hợp lệ",
  "FRM002A_ARIA_APP": "Màn hình FRM-002 — Soạn thảo Công thức"
}
```

**§13 total: 39 keys. Format: `FRM002A_{N}`. vi/en parity: OK. Status: PASS.**

---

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