# FRM-001 — Thư viện Công thức

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Main                                                     |
| **Phân hệ**       | FORM                                                     |
| **Parent**        | [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md) |
| **Menu**          | Công thức → Thư viện                                     |
| **Persona chính** | CFO, KTT, QTV                                            |
| **Priority MVP**  | P0                                                       |
| **Độ chín**       | A                                                        |

---

## §1 Mục đích

Tra cứu 510+ công thức tài chính theo nhóm Ross — xem chi tiết, tính thử, lộ trình phụ thuộc.

---

## §2 User story

> Là **CFO**, tôi muốn **tìm công thức #30 ROE và tính thử với số BCTC**, để **hiểu và kiểm chứng kết quả trên màn Dupont**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `CFO` / `KTT` / `QTV`
- Hệ thống đã tải catalog công thức

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: 06-phan-he-cong-thuc.md |
| **Điều hướng (Navigation)** | Entry points: UI-EXPLAIN, Menu, direct URL `?formulaId=30` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, formula context<br>`requiredParams`: `formulaId` (optional)<br>`restoreOnBack`: true — khôi phục tab, search, filter, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| UI-EXPLAIN | Mở FORM #n | FRM-001 panel #n |
| Menu | — | FRM-001 |
| Deep-link | `?formulaId=30` | Panel #30 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T1 — Thư viện công thức: list master (grid # | Tên | Nhóm | Trạng thái | Phiên bản) + detail panel (Biểu thức | Mô tả | Biến đầu vào | Ví dụ số) · **FB-14 Formula Workbench**. Phù hợp vì task = chọn 1 công thức từ catalog rồi xem/tính chi tiết; không phải filter + multi result (SDL-B) hay form soạn thảo (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV] + tiêu đề + [SEC Nhân bản] [SEC Đóng băng] | R06 |
| Z-SUB | Below Z-CMD | {Tabs} nhóm Ross + search + status filter | R07, R08 |
| Z-WORK | Center | Grid catalog + Panel chi tiết (select row) | R09, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D1 — List density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Quay lai]  "Thu vien Cong thuc"          [Nhan ban]  [Dong bang]        │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ [Danh muc ▼] [BCTC & Ross] [Rui ro & von] [Tang truong] [Lo trinh]  ←tabs│
│ Tim kiem: [____________]   Trang thai: [Tat ca ▼]                           │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ ┌─ CATALOG GRID ───────────────────────────────────────────────────────────┐    │
│ │ #   │ Ten (VN)        │ Nhom      │ Trang thai   │ Phien ban │ [Xem] [Tinh] │    │
│ │─────┼─────────────────┼───────────┼──────────────┼───────────┼────────────┤    │
│ │ #30 │ ROE             │ BCTC & Ross│ Hoat dong   │  v1.0    │ [  ] [  ]     │    │
│ │ #45 │ D/E             │ BCTC & Ross│ Hoat dong   │  v1.0    │ [  ] [  ]     │    │
│ │ #22 │ Bien LN rong    │ BCTC & Ross│ Hoat dong   │  v1.2    │ [  ] [  ]     │ ✅ │    │
│ │ #88 │ WACC            │ Rui ro & von│ Dong bang   │  v1.0    │ [  ] [  ]     │ ⏳ │    │
│ │ #17 │ EBITDA margin   │ BCTC & Ross│ Hoat dong   │  v1.0    │ [  ] [  ]     │    │    │
│ └───────────────────────────────────────────────────────────────────────────────┘    │
│ ✅ = formula used by active screen (GOV-001 dependency)                         │
│ ⏳ = draft / deprecated (BR-FRM-001-05)                                       │
│                                                                              │
│ ┌─ DETAIL PANEL (click row to expand) ────────────────────────────────────┐    │
│ │ ROE (#30) · v1.0 · Nhom: BCTC & Ross                                    │    │
│ │────────────────────────────────────────────────────────────────────────────│    │
│ │ LaTeX: ROE = {NetIncome \over ShareholdersEquity}                      │    │
│ │                                                                              │    │
│ │ Bien dong dau vao:                                                        │    │
│ │   • NetIncome (#31) — from BCTC B02 KQHĐKD                                │    │
│ │   • ShareholdersEquity (#50) — from BCTC B01 CDKT                         │    │
│ │                                                                              │    │
│ │ Vi du: NetIncome = 1.234 Tỷ / Equity = 6.678 Tỷ → ROE = 18.5%            │    │
│ │                                                                              │    │
│ │ Phu thuoc: #31 (NetIncome), #50 (Equity)                                  │    │
│ │ [Xem lo trinh →] [Tinh thu nghiem → FRM-002]                             │    │
│ └───────────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Catalog SSOT = fn-formula.md Python FormulaCatalog (#1-521)                   │
│ Status: ACTIVE = Hoat dong · DRAFT = Nhap · DEPRECATED = Dong bang (⏳)      │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ = formula used by ≥1 active screen (GOV-001 dependency graph)
- ⏳ = DRAFT / DEPRECATED → row amber tint
- 🔴 = formula has validation error → row red tint
- Click row → expand detail panel (inline accordion)
- [Xem] → open FRM-101 version history
- [Tính] → navigate to FRM-002 test environment
- LaTeX rendered inline (no image)
- Catalog SSOT = fn-formula.md Python FormulaCatalog
- Status: ACTIVE = Hoat dong · DRAFT = Nhap · DEPRECATED = Dong bang (⏳)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| navBackBtn | Z-CMD | [NAV] | ✓ | S | always |
| cloneBtn | Z-CMD | [SEC] | ✓ | S | LOADED |
| deprecateBtn | Z-CMD | [SEC] | ✓ | S | LOADED |
| tabGroup | Z-SUB | tab strip | ✓ | M | always |
| searchInput | Z-SUB | [____] | — | M | always |
| statusFilter | Z-SUB | [▼] | — | M | always |
| catalogGrid | Z-WORK | grid | ✓ | XL | LOADED |
| colMaCongThuc | Z-WORK | grid-col | — | M | SELECTED |
| colTenCongThuc | Z-WORK | grid-col | — | L | SELECTED |
| colTheLoai | Z-WORK | grid-col | — | M | SELECTED |
| colTrangThai | Z-WORK | grid-col badge | — | S | SELECTED |
| colPhienBan | Z-WORK | grid-col | — | S | SELECTED |
| btnXemDetail | Z-WORK | [SEC] | ✓ | S | SELECTED |
| btnTinhThu | Z-WORK | [SEC] | ✓ | S | SELECTED |
| btnLichTrinh | Z-WORK | [SEC] | ✓ | S | SELECTED |
| btnNhanBan | Z-WORK | [SEC] | ✓ | S | SELECTED |
| btnDongBang | Z-WORK | [SEC] | ✓ | S | SELECTED |
| detailPanel | Z-WORK | panel | — | XL | SELECTED |
| detailBieuThuc | Z-WORK | display | — | L | SELECTED |
| detailBienSo | Z-WORK | list | — | M | SELECTED |
| detailMoTa | Z-WORK | display | — | L | SELECTED |
| detailViDuSo | Z-WORK | display | — | M | SELECTED |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| navBackBtn | click | navigate | — | → 06-phan-he-cong-thuc | FRM001_1 |
| tabGroup | click | switch tab | — | LOADED (tab changed) | FRM001_2 |
| searchInput | input | debounce filter | ALGO-FRM001-001 | LOADED (filtered) | FRM001_7 |
| statusFilter | change | reload | ALGO-FRM001-001 | LOADED (filtered) | FRM001_8 |
| catalogGrid row | click | select row | — | SELECTED | — |
| btnXemDetail | click | expand panel | — | SELECTED | FRM001_14 |
| btnTinhThu | click | POST /formulas/{id}/evaluate | ALGO-FRM001-003 | EVALUATING → LOADED | FRM001_15 |
| btnLichTrinh | click | GET /dependency-graph | ALGO-FRM001-004 | GRAPH_LOAD → LOADED | FRM001_12 |
| btnNhanBan | click | POST /formulas (clone) | ALGO-FRM001-005 | → FRM-002 | FRM001_16 |
| btnDongBang | click | confirm → deprecate | ALGO-FRM001-005 | LOADED (badge ⏳) | FRM001_17 |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T1 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Catalog Grid | ALGO-FRM001-001 | `FormulaCatalogDTO.formulas[]` |
| Tab Group | ALGO-FRM001-001 | `FormulaQuery.theLoai` |
| Search Input | ALGO-FRM001-001 | `FormulaQuery.q` |
| Status Filter | ALGO-FRM001-001 | `FormulaQuery.status` |
| Detail Panel | ALGO-FRM001-002 | `FormulaDTO` |
| Evaluate Button | ALGO-FRM001-003 | `{ result: number }` |
| Dependency Graph | ALGO-FRM001-004 | `DependencyGraphDTO` |
| Clone Button | ALGO-FRM001-005 | `CreateFormulaCommand` |
| Deprecate Button | ALGO-FRM001-005 | `DeprecateCommand` |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|----|-----------------|
| `BoLocNhom` | Nhóm | Tab | — | 5 phase |
| `TuKhoa` | Tìm kiếm | Text | — | Tên hoặc # |
| `MaCongThuc` | Mã | Text | ✓ | #1–#510 |
| `TenCongThuc` | Tên | Text | ✓ | Tiếng Việt |
| `NhomCongThuc` | Nhóm | Text | — | |
| `TrangThai` | Trạng thái | Badge | — | Hoạt động/Đóng băng |
| `PhienBan` | Phiên bản | Text | — | v1.0 |
| `CongThucToan` | Biểu thức | LaTeX | — | Panel |
| `BienDauVao` | Biến đầu vào | List | — | SET-FORM-01 |
| `ViDuSo` | Ví dụ số | Số | — | |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | ← Quay lai | NAV | Click [NAV ←] | — | — | — | Navigate to parent | Parent loaded | — | LOADED | FRM001_1 |
| switchTab | {Tab label} | NAV | Click tab | UC-FRM-001 | theLoai | — | Switch formula group | LOADED (filtered) | — | LOADED | FRM001_2 |
| searchFormula | Tìm kiếm | NAV | Input debounce | UC-FRM-001 | q | — | Filter catalog | LOADED (filtered) | — | LOADED | FRM001_7 |
| filterStatus | Lọc trạng thái | NAV | Select change | UC-FRM-001 | status | — | Filter catalog | LOADED (filtered) | — | LOADED | FRM001_8 |
| selectFormula | Chọn công thức | NAV | Row click | UC-FRM-001 | formulaId | — | Open detail panel | SELECTED | — | SELECTED | — |
| evaluateFormula | Tính thử | SEC | Click [Tính] | UC-FRM-001 | { variables } | Variables valid | Evaluate formula | EVALUATING → LOADED | ERROR | EVALUATING→LOADED | FRM001_15 |
| viewDependency | Xem lộ trình | NAV | Click [Xem lộ trình] | UC-FRM-002 | formulaId | — | Open dependency graph | GRAPH_LOAD → LOADED | ERROR | GRAPH_LOAD→LOADED | FRM001_12 |
| cloneFormula | Nhân bản | SEC | Click [Nhân bản] | UC-FRM-003 | formulaId | — | Clone to FRM-002 | → FRM-002 | — | LOADED | FRM001_16 |
| deprecateFormula | Đóng băng | SEC | Click [Đóng băng] | UC-FRM-004 | formulaId | — | Set status = DEPRECATED | LOADED (badge ⏳) | ERROR | LOADED | FRM001_17 |

---

## §7 API / Dữ liệu (DTO definitions)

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
type Provenance = 'VERIFIED' | 'DERIVED' | 'FINANCIAL_REFERENCE' | 'MOCK' | 'DOMAIN_GAP';

interface FormulaDTO {
    id: string;
    maCongThuc: string;
    tenCongThuc: string;
    theLoai: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';
    bieuThuc: string;
    /** Biểu thức gốc trong tài liệu (dùng \\over) — giữ để đối chiếu nguồn. */
    bieuThucGoc?: string;
    bienSo: string[];
    moTa: string;
    viDuSo?: string;
    /** Giá trị ví dụ (luôn dạng thập phân gốc: 0.1848 = 18,48%). */
    exampleValue?: number;
    donVi?: 'PCT' | 'X' | 'LAN' | 'VND';
    /** Bộ giá trị đầu vào ví dụ — dùng để chạy thử ngay trên FRM-001/FRM-102. */
    exampleInputs?: Record<string, number>;
    phienBan: string;
    trangThai: 'ACTIVE' | 'DRAFT' | 'DEPRECATED';
    damodaranRef?: string;
    /** Evidence marker — mức độ chắc chắn của định nghĩa công thức. */
    provenance: Provenance;
    /** Ghi chú truy vết tới artifact nguồn (EXTRACTION_MATRIX / CONCEPT_CATALOG). */
    provenanceNote?: string;
    dependencies: Array<{variable: string; derivedFrom?: string}>;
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
| **LOADING** | "Đang tải danh sách công thức..." (FRM001_24) |
| **LOADED** | Grid populated, tabs active |
| **EMPTY** | "Không tìm thấy công thức." (FRM001_22) |
| **EVALUATING** | Modal → Loading spinner "Đang tính..." (FRM001_25) |
| **ERROR** | "Không thể tính — kiểm tra biến đầu vào." (FRM001_23) + [Thử lại] |
| **DEPRECATING** | Confirm modal → row badge ⏳ |
| **GRAPH_LOAD** | Graph panel → Loading |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET catalog OK
    LOADING --> ERROR: failure
    LOADED --> SELECTED: row click
    SELECTED --> EVALUATING: click [Tính]
    EVALUATING --> LOADED: POST OK
    EVALUATING --> ERROR: POST fail
    LOADED --> GRAPH_LOAD: click [Xem lộ trình]
    GRAPH_LOAD --> LOADED: GET OK
    LOADED --> EMPTY: filter returns 0
    EMPTY --> LOADED: filter change
    LOADED --> DEPRECATING: click [Đóng băng]
    DEPRECATING --> LOADED: confirm OK
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, skeleton loader
- `LOADING`: GET catalog in-flight, skeleton grid
- `LOADED`: FormulaCatalogDTO received, grid populated, tabs active
- `SELECTED`: Row clicked, detail panel loaded
- `EVALUATING`: POST /evaluate in-flight, modal spinner
- `EMPTY`: Query returns 0 formulas, empty state
- `GRAPH_LOAD`: GET /dependency-graph in-flight, graph panel loading
- `DEPRECATING`: Click [Đóng băng], confirm modal
- `ERROR`: API failure, error banner + Retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 22 items, PASS ≥10).

**§36A items traced (from this SPEC's actual UI):**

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
| 17 | detailMoTa | display | Formula.moTa | FormulaDTO.moTa | ALGO-FRM001-002 | UC-FRM-001 | SELECTED |
| 18 | detailViDuSo | display | Formula.viDuSo | FormulaDTO.viDuSo | ALGO-FRM001-002 | UC-FRM-001 | SELECTED |
| 18 | loadingSkeleton | skeleton | Loading state | — | — | — | LOADING |
| 19 | emptyStateMsg | display | No formulas found | — | — | — | LOADED |
| 19 | errorBanner | error | API error | — | — | — | ERROR |

**Total: 22 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 22 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to FormulaDTO / FormulaCatalogDTO / commands |
| 3 | §36A Use Case column filled | PASS | UC-FRM-001…004 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 5 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 38 keys `FRM001_N` |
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
  "FRM001_1": "Thư viện Công thức",
  "FRM001_2": "Danh mục",
  "FRM001_3": "BCTC & Ross",
  "FRM001_4": "Rủi ro & vốn",
  "FRM001_5": "Tăng trưởng",
  "FRM001_6": "Lộ trình",
  "FRM001_7": "Tìm kiếm mã hoặc tên...",
  "FRM001_8": "Lọc trạng thái",
  "FRM001_9": "Mã",
  "FRM001_10": "Tên",
  "FRM001_11": "Nhóm",
  "FRM001_12": "Trạng thái",
  "FRM001_13": "Phiên bản",
  "FRM001_14": "Xem",
  "FRM001_15": "Tính",
  "FRM001_16": "Nhân bản",
  "FRM001_17": "Đóng băng",
  "FRM001_18": "Biểu thức",
  "FRM001_19": "Mô tả",
  "FRM001_20": "Biến đầu vào",
  "FRM001_21": "Ví dụ số",
  "FRM001_22": "Không tìm thấy công thức.",
  "FRM001_23": "Không thể tính — kiểm tra biến đầu vào.",
  "FRM001_24": "Đang tải...",
  "FRM001_25": "Đang tính...",
  "FRM001_26": "Hoạt động",
  "FRM001_27": "Nháp",
  "FRM001_28": "Đóng băng",
  "FRM001_29": "Đóng",
  "FRM001_30": "Phụ thuộc",
  "FRM001_31": "Thử lại",
  "FRM001_32": "Nguồn",
  "FRM001_33": "Kết quả",
  "FRM001_34": "Đã kiểm chứng",
  "FRM001_35": "Suy ra",
  "FRM001_36": "Tham khảo tài chính",
  "FRM001_37": "Dữ liệu giả lập",
  "FRM001_38": "Thiếu nguồn nghiệp vụ",
  "FRM001_39": "Dòng tiền"
}
```

**§13 total: 39 keys. Format: `FRM001_{N}`. vi/en parity: OK. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của FRM-001A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`keys.*`). SPEC §13 dùng keys numeric `FRM001_{N}` (singleton prefix rule). Nội dung registry đã đồng bộ với ViewModel; migration sang registry numeric sẽ thực hiện cùng bước step-5 (code).
## §14 Liên kết

- **Parent**: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- **SET-FORM-01**: [SET-FORM-01.md](../SET-FORM-01/)
- **CFO**: [MAIN-CFO-01.md](../MAIN-CFO-01/)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-001.md](./domain/usecase/UC-FRM-001.md), [UC-FRM-002.md](./domain/usecase/UC-FRM-002.md), [UC-FRM-003.md](./domain/usecase/UC-FRM-003.md), [UC-FRM-004.md](./domain/usecase/UC-FRM-004.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| 06-phan-he-cong-thuc.md | Parent (hierarchy) | inherits: companyId, periodId; requiredParams: —; restoreOnBack: true |
| FRM-002 | Cross-link (detail) | inherits: formulaId; requiredParams: formulaId; restoreOnBack: true |
| CFN-001 | Cross-link (consumer) | inherits: formulaId; requiredParams: formulaId; restoreOnBack: true |
| CFN-002 | Cross-link (consumer) | inherits: formulaId; requiredParams: formulaId; restoreOnBack: true |
| CFN-003 | Cross-link (consumer) | inherits: formulaId; requiredParams: formulaId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load catalog

```
Given: User mở FRM-001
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
Given: User click [Tính] trên ROE, nhập NetIncome=1.234T, Equity=6.678T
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