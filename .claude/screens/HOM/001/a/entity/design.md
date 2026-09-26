# HOM-001 — Entity Design

> **Bounded Context**: Financial Decision Support (HOM)
> **Screen Type**: S1 — Decision + Hub
>
> Template: investment-architecture SKILL.md §40.

---

## CẤN BẰNG (Entity không được sinh từ screen / database / calculation)

Entity được định nghĩa từ **business concept** → **entity research** → **entity model**.
Không sinh từ UI display, schema DB, hay metric tính toán.

---

## 1. Entity Model

### 1.1 Company (Entity)

| Attribute     | Type       | Mô tả                |
|---------------|------------|----------------------|
| `companyId`   | Identifier | Mã công ty (PK)      |
| `name`        | String     | Tên đầy đủ           |
| `displayName` | String     | Tên viết tắt (logo)  |
| `industry`    | String     | Ngành nghề           |
| `currency`    | Currency   | Đơn vị tiền tệ chính |

**Lifecycle**: Active → Inactive (archived)

> HOM-001: Hiển thị `displayName` + `name` trong header. Company là root aggregate của toàn bộ hệ thống.

### 1.2 FinancialPosition (Entity)

| Attribute       | Type                 | Mô tả                 |
|-----------------|----------------------|-----------------------|
| `positionId`    | Identifier           | PK                    |
| `companyId`     | Identifier           | FK → Company          |
| `period`        | ReportingPeriod      | Kỳ báo cáo            |
| `cashPosition`  | CashPosition (VO)    | Vị thế tiền mặt       |
| `receivables`   | Receivables (VO)     | Phải thu              |
| `payables`      | Payables (VO)        | Phải trả              |
| `ratios`        | FinancialRatios (VO) | Các chỉ số tài chính  |
| `certification` | Certification (VO)   | Trạng thái chứng thực |
| `lastUpdated`   | DateTime             | Thời gian cập nhật    |

**Lifecycle**: Computed per period → Active → Archived

> HOM-001: FinancialPosition là nguồn dữ liệu cho KPI strip + mini table.

### 1.3 Covenant (Entity)

| Attribute      | Type                  | Mô tả                               |
|----------------|-----------------------|-------------------------------------|
| `covenantId`   | Identifier            | PK                                  |
| `companyId`    | Identifier            | FK → Company                        |
| `period`       | ReportingPeriod       | Kỳ áp dụng                          |
| `covenantType` | CovenantType (Enum)   | Loại covenant (ICR, DebtRatio, ...) |
| `threshold`    | Percentage            | Ngưỡng tối thiểu/tối đa             |
| `currentValue` | Number                | Giá trị hiện tại                    |
| `headroom`     | Percentage            | Headroom còn lại (%)                |
| `status`       | CovenantStatus (Enum) | OK / WARNING / BREACH               |
| `lastChecked`  | DateTime              | Thời gian kiểm tra                  |

**Lifecycle**: Active → Breached → Resolved

> HOM-001: Covenant ICR hiển thị headroom 22% — KPI card + Alert.

### 1.4 DecisionAlert (Entity)

| Attribute        | Type                 | Mô tả                                          |
|------------------|----------------------|------------------------------------------------|
| `alertId`        | Identifier           | PK                                             |
| `companyId`      | Identifier           | FK → Company                                   |
| `period`         | ReportingPeriod      | Kỳ liên quan                                   |
| `alertType`      | AlertType (Enum)     | LOAN_SHORTFALL / COVENANT_WARNING / DATA_STALE |
| `severity`       | AlertSeverity (Enum) | CRITICAL / WARNING / INFO                      |
| `title`          | String               | Tiêu đề ngắn gọn                               |
| `detail`         | String               | Mô tả chi tiết                                 |
| `targetScreenId` | String               | Màn hình xử lý                                 |
| `feedSource`     | String?              | Nguồn cảnh báo (nếu có)                        |
| `actionLabel`    | String               | Nhãn hành động                                 |
| `isResolved`     | Boolean              | Đã xử lý?                                      |
| `createdAt`      | DateTime             | Thời gian tạo                                  |
| `resolvedAt`     | DateTime?            | Thời gian giải quyết                           |

**Lifecycle**: Raised → Acknowledged → In Progress → Resolved / Snoozed

> HOM-001: 3 alerts — CF shortfall (critical), Covenant headroom (warn), Data freshness (info).

### 1.5 CashShortfall (Entity)

| Attribute         | Type            | Mô tả                                    |
|-------------------|-----------------|------------------------------------------|
| `shortfallId`     | Identifier      | PK                                       |
| `companyId`       | Identifier      | FK → Company                             |
| `period`          | ReportingPeriod | Kỳ liên quan                             |
| `breachDate`      | Date            | Ngày vi phạm                             |
| `shortfallAmount` | Money           | Số tiền thiếu                            |
| `safetyThreshold` | Money           | Ngưỡng an toàn                           |
| `scenario`        | Scenario (Enum) | Kịch bản (LockedV1, LockedV2, Optimized) |
| `cfLocked`        | Boolean         | CF đã khóa?                              |
| `maxShortfall`    | Money           | Thiếu hụt tối đa trong kỳ                |
| `createdAt`       | DateTime        | Thời gian tính toán                      |

**Lifecycle**: Detected → Acknowledged → Resolved (in CF-02)

> HOM-001: Primary CTA — shortfall 2.3 tỷ, breach 25/08, scenario "Đã khóa v2".

---

## 2. Value Objects

### 2.1 CashPosition (VO)

| Attribute         | Type     | Mô tả                       |
|-------------------|----------|-----------------------------|
| `liquidityAmount` | Money    | Số tiền khả dụng ngay       |
| `currency`        | Currency | Đơn vị tiền tệ              |
| `safetyThreshold` | Money    | Ngưỡng an toàn công ty      |
| `isSafe`          | Boolean  | liquidity ≥ safetyThreshold |

> HOM-001: 154.23 tỷ ≥ 120 tỷ → ok

### 2.2 ReportingPeriod (VO)

| Attribute       | Type    | Mô tả      |
|-----------------|---------|------------|
| `label`         | String  | "2026-Q3"  |
| `fiscalYear`    | Number  | 2026       |
| `fiscalQuarter` | Number  | 3          |
| `startDate`     | Date    | 01/07/2026 |
| `endDate`       | Date    | 30/09/2026 |
| `isForecast`    | Boolean | Dự báo?    |

> HOM-001: Chọn period từ dropdown 4 quarter + forecast Q4

### 2.3 FinancialRatios (VO)

| Attribute      | Type          | Mô tả                                   |
|----------------|---------------|-----------------------------------------|
| `currentRatio` | Ratio         | Tài sản lưu động / nợ lưu động          |
| `dso`          | Number (days) | Days Sales Outstanding                  |
| `dio`          | Number (days) | Days Inventory Outstanding              |
| `dpo`          | Number (days) | Days Payable Outstanding                |
| `ccc`          | Number (days) | Cash Conversion Cycle = DSO + DIO − DPO |
| `roe`          | Percentage    | Return on Equity                        |

> HOM-001: Mini table columns = roe, dso, ccc; KPI cards = currentRatio, ccc, dso

### 2.4 CashTrend (VO)

| Attribute        | Type   | Mô tả             |
|------------------|--------|-------------------|
| `period`         | String | "Q4'25"           |
| `portfolioValue` | Money  | Giá trị danh mục  |
| `benchmarkValue` | Money  | Giá trị benchmark |

> HOM-001: Chart data points — 4 quarters, portfolio ‖ benchmark

### 2.5 Headroom (VO)

| Attribute           | Type           | Mô tả                   |
|---------------------|----------------|-------------------------|
| `percentage`        | Percentage     | Headroom còn lại        |
| `covenantType`      | CovenantType   | Loại covenant           |
| `warningThreshold`  | Percentage     | Ngưỡng cảnh báo         |
| `criticalThreshold` | Percentage     | Ngưỡng nghiêm trọng     |
| `status`            | CovenantStatus | OK / WARNING / CRITICAL |

> HOM-001: 22% headroom, warning threshold 25%, critical 10%

---

## 3. Enums

| ID   | Enum                  | Values                                                         | Mô tả                   |
|------|-----------------------|----------------------------------------------------------------|-------------------------|
| E-01 | `Scenario`            | `LOCKED_V1`, `LOCKED_V2`, `OPTIMIZED`                          | Kịch bản dòng tiền      |
| E-02 | `AlertSeverity`       | `CRITICAL`, `WARNING`, `INFO`                                  | Mức độ ưu tiên cảnh báo |
| E-03 | `AlertType`           | `CASH_SHORTFALL`, `COVENANT_WARNING`, `DATA_STALE`, `DSO_HIGH` | Loại cảnh báo           |
| E-04 | `CovenantType`        | `ICR`, `DEBT_RATIO`, `INTEREST_COVERAGE`, `LEVERAGE`           | Loại covenant nợ        |
| E-05 | `CovenantStatus`      | `OK`, `WARNING`, `BREACH`                                      | Trạng thái covenant     |
| E-06 | `CertificationStatus` | `CERTIFIED`, `STAMPED`, `NOT_CERTIFIED`                        | Trạng thái chứng thực   |
| E-07 | `Currency`            | `VND`                                                          | Đơn vị tiền tệ          |

---

## 4. Relationships

```text
Company (1)
  │
  ├─(owns) FinancialPosition (*)
  │
  ├─(has) Covenant (*)
  │
  ├─(raises) DecisionAlert (*)
  │
  └─(monitors) CashShortfall (*)

FinancialPosition (1)
  │
  ├─ contains CashPosition (VO)
  ├─ contains FinancialRatios (VO)
  ├─ contains Certification (VO)
  └─ references ReportingPeriod (VO)

DecisionAlert (n)
  │→ references Covenant (n:1)
  │→ references CashShortfall (n:1)
  │→ navigates to targetScreen (String)

CashShortfall (n)
  │→ references Company (n:1)
  │→ references Scenario (Enum)
  │→ references ReportingPeriod (VO)
```

### 4.1 Relationship → UI

```text
Company
  ↓ (owns)
FinancialPosition
  ├─(CashPosition) → KPI: Tiền mặt
  ├─(FinancialRatios.currentRatio) → KPI: Current ratio
  ├─(FinancialRatios.ccc) → KPI: CCC
  ├─(FinancialRatios.dso) → KPI: DSO / Alert: PT quá hạn
  └─(FinancialRatios.roe, dso, ccc) → Mini 12M Table

Covenant
  ↓ (monitors)
Headroom
  ↓ → KPI: Headroom + Alert: Covenant headroom

CashShortfall
  ↓ → CTA Banner (primary decision trigger)

DecisionAlert (*)
  ↓ → Decision Alerts panel
```

---

## 5. Entity → Screen Item mapping

| Entity                | Screen Item                    | DTO Field                    | Use Case   |
|-----------------------|--------------------------------|------------------------------|------------|
| Company               | Header logo/name               | company.displayName          | UC-HOM-001 |
| ReportingPeriod       | Period selector                | currentPeriod.label          | UC-HOM-002 |
| Certification         | Cert badge                     | certification.status         | UC-HOM-001 |
| CashShortfall         | CTA Banner + button            | cashShortfall.*              | UC-HOM-003 |
| CashPosition          | KPI: Tiền mặt                  | cashPosition.liquidityAmount | UC-HOM-001 |
| FinancialRatios       | KPI: DSO / CCC / Current ratio | kpis[]                       | UC-HOM-001 |
| Headroom              | KPI: Headroom                  | kpis[headroom]               | UC-HOM-001 |
| FinancialPosition     | Mini 12M table                 | quarterlyMetrics[]           | UC-HOM-001 |
| CashTrend             | Cash trend chart               | cashTrend                    | UC-HOM-001 |
| DecisionAlert         | Alerts panel                   | alerts[]                     | UC-HOM-001 |
| Shortcut (navigation) | Shortcuts strip                | shortcuts[]                  | UC-HOM-006 |

---

## 6. Entity lifecycle relevant to HOM-001

### 6.1 CashShortfall lifecycle

```text
Not Detected (liquidity >= threshold)
  ↓
Detected (liquidity < threshold)
  ↓
Acknowledged (user views CTA on HOM-001)
  ↓
In Progress (navigate → CF-02)
  ↓
Resolved (shortfall eliminated in forecast scenario)
  │
  ↓ (period change)
Not Detected (new period OK)
```

### 6.2 DecisionAlert lifecycle

```text
Raised
  ↓
Displayed on HOM-001
  ↓
Acknowledged (click/dismiss)
  ↓
Resolved or Snoozed
  │
  ↓ (next period)
Re-evaluated (new alerts may raise)
```

---

---

## 7. Global financial system alignment

> **Nguồn tham chiếu:** SAP Treasury Executive Dashboard (F4316), Oracle Cash Management Dashboard, J.P. Morgan Working
> Capital Index, Allianz DSO/CCC Report 2026

### 7.1 SAP Treasury Executive Dashboard — KPI mapping

| SAP KPI                                 | HOM-001 Entity                                      | Mapping                           |
|-----------------------------------------|-----------------------------------------------------|-----------------------------------|
| Liquidity (by region/currency/position) | `CashPosition.liquidityAmount`                      | KPI 1: Tiền mặt                   |
| Cash position                           | `CashPosition.liquidityAmount` vs `safetyThreshold` | CTA Banner + KPI 1                |
| Debt volume & structure                 | —                                                   | (future: CFO-002 Covenant entity) |
| Counterparty limits                     | —                                                   | (future: Credit risk management)  |
| Bank guarantees                         | —                                                   | (future: commitment tracking)     |
| Market trends                           | `CashTrend.portfolio` vs `benchmark`                | Cash trend chart                  |
| Last 4 quarters history                 | `QuarterlyMetric[]`                                 | Mini 12M table                    |

**SAP pattern validation:** HOM-001 follows the same "Executive Dashboard" pattern — KPIs at top, historical trends in
chart/table, drill-down to detail screens. SAP uses CDS query views (`C_FINANCIALSTATUSQUERY_2`,
`C_LIQUIDITYPOSITIONQUERY1`); HOM-001 uses `HomeDecisionCenterResponse`.

### 7.2 Oracle Cash Management Dashboard — infotile mapping

| Oracle infotile                 | HOM-001 Entity                 | Mapping            |
|---------------------------------|--------------------------------|--------------------|
| Cash Balance (across all banks) | `CashPosition.liquidityAmount` | KPI 1 + CTA banner |

**Oracle pattern validation:** Single cash balance as primary signal. HOM-001 extends with historical trend (Oracle
shows current only; HOM-001 adds 12M mini-table + trend chart).

### 7.3 J.P. Morgan Working Capital Index — metric mapping

| JPM metric                                     | HOM-001 Entity        | Mapping                        |
|------------------------------------------------|-----------------------|--------------------------------|
| CCC (DSO + DIO − DPO)                          | `FinancialRatios.ccc` | KPI 5 + Table column           |
| DSO                                            | `FinancialRatios.dso` | KPI 2 + Table column           |
| DPO                                            | `FinancialRatios.dpo` | (implied from CCC calculation) |
| DIO                                            | `FinancialRatios.dio` | (implied from CCC calculation) |
| Working Capital Requirement = Daily COGS × CCC | —                     | (future: CF-002)               |

**JPM pattern validation:** HOM-001's CCC of 45 days is below the S&P 1500 average of 61–68 days (2011–2018), indicating
superior working capital efficiency. The 6-KPI strip matches JPM's component decomposition approach.

### 7.4 Allianz 2026 DSO/CCC Report — benchmark alignment

| Allianz finding                                     | HOM-001 implication                                             |
|-----------------------------------------------------|-----------------------------------------------------------------|
| Regional CCC: Asia 70d, WE ~63d, NA ~63d            | Company CCC of 45 days ranks in top quartile                    |
| DSO degradation: Marine shipping +24%, Biotech +20% | Company DSO of 25 days requires attention (above 20-day target) |
| WCR (Working Capital Requirement) methodology       | HOM-001 uses WCR = Daily COGS × CCC for shortfall calculation   |

### 7.5 Entity coverage vs global standards

| Entity              | SAP coverage                  | Oracle coverage     | JPM coverage    | HOM-001 extension                    |
|---------------------|-------------------------------|---------------------|-----------------|--------------------------------------|
| `Company`           | Partial (company code)        | Full                | Full            | Extended with displayName/industry   |
| `FinancialPosition` | Full (CDS views)              | Full (infotiles)    | Full            | Added ratios bundle, certification   |
| `CashPosition`      | Full (liquidity)              | Full (cash balance) | Implied (CCC)   | Added safety threshold, isSafe       |
| `CashShortfall`     | Partial (cash forecast)       | Full                | Implied (WCR)   | Added breachDate, scenario, cfLocked |
| `Covenant`          | Full (counterparty limits)    | —                   | —               | Added ICR-specific headroom          |
| `DecisionAlert`     | Full (exception management)   | Full (alerts)       | —               | Added severity ordering, feedSource  |
| `CashTrend`         | Full (market trends, history) | —                   | —               | Added benchmark comparison           |
| `QuarterlyMetric`   | Full (last 4 quarters)        | Full (history)      | Implied (trend) | Extended to 12 months                |

---

## 8. Domain Service

### 8.1 DecisionSupportService

**Mục đích**: Đánh giá tình trạng tài chính công ty và sinh ra các tín hiệu ra quyết định.

| Method                                    | Input                     | Output                  | Domain Rule                                  |
|-------------------------------------------|---------------------------|-------------------------|----------------------------------------------|
| `evaluateCashShortfall(period, company)`  | ReportingPeriod + Company | `CashShortfall \| null` | BR-HOM-001, BR-HOM-006                       |
| `evaluateCovenantStatus(period, company)` | ReportingPeriod + Company | `Headroom`              | BR-HOM-005                                   |
| `evaluateDSOStatus(period, company)`      | ReportingPeriod + Company | `FinancialRatios.dso`   | BR-HOM-002                                   |
| `evaluateAlerts(period, company)`         | ReportingPeriod + Company | `DecisionAlert[]`       | Alert priority ordering (§3.3)               |
| `classifyScenario(period)`                | ReportingPeriod           | `Scenario`              | Scenario state (LockedV1/LockedV2/Optimized) |
| `checkDataFreshness(period)`              | ReportingPeriod           | boolean                 | BR-HOM-007                                   |

> HOM-001: MockHomeDecisionService trong component factory ánh xạ tới DecisionSupportService này. Service được inject
> qua Dependency Injection tại layer ứng dụng (Application Service).

### 8.2 Application Service (Use Case Orchestrator)

| Service                                | Methods                                                                                 |
|----------------------------------------|-----------------------------------------------------------------------------------------|
| `HomeDecisionCenterApplicationService` | `getHomeDecisionCenter(request: HomeDecisionCenterRequest): HomeDecisionCenterResponse` |

Flow: Request DTO → Application Service → DecisionSupportService (domain logic) → Result DTO → Screen VM

---

## 9. Domain events visible on screen

| Event                   | Screen effect                            |
|-------------------------|------------------------------------------|
| `CashShortfallDetected` | CTA banner appears (severity = CRITICAL) |
| `CashShortfallResolved` | CTA banner hidden                        |
| `CovenantWarningRaised` | Alert appears + KPI color → warn         |
| `DataFreshnessStale`    | Alert info appears                       |
| `PeriodChanged`         | All data reload (Loading → Loaded)       |
| `AlertAcknowledged`     | Alert dismissed (or moved to history)    |
