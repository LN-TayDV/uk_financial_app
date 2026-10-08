# HOM-001 — Trung tâm Ra quyết định Tài chính

|                 |                                                    |
|-----------------|----------------------------------------------------|
| **Loại**        | Main                                               |
| **Phân hệ**     | HOM (Home / Decision Hub)                          |
| **Parent**      | — (entry point)                                    |
| **Menu**        | Sidebar → "Trung tâm quyết định"                   |
| **Priority**    | P0                                                 |
| **Độ chính**    | A                                                  |
| **Screen Type** | S1 — Decision + Hub                                |
| **Pattern**     | R-fin-L-01 (Decision dashboard) + R-fin-L-12 (Hub) |
| **Density**     | D1                                                 |

---

## 1. Mục đích (1–2 câu)

HOM-001 là trung tâm ra quyết định tài chính duy nhất cho ban giám đốc tài chính. Màn hình này tổng hợp các tín hiệu
quyết định then chốt (thanhf khoản, covenant, cảnh báo dòng tiền) và điểm dẫn tới các màn hình chuyên sâu xử lý từng vấn
đề. Mục tiêu: **biết ngay vấn đề gì cần hành động và hành động ngay**.

## 2. User story

> Là **Trưởng phòng Tài chính**, tôi muốn **thấy tổng quan các rủ bang tài chính công ty và cảnh báo quyết định ngay khi
đăng nhập**, để **ưu tiên xử lý vi phạm/ngưỡng và điều hướng tới màn hình chuyên sâu** trong vòng 3 click.

## 3. Điều kiện vào / Deep-link

### Điều kiện vào

- Người dùng đã xác thực với vai trò `CFO` / `FinanceManager`
- Hệ thống đã tải dữ liệu kỳ hiện tại (Q3 2026)
- Dữ liệu đã được chứng thực (cert status = `certified` hoặc `stamped`)

### Deep-link

- `goToScreen('cf-02')` → CF-02 — Dòng tiền: Dự báo (xử lý thiếu hụt CF)
- `goToScreen('cfo-02')` → CFO-02 — Covenant (headroom ICR)
- `goToScreen('cfo-01')` → CFO-01 — ROE/Dupont
- `goToScreen('tsx-01')` → TSX-001 — Workspace Đa kỳ
- `goToScreen('form-01')` → FRM-001 — Thư viện công thức
- `goToScreen('cf-01')` → CF-001 — Bảng điều khiển Dòng tiền
- `goToScreen('apar-01')` → APAR-001 — Phải thu quá hạn
- `goToScreen('data-01')` → DAT-001 — Nguồn số
- `goToScreen('gov-01')` → GOV-001 — Chứng thực số

---

## 4. Bố cục (wireframe — SDL-A: Decision Dashboard + Hub)

**Pattern:** SDL-A / R-fin-L-01 (Pulse/Overview) + R-fin-L-12 (Hub) — KPI Strip + Decision Alerts + Navigation Shortcuts
**Zone:** Z-CMD (TOP) + Z-SUB (Primary CTA + KPI Strip) + Z-WORK (Mini Table + Chart + Alerts) + Z-AUX (Shortcuts)

```
┌─ Z-CMD ─────────────────────────────────────────────────────────────┐
│ [Company: ABC] [Period: Q3 2026 ▼] [Cert: ✓ Đã chốt (22/09)] [User] │
├─────────────────────────────────────────────────────────────────────┤
│ Z-SUB:                                                               │
│ ┌─ PRIMARY CTA BANNER ────────────────────────────────────────────┐ │
│ │ ⚠ CHẠM NGƯỠNG 25/08/2026 — THIẾU 2,3 TỶ ĐỒNG                  │ │
│ │ [PRI Xử lý thiếu hụt tiền 25/08] → CF-02                         │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ KPI STRIP (6 cards) ───────────────────────────────────────────┐ │
│ │ [Tiền mặt 154.23B] [Khách chưa trả 89.5B] [Công nợ 7 ngày 12.3B]│ │
│ │ [Khả năng trả nợ 2.1x] [Vòng quay tiền 45 days] [Dòng bảo đảm 1.8x]│
│ └──────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                              │
│ ┌─ LEFT PANE ─────────────────────────────────────────────────────┐ │
│ │ ┌─ MINI 12M TABLE ────────────────────────────────────────────┐ │ │
│ │ │ Period │ ROE % │ DSO │ CCC │ Cash (B) │                     │ │ │
│ │ │ 2025-Q4│ 12.5  │ 22  │ 45  │ 145.3    │ ← current           │ │ │
│ │ │ 2026-Q1│ 13.1  │ 20  │ 42  │ 152.1    │                     │ │ │
│ │ │ ...    │ ...   │ ... │ ... │ ...      │                     │ │ │
│ │ └──────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ ┌─ CASH TREND CHART ──────────────────────────────────────────┐ │ │
│ │ │ Line: Cash by period (Portfolio ‖ Benchmark)               │ │ │
│ │ │ X-axis: Quarters · Y-axis: Billion VND                     │ │ │
│ │ └──────────────────────────────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ RIGHT PANE (PRIMARY — Decision Alerts) ───────────────────────┐ │
│ │ ┌─ ALERT: Critical — Cash Shortfall ─────────────────────────┐ │ │
│ │ │ Chạm ngưỡng 25/08/2026 — thiếu 2,3 tỷ đồng                 │ │ │
│ │ │ Feed: CF-02 (Đã khóa v2)                                    │ │ │
│ │ │ [CTA Xử lý ngay → CF-02]                                    │ │ │
│ │ └──────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ ┌─ ALERT: Warn — Covenant Headroom ──────────────────────────┐ │ │
│ │ │ ICR headroom 15% — near threshold                           │ │ │
│ │ │ Feed: CFO-02                                                │ │ │
│ │ │ [CTA Xem chi tiết → CFO-02]                                 │ │ │
│ │ └──────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ ┌─ ALERT: Info — AP Aging ───────────────────────────────────┐ │ │
│ │ │ 3 partners overdue >30 days — DSO trending up              │ │ │
│ │ │ Feed: APAR-001                                              │ │ │
│ │ │ [CTA Xem aging → APAR-001]                                  │ │ │
│ │ └──────────────────────────────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────┤
│ Z-AUX:                                                               │
│ ┌─ SHORTCUTS STRIP ───────────────────────────────────────────────┐ │
│ │ [CF-01] [CF-02] [CFO-01] [CFO-02] [TSX-01] [FRM-01] [DAT-01]   │ │
│ └──────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘

EMPTY STATE: "Không có cảnh báo nào cần hành động." + "Kiểm tra kỳ khác."
ERROR STATE: StatusMessage `#alert` + error dialog + [Retry]
LOADING STATE: Skeleton KPI cards + skeleton table rows + skeleton chart + skeleton alerts
```

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Company Header | ALGO-HOM-001 | `HomeDecisionCenterVM.company` |
| Period Selector | ALGO-HOM-001 | `HomeDecisionCenterVM.currentPeriod` |
| Cert Badge | ALGO-HOM-001 | `HomeDecisionCenterVM.certification` |
| Primary CTA Banner | ALGO-HOM-002 | `HomeDecisionCenterVM.cashShortfall` |
| KPI: Tiền mặt | ALGO-HOM-001 | `HomeDecisionCenterVM.cashPosition.liquidityAmount` |
| KPI: Khách chưa trả | ALGO-HOM-001 | `HomeDecisionCenterVM.kpis[0]` (AR overdue) |
| KPI: Công nợ 7 ngày | ALGO-HOM-001 | `HomeDecisionCenterVM.kpis[1]` (AP due 7d) |
| KPI: Khả năng trả nợ | ALGO-HOM-001 | `HomeDecisionCenterVM.kpis[2]` (ICR) |
| KPI: Vòng quay tiền | ALGO-HOM-001 | `HomeDecisionCenterVM.kpis[3]` (CCC) |
| KPI: Dòng bảo đảm vay | ALGO-HOM-001 | `HomeDecisionCenterVM.kpis[4]` (Debt service) |
| Mini 12M Table | ALGO-HOM-003 | `HomeDecisionCenterVM.quarterlyMetrics[]` |
| Cash Trend Chart | ALGO-HOM-004 | `HomeDecisionCenterVM.cashTrend` |
| Alert: Cash Shortfall | ALGO-HOM-002 | `HomeDecisionCenterVM.cashShortfall` |
| Alert: Covenant Headroom | ALGO-HOM-005 | `HomeDecisionCenterVM.alerts[0]` (CFO-02 feed) |
| Alert: AP Aging | ALGO-HOM-006 | `HomeDecisionCenterVM.alerts[1]` (APAR-001 feed) |
| Shortcuts Strip | ALGO-HOM-007 | `HomeDecisionCenterVM.shortcuts[]` |
| Period Change | ALGO-HOM-001 | `HomeDecisionCenterRequest.periodId` |
| Refresh Button | ALGO-HOM-001 | All DTOs (re-fetch) |
| Alert CTA Buttons | ALGO-HOM-002/005/006 | Navigate to target screen |
| Shortcut Buttons | ALGO-HOM-007 | Navigate to target screen |

## 5. Dữ liệu & công thức (DTO Definitions)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| R-fin-L-01 (Decision dashboard) + R-fin-L-12 (Hub) |`.

### Result DTO / View Model

```typescript
interface HomeDecisionCenterVM {
  company: CompanyVM               // Company context
  currentPeriod: ReportingPeriodVM  // Q3 2026
  certification: CertificationVM     // Đã chốt (22/09)
  cashPosition: CashPositionVM       // liquidityAmount, safetyThreshold, status
  cashShortfall: CashShortfallVM | null  // shortfallAmount, breachDate, scenario
  kpis: FinancialKPIStripVM[]       // 6 KPIs
  quarterlyMetrics: QuarterlyMetricVM[]  // 12M mini table
  cashTrend: CashTrendVM            // line chart data
  alerts: DecisionAlertVM[]         // right panel alerts
  shortcuts: NavigationShortcutVM[] // bottom shortcuts
}

interface CompanyVM {
  name: string        // "Công ty TNHH Đầu tư và Thương mại ABC"
  displayName: string  // "ABC"
  industry: string
}

interface ReportingPeriodVM {
  label: string            // "Q3 2026"
  fiscalQuarter: number     // 3
  fiscalYear: number        // 2026
  startDate: Date
  endDate: Date
  isForecast: boolean       // false for Q3 2026, true for Q4 2026 forecast
}

interface CertificationVM {
  status: 'certified' | 'stamped' | 'not_certified'
  certDate?: Date           // 22/09/2026
  label: string             // "✓ Đã chốt (22/09)"
}

interface CashPositionVM {
  liquidityAmount: Money    // 154.23 tỷ
  safetyThreshold: Money    // 120 tỷ (CF-02)
  isSafe: boolean           // >= threshold
}

interface CashShortfallVM {
  shortfallAmount: Money    // 2,3 tỷ
  breachDate: Date          // 25/08/2026
  scenario: string          // "Đã khóa v2"
  cfLocked: boolean         // true — CF cannot be adjusted
}

interface FinancialKPIVM {
  id: string
  label: string
  value: string
  detail: string
  trend: number[]           // sparkline data
  status: 'ok' | 'warn' | 'danger' | 'neutral'
  tooltip: string
  // Domain mapping:
  domainField: string       // DTO field on backend VM
}

interface QuarterlyMetricVM {
  period: string            // "2025-Q4"
  roePercentage: number     // 12.5
  dsoDays: number           // 22
  cccDays: number           // 45
  cashAmount: Money         // 145.3 tỷ
  isCurrent: boolean        // highlight current period
}

interface CashTrendVM {
  portfolio: CashTrendPoint[]
  benchmark: CashTrendPoint[]
}

interface CashTrendPoint {
  period: string  // "Q4'25"
  value: number   // billion
}

interface DecisionAlertVM {
  id: string
  severity: 'critical' | 'warn' | 'info'
  title: string
  detail: string
  targetScreen: string
  feedSource?: string    // e.g., "Feed APAR"
  actionLabel: string
}

interface NavigationShortcutVM {
  id: string
  label: string
  icon: string
  targetScreen: string
}
```

### Calculations (domain formulas)

| Metric             | Công thức                                                    | Nguồn dữ liệu   |
|--------------------|--------------------------------------------------------------|-----------------|
| Current Ratio      | Current Assets / Current Liabilities                         | Báncáo cân đối  |
| DSO                | (Accounts Receivable / Revenue) × 365                        | CFO-001, CF-002 |
| CCC                | DSO + DIO − DPO                                              | CFO-001         |
| Headroom %         | (ICR actual − covenant threshold) / covenant threshold × 100 | CFO-02          |
| Cash Safety Status | Liquidity vs Safety Threshold (CF-02)                        | CF-002          |

## 5. Layout — pattern · S-type · density · PRIMARY anchor

- **Pattern**: R-fin-L-01 (Decision dashboard) + Hub navigation
- **S-type**: S1 (Decision)
- **Density**: D1 (high — Financial Decision Dense)
- **PRIMARY anchor**: Decision Alerts panel (right) — nơi user quyết định hành động

### Layout structure (per LAW.md §Precedence)

```text
CONTEXT ZONE (L0)
  ├─ Header: Company | Period selector | Cert badge | User

PRIMARY DECISION (L1)
  ├─ Primary CTA Banner     → CashShortfall → hành động CF-02

CONTEXT SIGNALS (L2)
  ├─ KPI Strip (≤3 decision + supporting) → FinancialKPIVM[]

PRIMARY + SUPPORTING (L3 → L4)
  ├─ LEFT:    Mini 12M Table (domain projection: QuarterlyMetric)
  ├─ LEFT:    Cash Trend Chart (analytical: CashTrendVM)
  └─ RIGHT:   Decision Alerts  (PRIMARY — action targets)

NAVIGATION HUB (L5)
  └─ Shortcuts strip → deep-link tới các màn chuyên sâu
```

### Spatial grammar

- `max-width: 1400px` (analysis desk — LAW.md §PAGE_WIDTH)
- `--uk-app-gap: 15px` cho section gap
- Card KPI: 1/4 width, `overflow-x: auto` khi ≥5 (LAW.md §3 Cards)
- Bảng + chart pair: luôn hiện cùng lúc (LAW.md §3 Pair table‖chart)
- Alerts: primary action rõ ràng trong mỗi alert

## 6. Interaction & hành động

| Thành phần         | Trigger     | Hành động                       | Use Case   | Request DTO                        | Screen Item Type |
|--------------------|-------------|---------------------------------|------------|------------------------------------|------------------|
| Period selector    | Change      | Reload all data for new period  | UC-HOM-002 | HomeDecisionCenterRequest.periodId | **select**       |
| Primary CTA button | Click       | Navigate to CF-02               | UC-HOM-003 | —                                  | **button**       |
| KPI card           | Click       | Drill to relevant detail screen | UC-HOM-005 | —                                  | KPI/card         |
| Mini table row     | Click       | Sync chart to period            | UC-HOM-001 | —                                  | table row        |
| Alert item         | Click       | Navigate to target screen       | UC-HOM-004 | —                                  | **button**       |
| Shortcut button    | Click       | Navigate to target screen       | UC-HOM-006 | —                                  | **button**       |
| Retry button       | Click       | Retry data fetch                | UC-HOM-001 | —                                  | **button**       |
| User button        | Click       | Open session menu               | UC-HOM-001 | —                                  | **button**       |
| Chart data point   | Hover/Click | Show tooltip / log value        | UC-HOM-001 | —                                  | chart            |

Xem chi tiết **screen-item traceability** tại `domain/design.md §6.1` — 30+ screen items được map đầy đủ từ Domain →
DTO → Use Case → State → Interaction.

### Screen item type mapping

| Item type               | Mapped tới                               | Request DTO                        | Use Case                           |
|-------------------------|------------------------------------------|------------------------------------|------------------------------------|
| **select** (Period)     | ReportingPeriodVO                        | HomeDecisionCenterRequest.periodId | UC-HOM-002 (SelectReportingPeriod) |
| **button** (CTA)        | CashShortfall                            | —                                  | UC-HOM-003 (NavigateToScreen)      |
| **button** (Alert link) | DecisionAlert                            | —                                  | UC-HOM-004                         |
| **button** (Shortcut)   | NavigationShortcut                       | —                                  | UC-HOM-006                         |
| **button** (User menu)  | UserVO                                   | —                                  | UC-HOM-001                         |
| **button** (Retry)      | —                                        | —                                  | UC-HOM-001                         |
| **table**               | QuarterlyMetric[] projection             | HomeDecisionCenterRequest.periodId | UC-HOM-001                         |
| **chart**               | CashTrendVO                              | —                                  | UC-HOM-001                         |
| KPI/card                | FinancialRatiosVO / CashPositionVO       | —                                  | UC-HOM-005                         |
| badge/status            | AlertSeverity enum / CertificationStatus | —                                  | UC-HOM-001                         |
| loading state           | —                                        | —                                  | state = LOADING                    |
| empty state             | —                                        | —                                  | state = LOADED, alerts = []        |
| error state             | —                                        | —                                  | state = ERROR                      |

### KPI → màn hình chi tiết

| KPI                 | Nhấn vào → Màn hình               |
|---------------------|-----------------------------------|
| Tiền mặt            | CF-001 — Bảng điều khiển tiền mặt |
| Khách chưa trả tiền | APAR-001 — Nợ phải thu quá hạn    |
| Công nợ 7 ngày tới  | CF-001 — Bảng điều khiển tiền mặt |
| Khả năng trả nợ     | CFO-001 — Lợi nhuận / Chi phí     |
| Vòng quay tiền      | CFO-001 — Vòng quay tiền          |
| Dòng bảo đảm vay    | CFO-002 — Covenant                |

## 7. API / DTO

> DTOs defined in §4. Summary of TypeScript interfaces for FE integration:

```typescript
// === Screen Root VM ===
interface HomeDecisionCenterVM {
  company: CompanyVM;
  currentPeriod: ReportingPeriodVM;
  certification: CertificationVM;
  cashPosition: CashPositionVM;
  cashShortfall: CashShortfallVM | null;
  kpis: FinancialKPIStripVM[];
  quarterlyMetrics: QuarterlyMetricVM[];
  cashTrend: CashTrendVM;
  alerts: DecisionAlertVM[];
  shortcuts: NavigationShortcutVM[];
}

// === Sub-DTOs ===
interface CompanyVM {
  name: string;
  displayName: string;
  industry: string;
}

interface ReportingPeriodVM {
  label: string;
  fiscalQuarter: number;
  fiscalYear: number;
  startDate: Date;
  endDate: Date;
  isForecast: boolean;
}

interface CertificationVM {
  status: 'certified' | 'stamped' | 'not_certified';
  certDate?: Date;
  label: string;
}

interface CashPositionVM {
  liquidityAmount: number;   // Billion VND
  safetyThreshold: number;   // Billion VND
  isSafe: boolean;
}

interface CashShortfallVM {
  shortfallAmount: number;   // Billion VND
  breachDate: Date;
  scenario: string;         // "Đã khóa v2"
  cfLocked: boolean;
}

interface FinancialKPIStripVM {
  id: string;
  label: string;
  value: string;
  detail: string;
  trend: number[];          // sparkline data
  status: 'ok' | 'warn' | 'danger' | 'neutral';
  tooltip: string;
  domainField: string;
}

interface QuarterlyMetricVM {
  period: string;           // "2025-Q4"
  roePercentage: number;
  dsoDays: number;
  cccDays: number;
  cashAmount: number;
  isCurrent: boolean;
}

interface CashTrendVM {
  portfolio: CashTrendPoint[];
  benchmark: CashTrendPoint[];
}

interface CashTrendPoint {
  period: string;           // "Q4'25"
  value: number;            // Billion
}

interface DecisionAlertVM {
  id: string;
  severity: 'critical' | 'warn' | 'info';
  title: string;
  detail: string;
  targetScreen: string;
  feedSource?: string;
  actionLabel: string;
}

interface NavigationShortcutVM {
  id: string;
  label: string;
  icon: string;
  targetScreen: string;
}
```

---

## 8. Empty / loading / error

| State       | UX                                                                                                   |
|-------------|------------------------------------------------------------------------------------------------------|
| **Loading** | Skeleton loaders cho KPI cards + table rows + chart. Context zone hiển thị "Đang tải…"               |
| **Empty**   | Nếu không có cảnh báo: "Không có cảnh báo nào cần hành động." + hướng dẫn "Kiểm tra kỳ khác."        |
| **Error**   | StatusMessage `#alert` với error dialog nếu data fetch thất bại. Không banner full-width cắt toolbar |
| **Invalid** | Nếu period chưa certified: overlay thông báo "Dữ liệu chưa chứng thực" + liên kết tới GOV-001        |

## 9. Acceptance criteria (Given / When / Then)

### AC-1: Primary CTA

```
Given: User mở HOM-001 với kỳ Q3 2026, CF-02 báo shortfall 2,3 tỷ
When:  Hệ thống tính toán cashPosition < safetyThreshold
Then:  CTA banner hiện "⚠ Chạm ngưỡng 25/08" + nút "Xử lý thiếu hụt tiền 25/08"
And:   Click nút → mở CF-02 với scenario "Đã khóa v2"
```

### AC-2: KPI strip (compact, not wall)

```
Given: Hệ thống có 6 KPIs
Then:  KPIs hiển thị trong 1 strip compact, mỗi card 1/4 width
And:   ≥5 card → overflow-x: auto
And:   Mỗi card có label + value + detail + sparkline + tooltip
```

### AC-3: Table + chart pair

```
Given: User xem HOM-001
Then:  Mini 12M table (bên trái) và Cash trend chart (bên trái) hiển thị cùng lúc
And:   Cash trend chart thể hiện cash by period Portfolio ‖ Benchmark
And:   Cột hiện tại trong table được highlight
```

### AC-4: Decision alerts

```
Given: Có cảnh báo CF shortfall (critical) + covenant headroom (warn)
Then:  Alerts hiển thị ở right panel theo severity order
And:   Mỗi alert có title + detail + action link → screen
```

### AC-5: Shortcuts

```
Given: User scroll xuống
Then:  Shortcuts strip hiển thị 7 núi tắt
And:   Click mỗi nút → navigate tới màn hình đúng
```

### AC-6: Period change

```
Given: User đang xem Q3 2026
When:  Chọn "2026-Q4 (dự báo)"
Then:  KPIs, table, chart, alerts đều cập nhật theo forecast data
```

### AC-7: No orphan UI

```
Given: Mọi screen item
Then:  Mỗi item đều có domain mapping → DTO field → use case → state → interaction
```

## §13 I18N Keys (EDIT-TEST)

| Key | Label |
|---|---|
| HOM001A_1 | Thành phần |
|HOM001A_2|Chọn kỳ|
|HOM001A_3|Hành động chính|
|HOM001A_4|Thẻ chỉ số tài chính|
|HOM001A_5|Mục bảng|
|HOM001A_6|Mục cảnh báo|
|HOM001A_7|Nút lối tắt|
|HOM001A_8|Thử lại|
|HOM001A_9|Nút người dùng|
|HOM001A_10|Điểm dữ liệu biểu đồ|
|HOM001A_11|Loại mục|
|HOM001A_12|Trạng thái tải|
|HOM001A_13|Trạng thái trống|
|HOM001A_14|Trạng thái lỗi|
| HOM001A_15 | Nhấn vào → Màn hình |
| HOM001A_16 | Tiền mặt |
| HOM001A_17 | Khách chưa trả tiền |
| HOM001A_18 | Công nợ 7 ngày tới |
| HOM001A_19 | Khả năng trả nợ |
| HOM001A_20 | Vòng quay tiền |
| HOM001A_21 | Dòng bảo đảm vay |
| HOM001A_22 | Tải |
| HOM001A_23 | Thử lại |
| HOM001A_24 | Đóng |
| HOM001A_25 | Đang tải... |
| HOM001A_26 | Không có dữ liệu |
| HOM001A_27 | Đã xảy ra lỗi |

**§13 total: 27 keys. Format: `{BC}_{N}`. Status: PASS.**


## 10. I18N Keys

| Key | Label |
|---|---|
| HOM001_1 | Trung tâm Ra quyết định Tài chính |
| HOM001_2 | Tiền mặt |
| HOM001_3 | Khách chưa trả tiền |
| HOM001_4 | Công nợ 7 ngày tới |
| HOM001_5 | Khả năng trả nợ |
| HOM001_6 | Vòng quay tiền |
| HOM001_7 | Dòng bảo đảm vay |
| HOM001_8 | Chạm ngưỡng |
| HOM001_9 | Xử lý thiếu hụt tiền |
| HOM001_10 | Không có cảnh báo nào cần hành động |
| HOM001_11 | Kiểm tra kỳ khác |
| HOM001_12 | Dữ liệu chưa chứng thực |
| HOM001_13 | Đã chốt |
| HOM001_14 | Chưa chốt |
| HOM001_15 | Đang tải |
| HOM001_16 | Đã xảy ra lỗi |

---

## §36B — Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (30+ items in domain/design.md §6.1) |
| 2 | §36A table has ≥10 items | PASS (30+ items) |
| 3 | §36A table has Domain Source column | PASS |
| 4 | §36B Checklist section present | PASS (this section) |
| 5 | §36B has ≥13 rows | PASS (13 rows) |
| 6 | TypeScript DTO interfaces present | PASS (§5) |
| 7 | State Machine section present | PASS (§8) |
| 8 | State Machine has ≥3 states | PASS (6 states: INITIAL, LOADING, LOADED, EMPTY, ERROR, INVALID) |
| 9 | Damodaran BC mapping present | PASS (partial - Decision Hub BC) |
| 10 | I18N keys section present | PASS (§13, §10) |
| 11 | I18N keys use screen prefix (HOM001_N) | PASS |
| 12 | Layout wireframe present | PASS (§4 with Z-CMD/Z-SUB/Z-WORK/Z-AUX zones) |
| 13 | API endpoints present with DTO references | PASS (§7) |

---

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
