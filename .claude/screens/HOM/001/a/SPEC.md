# HOM-001 — Trung tâm Ra quyết định Tài chính

|                 |                                                    |
|-----------------|----------------------------------------------------|
| **Loại**        | Main                                               |
| **Phân hệ**     | HOM (Home / Decision Hub)                          |
| **Parent**      | — (entry point)                                    |
| **Menu**        | Sidebar → "Trung tâm quyết định"                   |
| **Priority**    | P0                                                 |
| **Độ chín**     | A                                                  |
| **Screen Type** | S1 — Decision + Hub                                |
| **Pattern**     | SDL-A (Decision Dashboard + Hub) · FB-17 Decision Dashboard                   |
| **Density**     | D1                                                 |

---

## §1 Mục đích

HOM-001 là trung tâm ra quyết định tài chính duy nhất cho ban giám đốc tài chính. Màn hình này tổng hợp các tín hiệu quyết định then chốt (thanh khoản, covenant, cảnh báo dòng tiền) và điểm dẫn tới các màn hình chuyên sâu xử lý từng vấn đề. Mục tiêu: **biết ngay vấn đề gì cần hành động và hành động ngay**.

---

## §2 User story

> Là **Trưởng phòng Tài chính**, tôi muốn **thấy tổng quan các rủi ro tài chính công ty và cảnh báo quyết định ngay khi đăng nhập**, để **ưu tiên xử lý vi phạm/ngưỡng và điều hướng tới màn hình chuyên sâu** trong vòng 3 click.

---

## §3 Điều kiện vào / Deep-link

### Điều kiện vào

- Người dùng đã xác thực với vai trò `CFO` / `FinanceManager`
- Hệ thống đã tải dữ liệu kỳ hiện tại (Q3 2026)
- Dữ liệu đã được chứng thực (cert status = `certified` hoặc `stamped`)

### Deep-link

- `goToScreen('cf-02')` → CF-002 — Dòng tiền: Dự báo (xử lý thiếu hụt CF)
- `goToScreen('cfo-02')` → CFO-002 — Covenant (headroom ICR)
- `goToScreen('cfo-01')` → CFO-001 — ROE/Dupont
- `goToScreen('tsx-01')` → TSX-001 — Workspace Đa kỳ
- `goToScreen('form-01')` → FRM-001 — Thư viện công thức
- `goToScreen('cf-01')` → CF-001 — Bảng điều khiển Dòng tiền
- `goToScreen('apar-01')` → APAR-001 — Phải thu quá hạn
- `goToScreen('data-01')` → DAT-001 — Nguồn số
- `goToScreen('gov-01')` → GOV-001 — Chứng thực số

### 3.1 Quan hệ điều hướng (Navigation Model)

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: — (entry point, màn hình gốc) |
| **Điều hướng (Navigation)** | Entry points: Sidebar menu "Trung tâm quyết định", deep-link từ notification system, redirect sau login CFO |
| **Ngữ cảnh (Context Contract)** | `inherits`: global company context, current period, certification status<br>`requiredParams`: `periodId` (ReportingPeriodVO.id)<br>`restoreOnBack`: true — khôi phục period selector, scroll position, alert focus |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-A / T1 — Decision Dashboard + Hub: KPI Strip + Decision Alerts (PRIMARY anchor) + Navigation Shortcuts. Phù hợp vì task = đọc tổng quan tín hiệu quyết định rồi điều hướng tới màn chuyên sâu; không phải CRUD master (SDL-A thuần) hay filter + multi result (SDL-B).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Company · Period selector · Cert badge · User | R06 |
| Z-SUB | Below Z-CMD | PRIMARY CTA banner + KPI strip (6 cards) | R07, R08 |
| Z-WORK | Center | LEFT: mini 12M table + cash trend chart · RIGHT: decision alerts (PRIMARY) | R09 |
| Z-AUX | Bottom | Shortcuts strip (7 deep-links) | R27 |

### 4.3 Wireframe

```
┌─ Z-CMD ────────────────────────────────────────────────────┐
│ [Company: ABC] [Period: Q3 2026 ▼] [Cert: ✓ Đã chốt 22/09] [User] │
├─ Z-SUB ──────────────────────────────────────────────────────┤
│ ┌─ PRIMARY CTA BANNER ──────────────────────────────────────┐  │
│ │ ⚠ CHẠM NGƯỠNG 25/08/2026 — THIẾU 2,3 TỶ ĐỒNG          │  │
│ │ [PRI Xử lý thiếu hụt tiền 25/08] → CF-02                  │  │
│ └────────────────────────────────────────────────────────────────┘  │
│ ┌─ KPI STRIP (6 cards) ─────────────────────────────────────┐  │
│ │ [Tiền mặt 154.23B] [Khách chưa trả 89.5B] [Công nợ 7 ngày 12.3B]  │
│ │ [Khả năng trả nợ 2.1x] [Vòng quay tiền 45d] [Dòng bảo đảm 1.8x]  │
│ └────────────────────────────────────────────────────────────────┘  │
├─ Z-WORK ──────────────────────────────────────────────────────┤
│ ┌─ LEFT: MINI 12M TABLE ────────────────────────────────────┐  │
│ │ Period │ ROE % │ DSO │ CCC │ Cash (B) │                          │  │
│ │ 2025-Q4│ 12.5  │ 22  │ 45  │ 145.3    │ ← current              │  │
│ │ 2026-Q1│ 13.1  │ 20  │ 42  │ 152.1    │                          │  │
│ └────────────────────────────────────────────────────────────────┘  │
│ ┌─ LEFT: CASH TREND CHART ──────────────────────────────────┐  │
│ │ Line: Cash by period (Portfolio ‖ Benchmark)                │  │
│ │ X-axis: Quarters · Y-axis: Billion VND                     │  │
│ └────────────────────────────────────────────────────────────────┘  │
│ ┌─ RIGHT (PRIMARY): DECISION ALERTS ────────────────────────┐  │
│ │ ALERT Critical: Chạm ngưỡng 25/08 — thiếu 2,3 tỷ (CF-02 v2)  │  │
│ │   [CTA Xử lý ngay → CF-02]                                       │  │
│ │ ALERT Warn: ICR headroom 15% — near threshold (CFO-02)          │  │
│ │   [CTA Xem chi tiết → CFO-02]                                   │  │
│ │ ALERT Info: 3 partners overdue >30 days (APAR-001)              │  │
│ │   [CTA Xem aging → APAR-001]                                     │  │
│ └────────────────────────────────────────────────────────────────┘  │
├─ Z-AUX ──────────────────────────────────────────────────────┤
│ [CF-01] [CF-02] [CFO-01] [CFO-02] [TSX-01] [FRM-01] [DAT-01]  │
└───────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| companyHeader | Z-CMD | text | ✓ | S | readonly |
| periodSelector | Z-CMD | [▼] | ✓ | M | options = availablePeriods |
| certBadge | Z-CMD | badge | ✓ | S | certified / stamped / not_certified |
| userButton | Z-CMD | button | — | S | session menu |
| primaryCtaBanner | Z-SUB | banner | ✓ | L | visible khi cashShortfall ≠ null |
| primaryCtaButton | Z-SUB | [PRI] | ✓ | M | → CF-02 |
| kpiStrip | Z-SUB | KPI strip 6 cards | ✓ | L | overflow-x: auto khi ≥5 card |
| kpiCard | Z-SUB | KPI card | ✓ | M | click → detail screen |
| mini12mTable | Z-WORK | table | ✓ | M | 12M quarters; current row highlighted |
| cashTrendChart | Z-WORK | chart line | ✓ | M | Portfolio ‖ Benchmark |
| alertList | Z-WORK | alert list | ✓ | L | severity order: critical → warn → info |
| alertItem | Z-WORK | alert card | ✓ | M | title + detail + CTA |
| alertCta | Z-WORK | [PRI] in alert | ✓ | S | → targetScreen |
| shortcutsStrip | Z-AUX | shortcut strip | — | L | 7 deep-links |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| periodSelector | change | reload all | GET /home/decision-center?periodId= | LOADING → LOADED | HOM001_15 |
| primaryCtaButton | click | navigate | — | → CF-02 | HOM001_9 |
| kpiCard | click | drill | — | → detail screen | HOM001_2…7 |
| miniTableRow | click | sync chart | — | LOADED (chart synced) | — |
| alertItem / alertCta | click | navigate | — | → targetScreen | HOM001_8 |
| shortcutButton | click | navigate | — | → targetScreen | — |
| retryButton | click | retry fetch | GET /home/decision-center | LOADING → LOADED / ERROR | HOM001_16 |

### 4.6 Exceptions

Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.

### 4.7 ALGO Mapping in Wireframe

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

**UI detail (field-level):**

- Card KPI: 1/4 width, `overflow-x: auto` khi ≥5 card (compact strip, không wall).
- Bảng + chart pair: luôn hiện cùng lúc (LEFT pane).
- Mỗi alert có primary action rõ ràng (CTA → target screen).
- `max-width: 1400px` (analysis desk), `--uk-app-gap: 15px` section gap.
- Period chưa certified → overlay "Dữ liệu chưa chứng thực" + liên kết GOV-001.

---

### Domain Alignment Notes (§4.3 → domain/design.md):

| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Company + Period selector | Company / ReportingPeriodVM | Global context; changes reload all data |
| Cert badge | Certification.status | Certified / Stamped / Not certified |
| Primary CTA Banner | CashShortfallVM | Visible when ClosingBalance < NguongAnToan (NgayChamNguong != null) |
| CTA: Xu ly thieu hut | CAS-002 (13-week forecast) | Nav to CAS-002 with scenario for breach date |
| KPI: Tien mat | CashPosition.liquidityAmount | TongSoDuKhaDung from CAS-001 |
| KPI: Khach chua tra | FinancialKPIStripVM | AR overdue amount |
| KPI: Cong no 7 ngay | FinancialKPIStripVM | AP due within 7 days |
| KPI: Kha nang tra no | FinancialKPIStripVM | Current Ratio or ICR |
| KPI: Vong quay tien | FinancialKPIStripVM | Cash Conversion Cycle |
| KPI: Dong bao dam vay | FinancialKPIStripVM | Debt service coverage ratio |
| Mini 12M table | QuarterlyMetricVM[] | 12 months of ROE / DSO / CCC / Cash per quarter |
| Cash trend chart | CashTrendVM | ECharts line: Portfolio vs Benchmark (VN-Index) |
| Alert: Cash shortfall | CashShortfallVM | From CAS-002 NgayChamNguong / TienThieuHutToiDa |
| Alert: Covenant headroom | DecisionAlertVM | From CFN-002 covenant monitoring (ICR, Debt/EBITDA) |
| Alert: AP aging | DecisionAlertVM | From APAR-001: partners overdue > 30 days |
| Shortcuts strip | NavigationShortcutVM[] | 7 deep-links to key screens |
| Uncertified overlay | dataHash | If period not certified: overlay + link to GOV-001 |
| Scenario indicator | ScenarioVM | Shows locked/unlocked version indicator |

### §4.3 → §5 field mapping:

| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Company | company | HomeDecisionCenterVM.company |
| Period selector | currentPeriod | HomeDecisionCenterVM.currentPeriod |
| Cert badge | certification.status | HomeDecisionCenterVM.certification |
| Primary CTA | cashShortfall | CashShortfallVM |
| KPI strip | kpis[] | FinancialKPIStripVM[] |
| Mini table | quarterlyMetrics[] | QuarterlyMetricVM[] |
| Cash chart | cashTrend | CashTrendVM |
| Alert list | alerts[] | DecisionAlertVM[] |
| Shortcuts | shortcuts[] | NavigationShortcutVM[] |

### 4.8 IA Review

Layout described in §4.2–§4.3 is judged against SDL rules (R06–R27). All zones declared (Z-CMD, Z-SUB, Z-WORK, Z-AUX); no orphan zones. Density D1 (analysis desk) with max-width 1400px.

| Alternative considered | Rejected reason |
|---|---|
| SDL-B (filter + multi-result) | HOM is decision hub, not filter-driven query; SDL-A fits read-and-navigate task |
| Wall of KPIs | Violates compact strip rule (R08); 6 cards in one strip with overflow-x |

Verdict: IA coherent for decision-hub task; no changes required. Status: PASS.

### 4.9 Financial UX Fit

Archetype: **decision dashboard** (closest to performance attribution / scenario analysis family). Presentation form (KPI strip + alerts + shortcuts) judged appropriate for CFO decision task; compact KPI strip (not wall) per SDL. Status: PASS.

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|---|---|---|---|---|
| `Company` | Công ty | Text | ✓ | CompanyVM.displayName |
| `Period` | Kỳ | Dropdown | ✓ | ReportingPeriodVM |
| `CertStatus` | Chứng thực | Badge | ✓ | CertificationVM.status |
| `PrimaryCTA` | CTA thiếu hụt | Banner + [PRI] | ✓ | CashShortfallVM |
| `KpiStrip` | 6 KPI | KPI cards | ✓ | FinancialKPIStripVM[] |
| `Mini12mTable` | 12M metrics | Table | ✓ | QuarterlyMetricVM[] |
| `CashTrend` | Cash trend | Chart line | ✓ | CashTrendVM |
| `Alerts` | Decision alerts | Alert cards | ✓ | DecisionAlertVM[] |
| `Shortcuts` | Lối tắt | Shortcut strip | — | NavigationShortcutVM[] |

---

## §6 Hành động

| Nút | Kết quả | Quyền | Use Case |
|---|---|---|---|
| Period selector | Reload all data for new period | CFO, FinanceManager | UC-HOM-002 |
| Primary CTA button | Navigate to CF-02 | CFO, FinanceManager | UC-HOM-003 |
| KPI card | Drill to relevant detail screen | CFO, FinanceManager | UC-HOM-005 |
| Mini table row | Sync chart to period | CFO, FinanceManager | UC-HOM-001 |
| Alert item / CTA | Navigate to target screen | CFO, FinanceManager | UC-HOM-004 |
| Shortcut button | Navigate to target screen | CFO, FinanceManager | UC-HOM-006 |
| Retry button | Retry data fetch | CFO, FinanceManager | UC-HOM-001 |
| User button | Open session menu | CFO, FinanceManager | UC-HOM-001 |

**KPI → màn hình chi tiết:**

| KPI | Nhấn vào → Màn hình |
|---|---|
| Tiền mặt | CF-001 — Bảng điều khiển tiền mặt |
| Khách chưa trả tiền | APAR-001 — Nợ phải thu quá hạn |
| Công nợ 7 ngày tới | CF-001 — Bảng điều khiển tiền mặt |
| Khả năng trả nợ | CFO-001 — Lợi nhuận / Chi phí |
| Vòng quay tiền | CFO-001 — Vòng quay tiền |
| Dòng bảo đảm vay | CFO-002 — Covenant |

**Action Contracts (mỗi action phải có):**

| Field | Value |
|---|---|
| actionId | HOM001_periodChange |
| label (i18n key) | HOM001_5 |
| actionType | filter |
| sourceScreen | HOM-001 |
| target | self (reload) |
| visibilityCondition | always |
| enabledCondition | periodId ≠ currentPeriodId |
| inputContext | { periodId: string } |
| expectedResult | HomeDecisionCenterVM refreshed |
| errorState | ERROR state + toast |
| evidence | §6 table row 1, UC-HOM-002 |

| Field | Value |
|---|---|
| actionId | HOM001_primaryCTA |
| label (i18n key) | HOM001_15 |
| actionType | navigate |
| sourceScreen | HOM-001 |
| target | CF-002 |
| visibilityCondition | cashShortfall ≠ null |
| enabledCondition | true |
| inputContext | { scenario: "LOCKED_V2", breachDate: Date } |
| expectedResult | CF-002 opened with scenario context |
| errorState | navigate fallback + toast |
| evidence | §6 table row 2, UC-HOM-003 |

| Field | Value |
|---|---|
| actionId | HOM001_kpiDrill |
| label (i18n key) | HOM001_17 (per KPI) |
| actionType | navigate |
| sourceScreen | HOM-001 |
| target | per KPI navigationTarget |
| visibilityCondition | kpi.navigationTarget ≠ null |
| enabledCondition | true |
| inputContext | { kpiId: string, periodId: string } |
| expectedResult | Detail screen opened with period context |
| errorState | navigate fallback + toast |
| evidence | §6 KPI mapping table, UC-HOM-005 |

| Field | Value |
|---|---|
| actionId | HOM001_alertAction |
| label (i18n key) | HOM001_69 / HOM001_70 |
| actionType | navigate |
| sourceScreen | HOM-001 |
| target | alert.targetScreen |
| visibilityCondition | alert.targetScreen ≠ null |
| enabledCondition | true |
| inputContext | { alertId: string, feedSource: string } |
| expectedResult | Target screen opened with alert context |
| errorState | navigate fallback + toast |
| evidence | §6 table row 5, UC-HOM-004 |

| Field | Value |
|---|---|
| actionId | HOM001_shortcutNavigate |
| label (i18n key) | HOM001_72…78 |
| actionType | navigate |
| sourceScreen | HOM-001 |
| target | shortcut.targetScreen |
| visibilityCondition | true |
| enabledCondition | true |
| inputContext | { shortcutId: string } |
| expectedResult | Target screen opened |
| errorState | navigate fallback + toast |
| evidence | §6 table row 6, UC-HOM-006 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Endpoints

| Method | Resource | Description |
|------|----------|-------------|
| GET | `/home/decision-center?periodId=` | Full decision-center VM (KPIs, table, chart, alerts, shortcuts) |

### 7.2 Request DTO

```typescript
interface HomeDecisionCenterRequest {
  periodId: string;
  companyId?: string;        // optional: from session context
  includeForecast?: boolean; // default: true
}
```

### 7.3 Result DTO

```typescript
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
  isForecast?: boolean;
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

## §8 Empty / Error states

| State | UX |
|-------|-----|
| **Loading** | Skeleton loaders cho KPI cards + table rows + chart. Context zone hiển thị "Đang tải…" |
| **Empty** | Nếu không có cảnh báo: "Không có cảnh báo nào cần hành động." + hướng dẫn "Kiểm tra kỳ khác." |
| **Error** | StatusMessage `#alert` với error dialog nếu data fetch thất bại. Không banner full-width cắt toolbar |
| **Invalid** | Nếu period chưa certified: overlay thông báo "Dữ liệu chưa chứng thực" + liên kết tới GOV-001 |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount + fetch
    LOADING --> LOADED: success
    LOADING --> ERROR: failure
    LOADED --> LOADING: periodChange
    LOADED --> EMPTY: alerts == []
    LOADED --> INVALID: period not certified
    ERROR --> LOADING: retry
    EMPTY --> LOADING: periodChange
    INVALID --> LOADING: periodChange
```

| State | Trigger | UI |
|-------|---------|-----|
| `INITIAL` | Screen mount | Skeleton placeholder |
| `LOADING` | GET decision-center in-flight | Skeleton KPI cards + table rows + chart + alerts |
| `LOADED` | HomeDecisionCenterVM received | KPI strip + table + chart + alerts populated |
| `EMPTY` | LOADED với `alerts = []` | "Không có cảnh báo nào cần hành động." + "Kiểm tra kỳ khác." |
| `ERROR` | API failure | StatusMessage `#alert` + error dialog + [Retry] |
| `INVALID` | Period chưa certified | Overlay "Dữ liệu chưa chứng thực" + link GOV-001 |

**States required (PASS): INITIAL, LOADING, LOADED, ERROR — 4/4 present. EMPTY, INVALID = domain-specific extensions.**

---

## §10 §36A Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts. **Xem chi tiết tại: `domain/design.md` §6.1 Screen Item Traceability (27 items).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (27 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to HomeDecisionCenterVM sub-DTOs |
| 3 | §36A Use Case column filled | PASS | UC-HOM-001…006 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.2, §7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states (INITIAL/LOADING/LOADED/ERROR/EMPTY/INVALID) |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 5 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 95 keys `HOM001_N` vi/en paired |
| 13 | §14 Liên kết (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| HOM | KPI Strip Projection | 6 decision KPIs (cash · AR overdue · AP due 7d · ICR · CCC · debt service) | Damodaran Ch.2 (Financial Metrics) | kpiCash…kpiDebtService |
| HOM | Cash Trend Analysis | Cash by period, Portfolio ‖ Benchmark | Damodaran Ch.2 (Cash Flow) | cashTrendChart |
| HOM | Headroom % | (ICR actual − covenant threshold) / covenant threshold × 100 | Damodaran Ch.4 (WACC & Covenant) | kpiIcr |
| HOM | Alert Severity Ranking | critical → warn → info ordering | Industry standard (management dashboards) | alertCashShortfall / alertCovenantHeadroom / alertApAging |
| HOM | Navigation Hub | Shortcuts → bounded-context screens (CF/CFO/TSX/FRM/DAT) | Internal architecture | shortcutsStrip |

**Total: 5 BC mappings. Target: >= 5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "HOM001_1": "Trung tâm Ra quyết định Tài chính",
  "HOM001_2": "ABC",
  "HOM001_3": "Công ty TNHH Đầu tư và Thương mại ABC",
  "HOM001_4": "Kỳ",
  "HOM001_5": "Chọn kỳ báo cáo",
  "HOM001_6": "Nguyễn Văn A",
  "HOM001_7": "mở menu",
  "HOM001_8": "✓ Đã chốt (22/09)",
  "HOM001_9": "Chứng thực",
  "HOM001_10": "Hành động cần thiết",
  "HOM001_11": "Ngày",
  "HOM001_12": "có thiếu",
  "HOM001_13": "tỷ",
  "HOM001_14": "vì các khoản dòng tiền đã bị khóa",
  "HOM001_15": "Xử lý thiếu hụt tiền",
  "HOM001_16": "→",
  "HOM001_17": "Xem chi tiết",
  "HOM001_18": "Chỉ số tài chính",
  "HOM001_19": "Tiền mặt",
  "HOM001_20": "Đủ tiền cho các nợ cần trả",
  "HOM001_21": "Chưa đủ để trả hết nợ hiện tại",
  "HOM001_22": "Tiền mặt khả dụng hôm nay. Cần giữ ít nhất 120 tỷ để an toàn.",
  "HOM001_23": "Khách chưa trả tiền",
  "HOM001_24": "ngày",
  "HOM001_25": "mục tiêu",
  "HOM001_26": "Khách chưa trả tiền. Trung bình",
  "HOM001_27": "ngày để thu được một khoản, cao hơn mục tiêu 20 ngày.",
  "HOM001_28": "Công nợ cần trả trong 7 ngày",
  "HOM001_29": "ngân sách",
  "HOM001_30": "Phải trả trong 7 ngày tới. Chiếm 89% ngân sách, vẫn trong phạm vi an toàn.",
  "HOM001_31": "Khả năng trả nợ",
  "HOM001_32": "Đo lường khả năng trả các nợ ngắn hạn. Tài sản lưu động / Nợ phải trả =",
  "HOM001_33": "Vòng quay tiền",
  "HOM001_34": "Vòng quay tiền hoạt động: Thời gian thu tiền - thời gian trả tiền =",
  "HOM001_35": "ngày. Mục tiêu ≤ 60 ngày.",
  "HOM001_36": "Dòng bảo đảm vay",
  "HOM001_37": "10–25% (Cần theo dõi)",
  "HOM001_38": "≥ 25% (Tốt)",
  "HOM001_39": "< 10% (Nguy cơ vi phạm)",
  "HOM001_40": "Khoảng trống còn lại trước khi vi phạm điều khoản vay. Cảnh báo khi dưới 25%.",
  "HOM001_41": "trạng thái tốt",
  "HOM001_42": "cảnh báo",
  "HOM001_43": "nghiêm trọng",
  "HOM001_44": "trạng thái bình thường",
  "HOM001_45": "Bảng số liệu 12 tháng",
  "HOM001_46": "Mỗi hàng là một kỳ",
  "HOM001_47": "Kỳ",
  "HOM001_48": "Lợi nhuận ròng (%)",
  "HOM001_49": "Thời gian thu tiền trung bình (ngày)",
  "HOM001_50": "Vòng quay (ngày)",
  "HOM001_51": "Tiền (tỷ)",
  "HOM001_52": "(dự báo)",
  "HOM001_53": "Bảng số liệu tài chính 12 tháng theo từng kỳ",
  "HOM001_54": "Xu hướng tiền mặt 12 tháng",
  "HOM001_55": "━━ Số tiền thực tế có",
  "HOM001_56": "— — So với mục tiêu chuẩn",
  "HOM001_57": "Câu hỏi: Số tiền thực có đang tăng so với mục tiêu không?",
  "HOM001_58": "Đường đứt màu đỏ = ngày 25/08 đã vi phạm ngưỡng",
  "HOM001_59": "Biểu đồ số tiền mặt thực tế so với mục tiêu",
  "HOM001_60": "Biểu đồ xu hướng tiền mặt 4 kỳ",
  "HOM001_61": "Cảnh báo cần hành động",
  "HOM001_62": "⚠ Thiếu tiền mặt",
  "HOM001_63": "Ngày 25/08 đã vi phạm ngưỡng — công ty cần thêm 2,3 tỷ để trả hết nợ.",
  "HOM001_64": "Từ hệ thống cảnh báo nợ phải thu",
  "HOM001_65": "⚠ Dòng bảo đảm vay còn thấp",
  "HOM001_66": "Khoản bảo đảm vay còn 22% (cảnh báo ở 25%). Hãy hành động trước khi vi phạm cam kết vay.",
  "HOM001_67": "✓ Không có cảnh báo",
  "HOM001_68": "Tất cả dữ liệu đã cập nhật mới (≤ 3 ngày). Báo cáo đã được chứng thực.",
  "HOM001_69": "Xem chi tiết",
  "HOM001_70": "Xem chi tiết",
  "HOM001_71": "Truy cập nhanh:",
  "HOM001_72": "🔍 Lợi nhuận / Chi phí",
  "HOM001_73": "📊 Theo dõi nhiều kỳ",
  "HOM001_74": "ƒ Công thức tài chính",
  "HOM001_75": "💰 Quản lý tiền mặt",
  "HOM001_76": "📈 Quản lý nợ phải thu",
  "HOM001_77": "📁 Nguồn số liệu",
  "HOM001_78": "⚙ Chứng thực số",
  "HOM001_79": "Đang tải dữ liệu…",
  "HOM001_80": "Không có cảnh báo nào cần hành động.",
  "HOM001_81": "Chọn kỳ khác để kiểm tra.",
  "HOM001_82": "Không thể tải dữ liệu. Vui lòng thử lại.",
  "HOM001_83": "🔄 Thử lại",
  "HOM001_84": "·",
  "HOM001_85": "Đã chốt",
  "HOM001_86": "25/08 — Đã vi phạm",
  "HOM001_87": "Đã khóa v1",
  "HOM001_88": "Đã khóa v2",
  "HOM001_89": "Tối ưu",
  "HOM001_90": "·",
  "HOM001_91": "tỷ",
  "HOM001_92": "Đã chọn",
  "HOM001_93": ". Biểu đồ sẽ cập nhật theo.",
  "HOM001_94": "tỷ",
  "HOM001_95": "HOM001: Ra quyết định + Trung tâm"
}
```

**§13 total: 95 keys. Format: `HOM001_{N}`. vi/en parity: PASS. Status: PASS (2026-01-14 audit fix).**

---

## §14 Liên kết

- **Parent**: — (entry point)
- **CF-01**: [CF-001](../CF/001/a/SPEC.md) — Bảng điều khiển Dòng tiền
- **CF-02**: [CF-002](../CF/002/a/SPEC.md) — Dự báo Dòng tiền
- **CFO-01**: [CFO-001](../CFO/001/a/SPEC.md) — ROE / Dupont
- **CFO-02**: [CFO-002](../CFO/002/a/SPEC.md) — Covenant
- **TSX-01**: [TSX-001](../TSX/001/a/SPEC.md) — Workspace Đa kỳ
- **FRM-01**: [FRM-001](../FRM/001/a/SPEC.md) — Thư viện công thức
- **APAR-01**: [APAR-001](../APAR/001/a/SPEC.md) — Phải thu quá hạn
- **DAT-01**: [DAT-001](../DAT/001/a/SPEC.md) — Nguồn số
- **GOV-01**: [GOV-001](../GOV/001/a/SPEC.md) — Chứng thực số
- **Domain design**: [domain/design.md](../../domain/design.md) §6.1 Screen Item Traceability

### 14.1 Context Contracts (hierarchy / cross-link / context)

| Target Screen | Link Type | Context Contract |
|---|---|---|
| CF-002 | Cross-link | inherits: periodId, companyId, scenario=LOCKED_V2; requiredParams: periodId, scenario; restoreOnBack: true |
| CFO-002 | Cross-link | inherits: periodId, companyId; requiredParams: periodId; restoreOnBack: true |
| CFO-001 | Cross-link | inherits: periodId, companyId; requiredParams: periodId; restoreOnBack: true |
| TSX-001 | Cross-link | inherits: periodId, companyId; requiredParams: periodId; restoreOnBack: true |
| FRM-001 | Cross-link | inherits: periodId, companyId; requiredParams: periodId; restoreOnBack: true |
| CF-001 | Cross-link | inherits: periodId, companyId; requiredParams: periodId; restoreOnBack: true |
| APAR-001 | Cross-link | inherits: periodId, companyId; requiredParams: periodId; restoreOnBack: true |
| DAT-001 | Cross-link | inherits: periodId, companyId; requiredParams: periodId; restoreOnBack: true |
| GOV-001 | Cross-link | inherits: periodId, companyId; requiredParams: periodId; restoreOnBack: true |

### 14.2 Acceptance criteria (Given / When / Then)

### AC-1: Primary CTA

```
Given: User mở HOM-001 với kỳ Q3 2026, CF-02 báo shortfall 2,3 tỷ
When:  Hệ thống tính toán cashPosition < safetyThreshold
Then:  CTA banner hiện "⚠ Chạm ngưỡng 25/08" + nút "Xử lý thiếu hụt tiền 25/08"
And:   Click nút → mở CF-002 với scenario "Đã khóa v2"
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
Then:  Shortcuts strip hiển thị 7 nút tắt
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