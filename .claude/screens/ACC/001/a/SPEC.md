# ACC-001 — Chi tiết Dòng tiền & Thanh khoản (Cash Flow Statement)

|                     |                                          |
|---------------------|------------------------------------------|
| **Loại**            | A (Main analysis screen)                 |
| **Phân hệ**         | ACC                                      |
| **Menu**            | Phân tích Dòng tiền                      |
| **Priority**        | P1 (drill-down from HOM-001)             |
| **Độ chín**         | A                                        |
| **Screen Type**     | S2 — Analysis (Financial Statement)      |
| **Pattern**         | SDL-A / T1 · FB-07 Financial Statement   |
| **Bounded Context** | Cash Flow & Liquidity Management         |

---

## §1 Mục đích

Hiển thị chi tiết các giao dịch dòng tiền (inflow/outflow) của công ty trong khoảng thời gian đã chọn, kèm biểu đồ xu hướng lũy kế và dòng vốn an toàn. Màn hình này là **drill-down** từ HOM-001 (Trung tâm Ra quyết định Tài chính) khi người dùng:
- Click vào alert "Thiếu hụt thanh khoản" → tự động scroll đến ngày vi phạm
- Click vào CTA "Xem chi tiết dòng tiền" → tải đầy đủ danh sách
- Click vào tab "Dòng tiền" trên HOME → mở màn hình với kỳ hiện tại

Mục tiêu: Cho phép nhà phân tích tài chính và quản lý tiền mặt **phân tích nguyên nhân thiếu hụt**, **theo dõi xu hướng lũy kế**, **xuất báo cáo** để trình bộ quyết định.

---

## §2 User story

> Là **nhà phân tích tài chính (KTT)**, tôi muốn **xem dòng tiền chi tiết theo ngày/tháng với khả năng lọc theo danh mục/loại/trạng thái**, để **phân tích nguyên nhân thiếu hụt thanh khoản** và **đề xuất giải pháp điều chỉnh**.

> Là **quản lý tài chính (CFO)**, tôi muốn **xem KPI tổng quan (tiền vào/ra/cân đối/ngưỡng an toàn) và biểu đồ xu hướng**, để **đánh giá vị thế thanh khoản nhanh chóng** và **xuất báo cáo trình(board)**.

> Là **giám đốc (GD)**, tôi muốn **xem trạng thái vi phạm ngưỡng (breach) được highlight rõ ràng**, để **biết ngay khi nào cần can thiệp**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Analyst` / `CFO` / `FinanceManager`
- Hệ thống đã tải dữ liệu kỳ hiện tại (Q3 2026)
- Dữ liệu dòng tiền đã được chứng thực (cert status = `certified` hoặc `stamped`)

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: HOM-001 (entry point) |
| **Điều hướng (Navigation)** | Entry points: HOM-001 alert click, HOM-001 CTA click, HOM-001 tab click, direct URL |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, certification status, breach context<br>`requiredParams`: `periodId` (ReportingPeriod.id), `accountId`<br>`restoreOnBack`: true — khôi phục period, filters, tab, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| HOM-001 | Click vào alert "Thiếu hụt thanh khoản" trong panel bên phải | ACC-001 (scroll tới breach date) |
| HOM-001 | Click vào CTA "Xem chi tiết dòng tiền" | ACC-001 (đầy đủ danh sách) |
| HOM-001 | Click vào tab "Dòng tiền" | ACC-001 |
| ACC-001 | Click vào hàng giao dịch | ACC-002b (Chi tiết giao dịch modal) |
| ACC-001 | Click "Xuất" | ACC-003 (Export modal) |
| ACC-001 | Click "Điều chỉnh phân loại" | ACC-004 (Edit category modal) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-07 Financial Statement Pattern — xem `FINANCIAL_PATTERN_CATALOG.md`.

### 4.1 Pattern Decision

**Pattern:** SDL-A / T1 — Master-detail CRUD (List → Detail via tabs).
**Business Pattern:** FB-07 Financial Statement — KPI strip (inflow/outflow/net/safety threshold), filter bar (period/category/status/type/date range), statement table (movement rows × columns), category stacked bar chart, trend line chart with threshold line.
**Phù hợp vì:** Task là drill-down từ hub (HOM-001) vào danh sách giao dịch có thể lọc, phân trang, click xem chi tiết (modal), có 3 tab nội dung (Danh sách/Phân bổ/Xu hướng) — khớp SDL-A: Z-CMD top, Z-WORK center với tabs, Z-AUX filter bar trong work.
**FB-07 zone mapping:** Z-SUB KPI strip = statement header aggregates (inflow/outflow/net/safety threshold); Z-AUX filter bar = statement query parameters; Z-WORK tabs = statement views (list/allocation/trend).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top bar | [NAV Trang chủ] [PRI Xuất Excel] [SEC Làm mới] | FP-06 | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Tiền vào] [Tiền ra] [Cân đối] [Ngưỡng an toàn] + breach badge | FP-01 | R07, R08 |
| Z-AUX | Inside Z-WORK top | Filter bar: Period [Q3-2026 ▼] [←] [→] + [Danh mục ▼] [Trạng thái ▼] [Loại ▼] [Từ ngày] [Đến ngày] [Áp dụng] [Xóa] | FP-05 | R12, R27 |
| Z-WORK | Center | Tabs {Danh sách|Phân bổ|Xu hướng} + Tab content | FP-08 | R09 |
| Tab: Danh sách | Z-WORK panel | Movements table + pagination | FP-02 | — |
| Tab: Phân bổ | Z-WORK panel | Category stacked bar chart | FP-04 | — |
| Tab: Xu hướng | Z-WORK panel | Trend line chart + threshold line | FP-04 | — |

> **Rationale (SDL R05/R27):** Period selector và filter controls thuộc **Work/Aux** vì chúng phục vụ việc lọc dữ liệu trong Z-WORK (table/charts), không phải command-level action. Z-CMD chỉ chứa các hành động screen-level: điều hướng, xuất, làm mới.

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — Master-detail density | FB-07 Financial Statement)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Chi tiet tien te & thanh khoan"       [PRI Xuat Excel]  [SEC Lam moi] │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                    │
│ [Tien vao: 127.5 Ty] [Tien ra: 89.0 Ty] [Can doi: 38.5 Ty] [Nguong AT: 120 Ty] │
│ 🔴 Can doi < Nguong → red badge (BR-ACC-001-09)                              │
├─ Z-AUX ───────────────────────────────────────────────────────────────────────┤
│ Ky: [Q3-2026 ▼] [← Q2-2026] [Q4-2026 →]   Dan muc: [Tat ca ▼]   Trang thai: [Tat ca ▼]   Loai: [Tat ca ▼]   Tu ngay [____] Den ngay [____]  [Ap dung] [Xoa] │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Danh sach ●] | [Phan bo ○] | [Xu huong ○]                    ← tab strip      │
│                                                                              │
│ ┌─ TAB: DANH SACH (default) ────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ ┌─ MOVEMENTS TABLE (nts-t-grid, scroll ngang) ───────────────────────┐  │    │
│ │ │ Ngay    | Ma KT | Nhan VN        | Doi tuong       | Thu   | Chi  | So du | Trang thai   | Chung tu |    │    │
│ │ │─────────┼────────┼─────────────────┼─────────────────┼────────┼────────┼────────┼───────────────┼──────────│    │    │
│ │ │ 30/06/26│ 1121  │ Tien gui ngan hang │ NH Vietcombank│ +50.0M│      │+188.5M│ Da ghi nhan│ GD-001  │    │    │
│ │ │ 28/06/26│ 1121  │ Thanh toan KH    │ Cty TNHH ABC  │       │-10.0M │+138.5M│ Da ghi nhan│ GD-002  │    │    │
│ │ │ 25/06/26│ 1121  │ Chi tra nha cung │ NCC-X          │       │ -5.0M │+148.5M│ Cho duyet │  ⏳    │    │    │
│ │ │ 20/06/26│ 1121  │ Thu hoan BH      │ Bao hiem BHV  │+15.0M │       │+153.5M│ Da ghi nhan│ GD-003  │    │    │
│ │ └─────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │    │
│ │ 🔴 Chi ra = red (money out) · 🟢 Thu vao = green (money in)             │    │    │
│ │ ⏳ Cho duyet = pending approval (amber) · ✅ Da ghi nhan = posted          │    │    │
│ │ Click row → open GD-102 (ACC-002A) transaction detail modal                │    │    │
│ │ Sort by Ngay descending (newest first)                                     │    │    │
│ │ ┌─ PAGINATION ─────────────────────────────────────────────────────────┐  │ │
│ │ │ [◀ Trang 1 / 3 ▶]   Kich thuoc: [20 ▼]                                    │  │ │
│ │ └───────────────────────────────────────────────────────────────────────────┘  │ │
│ └──────────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: PHAN BO ───────────────────────────────────────────────────────┐    │
│ │ Stacked bar: thu vao / chi ra per category over time                       │    │
│ │ X-axis: months · Y-axis: Tỷ dong · Color: thu (green) / chi (red)       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: XU HUONG ───────────────────────────────────────────────────────┐    │
│ │ Line chart: so du over time + threshold line (Nguong an toan)              │    │
│ │ 🔴 below threshold → red zone                                               │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Chi ra (negative) → value red
- 🟢 Thu vao (positive) → value green
- ⏳ Cho duyet = PENDING_APPROVAL → amber row tint
- ✅ Da ghi nhan = POSTED → no tint
- 🔴 Can doi < Nguong an toan → red badge + 🔴 threshold line in chart
- Click row → open GD-102 (ACC-002A) transaction detail modal
- Sort by Ngay descending (newest first)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| headerTitle | Z-CMD | text | — | L | readonly |
| navHomeBtn | Z-CMD | [NAV] | ✓ | S | always |
| exportBtn | Z-CMD | [PRI] | ✓ | S | permission: View |
| refreshBtn | Z-CMD | [SEC] | ✓ | S | always |
| kpiInflow | Z-SUB | KPI card | ✓ | M | always |
| kpiOutflow | Z-SUB | KPI card | ✓ | M | always |
| kpiNetFlow | Z-SUB | KPI card | ✓ | M | always |
| kpiThreshold | Z-SUB | KPI card | ✓ | M | always |
| netFlowIndicator | Z-SUB | badge | ✓ | S | breachDate exists |
| tabs | Z-WORK | tab strip | ✓ | L | always |
| periodSelector | Z-AUX | [▼__] | ✓ | M | always |
| prevPeriodBtn | Z-AUX | [NAV] | — | S | has prev period |
| nextPeriodBtn | Z-AUX | [NAV] | — | S | has next period |
| categoryFilter | Z-AUX | [▼__] multi | ✓ | M | always |
| statusFilter | Z-AUX | [▼__] multi | ✓ | M | always |
| typeFilter | Z-AUX | [▼__] multi | ✓ | M | always |
| dateRange | Z-AUX | date picker | ✓ | M | always |
| filterApplyBtn | Z-AUX | [PRI] | ✓ | S | any filter dirty |
| filterClearBtn | Z-AUX | [SEC] | ✓ | S | any filter active |
| filterChips | Z-AUX | chips | — | M | status filter active |
| movementsTable | Z-WORK | table | ✓ | XL | LOADED state |
| colDate | Z-WORK | column | — | M | — |
| colReference | Z-WORK | column | — | M | — |
| colType | Z-WORK | column | — | M | — |
| colCategory | Z-WORK | column | — | M | — |
| colAmount | Z-WORK | column | — | M | — |
| colNetAmount | Z-WORK | column | — | M | — |
| colCumulative | Z-WORK | column | — | M | — |
| colStatus | Z-WORK | badge | — | S | — |
| colAction | Z-WORK | [SEC] | ✓ | S | permission: Edit |
| pagination | Z-WORK | pagination | ✓ | L | totalPages > 1 |
| pageSizeSelector | Z-WORK | [▼__] | ✓ | S | always |
| categoryChart | Z-WORK | chart | ✓ | XL | LOADED state |
| chartViewMode | Z-WORK | [▼__] | — | M | always |
| chartInflowOutflowToggle | Z-WORK | switch | — | S | always |
| trendChart | Z-WORK | chart | ✓ | XL | LOADED state |
| trendResetZoomBtn | Z-WORK | [SEC] | — | S | zoomed state |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| navHomeBtn | click | navigate | — | → HOM-001 | ACC001_26 |
| exportBtn | click | open modal | — | → ACC-003 | ACC001_4 |
| refreshBtn | click | re-fetch | GET /api/cashflow/statement | LOADING → LOADED | ACC001_13 |
| periodSelector | change | re-fetch | GET /api/cashflow/statement?period= | LOADING → LOADED | — |
| prevPeriodBtn | click | re-fetch prev | GET /api/cashflow/statement?period=prev | LOADING → LOADED | — |
| nextPeriodBtn | click | re-fetch next | GET /api/cashflow/statement?period=next | LOADING → LOADED | — |
| tabs | click | switch tab | — | LOADED (tab changed) | ACC001_33/34 |
| filterApplyBtn | click | re-fetch filtered | GET /api/cashflow/statement?filters= | LOADING → LOADED | — |
| filterClearBtn | click | clear + re-fetch | GET /api/cashflow/statement | LOADING → LOADED | ACC001_30 |
| filterChip | click | filter by status | GET /api/cashflow/statement?status= | LOADING → LOADED | — |
| movementsTable row | click | open modal | — | → ACC-002b | ACC001_15 |
| colAction | click | open modal | — | → ACC-004 | ACC001_15 |
| pagination | click | load page | GET /api/cashflow/statement?page= | LOADING → LOADED | — |
| pageSizeSelector | change | reload | GET /api/cashflow/statement?pageSize= | LOADING → LOADED | — |
| categoryChart bar | click | switch tab + filter | — | LOADED (tab=Phân bổ, filtered) | — |
| chartViewMode | change | re-render | — | LOADED | — |
| chartInflowOutflowToggle | change | re-render | — | LOADED | — |
| trendChart | zoom/pan | update viewport | — | LOADED | — |
| trendResetZoomBtn | click | reset viewport | — | LOADED | — |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T1 chuẩn.

### 4.7 ALGO Mapping in Wireframe

> **P4 re-arch (2026-11-07) — D-01 (SoT cash metrics):** theo `audit/DECISIONS.md` **D-01** +
> `audit/DUPLICATE_OVERLAP_REGISTER.md` D-01 + `audit/MISMATCH_REGISTER.md` M-07,
> **CAS/001 là SoT của định nghĩa cash-metric** (inflow/outflow, net, balances, liquidity ratios, export).
> ACC/001 **giữ** movement drill-down + breach view, nhưng **không định nghĩa lại** cash metric —
> mọi total/net/safetyThreshold ở đây **tham chiếu** CAS/001, không tự tính.
>
> **3 nguồn độc lập converge (rationale D-01):** (1) CAS/001 ALGO cite `fn-formula.md BC-7 / BC-14`
> (có dòng `**Source:**`) còn ACC/001 ALGO **không** có; (2) service CAS = `CashFlowService` /
> `CashPositionService` (domain-named) còn ACC = generic `CashFlowAnalysisService`;
> (3) 3 audit artifact cùng converge (`DOMAIN_REVALIDATION.md` L162 "CAS owns cash metrics").
>
> ⚠️ **Caveat chưa tự xử (D-01):** `safetyThreshold` (120 tỷ, "constant from LOCKED_V2") — **owner là business-policy call**
> (cash metric → CAS, hay risk overlay → ACC?). Evidence nghiêng "risk overlay" (ACC giữ breach view) nhưng **giá trị ngưỡng là chính sách**
> → **user/domain owner quyết**; tới lúc đó ACC/001 **giữ nguyên** `safetyThreshold`/`breachDate` như hiện tại.

### 4.8 IA Review — Alternative considered + why current won

| Phương án | Mô tả | Lý do bác |
|-----------|-------|-----------|
| SDL-G / T6 (Export Modal) | CRUD qua modal đơn lẻ, không có tabs phân tích | Task yêu cầu master-detail phân tích với 3 view riêng (Danh sách/Phân bổ/Xu hướng), không phù hợp modal đơn mục đích |
| SDL-B / T2 (Command Room) | Sliders what-if + multi KPI + heatmap + gợi ý chiến lược | Task là read-only phân tích báo cáo, không có mô phỏng giả định hay heatmap nhạy cảm; over-engineering |
| Single-page scroll (không tab) | Tất cả nội dung trên một trang cuộn dài | 3 view phân tích có ngữ cảnh khác nhau (bảng chi tiết vs stacked bar vs line chart); tab giữ ngữ cảnh và cho phép chuyển đổi nhanh mà không mất vị trí |

**Chosen:** SDL-A / T1 + FB-07 — zone mapping Z-CMD/Z-SUB/Z-AUX/Z-WORK, 3 tabs, KPI strip, filter bar. Khớp với task drill-down từ HOM-001 và FB-07 Financial Statement pattern.

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI: Tiền vào | **ALGO-001 → SoT: CAS/001 ALGO-002 (`get-inflow-outflow`)** | CashFlowResponse.totalInflow *(định nghĩa theo CAS)* |
| KPI: Tiền ra | **ALGO-001 → SoT: CAS/001 ALGO-002 (`get-inflow-outflow`)** | CashFlowResponse.totalOutflow *(định nghĩa theo CAS)* |
| KPI: Cân đối | **ALGO-001 → SoT: CAS/001 ALGO-002 (`netFlow`)** | CashFlowResponse.netFlow *(định nghĩa theo CAS)* |
| KPI: Ngưỡng an toàn | ALGO-001 ⚠️ *(owner chưa chốt — xem caveat)* | CashFlowResponse.safetyThreshold |
| Breach badge | ALGO-005 | CashFlowResponse.breachDate |
| Transactions Table | ALGO-002 | CashFlowResponse.statements[] *(movement drill-down — thuộc ACC)* |
| Category Chart | ALGO-002 | CategoryBreakdownVM.categories[] *(breakdown theo category — ACC)* |
| Trend Chart | ALGO-003 | CashTrendVM.points[] *(theo kỳ — ACC)* |
| Drill-down to breach | ALGO-005 | DrillDownResult |

---

## §5 Trường & control

| Mã | Nhãn UI | Type | Screen Item Type | BB | Nguồn DTO | Use Case |
|----|---------|------|------------------|:--:|-----------|----------|
| headerTitle | Chi tiết Dòng tiền | Text | Header | — | — | — |
| navHomeBtn | Trang chủ | Button | Button [NAV] | ✓ | — | UC-ACC-001 |
| exportBtn | Xuất Excel | Button | Button [PRI] | ✓ | — | UC-ACC-003 |
| refreshBtn | Làm mới | Button | Button [SEC] | ✓ | — | UC-ACC-001 |
| kpiInflow | Tổng tiền vào | KPI Card | KPI | — | CashFlowResponse.totalInflow | — |
| kpiOutflow | Tổng tiền ra | KPI Card | KPI | — | CashFlowResponse.totalOutflow | — |
| kpiNetFlow | Cân đối | KPI Card | KPI | — | CashFlowResponse.netFlow | — |
| kpiThreshold | Ngưỡng an toàn | KPI Card | KPI | — | CashFlowResponse.safetyThreshold | — |
| kpiThresholdTooltip | Mức tiền mặt tối thiểu | Tooltip | Tooltip | — | — | — |
| netFlowIndicator | Trạng thái | Status Badge | Status | — | CashFlowResponse.breachDate | — |
| tabs | Tab strip | Tab | {Tabs} | ✓ | — | UC-ACC-001 (tab switch) |
| listTab | Danh sách | Tab | Tab (default active) | ✓ | — | UC-ACC-001 |
| categoryTab | Phân bổ | Tab | Tab | ✓ | — | UC-ACC-001 |
| trendTab | Xu hướng | Tab | Tab | ✓ | — | UC-ACC-001 |
| periodSelector | Kỳ báo cáo | Select | Select | ✓ | CashFlowRequest.period | UC-ACC-001 |
| prevPeriodBtn | Kỳ trước | Button | Button [NAV] | — | — | UC-ACC-001 |
| nextPeriodBtn | Kỳ sau | Button | Button [NAV] | — | — | UC-ACC-001 |
| categoryFilter | Danh mục | Select multi | Select (multi) | ✓ | CashFlowRequest.filters.category | UC-ACC-001 |
| statusFilter | Trạng thái | Select multi | Select (multi) | ✓ | CashFlowRequest.filters.status | UC-ACC-001 |
| typeFilter | Loại | Select multi | Select (multi) | ✓ | CashFlowRequest.filters.type | UC-ACC-001 |
| dateRange | Thời gian | Date picker | Date picker (range) | ✓ | CashFlowRequest.filters.dateFrom/To | UC-ACC-001 |
| filterChips | Bộ lọc nhanh | Chip group | Chips | — | CashFlowRequest.filters.status | UC-ACC-001 |
| filterApplyBtn | Áp dụng | Button | Button [PRI] | ✓ | — | UC-ACC-001 |
| filterClearBtn | Xóa | Button | Button [SEC] | ✓ | — | UC-ACC-001 |
| movementsTable | Bảng giao dịch | Table | Table | — | CashFlowResponse.statements | — |
| tableRow | — | Table row | Table row | — | CashFlowStatement | UC-ACC-002 (click) |
| colDate | Ngày | Table column | Table column | — | CashFlowStatement.date | — |
| colReference | Mã chứng từ | Table column | Mono code | — | CashFlowStatement.reference | — |
| colType | Loại | Table column | Table column | — | CashFlowStatement.type | — |
| colCategory | Danh mục | Table column | Table column | — | CashFlowStatement.category | — |
| colAmount | Số tiền | Table column | Table column | — | CashFlowStatement.amount | — |
| colNetAmount | Số tiền ròng | Table column | Table column | — | CashFlowStatement.netAmount | — |
| colCumulative | Cân đối tích lũy | Table column | Table column | — | CashFlowStatement.cumulative | — |
| colStatus | Trạng thái | Table column | Badge/Status | — | CashFlowStatement.status | — |
| colAction | Hành động | Table column | Button [SEC] | ✓ | — | UC-ACC-004 (click) |
| pagination | Phân trang | Pagination | Pagination | ✓ | CashFlowResponse.pagination | UC-ACC-001 |
| pageSizeSelector | Kích thước trang | Select | Select | ✓ | CashFlowRequest.pageSize | UC-ACC-001 |
| categoryChart | Biểu đồ phân bổ | Chart | Stacked bar chart | — | CategoryBreakdownVM.categories[] | — |
| chartViewMode | Chế độ xem | Select | Select | — | — | UC-ACC-001 |
| chartInflowOutflowToggle | Chỉ inflow/outflow | Switch | Switch | — | — | UC-ACC-001 |
| trendChart | Biểu đồ xu hướng | Chart | Line chart | — | CashTrendVM.points[] | — |
| trendZoomPan | Zoom/pan | Interaction | Chart interaction | — | — | — |
| trendResetZoomBtn | Reset zoom | Button | Button [SEC] | — | — | UC-ACC-001 |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navHome | Trang chủ | NAV | Click | UC-ACC-001 | — | — | Navigate to HOM-001 | HOM-001 loaded | — | LOADED | ACC001_26 |
| export | Xuất Excel | PRI | Click | UC-ACC-003 | — | Permission: View | Open ACC-003 modal | Modal opened | — | LOADED | ACC001_4 |
| refresh | Làm mới | SEC | Click | UC-ACC-001 | — | — | Re-fetch current period | Data refreshed | Error banner | LOADING→LOADED | ACC001_13 |
| prevPeriod | Kỳ trước | NAV | Click | UC-ACC-001 | — | Has prev period | Load previous period | Period changed | — | LOADING→LOADED | ACC001_7 |
| nextPeriod | Kỳ sau | NAV | Click | UC-ACC-001 | — | Has next period | Load next period | Period changed | — | LOADING→LOADED | ACC001_7 |
| tabSwitch | {Tab label} | NAV | Click | UC-ACC-001 | tabId | — | Switch tab content | Tab content shown | — | LOADED | ACC001_33/34 |
| filterApply | Áp dụng | PRI | Click | UC-ACC-001 | Filter DTO | At least one filter | Re-query with filters | Table filtered | Validation error | LOADING→LOADED | ACC001_29 |
| filterClear | Xóa | SEC | Click | UC-ACC-001 | — | Any filter active | Clear all filters | Filters cleared | — | LOADED | ACC001_30 |
| filterChip | {Chip label} | NAV | Click | UC-ACC-001 | status | — | Filter by status chip | Table filtered | — | LOADING→LOADED | ACC001_29 |
| rowSelect | Xem chi tiết | NAV | Row click | UC-ACC-002 | movementId | Row selected | Open ACC-002b modal | Modal opened | Not found | LOADED | ACC001_15 |
| rowEdit | Điều chỉnh | SEC | [Sửa] click | UC-ACC-004 | movementId | Row selected + Edit perm | Open ACC-004 modal | Modal opened | Forbidden | LOADED | ACC001_15 |
| paginate | Trang {n} | NAV | Page click | UC-ACC-001 | pageNum | Valid page | Load page data | Page loaded | — | LOADING→LOADED | — |
| pageSizeChange | Kích thước {n} | NAV | Select change | UC-ACC-001 | pageSize | Valid size | Reload with new page size | Table reloaded | — | LOADING→LOADED | — |
| chartCategoryClick | Lọc theo danh mục | NAV | Bar click | UC-ACC-001 | category | — | Switch to Danh sách tab + filter | Tab switched + filtered | — | LOADED | — |
| chartViewMode | Chế độ xem | NAV | Select change | UC-ACC-001 | mode | — | Re-render chart | Chart updated | — | LOADED | — |
| trendZoom | Zoom/Pan | NAV | Mouse/Touch | UC-ACC-001 | — | — | Update chart viewport | Chart updated | — | LOADED | — |
| trendResetZoom | Reset zoom | SEC | Button click | UC-ACC-001 | — | Zoomed state | Reset chart to default | Chart reset | — | LOADED | — |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.
>
> **P4 (D-01) — SoT của cash-metric DTO:** `totalInflow` / `totalOutflow` / `netFlow` (và `safetyThreshold` khi policy
> chốt theo CAS) được **định nghĩa tại CAS/001** — `ALGO-001_get-cash-flow-summary` (balances, quick/cash ratio),
> `ALGO-002_get-inflow-outflow` (totalInflow/totalOutflow/netFlow), `ALGO-003_get-net-cash-position`
> (totalCash, safetyThreshold, isSafe). ACC/001 **consume** các định nghĩa đó và mở rộng bằng phần
> **movement drill-down** (`statements[]`, `pagination`, `cumulative`, `isBreachDate`) — phần này là của ACC.
> Khi implement: **1 nguồn định nghĩa duy nhất** (CAS), ACC gọi/tham chiếu — không copy logic.

### 7.1 Request DTO — `CashFlowRequest`

```typescript
interface CashFlowRequest {
    accountId: string;           // from HOM-001 company context
    period: ReportingPeriod;     // Q3-2026 (default from LOCKED_V2)
    filters?: {
        category?: FlowCategory[];
        status?: MovementStatus[];
        type?: MovementType[];
        dateFrom?: string;
        dateTo?: string;
    };
    page?: number;               // pagination
    pageSize?: number;           // default 50
    sort?: 'date' | 'amount';    // default 'date'
    order?: 'asc' | 'desc';      // default 'desc'
}
```

### 7.2 Shared Types

```typescript
type MovementType = 'INFLOW' | 'OUTFLOW';
type MovementStatus = 'COMPLETED' | 'PENDING' | 'BREACH' | 'FAILED';
type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';

interface MonetaryAmount {
    value: number;
    currency: string;  // 'VND'
    unit: string;      // 'ty'
}

interface ReportingPeriod {
    year: number;
    quarter: number;
    dateFrom: string;  // ISO date
    dateTo: string;    // ISO date
}

interface CategoryBreakdown {
    category: FlowCategory;
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
    netFlow: MonetaryAmount;
}
```

### 7.3 Result DTO — `CashFlowResponse`

```typescript
interface CashMovement {
    id: string;
    date: string;
    type: MovementType;
    category: FlowCategory;
    amount: MonetaryAmount;
    netAmount: MonetaryAmount;
    status: MovementStatus;
    cumulative: MonetaryAmount;
    isBreachDate: boolean;
    reference: string;
    description: string;
}

interface CashFlowStatement {
    id: string;
    accountId: string;
    period: ReportingPeriod;
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
    netFlow: MonetaryAmount;
    safetyThreshold: MonetaryAmount;
    breachDate: string | null;
    statements: CashMovement[];
}

interface CategoryItem {
    category: FlowCategory;
    label: string;
    totalAmount: MonetaryAmount;
    inflowAmount: MonetaryAmount;
    outflowAmount: MonetaryAmount;
    percentageOfTotal: number;
    transactionCount: number;
}

interface CategoryBreakdownVM {
    categories: CategoryItem[];
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
}

interface TrendPoint {
    date: string;
    inflow: MonetaryAmount;
    outflow: MonetaryAmount;
    cumulative: MonetaryAmount;
    threshold: MonetaryAmount;
    isBreachDate: boolean;
    breachDepth: MonetaryAmount | null;
}

interface CashTrendVM {
    period: ReportingPeriod;
    safetyThreshold: MonetaryAmount;
    breachDate: string | null;
    points: TrendPoint[];
    summary: {
        avgDailyInflow: MonetaryAmount;
        avgDailyOutflow: MonetaryAmount;
        peakInflow: MonetaryAmount;
        peakOutflow: MonetaryAmount;
        avgBalance: MonetaryAmount;
    };
}

interface CashFlowResponse {
    accountId: string;
    period: ReportingPeriod;
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
    netFlow: MonetaryAmount;
    safetyThreshold: MonetaryAmount;
    breachDate: string | null;
    statements: CashFlowStatement[];
    categoryBreakdown: CategoryBreakdown[];
    pagination: {
        current: number;
        pageSize: number;
        total: number;
        totalPages: number;
    };
}
```

### 7.4 Export / Drill-down DTOs

```typescript
interface ExportPayload {
    format: 'CSV' | 'XLSX';
    period: ReportingPeriod;
    filters: CashFlowRequest['filters'];
}

interface DrillDownResult {
    targetPage: number;
    targetRowIndex: number;
    breachDate: string;
    preBreachCount: number;
    scrollOffset: number;
}
```

### 7.5 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/cashflow/statement` | CashFlowRequest | CashFlowResponse | UC-ACC-001 |
| GET | `/api/cashflow/movement/{id}` | — | CashMovement | UC-ACC-002 |
| POST | `/api/cashflow/export` | ExportPayload | file download | UC-ACC-003 |
| PUT | `/api/cashflow/movement/{id}/category` | CategoryUpdateDTO | CashMovement | UC-ACC-004 |

---

## §8 Empty / Error states

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| LOADING | Initial mount / period change / filter apply | "Đang tải dữ liệu..." (ACC001_18) | Skeleton KPI + table rows + chart placeholder |
| LOADED | Data received | — | Full render: KPI + table + chart |
| EMPTY | Loaded but no movements | "Chưa có dòng tiền trong kỳ đã chọn." (ACC001_19) | Empty state illustration + clear filters hint + [Tạo dòng tiền đầu tiên] (ACC001_19) |
| PARTIAL_LOAD | Some tabs loaded, others failed | "Một số tab không tải được dữ liệu." (ACC001_38) | Retry button per failed tab + loaded tabs functional |
| BREACH | breachDate exists (cumulative < 120t) | "Cảnh báo: Tiền mặt dưới ngưỡng an toàn" + highlight row | Pulsing breach badge on row + threshold line on chart + auto-scroll to breach |
| VALIDATION_ERROR | Invalid filter combination | "Bộ lọc không hợp lệ: ngày bắt đầu phải trước ngày kết thúc." (ACC001_39) | Inline error below filter bar + [Xóa bộ lọc] |
| ERROR | API/network failure | "Đã xảy ra lỗi khi tải dữ liệu." (ACC001_20) + [Thử lại] (ACC001_14) | Error banner + retry button → LOADING |
| EXPORTING | Export in progress | "Đang xuất báo cáo..." | Progress indicator + disable export button |
| EXPORT_ERROR | Export failed | "Xuất báo cáo thất bại. Vui lòng thử lại." | Error toast + retry |
| EXPORT_SUCCESS | Export completed | "Đã xuất báo cáo thành công." | Success toast + file download |

> **Responsive behavior (SDL §36B):**
> - ≥1200px: Full layout as wireframe
> - 768–1199px: Z-SUB KPI strip stacks to 2×2 grid; filter bar wraps; table horizontal scroll
> - <768px: Z-CMD stacks; KPI cards stack; tabs become accordion; table → card list; charts resize

> **Accessibility (SDL §36B):**
> - ARIA labels on all icon-only buttons (navHome, export, refresh, copy, pagination)
> - Table: `role="grid"` with `aria-rowindex`, `aria-colindex`; sortable columns `aria-sort`
> - Charts: `role="img"` + `aria-label` with summary; data table alternative available
> - Focus order: Z-CMD → Z-SUB → Z-WORK (tabs) → Z-AUX (filter) → Table/Chart
> - Color-blind safe: breach = red + icon (⚠), not color only; status badges have text + icon

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: failure
    LOADED --> EMPTY: no data
    LOADED --> BREACH: breachDate exists
    LOADED --> PARTIAL_LOAD: partial tab load
    LOADED --> LOADING: period change / filter apply
    LOADED --> EXPORTING: export start
    LOADED --> LOADED: modal open (ACC-002b, ACC-003, ACC-004)
    ERROR --> LOADING: retry
    EMPTY --> LOADING: period change
    BREACH --> LOADING: period change
    PARTIAL_LOAD --> LOADED: retry tab
    EXPORTING --> LOADED: success/fail
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Mount, show skeleton
- `LOADING`: Fetching CashFlowResponse
- `LOADED`: Data rendered, table + KPI + chart
- `EMPTY`: Loaded but no movements
- `BREACH`: Loaded with breachDate < today (cumulative < 120t)
- `PARTIAL_LOAD`: Some tabs loaded, others failed (e.g., chart API fails but table OK)
- `ERROR`: API/network failure, show retry
- `EXPORTING`: Export in progress (transient sub-state of LOADED)

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI): 47 items — PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (47 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-001, UC-ACC-002, UC-ACC-003, UC-ACC-004 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1 + FB-07) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-AUX / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.4 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states (INITIAL/LOADING/LOADED/ERROR/EMPTY/BREACH/PARTIAL_LOAD/EXPORTING) |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 11 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 102 keys `ACC001_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |
| 15 | Responsive behavior specified | PASS | §8 |
| 16 | Accessibility (A11Y) specified | PASS | §8 |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula | Source | Screen Item |
|----|----------------|---------|--------|-------------|
| CF | Operating Cash Flow | Net Income + D&A + ΔWC | Damodaran BC-08 | KPI: Tiền vào (Operating) |
| CF | Investing Cash Flow | CapEx + Acquisitions - Divestitures | Damodaran BC-08 | KPI: Tiền ra (Investing) |
| CF | Financing Cash Flow | Debt Issuance - Repayment + Equity Issuance - Buyback | Damodaran BC-08 | KPI: Tiền vào/ra (Financing) |
| CF | Free Cash Flow | Operating CF - CapEx | Damodaran BC-09 | netFlow KPI |
| CF | Cash Safety Threshold | Minimum liquidity buffer (120t) | Internal policy | safetyThreshold KPI |
| CF | Breach Detection | Cumulative CF < Safety Threshold | ALGO-011 | breachHighlight, netFlowIndicator |
| CF | Category Breakdown | CF grouped by Operating/Investing/Financing | Damodaran BC-08 | categoryChart, chartViewMode, chartInflowOutflowToggle |
| CF | Cash Trend | Cumulative cash position over time | Damodaran BC-09 | trendChart, trendZoomPan, trendResetZoomBtn |
| LIQ | Liquidity Position | Cash + Short-term investments | Damodaran BC-10 | CashPositionVM.liquidityAmount |
| LIQ | Net Cash Flow | Operating + Investing + Financing CF | Damodaran BC-08 | netFlow KPI |
| REG | TT200/TT133 Compliance | B03-DN/B03-DNN cash flow statement format | Vietnamese regulation | movementsTable columns |

**Total: 11 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "ACC001_1": "ACC-001 — Chi tiết Dòng tiền & Thanh khoản",
  "ACC001_2": "Chi tiết Dòng tiền",
  "ACC001_3": "Kỳ báo cáo",
  "ACC001_4": "Xuất",
  "ACC001_5": "Tổng tiền vào",
  "ACC001_6": "Tổng tiền ra",
  "ACC001_7": "Cân đối ròng",
  "ACC001_8": "Ngưỡng thanh khoản",
  "ACC001_9": "Xu hướng",
  "ACC001_10": "Biểu đồ xu hướng tích lũy",
  "ACC001_11": "Phân bổ",
  "ACC001_12": "Danh sách",
  "ACC001_13": "Danh mục",
  "ACC001_14": "Trạng thái",
  "ACC001_15": "Loại",
  "ACC001_17": "Ngày",
  "ACC001_18": "Số tiền",
  "ACC001_24": "Tiền vào",
  "ACC001_25": "Tiền ra",
  "ACC001_26": "Trang chủ",
  "ACC001_27": "Quay lại",
  "ACC001_29": "Áp dụng",
  "ACC001_30": "Xóa lọc",
  "ACC001_35": "Tổng cộng",
  "ACC001_36": "Chưa có giao dịch nào trong kỳ này",
  "ACC001_37": "Đang tải dữ liệu...",
  "ACC001_38": "Lỗi tải dữ liệu",
  "ACC001_39": "Thử lại",
  "ACC001_44": "Vi phạm ngưỡng",
  "ACC001_45": "An toàn",
  "ACC001_46": "Cảnh báo",
  "ACC001_47": "Hoàn thành",
  "ACC001_48": "Đang xử lý",
  "ACC001_49": "Thất bại",
  "ACC001_52": "Mô tả",
  "ACC001_57": "Hoạt động",
  "ACC001_58": "Đầu tư",
  "ACC001_59": "Tài trợ",
  "ACC001_70": "Tóm tắt phân bổ",
  "ACC001_71": "Số giao dịch",
  "ACC001_72": "Danh mục lớn nhất",
  "ACC001_73": "Biểu đồ thanh theo danh mục",
  "ACC001_74": "Tóm tắt xu hướng",
  "ACC001_75": "Trung bình tiền vào/ngày",
  "ACC001_76": "Trung bình tiền ra/ngày",
  "ACC001_77": "Đỉnh tiền vào",
  "ACC001_78": "Đỉnh tiền ra",
  "ACC001_79": "Cân đối trung bình",
  "ACC001_80": "Cân đối thấp nhất",
  "ACC001_81": "Cân đối cao nhất",
  "ACC001_82": "Mức sụt giảm",
  "ACC001_83": "Ngày vi phạm",
  "ACC001_84": "Vị trí tích lũy",
  "ACC001_85": "Ngưỡng an toàn",
  "ACC001_86": "Đường tích lũy theo ngày",
  "ACC001_87": "Chưa có",
  "ACC001_88": "Tiền vào (tỷ)",
  "ACC001_89": "Tiền ra (tỷ)",
  "ACC001_90": "hàng",
  "ACC001_91": "tỷ",
  "ACC001_92": "triệu",
  "ACC001_93": "Tích lũy (tỷ)",
  "ACC001_94": "Vi phạm",
  "ACC001_95": "Mã chứng từ",
  "ACC001_96": "Số tiền ròng",
  "ACC001_97": "Cân đối tích lũy",
  "ACC001_98": "Ngày",
  "ACC001_99": "Xóa ngày",
  "ACC001_CAT_CAPTION": "So sánh tiền vào / tiền ra theo 3 nhóm — kỳ Q3-2026",
  "ACC001_CAT_TITLE": "Phân bổ theo danh mục",
  "ACC001_LIST_CAPTION": "Chuyển sang tab Phân bổ hoặc Xu hướng để xem biểu đồ",
  "ACC001_PERIOD_Q1": "Quý 1-2026",
  "ACC001_PERIOD_Q2": "Quý 2-2026",
  "ACC001_PERIOD_Q3": "Quý 3-2026",
  "ACC001_TREND_CAPTION": "Vị trí thanh khoản theo thời gian — kỳ Q3-2026",
  "ACC001_TREND_TITLE": "Biểu đồ xu hướng tích lũy",
  "ACC001_ARIA_APP": "Màn hình ACC-001 — Chi tiết dòng tiền",
  "ACC001_ARIA_BREADCRUMB": "Điều hướng",
  "ACC001_ARIA_CHART": "Phân tích biểu đồ",
  "ACC001_ARIA_CHART_CAT": "Biểu đồ phân bổ theo danh mục",
  "ACC001_ARIA_CHART_TREND": "Biểu đồ xu hướng dòng tiền",
  "ACC001_ARIA_EXPORT": "Xuất dữ liệu",
  "ACC001_ARIA_FILTERS": "Bộ lọc",
  "ACC001_ARIA_F_CAT": "Lọc theo danh mục",
  "ACC001_ARIA_F_STATUS": "Lọc theo trạng thái",
  "ACC001_ARIA_F_TYPE": "Lọc theo loại",
  "ACC001_ARIA_KPI": "Tổng quan KPI",
  "ACC001_ARIA_KPI_INFLOW": "Tổng tiền vào",
  "ACC001_ARIA_KPI_NET": "Cân đối ròng",
  "ACC001_ARIA_KPI_OUTFLOW": "Tổng tiền ra",
  "ACC001_ARIA_KPI_THRESHOLD": "Ngưỡng thanh khoản",
  "ACC001_ARIA_LEGEND": "Chú giải",
  "ACC001_ARIA_NAV": "Hành động tiêu đề",
  "ACC001_ARIA_NEXT": "Trang sau",
  "ACC001_ARIA_PAGINATION": "Phân trang",
  "ACC001_ARIA_PAGINATION_GROUP": "Điều hướng trang",
  "ACC001_ARIA_PREV": "Trang trước",
  "ACC001_ARIA_RETRY": "Thử lại",
  "ACC001_ARIA_TABLE": "Bảng chi tiết dòng tiền",
  "ACC001_ARIA_TABLE_LIST": "Bảng giao dịch",
  "ACC001_ARIA_TABLIST": "Chế độ xem biểu đồ",
  "ACC001_ARIA_TOOLBAR": "Chức năng"
}
```

**§13 total: 102 keys — 68 numeric `ACC001_N` + 8 chart caption keys + 26 ARIA labels. Format: `ACC001_{N}` singleton prefix. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [HOM-001](../../HOM/001/a/SPEC.md)
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **Algorithm Services**: [domain/service/](./domain/service/)
- **Modal ACC-002b (Chi tiết giao dịch)**: [ACC-002b](../../ACC/002/b/SPEC.md)
- **Modal ACC-003 (Xuất báo cáo)**: [ACC-003](../../ACC/003/a/SPEC.md)
- **Description codes ACC-005**: [ACC-005](../../ACC/005/a/SPEC.md)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)
- **Business Pattern**: [FB-07 Financial Statement Pattern](../FINANCIAL_PATTERN_CATALOG.md#fb-07)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| HOM-001 | Parent (hierarchy) | inherits: companyId, periodId, certStatus; requiredParams: periodId, accountId; restoreOnBack: true |
| ACC-002b | Cross-link (modal) | inherits: periodId, accountId; requiredParams: movementId; restoreOnBack: true |
| ACC-003 | Cross-link (modal) | inherits: periodId, accountId, filters; requiredParams: periodId, format; restoreOnBack: true |
| ACC-004 | Cross-link (modal) | inherits: periodId, accountId; requiredParams: movementId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Drill-down from HOM-001 breach alert

```
Given: User click alert "Thiếu hụt thanh khoản" trên HOM-001
When:  Mở ACC-001 với context breachDate
Then:  Tự động scroll table tới hàng breachDate (isBreachDate=true)
And:   Highlight row với pulsing badge + threshold line trên chart
```

#### AC-2: Period change reloads all tabs

```
Given: User đang xem Q3-2026, tab Danh sách active
When:  Chọn Q2-2026 từ period selector
Then:  KPI + table + 3 tabs đều reload dữ liệu kỳ mới
And:   Tab active giữ nguyên (Danh sách)
```

#### AC-3: Filter → table update

```
Given: User chọn Category = OPERATING, Status = COMPLETED
When:  Click [Áp dụng]
Then:  Table chỉ hiển thị giao dịch OPERATING + COMPLETED
And:   KPI strip cập nhật theo kết quả lọc
And:   Category chart + Trend chart cập nhật
```

#### AC-4: Export modal opens with current context

```
Given: User click [Xuất Excel] trên ACC-001
When:  ACC-003 modal mở
Then:  Modal hiển thị kỳ hiện tại, bộ lọc hiện tại, format mặc định XLSX
And:   Click [Xuất] → download file với dữ liệu đã lọc
```

#### AC-5: Breach auto-scroll

```
Given: Kỳ hiện tại có breachDate (cumulative < 120t)
When:  ACC-001 load xong (LOADED state)
Then:  Table auto-scroll đến hàng breachDate
And:   Row có pulsing badge + chart threshold line đỏ
```

#### AC-6: Responsive breakpoints

```
Given: Viewport < 768px
Then:  Z-CMD stack dọc; KPI cards 1 cột; tabs → accordion; table → card list; chart resize full width
```

#### AC-7: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```
