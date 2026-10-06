# FRM-101 — Domain Design

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | FRM (Formula Management) |
| Sub-domain | Variable Catalog (Supporting — configuration) |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Active Record (CRUD with variable → formula dependency check) |
| Architecture | Layered |
| Screen mapping | FRM-001 (Formula Library) parent → FRM-101 (Variables) setting · FRM-002 (Formula Authoring) consumes variables · FRM-102 (Formula Testing) consumes variables |

## 2. Domain Events

| Event | Description |
|---|---|
| `VariableCreated` | A new variable was registered in the catalog |
| `VariableUpdated` | Variable metadata (name, unit, path) was changed |
| `VariableDeleted` | Variable was removed from catalog (blocked if ACTIVE formula references it) |
| `VariableRefreshed` | Variable value was re-fetched from its data source (BCTC, NH, AR, AP, VAY, MANUAL) |

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| Variable (BienSo) | A named placeholder `{MaBien}` used in formula expressions; has type, unit, data source, and optional BCTC path | `Formula.bienSo[]` from FRM-001 spec §7 — Variables are the input layer for formula evaluation |
| Variable Type (LoaiBienSo) | SYSTEM / CALCULATED / USER — governs mutability and lifecycle | Mirrors `FormulaStatus` hierarchy (LOCKED vs DRAFT) from FRM-002 §7.7 |
| Data Source (NguonDuLieu) | Where variable value originates: BCTC, NH, AR, AP, VAY, WACC_PARAMS, COVENANT, MANUAL | Consistent with DATA-02 BCTC intake pipeline (FRM-101 SPEC.md §14) |
| Unit (DonVi) | Physical unit of the variable value: VND / LAN / PCT / DAY | Consistent with `VariableCatalogDTO.donVi` in FRM-101 SPEC.md §7.2 |
| BCTC Path (DuongDanBCTC) | Maps a variable to a specific line item in a BCTC report (e.g., "B02 dòng 01") | Maps to `BCTC line reference` in `api_registry/form-variables.json` |
| Formula Dependency | A formula that references a variable in its expression | Consistent with `DependencyGraphDTO` from FRM-001 §7 and FRM-002 §7.6 — variable is an input to the evaluation engine |

## 4. Value Objects

```typescript
// VariableId — identity with format {Name}
class VariableId {
    constructor(public readonly value: string) {  // e.g., "DoanhThu", "LNST"
        if (!/^\{?[A-Za-z0-9]+}?$/.test(value)) {
            throw new DomainException('ERR_VAR_INVALID_ID', 'MaBien must match {Name} format');
        }
    }
    toString(): string { return `{${this.value}}`; }
}

// BctcPath — validated BCTC line reference
class BctcPath {
    constructor(public readonly value: string) { }  // e.g., "B02 dòng 01"
}

// VariableUnit — enumerated physical unit
type VariableUnit = 'VND' | 'LAN' | 'PCT' | 'DAY';

// VariableType — enumerated mutability tier
type VariableType = 'SYSTEM' | 'CALCULATED' | 'USER';

// DataSource — enumerated origin
type DataSource = 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL';
```

## 5. Entity & Aggregate Root

```
Variable (Aggregate Root)
├── id: VariableId          // {MaBien}, unique
├── name: string             // TenBienSo — display label
├── type: VariableType      // LoaiBienSo
├── source: DataSource      // NguonDuLieu
├── unit: VariableUnit      // DonVi
├── bctcPath?: BctcPath    // DuongDanBCTC — required when source = BCTC
├── description?: string    // MoTa
├── sourceFormula?: string  // congThucNguon — for CALCULATED type
└── currentValue?: GiaTriHienTai  // giaTriHienTai — runtime, not persisted

GiaTriHienTai (embedded VO)
├── value: number
├── period: string           // kyHienTai
└── asOf: string            // timestamp
```

**Aggregate boundary:** Variable is the sole aggregate root. All state transitions (create, update, delete, refresh) flow through the Variable aggregate. Formula dependency checks are performed in the domain service layer before deletion is permitted.

## 6. Business Rules & Invariants

| ID | Rule | Enforcement |
|---|---|---|
| BR-FRM-101-01 | `MaBien` must follow `{Name}` format and be unique across the catalog | CreateCommand validator |
| BR-FRM-101-02 | `NguonDuLieu = BCTC` → `DuongDanBCTC` is mandatory | CreateCommand / UpdateCommand validator |
| BR-FRM-101-03 | Cannot delete a Variable referenced by any ACTIVE Formula | DeleteCommand — check `DependencyGraphDTO` before delete |
| BR-FRM-101-04 | SYSTEM-type variables are read-only (readOnlyFields = ['type', 'source']) | UI enforces; BE rejects mutations |
| BR-FRM-101-05 | CALCULATED variables may have `sourceFormula` — evaluated at refresh | Refresh logic dispatches to formula engine |
| BR-FRM-101-06 | Variable value refresh targets the `ky` (period) specified in RefreshQuery | RefreshQuery.ky filters the data source query |

**Deletion protection message:** *"Biến đang được công thức #n sử dụng."* (FRM-101 SPEC.md §10)

## 7. Domain State (LOCKED scenario)

N/A — this is a configuration entity, not a document. There is no workflow state machine for the Variable aggregate itself. The related Formula entity carries the `LOCKED` state (FRM-002 §7.7), which is the mechanism that blocks variable deletion.

## 8. Domain Service

```typescript
// TypeScript signatures

// VariableService
interface IVariableRepository {
    findAll(query?: VariableQuery): VariableCatalogDTO;
    findById(maBienSo: string): VariableDTO | null;
    create(cmd: CreateVariableCommand): VariableDTO;
    update(maBienSo: string, cmd: UpdateVariableCommand): VariableDTO;
    delete(cmd: DeleteVariableCommand): void;  // throws if in-use
    refresh(query: RefreshQuery): RefreshResult;
}

interface VariableQuery {
    loaiBienSo?: 'SYSTEM' | 'CALCULATED' | 'USER';
    nguonDuLieu?: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL';
    q?: string;
}

interface CreateVariableCommand {
    maBienSo: string;
    tenBienSo: string;
    loaiBienSo: 'SYSTEM' | 'CALCULATED' | 'USER';
    nguonDuLieu: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL';
    donVi: 'VND' | 'LAN' | 'PCT' | 'DAY';
    duongDanBCTC?: string;
    moTa?: string;
    congThucNguon?: string;
}

interface UpdateVariableCommand {
    maBienSo: string;
    tenBienSo?: string;
    donVi?: 'VND' | 'LAN' | 'PCT' | 'DAY';
    moTa?: string;
    congThucNguon?: string;
}

interface DeleteVariableCommand {
    maBienSo: string;
}

interface RefreshQuery {
    ky: string;
}

// FormulaVariableCheckService — cross-aggregate dependency check
interface IFormulaRepository {
    findActiveFormulasReferencing(maBienSo: string): FormulaDTO[];
}

// DataSourceResolver — maps NguonDuLieu to correct data intake
interface IDataSourceResolver {
    resolve(source: DataSource, bctcPath?: BctcPath): DataSourceHandle;
}
```

## 9. Data Lineage

```
Variable.maBienSo
    → Formula.bienSo[]          (FRM-001 §7.2 FormulaDTO.bienSo)
    → Formula.expression        (FRM-002 §7.4 ParseTreeNode.type=VARIABLE)
    → FormulaEvaluatePhase{2,3} (eval path: p(params, "maBienSo"))
    → VariableCatalogDTO        (FRM-101 API GET /settings/form/variables)

Variable.currentValue
    ← BCTC intake (DATA-02: B01/B02 line items)
    ← NH / AR / AP / VAY source systems
    ← MANUAL input (direct user entry)
    ← WACC_PARAMS / COVENANT (FRM-102 test-run evaluation)

Variable.unit (DonVi)
    → VariableCatalogDTO.donViOptions (VND/LAN/PCT/DAY)
    → Formula result display (FRM-001 panel: "đ" / "lần" / "%")
    → FRM-102 TestResultDTO.unit
```

### §6.1 Screen Item Traceability

| Screen Item | Domain Concept | DTO Field | Source |
|---|---|---|---|
| Grid: Mã biến | Variable.id | `VariableDTO.maBienSo` | Variable aggregate |
| Grid: Tên hiển thị | Variable.name | `VariableDTO.tenBienSo` | Variable aggregate |
| Grid: Kiểu | Variable.type | `VariableDTO.loaiBienSo` | Variable aggregate |
| Grid: Nguồn | Variable.source | `VariableDTO.nguonDuLieu` | Variable aggregate |
| Grid: Chỉ tiêu BCTC | Variable.bctcPath | `VariableDTO.duongDanBCTC` | Variable aggregate (BctcPath VO) |
| Grid: Mô tả | Variable.description | `VariableDTO.moTa` | Variable aggregate |
| Button: Sửa | Variable.update | `UpdateVariableCommand` | VariableService |
| Button: Thêm biến | Variable.create | `CreateVariableCommand` | VariableService |
| Button: Lưu | Variable.persist | Create/Update command | VariableService |
| Button: Hủy | Variable.discard | — | UI state discard |
| Refresh action | Variable.refreshValue | `RefreshQuery` → `RefreshResult` | VariableService |
| Form: Mã biến | VariableId | `CreateVariableCommand.maBienSo` | VariableId VO |
| Form: Kiểu dropdown | LoaiBienSo options | `VariableCatalogDTO.loaiOptions` | Enumerated |
| Form: Nguồn dropdown | NguonDuLieu options | `VariableCatalogDTO.nguonOptions` | Enumerated |
| Form: Đơn vị | VariableUnit options | `VariableCatalogDTO.donViOptions` | Enumerated |
| Error: Trùng MaBien | BR-FRM-101-01 | Validation error | VariableRepository |
| Error: Thiếu DuongDanBCTC | BR-FRM-101-02 | Validation error | CreateCommand validator |
| Error: Biến đang dùng | BR-FRM-101-03 | `ERR_VAR_IN_USE` | FormulaVariableCheckService |

### §6.2 Domain Traceability Summary

- **Total screen items:** 17
- **Domain concepts covered:** 9 (Variable, VariableId, VariableType, DataSource, VariableUnit, BctcPath, Formula, Dependency, GiaTriHienTai)
- **Traceable items:** 17 / 17 (100%)
- **Untraceable items:** 0

### §6.3 I18N Key Coverage

| Screen label VN | I18N key pattern | Status |
|---|---|---|
| Mã biến | `frm101.label.maBien` | Required |
| Tên hiển thị | `frm101.label.tenBien` | Required |
| Kiểu | `frm101.label.loaiBien` | Required |
| Nguồn | `frm101.label.nguon` | Required |
| Chỉ tiêu BCTC | `frm101.label.bctcPath` | Required |
| Mô tả | `frm101.label.moTa` | Required |
| Đơn vị | `frm101.label.donVi` | Required |
| Thêm biến | `frm101.button.add` | Required |
| Lưu | `frm101.button.save` | Required |
| Hủy | `frm101.button.cancel` | Required |
| Sửa | `frm101.button.edit` | Required |
| Biến đang được công thức sử dụng | `frm101.error.inUse` | Required |
| Mã biến trùng lặp | `frm101.error.duplicate` | Required |
| Nguồn BCTC bắt buộc đường dẫn | `frm101.error.bctcPathRequired` | Required |
| SYSTEM | `frm101.type.system` | Required |
| CALCULATED | `frm101.type.calculated` | Required |
| USER | `frm101.type.user` | Required |
| BCTC / NH / AR / AP / VAY / WACC_PARAMS / COVENANT / MANUAL | `frm101.source.*` | Required |
| VND / LAN / PCT / DAY | `frm101.unit.*` | Required |

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-FRM-101-01 | VariableRepository.findAll | VariableQuery | VariableCatalogDTO | BE: VariableRepository |
| ALGO-FRM-101-02 | VariableService.create | CreateVariableCommand | VariableDTO | BE: VariableService |
| ALGO-FRM-101-03 | VariableService.update | maBienSo + UpdateVariableCommand | VariableDTO | BE: VariableService |
| ALGO-FRM-101-04 | VariableService.delete | DeleteVariableCommand | void | BE: VariableService |
| ALGO-FRM-101-05 | VariableService.refresh | RefreshQuery | RefreshResult | BE: VariableService |
| ALGO-FRM-101-06 | FormulaVariableCheckService.findActive | maBienSo | FormulaDTO[] | BE: FormulaRepository |
| ALGO-FRM-101-07 | DataSourceResolver.resolve | DataSource + BctcPath | DataSourceHandle | BE: DataSourceResolver |
| ALGO-FRM-101-08 | VariableId.validate | string | ValidationResult | BE: VariableId VO |
| ALGO-FRM-101-09 | RefreshResultBuilder.build | VariableDTO[] + ky | RefreshResult | BE: RefreshService |
