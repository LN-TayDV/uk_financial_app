# HOM-001 — Domain Design

> **Bounded Context**: HOM (Home / Decision Hub)
> **Screen mapping**: HOM-001 (root) → CF-001 / CF-002 / CFO-001 / CFO-002 / APAR-001 / DAT-001 / GOV-001 / PFL-001 / ANL-001 / ACC-001
> **Pattern**: R-fin-L-01 (Decision Dashboard) + R-fin-L-12 (Hub)
> **Aggregate Root**: `HomeDecisionCenter` · **Projection**: multi-BC read aggregate

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | HOM (Home / Decision Hub) |
| Sub-domain | Decision Dashboard (aggregate of all financial domains) |
| Sub-domain Type | Core (financial decision command center) |
| Business Logic Pattern | Domain Model (read projection / read model) |
| Architecture | Ports & Adapters (HOM consumes all other BCs via adapters) |
| Screen mapping | HOM-001 (root) → CF-001 (CF dashboard) / CF-002 (13-week forecast) / CFO-001 (Dupont/ROE) / CFO-002 (Z-Score/Covenant) / APAR-001 (Receivables) / DAT-001 (Input hub) / GOV-001 (Certification) / PFL-001 (Portfolio) / ANL-001 (Analysis) / ACC-001 (Cash accounts) |
| Child screens | None (HOM-001 is the root entry point) |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `DecisionCenterViewed` | HOM-001 screen opened by actor |
| `AnalysisPeriodChanged` | Period selector changed, all KPIs and alerts recalculated |
| `CashShortfallViewed` | Actor clicked a CRITICAL cash shortfall alert |
| `DetailNavigationTriggered` | Actor navigated from a KPI card or alert to a detail screen |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| Decision Hub | Single pane of glass for financial decision signals — aggregates KPIs and alerts from all BCs | SPEC.md HOM-001 §1 |
| Cash Position | Available liquidity vs. safety threshold (120B VND) | CF-002, fn-formula.md §2 |
| Current Ratio | Current Assets / Current Liabilities | fn-formula.md #1 |
| DSO | Days Sales Outstanding = (AR / Revenue) × 365 | fn-formula.md #38 |
| DIO | Days Inventory Outstanding = (Inventory / COGS) × 365 | fn-formula.md #39 |
| DPO | Days Payable Outstanding = (AP / COGS) × 365 | fn-formula.md #40 |
| CCC | Cash Conversion Cycle = DSO + DIO − DPO | fn-formula.md §2; STEP1_MASTER.md §B-3 |
| Headroom % | (ICR_actual − threshold) / threshold × 100 | CFO-002; fn-formula.md §2 |
| Z-Score | Altman Z-Score for bankruptcy prediction | CFO-002; fn-formula.md #235 |
| Certification Status | certified / stamped / not_certified | GOV-001 |
| Alert Severity | critical / warn / info | SPEC.md HOM-001 §4 |
| KPI Status | ok / warn / danger / neutral | SPEC.md HOM-001 §4 |
| Scenario | LOCKED_V1 / LOCKED_V2 / OPTIMIZED — determines CF-002 behavior | CF-002 |
| Decision Signal | Aggregated metric that triggers a decision action | SPEC.md HOM-001 §1 |

---

## 4. Value Objects

### CertificationStatus

| Value | i18n | Description |
|---|---|---|
| `certified` | Đã chứng thực | Period locked and certified |
| `stamped` | Đã đóng dấu | Period stamped externally |
| `not_certified` | Chưa chứng thực | Period in draft |

### AlertSeverity

| Value | i18n | Description |
|---|---|---|
| `critical` | Nghiêm trọng | Immediate action required |
| `warn` | Cảnh báo | Monitor and plan |
| `info` | Thông tin | FYI, no action |

### KPIStatus

| Value | i18n | Color | Condition |
|---|---|---|---|
| `ok` | Bình thường | green | Within threshold |
| `warn` | Cảnh báo | amber | Approaching threshold |
| `danger` | Nguy hiểm | red | Breached threshold |
| `neutral` | Trung lập | gray | No threshold applicable |

### ScenarioType

| Value | Description |
|---|---|
| `OPTIMIZED` | All KPIs within threshold |
| `LOCKED_V1` | Minor liquidity stress |
| `LOCKED_V2` | Severe cash shortfall, CF locked |

### ReportingPeriodVO

| Field | Type | Description |
|---|---|---|
| label | string | "Q3 2026" |
| fiscalQuarter | number | 1–4 |
| fiscalYear | number | e.g. 2026 |
| startDate | string | ISO date |
| endDate | string | ISO date |
| isForecast | boolean | true for projected periods |

### CashPositionVO

| Field | Type | Description |
|---|---|---|
| liquidityAmount | number | in billion VND |
| safetyThreshold | number | in billion VND (120) |
| currency | string | "VND" |
| isSafe | boolean | liquidityAmount >= safetyThreshold |

### CashShortfallVO

| Field | Type | Description |
|---|---|---|
| shortfallAmount | number | in billion VND |
| breachDate | string | ISO date |
| scenario | string | "Đã khóa v2" |
| cfLocked | boolean | true when CF scenario is locked |

### FinancialKPIStripVO

| Field | Type | Description |
|---|---|---|
| id | string | Domain field name |
| label | string | Localized label |
| value | string | Formatted value |
| detail | string | Status description |
| trend | number[] | 4-quarter sparkline |
| status | KPIStatus | ok / warn / danger / neutral |
| tooltip | string | Explanation text |
| domainField | string | DTO field on backend VM |

### QuarterlyMetricVO

| Field | Type | Description |
|---|---|---|
| period | string | "2025-Q4" |
| roePercentage | number | ROE (%) |
| dsoDays | number | DSO (days) |
| cccDays | number | CCC (days) |
| cashAmount | number | Cash position (billion) |
| isCurrent | boolean | Highlight current period |

### CashTrendVO

| Field | Type | Description |
|---|---|---|
| portfolio | CashTrendPoint[] | Company's cash by period |
| benchmark | CashTrendPoint[] | Industry average cash by period |

### CashTrendPoint

| Field | Type | Description |
|---|---|---|
| period | string | "Q4'25" |
| value | number | Billion VND |

### DecisionAlertVO

| Field | Type | Description |
|---|---|---|
| id | string | Unique alert ID |
| severity | AlertSeverity | critical / warn / info |
| title | string | Alert title |
| detail | string | Alert detail |
| targetScreen | string | Navigation target screen ID |
| feedSource | string | Source module, e.g. "Feed APAR" |
| actionLabel | string | Call-to-action label |

### NavigationShortcutVO

| Field | Type | Description |
|---|---|---|
| id | string | Screen ID |
| label | string | Localized label |
| icon | string | SVG icon name |
| targetScreen | string | Navigation target screen ID |

---

## 5. Entity & Aggregate Root

### HomeDecisionCenter (Aggregate Root / Read Model)

> HOM-001 is a **projection** aggregate — it has no write-side of its own.
> It is the read model assembled from multiple BCs (CF-002, CFO-001, CFO-002, APAR-001, GOV-001).
> The "aggregate root" here means the top-level identity of the read model.

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Screen identity | system |
| organizationId | UUID | required | Organization | user session |
| currentPeriod | ReportingPeriodVO | required | Active reporting period | GOV-001 |
| company | CompanyVO | required | Company context | user session |
| certification | CertificationVO | required | Period cert status | GOV-001 |
| cashPosition | CashPositionVO | required | Liquidity snapshot | CF-002 |
| cashShortfall | CashShortfallVO | null | Shortfall if unsafe | CF-002 |
| kpis | FinancialKPIStripVO[] | computed | 6 KPI cards | CFO-001 / CF-002 |
| quarterlyMetrics | QuarterlyMetricVO[] | computed | 12M mini table | CFO-001 / CF-002 |
| cashTrend | CashTrendVO | computed | Line chart data | CF-002 |
| alerts | DecisionAlertVO[] | computed | Sorted by severity | BR-HOM rules |
| shortcuts | NavigationShortcutVO[] | static | Navigation hub | Screen registry |

### DecisionAlert (entity — owned by HomeDecisionCenter)

| Field | Type | Validation | Description |
|---|---|---|---|
| id | string | unique | Alert identifier |
| severity | AlertSeverity | required | Severity level |
| title | string | required | Alert title |
| detail | string | required | Alert description |
| targetScreen | string | required | Navigation target |
| actionLabel | string | required | CTA label |
| resolved | boolean | default false | Alert dismissed |

---

## 6. Business Rules & Invariants

### BR-HOM-001: Cash Shortfall Detection

```
cashPosition.isSafe = (liquidityAmount >= safetyThreshold)
IF NOT isSafe:
    shortfallAmount = safetyThreshold − liquidityAmount
    breachDate = first date where cumulative cash < safetyThreshold
    scenario = "Đã khóa v2"
    cfLocked = true
```

### BR-HOM-002: DSO Status Threshold

```
IF dso <= 20  → status = 'ok'
IF 20 < dso <= 25  → status = 'warn'
IF dso > 25  → status = 'danger'
```

### BR-HOM-003: Current Ratio Threshold

```
IF currentRatio >= 1.5  → status = 'ok'
IF 1.2 <= currentRatio < 1.5  → status = 'warn'
IF currentRatio < 1.2  → status = 'danger'
```

### BR-HOM-004: CCC Threshold

```
IF ccc <= 45  → status = 'ok'
IF 45 < ccc <= 60  → status = 'warn'
IF ccc > 60  → status = 'danger'
```

### BR-HOM-005: Covenant Headroom Threshold

```
headroom% = (ICR_actual − ICR_threshold) / ICR_threshold × 100

IF headroom% >= 25  → status = 'ok'
IF 10 <= headroom% < 25  → status = 'warn'
IF headroom% < 10  → status = 'danger'
```

### BR-HOM-006: Alert Sorting

```
alerts SORTED BY severity:
  1. CRITICAL (severity order = 0)
  2. WARN (severity order = 1)
  3. INFO (severity order = 2)
WITHIN same severity: sort by id ascending
```

### BR-HOM-007: Data Freshness Check

```
lastUpdate = GET lastDataUpdateDate(periodId, companyId)
IF (today − lastUpdate) > 3 days → add INFO alert: "Dữ liệu có thể cũ"
```

### BR-HOM-008: Certification Gate

```
IF certification.status != 'certified':
    add CRITICAL alert: "Kỳ chưa được chứng thực — không thể ra quyết định trên dữ liệu chưa chứng thực"
```

### BR-HOM-009: Scenario Determination

```
IF cashPosition.isSafe = true → scenario = 'OPTIMIZED'
ELSE IF shortfallAmount < 5B → scenario = 'LOCKED_V1'
ELSE → scenario = 'LOCKED_V2'
```

### BR-HOM-010: Primary CTA Banner Visibility

```
ctaBanner VISIBLE WHEN:
  cashPosition.isSafe = false
  AND cfShortfall != null
  AND lockStatus = 'LOCKED'
```

### INV-HOM-001: cashPosition.isSafe = true  ⇔  cashShortfall = null
### INV-HOM-002: alerts sorted by severity: CRITICAL before WARN before INFO
### INV-HOM-003: quarterlyMetrics.isCurrent = true for exactly 1 element (or 0 if no match)
### INV-HOM-004: SUM(kpis) > 0 when company exists
### INV-HOM-005: kpis.trend.length = 4 (exactly 4 quarters of history)
### INV-HOM-006: each kpi.status ∈ {ok, warn, danger, neutral}
### INV-HOM-007: shortcut[i].targetScreen exists in screen registry

---

## 7. Domain State (LOCKED scenario)

**Scenario: HOM-001 opened with Q3 2026, CF-002 reports shortfall 2.3B VND, breach in Week 6, scenario = LOCKED_V2.**

```
HomeDecisionCenter {
  id: uuid-home-001
  organizationId: org-001
  currentPeriod: ReportingPeriodVO {
    label: "Q3 2026",
    fiscalQuarter: 3,
    fiscalYear: 2026,
    startDate: "2026-07-01",
    endDate: "2026-09-30",
    isForecast: false
  }
  company: CompanyVO {
    companyId: "org-001",
    name: "Công ty TNHH Đầu tư và Thương mại ABC",
    displayName: "ABC",
    industry: "retail"
  }
  certification: CertificationVO {
    status: "not_certified",
    label: "Chưa chứng thực"
  }
  cashPosition: CashPositionVO {
    liquidityAmount: 117.7,
    safetyThreshold: 120.0,
    currency: "VND",
    isSafe: false
  }
  cashShortfall: CashShortfallVO {
    shortfallAmount: 2.3,
    breachDate: "2026-08-25",
    scenario: "Đã khóa v2",
    cfLocked: true
  }
  kpis: [
    FinancialKPIStripVO { id: "liquidityAmount", label: "Tiền mặt",     value: "117.7 tỷ", status: "danger", ... },
    FinancialKPIStripVO { id: "dsoDays",         label: "PT quá hạn",   value: "25 ngày",  status: "warn",   ... },
    FinancialKPIStripVO { id: "plannedSpending7d",label: "AP 7 ngày",    value: "X tỷ",     status: "warn",   ... },
    FinancialKPIStripVO { id: "currentRatio",     label: "Current ratio", value: "1.35",     status: "warn",   ... },
    FinancialKPIStripVO { id: "cccDays",          label: "CCC",          value: "48 ngày",  status: "warn",   ... },
    FinancialKPIStripVO { id: "headroomPct",     label: "Headroom",     value: "13.6%",    status: "danger", ... }
  ]
  quarterlyMetrics: [
    QuarterlyMetricVO { period: "2025-Q3", roePct: 15.2, dso: 20, ccc: 42, cash: 142.1, isCurrent: false },
    QuarterlyMetricVO { period: "2025-Q4", roePct: 12.5, dso: 22, ccc: 45, cash: 145.3, isCurrent: false },
    QuarterlyMetricVO { period: "2026-Q1", roePct: 17.7, dso: 23, ccc: 44, cash: 138.2, isCurrent: false },
    QuarterlyMetricVO { period: "2026-Q2", roePct: 18.5, dso: 24, ccc: 46, cash: 119.0, isCurrent: true  },
    QuarterlyMetricVO { period: "2026-Q3", roePct: null,  dso: null, ccc: null, cash: 117.7, isCurrent: false }
  ]
  cashTrend: CashTrendVO {
    portfolio: [
      {period:"Q3'25", value:142.1}, {period:"Q4'25", value:145.3},
      {period:"Q1'26", value:138.2}, {period:"Q2'26", value:119.0}, {period:"Q3'26", value:117.7}
    ],
    benchmark: [
      {period:"Q3'25", value:135.0}, {period:"Q4'25", value:138.0},
      {period:"Q1'26", value:140.0}, {period:"Q2'26", value:136.0}, {period:"Q3'26", value:134.0}
    ]
  }
  alerts: [
    DecisionAlertVO { id: "alert-1", severity: "critical", title: "Kỳ chưa được chứng thực",          targetScreen: "GOV-001", ... },
    DecisionAlertVO { id: "alert-2", severity: "critical", title: "Thiếu hụt tiền mặt",             targetScreen: "CF-002",  ... },
    DecisionAlertVO { id: "alert-3", severity: "critical", title: "Headroom covenant thấp nghiêm trọng", targetScreen: "CFO-002", ... },
    DecisionAlertVO { id: "alert-4", severity: "warn",     title: "PT quá hạn cao",                targetScreen: "APAR-001", ... },
    DecisionAlertVO { id: "alert-5", severity: "warn",     title: "Headroom covenant giảm",         targetScreen: "CFO-002", ... }
  ]
  shortcuts: [
    NavigationShortcutVO { id: "CF-001",  label: "Dòng tiền",       icon: "cash-flow", targetScreen: "CF-001"  },
    NavigationShortcutVO { id: "CF-002",  label: "Dự báo CF",      icon: "forecast",  targetScreen: "CF-002"  },
    NavigationShortcutVO { id: "CFO-001", label: "Chỉ số TC",      icon: "ratio",     targetScreen: "CFO-001" },
    NavigationShortcutVO { id: "CFO-002", label: "Covenant",        icon: "covenant",  targetScreen: "CFO-002" },
    NavigationShortcutVO { id: "PFL-001", label: "Danh mục ĐT",   icon: "portfolio", targetScreen: "PFL-001" },
    NavigationShortcutVO { id: "ANL-001", label: "Phân tích",     icon: "analytics", targetScreen: "ANL-001" },
    NavigationShortcutVO { id: "ACC-001", label: "TT Tiền",        icon: "account",   targetScreen: "ACC-001" },
    NavigationShortcutVO { id: "APAR-001",label: "PT/PTTN",       icon: "receivable", targetScreen: "APAR-001"}
  ]
}
```

---

## 8. Domain Service

```typescript
// ── TypeScript signatures ──────────────────────────────────────────────

// Request / Command DTOs
interface HomeDecisionCenterRequest {
  periodId: string;
  companyId: string;
  includeForecast: boolean;
}

interface KPIStripRequest {
  periodId: string;
  companyId: string;
}

interface CashTrendRequest {
  periodId: string;
  companyId: string;
  lookbackQuarters: number;
}

interface AlertsRequest {
  periodId: string;
  companyId: string;
}

interface NavigationShortcutsRequest {
  role: 'CFO' | 'FINANCE_MANAGER' | 'ADMIN' | 'VIEWER';
}

// Result DTOs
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
  companyId: string;
  name: string;
  displayName: string;
  industry: string;
}

interface ReportingPeriodVM {
  label: string;
  fiscalQuarter: number;
  fiscalYear: number;
  startDate: string;
  endDate: string;
  isForecast: boolean;
}

interface CertificationVM {
  status: 'certified' | 'stamped' | 'not_certified';
  certDate?: string;
  label: string;
}

interface CashPositionVM {
  liquidityAmount: number;
  safetyThreshold: number;
  currency: string;
  isSafe: boolean;
}

interface CashShortfallVM {
  shortfallAmount: number;
  breachDate: string;
  scenario: string;
  cfLocked: boolean;
}

interface FinancialKPIStripVM {
  id: string;
  label: string;
  value: string;
  detail: string;
  trend: number[];
  status: 'ok' | 'warn' | 'danger' | 'neutral';
  tooltip: string;
  domainField: string;
}

interface QuarterlyMetricVM {
  period: string;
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
  period: string;
  value: number;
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

// ── Service interface ─────────────────────────────────────────────────

interface IHomeDecisionCenterService {
  /** UC-HOM-001: Load full decision center */
  getHomeDecisionCenter(req: HomeDecisionCenterRequest): Promise<HomeDecisionCenterVM>

  /** ALGO-002: Get KPI strip (6 cards) */
  getKPIStrip(req: KPIStripRequest): Promise<FinancialKPIStripVM[]>

  /** ALGO-003: Get cash trend chart data */
  getCashTrend(req: CashTrendRequest): Promise<CashTrendVM>

  /** ALGO-004: Generate decision alerts */
  getAlerts(req: AlertsRequest): Promise<DecisionAlertVM[]>

  /** ALGO-005: Get navigation shortcuts */
  getShortcuts(req: NavigationShortcutsRequest): Promise<NavigationShortcutVM[]>

  /** Evaluate BR-HOM-002..005 for all KPIs */
  evaluateKPIStatus(kpis: FinancialKPIStripVM[]): FinancialKPIStripVM[]

  /** Determine scenario from cash position */
  determineScenario(cashPosition: CashPositionVM): ScenarioType
}

// ── Algorithm references ──────────────────────────────────────────────

// ALGO-HOM-001-A: getHomeDecisionCenter
//   Orchestrates all sub-services, assembles full VM
//   File: fn.ctx/.../dom/home/home_decision_service.py
//   Inputs: periodId, companyId from session
//   Output: HomeDecisionCenterVM

// ALGO-HOM-001-B: evaluateKPIStatus
//   Applies BR-HOM-002..005 to each KPI
//   File: fn.ctx/.../dom/home/kpi_status_service.py
//   Inputs: raw ratio values from CFO-001
//   Output: KPI status (ok/warn/danger/neutral) per BR thresholds

// ALGO-HOM-001-C: getCashPosition
//   Delegates to CF-002 Cash Position adapter
//   File: fn.ctx/.../dom/home/cash_position_adapter.py
//   Inputs: periodId, companyId
//   Output: CashPositionVM, CashShortfallVM

// ALGO-HOM-001-D: determineScenario
//   BR-HOM-009: OPTIMIZED / LOCKED_V1 / LOCKED_V2
//   File: fn.ctx/.../dom/home/scenario_service.py
//   Inputs: cashPosition, shortfallAmount
//   Output: ScenarioType
```

---

## 9. Data Lineage

```
SOURCE BCs (via Ports & Adapters)
  ├── CF-002  → cashPosition, cashShortfall, cashTrend
  ├── CFO-001 → financial ratios (Current Ratio, DSO, DIO, DPO, CCC, ROE)
  ├── CFO-002 → covenant metrics (ICR, headroom%), Z-Score
  ├── GOV-001 → certification status, reporting period
  ├── APAR-001 → DSO, past-due AR alerts
  └── Screen Registry → shortcuts, navigation targets

        ↓ FormulaCatalog.calculateFinancialPosition(periodId, companyId)
        ↓ FormulaCatalog.calculateFinancialRatios(periodId, companyId)
        ↓ FormulaCatalog.calculateCashTrend(periodId, companyId)

INTERMEDIATE CALCULATIONS
  ├── cashPosition.liquidityAmount  = SUM(available cash accounts)             [CF-002]
  ├── cashPosition.safetyThreshold  = MAX(minimum balance rules)                [CF-002]
  ├── cashShortfall.shortfallAmount = safetyThreshold − liquidityAmount        [CF-002]
  ├── Current Ratio                  = CurrentAssets / CurrentLiabilities        [fn-formula.md #1]
  ├── DSO                           = (AR / Revenue) × 365                    [fn-formula.md #38]
  ├── DIO                           = (Inventory / COGS) × 365                [fn-formula.md #39]
  ├── DPO                           = (AP / COGS) × 365                       [fn-formula.md #40]
  ├── CCC                           = DSO + DIO − DPO                         [fn-formula.md §2; STEP1_MASTER.md §B-3]
  ├── Headroom%                     = (ICR_actual − threshold) / threshold × 100 [CFO-002; fn-formula.md §2]
  └── certification.status           = from GOV-001 hash chain                  [GOV-001]

        ↓ API: GET /api/decision-center/home

VIEW MODEL (HomeDecisionCenterVM)
  ├── company.{companyId, name, displayName, industry}
  ├── currentPeriod.{label, fiscalQuarter, fiscalYear, startDate, endDate, isForecast}
  ├── certification.{status, certDate, label}
  ├── cashPosition.{liquidityAmount, safetyThreshold, currency, isSafe}
  ├── cashShortfall.{shortfallAmount, breachDate, scenario, cfLocked}
  ├── kpis[0..5].{id, label, value, detail, trend, status, tooltip, domainField}
  ├── quarterlyMetrics[0..11].{period, roePercentage, dsoDays, cccDays, cashAmount, isCurrent}
  ├── cashTrend.{portfolio[], benchmark[]}
  ├── alerts[].{id, severity, title, detail, targetScreen, feedSource, actionLabel}
  └── shortcuts[0..7].{id, label, icon, targetScreen}

        ↓ Screen binding (HOM-001 index.vue)

SCREEN LAYOUT
  ├── Context Zone (L0)  → company, period, cert, user
  ├── Primary CTA (L1)   → cashShortfall (critical decision)
  ├── KPI Strip (L2)     → kpis[] (6 compact cards)
  ├── Mini Table (L3)    → quarterlyMetrics[] (12-month projection)
  ├── Cash Chart (L3)    → cashTrend (portfolio ‖ benchmark)
  ├── Decision Alerts (L4) → alerts[] (PRIMARY anchor)
  └── Shortcuts Hub (L5) → shortcuts[] (8 deep-links)
```

---

## §6.1 Screen Item Traceability

> **Screen**: HOM-001 — Trung tâm Ra quyết định Tài chính
> **Screen Type**: S1 (Decision) | **Density**: D1 | **Anchor**: Decision Alerts (right panel)
> **Screen Role**: main | **Pattern**: R-fin-L-01 + R-fin-L-12

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | companyLogo | DISPLAY | Company logo/brand | company.displayName | UC-HOM-001 | LOADED | — |
| 2 | companyName | DISPLAY | Legal entity name | company.name | UC-HOM-001 | LOADED | — |
| 3 | periodSelector | SELECT | Chọn kỳ báo cáo | HomeDecisionCenterRequest.periodId | UC-HOM-002 | IDLE | Change → reload all |
| 4 | certBadge | BADGE/STATUS | Trạng thái chứng thực kỳ | certification.status | UC-HOM-001 | LOADED | Color-coded |
| 5 | certBadgeDate | DISPLAY | Ngày chốt gần nhất | certification.certDate | UC-HOM-001 | LOADED | — |
| 6 | userButton | BUTTON | Menu người dùng | — | UC-HOM-001 | LOADED | Click → dropdown |
| 7 | ctaBanner | CONTAINER | Cảnh báo thiếu hụt tiền mặt | cashShortfall | UC-HOM-003 | HIDDEN/SHOWN | — |
| 8 | ctaIcon | SYMBOL | Mức độ nguy cấp | cashShortfall.severity | — | SHOWN | — |
| 9 | ctaTitle | DISPLAY | Nhãn hành động | — | — | SHOWN | — |
| 10 | ctaReason | DISPLAY | Chi tiết breach: ngày + số tiền | cashShortfall.breachDate, shortfallAmount | — | SHOWN | — |
| 11 | ctaButton | BUTTON | Xử lý thiếu hụt → CF-02 | cashShortfall | UC-HOM-003 | LOADED | Click → CF-002 |
| 12 | kpiStripContainer | CONTAINER | Strip 6 KPI cards | kpis[] | UC-HOM-001 | LOADING/LOADED | — |
| 13 | kpiCard | KPI/CARD | Chỉ số tài chính rút gọn | kpis[i] | UC-HOM-005 | LOADED | Click → detail screen |
| 14 | kpiLabel | DISPLAY | Tên chỉ số | kpis[i].label | — | LOADED | — |
| 15 | kpiValue | DISPLAY | Giá trị hiện tại | kpis[i].value | — | LOADED | — |
| 16 | kpiDetail | DISPLAY | Mô tả trạng thái | kpis[i].detail | — | LOADED | — |
| 17 | kpiSparkline | CHART | Xu hướng lịch sử | kpis[i].trend | — | LOADED | Hover → data point |
| 18 | kpiStatusBadge | BADGE/STATUS | Mức độ cảnh báo | kpis[i].status | — | LOADED | Color coding |
| 19 | miniTable | TABLE | Bảng số liệu 12 tháng | quarterlyMetrics[] | UC-HOM-001 | LOADING/LOADED | Hover row, click row |
| 20 | tableColPeriod | TABLE COL | Nhãn kỳ báo cáo | quarterlyMetrics.period | — | LOADED | — |
| 21 | tableColROE | TABLE COL | Tỷ lệ lợi nhuận | quarterlyMetrics.roePercentage | — | LOADED | — |
| 22 | tableColDSO | TABLE COL | Hiệu quả thu nợ (ngày) | quarterlyMetrics.dsoDays | — | LOADED | — |
| 23 | tableColCCC | TABLE COL | Vòng quay tiền (ngày) | quarterlyMetrics.cccDays | — | LOADED | — |
| 24 | tableColCash | TABLE COL | Số tiền mặt (tỷ) | quarterlyMetrics.cashAmount | — | LOADED | — |
| 25 | tableCurrentRow | DECORATION | Highlight kỳ hiện tại | quarterlyMetrics.isCurrent=true | — | LOADED | — |
| 26 | cashTrendChart | CHART | Xu hướng tiền theo thời gian | cashTrend | UC-HOM-001 | LOADING/LOADED/ERROR | Hover → tooltip |
| 27 | chartLegend | DECORATION | Nhận diện series | — | — | LOADED | — |
| 28 | chartBreachMarker | BADGE/STATUS | Ngày breach thanh khoản | cashShortfall.breachDate | — | LOADED | MarkLine red |
| 29 | alertsPanel | CONTAINER | Panel cảnh báo quyết định | alerts[] | UC-HOM-004 | LOADING/LOADED/EMPTY | — |
| 30 | alertItem | CONTAINER | Mục cần hành động | alerts[i] | UC-HOM-004 | LOADED | — |
| 31 | alertSeverityBorder | BADGE/STATUS | Mức độ cảnh báo | alerts[i].severity | — | LOADED | Color coding |
| 32 | alertTitle | DISPLAY | Tên vấn đề | alerts[i].title | — | LOADED | — |
| 33 | alertDetail | DISPLAY | Mô tả chi tiết | alerts[i].detail | — | LOADED | — |
| 34 | alertLink | BUTTON | Đi tới màn hình xử lý | alerts[i].targetScreen | UC-HOM-004 | LOADED | Click → target |
| 35 | shortcutsStrip | CONTAINER | Thanh điều hướng nhanh | shortcuts[] | UC-HOM-006 | LOADED | — |
| 36 | shortcutButton | BUTTON | Đi tới màn hình nhanh | shortcuts[i].targetScreen | UC-HOM-006 | LOADED | Click → target |
| 37 | loadingSkeleton | FEEDBACK | Đang tải dữ liệu | — | — | LOADING | Skeleton |
| 38 | emptyAlertsState | FEEDBACK | Không có cảnh báo nào | — | — | EMPTY | Domain message |
| 39 | errorState | FEEDBACK | Lỗi tải dữ liệu | — | — | ERROR | Error msg + retry |
| 40 | dataStaleOverlay | BADGE/STATUS | Dữ liệu chưa cập nhật | — | — | WARNING | Warning banner |

**Total: 40 items. Target: >= 30. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Layer | HOM-001 Mapping |
|---|---|
| **Bounded Context** | HOM (Home / Decision Hub) — read projection aggregate |
| **Aggregate Root** | HomeDecisionCenter (read-only projection from multiple BCs) |
| **Entity** | DecisionAlert (owned); NavigationShortcut (static) |
| **Value Objects** | ReportingPeriodVO, CertificationVO, CashPositionVO, CashShortfallVO, FinancialKPIStripVO, QuarterlyMetricVO, CashTrendVO, CashTrendPoint |
| **Enums** | AlertSeverity (critical/warn/info), KPIStatus (ok/warn/danger/neutral), CertificationStatus (certified/stamped/not_certified), ScenarioType (OPTIMIZED/LOCKED_V1/LOCKED_V2) |
| **Domain Events** | DecisionCenterViewed, AnalysisPeriodChanged, CashShortfallViewed, DetailNavigationTriggered |
| **Service** | IHomeDecisionCenterService (7 methods → 9 ALGO files) |
| **Invariants** | 7 invariants (INV-HOM-001 through INV-HOM-007) |
| **BR Rules** | BR-HOM-001 through BR-HOM-010 |
| **Consumed BCs** | CF-002 (Cash), CFO-001 (Ratios), CFO-002 (Covenant), GOV-001 (Certification), APAR-001 (DSO), Screen Registry (Navigation) |
| **Formula sources** | fn-formula.md #1 (Current Ratio), #38 (DSO), #39 (DIO), #40 (DPO), §2 (CCC), §B-3 (STEP1_MASTER.md); fn-formula.md §2 (Headroom), STEP1_MASTER.md §B-1 (WACC chain) |

---

## §6.3 I18N Key Coverage

| Key | VN | EN | Used In |
|---|---|---|---|
| HOM001.title | Trung tâm Ra quyết định Tài chính | Financial Decision Center | Screen header |
| HOM001.kpi.liquidity | Tiền mặt | Cash | KPI card label |
| HOM001.kpi.dso | PT quá hạn | Past-due receivables | KPI card label |
| HOM001.kpi.ap7d | AP 7 ngày | AP 7 days | KPI card label |
| HOM001.kpi.currentRatio | Current ratio | Current ratio | KPI card label |
| HOM001.kpi.ccc | CCC | Cash Conversion Cycle | KPI card label |
| HOM001.kpi.headroom | Headroom | Covenant headroom | KPI card label |
| HOM001.alert.critical | Nghiêm trọng | Critical | Alert badge |
| HOM001.alert.warn | Cảnh báo | Warning | Alert badge |
| HOM001.alert.info | Thông tin | Information | Alert badge |
| HOM001.alert.action | Xử lý | Handle | Alert action button |
| HOM001.cert.certified | Đã chứng thực | Certified | Cert badge |
| HOM001.cert.stamped | Đã đóng dấu | Stamped | Cert badge |
| HOM001.cert.not_certified | Chưa chứng thực | Not certified | Cert badge |
| HOM001.scenario.optimized | Tối ưu | Optimized | Scenario indicator |
| HOM001.scenario.locked_v1 | Khóa v1 | Locked v1 | Scenario indicator |
| HOM001.scenario.locked_v2 | Đã khóa v2 | Locked v2 | CTA banner |
| HOM001.cta.shortfall | Xử lý thiếu hụt tiền | Handle cash shortfall | CTA button |
| HOM001.table.period | Kỳ | Period | Table column |
| HOM001.table.roe | ROE (%) | ROE (%) | Table column |
| HOM001.table.dso | DSO (ngày) | DSO (days) | Table column |
| HOM001.table.ccc | CCC (ngày) | CCC (days) | Table column |
| HOM001.table.cash | Tiền mặt (tỷ) | Cash (billion) | Table column |
| HOM001.chart.title | Xu hướng tiền mặt | Cash Trend | Chart title |
| HOM001.chart.portfolio | Công ty | Company | Chart legend |
| HOM001.chart.benchmark | Ngành | Industry | Chart legend |
| HOM001.shortcut.cf001 | Dòng tiền | Cash Flow | Shortcut button |
| HOM001.shortcut.cf002 | Dự báo CF | CF Forecast | Shortcut button |
| HOM001.shortcut.cfo001 | Chỉ số TC | Financial Ratios | Shortcut button |
| HOM001.shortcut.cfo002 | Covenant | Covenant | Shortcut button |
| HOM001.shortcut.apar001 | PT/PTTN | AR/AP | Shortcut button |
| HOM001.shortcut.pfl001 | Danh mục ĐT | Portfolio | Shortcut button |
| HOM001.shortcut.anl001 | Phân tích | Analysis | Shortcut button |
| HOM001.shortcut.acc001 | TT Tiền | Cash Accounts | Shortcut button |
| HOM001.empty.alerts | Không có cảnh báo nào cần hành động | No alerts requiring action | Empty state |
| HOM001.error.fetch | Không thể tải dữ liệu | Unable to load data | Error state |
| HOM001.status.ok | Bình thường | OK | KPI status |
| HOM001.status.warn | Cảnh báo | Warning | KPI status |
| HOM001.status.danger | Nguy hiểm | Danger | KPI status |

---

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-HOM-001-A | getHomeDecisionCenter | HomeDecisionCenterRequest | HomeDecisionCenterVM | fn.ctx/.../dom/home/home_decision_service.py |
| ALGO-HOM-001-B | getKPIStrip | KPIStripRequest | FinancialKPIStripVM[] | fn.ctx/.../dom/home/kpi_strip_service.py |
| ALGO-HOM-001-C | getCashTrend | CashTrendRequest | CashTrendVM | fn.ctx/.../dom/home/cash_trend_service.py |
| ALGO-HOM-001-D | getAlerts | AlertsRequest | DecisionAlertVM[] | fn.ctx/.../dom/home/alerts_service.py |
| ALGO-HOM-001-E | getShortcuts | NavigationShortcutsRequest | NavigationShortcutVM[] | fn.ctx/.../dom/home/shortcuts_service.py |
| ALGO-HOM-001-F | evaluateKPIStatus | raw ratios | FinancialKPIStripVM[].status | fn.ctx/.../dom/home/kpi_status_service.py |
| ALGO-HOM-001-G | determineScenario | CashPositionVM | ScenarioType | fn.ctx/.../dom/home/scenario_service.py |
| ALGO-HOM-001-H | getCashPosition | periodId, companyId | CashPositionVM, CashShortfallVM | fn.ctx/.../dom/home/cash_position_adapter.py |
| ALGO-HOM-001-I | getQuarterlyMetrics | periodId, companyId | QuarterlyMetricVM[] | fn.ctx/.../dom/home/quarterly_metrics_adapter.py |
