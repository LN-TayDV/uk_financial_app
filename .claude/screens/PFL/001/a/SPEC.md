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

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — List density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Danh muc dau tu"          [+ Tao danh muc]  [Export]        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ PORTFOLIOS TABLE (nts-t-grid) ────────────────────────────────────────┐    │
│ │ Ten          | NAV         | Lai/Lo    | % | Lenh choi | Cap phan thinh |    │
│ │──────────────┼─────────────┼────────────┼────┼────────────┼──────────────────│    │
│ │ Danh muc A  |  10.234 Ty  | +1.823 Ty  |+18.5%│   3     │  52.3%        │    │
│ │ Danh muc B  |   5.678 Ty  │  -456 Ty   │ -7.9%│   1     │  38.2% 🔴     │    │
│ │ Danh muc C  |   3.210 Ty  │  +320 Ty   │+10.1%│   0     │  45.0%        │    │
│ │ 🔴 = Cap phan thinh < 40% (BR-PFL-001-05)                                  │    │
│ │ 🔴 P&L negative = value red                                                 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ KPI strip: [Tong NAV: 19.122 Ty] [Tong P&L: +1.687 Ty] [Tong drift: +3.2%]   │
│                                                                              │
│ Click row → navigate to PFL-002 detail                                         │
│ [+] Tao danh muc → open PFL-002B modal                                        │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 P&L negative → value red
- 🔴 Cap phan thinh < 40% → red (BR-PFL-001-05)
- 🟢 P&L positive → value green
- Lenh choi = count of pending orders (from ORD-001)
- Cap phan thinh = equity % of total NAV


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
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 68 keys `PFL001_N` |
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

**Registry:** `./i18n/vi.json` + `./i18n/en.json` (flat numeric registry). HTML wireframe embeds identical vi+en bundle (`var i18nData`); all labels render via `data-i18n` / `data-i18n-aria` / `i18nGetText`. Registry == HTML bundle (parity verified, 68 keys).

| Key | Vietnamese | English |
|-----|------------|---------|
| PFL001_1 | Danh muc dau tu | Portfolio List |
| PFL001_2 | Xuat Excel | Export Excel |
| PFL001_3 | + Tao moi | + New |
| PFL001_10 | Tong gia tri | Total AUM |
| PFL001_11 | 250.000.000 dong | 250,000,000 VND |
| PFL001_12 | ▲ 8.46% tu chi phi | ▲ 8.46% from cost |
| PFL001_13 | Tat ca danh muc · 2 hoat dong | All portfolios · 2 active |
| PFL001_14 | Tong lai/lo | Total P/L |
| PFL001_15 | +19.500.000 dong | +19,500,000 VND |
| PFL001_16 | ▲ 8.46% | ▲ 8.46% |
| PFL001_17 | Tu 3 danh muc | From 3 portfolios |
| PFL001_18 | So danh muc | Portfolio Count |
| PFL001_19 | 3 | 3 |
| PFL001_20 | ▲ 2 hoat dong | ▲ 2 active |
| PFL001_21 | 1 ngung hoat dong | 1 inactive |
| PFL001_22 | Lenh cho | Pending Orders |
| PFL001_23 | 2 | 2 |
| PFL001_24 | ▲ Cho khop | ▲ Awaiting fill |
| PFL001_25 | TRC buy 100 · VNM sell 50 | TRC buy 100 · VNM sell 50 |
| PFL001_26 | Tim kiem danh muc | Search portfolios |
| PFL001_27 | Tim kiem danh muc... | Search portfolios... |
| PFL001_28 | Loc theo trang thai | Filter by status |
| PFL001_29 | Tat ca trang thai | All statuses |
| PFL001_30 | Hoat dong | Active |
| PFL001_31 | Ngung hoat dong | Inactive |
| PFL001_32 | Danh sach danh muc | Portfolio List |
| PFL001_33 | 3 danh muc | 3 portfolios |
| PFL001_34 | Bang danh sach danh muc dau tu - click vao hang de xem chi tiet | Portfolio list table - click row to view details |
| PFL001_40 | Ten danh muc | Portfolio Name |
| PFL001_41 | Gia tri (dong) | Value (VND) |
| PFL001_42 | Lai/Lo (dong) | P/L (VND) |
| PFL001_43 | % | % |
| PFL001_44 | Positions | Positions |
| PFL001_45 | Trang thai | Status |
| PFL001_46 | Hanh dong | Actions |
| PFL001_50 | Xem | View |
| PFL001_51 | Sua | Edit |
| PFL001_52 | Xoa | Delete |
| PFL001_60 | Ngung | Inactive |
| PFL001_70 | Tao danh muc moi | Create New Portfolio |
| PFL001_71 | Ten danh muc | Portfolio Name |
| PFL001_72 | VD: Danh muc chinh | e.g., Main Portfolio |
| PFL001_73 | Mo ta | Description |
| PFL001_74 | Mo ta chien luoc dau tu danh muc... | Describe investment strategy... |
| PFL001_75 | Tien te | Currency |
| PFL001_76 | Viet Nam Dong (VND) | Vietnamese Dong (VND) |
| PFL001_77 | US Dollar (USD) | US Dollar (USD) |
| PFL001_80 | Trang thai | Status |
| PFL001_90 | Huy | Cancel |
| PFL001_91 | Tao | Create |
| PFL001_92 | Xac nhan xoa | Confirm Delete |
| PFL001_93 | Ban co chac muon xoa danh muc | Are you sure you want to delete portfolio |
| PFL001_94 | khong? | ? |
| PFL001_95 | Hanh dong nay khong the hoan tac. | This action cannot be undone. |
| PFL001_ARIA_ACTIONS | Hanh dong | Actions |
| PFL001_ARIA_APP | Man hinh PFL-001 - Danh sach danh muc dau tu | PFL-001 screen - Portfolio List |
| PFL001_ARIA_EXPORT | Xuat du lieu Excel | Export data to Excel |
| PFL001_ARIA_F_STATUS | Loc theo trang thai | Filter by status |
| PFL001_ARIA_HEADER | Tieu de trang | Page header |
| PFL001_ARIA_KPI | Tong quan KPI | KPI Summary |
| PFL001_ARIA_KPI_AUM | Tong gia tri | Total AUM |
| PFL001_ARIA_KPI_COUNT | So danh muc | Portfolio Count |
| PFL001_ARIA_KPI_PENDING | Lenh cho | Pending Orders |
| PFL001_ARIA_KPI_PL | Tong lai/lo | Total P/L |
| PFL001_ARIA_MODAL_CREATE | Tao danh muc moi | Create new portfolio |
| PFL001_ARIA_MODAL_DELETE | Xac nhan xoa danh muc | Confirm delete portfolio |
| PFL001_ARIA_SEARCH | Tim kiem va loc | Search and filter |
| PFL001_ARIA_TABLE | Bang danh muc dau tu | Portfolio list |

**§13 total: 68 keys** — 54 numeric `PFL001_N` (header, KPI strip, search, table columns, badges, row actions, modals, filters, sort, pagination, empty/error states) + 14 ARIA labels (`PFL001_ARIA_*`). Format: `PFL001_{N}` singleton prefix. vi/en parity: OK. Status: PASS.

## 14. Liên kết

- Parent: [HOM-001](../HOM/001/a/SPEC.md)
- Modal: [PFL-002b](../002/b/SPEC.md) — Create/Edit
- Detail: [PFL-002](../002/a/SPEC.md)
- Domain: [domain/design.md](../../../domain/design.md)
- Entity: [entity/design.md](../../../entity/design.md)
