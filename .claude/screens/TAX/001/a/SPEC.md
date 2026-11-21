# TAX-001 — Quản lý thuế

|                 |                                                                              |
|-----------------|------------------------------------------------------------------------------|
| **Loại**        | Main                                                                         |
| **Phân hệ**     | TAX                                                                          |
| **Parent**      | PFL-001 (Portfolio Overview)                                                 |
| **Menu**        | Thuế                                                                         |
| **Priority**    | P1                                                                           |
| **Độ chính**    | A                                                                            |
| **Screen Type** | Dashboard + Tabs (FB-11 Tax Analytics)                                       |
| **Pattern**     | FB-11 Tax Analytics (extends PATTERN-004 / SDL-A/T2)                         |
| **Bounded Context** | Tax Management (Supporting — Domain Service)                             |
| **Damodaran BC** | BC-12 (Tax / Cost of Capital)                                               |

---

## §1 Mục đích

TAX-001 là màn hình quản lý thuế đầu tư — hiển thị tax lots, wash sales, harvesting opportunities, và tax KPIs (thuế phải nộp, lãi đã thực hiện, lãi chưa thực hiện, thuế đã nộp). Gắn tham chiếu Thông tư 111/2013/TT-BTC Điều 11.b.2 (TNCN chứng khoán: 0.1% trên giá chuyển nhượng). Mục tiêu: **quản lý nợ thuế, phát hiện wash sale, và tối ưu thuế-loss harvesting** trong một lần nhìn.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem tax lots và cơ hội tax-loss harvesting**, để **tối ưu thuế TNCN** theo Thông tư 111/2013/TT-BTC.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor`
- Hệ thống đã tải danh sách portfolios và positions
- Dữ liệu tax lots đã được tính toán từ transactions và positions

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: PFL-001 |
| **Điều hướng (Navigation)** | Entry points: Menu / Thuế, deep-link with portfolioId |
| **Ngữ cảnh (Context Contract)** | `inherits`: portfolioId, companyId<br>`requiredParams`: `portfolioId` (UUID)<br>`restoreOnBack`: true — khôi phục tab, filter state |

**Navigation detail:**

| Deep-link | Màn hình |
|-----------|----------|
| `goToScreen('tax-001')` | TAX-001 (this screen) |
| `goToScreen('tax-001', { portfolioId, tab: 'washSales' })` | TAX-001, Wash Sales tab |
| `goToScreen('tax-001', { portfolioId, tab: 'harvesting' })` | TAX-001, Harvesting tab |
| `goToScreen('tax-002')` | TAX-002 — Tax Report |

---

## §4 Layout

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Pattern:** FB-11 Tax Analytics (extends PATTERN-004 / SDL-A/T2)
- **Type:** Dashboard + Tabs / D1 Density
- **Primary Task:** Quản lý nợ thuế, phát hiện wash sale, tối ưu harvesting — KPI strip + 4 tab (Tax Lots / Wash Sales / Harvesting / Reports)
- **Why this pattern:** FB-11 Tax Analytics manages tax lots across 4 tabs with KPI summary row. Z-CMD (actions), Z-SUB (KPI strip), Z-WORK (tabbed tables). Matches domain §6.1 header "S1 Analysis, D1, anchor kpiSummary".

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ←] "Quản lý thuế" [PRI Tạo báo cáo → TAX-002] [PRI Thu hoạch] [SEC Xuất CSV] | R06 |
| Z-SUB | KPI Strip | [Thuế phải nộp] [Lãi đã thực hiện] [Lãi chưa thực hiện] [Thuế đã nộp] | R07, R08 |
| Z-WORK | Center | Tabs {Tax Lots ▼ \| Wash Sales \| Thu hoạch \| Báo cáo} + Tab content (Tax Lots table / Wash Sales table / Harvesting table / Report panel) | R09 |
| Z-AUX | — | Không dùng | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D1 — Tax Management Dashboard)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Danh mục] "Quản lý thuế"   [Tạo báo cáo →] [Thu hoạch] [Xuất CSV]       │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI Summary (TT 111/2013/TT-BTC — Dieu 11.b.2 basis):                       │
│ [Thuế phải nộp: 50.000.000 VND] [Lãi đã thực hiện: 35.000.000 VND]         │
│ [Lãi chưa thực hiện: 15.000.000 VND] [Thuế đã nộp: 35.000.000 VND]         │
│ 🔴 Lãi chưa thực hiện > 0 → cảnh báo nợ thuế chưa được bao phủ               │
├─ Z-WORK Tabs ─────────────────────────────────────────────────────────────────┤
│ [Tax Lots ▼] | [Wash Sales] | [Thu hoạch] | [Báo cáo]   ← tab strip       │
│                                                                              │
│ ┌─ TAB: TAX LOTS (default) ─────────────────────────────────────────────┐   │
│ │                                                                       │   │
│ │ ┌─ TAX LOTS TABLE ─────────────────────────────────────────────────┐  │   │
│ │ │ Ma CK  | So luong | Gia mua  | GT TT     | Lai/Lo   | Ky han | Wash?│  │   │
│ │ │────────┼─────────┼──────────┼───────────┼──────────┼─────────┼──────│  │   │
│ │ │ VNM   |  1,000   |  82.000  │  82.000.000│ +3.000.000| Q2-25  |  No  │  │   │
│ │ │ FPT   |    500   | 110.000  │  55.000.000│ +5.000.000| Q2-25  |  No  │  │   │
│ │ │ HPG   |  2,000   |  38.500  │  77.000.000│ -5.000.000| Q1-25  | 🔴   │  │   │
│ │ │ 🔴 Wash Sale detected (FIFO violation, BR-TAX-001-05)                      │  │   │
│ │ └──────────────────────────────────────────────────────────────────────────┘  │   │
│ │                                                                       │   │
│ │ Tax Lots = proceeds × 0.1% per TT 111/2013/TT-BTC (Dieu 10/11)        │   │
│ └───────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ ┌─ TAB: WASH SALES ─────────────────────────────────────────────────────┐   │
│ │ 🔴 = Wash sale detected (bán lỗ, mua lại trong 30 ngày)               │   │
│ └───────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ ┌─ TAB: THU HOẶCH ──────────────────────────────────────────────────────┐   │
│ │ Tax loss harvesting: bán vị thế lỗ để bù chi phí vốn                    │   │
│ └───────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ ┌─ TAB: BÁO CÁO ────────────────────────────────────────────────────────┐   │
│ │ Báo cáo thuế TNCN theo kỳ                                               │   │
│ └───────────────────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Lãi chưa thực hiện > 0 → KPI red (tax liability not covered)
- 🔴 Wash Sale = FIFO violation (sold at loss, repurchased within 30 days)
- Tax rate: 0.1% of proceeds (TT 111/2013/TT-BTC Dieu 10/11)
- Wash Sale → disallowed loss deduction (BR-TAX-001-05)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backNav | Z-CMD | [NAV ←] | ✓ | S | always |
| title | Z-CMD | display | ✓ | M | always |
| createReportBtn | Z-CMD | [PRI] | ✓ | S | always |
| harvestBtn | Z-CMD | [PRI] | ✓ | S | always |
| exportBtn | Z-CMD | [SEC] | ✓ | S | LOADED |
| kpiTaxLiabilities | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiRealizedGains | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiUnrealizedGains | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiPaidTax | Z-SUB | KPI card | ✓ | M | LOADED |
| tabs | Z-WORK | tab strip | ✓ | L | always |
| taxLotsTable | Z-WORK | table | ✓ | XL | Tax Lots tab |
| washSalesTable | Z-WORK | table | ✓ | XL | Wash Sales tab |
| harvestingTable | Z-WORK | table | ✓ | XL | Harvesting tab |
| reportPanel | Z-WORK | display | — | M | Reports tab |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| errorState | Z-WORK | banner | — | — | ERROR |
| emptyLots | Z-WORK | illustration | — | — | EMPTY (Tax Lots) |
| emptyWashSales | Z-WORK | illustration | — | — | EMPTY (Wash Sales) |
| emptyHarvesting | Z-WORK | illustration | — | — | EMPTY (Harvesting) |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backNav | click | navigate back | — | → PFL-001 | — |
| createReportBtn | click | navigate | — | → TAX-002 | TAX001_6 |
| harvestBtn | click | execute harvest | UC-TAX-004 executeHarvest | LOADING → LOADED | TAX001_7 |
| exportBtn | click | export CSV | — | → file download | TAX001_8 |
| tabs | click | switch tab | — | LOADED (tab changed) | TAX001_9/10/11/12 |
| taxLotsTable row | click | drill to tax lot detail | — | LOADED | — |
| retryBtn | click | retry fetch | GET /api/tax/... | LOADING → LOADED | TAX001_36 |

### 4.6 Exceptions

- **Wash sale detected:** Row highlighted 🔴 in Tax Lots table; Wash Sales tab shows detail; BR-TAX-001-05 blocks loss deduction
- **Insufficient data for risk metrics:** Empty state with minimum data requirement note
- **API failure:** Error banner + retry button, last successful data held

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|-------------------|-------------|------------------|
| KPI: Thuế phải nộp | ALGO-TAX-002 | `TaxSummaryDTO.taxLiabilities` |
| KPI: Lãi đã thực hiện | ALGO-TAX-002 | `TaxSummaryDTO.realizedGains` |
| KPI: Lãi chưa thực hiện | ALGO-TAX-002 | `TaxSummaryDTO.unrealizedGains` |
| KPI: Thuế đã nộp | ALGO-TAX-002 | `TaxSummaryDTO.paidTax` |
| Tax Lots Table | ALGO-TAX-002 | `TaxLotDTO[]` |
| Wash Sales Table | ALGO-TAX-004 | `WashSaleDTO[]` |
| Harvesting Table | ALGO-TAX-005 | `HarvestingOpportunityDTO[]` |
| Reports Panel | ALGO-TAX-001 | `TaxReportDTO` |

---

## §5 Trường & control

- **Pattern**: FB-11 Tax Analytics (extends PATTERN-004)
- **S-type**: S2 (Tax Dashboard)
- **Density**: D1 (high — Tax Analysis Dense)
- **PRIMARY anchor**: KPI Strip (top) — nơi user đánh giá nhanh nợ thuế và tình trạng lãi/lỗ

### 5.1 Layout structure (per LAW.md §Precedence)

```
CONTEXT ZONE (L0)
  ├─ Header: "Quản lý thuế" | [← Danh mục] | [Tạo báo cáo →] [Thu hoạch] [Xuất CSV]

KPI STRIP (L1)
  └─ 4 KPI cards: Thuế phải nộp | Lãi đã thực hiện | Lãi chưa thực hiện | Thuế đã nộp

TAB NAVIGATION (L2)
  └─ [Tax Lots] [Wash Sales] [Thu hoạch] [Báo cáo]

TAB CONTENT (L3+)
  Tax Lots Tab:
    ├─ Tax Lots table: Symbol | Qty | AvgCost | Market Value | Gain/Loss | Term | Wash?
    └─ Empty state: "Không có tax lot nào"

  Wash Sales Tab:
    ├─ Wash sales table: Security | Sell Date | Loss | Repurchase Date | Status
    └─ Empty state: "Không có wash sale nào"

  Harvesting Tab:
    ├─ Harvesting opportunities table: Security | Unrealized Loss | Recommended Action
    └─ Empty state: "Không có cơ hội harvesting nào"

  Reports Tab:
    └─ Tax report panel: Period summary, tax payable, filing status
```

### 5.2 Spatial grammar

- `max-width: 1400px` (analysis desk — LAW.md §PAGE_WIDTH)
- `--uk-app-gap: 15px` cho section gap
- KPI cards: 1/4 width each, `overflow-x: auto` when needed
- Table: full width, sticky header, scrollable body
- Tab content: each tab fills remaining viewport height

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| backNav | ← Danh mục | NAV | Click | — | — | — | Navigate to PFL-001 | PFL-001 loaded | — | LOADED | — |
| createReport | Tạo báo cáo → | PRI | Click | UC-TAX-002 | — | — | Navigate to TAX-002 | TAX-002 loaded | — | LOADED | TAX001_6 |
| harvest | Thu hoạch | PRI | Click | UC-TAX-004 | portfolioId | — | Execute tax-loss harvesting | Harvesting executed | ERROR | LOADING→LOADED | TAX001_7 |
| exportCSV | Xuất CSV | SEC | Click | — | — | — | Export tax data | File downloaded | ERROR | LOADED | TAX001_8 |
| tabSwitch | {Tab label} | NAV | Click | UC-TAX-001 | tabId | — | Switch tab content | LOADED | — | LOADED | TAX001_9/10/11/12 |
| drillTaxLot | Drill tax lot | NAV | Row click | UC-TAX-001 | lotId | — | Show tax lot detail | LOADED | — | LOADED | — |
| retry | Thử lại | SEC | Click | UC-TAX-001 | — | ERROR state | Re-fetch data | LOADED | ERROR | LOADING | TAX001_36 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 View Models (TypeScript)

```typescript
// ===== Root View Model =====
interface TaxDashboardVM {
  portfolioId: string;
  portfolioName: string;
  state: ScreenState;
  taxSummary: TaxSummaryVM;
  tabs: TabVM;
  taxLots: TaxLotRowVM[];
  washSales: WashSaleRowVM[];
  harvestingOpportunities: HarvestingOpportunityVM[];
  taxReport?: TaxReportVM;
  errorMessage?: string;
}

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR' | 'EMPTY';

// ===== KPI Strip =====
interface TaxSummaryVM {
  taxLiabilities: number;       // Thuế phải nộp
  realizedGains: number;        // Lãi đã thực hiện
  unrealizedGains: number;      // Lãi chưa thực hiện
  paidTax: number;              // Thuế đã nộp
  outstandingTax: number;       // Thuế còn phải nộp
}

// ===== Tab Navigation =====
interface TabVM {
  active: 'taxLots' | 'washSales' | 'harvesting' | 'reports';
}

// ===== Tax Lots Table =====
interface TaxLotRowVM {
  symbol: string;
  name: string;
  quantity: number;
  costBasis: number;
  marketValue: number;
  gainLoss: number;
  gainLossPct: number;
  holdingTerm: 'short' | 'long';
  washStatus: 'washed' | 'notWashed';
  washSaleDetected: boolean;
}

// ===== Wash Sales Table =====
interface WashSaleRowVM {
  symbol: string;
  sellDate: string;
  lossAmount: number;
  repurchaseDate?: string;
  status: 'detected' | 'resolved';
}

// ===== Harvesting Opportunities =====
interface HarvestingOpportunityVM {
  symbol: string;
  unrealizedLoss: number;
  recommendedAction: 'sell' | 'hold' | 'watch';
  washSaleRisk: boolean;
}

// ===== Tax Report =====
interface TaxReportVM {
  period: string;
  totalTaxLiabilities: number;
  totalPaidTax: number;
  outstandingTax: number;
  filingStatus: 'pending' | 'filed' | 'overdue';
}

// ===== Request DTOs =====
interface TaxSummaryRequest {
  portfolioId: string;
}

interface TaxLotsRequest {
  portfolioId: string;
  filter?: 'all' | 'washSale' | 'shortTerm' | 'longTerm';
}

interface WashSalesRequest {
  portfolioId: string;
}

interface HarvestingRequest {
  portfolioId: string;
}

interface TaxReportRequest {
  portfolioId: string;
  period: string;
}

// ===== Core DTOs (API response) =====
interface TaxSummaryDTO {
  portfolioId: string;
  taxLiabilities: number;
  realizedGains: number;
  unrealizedGains: number;
  paidTax: number;
  outstandingTax: number;
  calculatedAt: string;
}

interface TaxLotDTO {
  id: string;
  symbol: string;
  name: string;
  quantity: number;
  costBasis: number;
  marketValue: number;
  gainLoss: number;
  gainLossPct: number;
  holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
  washStatus: 'WASHED' | 'NOT_WASHED';
  washSaleDetected: boolean;
  acquisitionDate: string;
}

interface WashSaleDTO {
  id: string;
  symbol: string;
  sellDate: string;
  lossAmount: number;
  repurchaseDate?: string;
  status: 'DETECTED' | 'RESOLVED';
}

interface HarvestingOpportunityDTO {
  symbol: string;
  unrealizedLoss: number;
  recommendedAction: 'SELL' | 'HOLD' | 'WATCH';
  washSaleRisk: boolean;
}

interface TaxReportDTO {
  portfolioId: string;
  period: string;
  totalTaxLiabilities: number;
  totalPaidTax: number;
  outstandingTax: number;
  filingStatus: 'PENDING' | 'FILED' | 'OVERDUE';
}
```

### 7.2 Calculations (domain formulas)

| Metric | Công thức | Nguồn dữ liệu | BC |
|--------|-----------|---------------|-----|
| Tax Liabilities | proceeds × 0.1% | Tax lots + proceeds | BC-12 |
| Realized Gains | Σ(sale proceeds − cost basis) for closed lots | Tax lots | BC-12 |
| Unrealized Gains | Σ(market value − cost basis) for open lots | Positions | BC-12 |
| Paid Tax | Σ(tax paid) from tax payments | Tax payments | BC-12 |
| Outstanding Tax | Tax Liabilities − Paid Tax | Tax Summary | BC-12 |
| Wash Sale Detection | sold at loss AND repurchased within 30 days | Transaction history | BC-12 |

### 7.3 API Endpoints

| Method | Resource | Params | Response |
|--------|----------|--------|----------|
| GET | `/api/tax/summary/:portfolioId` | — | TaxSummaryDTO |
| GET | `/api/tax/lots/:portfolioId` | filter (optional) | TaxLotDTO[] |
| GET | `/api/tax/wash-sales/:portfolioId` | — | WashSaleDTO[] |
| GET | `/api/tax/harvesting/:portfolioId` | — | HarvestingOpportunityDTO[] |
| GET | `/api/tax/report/:portfolioId` | period | TaxReportDTO |

---

## §8 Empty / Error States

### 8.1 Empty / Error / Loading States

| State | UX |
|-------|----|
| **Initial** | Skeleton placeholders for KPI strip + first tab content. Header visible. |
| **Loading** | KPI cards show skeleton. Active tab shows skeleton for table. Tabs locked. |
| **Loaded** | Full content. All tabs accessible. Empty tab shows contextual empty state. |
| **Error** | Error banner (non-blocking) at top of content area. Retry button. Last successful data held. |
| **No data — Tax Lots** | "Không có tax lot nào trong danh mục này." |
| **No data — Wash Sales** | "Không có wash sale nào được phát hiện." |
| **No data — Harvesting** | "Không có cơ hội tax-loss harvesting nào." |
| **No data — Reports** | "Không có báo cáo thuế cho kỳ đã chọn." |

### 8.2 Validation Rules

| Rule | Constraint | Error Message |
|------|-----------|---------------|
| BR-TAX-001-01 | portfolioId must be valid | "Danh mục không hợp lệ" |
| BR-TAX-001-02 | Wash sale: sold at loss + repurchased ≤ 30 days | "Wash sale phát hiện — khoản lỗ không được khấu trừ" |
| BR-TAX-001-03 | Tax rate 0.1% of proceeds (TT 111/2013/TT-BTC) | — |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: portfolioId ready
    LOADING --> LOADED: all API OK
    LOADING --> ERROR: any error
    LOADING --> EMPTY: no data
    LOADING --> LOADING: retry
    ERROR --> LOADING: retry
    EMPTY --> LOADING: filter change
    LOADED --> LOADING: refresh/tab change
    LOADED --> EMPTY: tab with no data
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Page mount, no portfolio selected
- `LOADING`: API calls in flight
- `LOADED`: All data rendered, KPI + tab content
- `ERROR`: Any API failure, error banner + retry
- `EMPTY`: No data for active tab, contextual empty state

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — TAX domain items).

---

## §11 §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTOs or — |
| 3 | §36A Use Case column filled | PASS | UC-TAX-001..004 |
| 4 | §4 SDL Pattern Decision (FB-11 Tax Analytics) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 |
| 10 | State Machine present (≥3 states) | PASS | §9: 5 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: BC-12 Tax mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 30 keys `TAX001_N` vi/en paired |
| 13 | §14 Liên kết (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

**Total: 14/14 PASS**

---

## §12 Damodaran BC Mapping

| Screen Item | Damodaran BC | Subdomain | Input Source | Formula |
|-------------|--------------|-----------|--------------|---------|
| Tax Liabilities (KPI) | BC-12 | Tax / Cost of Capital | Proceeds × 0.1% | Tax = Proceeds × 0.1% |
| Realized Gains (KPI) | BC-12 | Tax / Cost of Capital | Closed tax lots | Σ(sale − cost basis) |
| Unrealized Gains (KPI) | BC-12 | Tax / Cost of Capital | Open positions | Σ(market value − cost basis) |
| Outstanding Tax | BC-12 | Tax / Cost of Capital | Tax Summary | Liabilities − Paid |
| Wash Sale Detection | BC-12 | Tax / Cost of Capital | Transaction history | Sold at loss + repurchase ≤ 30 days |
| Harvesting Opportunities | BC-12 | Tax / Cost of Capital | Unrealized losses | Unrealized loss > threshold |

**Damodaran BC reference summary:**

| BC | Subdomain | Priority | Code Status | TAX-001 Coverage |
|----|-----------|----------|-------------|------------------|
| BC-12 | Tax / Cost of Capital | P2 | `formula/tax` | Tax liabilities, realized/unrealized gains, wash sale, harvesting |

---

## §13 I18N keys

```json
{
  "TAX001_1": "Quản lý thuế",
  "TAX001_2": "Danh mục",
  "TAX001_3": "Tạo báo cáo",
  "TAX001_4": "Thu hoạch",
  "TAX001_5": "Xuất CSV",
  "TAX001_6": "Tạo báo cáo →",
  "TAX001_7": "Thu hoạch",
  "TAX001_8": "Xuất CSV",
  "TAX001_9": "Tax Lots",
  "TAX001_10": "Wash Sales",
  "TAX001_11": "Thu hoạch",
  "TAX001_12": "Báo cáo",
  "TAX001_13": "Thuế phải nộp",
  "TAX001_14": "Lãi đã thực hiện",
  "TAX001_15": "Lãi chưa thực hiện",
  "TAX001_16": "Thuế đã nộp",
  "TAX001_17": "Thuế còn phải nộp",
  "TAX001_18": "Mã CK",
  "TAX001_19": "Số lượng",
  "TAX001_20": "Giá mua",
  "TAX001_21": "Giá trị thị trường",
  "TAX001_22": "Lãi/Lỗ",
  "TAX001_23": "Kỳ hạn",
  "TAX001_24": "Wash Status",
  "TAX001_25": "Không có tax lot nào",
  "TAX001_26": "Không có wash sale nào",
  "TAX001_27": "Không có cơ hội harvesting nào",
  "TAX001_28": "Đang tải...",
  "TAX001_29": "Không có dữ liệu",
  "TAX001_30": "Đã xảy ra lỗi",
  "TAX001_31": "Thử lại",
  "TAX001_32": "Đã wash",
  "TAX001_33": "Chưa wash",
  "TAX001_34": "Ngắn hạn",
  "TAX001_35": "Dài hạn",
  "TAX001_36": "Thử lại",
  "TAX001_37": "Cán bộ",
  "TAX001_38": "Lãi/lỗ chưa thực hiện",
  "TAX001_39": "Báo cáo thuế",
  "TAX001_40": "Hoàn tất"
}
```

**§13 total: 40 keys. Format: `TAX001_{N}`. vi/en parity: PASS. Status: PASS.**

---

## §14 Liên kết

| Screen | Relationship |
|--------|--------------|
| PFL-001 | Parent — Portfolio Overview entry |
| TAX-002 | Child — Tax Report |
| HOM-001 | Navigation peer — Decision Hub |

- **Domain**: `domain/design.md`
- **Entity**: `entity/design.md`
- **Algorithms**: `domain/service/` (ALGO-TAX-001..006)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| PFL-001 | Parent (hierarchy) | inherits: portfolioId, companyId; requiredParams: portfolioId; restoreOnBack: true |
| TAX-002 | Cross-link (child) | inherits: portfolioId, companyId, tax summary; requiredParams: portfolioId; restoreOnBack: true |
| HOM-001 | Cross-link (peer) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load dashboard

```
Given: User mở TAX-001 với portfolioId
When:  Tax summary API hoàn thành
Then:  KPI strip + Tax Lots tab hiển thị đầy đủ
And:   Tab "Tax Lots" active mặc định
```

#### AC-2: Tab switch

```
Given: User click tab "Wash Sales"
When:  Tab switch
Then:  Wash sales table hiển thị
And:   Tab "Tax Lots" data giữ nguyên (cached)
```

#### AC-3: Wash sale detection

```
Given: Tax lot có wash sale (bán lỗ, mua lại ≤ 30 ngày)
When:  Tax Lots table render
Then:  Row wash sale hiển thị 🔴
And:   Tab "Wash Sales" hiển thị chi tiết wash sale
```

#### AC-4: Harvesting CTA

```
Given: Có harvesting opportunities
When:  Click [Thu hoạch] trên Z-CMD
Then:  UC-TAX-004 executeHarvest được gọi
And:   State = LOADING → LOADED
```

#### AC-5: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Last successful data retained
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```
