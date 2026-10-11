# ACC-005 — Domain Design

> **Bounded Context**: Cash Flow & Liquidity Management (Master Data sub-domain)
> **Aggregate Root**: `DescriptionCodeBook` · **Entity**: `DescriptionCode`
> **Entity file**: `../entity/design.md`
> **Screen type**: S11 Config | **Role**: main | **Pattern**: PATTERN-005 (Master-Detail CRUD)

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | Cash Flow & Liquidity Management |
| Sub-domain | Master Data (DescriptionCodeBook) |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Domain Model (Aggregate Root) |
| Architecture | Layered |
| Screen mapping | ACC-001 (parent, drill-through) → ACC-005 (master data) |
| Purpose | Administer controlled vocabulary for `CashFlowStatement.descriptionId` |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `DescriptionCodeCreated` | New code added to catalogue (ALGO-102) |
| `DescriptionCodeUpdated` | Label/category changed (ALGO-103) |
| `DescriptionCodeDeactivated` | Code set INACTIVE — no longer selectable for new postings (ALGO-104) |
| `DescriptionCodeReactivated` | Code restored to ACTIVE (ALGO-106) |

**Event consumers**: `DescriptionCodeAuditLog` · `DescriptionCodeCache` · `CashFlowEntryPicker` (filters `isSelectable`)

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with |
|---|---|---|
| **DescriptionCode** | Individual code entry (4-digit ID + label + category + status) | `../entity/design.md` |
| **DescriptionCodeBook** | Aggregate Root — owns all codes, enforces invariants | `INV-AGGR-01` |
| **DescriptionCodeId** | VO wrapping 4-digit string `/^[0-9]{4}$/` | INV-DESC-001 |
| **FlowCategory** | OPERATING / INVESTING / FINANCING — groups cash flows | CF-001 standard |
| **DescriptionCodeStatus** | ACTIVE / INACTIVE — admin lifecycle decision | INV-DESC-004..009 |
| **isSelectable** | VO dẫn xuất: `(status === 'ACTIVE')` — controls picker | `CashFlowEntryPicker` |
| **isCategoryLocked** | VO dẫn xuất: `(usageCount > 0)` — category immutable | INV-DESC-009 |
| **usageCount** | Read-model: number of `CashFlowStatement` referencing this code | ALGO-105 |

---

## 4. Value Objects

```typescript
type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';
type DescriptionCodeStatus = 'ACTIVE' | 'INACTIVE';
type isSelectable = boolean;      // = (status === 'ACTIVE')
type isCategoryLocked = boolean;  // = (usageCount > 0)

interface DescriptionCodeId {
    value: string;               // /^[0-9]{4}$/
}

interface DescriptionCode {
    id: DescriptionCodeId;
    label: string;               // 1..120 chars after trim
    category: FlowCategory;
    status: DescriptionCodeStatus;
    usageCount: number;          // read-model
    createdAt: string;           // ISO datetime
    updatedAt: string;           // ISO datetime
}

interface DescriptionCodeListQuery {
    search?: string;             // case-insensitive: matches id.value OR label
    category?: FlowCategory;
    status?: DescriptionCodeStatus;
    page: number;               // 1-based
    pageSize: number;            // 20 | 50 | 100
}

interface CreateDescriptionCodeInput {
    id: DescriptionCodeId;
    label: string;
    category: FlowCategory;
}

interface UpdateDescriptionCodePatch {
    label?: string;             // INV-DESC-008: always allowed
    category?: FlowCategory;    // INV-DESC-009: only when usageCount == 0
}

interface DescriptionCodeListVM {
    items: DescriptionCodeListItemVM[];
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    totalActive: number;        // count on filtered set
    totalInactive: number;      // count on filtered set
}

interface DescriptionCodeListItemVM {
    id: DescriptionCodeId;
    label: string;
    category: FlowCategory;
    status: DescriptionCodeStatus;
    usageCount: number;
    isCategoryLocked: boolean;
    isSelectable: boolean;
    createdAt: string;
    updatedAt: string;
}
```

---

## 5. Entity & Aggregate Root

### Aggregate Root: DescriptionCodeBook

```typescript
class DescriptionCodeBook {
    private items: DescriptionCode[];

    findById(id: DescriptionCodeId): DescriptionCode | null;
    exists(id: DescriptionCodeId): boolean;
    existsLabelIn(label: string, category: FlowCategory): boolean;
    all(): readonly DescriptionCode[];
    countByStatus(status: DescriptionCodeStatus): number;
    countActiveByCategory(category: FlowCategory): number;
    nextCode(): DescriptionCodeId;  // max(code) + 1, zero-pad 4
}
```

### Entity: DescriptionCode

```typescript
// Defined in §4 above — aggregate member of DescriptionCodeBook
```

**Key relationship**: `CashFlowStatement.descriptionId: DescriptionCodeId` (N:1) — `usageCount` is a read-model projected from this.

---

## 6. Business Rules & Invariants

| ID | Rule | Type | Error |
|---|---|---|---|
| INV-DESC-001 | `id.value` matches `/^[0-9]{4}$/` | Mandatory | "Mã phải gồm đúng 4 chữ số" |
| INV-DESC-002 | `id` unique in catalogue | Mandatory | "Mã này đã có trong danh mục" |
| INV-DESC-003 | `category ∈ {OPERATING, INVESTING, FINANCING}` | Mandatory | "Vui lòng chọn nhóm tổng hợp" |
| INV-DESC-004 | Hard delete only when `usageCount == 0` | Mandatory | "Không thể xoá — mã đang được dùng" |
| INV-DESC-005 | Reactivate only when `usageCount == 0` | Mandatory | "Không thể kích hoạt lại — vẫn đang được dùng" |
| ~~INV-DESC-006~~ | ~~`usageCount > 0` ⇒ `status = INACTIVE`~~ | **DEPRECATED 2026-10-03** | — |
| INV-DESC-007 | `label` not empty after trim, ≤ 120 chars | Mandatory | "Tên mô tả không được để trống" / "không vượt quá 120 ký tự" |
| INV-DESC-008 | `label` editable even when `usageCount > 0` | Allowed | — |
| INV-DESC-009 | `category` NOT editable when `usageCount > 0` | Mandatory | "Không thể đổi nhóm khi mã đã có lịch sử" |
| INV-AGGR-01 | Catalogue must have ≥ 1 ACTIVE code of `OPERATING` category | Mandatory | "Phải giữ ít nhất 1 mã hoạt động kinh doanh đang dùng" |

---

## 7. Domain State (LOCKED scenario)

> Not applicable — ACC-005 is a master-data management screen (S11 Config), not a locked analytical scenario.
> State is the live `DescriptionCodeBook` aggregate.

**Seed data consistency check**: OPERATING & ACTIVE = 4 codes (0001, 0004, 0006, 0007) — INV-AGGR-01 satisfied. `nextCode()` = **0011**.

---

## 8. Domain Service

```typescript
class DescriptionCodeService {
    /** ALGO-101: Query with filter + pagination */
    list(query: DescriptionCodeListQuery): DescriptionCodeListVM;

    /** ALGO-102: Create new code */
    create(input: CreateDescriptionCodeInput): DescriptionCode;

    /** ALGO-103: Update label (always) or category (only when usageCount == 0) */
    update(id: DescriptionCodeId, patch: UpdateDescriptionCodePatch): DescriptionCode;

    /** ALGO-104: Soft-deactivate (status → INACTIVE) */
    deactivate(id: DescriptionCodeId): DescriptionCode;

    /** ALGO-105: Read usage count from CashFlowStatement */
    getUsageCount(id: DescriptionCodeId): number;

    /** ALGO-106: Reactivate (INACTIVE → ACTIVE) */
    reactivate(id: DescriptionCodeId): DescriptionCode;
}
```

---

## 9. Data Lineage

```
CashFlowStatement ──(via descriptionId)──► DescriptionCode
                                              │
                                              ├── category ──► FlowCategory (OPERATING/INVESTING/FINANCING)
                                              └── isSelectable ──► CashFlowEntryPicker (filters for new postings)

ACC-005:
  Seed 10 codes ──► DescriptionCodeBook ──► DescriptionCodeService.list ──► ALGO-101 ──► DescriptionCodeListVM ──► codeTable
  codeInput/labelInput/categorySelect ──► CreateDescriptionCodeInput ──► ALGO-102 ──► DescriptionCodeCreated event
  tableRow selection ──► ALGO-103/104/106 ──► domain events
```

### §6.1 Screen Item Traceability

> **Screen**: ACC-005 — DescriptionCodeBook
> **Screen Type**: S11 Config | **Density**: D2 | **Anchor**: codeTable
> **Screen Role**: main | **Pattern**: PATTERN-005

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | DISPLAY | "Danh mục mã mô tả" — page header | — | — | LOADED | — |
| 2 | purposeLine | DISPLAY | Purpose explanation (LINT-L1) | — | — | LOADED | — |
| 3 | breadcrumb | NAVIGATION | Quay lại ACC-001 (parent) | — | — | LOADED | Click → ACC-001 |
| 4 | btnCreate | COMMAND | Mở phiếu tạo mã | — | ALGO-102 | LOADED | Click → view `create` |
| 5 | btnEdit | COMMAND | Sửa nhãn/nhóm mã đang chọn | UpdateDescriptionCodePatch | ALGO-103 | LOADED | Click → modal |
| 6 | btnDeactivate | COMMAND | Ngưng mã (INACTIVE) | — | ALGO-104 | LOADED | Click → confirm |
| 7 | btnReactivate | COMMAND | Kích hoạt lại mã | — | ALGO-106 | LOADED | Click → confirm |
| 8 | btnResetFilters | COMMAND | Xoá bộ lọc | DescriptionCodeListQuery | ALGO-101 | LOADED | Click |
| 9 | btnCancelCreate | COMMAND | Huỷ phiếu, về view `list` | — | — | LOADED | Click |
| 10 | filterSearch | FILTER | Tìm theo mã hoặc nhãn | .search | ALGO-101 | LOADED | Input (debounce 250ms) |
| 11 | filterCategory | FILTER | Lọc theo nhóm | .category | ALGO-101 | LOADED | Change |
| 12 | filterStatus | FILTER | Lọc theo vòng đời | .status | ALGO-101 | LOADED | Change |
| 13 | codeTable | DISPLAY | Bảng danh mục mã | DescriptionCodeListVM.items | ALGO-101 | LOADED | — |
| 14 | tableCaption | A11Y | Table question/answer (A11Y-002) | — | — | LOADED | sr-only |
| 15 | colCode | DISPLAY | Mã 4 chữ số | .id | ALGO-101 | LOADED | — |
| 16 | colLabel | DISPLAY | Nhãn hiển thị | .label | ALGO-101 | LOADED | — |
| 17 | colCategory | DISPLAY | Nhóm tổng hợp | .category | ALGO-101 | LOADED | — |
| 18 | colStatus | STATUS | Vòng đời mã | .status | ALGO-101 | LOADED | — |
| 19 | colUsage | STATUS | Số lượt tham chiếu + khoá category | .usageCount · .isCategoryLocked | ALGO-101 · ALGO-105 | LOADED | — |
| 20 | tableRow | SELECTION | Chọn 1 mã | .id | ALGO-103/104/106 | LOADED | Click · ↑↓ · Enter |
| 21 | skeletonRow | FEEDBACK | Skeleton khi đang tải | — | ALGO-101 | LOADING | — |
| 22 | emptyState | FEEDBACK | Catalogue rỗng | totalItems === 0 | ALGO-101 | EMPTY | — |
| 23 | emptyStateHint | NAVIGATION | Gợi ý Thêm mới | — | ALGO-102 | EMPTY | Click → view `create` |
| 24 | errorState | FEEDBACK | Lỗi tải danh mục | — | ALGO-101 | ERROR | — |
| 25 | btnRetry | COMMAND | Thử lại ALGO-101 | DescriptionCodeListQuery | ALGO-101 | ERROR | Click |
| 26 | resultSummary | DISPLAY | Bao nhiêu mã đang dùng/ngưng | .totalActive · .totalInactive · .totalItems | ALGO-101 | LOADED | — |
| 27 | pagination | NAVIGATION | Duyệt catalogue | .page · .totalPages | ALGO-101 | LOADED | Click |
| 28 | pageSizeSelect | FILTER | Số dòng mỗi trang | .pageSize | ALGO-101 | LOADED | Change |
| 29 | createTitle | DISPLAY | "Tạo mã mới" | — | — | LOADED | — |
| 30 | codeInput | INPUT | Mã 4 số | CreateDescriptionCodeInput.id | ALGO-102 | INVALID | Input |
| 31 | labelInput | INPUT | Nhãn mô tả | .label | ALGO-102 | INVALID | Input |
| 32 | categorySelect | INPUT | Nhóm tổng hợp | .category | ALGO-102 | INVALID | Change |
| 33 | btnSave | COMMAND | Lưu mã mới | CreateDescriptionCodeInput | ALGO-102 | PROCESSING | Click |
| 34 | codeError | VALIDATION | INV-DESC-001 · INV-DESC-002 | — | ALGO-102 | INVALID | Inline |
| 35 | labelError | VALIDATION | INV-DESC-007 | — | ALGO-102 | INVALID | Inline |
| 36 | categoryError | VALIDATION | INV-DESC-003 | — | ALGO-102 | INVALID | Inline |
| 37 | editModal | FEEDBACK | Modal sửa mã | — | ALGO-103 | LOADED | Focus trap · Esc |
| 38 | editLabelInput | INPUT | Sửa nhãn | UpdateDescriptionCodePatch.label | ALGO-103 | INVALID | Input |
| 39 | editCategorySelect | INPUT | Đổi nhóm (khoá khi usageCount > 0) | .category | ALGO-103 | INVALID | Change (disabled) |
| 40 | editUsageNote | DISPLAY | Giải thích khoá nhóm | .usageCount · .isCategoryLocked | ALGO-105 | LOADED | — |
| 41 | btnModalSave | COMMAND | Lưu thay đổi | UpdateDescriptionCodePatch | ALGO-103 | PROCESSING | Click |
| 42 | btnModalCancel | COMMAND | Huỷ | — | — | LOADED | Click |
| 43 | confirmDialog | FEEDBACK | Xác nhận ngưng/kích hoạt lại | — | ALGO-104 · ALGO-106 | LOADED | Esc = Hủy |
| 44 | toastMessage | FEEDBACK | Báo kết quả command | — | 102…106 | SUCCESS | Auto-dismiss 3s |

**Total: 44 items. Target: >= 30. Status: PASS.**

## §36B Canonical Checklist

| Domain Layer | ACC-005 Mapping | Status |
|---|---|---|
| **Bounded Context** | Cash Flow & Liquidity Management | :white_check_mark: PASS |
| **Sub-domain** | Master Data (DescriptionCodeBook) | :white_check_mark: PASS |
| **Entity** | DescriptionCode (aggregate member) | :white_check_mark: PASS |
| **Aggregate Root** | DescriptionCodeBook — INV-AGGR-01 invariant | :white_check_mark: PASS |
| **Value Object** | DescriptionCodeId, FlowCategory, DescriptionCodeStatus, isSelectable, isCategoryLocked | :white_check_mark: PASS |
| **Service** | DescriptionCodeService.list/create/update/deactivate/reactivate | :white_check_mark: PASS |
| **Domain Event** | DescriptionCodeCreated/Updated/Deactivated/Reactivated | :white_check_mark: PASS |
| **Invariant** | INV-DESC-001..009 (006 deprecated), INV-AGGR-01 | :white_check_mark: PASS |
| **External Dependency** | CashFlowStatement (usageCount read-model) · CashFlowEntryPicker · DescriptionCodeCache | :white_check_mark: PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | — | — | — | — |
| Same | ACC-005 | DescriptionCodeBook, DescriptionCode | — | — |
| Downstream | ACC-001 | DescriptionCodeId | — | CashFlowEntryPicker |

## §6.3 I18N Key Coverage

| i18n Key Prefix | Screen Item | Count |
|---|---|---|
| ACC005_1..60 | Header, table, filters, form, modal, actions | 60 keys |
| ACC005_ENUM | FlowCategory labels, DescriptionCodeStatus labels | 10 keys |
| ACC005_ERR | Error messages V-001..V-009 | 9 keys |
| **Total** | | **79+ keys** |

---

## §10 Service Algorithm Index

| ALGO-ID | Method | Input | Output | Status |
|---|---|---|---|---|
| ALGO-101 | list | DescriptionCodeListQuery | DescriptionCodeListVM | :white_check_mark: PASS |
| ALGO-102 | create | CreateDescriptionCodeInput | DescriptionCode | :white_check_mark: PASS |
| ALGO-103 | update | DescriptionCodeId, UpdateDescriptionCodePatch | DescriptionCode | :white_check_mark: PASS |
| ALGO-104 | deactivate | DescriptionCodeId | DescriptionCode | :white_check_mark: PASS |
| ALGO-105 | getUsageCount | DescriptionCodeId | number | :white_check_mark: PASS |
| ALGO-106 | reactivate | DescriptionCodeId | DescriptionCode | :white_check_mark: PASS |
