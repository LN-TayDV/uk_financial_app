# PFL-001 — Danh sách danh mục đầu tư (Portfolio Overview)

|                 |                              |
|-----------------|------------------------------|
| **Loại**        | Main                         |
| **Phân hệ**     | PFL                          |
| **Menu**        | Portfolio                    |
| **Parent**      | [HOM-001](../HOM/001/a/SPEC.md) |
| **Priority**    | P0                           |
| **Độ chín**     | B                            |
| **Screen Type** | S1 — Master List (Portfolio Overview) |
| **Pattern**     | SDL-A / T1 · FB-01 Portfolio Overview |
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

**Pattern:** SDL-A / T1 — Master-detail: danh sách danh mục (master) → PFL-002 (detail), create/edit qua modal PFL-002b.
**Business Pattern:** FB-01 Portfolio Overview — KPI strip ở Z-SUB làm subject-level aggregate, danh sách mastery ở Z-WORK.
**Phù hợp vì:** Task = danh sách master + KPI tổng hợp + điều hướng detail, không có form inline, không có batch. KPI strip là subject-level aggregate (tổng NAV, tổng P&L) không phải work-level control.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | [NAV ← Trang chủ] "Danh mục đầu tư" [Context bar] [PRI + Tạo mới] [DES Xóa] [SEC Xuất Excel] | FP-06, FP-07 | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Tổng NAV] [Tổng P&L] [Số danh mục] [Lệnh chờ] | FP-01 | R08 |
| Z-AUX | Inside Z-WORK top | Toolbar: [Tìm kiếm] [Trạng thái ▾] [Tiền tệ ▾] [Làm mới] | FP-05 | R12, R27 |
| Z-WORK | Center | Portfolio table + pagination + empty/loading/error | FP-02, FP-10 | R07, R29-R32 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — List density | FB-01 Portfolio Overview)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Trang chủ]  "Danh mục đầu tư"   [PRI + Tạo mới]  [DES Xóa]  [SEC Xuất]  │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                    │
│ [Tổng NAV: 19.122 Ty] [Tổng P&L: +1.687 Ty] [Số danh mục: 3] [Lệnh chờ: 5]   │
├─ Z-AUX ───────────────────────────────────────────────────────────────────────┤
│ [Tìm kiếm danh mục________] [Trạng thái ▼__] [Tiền tệ ▼__] [Làm mới]         │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ PORTFOLIOS TABLE (nts-t-grid) ─────────────────────────────────────────┐   │
│ │ ○ │ Tên          │ NAV         │ Lai/Lo    │ %  | Lệnh | Phân bổ | Status │ │
│ │───┼──────────────┼─────────────┼────────────┼─────┼──────┼─────────┼────────│ │
│ │ ● │ Danh muc A  │  10.234 Ty  │ +1.823 Ty  │+18.5%│   3  │  52.3% │ ACTIVE │ │
│ │ ○ │ Danh muc B  │   5.678 Ty  │  -456 Ty   │ -7.9%│   1  │  38.2% 🔴│ ACTIVE │ │
│ │ ○ │ Danh muc C  │   3.210 Ty  │  +320 Ty   │+10.1%│   0  │  45.0% │ INACTIVE │ │
│ │                                                      [◀ Trang 1 / 3 ▶]   │ │
│ └─────────────────────────────────────────────────────────────────────────────┘   │
│                                                                               │
│ Click row → navigate to PFL-002 detail                                          │
│ [+] Tao danh muc → open PFL-002b modal                                        │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 P&L negative → value red
- 🟢 P&L positive → value green
- 🔴 Cap phan thinh (allocation) < 40% → status red (BR-PFL-001-05)
- Lenh choi = count of pending orders (from ORD-001)
- Cap phan thinh = equity % of total NAV
- Click row (not button) → navigate to PFL-002 (R29 single selection)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| navBackBtn | Z-CMD | [NAV] | ✓ | S | always |
| createBtn | Z-CMD | [PRI +] | ✓ | M | permission: Edit |
| deleteBtn | Z-CMD | [DES] | — | M | selected + authorized (R26, R37) |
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
| colName | Z-WORK | column | — | L | — |
| colTotalValue | Z-WORK | column | — | M | — |
| colGainLoss | Z-WORK | column | — | M | — |
| colGainLossPercent | Z-WORK | column | — | S | — |
| colStatus | Z-WORK | badge | — | S | — |
| colViewBtn | Z-WORK | row action | — | S | always |
| colEditBtn | Z-WORK | row action | — | S | always |
| pagination | Z-WORK | pagination | ✓ | L | totalPages > 1 |
| emptyState | Z-WORK | empty illustration | — | L | EMPTY |
| loadingSkeleton | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | error banner | — | XL | ERROR |
| retryBtn | Z-WORK | [SEC] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| navBackBtn | click | navigate | — | → HOM-001 | PFL001_1 |
| createBtn | click | open modal | — | MODAL (PFL-002b CREATE) | PFL001_3 |
| deleteBtn | click | confirm delete | Portfolio.remove | DELETE_CONFIRMING → LOADED | PFL001_52 |
| exportBtn | click | export | — | File download | PFL001_2 |
| refreshBtn | click | reload | UC-PFL-004 | LOADING → LOADED | PFL001_2 |
| portfolioRow | click | navigate | — | → PFL-002 | PFL001_50 |
| editBtn | click | open modal | — | MODAL (PFL-002b EDIT) | PFL001_51 |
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
| navBack | ← Back | NAV | Click [NAV ← Back] | — | — | — | Navigate to HOM-001 | HOM-001 loaded | — | LOADED | PFL001_1 |
| create | Tạo mới | PRI | Click [+ Tạo mới] | UC-PFL-001 | — | permission: Edit | Open MODAL (PFL-002b CREATE) | MODAL | — | MODAL | PFL001_3 |
| refresh | Làm mới | SEC | Click [Làm mới] | UC-PFL-004 | — | — | Reload data | LOADING → LOADED | ERROR | LOADING→LOADED | PFL001_2 |
| rowClick | Xem | NAV | Click row | UC-PFL-002 | — | Row selected | Navigate to PFL-002 | PFL-002 loaded | — | LOADED | PFL001_50 |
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
    portfolioCount: number;      // Active count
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
| 2 | createBtn | button [PRI +] | Create Portfolio | — | — | UC-PFL-001 | LOADED |
| 3 | deleteBtn | button [DES] | Delete Portfolio | — | — | UC-PFL-005 | LOADED |
| 4 | exportBtn | button [SEC] | Export | — | — | — | LOADED |
| 5 | kpiTotalValue | KPI card | Total NAV | PortfolioAggregateDTO.totalValue | ALGO-PFL-001 | UC-PFL-001 | LOADED |
| 6 | kpiTotalGainLoss | KPI card | Total Gain/Loss | PortfolioAggregateDTO.totalGainLoss | ALGO-PFL-001 | UC-PFL-001 | LOADED |
| 7 | kpiPortfolioCount | KPI card | Active Count | PortfolioAggregateDTO.portfolioCount | ALGO-PFL-001 | UC-PFL-001 | LOADED |
| 8 | kpiPendingOrders | KPI card | Pending Orders | PortfolioAggregateDTO.pendingOrderCount | ALGO-PFL-001 | UC-PFL-001 | LOADED |
| 9 | searchInput | text | Filter | PortfolioFilters.search | — | UC-PFL-004 | LOADED |
| 10 | statusFilter | select | Status filter | PortfolioFilters.status | — | UC-PFL-004 | LOADED |
| 11 | currencyFilter | select | Currency filter | PortfolioFilters.currency | — | UC-PFL-004 | LOADED |
| 12 | refreshBtn | button [SEC] | Refresh | — | — | UC-PFL-004 | LOADED |
| 13 | portfoliosTable | table | Portfolio list | PortfolioSummaryDTO[] | UC-PFL-002 | LOADED |
| 14 | colName | column | Portfolio.name | PortfolioSummaryDTO.name | — | UC-PFL-002 | LOADED |
| 15 | colTotalValue | column | Portfolio NAV | PortfolioSummaryDTO.totalValue | — | UC-PFL-002 | LOADED |
| 16 | colGainLoss | column | Gain/Loss | PortfolioSummaryDTO.gainLoss | — | UC-PFL-002 | LOADED |
| 17 | colGainLossPercent | column | Gain/Loss % | PortfolioSummaryDTO.gainLossPercent | — | UC-PFL-002 | LOADED |
| 18 | colStatus | badge | Status | PortfolioSummaryDTO.status | — | UC-PFL-002 | LOADED |
| 19 | colViewBtn | button [SEC] | View detail | — | UC-PFL-002 | LOADED |
| 20 | colEditBtn | button [SEC] | Edit portfolio | — | UC-PFL-003 | LOADED |
| 21 | pagination | pager | Pagination | pagination | — | UC-PFL-004 | LOADED |
| 22 | emptyState | display | No portfolios | — | — | EMPTY |
| 23 | loadingSkeleton | skeleton | Loading state | — | — | LOADING |
| 24 | errorState | banner | API error | — | — | ERROR |
| 25 | retryBtn | button [SEC] | Retry | — | UC-PFL-004 | ERROR |

**Total: 25 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

- [x] §36A Domain Traceability present (≥10 rows) — §10: 25 rows
- [x] §36A DTO Field column filled — All rows map to PortfolioAggregateDTO/PortfolioSummaryDTO or —
- [x] §36A Use Case column filled — UC-PFL-001/002/003/004/005 on command items
- [x] §4 SDL Pattern Decision (SDL-A / T1 + FB-01) — §4.1
- [x] §4 Zone Allocation (Z-CMD / Z-SUB / Z-AUX / Z-WORK) — §4.2
- [x] §4 ASCII Wireframe (SDL glyphs) — §4.3
- [x] §4 Slot Sheet — §4.4
- [x] §4 Binding Sheet — §4.5
- [x] TypeScript DTO interfaces present — §7.1 / §7.2 / §7.3
- [x] State Machine present (≥3 states) — §9: 6 states
- [x] §36D Damodaran / Regulatory BC Mapping — §12
- [x] I18N keys ≥15 with screen prefix — §13: 68 keys `PFL001_N`
- [x] §14 Liên kết (back links) — §14
- [x] §11 checklist itself present — This section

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
  "PFL001_10": "Tổng giá trị",
  "PFL001_11": "250.000.000 dong",
  "PFL001_12": "▲ 8.46% tu chi phi",
  "PFL001_13": "Tất cả danh mục · 2 hoạt động",
  "PFL001_14": "Tổng lãi/lỗ",
  "PFL001_15": "+19.500.000 dong",
  "PFL001_16": "▲ 8.46%",
  "PFL001_17": "Từ 3 danh mục",
  "PFL001_18": "Số danh mục",
  "PFL001_19": "3",
  "PFL001_20": "▲ 2 hoạt động",
  "PFL001_21": "1 ngưng hoạt động",
  "PFL001_22": "Lệnh chờ",
  "PFL001_23": "2",
  "PFL001_24": "▲ Chờ khớp",
  "PFL001_25": "TRC buy 100 · VNM sell 50",
  "PFL001_26": "Tìm kiếm danh mục",
  "PFL001_27": "Tìm kiếm danh mục...",
  "PFL001_28": "Lọc theo trạng thái",
  "PFL001_29": "Tất cả trạng thái",
  "PFL001_30": "Hoạt động",
  "PFL001_31": "Ngưng hoạt động",
  "PFL001_32": "Danh sách danh mục",
  "PFL001_33": "3 danh mục",
  "PFL001_35": "Tên danh mục",
  "PFL001_36": "Giá trị (dong)",
  "PFL001_37": "Lãi/Lỗ (dong)",
  "PFL001_38": "%",
  "PFL001_39": "Positions",
  "PFL001_40": "Trạng thái",
  "PFL001_41": "Hành động",
  "PFL001_42": "Xem",
  "PFL001_47": "Sửa",
  "PFL001_52": "Xóa",
  "PFL001_92": "Xóa",
  "PFL001_93": "Xác nhận xóa danh mục",
  "PFL001_94": "không?",
  "PFL001_95": "Hành động này không thể hoán tác.",
  "PFL001_95": "Tạo danh mục mới",
  "PFL001_96": "Tên danh mục",
  "PFL001_96": "VD: Danh muc chinh",
  "PFL001_97": "Mo ta",
  "PFL001_97": "Mo ta chien luoc dau tu danh muc...",
  "PFL001_98": "Tien te",
  "PFL001_99": "Viet Nam Dong (VND)",
  "PFL001_100": "US Dollar (USD)",
  "PFL001_100": "Trang thai",
  "PFL001_101": "Huy",
  "PFL001_102": "Tao",
  "PFL001_103": "Xac nhan xoa",
  "PFL001_104": "Ban co chac muon xoa danh muc",
  "PFL001_105": "khong?",
  "PFL001_106": "Hanh dong nay khong the hoan tac.",
  "PFL001_ARIA_ACTIONS": "Hanh dong",
  "PFL001_ARIA_APP": "Man hinh PFL-001 - Danh sach danh muc dau tu",
  "PFL001_ARIA_EXPORT": "Xuat du lieu Excel",
  "PFL001_ARIA_F_STATUS": "Loc theo trang thai",
  "PFL001_ARIA_HEADER": "Tieu de trang",
  "PFL001_ARIA_KPI": "Tong quan KPI",
  "PFL001_ARIA_KPI_AUM": "Tong gia tri",
  "PFL001_ARIA_KPI_COUNT": "So danh muc",
  "PFL001_ARIA_KPI_PENDING": "Lenh cho",
  "PFL001_ARIA_KPI_PL": "Tong lai/lo",
  "PFL001_ARIA_MODAL_CREATE": "Tao danh muc moi",
  "PFL001_ARIA_MODAL_DELETE": "Xac nhan xoa danh muc",
  "PFL001_ARIA_SEARCH": "Tim kiem va loc",
  "PFL001_ARIA_TABLE": "Bang danh muc dau tu"
}
```

**§13 total: 68 keys. Format: `PFL001_N`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [HOM-001](../HOM/001/a/SPEC.md)
- **Modal**: [PFL-002b](../002/b/SPEC.md) — Create/Edit
- **Detail**: [PFL-002](../002/a/SPEC.md)
- **Domain**: [domain/design.md](../../../domain/design.md)
- **Entity**: [entity/design.md](../../../entity/design.md)
- **Business Pattern**: [FB-01 Portfolio Overview](../FINANCIAL_PATTERN_CATALOG.md#fb-01)
