# FINANCIAL PATTERN CATALOG — PHASE B

> Domain-driven financial UI patterns extending SDL (Screen Design Language).
> Tier 1 = SDL foundation · Tier 2 = Layout primitives · Tier 3 = Business patterns
> Every pattern traces to domain concepts, screen items, and SDL rules.

---

## TIER 1 — SDL FOUNDATION (Reference)

| Component | Definition |
|-----------|------------|
| Zones | Z-CMD (command top), Z-SUB (subject/filter), Z-WORK (work center), Z-AUX (auxiliary), Z-DLG-BODY/CMD |
| Glyphs | [PRI] Primary · [DES] Destructive · [SEC] Secondary · [NEW] New · [NAV] Nav · [RUN] Run · ☐ □ ○ [▼__] [⟷] |
| Patterns | SDL-A Master List · SDL-B Filter+MultiResult · SDL-C ConditionEditor · SDL-D SubjectPicker+Form · SDL-E BatchGrid · SDL-F SelectionDialog · SDL-G SettingDialog · SDL-H Sidebar(exception) · SDL-I ThinHost/Message |
| Rules | R01–R47 (authority, zones, control semantics, button priority, enablement, validation, event chain, DDD layers) |
| Decision Tree | Task → SDL Pattern → Wireframe → Slot Sheet → Binding Sheet → Exceptions → Review |

---

## TIER 2 — LAYOUT PRIMITIVES (Reusable Blocks with Contracts)

Each primitive defines: purpose, zone placement, glyphs, required fields, enable rules, binding target.

### FP-01 — KPI Strip (Z-SUB)

**Purpose:** Display 3–6 headline financial metrics at subject level (NAV, P&L, count, status).
**Zone:** Z-SUB (below Z-CMD, above Z-WORK).
**Glyphs:** [Label] [Value] [Delta±] [Status badge?]

```
┌─ Z-SUB ─────────────────────────────────────────────────────────────────┐
│ KPI: [Tổng NAV: 19.122 Ty] [Tổng P&L: +1.687 Ty] [Số danh mục: 3]      │
│ KPI: [Lệnh chờ: 5] [Drift: +3.2%] [Tải bản tin: 2]                      │
└─────────────────────────────────────────────────────────────────────────┘
```

**Contract:**
| Field | Semantic | Width | Format | Color Rule |
|-------|----------|-------|--------|------------|
| label | KPI name | 95–120px | text | — |
| value | monetary/count/percent | auto | money or number | green if + / red if − |
| delta | change vs period | auto | % or abs | green if favorable / red if unfavorable |
| badge | status (OK/WARN/ERR) | 60px | pill | green/amber/red |

**Enable:** Always visible when data loaded. Skeletons during LOADING.
**Binding:** DISPLAY only → Domain VO (PortfolioDTO, PositionDTO, etc.) → no event.

**Screens:** PFL-001, PFL-002a, ACC-001, SEC-002a, TAX-001, CFN-001~004, CAS-001, DAT-001~003

---

### FP-02 — Financial Data Table (Z-WORK)

**Purpose:** Display rows of financial entities with money formatting, status color coding, and selection.
**Zone:** Z-WORK (center).
**Glyphs:** TABLE · ☐ (multi-select) · ○ (single-select) · [▼__] filter chip · [RUN]

```
┌─ Z-WORK ─────────────────────────────────────────────────────────────────┐
│ ┌─ TABLE ────────────────────────────────────────────────────────────┐   │
│ │ ☐ │ Symbol │ Name      │ Qty   │ AvgCost │ Market   │ Unrealized   │   │
│ │   │        │           │       │         │ Value    │ Gain         │   │
│ │───┼────────┼───────────┼───────┼─────────┼──────────┼──────────────┤   │
│ │ ☑ │ VNM    │ Vingroup  │ 1000  │ 75.000  │ 85.000   │ +10.000 🟢   │   │
│ │ ☐ │ FPT    │ FPT Corp  │  500  │ 90.000  │ 78.000   │ −6.000 🔴    │   │
│ │   │ ...                                                       [▶▶]   │   │
│ └──────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Contract:**
| Column Type | Control | Width | Format | Color |
|-------------|---------|-------|--------|-------|
| Symbol/Code | text | 60–80px | uppercase | neutral |
| Name | text | 120–200px | — | neutral |
| Quantity | number | 80px | #,### | neutral |
| Money | number | 120px | #,###.## | green if + / red if − |
| Percent | number | 80px | +#.#% / −#.#% | green if + / red if − |
| Status | badge/pill | 60px | — | green/amber/red/gray |
| Date | date | 100px | dd/MM/yyyy | neutral |

**Selection rule:** Single → load detail (SDL-A). Multi ☐ → batch action [PRI] enabled when count ≥ 1 (R30).
**Empty state:** Show empty illustration + [NEW] or [RUN] CTA.
**Binding:** TABLE select → FindById/FindByCriteria → Domain → load form/detail.

**Screens:** PFL-001, PFL-002c, PFL-002d, SEC-001, ORD-001, ACC-001, ACC-005, APA-001, APA-003, CFN-001~004, CAS-002, DAT-001~003, TAX-001, TSX-001/002, TSX-102

---

### FP-03 — Metric Card Grid (Z-WORK)

**Purpose:** Dashboard-style cards showing financial metrics with sparkline or comparison.
**Zone:** Z-WORK (analytics/dashboard screens).
**Glyphs:** CARD · [Value] [Label] [Delta] [Sparkline?]

```
┌─ CARD ─────────────────────────┐
│ Total Return          +18.5%   │
│  YTD +8.2% · 1Y +15.3%         │
│ ───────────────────────────── │
│  [sparkline chart]             │
└────────────────────────────────┘
```

**Contract:**
| Element | Purpose | Format |
|---------|---------|--------|
| Title | Metric name | text |
| Value | Primary number | money/number/percent |
| Delta | Change vs benchmark | +x.x% / −x.x% (color-coded) |
| Sparkline | Trend visualization | inline SVG/chart |
| Subtitle | Context (period, benchmark) | small text |

**Screens:** PFL-002a (overview tab), ANL-001, TAX-001, TSX-001

---

### FP-04 — Financial Chart Container (Z-WORK)

**Purpose:** Line/bar/area chart for financial time series with normalized axes, tooltip, benchmark overlay.
**Zone:** Z-WORK (analytics tab panels).
**Glyphs:** CHART · [Tooltip] [Legend] [Range selector?]

```
┌─ CHART ────────────────────────────────────────────────────────────────┐
│ Portfolio value (blue solid) vs VN-Index (gray dashed), base=100       │
│ X: Date range · Y: Normalized value                                    │
│ Tooltip: Date │ Portfolio │ Benchmark │ Alpha                          │
└─────────────────────────────────────────────────────────────────────────┘
```

**Contract:**
| Element | Purpose |
|---------|---------|
| Title | Chart subject + benchmark |
| X-axis | Date/time (period spine) |
| Y-axis | Normalized value or currency |
| Series | Line/area/bar with color |
| Tooltip | Date · Value(s) · Delta · Benchmark |
| Legend | Series names + colors |
| Range selector | Period chips (1M, 3M, 6M, 1Y, YTD, All) |

**Screens:** PFL-002a (overview), ANL-001, TSX-001, SEC-002b (price chart), CFN-003 (DCF sensitivity), CAS-002 (forecast variance)

---

### FP-05 — Filter Toolbar (Z-AUX / Z-SUB)

**Purpose:** Search/filter controls for financial data queries.
**Zone:** Z-AUX (inside Z-WORK) or Z-SUB (subject selection).
**Glyphs:** [__] text · [▼__] select · [RUN] execute · [SEC] reset/export

```
┌─ Z-AUX ─────────────────────────────────────────────────────────────────┐
│ [Tìm kiếm____________] [Trạng thái ▼__] [Tiền tệ ▼__] [Làm mới] [RUN] │
└─────────────────────────────────────────────────────────────────────────┘
```

**Contract:**
| Control | Data Semantic | Rule |
|---------|--------------|------|
| [__] text | Free text search | R11 |
| [▼__] select | Closed catalog (status, currency) | R13 |
| «Picker» | Large entity set (security, account) | R14 |
| [RUN] | Execute query | S1/S3 — Filter → Run → Result |

**Rule:** Search NOT on Z-CMD (R27). Search runs → result context shown (R28).
**Screens:** PFL-001, SEC-001, ORD-001, ACC-001, APA-001, CAS-002, CFN-001~004, DAT-001~003, TAX-001, TSX-001/002

---

### FP-06 — Action Bar (Z-CMD / Z-DLG-CMD)

**Purpose:** Screen-level or dialog-level command buttons.
**Zone:** Z-CMD (screen top) or Z-DLG-CMD (dialog bottom).
**Glyphs:** [PRI] [DES] [SEC] [NEW] [NAV]

```
Z-CMD:     [NAV ←] [NEW] [PRI] [DES?] [SEC Export]
Z-DLG-CMD: [PRI Save] [Cancel]     ← PRI trước Cancel (R25)
```

**Contract:**
| Button | Rule | Enable When |
|--------|------|-------------|
| [PRI] | Primary task action | R36: errors.isEmpty + valid + selection exists |
| [DES] | Destructive action | R37: selected + authorized; gate + confirm (R26) |
| [SEC] | Secondary (export/copy) | Always when context valid |
| [NEW] | Create mode | R22 — unlock identity fields |
| [NAV] | True navigation | R23 — not tab-imitation |

**Screens:** All 75 screens

---

### FP-07 — Context Bar / Breadcrumb (Z-CMD left)

**Purpose:** Show navigation context and subject identity.
**Zone:** Z-CMD left side, below main header.
**Glyphs:** [NAV] → Subject path

```
[← Danh mục]  Danh mục "ABC" > Chi tiết > Vị thế
```

**Contract:**
| Element | Purpose |
|---------|---------|
| [NAV] | Back to parent screen |
| Subject name | Current entity name |
| Path | Hierarchy breadcrumb (screen > tab > section) |

**Screens:** PFL-002a, SEC-002a, ORD-002a, CFN-101/102, CAS-101/102, SET-001, SYS-101~107

---

### FP-08 — Tab Panel Set (Z-WORK)

**Purpose:** Multiple facets of same subject (overview, positions, transactions, allocation, performance).
**Zone:** Z-WORK (center, below Z-SUB KPI).
**Glyphs:** {Tabs} · tab labels · [Xem tất cả →]

```
┌─ {Tabs} ─────────────────────────────────────────────────────────────────┐
│ [Tổng quan ●] [Vị thế] [Giao dịch] [Phân bổ] [Hiệu suất]                  │
│                                                                          │
│  (tab panel content)                                                     │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Contract:**
| Element | Rule |
|---------|------|
| Active tab | Highlighted, content shown |
| Inactive tab | Clickable, switch context |
| Tab count | 3–7 tabs max |
| Tab label | Semantic (not "Tab 1") |

**Rule:** Tabs = multiple contexts of SAME subject (R08). Not navigation between different tasks (R23).
**Screens:** PFL-002a (5 tabs), SEC-002a (4 tabs), ORD-002a (2 tabs), ACC-002a, ANL-001, TAX-001, TSX-001, SET-001

---

### FP-09 — Modal Form (Z-DLG-BODY / Z-DLG-CMD)

**Purpose:** Small focused task — create/edit setting, confirm action, select value.
**Zone:** Z-DLG-BODY (fields) + Z-DLG-CMD ([PRI] [Cancel]).
**Glyphs:** Label + Control rows · [PRI Save] [Cancel]

```
┌─ Z-DLG-BODY ─────────────────────────────────────────────────────────────┐
│ Label*  [__]                                                             │
│ Label*  [▼____]                                                          │
│ Label   [........]                                                       │
│ ☐ Flag  ☐ Flag                                                           │
├─ Z-DLG-CMD ──────────────────────────────────────────────────────────────┤
│ [PRI Save]  [Cancel]                                                     │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Contract:**
| Type | SDL Pattern | Use Case |
|------|-------------|----------|
| Setting dialog | SDL-G | Edit portfolio name, currency, status |
| Selection dialog | SDL-F | Pick security from list |
| Confirm dialog | SDL-I-CONFIRM | Delete position, close order |

**Rule:** Dialog for small focused task only. Not for deep CRUD (R33–R35).
**Screens:** PFL-002b (create portfolio), PFL-002c/d (add/close position modal), ORD-002b (create order), ACC-002b/c (deposit/withdraw), ACC-003 (export)

---

### FP-10 — Empty / Loading / Error State (Z-WORK)

**Purpose:** Feedback states when data not available.
**Zone:** Z-WORK center.
**Glyphs:** Illustration · Message · [Retry] / [NEW] CTA

```
┌─ Z-WORK ─────────────────────────────────────────────────────────────────┐
│                                                                          │
│   📭  Không có vị thế nào                                                │
│                                                                          │
│   [Tạo vị thế đầu tiên]                                                   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Contract:**
| State | Visual | CTA |
|-------|--------|-----|
| LOADING | Skeleton/table placeholder | — |
| EMPTY | Illustration + message | [NEW] or [RUN] |
| ERROR | Error icon + message | [Retry] |
| SUCCESS | Toast or inline message | — |

**Screens:** All tables and detail screens

---

## TIER 3 — BUSINESS PATTERNS (Financial Domain Compositions)

Each business pattern = specific composition of Tier 2 primitives + SDL pattern, mapped to financial domain concepts.

---

### FB-01 — Portfolio Overview Pattern (extends SDL-A/T1)

**Domain:** PFL · BC-14 (Portfolio NAV/Cost Basis) · Bounded Context: Portfolio Management
**Screens:** PFL-001

**Task:** View all portfolios with aggregate KPIs, select one for detail.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-CMD | [NAV] Title [NEW Tạo danh mục] [SEC Xuất Excel] | FP-06 |
| Z-SUB | KPI strip: Total NAV, Total P&L, Count, Pending orders | FP-01 |
| Z-AUX | [Tìm kiếm] [Trạng thái ▼] [Tiền tệ ▼] [Làm mới] | FP-05 |
| Z-WORK | Portfolio table + pagination | FP-02 |

**ASCII Wireframe:**
```
FULL SCREEN (SDL-A / T1 / D1)
┌─ Z-CMD ─────────────────────────────────────────────────────────────────┐
│ [← Trang chủ] "Danh mục đầu tư"   [+ Tạo mới] [Xuất Excel]           │
├─ Z-SUB ─────────────────────────────────────────────────────────────────┤
│ KPI: [Tổng NAV: 19.122 Ty] [Tổng P&L: +1.687 Ty] [Số danh mục: 3]     │
│ KPI: [Lệnh chờ: 5]                                                    │
├─ Z-AUX ─────────────────────────────────────────────────────────────────┤
│ [Tìm kiếm________] [Trạng thái ▼__] [Tiền tệ ▼__] [Làm mới]           │
├─ Z-WORK ─────────────────────────────────────────────────────────────────┤
│ ┌─ PORTFOLIOS TABLE ──────────────────────────────────────────────┐   │
│ │ ○ │ Tên          │ NAV         │ Lãi/Lỗ    │ %   │ Lệnh │ Phân bổ │   │
│ │───┼──────────────┼─────────────┼────────────┼──────┼──────┼─────────│   │
│ │ ● │ Danh mục A   │  10.234 Ty  │ +1.823 Ty  │+18.5%│   3  │  52.3%  │   │
│ │ ○ │ Danh mục B   │   5.678 Ty  │  -456 Ty   │ -7.9%│   1  │  38.2% 🔴│   │
│ │ ○ │ Danh mục C   │   3.210 Ty  │  +320 Ty   │+10.1%│   0  │  45.0%  │   │
│ │                                                       [◀▶]        │   │
│ └──────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Slot Sheet:**
| Slot | Zone | Glyph | Required | Width | Enable Rule |
|------|------|-------|----------|-------|-------------|
| List | Z-WORK | (List) | — | — | LOADED |
| Row select | Z-WORK | ○ | — | — | Always |
| [NEW] | Z-CMD | [NEW] | — | — | LOADED |
| [PRI] | Z-CMD | [PRI] | — | — | N/A (no save on list) |
| [DES] | Z-CMD | [DES] | — | — | selected + authorized |
| [SEC Export] | Z-CMD | [SEC] | — | — | LOADED |
| KPI items | Z-SUB | [Label][Value] | Y | auto | LOADED |
| Search | Z-AUX | [__] | N | MEDIUM | Always |
| Status filter | Z-AUX | [▼__] | N | SHORT | Always |

**Binding Sheet:**
| Slot | Event | App | Domain | Next UI State | Message |
|------|-------|-----|--------|---------------|---------|
| Row select | select | GetPortfolio | Portfolio AR | Navigate to PFL-002a | — |
| [NEW] click | click | — | — | Open PFL-002b modal | — |
| [DES] click | confirm | DeletePortfolio | Portfolio.remove | Refresh list | Success/Error |
| [SEC Export] | click | ExportPortfolios | — | File download | Success |

**Business Rules:** BR-PFL001-01 (drift < 40% shows 🔴), BR-PFL001-02 (negative P&L red)

---

### FB-02 — Portfolio Master-Detail Pattern (extends SDL-A/T2)

**Domain:** PFL · BC-14/BC-15 · Bounded Context: Portfolio Management
**Screens:** PFL-002a

**Task:** View single portfolio detail — KPIs, positions, transactions, allocation, performance.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-CMD | [NAV ←] Title [PRI Sửa] [DES Xóa] [SEC Xuất] | FP-06 + FP-07 |
| Z-SUB | KPI strip: NAV, P&L, Return %, Position count, Cash balance | FP-01 |
| Z-WORK | Tab bar + tab panels | FP-08 |
| Tab: Overview | Metric cards + line chart + recent activity | FP-03 + FP-04 + FP-02 |
| Tab: Positions | Position table + [Thêm position] [Đóng position] | FP-02 |
| Tab: Transactions | Transaction table + filter | FP-02 |
| Tab: Allocation | Allocation chart + table | FP-04 + FP-02 |
| Tab: Performance | Performance metrics table | FP-02 |

**Screens:** PFL-002a

**Key interactions:**
- Click position row → navigate to SEC-002a (security detail)
- [Thêm position] → open PFL-002c modal (add position)
- [Đóng position] → open PFL-002d modal (close position) — gated on selected position
- Tab switch → restore scroll position + filters (context contract)

---

### FB-03 — Position/Holdings Analysis Pattern (extends SDL-A/T2 tab)

**Domain:** PFL · BC-14 · Sub-domain: Position Analysis
**Screens:** PFL-002c (positions tab within PFL-002a)

**Task:** Analyze portfolio positions — market value, unrealized gain/loss, allocation %.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-WORK | Position table + summary bar + [Thêm] [Đóng] | FP-02 + FP-06 |
| Summary bar | Total market value, total cost, total gain, cash | FP-01 (compact) |

**Table Columns:** Symbol, Name, Quantity, AvgCost, CostBasis, CurrentPrice, MarketValue, UnrealizedGain, UnrealizedGain%, Allocation%

**Color coding:** UnrealizedGain 🟢 positive / 🔴 negative. Allocation < 40% 🔴 (drift alert).

**Actions:** [Thêm position] → modal create. [Đóng position] → modal close (gated on selection).

---

### FB-04 — Transaction Entry Pattern (extends SDL-G / SDL-D)

**Domain:** PFL/ORD/ACC · BC-14 (cost basis), BC-15 (performance) · Sub-domain: Transaction Management
**Screens:** PFL-002b/c/d, ORD-002b, ACC-002b/c

**Task:** Enter buy/sell/deposit/withdraw transaction with validation.

**Zone Allocation (Modal):**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-DLG-BODY | Form fields: Security/Account, Type, Qty, Price, Date, Fees, Notes | FP-09 |
| Z-DLG-CMD | [PRI Lưu] [Hủy] | FP-06 |

**Form Fields:**
| Field | Semantic | Control | Rule | Required |
|-------|----------|---------|------|----------|
| Security/Account | Entity reference | «Picker» (large set) | R14 | Y |
| Type | BUY/SELL/DEP/WD | ○ Radio (exclusive) | R16 | Y |
| Quantity | Number | [__] input | R11 | Y |
| Price | Money | [__] input | R11 | Y |
| Fees | Money | [__] input | R11 | N |
| Date | Date | date control | — | Y |
| Notes | Memo | [........] textarea | R12 | N |

**Validation:**
- UI: required, format, positive qty/price
- Domain: quantity ≤ holding (for SELL), cash sufficient (for BUY), trade date valid

**Enable:** [PRI Lưu] enabled when errors.isEmpty (R36).

---

### FB-05 — Security Detail Pattern (extends SDL-A/T2)

**Domain:** SEC · BC-6 (Security Master) · Bounded Context: Securities
**Screens:** SEC-002a

**Task:** View security detail — market data, valuation, statistics, corporate actions.

**Tabs:** Overview, Price Chart, Statistics, Corporate Actions, Valuation

**Overview:** Current price, change, bid/ask, volume, market cap, sector, exchange.
**Price Chart:** Line chart with benchmark (FP-04).
**Statistics:** P/E, P/B, dividend yield, 52-week range, beta.
**Corporate Actions:** Dividends, splits, mergers table.
**Valuation:** DCF summary, intrinsic value, margin of safety.

---

### FB-06 — Order Management Pattern (extends SDL-A/T1 + SDL-A/T2 + SDL-G)

**Domain:** ORD · Bounded Context: Order Management
**Screens:** ORD-001 (list), ORD-002a (detail), ORD-002b (create)

**Task:** View order list, order detail with fills, create new order.

**ORD-001 (List):** Order table with status filter (Pending, Filled, Cancelled, Rejected).
**ORD-002a (Detail):** Order header + fills table + status timeline.
**ORD-002b (Create):** FB-04 Transaction Entry Pattern.

**Status badges:** Pending 🟡, Filled 🟢, Cancelled ⚪, Rejected 🔴.

---

### FB-07 — Financial Statement Pattern (extends SDL-A/T1)

**Domain:** ACC/CAS · Bounded Context: Cash Management / Financial Reporting
**Screens:** ACC-001 (Cash Flow Statement)

**Task:** View cash flow statement with period comparison, allocation, trend.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-CMD | [NAV] Title [SEC Export] | FP-06 |
| Z-SUB | KPI: Operating CF, Investing CF, Financing CF, Net CF | FP-01 |
| Z-AUX | [Period ▼] [Currency ▼] [RUN] | FP-05 |
| Z-WORK | Statement table (line items × periods) + trend chart | FP-02 + FP-04 |

**Table structure:** Line items as rows, periods as columns. Subtotals and totals with drill-down.

---

### FB-08 — Cash Forecasting Pattern (extends SDL-B/T2)

**Domain:** CAS · Bounded Context: Cash Forecasting
**Screens:** CAS-002

**Task:** 13-week cash forecast with scenario comparison and variance analysis.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-CMD | [PRI Tính toán] [SEC Xuất Excel] | FP-06 |
| Z-SUB | KPI: Beginning cash, Ending cash, Min cash, Variance | FP-01 |
| Z-AUX | [Scenario ▼] [Period ▼] [RUN Tính toán] | FP-05 |
| Z-WORK | Forecast matrix (weeks × scenarios) + variance chart | FP-02 + FP-04 |

**Matrix:** Rows = cash flow categories, Columns = weeks (1-13), Cells = amounts with color coding (surplus 🟢 / deficit 🔴).

---

### FB-09 — Valuation Workbench Pattern (extends SDL-B/T2 + SDL-D)

**Domain:** CFN/ANL · BC-15 (Performance), Damodaran valuation models
**Screens:** CFN-003 (DCF), CFN-004 (WACC), ANL-002 (Rebalance)

**Task:** Define assumptions → run calculation → view sensitivity → confirm result.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-CMD | [PRI Tính toán] [SEC Lưu assumptions] [SEC Export] | FP-06 |
| Z-SUB | [Target ▼] [Period ▼] | FP-05 |
| Z-WORK | Left: Assumption editor (discount rate, growth, terminal) | SDL-D form |
| Z-WORK | Right: Results (intrinsic value, sensitivity table, chart) | FP-02 + FP-04 |
| Z-AUX | [RUN Tính toán] | FP-05 |

**Flow:** Edit assumptions → [RUN] → results update → [PRI Lưu] → confirm.

---

### FB-10 — DuPont Analysis Pattern (extends SDL-B/T2)

**Domain:** CFN · Bounded Context: Financial Statement Analysis
**Screens:** CFN-001

**Task:** Decompose ROE into profit margin, asset turnover, equity multiplier.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-CMD | [SEC Export] | FP-06 |
| Z-SUB | KPI: ROE, ROA, Net Margin, Asset Turnover, Equity Multiplier | FP-01 |
| Z-AUX | [Company ▼] [Period ▼] [RUN] | FP-05 |
| Z-WORK | DuPont tree diagram + ratio table + trend chart | FP-02 + FP-04 |

**Tree:** ROE → Net Margin × Asset Turnover × Equity Multiplier, each expandable for detail.

---

### FB-11 — Tax Analytics Pattern (extends PATTERN-004 / SDL-A/T2)

**Domain:** TAX · Bounded Context: Tax Management
**Screens:** TAX-001 (dashboard), TAX-002 (report)

**Task:** Manage tax lots, wash sales, tax-loss harvesting, generate tax reports.

**Tabs:** Tax Lots, Wash Sales, Harvesting Opportunities, Tax Report.

**Tax Lots table:** Security, Acquisition date, Cost basis, Quantity, Gain/loss status, Holding period (short/long).
**Harvesting:** Candidates with unrealized losses, wash sale detection, recommended actions.

---

### FB-12 — Multi-Period Matrix Workspace (extends PATTERN-004)

**Domain:** TSX · Bounded Context: Treasury / Time Series Analysis
**Screens:** TSX-001

**Task:** Compare financial metrics across multiple periods in matrix + chart.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-CMD | [SEC Export] [SEC Save view] | FP-06 |
| Z-SUB | KPI: Selected period values, variance vs prior | FP-01 |
| Z-AUX | [Metric ▼] [Period spine ▼] [Currency ▼] [RUN] | FP-05 |
| Z-WORK | Matrix (metrics × periods) + line chart + heatmap | FP-02 + FP-04 |

**Matrix:** Rows = metrics (revenue, expense, profit, etc.), Columns = periods (months/quarters). Cells color-coded by variance.

**Tabs:** Multi-Currency, Export (within TSX-001b/c).

---

### FB-13 — Data Quality Console Pattern (extends SDL-B/T2)

**Domain:** DAT · Bounded Context: Data Management
**Screens:** DAT-002

**Task:** Monitor data quality — coverage, freshness, validation results.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-CMD | [PRI Chạy validation] [SEC Xuất báo cáo] | FP-06 |
| Z-SUB | KPI: Overall quality score, Records checked, Errors found, Freshness | FP-01 |
| Z-AUX | [Dataset ▼] [Rule ▼] [Date range ▼] [RUN] | FP-05 |
| Z-WORK | Quality issue table (severity, dataset, rule, count, status) | FP-02 |

**Severity:** Critical 🔴 / Warning 🟡 / Info 🟢.

---

### FB-14 — Formula Workbench Pattern (extends SDL-A/T2 + SDL-D)

**Domain:** FRM · Bounded Context: Formula Registry
**Screens:** FRM-001 (library), FRM-002 (detail), FRM-101 (builder), FRM-102 (test)

**Task:** Browse formula library, edit formula, test with sample data.

**FRM-001 (Library):** Formula table (name, category, description, last modified).
**FRM-002 (Detail):** Formula definition, parameters, return type, usage examples.
**FRM-101 (Builder):** Formula editor with syntax highlighting, parameter definitions.
**FRM-102 (Test):** Test input → run → expected vs actual output.

---

### FB-15 — Configuration Workspace Pattern (extends SDL-A/T2)

**Domain:** SET/SYS/APA/CFN/CAS · Bounded Context: System Configuration
**Screens:** SET-001~004, SYS-101~107, APA-101/102, CFN-101/102, CAS-101/102

**Task:** Configure system settings organized by category.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-CMD | [PRI Lưu tất cả] [SEC Đặt lại] | FP-06 |
| Z-WORK | Category tabs (General, Security, Integration, etc.) + field forms | FP-08 + SDL-A/T2 |

**Fields:** Grouped by section, each with label + control + help text. [PRI Lưu] saves all changes on current tab.

---

### FB-16 — Analytical Workspace Pattern (extends PATTERN-004)

**Domain:** ANL · Bounded Context: Analytics
**Screens:** ANL-001

**Task:** Multi-facet portfolio analysis — performance, allocation, risk, rebalance.

**Tabs:** Performance, Allocation, Risk, Rebalance.

**Performance:** Return metrics (XIRR, CAGR, Sharpe, Alpha, Beta), benchmark comparison chart.
**Allocation:** Asset allocation pie/bar chart, sector breakdown, geographic breakdown.
**Risk:** VaR, max drawdown, volatility, correlation matrix.
**Rebalance:** Drift analysis, target vs actual, rebalance trades (FB-09 Valuation Workbench).

---

### FB-17 — Decision Dashboard Pattern (extends SDL-A/T1)

**Domain:** HOM · Bounded Context: Decision Hub
**Screens:** HOM-001

**Task:** Executive decision hub — quick navigation to key domains, critical alerts.

**Zone Allocation:**
| Zone | Content | Primitive |
|------|---------|-----------|
| Z-CMD | [NAV] Title [User profile] [Notifications] | FP-06 + FP-07 |
| Z-SUB | KPI: Total portfolio NAV, Today's P&L, Alerts count, Pending orders | FP-01 |
| Z-WORK | Quick access cards (Portfolio, Securities, Orders, Analytics, Cash) + Alert list | FP-03 + FP-02 |

**Quick access:** Each card = navigation to domain entry screen. Alert list = critical items requiring attention.

---

## PATTERN-TO-SCREEN MAPPING MATRIX

| Business Pattern | SDL Pattern | Screens | Domain |
|-----------------|-------------|---------|--------|
| FB-01 Portfolio Overview | SDL-A/T1 | PFL-001 | PFL |
| FB-02 Portfolio Master-Detail | SDL-A/T2 | PFL-002a | PFL |
| FB-03 Position/Holdings Analysis | SDL-A/T2 (tab) | PFL-002c | PFL |
| FB-04 Transaction Entry | SDL-G/SDL-D | PFL-002b/c/d, ORD-002b, ACC-002b/c | PFL/ORD/ACC |
| FB-05 Security Detail | SDL-A/T2 | SEC-002a | SEC |
| FB-06 Order Management | SDL-A/T1+T2+G | ORD-001, ORD-002a/b | ORD |
| FB-07 Financial Statement | SDL-A/T1 | ACC-001 | ACC |
| FB-08 Cash Forecasting | SDL-B/T2 | CAS-002 | CAS |
| FB-09 Valuation Workbench | SDL-B/T2 + SDL-D | CFN-003, CFN-004, ANL-002 | CFN/ANL |
| FB-10 DuPont Analysis | SDL-B/T2 | CFN-001 | CFN |
| FB-11 Tax Analytics | PATTERN-004 | TAX-001, TAX-002 | TAX |
| FB-12 Multi-Period Matrix | PATTERN-004 | TSX-001 | TSX |
| FB-13 Data Quality Console | SDL-B/T2 | DAT-002 | DAT |
| FB-14 Formula Workbench | SDL-A/T2 + SDL-D | FRM-001~102 | FRM |
| FB-15 Configuration Workspace | SDL-A/T2 | SET/SYS/APA/CFN/CAS configs | All config |
| FB-16 Analytical Workspace | PATTERN-004 | ANL-001 | ANL |
| FB-17 Decision Dashboard | SDL-A/T1 | HOM-001 | HOM |

---

## GAPS TO ADDRESS IN PHASE C (SPEC Redesign)

| Screen | Current Pattern | Issue | Recommended Pattern |
|--------|----------------|-------|---------------------|
| PFL-001 | SDL-A/T1 | Functions as dashboard, not just list | FB-01 Portfolio Overview |
| ANL-001 | PATTERN-004 | Mixed performance/allocation/risk in tabs | FB-16 Analytical Workspace (specialized tabs) |
| CFN-001~004 | SDL-B/T2 | All same pattern but different domain semantics | FB-09/10 (distinct valuation/statement patterns) |
| ACC-001 | SDL-A/T1 | Financial statement, not master list | FB-07 Financial Statement |
| SEC-002a | SDL-A/T2 | Mixed content in tabs without hierarchy | FB-05 Security Detail |
| TSX-001 | PATTERN-004 | Matrix workspace, not dashboard | FB-12 Multi-Period Matrix |

---

*End of Financial Pattern Catalog — Ready for Phase C SPEC Redesign*