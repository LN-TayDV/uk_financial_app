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

## 1. Mục đích (1–2 câu)

Tra cứu 510+ công thức tài chính theo nhóm Ross — xem chi tiết, tính thử, lộ trình phụ thuộc.

## 2. User story

> Là **CFO**, tôi muốn **tìm công thức #30 ROE và tính thử với số BCTC**, để **hiểu và kiểm chứng kết quả trên màn
Dupont**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện       | Đến tiếp         |
|------------|-----------------|------------------|
| UI-EXPLAIN | Mở FORM #n      | FORM-01 chi tiết |
| Menu       | —               | FORM-01          |
| Deep-link  | `?formulaId=30` | Panel #30        |

## 4. Bố cục (wireframe — SDL-A: Master List + Detail)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-A / T1 — Thư viện công thức: list master (grid # | Tên | Nhóm | Trạng thái | Phiên bản) + detail panel (Biểu thức | Mô tả | Biến đầu vào | Ví dụ số). Phù hợp vì task = chọn 1 công thức từ catalog rồi xem/tính chi tiết; không phải filter + multi result (SDL-B) hay form soạn thảo (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV] + tiêu đề + [SEC Nhân bản] [SEC Đóng băng] | R06 |
| Z-SUB | Below Z-CMD | {Tabs} nhóm Ross + search + status filter | R07, R08 |
| Z-WORK | Center | Grid catalog + Panel chi tiết (select row) | R09, R18 |

### 4.3 Wireframe

```
┌─ Z-CMD ────────────────────────────────────────────────────────────────┐
│ [NAV ←]  "Thư viện Công thức"      [SEC Nhân bản] [SEC Đóng băng]    │
├─ Z-SUB: {Tabs} nhóm Ross + bộ lọc ───────────────────────────────────┤
│ [Danh mục] [BCTC & Ross] [Rủi ro & vốn] [Tăng trưởng] [Lộ trình]    │
│ Tìm kiếm [________]   Trạng thái [▼____]                             │
├─ Z-WORK ─────────────────────────────────────────────────────────────┤
│ ┌─ Grid catalog ───────────────────────────────────────────────────┐  │
│ │ #   | Tên (VN) | Nhóm  | Trạng thái | Phiên bản | [Xem] [Tính] │  │
│ │ #30 | ROE      | RATIO | Hoạt động  | v1.0      | [  ] [  ]    │  │
│ │ #45 | D/E      | LEVER | Hoạt động  | v1.0      | [  ] [  ]    │  │
│ └──────────────────────────────────────────────────────────────────┘  │
│ ┌─ Panel chi tiết (select row) ────────────────────────────────────┐  │
│ │ Biểu thức: [LaTeX] · Mô tả · Biến đầu vào · Ví dụ số            │  │
│ │ [Xem lộ trình]                                                    │  │
│ └──────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| groupTabs | Z-SUB | {Tabs} | — | M | 5 nhóm Ross; empty → EMPTY |
| searchBox | Z-SUB | [__] | — | M | debounce 300ms |
| statusFilter | Z-SUB | [▼] | — | S | ACTIVE / DRAFT / DEPRECATED |
| formulaGrid | Z-WORK | table | ✓ | L | 20 rows/page |
| colMaCongThuc | Z-WORK | grid-col | ✓ | S | readonly |
| colTenCongThuc | Z-WORK | grid-col | ✓ | M | readonly |
| colNhom | Z-WORK | grid-col | ✓ | S | readonly |
| colTrangThai | Z-WORK | grid-col badge | ✓ | S | Hoạt động / Đóng băng |
| colPhienBan | Z-WORK | grid-col | — | S | readonly |
| rowViewBtn | Z-WORK | [SEC] per-row | — | S | always |
| rowEvalBtn | Z-WORK | [RUN] per-row | — | S | CFO+; DEPRECATED → disabled |
| detailPanel | Z-WORK | panel | — | L | visible khi SELECTED |
| btnXemLichTrinh | Z-WORK | [SEC] in panel | — | S | visible khi SELECTED |
| cloneBtn | Z-CMD | [SEC] | — | S | QTV; DEPRECATED → disabled |
| deprecateBtn | Z-CMD | [SEC] | — | S | QTV; gated: selected + confirm |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| groupTabs | select | filter | FormulaQuery.theLoai | LOADED (filtered) | frm001_tab_* |
| searchBox | input | filter (debounce) | FormulaQuery.q | LOADED (filtered) | frm001_empty_no_result |
| statusFilter | change | filter | FormulaQuery.status | LOADED (filtered) | — |
| formulaGrid | select | load detail | GET /formulas/{id} | SELECTED | — |
| rowViewBtn | click | load detail | GET /formulas/{id} | SELECTED | — |
| rowEvalBtn | click | evaluate | POST /formulas/{id}/evaluate | EVALUATING → LOADED | frm001_error_evaluate |
| btnXemLichTrinh | click | load graph | GET /formulas/{id}/dependency-graph | GRAPH_LOAD | — |
| cloneBtn | click | navigate | CreateFormulaCommand (FRM-002) | → FRM-002 | — |
| deprecateBtn | click | deprecate | DeprecateCommand | DEPRECATING → LOADED | — |

### 4.6 Exceptions

Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Tab filter | ALGO-FRM001-001 | `FormulaQuery.theLoai` |
| Search box | ALGO-FRM001-001 | `FormulaQuery.q` |
| Status filter | ALGO-FRM001-001 | `FormulaQuery.status` |
| Grid rows | ALGO-FRM001-001 | `FormulaCatalogDTO.formulas[]` |
| Detail panel | ALGO-FRM001-002 | `FormulaDTO` |
| Evaluate button | ALGO-FRM001-003 | `POST /formulas/{id}/evaluate` |
| Dependency button | ALGO-FRM001-004 | `GET /formulas/{id}/dependency-graph` |
| Clone button | ALGO-FRM001-005 | `CreateFormulaCommand` (from FRM-002) |
| Deprecate button | ALGO-FRM001-005 | `DeprecateCommand` |

*Wire §4 — SDL-A compliant.*

### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Tab filter | FormulaQuery.theLoai | 5 formula groups per Ross taxonomy |
| Search box | FormulaQuery.q | Search by formula name or #ID |
| Status filter | FormulaQuery.status | ACTIVE / DRAFT / DEPRECATED |
| Grid: Ma cong thuc (#) | Formula.id | e.g., #30 = ROE, #45 = D/E |
| Grid: Ten cong thuc | Formula.name | Vietnamese name |
| Grid: Nhom | Formula.group | Ross group classification |
| Grid: Trang thai | Formula.status | ACTIVE / DEPRECATED |
| Grid: Phien ban | Formula.version | e.g., v1.0 |
| Detail: Bieu thuc | Formula.expression | LaTeX expression |
| Detail: Bien dau vao | Formula.variables | Input variable list |
| Detail: Vi du so | Formula.testCase | Example numeric evaluation |
| [Tinh] -> POST /formulas/{id}/evaluate | Real-time execution |
| [Xem] -> GET /formulas/{id} | Load detail |
| [Xem lich trinh] -> dependency graph | UC-FRM-002 |
| [Nhan ban] -> FRM-002 | UC-FRM-003 clone |
| [Dong bang] | UC-FRM-004 deprecate |
| Formula catalog SSOT | fn-formula.md #1-521 | Python FormulaCatalog |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Group tabs | FormulaQuery.theLoai | FormulaCatalogDTO |
| Search | FormulaQuery.q | FormulaQuery.q |
| Status filter | FormulaQuery.status | FormulaQuery.status |
| Grid rows | formulas[] | FormulaCatalogDTO.formulas[] |
| Ma cong thuc | formula.id | FormulaDTO.id |
| Ten cong thuc | formula.name | FormulaDTO.name |
| Nhom | formula.group | FormulaDTO.group |
| Trang thai | formula.status | FormulaDTO.status |
| Phien ban | formula.version | FormulaDTO.version |
| Bieu thuc | formula.expression | FormulaDTO.expression |
| Bien dau vao | formula.variables | FormulaDTO.variables[] |
| Vi du so | formula.testCase | FormulaDTO.testCase |

## 5. Trường & control

| Mã             | Nhãn VN      | Kiểu  | BB | Nguồn / Ghi chú     |
|----------------|--------------|-------|:--:|---------------------|
| `BoLocNhom`    | Nhóm         | Tab   |    | 5 phase             |
| `TuKhoa`       | Tìm kiếm     | Text  |    | Tên hoặc #          |
| `MaCongThuc`   | Mã           | Text  | ✓  | #1–#510             |
| `TenCongThuc`  | Tên          | Text  | ✓  | Tiếng Việt          |
| `NhomCongThuc` | Nhóm         | Text  |    |                     |
| `TrangThai`    | Trạng thái   | Badge |    | Hoạt động/Đóng băng |
| `PhienBan`     | Phiên bản    | Text  |    | v1.0                |
| `CongThucToan` | Biểu thức    | LaTeX |    | Panel               |
| `BienDauVao`   | Biến đầu vào | List  |    | SET-FORM-01         |
| `ViDuSo`       | Ví dụ số     | Số    |    |                     |

## 6. Hành động

| Nút              | Kết quả                 | Quyền      | Use Case     |
|------------------|-------------------------|------------|--------------|
| **Tính thử**     | Modal nhập biến → evaluate | CFO+       | UC-FRM-001   |
| **Xem lộ trình** | Sơ đồ phụ thuộc         | Tất cả Xem | UC-FRM-002   |
| **Nhân bản**     | → FRM-002 (clone)       | QTV        | UC-FRM-003   |
| **Đóng băng**    | Set status = DEPRECATED | QTV        | UC-FRM-004   |

## 7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method | Resource                              | DTO                                    |
|--------|---------------------------------------|----------------------------------------|
| GET    | `/formulas?group=&q=&status=`        | `FormulaQuery` → `FormulaCatalogDTO`    |
| GET    | `/formulas/{id}`                      | → `FormulaDTO`                         |
| POST   | `/formulas/{id}/evaluate`             | `{ variables: Record<string,number> }` → `{ result: number }` |
| GET    | `/formulas/{id}/dependency-graph`     | → `DependencyGraphDTO`                 |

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

| Enum          | Values                                          |
|---------------|-------------------------------------------------|
| `TheLoai`     | `RATIO` (Tỷ lệ), `GROWTH` (Tăng trưởng), `LEVERAGE` (Đòn bẩy), `CASH_FLOW` (Dòng tiền), `CUSTOM` (Tùy chỉnh) |
| `FormulaStatus`| `ACTIVE` (Hoạt động), `DRAFT` (Nháp), `DEPRECATED` (Đóng băng) |

## 8. Empty / Error / Stale

| State             | Copy VN                                        |
|-------------------|------------------------------------------------|
| Không kết quả tìm | *"Không tìm thấy công thức."*                  |
| Đóng băng         | Badge *Đóng băng* — không nhân bản             |
| Đang tải catalog  | Skeleton loader                                |
| Lỗi evaluate      | *"Không thể tính — kiểm tra biến đầu vào."*    |

## 9. State Machine

| State         | Trigger                      | UI                                      |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL`     | Screen mount                 | Skeleton loader                         |
| `LOADING`     | GET catalog in-flight        | Skeleton                                |
| `LOADED`      | FormulaCatalogDTO received   | Grid populated, tabs active             |
| `EMPTY`       | Query returns 0 formulas     | Empty state: *Không tìm thấy công thức* |
| `SELECTED`    | Row click                    | Detail panel loaded                     |
| `EVALUATING`  | POST evaluate in-flight      | Modal → Loading spinner                 |
| `GRAPH_LOAD`  | GET dependency-graph in-flight| Graph panel → Loading                  |
| `DEPRECATING` | Đóng băng in-flight          | Confirm modal → row badge Đóng băng    |
| `ERROR`       | API failure                  | Error banner + Retry                    |

## 10. §36A — Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts.

| #  | Screen Item          | Type     | Domain Meaning                  | DTO Field                    | ALGO | Use Case     | State      | Interaction         |
|----|----------------------|----------|---------------------------------|------------------------------|------|--------------|------------|---------------------|
| 1  | tabTheLoai           | tab      | FormulaGroup                    | FormulaQuery.theLoai         | ALGO-FRM001-001 | UC-FRM-001   | LOADED     | Click → reload      |
| 2  | inputSearch          | text     | Formula.search                  | FormulaQuery.q               | ALGO-FRM001-001 | UC-FRM-001   | LOADED     | Input → debounce    |
| 3  | filterStatus         | select   | FormulaStatus                   | FormulaQuery.status          | ALGO-FRM001-001 | UC-FRM-001   | LOADED     | Select → reload     |
| 4  | formulaGrid          | grid     | Formula[]                       | FormulaCatalogDTO.formulas   | ALGO-FRM001-001 | UC-FRM-001   | LOADED     | Select → SELECTED   |
| 5  | colMaCongThuc        | grid-col | Formula.maCongThuc              | FormulaDTO.maCongThuc        | ALGO-FRM001-001 | UC-FRM-001   | SELECTED   | —                   |
| 6  | colTenCongThuc       | grid-col | Formula.tenCongThuc             | FormulaDTO.tenCongThuc       | ALGO-FRM001-001 | UC-FRM-001   | SELECTED   | —                   |
| 7  | colTheLoai           | grid-col | Formula.theLoai                 | FormulaDTO.theLoai           | ALGO-FRM001-001 | UC-FRM-001   | SELECTED   | —                   |
| 8  | colTrangThai         | grid-col | Formula.trangThai               | FormulaDTO.trangThai         | ALGO-FRM001-001 | UC-FRM-001   | SELECTED   | Badge               |
| 9  | colPhienBan          | grid-col | Formula.phienBan                | FormulaDTO.phienBan          | ALGO-FRM001-001 | UC-FRM-001   | SELECTED   | —                   |
| 10 | btnXemDetail         | button   | Formula detail                  | FormulaDTO                   | ALGO-FRM001-002 | UC-FRM-001   | SELECTED   | Click → panel       |
| 11 | btnTinhThu           | button   | Evaluate formula                | POST /formulas/{id}/evaluate | ALGO-FRM001-003 | UC-FRM-001   | SELECTED   | Click → EVALUATING  |
| 12 | btnLichTrinh         | button   | Dependency graph                | GET /formulas/{id}/dependency-graph | ALGO-FRM001-004 | UC-FRM-002   | SELECTED   | Click → GRAPH_LOAD  |
| 13 | btnNhanBan           | button   | Clone formula                   | CreateFormulaCommand         | ALGO-FRM001-005 | UC-FRM-003   | SELECTED   | Click → FRM-002     |
| 14 | btnDongBang          | button   | Deprecate formula               | DeprecateCommand             | ALGO-FRM001-005 | UC-FRM-004   | SELECTED   | Confirm → LOADED    |
| 15 | detailPanel          | panel    | Formula detail                  | FormulaDTO                   | ALGO-FRM001-002 | UC-FRM-001   | SELECTED   | —                   |
| 16 | detailBieuThuc       | display  | Formula.bieuThuc                | FormulaDTO.bieuThuc          | ALGO-FRM001-002 | UC-FRM-001   | SELECTED   | LaTeX render        |
| 17 | detailBienSo         | list     | Formula.bienSo                  | FormulaDTO.bienSo            | ALGO-FRM001-002 | UC-FRM-001   | SELECTED   | —                   |
| 18 | detailMoTa           | display  | Formula.moTa                    | FormulaDTO.moTa              | ALGO-FRM001-002 | UC-FRM-001   | SELECTED   | —                   |
| 19 | detailViDuSo         | display  | Formula.viDuSo                  | FormulaDTO.viDuSo            | ALGO-FRM001-002 | UC-FRM-001   | SELECTED   | —                   |
| 20 | loadingSkeleton      | skeleton | Loading state                   | —                            | —    | —            | LOADING    | —                   |
| 21 | emptyStateMsg        | display  | No formulas found               | —                            | —    | —            | LOADED     | —                   |
| 22 | errorBanner          | error    | API error                       | —                            | —    | —            | ERROR      | + Retry             |

**Total: 22 items. Target: >= 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 22 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to FormulaDTO / FormulaCatalogDTO / commands |
| 3 | §36A Use Case column filled | PASS | UC-FRM-001…004 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 25 keys `frm001_*` |
| 13 | §14 Liên kết (back links) | PASS | §14: parent 06-phan-he-cong-thuc |
| 14 | §11 checklist itself present | PASS | This section |

## 12. §36D — Damodaran BC Mapping

| BC      | Domain Concept         | Formula / Source                          | Source Reference | Screen Item         |
|---------|------------------------|-------------------------------------------|------------------|---------------------|
| FORM    | Financial Formula      | Ross groups → 510 formulas                | Damodaran Ch.2-4 | formulaGrid         |
| FORM    | ROE (DuPont)           | NI / Equity = (NI/Sales) × (Sales/Assets) × (Assets/Equity) | Damodaran Ch.4 | detailBieuThuc (#30) |
| FORM    | D/E Ratio              | Total Debt / Total Equity                 | Damodaran Ch.4   | colTheLoai=LEVER    |
| FORM    | Dependency Graph       | Formula → variable references             | Internal         | btnLichTrinh        |
| FORM    | Formula Versioning     | phienBan, trangThai lifecycle             | Internal policy  | colPhienBan, colTrangThai |

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `FRM001_1` | Thư viện Công thức | Header |
| `FRM001_2` | Danh mục | Tab |
| `FRM001_3` | BCTC & Ross | Tab |
| `FRM001_4` | Rủi ro & vốn | Tab |
| `FRM001_5` | Tăng trưởng | Tab |
| `FRM001_6` | Lộ trình | Tab |
| `FRM001_7` | Tìm kiếm mã hoặc tên... | Search |
| `FRM001_8` | Lọc trạng thái | Filter |
| `FRM001_9` | Mã | Grid column |
| `FRM001_10` | Tên | Grid column |
| `FRM001_11` | Nhóm | Grid column |
| `FRM001_12` | Trạng thái | Grid column |
| `FRM001_13` | Phiên bản | Grid column |
| `FRM001_14` | Xem | Action button |
| `FRM001_15` | Tính | Action button |
| `FRM001_16` | Nhân bản | Secondary button |
| `FRM001_17` | Đóng băng | Secondary button |
| `FRM001_18` | Biểu thức | Panel |
| `FRM001_19` | Mô tả | Panel |
| `FRM001_20` | Biến đầu vào | Panel |
| `FRM001_21` | Ví dụ số | Panel |
| `FRM001_22` | Không tìm thấy công thức | Empty state |
| `FRM001_23` | Không thể tính — kiểm tra biến đầu vào | Error |
| `FRM001_24` | Đang tải... | Loading |
| `FRM001_25` | Đang tính... | Evaluating |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `FRM001_1` | Formula Library | Header |
| `FRM001_2` | Catalog | Tab |
| `FRM001_3` | BCTC & Ross | Tab |
| `FRM001_4` | Risk & Capital | Tab |
| `FRM001_5` | Growth | Tab |
| `FRM001_6` | Dependency | Tab |
| `FRM001_7` | Search code or name... | Search |
| `FRM001_8` | Filter status | Filter |
| `FRM001_9` | Code | Grid column |
| `FRM001_10` | Name | Grid column |
| `FRM001_11` | Group | Grid column |
| `FRM001_12` | Status | Grid column |
| `FRM001_13` | Version | Grid column |
| `FRM001_14` | View | Action button |
| `FRM001_15` | Evaluate | Action button |
| `FRM001_16` | Clone | Secondary button |
| `FRM001_17` | Deprecate | Secondary button |
| `FRM001_18` | Expression | Panel |
| `FRM001_19` | Description | Panel |
| `FRM001_20` | Input Variables | Panel |
| `FRM001_21` | Example Value | Panel |
| `FRM001_22` | No formulas found | Empty state |
| `FRM001_23` | Cannot evaluate — check input variables | Error |
| `FRM001_24` | Loading... | Loading |
| `FRM001_25` | Evaluating... | Evaluating |

**Total: 25 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của FRM-001A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `FRM001_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent**: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- **SET-FORM-01**: [SET-FORM-01.md](../SET-FORM-01/)
- **CFO**: [MAIN-CFO-01.md](../MAIN-CFO-01/)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-001.md](./domain/usecase/UC-FRM-001.md), [UC-FRM-002.md](./domain/usecase/UC-FRM-002.md), [UC-FRM-003.md](./domain/usecase/UC-FRM-003.md), [UC-FRM-004.md](./domain/usecase/UC-FRM-004.md)
