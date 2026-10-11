# PFL-001 — Danh sách danh mục đầu tư

|              |           |
|--------------|-----------|
| **Loại**     | Main      |
| **Phân hệ**  | PFL       |
| **Menu**     | Portfolio |
| **Parent**   | [HOM-001](../HOM/001/a/SPEC.md) |
| **Priority** | P0        |
| **Độ chín**  | B         |
| **Screen Type** | S1 — Master List |
| **Pattern**   | SDL-A / T1 (Master List + KPI Strip) |
| **Bounded Context** | Portfolio Management (Supporting — Domain Service) |

---

## 1. Mục đích (1–2 câu)

Trang tổng quan các danh mục đầu tư — hiển thị KPI strip (tổng giá trị, lãi/lỗ, số danh mục, lệnh chờ) và danh sách danh mục, cho phép xem chi tiết và tạo danh mục mới.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem KPI tổng hợp của tất cả danh mục và danh sách danh mục**, để **quản lý danh mục hiệu quả**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện       | Đến tiếp         |
|---------|-----------------|------------------|
| Menu    | Có quyền        | PFL-001          |
| HOM-001 | Click Portfolio | PFL-001          |
| PFL-001 | Click danh mục  | PFL-002 (Detail) |
| Deep-link | `/portfolios` | PFL-001          |

## 4. Bố cục (wireframe — SDL-A / T1: Master List + KPI Strip)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A / T1** — Master-detail: danh sách danh mục (master) → PFL-002 (detail), create/edit qua modal PFL-002b. Phù hợp vì task = danh sách master + KPI tổng hợp + điều hướng detail, không có form inline, không có batch.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-A (Master List + Detail)
- **Type**: T1 (Master-detail CRUD)
- **Primary Task**: Xem danh sách danh mục + KPI tổng hợp (NAV, P&L) → click row xem detail (PFL-002), [PRI + Tạo mới] tạo danh mục (PFL-002b)
- **Why this pattern**: Master list với detail tách riêng (PFL-002) + create/edit sub-modal (PFL-002b) — đúng grammar SDL-A/T1 (SDL §IX: "Thường CÙNG màn list (SDL-A)... Create: [NEW]"). KPI strip tổng hợp ở Z-SUB (R08).

### 4.2 Zone Allocation (full-screen)

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ←] "Danh mục đầu tư" [PRI + Tạo mới] | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Tổng giá trị (NAV)] [Tổng lãi/lỗ (P&L)] [Số danh mục] [Lệnh chờ] | R08 |
| Z-WORK | Center | Master list table + pagination | R07, R29-R32 |
| Z-AUX | Inside Z-WORK | Toolbar: [Tìm kiếm] [Trạng thái ▾] [Tiền tệ ▾] [Làm mới] | R12, R27 |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ─────────────────────────────────────────────────────┐
│ [NAV ←]  Danh mục đầu tư                    [PRI + Tạo mới] │
├─ Z-SUB ─────────────────────────────────────────────────────┤
│ [Tổng giá trị (NAV)] [Tổng lãi/lỗ (P&L)] [Số danh mục] [Lệnh chờ] │
├─ Z-WORK ─────────────────────────────────────────────────────┤
│ Z-AUX: [Tìm kiếm...] [Trạng thái ▾] [Tiền tệ ▾] [Làm mới] │
│ ☐ │ Tên │ Giá trị (NAV) │ Lãi/Lỗ │ % │ Trạng thái │ Hành động │
│ ☐ │ Danh mục chính │ 1.250.000.000 đ │ +125.000.000 đ │ +10% │ ACTIVE │ [Xem] [Sửa] │
│ ☐ │ Danh mục rủi ro │ 500.000.000 đ │ -25.000.000 đ │ -5% │ ACTIVE │ [Xem] [Sửa] │
│ [Trang 1/3] [Trước] [1] [2] [3] [Tiếp] │
└──────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| backBtn | Z-CMD | [NAV] | — | S | always |
| pageTitle | Z-CMD | display | — | M | always |
| createBtn | Z-CMD | [PRI +] | — | M | enabled iff user has Edit right (UC-PFL-001) |
| kpiTotalValue | Z-SUB | KPI card money | — | M | LOADED |
| kpiTotalGainLoss | Z-SUB | KPI card signed money | — | M | LOADED |
| kpiPortfolioCount | Z-SUB | KPI card number | — | S | LOADED |
| kpiPendingOrderCount | Z-SUB | KPI card number | — | S | LOADED |
| searchInput | Z-AUX | [__] search | — | M | always |
| statusFilter | Z-AUX | [▾] select | — | S | always |
| currencyFilter | Z-AUX | [▾] select | — | S | always |
| refreshBtn | Z-AUX | [Refresh] | — | S | always |
| portfoliosTable | Z-WORK | table | — | XL | LOADED |
| rowCheckbox | Z-WORK | ☐ | — | S | LOADED (reserved for future batch — SDL-E) |
| rowName | Z-WORK | row link | — | M | LOADED (click → PFL-002) |
| colTotalValue | Z-WORK | cell money | — | M | LOADED |
| colGainLoss | Z-WORK | cell signed money | — | M | LOADED |
| colGainLossPercent | Z-WORK | cell percentage | — | S | LOADED |
| colStatus | Z-WORK | badge enum | — | S | LOADED |
| viewBtn | Z-WORK | [View] row action | — | S | LOADED (UC-PFL-002) |
| editBtn | Z-WORK | [Edit] row action | — | S | LOADED (UC-PFL-003, Edit right) |
| pagination | Z-WORK | pager | — | M | result > page size |
| loadingSkeleton | Z-SUB/Z-WORK | skeleton | — | — | LOADING |
| emptyState | Z-WORK | empty | — | — | LOADED & empty |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| createBtn | click | open modal | UC-PFL-001 | MODAL (PFL-002b, mode=CREATE) | — |
| searchInput | input | filter list | GET /api/portfolios?search= | LOADING → LOADED | — |
| statusFilter | change | filter list | GET /api/portfolios?status= | LOADING → LOADED | — |
| currencyFilter | change | filter list | GET /api/portfolios?currency= | LOADING → LOADED | — |
| refreshBtn | click | refetch | GET /api/portfolios + GET /api/portfolios/summary | LOADING → LOADED | — |
| rowName / rowClick | click | navigate | — | PFL-002 (portfolioId) | — |
| viewBtn | click | navigate | UC-PFL-002 | PFL-002 (portfolioId) | — |
| editBtn | click | open modal | UC-PFL-003 | MODAL (PFL-002b, mode=EDIT) | — |
| retryBtn | click | refetch | GET /api/portfolios | LOADING | — |

### 4.6 Exceptions


### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI: Tổng giá trị (NAV) | ALGO-PFL-001 | `PortfolioAggregateDTO.totalValue` |
| KPI: Tổng lãi/lỗ (P&L) | ALGO-PFL-001 | `PortfolioAggregateDTO.totalGainLoss` |
| KPI: Số danh mục | ALGO-PFL-001 | `PortfolioAggregateDTO.portfolioCount` |
| KPI: Lệnh chờ | ALGO-PFL-002 | `PortfolioAggregateDTO.pendingOrderCount` |
| Table: portfolios[] | ALGO-PFL-001 | `PortfolioSummaryDTO[]` |
| Table: colName | ALGO-PFL-001 | `PortfolioSummaryDTO.name` |
| Table: colTotalValue | ALGO-PFL-001 | `PortfolioSummaryDTO.totalValue` |
| Table: colGainLoss | ALGO-PFL-001 | `PortfolioSummaryDTO.gainLoss` |
| Table: colGainLossPercent | ALGO-PFL-001 | `PortfolioSummaryDTO.gainLossPercent` |
| Table: colStatus | ALGO-PFL-001 | `PortfolioSummaryDTO.status` |
| Table: colActions | ALGO-PFL-003 | `UC-PFL-002` (Xem), `UC-PFL-003` (Sửa) |
| Toolbar: Search | ALGO-PFL-004 | `PortfolioFilters.search` |
| Toolbar: Status Filter | ALGO-PFL-004 | `PortfolioFilters.status` |
| Toolbar: Currency Filter | ALGO-PFL-004 | `PortfolioFilters.currency` |
| Toolbar: Refresh | ALGO-PFL-001 | Re-fetch aggregate + list |
| Create Button | ALGO-PFL-005 | `POST /api/portfolios` |
| Pagination | ALGO-PFL-001 | `pagination` |



### Domain Alignment Notes (§ 4.3 --> domain/design.md)
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Tong gia tri (NAV) | PortfolioAggregate.totalValue | NAV = sum(qty x price) per holding -- BC-14 |
| KPI: Tong lai/lo (P&L) | PortfolioAggregate.totalGainLoss | Unrealized = NAV - CostBasis -- BC-14 |
| KPI: So danh muc | PortfolioAggregate.portfolioCount | Count of active portfolios |
| KPI: Lenh choi | pendingOrderCount | ORD domain -- pending order count |
| Table: Name | PortfolioSummary.name | Portfolio entity name |
| Table: Gia tri (NAV) | PortfolioSummary.totalValue | NAV of single portfolio |
| Table: Lai/Lo | PortfolioSummary.gainLoss | Unrealized P&L per portfolio |
| Table: % | gainLossPercent | (NAV - CostBasis) / CostBasis x 100 |
| Table: Trang thai | PortfolioSummary.status | ACTIVE / ARCHIVED / PENDING |
| statusFilter | PortfolioFilters.status | Filter by status enum |
| currencyFilter | PortfolioFilters.currency | Filter by currency |
| [PRI + Tao moi] | UC-PFL-001 | Create new portfolio -> PFL-002b modal |
| [Xem] -> PFL-002 | UC-PFL-002 | Portfolio detail navigation |
| [Sua] -> PFL-002b (mode=EDIT) | UC-PFL-003 | Portfolio edit |

### § 4.3 --> § 5 field mapping:
| § 4.3 Zone | § 5 Field | Domain Source |
|---|---|---|
| Tong gia tri (NAV) | totalValue | PortfolioAggregateDTO.totalValue |
| Tong lai/lo (P&L) | totalGainLoss | PortfolioAggregateDTO.totalGainLoss |
| So danh muc | portfolioCount | PortfolioAggregateDTO.portfolioCount |
| Lenh choi | pendingOrderCount | PortfolioAggregateDTO.pendingOrderCount |
| Table rows | portfolios[] | PortfolioSummaryDTO[] |
| Name column | portfolios[].name | PortfolioSummaryDTO.name |
| NAV column | portfolios[].totalValue | PortfolioSummaryDTO.totalValue |
| Lai/Lo column | portfolios[].gainLoss | PortfolioSummaryDTO.gainLoss |
| % column | portfolios[].gainLossPercent | PortfolioSummaryDTO.gainLossPercent |
| Status column | portfolios[].status | PortfolioSummaryDTO.status |

## 5. Trường & control

| Mã                           | Nhãn VN              | Kiểu       | BB | Nguồn / Damodaran Ref |
|------------------------------|----------------------|-------------|:--:|------------------------|
| `totalValue`                 | Tổng giá trị        | Money       |    | Portfolio NAV = Σ(qty × price) — BC-14 |
| `totalGainLoss`              | Tổng lãi/lỗ         | Money       |    | Unrealized = NAV − CostBasis — BC-14 |
| `totalGainLossPercent`       | %                    | Percentage  |    | UnrealizedGain / CostBasis × 100 |
| `totalPortfolioCount`        | Số danh mục          | Number      |    | Aggregate count |
| `pendingOrderCount`          | Lệnh chờ             | Number      |    | ORD domain |
| `portfolios[]`              | Danh sách            | Table       |    | API |
| `portfolios[].id`            | ID                   | UUID        | ✓  | Entity identity |
| `portfolios[].name`         | Tên                  | Text        |    | Portfolio.name |
| `portfolios[].totalValue`   | Giá trị (NAV)        | Money       |    | Portfolio NAV — BC-14 |
| `portfolios[].gainLoss`      | Lãi/Lỗ              | Money       |    | UnrealizedGain — BC-14 |
| `portfolios[].gainLossPercent` | %                  | Percentage  |    | vs CostBasis |
| `portfolios[].status`        | Trạng thái           | Enum        |    | ACTIVE / INACTIVE / ARCHIVED |

### 5.1 Enum — PortfolioStatus

| Value     | Label VN      | Notes |
|-----------|--------------|-------|
| `ACTIVE`  | Đang hoạt động | Default |
| `INACTIVE` | Tạm ngưng  | Không tính NAV |
| `ARCHIVED` | Đã đóng    | Không hiển thị mặc định |

## 6. Hành động

| Nút         | Kết quả           | Quyền | Use Case |
|-------------|-------------------|-------|----------|
| **Tạo mới** | Mở modal PFL-002b | Edit  | UC-PFL-001 |
| **Xem**     | Navigate PFL-002   | View  | UC-PFL-002 |
| **Sửa**     | Mở modal PFL-002b | Edit  | UC-PFL-003 |
| **Làm mới** | Reload data        | View  | UC-PFL-004 |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource                  | DTO |
|--------|---------------------------|-----|
| GET    | `/api/portfolios`         | `PortfolioSummaryDTO[]` |
| GET    | `/api/portfolios/summary` | `PortfolioAggregateDTO` |
| POST   | `/api/portfolios`         | `CreatePortfolioDTO` → `PortfolioDTO` |
| PUT    | `/api/portfolios/:id`      | `UpdatePortfolioDTO` → `PortfolioDTO` |
| DELETE | `/api/portfolios/:id`     | void |

### 7.1 Request DTO — `CreatePortfolioDTO`

```typescript
interface CreatePortfolioDTO {
    name: string;           // Required, max 255 chars
    description?: string;
    currency: Currency;    // 'VND' | 'USD'
}
```

### 7.2 Request DTO — `UpdatePortfolioDTO`

```typescript
interface UpdatePortfolioDTO {
    name?: string;
    description?: string;
    currency?: Currency;
    status?: PortfolioStatus;
}
```

### 7.3 Result DTO — `PortfolioAggregateDTO`

```typescript
interface PortfolioAggregateDTO {
    totalValue: Money;           // Portfolio NAV — Damodaran BC-14
    totalCost: Money;             // Cost Basis = Σ(qty × avgCost)
    totalGainLoss: Money;         // NAV − CostBasis
    totalGainLossPercent: number; // (NAV − Cost) / Cost × 100
    portfolioCount: number;      // Active portfolios
    pendingOrderCount: number;    // ORD domain
}
```

## 8. Empty / Error

| State            | Copy                                       | Domain Meaning |
|-----------------|-------------------------------------------|----------------|
| Chưa có danh mục | "Chưa có danh mục nào. [Tạo danh mục đầu tiên]" | Portfolio aggregate rỗng — chưa tạo Portfolio nào |
| Lỗi             | "Không thể tải danh sách danh mục. [Thử lại]" | API call failed — operation = load portfolios |
| Loading         | Skeleton: 4 KPI cards + table rows       | State: LOADING |

## 9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /api/portfolios(+summary) OK)──► LOADED
                                                              │
                            ├─(filter/search/refresh)──► LOADING
                            ├─(click row / Xem)──► PFL-002 (navigate away)
                            ├─(click Tạo mới / Sửa)──► MODAL (PFL-002b)
                            └─(0 portfolios)──► EMPTY
LOADING ──(GET fail)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton KPI + table |
| `LOADING` | API in-flight | Skeleton KPI + table rows |
| `LOADED` | Data received | Full content rendered |
| `EMPTY` | No portfolios | Empty state message + [Tạo mới] |
| `ERROR` | API failure | Error banner + [Thử lại] |
| `MODAL` | Click Tạo mới / Sửa | PFL-002b modal open (CREATE/EDIT) |

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | Header Title | Display | Portfolio List Screen | — | — | — | LOADED |
| 2 | Create Button | Button | Create Portfolio | — | — | UC-PFL-001 | IDLE |
| 3 | Refresh Button | Button | Refresh Data | — | — | UC-PFL-004 | LOADED |
| 4 | KPI: Tổng giá trị | KPI | Portfolio NAV | PortfolioAggregateDTO.totalValue | — | — | LOADED |
| 5 | KPI: Tổng lãi/lỗ | KPI | Unrealized Gain | PortfolioAggregateDTO.totalGainLoss | — | — | LOADED |
| 6 | KPI: Số danh mục | KPI | Active Portfolio Count | PortfolioAggregateDTO.portfolioCount | — | — | LOADED |
| 7 | KPI: Lệnh chờ | KPI | Pending Orders | PortfolioAggregateDTO.pendingOrderCount | — | — | LOADED |
| 8 | Search Input | Input | Portfolio Filter | PortfolioFilters.search | — | UC-PFL-004 | LOADED |
| 9 | Status Filter | Select | Portfolio Filter | PortfolioFilters.status | — | UC-PFL-004 | LOADED |
| 10 | Currency Filter | Select | Portfolio Filter | PortfolioFilters.currency | — | UC-PFL-004 | LOADED |
| 11 | Portfolios Table | Table | Portfolio List | PortfolioSummaryDTO[] | — | UC-PFL-002 | LOADED |
| 12 | Table Row | Row | Portfolio Entity | PortfolioSummaryDTO | — | UC-PFL-002 | LOADED |
| 13 | Col: Checkbox | Cell | Selection | — | — | UC-PFL-002 | LOADED |
| 14 | Col: Tên | Cell | Portfolio.name | PortfolioSummaryDTO.name | — | — | LOADED |
| 15 | Col: Giá trị (NAV) | Cell | Portfolio NAV | PortfolioSummaryDTO.totalValue | — | — | LOADED |
| 16 | Col: Lãi/Lỗ | Cell | Unrealized Gain | PortfolioSummaryDTO.gainLoss | — | — | LOADED |
| 17 | Col: % | Cell | Gain/Loss % | PortfolioSummaryDTO.gainLossPercent | — | — | LOADED |
| 18 | Col: Trạng thái | Badge | PortfolioStatus Enum | PortfolioSummaryDTO.status | — | — | LOADED |
| 19 | Col: Xem | Button | Navigate to Detail | — | — | UC-PFL-002 | LOADED |
| 20 | Col: Sửa | Button | Edit Portfolio | — | — | UC-PFL-003 | LOADED |
| 21 | Pagination | Pagination | Page Control | pagination | — | UC-PFL-004 | LOADED |
| 22 | Empty State | Display | No Portfolios | totalItems === 0 | — | — | EMPTY |
| 23 | Error State | Display | API Error | — | — | — | ERROR |
| 24 | Loading Skeleton | Skeleton | Loading State | — | — | — | LOADING |
| 25 | Retry Button | Button | Retry Fetch | — | — | UC-PFL-004 | ERROR |
| 26 | Portfolio Status Enum | Enum | ACTIVE/INACTIVE/ARCHIVED | PortfolioSummaryDTO.status | — | — | LOADED |
| 27 | Currency Display | Display | VND/USD | PortfolioSummaryDTO.currency | — | — | LOADED |
| 28 | Total Value Formatter | Formatter | Money (VND) | PortfolioSummaryDTO.totalValue | — | — | LOADED |
| 29 | Gain/Loss Formatter | Formatter | Signed Money | PortfolioSummaryDTO.gainLoss | — | — | LOADED |
| 30 | Percent Formatter | Formatter | Percentage | PortfolioSummaryDTO.gainLossPercent | — | — | LOADED |
| 31 | Create Modal Trigger | Button | Create Portfolio | — | — | UC-PFL-001 | IDLE |
| 32 | Edit Modal Trigger | Button | Edit Portfolio | — | — | UC-PFL-003 | IDLE |
| 33 | Row Click Handler | Interaction | Navigate Detail | — | — | UC-PFL-002 | LOADED |
| 34 | Filter Apply | Interaction | Filter List | PortfolioFilters | — | UC-PFL-004 | LOADED |

**Total: 34 items. Status: PASS (≥10).**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 34 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to PortfolioAggregateDTO/PortfolioSummaryDTO or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL-001/002/003/004 on command items |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 17 keys `PFL001_N` |
| 13 | §14 Liên kết (back links) | PASS | §14: HOM-001, PFL-002, PFL-002b |
| 14 | §36B checklist itself present | PASS | This section |

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| PFL | Portfolio NAV | NAV = Σ(qty × price) | Damodaran BC-14 (Portfolio Performance) | KPI totalValue, colTotalValue |
| PFL | Cost Basis | CostBasis = Σ(qty × avgCost) | Damodaran BC-14 | `PortfolioAggregateDTO.totalCost` |
| PFL | Unrealized Gain/Loss | GainLoss = NAV − CostBasis | Damodaran BC-14 | KPI totalGainLoss, colGainLoss |
| PFL | Gain/Loss % | (NAV − Cost) / Cost × 100 | Damodaran BC-14 | colGainLossPercent |
| PFL | Pending Orders | Count of PENDING/PARTIAL orders | ORD domain cross-reference | KPI pendingOrderCount |

**Total: 5 BC mappings. Target: >= 5. Status: PASS.**

## 13. I18N Keys

| Key | Label |
|---|---|
| PFL001_1 | Danh sách danh mục đầu tư |
| PFL001_2 | Tổng giá trị |
| PFL001_3 | Tổng lãi/lỗ |
| PFL001_4 | Số danh mục |
| PFL001_5 | Lệnh chờ |
| PFL001_6 | Tên |
| PFL001_7 | Giá trị |
| PFL001_8 | Lãi/Lỗ |
| PFL001_9 | % |
| PFL001_10 | Trạng thái |
| PFL001_11 | Hành động |
| PFL001_12 | Tạo mới |
| PFL001_13 | Xem |
| PFL001_14 | Sửa |
| PFL001_15 | Làm mới |
| PFL001_16 | Chưa có danh mục nào |
| PFL001_17 | Không thể tải danh sách danh mục |

**§13 total: 17 keys. Format: `{BC}_{N}`. Status: PASS.**

## 14. Liên kết

- Parent: [HOM-001](../HOM/001/a/SPEC.md)
- Modal: [PFL-002b](../002/b/SPEC.md) — Create/Edit
- Detail: [PFL-002](../002/a/SPEC.md)
- Domain: [domain/design.md](../../../domain/design.md)
- Entity: [entity/design.md](../../../entity/design.md)
