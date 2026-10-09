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

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A** (Master List + Detail) với zones Z-CMD / Z-SUB(Tabs) / Z-WORK(Grid+Panel) / Z-AUX.

```
┌─ Z-CMD ─────────────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Thư viện Công thức"   [SEC Nhân bản] [SEC Đóng băng]                │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ Z-SUB (Tabs):  [Danh mục] [BCTC & Ross] [Rủi ro & vốn] [Tăng trưởng] [Lộ trình]    │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                                            │
│ ┌─ Grid: # | Tên (VN) | Nhóm | Trạng thái | Phiên bản | [Xem][Tính]              │ │
│ │ □ #30    | ROE       | RATIO | ACTIVE    | v1.0      | [ ][ ]                   │ │
│ │ □ #45    | D/E       | LEVER | ACTIVE    | v1.0      | [ ][ ]                   │ │
│ └──────────────────────────────────────────────────────────────────────────────────┘ │
│ ├─ Panel chi tiết (select row): Biểu thức | Mô tả | Biến đầu vào | Ví dụ số       │ │
│ └──────────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

**ALGO Mapping in Wireframe:**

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

> Xem `domain/design.md` §7 Domain State (canonical state machine).

| State         | Trigger                      | UI                                      |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL`     | Screen mount                 | Skeleton loader                         |
| `LOADING`     | GET catalog in-flight        | Skeleton                                |
| `LOADED`      | FormulaCatalogDTO received   | Grid populated, tabs active             |
| `SELECTED`    | Row click                    | Detail panel loaded                     |
| `EVALUATING`  | POST evaluate in-flight      | Modal → Loading spinner                 |
| `GRAPH_LOAD`  | GET dependency-graph in-flight| Graph panel → Loading                  |
| `ERROR`       | API failure                  | Error banner + Retry                    |

## 10. §36A — Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts.

| #  | Screen Item          | Type     | Domain Source                  | DTO Field                    | Use Case     | State      | Interaction         |
|----|----------------------|----------|--------------------------------|------------------------------|--------------|------------|---------------------|
| 1  | tabTheLoai           | tab      | FormulaGroup                   | FormulaQuery.theLoai         | UC-FRM-001   | LOADED     | Click → reload      |
| 2  | inputSearch          | text     | Formula.search                 | FormulaQuery.q               | UC-FRM-001   | LOADED     | Input → debounce    |
| 3  | filterStatus         | select   | FormulaStatus                  | FormulaQuery.status          | UC-FRM-001   | LOADED     | Select → reload     |
| 4  | formulaGrid          | grid     | Formula[]                      | FormulaCatalogDTO.formulas   | UC-FRM-001   | LOADED     | Select → SELECTED   |
| 5  | colMaCongThuc        | grid-col | Formula.maCongThuc             | FormulaDTO.maCongThuc        | UC-FRM-001   | SELECTED   | —                   |
| 6  | colTenCongThuc       | grid-col | Formula.tenCongThuc            | FormulaDTO.tenCongThuc       | UC-FRM-001   | SELECTED   | —                   |
| 7  | colTheLoai           | grid-col | Formula.theLoai                | FormulaDTO.theLoai           | UC-FRM-001   | SELECTED   | —                   |
| 8  | colTrangThai         | grid-col | Formula.trangThai              | FormulaDTO.trangThai         | UC-FRM-001   | SELECTED   | Badge               |
| 9  | colPhienBan          | grid-col | Formula.phienBan               | FormulaDTO.phienBan          | UC-FRM-001   | SELECTED   | —                   |
| 10 | btnXemDetail         | button   | Formula detail                 | FormulaDTO                   | UC-FRM-001   | SELECTED   | Click → panel       |
| 11 | btnTinhThu           | button   | Evaluate formula               | POST /formulas/{id}/evaluate | UC-FRM-001   | SELECTED   | Click → EVALUATING  |
| 12 | btnLichTrinh         | button   | Dependency graph               | GET /formulas/{id}/dep-graph | UC-FRM-002   | SELECTED   | Click → GRAPH_LOAD  |
| 13 | btnNhanBan           | button   | Clone formula                  | CreateFormulaCommand         | UC-FRM-003   | SELECTED   | Click → FRM-002     |
| 14 | btnDongBang          | button   | Deprecate formula              | DeprecateCommand             | UC-FRM-004   | SELECTED   | Confirm → LOADED    |
| 15 | detailPanel          | panel    | Formula detail                 | FormulaDTO                   | UC-FRM-001   | SELECTED   | —                   |
| 16 | detailBieuThuc       | display  | Formula.bieuThuc               | FormulaDTO.bieuThuc          | UC-FRM-001   | SELECTED   | LaTeX render        |
| 17 | detailBienSo         | list     | Formula.bienSo                 | FormulaDTO.bienSo            | UC-FRM-001   | SELECTED   | —                   |
| 18 | detailMoTa           | display  | Formula.moTa                   | FormulaDTO.moTa              | UC-FRM-001   | SELECTED   | —                   |
| 19 | detailViDuSo         | display  | Formula.viDuSo                 | FormulaDTO.viDuSo            | UC-FRM-001   | SELECTED   | —                   |
| 20 | loadingSkeleton      | skeleton | Loading state                  | —                            | —            | LOADING    | —                   |
| 21 | emptyStateMsg        | display  | No formulas found              | —                            | —            | LOADED     | —                   |
| 22 | errorBanner          | error    | API error                      | —                            | —            | ERROR      | + Retry             |

**Total: 22 items. Target: >= 10. Status: PASS.**

## 11. §36B — ALGO Outputs

| ALGO            | Screen Item                              | DTO Output                          |
|-----------------|------------------------------------------|-------------------------------------|
| ALGO-FRM001-001 | tabTheLoai, inputSearch, filterStatus... | FormulaCatalogDTO                   |
| ALGO-FRM001-002 | formulaGrid select                       | FormulaDTO                          |
| ALGO-FRM001-003 | btnTinhThu                               | POST /formulas/{id}/evaluate → result |
| ALGO-FRM001-004 | btnLichTrinh                             | DependencyGraphDTO                  |
| ALGO-FRM001-005 | btnNhanBan, btnDongBang                  | CreateFormulaCommand / DeprecateCommand |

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
| `frm001_screen_title` | Thư viện Công thức | Header |
| `frm001_tab_danh_muc` | Danh mục | Tab |
| `frm001_tab_bctc_ross` | BCTC & Ross | Tab |
| `frm001_tab_rui_ro_von` | Rủi ro & vốn | Tab |
| `frm001_tab_tang_truong` | Tăng trưởng | Tab |
| `frm001_tab_lo_trinh` | Lộ trình | Tab |
| `frm001_search_placeholder` | Tìm kiếm mã hoặc tên... | Search |
| `frm001_filter_status` | Lọc trạng thái | Filter |
| `frm001_col_ma` | Mã | Grid column |
| `frm001_col_ten` | Tên | Grid column |
| `frm001_col_nhom` | Nhóm | Grid column |
| `frm001_col_trang_thai` | Trạng thái | Grid column |
| `frm001_col_phien_ban` | Phiên bản | Grid column |
| `frm001_btn_xem` | Xem | Action button |
| `frm001_btn_tinh` | Tính | Action button |
| `frm001_btn_nhan_ban` | Nhân bản | Secondary button |
| `frm001_btn_dong_bang` | Đóng băng | Secondary button |
| `frm001_detail_bieu_thuc` | Biểu thức | Panel |
| `frm001_detail_mo_ta` | Mô tả | Panel |
| `frm001_detail_bien_dau_vao` | Biến đầu vào | Panel |
| `frm001_detail_vi_du_so` | Ví dụ số | Panel |
| `frm001_empty_no_result` | Không tìm thấy công thức | Empty state |
| `frm001_error_evaluate` | Không thể tính — kiểm tra biến đầu vào | Error |
| `frm001_loading` | Đang tải... | Loading |
| `frm001_evaluating` | Đang tính... | Evaluating |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `frm001_screen_title` | Formula Library | Header |
| `frm001_tab_danh_muc` | Catalog | Tab |
| `frm001_tab_bctc_ross` | BCTC & Ross | Tab |
| `frm001_tab_rui_ro_von` | Risk & Capital | Tab |
| `frm001_tab_tang_truong` | Growth | Tab |
| `frm001_tab_lo_trinh` | Dependency | Tab |
| `frm001_search_placeholder` | Search code or name... | Search |
| `frm001_filter_status` | Filter status | Filter |
| `frm001_col_ma` | Code | Grid column |
| `frm001_col_ten` | Name | Grid column |
| `frm001_col_nhom` | Group | Grid column |
| `frm001_col_trang_thai` | Status | Grid column |
| `frm001_col_phien_ban` | Version | Grid column |
| `frm001_btn_xem` | View | Action button |
| `frm001_btn_tinh` | Evaluate | Action button |
| `frm001_btn_nhan_ban` | Clone | Secondary button |
| `frm001_btn_dong_bang` | Deprecate | Secondary button |
| `frm001_detail_bieu_thuc` | Expression | Panel |
| `frm001_detail_mo_ta` | Description | Panel |
| `frm001_detail_bien_dau_vao` | Input Variables | Panel |
| `frm001_detail_vi_du_so` | Example Value | Panel |
| `frm001_empty_no_result` | No formulas found | Empty state |
| `frm001_error_evaluate` | Cannot evaluate — check input variables | Error |
| `frm001_loading` | Loading... | Loading |
| `frm001_evaluating` | Evaluating... | Evaluating |

**Total: 25 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

## 14. Liên kết

- **Parent**: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- **SET-FORM-01**: [SET-FORM-01.md](../SET-FORM-01/)
- **CFO**: [MAIN-CFO-01.md](../MAIN-CFO-01/)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-001.md](./domain/usecase/UC-FRM-001.md), [UC-FRM-002.md](./domain/usecase/UC-FRM-002.md), [UC-FRM-003.md](./domain/usecase/UC-FRM-003.md), [UC-FRM-004.md](./domain/usecase/UC-FRM-004.md)
