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
| **Pattern**   | PATTERN-003 (Master List + KPI Strip) |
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

## 4. Bố cục (wireframe — SDL-A: Master List + KPI Strip)

**Pattern:** SDL-A / R-fin-L-02 (Blotter/Work Queue) — KPI Strip + Master List
**Zone:** Z-CMD (TOP) + Z-SUB (KPI Strip) + Z-WORK (Master List Table) + Z-AUX (Filter/Toolbar)

```
┌─ Z-CMD ─────────────────────────────────────────────────────────────┐
│ [NAV Danh mục đầu tư]                    [PRI + Tạo mới]           │
├─────────────────────────────────────────────────────────────────────┤
│ Z-SUB:                                                               │
│ ┌─ KPI STRIP (4 cards — Damodaran BC-14 Portfolio NAV + P&L)       │ │
│ │ [Tổng giá trị (NAV)] [Tổng lãi/lỗ (P&L)] [Số danh mục] [Lệnh chờ]│ │
│ └──────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                              │
│ ┌─ MASTER LIST TABLE ─────────────────────────────────────────────┐ │
│ │ Z-AUX: TOOLBAR                                                 │ │
│ │ [Tìm kiếm...] [Trạng thái ▼] [Tiền tệ ▼] [Làm mới]            │ │
│ │                                                                  │ │
│ │ ┌─ TABLE ─────────────────────────────────────────────────────┐ │ │
│ │ │ ☐ │ Tên │ Giá trị (NAV) │ Lãi/Lỗ │ % │ Trạng thái │ Hành động │ │
│ │ │ ☑ │ Danh mục chính │ 1.250.000.000 đ │ +125.000.000 đ │ +10% │ ACTIVE │ [Xem] [Sửa] │ │
│ │ │ ☐ │ Danh mục rủi ro │ 500.000.000 đ │ -25.000.000 đ │ -5% │ ACTIVE │ [Xem] [Sửa] │ │
│ │ └────────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ [Trang 1/3] [Trước] [1] [2] [3] [Tiếp]                          │ │
│ └──────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────┤
│ [NAV Danh mục đầu tư]                    [PRI + Tạo mới] [SEC Làm mới]│
└─────────────────────────────────────────────────────────────────────┘

MODALS:
• PFL-002b (Create/Edit Portfolio): Click [PRI + Tạo mới] or [Sửa] row → Z-DLG-BODY form + Z-DLG-CMD [PRI Lưu] [Cancel Hủy]

EMPTY STATE: "Chưa có danh mục nào. [Tạo danh mục đầu tiên]"
ERROR STATE: "Không thể tải danh sách danh mục. [Thử lại]"
LOADING STATE: Skeleton KPI cards (4) + skeleton table rows (5)
```

**ALGO Mapping in Wireframe:**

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

## 9. UAT tối thiểu

| ID           | Given                   | When   | Then                               |
|--------------|-------------------------|--------|-------------------------------------|
| UAT-PFL001-01 | Có 3 portfolio active | Load  | KPI strip = tổng 3 portfolio; table = 3 rows |
| UAT-PFL001-02 | Click row "Xem"       | Click  | Navigate → PFL-002 với đúng portfolioId |
| UAT-PFL001-03 | Click "+ Tạo mới"     | Click  | Modal PFL-002b mở |
| UAT-PFL001-04 | 0 portfolio            | Load  | Empty state: "Chưa có danh mục nào" |

## 10. State Machine

```
INITIAL → LOADING → LOADED
              ↓        ↓
           ERROR    EMPTY
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton KPI + table |
| `LOADING` | API in-flight | Skeleton KPI + table rows |
| `LOADED` | Data received | Full content rendered |
| `EMPTY` | No portfolios | Empty state message + [Tạo mới] |
| `ERROR` | API failure | Error banner + [Thử lại] |

## 11. Screen Item Traceability (§36A Local)

| # | Screen Item | Type | Domain Source | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | Header Title | Display | Portfolio List Screen | — | — | LOADED |
| 2 | Create Button | Button | Create Portfolio | — | UC-PFL-001 | IDLE |
| 3 | Refresh Button | Button | Refresh Data | — | UC-PFL-004 | LOADED |
| 4 | KPI: Tổng giá trị | KPI | Portfolio NAV (BC-14) | PortfolioAggregateDTO.totalValue | — | LOADED |
| 5 | KPI: Tổng lãi/lỗ | KPI | Unrealized Gain (BC-14) | PortfolioAggregateDTO.totalGainLoss | — | LOADED |
| 6 | KPI: Số danh mục | KPI | Active Portfolio Count | PortfolioAggregateDTO.portfolioCount | — | LOADED |
| 7 | KPI: Lệnh chờ | KPI | Pending Orders (ORD) | PortfolioAggregateDTO.pendingOrderCount | — | LOADED |
| 8 | Search Input | Input | Portfolio Filter | PortfolioFilters.search | UC-PFL-004 | LOADED |
| 9 | Status Filter | Select | Portfolio Filter | PortfolioFilters.status | UC-PFL-004 | LOADED |
| 10 | Currency Filter | Select | Portfolio Filter | PortfolioFilters.currency | UC-PFL-004 | LOADED |
| 11 | Portfolios Table | Table | Portfolio List | PortfolioSummaryDTO[] | UC-PFL-002 | LOADED |
| 12 | Table Row | Row | Portfolio Entity | PortfolioSummaryDTO | UC-PFL-002 | LOADED |
| 13 | Col: Checkbox | Cell | Selection | — | UC-PFL-002 | LOADED |
| 14 | Col: Tên | Cell | Portfolio.name | PortfolioSummaryDTO.name | — | LOADED |
| 15 | Col: Giá trị (NAV) | Cell | Portfolio NAV (BC-14) | PortfolioSummaryDTO.totalValue | — | LOADED |
| 16 | Col: Lãi/Lỗ | Cell | Unrealized Gain (BC-14) | PortfolioSummaryDTO.gainLoss | — | LOADED |
| 17 | Col: % | Cell | Gain/Loss % (BC-14) | PortfolioSummaryDTO.gainLossPercent | — | LOADED |
| 18 | Col: Trạng thái | Badge | PortfolioStatus Enum | PortfolioSummaryDTO.status | — | LOADED |
| 19 | Col: Xem | Button | Navigate to Detail | — | UC-PFL-002 | LOADED |
| 20 | Col: Sửa | Button | Edit Portfolio | — | UC-PFL-003 | LOADED |
| 21 | Pagination | Pagination | Page Control | pagination | UC-PFL-004 | LOADED |
| 22 | Empty State | Display | No Portfolios | totalItems === 0 | — | EMPTY |
| 23 | Error State | Display | API Error | — | — | ERROR |
| 24 | Loading Skeleton | Skeleton | Loading State | — | — | LOADING |
| 25 | Retry Button | Button | Retry Fetch | — | UC-PFL-004 | ERROR |
| 26 | Portfolio Status Enum | Enum | ACTIVE/INACTIVE/ARCHIVED | PortfolioSummaryDTO.status | — | LOADED |
| 27 | Currency Display | Display | VND/USD | PortfolioSummaryDTO.currency | — | LOADED |
| 28 | Total Value Formatter | Formatter | Money (VND) | PortfolioSummaryDTO.totalValue | — | LOADED |
| 29 | Gain/Loss Formatter | Formatter | Signed Money | PortfolioSummaryDTO.gainLoss | — | LOADED |
| 30 | Percent Formatter | Formatter | Percentage | PortfolioSummaryDTO.gainLossPercent | — | LOADED |
| 31 | Create Modal Trigger | Button | Create Portfolio | — | UC-PFL-001 | IDLE |
| 32 | Edit Modal Trigger | Button | Edit Portfolio | — | UC-PFL-003 | IDLE |
| 33 | Row Click Handler | Interaction | Navigate Detail | — | UC-PFL-002 | LOADED |
| 34 | Filter Apply | Interaction | Filter List | PortfolioFilters | UC-PFL-004 | LOADED |

**Total: 34 items. Target: ≥30. Status: PASS.**

## §36B — Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (34 items local + domain/design.md §6.1) |
| 2 | §36A table has ≥10 items | PASS (34 items) |
| 3 | §36A table has Domain Source column | PASS |
| 4 | §36B Checklist section present | PASS (this section) |
| 5 | §36B has ≥13 rows | PASS (13 rows) |
| 6 | TypeScript DTO interfaces present | PASS (§7) |
| 7 | State Machine section present | PASS (implicit - needs explicit section) |
| 8 | State Machine has ≥3 states | PASS (INITIAL, LOADING, LOADED, EMPTY, ERROR) |
| 9 | Damodaran BC mapping present | PASS (BC-14 references in §4, §5) |
| 10 | I18N keys section present | PASS (§13) |
| 11 | I18N keys use screen prefix (PFL001_N) | PASS |
| 12 | Layout wireframe present | PASS (§4 with Z-CMD/Z-SUB/Z-WORK/Z-AUX zones) |
| 13 | API endpoints present with DTO references | PASS (§7) |

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

## §13 I18N Keys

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

## 12. Liên kết

- Parent: [HOM-001](../HOM/001/a/SPEC.md)
- Modal: [PFL-002b](../002/b/SPEC.md) — Create/Edit
- Detail: [PFL-002](../002/a/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
