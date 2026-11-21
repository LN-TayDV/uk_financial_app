# PFL-001 — Danh sách danh mục đầu tư (Portfolio Overview)

|                 |                              |
|-----------------|------------------------------|
| **Loại**        | Main                         |
| **Phân hệ**     | PFL                          |
| **Menu**        | Portfolio                    |
| **Parent**      | [HOM-001](../HOM/001/a/SPEC.md) |
| **Priority**    | P0                           |
| **Độ chín**     | B                            |
| **Screen Type** | S2 — Dashboard (Portfolio Overview) *(P4/M-05 2026-11-07: S1 Master List → S2 Dashboard)* |
| **Pattern**     | PATTERN-004 · FB-01 Portfolio Overview *(P4/M-05: SDL-A / T1 → PATTERN-004)* |
| **Bounded Context** | Portfolio Management (Supporting — Domain Service) |

---

## §1 Mục đích

Trang tổng quan danh mục đầu tư — hiển thị KPI strip (tổng NAV, tổng P&L, số danh mục, lệnh chờ) và danh sách danh mục, cho phép xem chi tiết và tạo danh mục mới. Màn hình là entry point chính của domain PFL, phục vụ tác vụ quản lý danh mục cấp cao.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem KPI tổng hợp của tất cả danh mục và danh sách danh mục**, để **quản lý danh mục hiệu quả**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor`
- Hệ thống đã tải danh sách portfolio

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: HOM-001 |
| **Điều hướng (Navigation)** | Entry points: Menu, HOM-001 click "Portfolio", direct URL `/portfolios` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId<br>`requiredParams`: —<br>`restoreOnBack`: true — khôi phục filters, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Menu | Có quyền | PFL-001 |
| HOM-001 | Click Portfolio | PFL-001 |
| PFL-001 | Click danh mục | PFL-002 (Detail) |
| Deep-link | `/portfolios` | PFL-001 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-01 Portfolio Overview — xem `FINANCIAL_PATTERN_CATALOG.md`.

### 4.1 Pattern Decision

**Pattern:** PATTERN-004 — Dashboard (KPI-led) + drill-down table.
**Business Pattern:** FB-01 Portfolio Overview — KPI strip ở Z-SUB làm subject-level aggregate, bảng danh mục ở Z-WORK làm **drill target** (không phải entry chính của màn).
**Phù hợp vì:** Task thật của màn là **trả lời "danh mục của tôi đang thế nào"** (tổng NAV / P&L / số danh mục / lệnh chờ) → bố cục phải dẫn bằng KPI. Danh sách là hành động thứ hai (click 1 dòng → đi sâu PFL-002).

> **P4 re-arch (2026-11-07) — M-05 / D-06.** Trước P4 màn khai `SDL-A / T1 — Master-detail` (master = danh sách), trong khi
> `§1` + `domain/service/ALGO-001_get-portfolio-overview` đều mô tả một **KPI dashboard**. Mismatch ghi ở
> `LAYOUT_INVENTORY §6.1-1` + `MISMATCH_REGISTER.md` M-05 (owner P4) → chốt theo **M-05: dashboard**.
>
> **Ranh giới với HOM-001 (D-06):** HOM = **decision hub / navigation**, chỉ tổng hợp **cross-domain** và **không định nghĩa**
> metric của PFL. **PFL-001 là SoT của KPI danh mục** (NAV, P&L, số danh mục, lệnh chờ) — HOM chỉ **link** tới, không tính lại.
>
> **Phương án bị loại (rejected alternative — giữ lại để audit):** giữ `SDL-A / T1 Master-detail` nguyên trạng.
> Lý do loại: bố cục master-first làm 4 KPI thành phụ trợ, trái §1 và ALGO-001; người dùng vào PFL để xem **tổng quan**, không phải để duyệt bảng.
>
> **Thay đổi hành vi cụ thể:**
> - Z-SUB (KPI) là **vùng dẫn**: mỗi KPI card focus được, click 1 KPI → lọc/scroll tới phần tương ứng trong Z-WORK.
> - Z-WORK giữ bảng danh mục + toolbar + pagination như hiện tại, nhưng được dán nhãn là **drill-down list** (không phải master list).
> - Create/edit vẫn qua modal PFL-002b.
> - **Trace:** `SCREEN_MASTER/audit/DECISIONS.md`, `audit/DUPLICATE_OVERLAP_REGISTER.md` D-06, `audit/MISMATCH_REGISTER.md` M-05.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | [NAV ← Quay lại] "Danh mục đầu tư" [Context bar] [PRI + Tạo mới] [DES Xóa (n)] [SEC Xuất Excel] | FP-06, FP-07 | R06, R19-R24 |
| Z-SUB | Below Z-CMD | **KPI strip (vùng dẫn — P4/M-05)**: [Tổng NAV] [Tổng P&L] [Số danh mục] [Lệnh chờ] — mỗi card focus được, click → lọc Z-WORK | FP-01 | R08 |
| Z-AUX | Inside Z-WORK top | Toolbar: [Tìm kiếm] [Trạng thái ▾] [Tiền tệ ▾] [Làm mới] | FP-05 | R12, R27 |
| Z-WORK | Center | Portfolio drill-down table (select column + row actions) + pagination + empty/loading/error | FP-02, FP-10 | R07, R29-R32 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — List density | FB-01 Portfolio Overview)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Quay lại] "Danh mục đầu tư"  [PRI + Tạo mới]  [DES Xóa (2)]  [SEC Xuất]     │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                    │
│ [Tổng NAV: 19.122 Ty] [Tổng P&L: +1.687 Ty] [Số danh mục: 3] [Lệnh chờ: 5]   │
├─ Z-AUX ───────────────────────────────────────────────────────────────────────┤
│ [Tìm kiếm danh mục________] [Trạng thái ▼__] [Tiền tệ ▼__] [Làm mới]         │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ PORTFOLIOS TABLE (nts-t-grid) ─────────────────────────────────────────┐   │
│ │ ○ │ Tên          │ NAV         │ Lai/Lo    │ %  | Lệnh | Phân bổ | St │ HĐ │ │
│ │───┼──────────────┼─────────────┼────────────┼─────┼──────┼─────────┼────┼────│ │
│ │ ● │ Danh muc A  │  10.234 Ty  │ +1.823 Ty  │+18.5%│   3  │  52.3% │ AC │[S][X]│ │
│ │ ○ │ Danh muc B  │   5.678 Ty  │  -456 Ty   │ -7.9%│   1  │  38.2% 🔴│ AC │[S][X]│ │
│ │ ○ │ Danh muc C  │   3.210 Ty  │  +320 Ty   │+10.1%│   0  │  45.0% │ IN │[S][X]│ │
│ │                                                      [◀ Trang 1 / 3 ▶]   │ │
│ └─────────────────────────────────────────────────────────────────────────────┘   │
│                                                                               │
│ Click row → navigate to PFL-002 detail                                          │
│ [+] Tao danh muc → open PFL-002b modal                                        │
│ [DES Xóa (n)] → confirm modal → xóa n danh mục đang chọn                     │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 P&L negative → value red
- 🟢 P&L positive → value green
- 🔴 Cap phan thinh (allocation) < 40% → status red (BR-PFL-001-05)
- Lenh choi = count of pending orders (from ORD-001)
- Cap phan thinh = equity % of total NAV
- Click row (not button) → navigate to PFL-002 (R29 single selection)
- ○ = checkbox chọn dòng; ○ trên header = chọn/bỏ chọn toàn bộ dòng của trang hiện tại
- [DES Xóa (n)] chỉ enable khi n ≥ 1 (R26, R37); xóa hàng loạt đi qua confirm modal
- Dòng được chọn có nền highlight; click checkbox không điều hướng (dừng propagation sự kiện)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| navBackBtn | Z-CMD | [NAV] | ✓ | S | always |
| createBtn | Z-CMD | [PRI +] | ✓ | M | permission: Edit |
| deleteBtn | Z-CMD | [DES] | — | M | selected ≥ 1 + authorized (R26, R37) |
| exportBtn | Z-CMD | [SEC] | — | M | LOADED |
| kpiTotalValue | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiTotalGainLoss | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiPortfolioCount | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiPendingOrders | Z-SUB | KPI card | ✓ | M | LOADED |
| searchInput | Z-AUX | [____] | — | M | always |
| statusFilter | Z-AUX | [▼__] | ✓ | S | always |
| currencyFilter | Z-AUX | [▼__] | ✓ | S | always |
| refreshBtn | Z-AUX | [SEC] | — | S | always |
| portfoliosTable | Z-WORK | table | ✓ | XL | LOADED |
| colSelect | Z-WORK | checkbox column | ✓ | S | always (chọn dòng / chọn cả trang) |
| colName | Z-WORK | column | — | L | — |
| colTotalValue | Z-WORK | column | — | M | — |
| colGainLoss | Z-WORK | column | — | M | — |
| colGainLossPercent | Z-WORK | column | — | S | — |
| colPendingOrders | Z-WORK | column | — | S | — |
| colAllocation | Z-WORK | column | — | S | — |
| colStatus | Z-WORK | badge | — | S | — |
| colEditBtn | Z-WORK | row action | — | S | always |
| colDeleteBtn | Z-WORK | row action | — | S | always |
| pagination | Z-WORK | pagination | ✓ | L | totalPages > 1 |
| emptyState | Z-WORK | empty illustration | — | L | EMPTY |
| loadingSkeleton | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | error banner | — | XL | ERROR |
| retryBtn | Z-WORK | [SEC] | — | S | ERROR |

> **Ghi chú slot:** `colViewBtn` đã bị loại — thao tác "Xem" được thực hiện bằng click vào dòng (rowClick → PFL-002), tránh trùng chức năng với row action.

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| navBackBtn | click | navigate | — | → HOM-001 | PFL001_102 |
| createBtn | click | open modal | — | MODAL (PFL-002b CREATE) | PFL001_3 |
| deleteBtn | click | confirm bulk delete | Portfolio.remove × n | DELETE_CONFIRMING → LOADED | PFL001_103 |
| exportBtn | click | export | — | File download (.xls) | PFL001_2 |
| refreshBtn | click | reload | UC-PFL-004 | LOADING → LOADED | PFL001_4 |
| portfolioRow | click | navigate | — | → PFL-002 | PFL001_50 |
| colSelect | change | toggle selection | — | LOADED (selection count) | PFL001_110 |
| selectAll | change | select/deselect page | — | LOADED (selection count) | PFL001_104 |
| editBtn | click | open modal | — | MODAL (PFL-002b EDIT) | PFL001_51 |
| deleteRowBtn | click | confirm delete | Portfolio.remove | DELETE_CONFIRMING → LOADED | PFL001_52 |
| filterChange | change | reload | UC-PFL-004 | LOADING → LOADED | — |
| retryBtn | click | reload | UC-PFL-004 | ERROR → LOADING → LOADED | — |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Damodaran Ref |
|----|---------|------|:--:|------------------------|
| `totalValue` | Tổng giá trị | Money | | Portfolio NAV = Σ(qty × price) — BC-14 |
| `totalGainLoss` | Tổng lãi/lỗ | Money | | Unrealized = NAV − CostBasis — BC-14 |
| `totalGainLossPercent` | % | Percentage | | UnrealizedGain / CostBasis × 100 |
| `totalPortfolioCount` | Số danh mục | Number | | Aggregate count |
| `pendingOrderCount` | Lệnh chờ | Number | | ORD domain cross-reference |
| `portfolios[]` | Danh sách | Table | | API |
| `portfolios[].id` | ID | UUID | ✓ | Entity identity |
| `portfolios[].name` | Tên | Text | | Portfolio.name |
| `portfolios[].totalValue` | Giá trị (NAV) | Money | | Portfolio NAV — BC-14 |
| `portfolios[].gainLoss` | Lãi/Lỗ | Money | | UnrealizedGain — BC-14 |
| `portfolios[].gainLossPercent` | % | Percentage | | vs CostBasis |
| `portfolios[].status` | Trạng thái | Enum | | ACTIVE / INACTIVE / ARCHIVED |

### 5.1 Enum — PortfolioStatus

| Value | Label VN | Notes |
|-------|----------|-------|
| `ACTIVE` | Đang hoạt động | Default |
| `INACTIVE` | Tạm ngưng | Không tính NAV |
| `ARCHIVED` | Đã đóng | Không hiển thị mặc định |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | ← Quay lại | NAV | Click [← Quay lại] | — | — | — | Navigate to HOM-001 | HOM-001 loaded | — | LOADED | PFL001_102 |
| create | Tạo mới | PRI | Click [+ Tạo mới] | UC-PFL-001 | — | permission: Edit | Open MODAL (PFL-002b CREATE) | MODAL | — | MODAL | PFL001_3 |
| refresh | Làm mới | SEC | Click [Làm mới] | UC-PFL-004 | — | — | Reload data | LOADING → LOADED | ERROR | LOADING→LOADED | PFL001_4 |
| rowClick | Xem | NAV | Click row | UC-PFL-002 | — | Row selected | Navigate to PFL-002 | PFL-002 loaded | — | LOADED | PFL001_50 |
| toggleSelect | Chọn dòng | NAV | Click checkbox | — | portfolioId | — | Toggle selection state | Selection count updated | — | LOADED | PFL001_110 |
| selectAll | Chọn cả trang | NAV | Click header checkbox | — | pageIds | — | Select/deselect all rows on page | Selection count updated | — | LOADED | PFL001_104 |
| bulkDelete | Xóa danh mục đã chọn | DES | Click [Xóa danh mục đã chọn] | UC-PFL-005 | selectedIds | selected ≥ 1, not ARCHIVED | Confirm modal → delete n portfolios | LOADED (removed) | BUSINESS_ERROR | DELETE_CONFIRMING → LOADED | PFL001_103 |
| edit | Sửa | SEC | Click [Sửa] | UC-PFL-003 | Row selected | permission: Edit | Open MODAL (PFL-002b EDIT) | MODAL | — | MODAL | PFL001_51 |
| delete | Xóa | DES | Click [Xóa] | UC-PFL-005 | portfolioId | Row selected, not ARCHIVED | Delete portfolio | LOADED (removed) | BUSINESS_ERROR | LOADED | PFL001_52 |
| filterChange | Lọc | NAV | Filter change | UC-PFL-004 | — | Filter changed | LOADING → LOADED | — | — | LOADING→LOADED | — |

---

## §7 API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface PortfolioFilters {
    search?: string;
    status?: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
    currency?: 'VND' | 'USD';
    page?: number;
    size?: number;
}
```

### 7.2 Result DTO

```typescript
interface PortfolioSummaryDTO {
    id: string;
    name: string;
    totalValue: Money;           // NAV
    gainLoss: Money;             // Unrealized Gain/Loss
    gainLossPercent: number;     // %
    status: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
    currency: string;
}

interface PortfolioAggregateDTO {
    totalValue: Money;           // Tổng NAV
    totalCost: Money;            // Cost Basis
    totalGainLoss: Money;        // Unrealized Gain/Loss
    totalGainLossPercent: number; // %
    portfolioCount: number;      // Tổng số danh mục (ACTIVE + INACTIVE)
    activeCount: number;         // Số danh mục ACTIVE
    pendingOrderCount: number;   // From ORD domain
}
```

### 7.3 Command DTO

```typescript
interface CreatePortfolioDTO {
    name: string;
    description?: string;
    currency: 'VND' | 'USD';
}

interface UpdatePortfolioDTO {
    name?: string;
    description?: string;
    currency?: 'VND' | 'USD';
    status?: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
}
```

### 7.4 Enums

| Enum | Values |
|------|--------|
| `PortfolioStatus` | `ACTIVE`, `INACTIVE`, `ARCHIVED` |
| `Currency` | `VND`, `USD` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** | "Đang tải danh sách danh mục..." (PFL001_18) |
| **LOADED** | Table populated, KPI strip rendered |
| **EMPTY** | "Chưa có danh mục nào. [Tạo danh mục đầu tiên]" (PFL001_17) + [Tạo mới] |
| **ERROR** | "Không thể tải danh sách danh mục. [Thử lại]" (PFL001_17) + [Thử lại] |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET /api/portfolios(+summary) OK
    LOADING --> ERROR: failure
    LOADED --> EMPTY: 0 portfolios
    LOADED --> MODAL: click [+ Tạo mới] / [Sửa]
    MODAL --> LOADED: submit OK / cancel
    LOADED --> LOADING: filter/refresh
    LOADED --> EMPTY: 0 portfolios
    LOADING --> ERROR: failure
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, skeleton KPI + table
- `LOADING`: GET /api/portfolios in-flight, skeleton KPI + table
- `LOADED`: PortfolioAggregateDTO + PortfolioSummaryDTO[] received
- `EMPTY`: No portfolios, empty state message + [Tạo mới]
- `ERROR`: API failure, error banner + Retry
- `MODAL`: Click [Tạo mới] / [Sửa] → PFL-002b modal open

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | headerTitle | display | Portfolio List Screen | — | — | — | LOADED |
| 2 | navBackBtn | button [NAV] | Navigate to parent | — | — | — | LOADED |
| 3 | createBtn | button [PRI +] | Create Portfolio | — | — | UC-PFL-001 | LOADED |
| 4 | deleteBtn | button [DES] | Bulk delete selected portfolios | — | — | UC-PFL-005 | LOADED |
| 5 | exportBtn | button [SEC] | Export | — | — | — | LOADED |
| 6 | kpiTotalValue | KPI card | Total NAV | PortfolioAggregateDTO.totalValue | ALGO-PFL-001 | UC-PFL-001 | LOADED |
| 7 | kpiTotalGainLoss | KPI card | Total Gain/Loss | PortfolioAggregateDTO.totalGainLoss | ALGO-PFL-001 | UC-PFL-001 | LOADED |
| 8 | kpiPortfolioCount | KPI card | Portfolio Count | PortfolioAggregateDTO.portfolioCount | ALGO-PFL-001 | UC-PFL-001 | LOADED |
| 9 | kpiPendingOrders | KPI card | Pending Orders | PortfolioAggregateDTO.pendingOrderCount | ALGO-PFL-001 | UC-PFL-001 | LOADED |
| 10 | searchInput | text | Filter | PortfolioFilters.search | — | UC-PFL-004 | LOADED |
| 11 | statusFilter | select | Status filter | PortfolioFilters.status | — | UC-PFL-004 | LOADED |
| 12 | currencyFilter | select | Currency filter | PortfolioFilters.currency | — | UC-PFL-004 | LOADED |
| 13 | refreshBtn | button [SEC] | Refresh | — | — | UC-PFL-004 | LOADED |
| 14 | portfoliosTable | table | Portfolio list | PortfolioSummaryDTO[] | UC-PFL-002 | LOADED |
| 15 | colSelect | checkbox column | Row selection for bulk delete | — | — | UC-PFL-005 | LOADED |
| 16 | colName | column | Portfolio.name | PortfolioSummaryDTO.name | — | UC-PFL-002 | LOADED |
| 17 | colTotalValue | column | Portfolio NAV | PortfolioSummaryDTO.totalValue | — | UC-PFL-002 | LOADED |
| 18 | colGainLoss | column | Gain/Loss | PortfolioSummaryDTO.gainLoss | — | UC-PFL-002 | LOADED |
| 19 | colGainLossPercent | column | Gain/Loss % | PortfolioSummaryDTO.gainLossPercent | — | UC-PFL-002 | LOADED |
| 20 | colPendingOrders | column | Pending orders count | PortfolioSummaryDTO.pendingOrders | — | UC-PFL-002 | LOADED |
| 21 | colAllocation | column | Allocation % (BR-PFL-001-05) | PortfolioSummaryDTO.allocationPercent | — | UC-PFL-002 | LOADED |
| 22 | colStatus | badge | Status | PortfolioSummaryDTO.status | — | UC-PFL-002 | LOADED |
| 23 | colEditBtn | button [SEC] | Edit portfolio | — | — | UC-PFL-003 | LOADED |
| 24 | colDeleteBtn | button [DES] | Delete portfolio | — | — | UC-PFL-005 | LOADED |
| 25 | selectAll | checkbox (header) | Select all rows on page | — | — | UC-PFL-005 | LOADED |
| 26 | pagination | pager | Pagination | pagination | — | UC-PFL-004 | LOADED |
| 27 | emptyState | display | No portfolios | — | — | EMPTY |
| 28 | loadingSkeleton | skeleton | Loading state | — | — | LOADING |
| 29 | errorState | banner | API error | — | — | ERROR |
| 30 | retryBtn | button [SEC] | Retry | — | UC-PFL-004 | ERROR |

**Total: 30 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 30 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to PortfolioAggregateDTO/PortfolioSummaryDTO or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL-001/002/003/004/005 on command items |
| 4 | §4 SDL Pattern Decision (SDL-A / T1 + FB-01) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-AUX / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 98 keys `PFL001_N` + `PFL001_ARIA_*` (vi/en parity 98/98) |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 §36D — Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| PFL | Portfolio NAV | NAV = Σ(qty × price) | Damodaran BC-14 (Portfolio Performance) | KPI totalValue, colTotalValue |
| PFL | Cost Basis | CostBasis = Σ(qty × avgCost) | Damodaran BC-14 | `PortfolioAggregateDTO.totalCost` |
| PFL | Unrealized Gain/Loss | GainLoss = NAV − CostBasis | Damodaran BC-14 | KPI totalGainLoss, colGainLoss |
| PFL | Gain/Loss % | (NAV − Cost) / Cost × 100 | Damodaran BC-14 | colGainLossPercent |
| PFL | Pending Orders | Count of PENDING/PARTIAL orders | ORD domain cross-reference | KPI pendingOrderCount |

**Total: 5 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "PFL001_1": "Danh mục đầu tư",
  "PFL001_2": "Xuất Excel",
  "PFL001_3": "+ Tạo mới",
  "PFL001_4": "Làm mới",
  "PFL001_10": "Tổng giá trị",
  "PFL001_11": "250.000.000 đ",
  "PFL001_12": "▲ 8.46% từ chi phí",
  "PFL001_13": "Tất cả danh mục · 2 hoạt động",
  "PFL001_14": "Tổng lãi/lỗ",
  "PFL001_15": "+19.500.000 đ",
  "PFL001_16": "▲ 8.46%",
  "PFL001_17": "Từ 3 danh mục",
  "PFL001_18": "Số danh mục",
  "PFL001_19": "3",
  "PFL001_20": "▲ 2 hoạt động",
  "PFL001_21": "1 ngừng hoạt động",
  "PFL001_22": "Lệnh chờ",
  "PFL001_23": "2",
  "PFL001_24": "▲ Chờ khớp",
  "PFL001_25": "TRC buy 100 · VNM sell 50",
  "PFL001_26": "Tìm kiếm danh mục",
  "PFL001_27": "Tìm kiếm danh mục...",
  "PFL001_28": "Lọc theo trạng thái",
  "PFL001_29": "Tất cả trạng thái",
  "PFL001_30": "Hoạt động",
  "PFL001_31": "Ngừng hoạt động",
  "PFL001_32": "Danh sách danh mục",
  "PFL001_33": "3 danh mục",
  "PFL001_40": "Tên danh mục",
  "PFL001_41": "Giá trị (đ)",
  "PFL001_42": "Lãi/Lỗ (đ)",
  "PFL001_43": "%",
  "PFL001_44": "Lệnh chờ",
  "PFL001_45": "Cấp phân thinh",
  "PFL001_46": "Trạng thái",
  "PFL001_47": "Hành động",
  "PFL001_50": "Xem",
  "PFL001_51": "Sửa",
  "PFL001_52": "Xóa",
  "PFL001_53": "Thao tác hàng loạt",
  "PFL001_60": "Ngừng",
  "PFL001_61": "Lọc theo tiền tệ",
  "PFL001_62": "Tất cả tiền tệ",
  "PFL001_63": "Việt Nam Đồng (VND)",
  "PFL001_64": "US Dollar (USD)",
  "PFL001_65": "Trang",
  "PFL001_66": "của",
  "PFL001_67": "Chưa có danh mục nào",
  "PFL001_68": "Tạo danh mục đầu tiên",
  "PFL001_69": "Đang tải...",
  "PFL001_70": "Không thể tải danh sách danh mục",
  "PFL001_71": "Thử lại",
  "PFL001_72": "Tạo danh mục mới",
  "PFL001_73": "Tên danh mục",
  "PFL001_74": "VD: Danh mục chính",
  "PFL001_75": "Mô tả",
  "PFL001_76": "Mô tả chiến lược đầu tư danh mục...",
  "PFL001_77": "Tiền tệ",
  "PFL001_78": "Việt Nam Đồng (VND)",
  "PFL001_79": "US Dollar (USD)",
  "PFL001_80": "Trạng thái",
  "PFL001_81": "Hủy",
  "PFL001_82": "Tạo",
  "PFL001_92": "Xác nhận xóa",
  "PFL001_93": "Bạn có chắc muốn xóa danh mục",
  "PFL001_94": "không?",
  "PFL001_95": "Hành động này không thể hoàn tác.",
  "PFL001_96": "Sửa danh mục",
  "PFL001_97": "Đã cập nhật danh mục",
  "PFL001_98": "Đã tạo danh mục",
  "PFL001_99": "Đã xóa danh mục",
  "PFL001_100": "Thao tác thành công",
  "PFL001_101": "Tên danh mục là bắt buộc",
  "PFL001_102": "Quay lại",
  "PFL001_103": "Xóa danh mục đã chọn",
  "PFL001_104": "Chọn tất cả",
  "PFL001_105": "danh mục đã chọn",
  "PFL001_106": "Đã làm mới dữ liệu",
  "PFL001_107": "Xác nhận xóa danh mục đã chọn",
  "PFL001_108": "Các danh mục đã chọn sẽ bị xóa vĩnh viễn.",
  "PFL001_109": "Đã xuất Excel",
  "PFL001_110": "Chọn danh mục",
  "PFL001_ARIA_APP": "Màn hình PFL-001 — Danh sách danh mục đầu tư",
  "PFL001_ARIA_HEADER": "Tiêu đề trang",
  "PFL001_ARIA_ACTIONS": "Hành động",
  "PFL001_ARIA_EXPORT": "Xuất dữ liệu ra Excel",
  "PFL001_ARIA_KPI": "Tổng quan KPI",
  "PFL001_ARIA_KPI_AUM": "Tổng giá trị",
  "PFL001_ARIA_KPI_PL": "Tổng lãi/lỗ",
  "PFL001_ARIA_KPI_COUNT": "Số danh mục",
  "PFL001_ARIA_KPI_PENDING": "Lệnh chờ",
  "PFL001_ARIA_SEARCH": "Tìm kiếm và lọc",
  "PFL001_ARIA_TABLE": "Bảng danh mục đầu tư",
  "PFL001_ARIA_F_STATUS": "Lọc theo trạng thái",
  "PFL001_ARIA_F_CURRENCY": "Lọc theo tiền tệ",
  "PFL001_ARIA_MODAL_CREATE": "Tạo danh mục mới",
  "PFL001_ARIA_MODAL_DELETE": "Xác nhận xóa danh mục",
  "PFL001_ARIA_SELECT_ALL": "Chọn tất cả danh mục trên trang"
}
```

**§13 total: 98 keys (`PFL001_N` + `PFL001_ARIA_*`). Format: `PFL001_N`. vi/en parity: OK (98/98). Status: PASS.**

---

## §14 Liên kết

- **Parent**: [HOM-001](../HOM/001/a/SPEC.md)
- **Modal**: [PFL-002b](../002/b/SPEC.md) — Create/Edit
- **Detail**: [PFL-002](../002/a/SPEC.md)
- **Domain**: [domain/design.md](../../../domain/design.md)
- **Entity**: [entity/design.md](../../../entity/design.md)
- **Business Pattern**: [FB-01 Portfolio Overview](../FINANCIAL_PATTERN_CATALOG.md#fb-01)
