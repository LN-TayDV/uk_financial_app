# HOM-001 — Domain Design

> **Bounded Context**: Financial Decision Support (HOM)
> **Screen Type**: S1 — Decision + Hub
> **Pattern**: R-fin-L-01 (Decision Dashboard) + R-fin-L-12 (Hub)
>
> Template: investment-architecture SKILL.md §39.

---

## 1. Domain classification

| Thuộc tính | Giá trị |
|------------|---------|
| **Domain** | Financial Decision Support |
| **Bounded Context** | Decision Center (HOM) |
| **Sub-domain** | Strategic Finance · Cash Flow & Liquidity Management |
| **Primary Entity** | `Company` (root), `FinancialPosition`, `DecisionAlert` |
| **Purpose** | Surface financial decision points, trigger actions, navigate to detail |

---

## 2. Business Concepts

### 2.1 Core business concepts

| Business Concept | Loại | Mô tả |
|------------------|------|-------|
| **Công ty** | Entity | Tổ chức có hệ thống tài chính cần quản lý |
| **Kỳ báo cáo** | Value Object | Kỳ tài chính (quý/năm) — đơn vị thời gian đoạn hạn |
| **Vị thế tiền mặt** | Value Object | Số tiền khả dụng thanh khoản |
| **Ngưỡng an toàn** | Value Object | Mức tiền mặt tối thiểu để đảm bảo thanh khoản |
| **Thiếu hụt dòng tiền** | Value Object | Dự báo số tiền thiếu tại ngày breach |
| **Kịch bản** | Enum | Kịch bản dự báo (Đã khóa v1, Đã khóa v2, Tối ưu) |
| **Chỉ số tài chính** | Value Object | Các KPI rút gọn tình hình tài chính |
| **DSO / DPO / CCC** | Value Object | Các chỉ số vòng quay công nợ / trả nợ / vòng quay tiền |
| **Covenant** | Entity | Ràng buộc nợ vay (ICR, debt ratio, vv.) |
| **Headroom** | Value Object | Khoảng trống còn lại trước khi vi phạm covenant |
| **Cảnh báo quyết định** | Entity | Một vấn đề cần hành động ngay |
| **Mức độ cảnh báo** | Enum | CRITICAL, WARNING, INFO |
| **Chứng thực** | Value Object | Trạng thái đã chốt/signed của kỳ báo cáo |
| **Trend** | Value Object | Chuỗi thời gian giá trị |
| **Benchmark** | Entity | Đối tượng so sánh chuẩn |
| **Người dùng** | Value Object | Người truy cập hệ thống |

---

## 3. Business Rules / Invariants

### 3.1 Quy tắc nghiệp vụ chính

| ID | Rule | Severity |
|----|------|----------|
| BR-HOM-001 | Cash position phải ≥ ngưỡng an toàn (120 tỷ) | CRITICAL |
| BR-HOM-002 | DSO phải ≤ 20 ngày (target); > 25 ngày → cảnh báo receivables | WARNING |
| BR-HOM-003 | Current ratio ≥ 1.5 | WARNING |
| BR-HOM-004 | CCC ≤ 60 ngày | WARNING |
| BR-HOM-005 | Covenant headroom phải ≥ 25%; < 25% → warning; < 10% → critical | CRITICAL |
| BR-HOM-006 | Nếu CF bị khóa trong scenario → không thể điều chỉnh CF để xử lý shortfall | CRITICAL |
| BR-HOM-007 | Dữ liệu phải tươi ≤ 3 ngày; cũ hơn → stale warning | WARNING |
| BR-HOM-008 | Kỳ phải được chứng thực trước khi ra quyết định | CRITICAL |
| BR-HOM-009 | Shortfall chỉ được xử lý ở CF-02 (Forecast) | BUSINESS |

### 3.2 Decision logic (E1 Primary CTA)

```text
IF cashPosition.liquidity < cashShortfall.safetyThreshold
   AND cashShortfall.scenario = "Đã khóa v2"
   AND cashShortfall.breachDate <= 30 days from today
THEN trigger Primary CTA → NavigateToScreen('cf-02')
```

### 3.3 Alert priority ordering

```text
Priority 1: Cash shortfall (CRITICAL) — block decision
Priority 2: Covenant headroom < 25% (WARN)
Priority 3: DSO > 25 (WARN)
Priority 4: Data freshness (INFO) — no action needed
```

---

## 4. Use Cases

| UC-ID | Use Case | Actor | Entry Point | Screen Effect |
|-------|----------|-------|-------------|---------------|
| UC-HOM-001 | Xem trung tâm quyết định | CFO / Finance Manager | Login → HOM-001 | Hiển thị KPI, CTA, alerts, shortcuts |
| UC-HOM-002 | Đổi kỳ báo cáo | CFO | Period selector | Reload tất cả data |
| UC-HOM-003 | Xử lý thiếu hụt CF | CFO | Primary CTA button | Navigate → CF-02 |
| UC-HOM-004 | Kiểm tra covenant | CFO | Alert click | Navigate → CFO-02 |
| UC-HOM-005 | Điều hướng chi tiết KPI | CFO | KPI card click | Navigate → relevant screen |
| UC-HOM-006 | Chọn shortcut nhanh | CFO | Shortcut button click | Navigate → target screen |

---

## 5. API Contract (Screen Mapping)

### 5.1 Request DTO

```typescript
interface HomeDecisionCenterRequest {
  periodId: string        // "2026-Q3"
  companyId: string       // "ABC"
  includeForecast: boolean // true nếu period là forecast
}
```

### 5.2 Result DTO / View Model

```typescript
interface HomeDecisionCenterResponse {
  company: {
    companyId: string
    name: string
    displayName: string
    industry: string
  }
  currentPeriod: {
    label: string        // "Q3 2026"
    fiscalQuarter: number
    fiscalYear: number
    startDate: string    // ISO date
    endDate: string      // ISO date
    isForecast: boolean
  }
  certification: {
    status: 'certified' | 'stamped' | 'not_certified'
    certDate?: string
  }
  cashPosition: {
    liquidityAmount: number     // in billion
    currency: string            // "VND"
    safetyThreshold: number     // in billion (120)
    isSafe: boolean
  }
  cashShortfall: {
    shortfallAmount: number     // in billion (2.3)
    breachDate: string          // "2026-08-25"
    scenario: string            // "Đã khóa v2"
    cfLocked: boolean
  } | null
  kpis: Array<{
    id: string
    label: string
    value: string
    detail: string
    trend: number[]
    status: 'ok' | 'warn' | 'danger' | 'neutral'
    tooltip: string
    domainField: string
  }>
  quarterlyMetrics: Array<{
    period: string
    roePercentage: number
    dsoDays: number
    cccDays: number
    cashAmount: number
    isCurrent: boolean
  }>
  cashTrend: {
    portfolio: Array<{ period: string; value: number }>
    benchmark: Array<{ period: string; value: number }>
  }
  alerts: Array<{
    id: string
    severity: 'critical' | 'warn' | 'info'
    title: string
    detail: string
    targetScreen: string
    feedSource?: string
    actionLabel: string
  }>
  shortcuts: Array<{
    id: string
    label: string
    icon: string
    targetScreen: string
  }>
}
```

### 5.3 API endpoint

```http
GET /api/decision-center/home
Query: periodId=2026-Q3&companyId=ABC
→ HomeDecisionCenterResponse
```

---

## 6. Screen mapping (domain → screen)

```text
DOMAIN (Financial Decision Support)
  ↓
Company Entity
  ↓
HomeDecisionCenterResponse
  ↓
HOM-001 Screen
  ├── Header: Company name/logo → Company.displayName
  │         Period selector → SelectReportingPeriod
  │         Cert badge → CertificationVM
  │         User → UserVM
  ├── CTA Banner: → CashShortfallVM (primary decision trigger)
  ├── KPI Strip: → kpis[] (FinancialKPIVM)
  ├── Mini 12M Table: → quarterlyMetrics[] (QuarterlyMetricVM)
  ├── Cash Trend Chart: → cashTrend (CashTrendVM)
  ├── Decision Alerts: → alerts[] (DecisionAlertVM)
  └── Shortcuts: → shortcuts[] (NavigationShortcutVM)
```

### 6.1 Screen item traceability

| Screen Item | Domain Meaning | DTO Field | Use Case | State | Interaction |
|-------------|----------------|-----------|----------|-------|-------------|
| Company logo/name | Company identity | company.displayName | UC-HOM-001 | loaded | — |
| Period selector | Reporting scope | currentPeriod.label | UC-HOM-002 | idle → loading → loaded | Change → reload |
| Cert badge | Certification status | certification.status | UC-HOM-001 | loaded | — |
| User button | Session user | UserVM.name | UC-HOM-001 | loaded | Dropdown menu |
| CTA banner | Cash shortfall | cashShortfall | UC-HOM-003 | loaded | Click → CF-02 |
| CTA button | Action | cashShortfall.cfLocked | UC-HOM-003 | loaded | Navigate |
| KPI: Tiền mặt | Cash position | kpis[0] | UC-HOM-005 | loaded | Click → CF-001 |
| KPI: PT quá hạn | Receivables aging | kpis[1] | UC-HOM-005 | loaded | Click → APAR-001 |
| KPI: AP 7 ngày | Payables planned | kpis[2] | UC-HOM-005 | loaded | Click → CF-001 |
| KPI: Current ratio | Liquidity ratio | kpis[3] | UC-HOM-005 | loaded | Click → CFO-001 |
| KPI: CCC | Cash conversion | kpis[4] | UC-HOM-005 | loaded | Click → CFO-001 |
| KPI: Headroom | Covenant buffer | kpis[5] | UC-HOM-005 | loaded | Click → CFO-002 |
| Mini table | Quarterly metrics | quarterlyMetrics[] | UC-HOM-001 | loaded | Click row → sync |
| Chart | Cash trend | cashTrend | UC-HOM-001 | loaded | Hover → tooltip |
| Alert 1 | CF shortfall | alerts[0] | UC-HOM-004 | loaded | Click → CF-02 |
| Alert 2 | Covenant headroom | alerts[1] | UC-HOM-004 | loaded | Click → CFO-02 |
| Alert 3 | Data freshness | alerts[2] | UC-HOM-001 | loaded | — (info only) |
| Shortcut 1–7 | Navigation hub | shortcuts[] | UC-HOM-006 | loaded | Click → target |

---

## 7. Data consistency (mock)

### Domain IDs (consistent across screens)

| Object | ID |
|--------|-----|
| Company | `ABC-INVEST` |
| Period Q3 2026 | `2026-Q3` |
| Period Q4 2026 forecast | `2026-Q4-F` |
| Cash asset type | `ASSET-CASH` |
| ICR covenant | `COVENANT-ICR` |

### Calculation consistency

| Metric | Formula | Source |
|--------|---------|--------|
| Cash position (154.23 tỷ) | Sum of cash holdings | CF-002 calculation |
| DSO (25 ngày) | (AR / Revenue) × 365 | CFO-001 |
| CCC (45 ngày) | DSO + DIO − DPO | CFO-001 |
| Current ratio (1.82) | Current Assets / Current Liabilities | CFO-001 |
| Headroom (22%) | (ICR − threshold) / threshold × 100 | CFO-02 |
| Shortfall (2.3 tỷ) | Safety threshold − liquidity | CF-002 |
| Allocation % | holding MV / portfolio MV | PFL-001 |

---

## 8. State machine

```text
HOM-001 State Flow:

Initial
  ↓
Loading (fetch HomeDecisionCenterResponse)
  ├─→ Error (> show StatusMessage #alert, retry)
  └─→ Loaded
      ├─→ CashShortfall exists? → CTA Banner shown (CRITICAL state)
      ├─→ Alerts exist? → Alert panel populated
      ├─→ KPIs loaded → KPI strip shown
      └─→ quarterlyMetrics loaded → Table + Chart shown
      ↓
Period Change
  ↓
Loading → Loaded (all data reloaded)
```

### Per-item states

| Item | States |
|------|--------|
| CTA Banner | hidden → shown (shortfall exists) / not-shown (no shortfall) |
| KPI cards | loading-skeleton → loaded → error |
| Mini table | loading-skeleton → loaded → empty (no quarters) → error |
| Chart | loading-skeleton → loaded → empty → error |
| Alerts | loading-skeleton → loaded → empty ("Không cảnh báo") → error |
| Shortcuts | loaded (static navigation) |

---

## 9. Financial data lineage (source → calculation → screen)

### 9.1 Calculation chain

```text
SOURCE LEDGERS
  ├── GL Cash Account (tài khoản tiền mặt)
  ├── GL Receivables (phải thu khách hàng)
  ├── GL Payables (phải trả người cung cấp)
  ├── GL AR Aging (tuổi nợ phải thu)
  ├── GL AP Planning (kế hoạch chi trả)
  ├── GL Balance Sheet (cân đối kế toán)
  └── GL Income Statement (báo cáo kết quả)

        ↓ FormulaCatalog.calculateFinancialPosition(periodId, companyId)

INTERMEDIATE RESULTS
  ├── CashPosition.liquidityAmount = SUM(available cash accounts)
  ├── CashPosition.safetyThreshold = MAX(minimum balance rules)
  ├── Receivables.DSO = (AR / Revenue) × 365
  ├── Receivables.pastDueAmount = SUM(AR with dueDate < today AND daysPastDue > 30)
  ├── Payables.plannedSpending = SUM(AP scheduled within 7 days)
  ├── FinancialRatios.currentRatio = CurrentAssets / CurrentLiabilities
  ├── FinancialRatios.roe = NetIncome / AverageShareholdersEquity
  ├── FinancialRatios.dso = (AccountsReceivable / Revenue) × 365
  ├── FinancialRatios.dio = (Inventory / COGS) × 365
  ├── FinancialRatios.dpo = (AccountsPayable / COGS) × 365
  ├── FinancialRatios.ccc = dso + dio - dpo
  ├── Covenant.headroom = (currentICR - thresholdICR) / thresholdICR × 100
  ├── CashShortfall.shortfallAmount = safetyThreshold - liquidityAmount
  └── CashShortfall.maxShortfall = MAX(projected daily shortfall in scenario)

        ↓ API: GET /api/decision-center/home

VIEW MODEL
  ├── HomeDecisionCenterResponse.company
  ├── HomeDecisionCenterResponse.cashPosition.{liquidityAmount, safetyThreshold, isSafe}
  ├── HomeDecisionCenterResponse.cashShortfall.{shortfallAmount, breachDate, scenario, cfLocked}
  ├── HomeDecisionCenterResponse.kpis[]
  ├── HomeDecisionCenterResponse.quarterlyMetrics[]
  ├── HomeDecisionCenterResponse.cashTrend.{portfolio[], benchmark[]}
  ├── HomeDecisionCenterResponse.alerts[]
  └── HomeDecisionCenterResponse.shortcuts[]

        ↓ Screen binding

SCREEN (HOM-001)
  ├── Header → Company.displayName, currentPeriod.label, certification
  ├── CTA Banner → cashShortfall (primary decision)
  ├── KPI Strip → kpis[] (6 KPI cards with domain traceability)
  ├── Mini 12M Table → quarterlyMetrics[] (domain projection)
  ├── Cash Trend Chart → cashTrend (analytical: portfolio vs benchmark)
  ├── Alerts Panel → alerts[] (decision targets)
  └── Shortcuts → shortcuts[] (navigation hub)
```

### 9.2 Metric definitions (precise)

| Metric | Formula | Data Source | Normal Range | Industry Benchmark | Screen Location |
|--------|---------|-------------|--------------|--------------------|-----------------|
| **Liquidity** | SUM(cash accounts at bank) | GL Cash | ≥ Safety Threshold (120 tỷ) | N/A (company-specific) | KPI 1: Tiền mặt |
| **Past-due AR** | SUM(AR with daysPastDue > 30) | GL AR Aging | DSO ≤ 20 days | Industry avg DSO: 20–45 days | KPI 2: PT quá hạn |
| **DSO** | (AccountsReceivable / Revenue) × 365 | GL AR, GL Income Statement | ≤ 20 days | S&P 1500 avg: 24 days (2024) | KPI 2 + Table column |
| **DIO** | (Inventory / COGS) × 365 | GL Inventory, GL Income Statement | ≤ 30 days | S&P 1500 avg: 25 days | Table column (implied) |
| **DPO** | (AccountsPayable / COGS) × 365 | GL AP, GL Income Statement | 30–45 days | S&P 1500 avg: 45 days | AP planning (CF-002) |
| **CCC** | DSO + DIO − DPO | Calculated from above | ≤ 45 days (excellent) | S&P 1500 avg: 61–68 days | KPI 5 + Table column |
| **Current Ratio** | CurrentAssets / CurrentLiabilities | GL Balance Sheet | ≥ 1.5 | Industry avg: 1.5–2.0 | KPI 4 |
| **ROE** | NetIncome / AverageShareholdersEquity | GL Income Statement, GL Equity | ≥ 12% | Industry avg: 15% | Table column |
| **Headroom (ICR)** | (ICR − threshold) / threshold × 100 | Covenant calculation | ≥ 25% | Loan covenant min: 15% headroom | KPI 6 + Alert |
| **Shortfall** | Max(safetyThreshold − liquidity, 0) | CashPosition | 0 | Critical if > 5% of liquidity | CTA Banner |
| **7-day AP** | SUM(AP scheduled 0–7 days) | GL AP Planning | ≤ 90% of budget | Working capital target <100% | KPI 3 |

### 9.2.1 Global benchmark context

> Nguồn: SAP Treasury Executive Dashboard; J.P. Morgan Working Capital Index; Allianz DSO/CCC Report 2026; Oracle Cash Management Dashboard

| Organization Type | Key KPIs monitored on decision dashboard |
|--------------------|------------------------------------------|
| **SAP Treasury Executive** | Liquidity (by region/company code/position/currency), Cash position, Debt volume & structure, Counterparty limits, Bank guarantees, Market trends, Last 4 quarters history |
| **Oracle Cash Management** | Cash balance (across all banks), Infotiles for real-time cash visibility |
| **J.P. Morgan Working Capital Index** | CCC (DSO+DIO−DPO), DSO, DPO, DIO, Working Capital Requirement = Daily COGS × CCC |
| **Allianz 2026 Report** | Regional CCC benchmarks: Asia 70d, Western Europe ~63d, North America ~63d; sectors ranked by financing need |

**HOM-001 positioning:** The company's CCC of 45 days is below the S&P 1500 average of 61–68 days, indicating efficient working capital management. However, DSO at 25 days exceeds the 20-day target and is above the S&P average of 24 days, signaling receivables collection issues (triggering the "PT quá hạn" alert).

### 9.3 Cross-screen data consistency

| Object | HOM-001 | CF-001 | CF-002 | CFO-001 | APAR-001 | CFO-002 |
|--------|---------|--------|--------|---------|----------|---------|
| Company | ABC-INVEST | ABC-INVEST | ABC-INVEST | ABC-INVEST | ABC-INVEST | ABC-INVEST |
| Period | 2026-Q3 | 2026-Q3 | 2026-Q3 (forecast) | 2026-Q3 | 2026-Q3 | 2026-Q3 |
| Liquidity | 154.23 tỷ | CF dashboard | Scenario model | — | — | — |
| DSO | 25 days | AR aging | CF impact | 25 days | 25 days | — |
| Current Ratio | 1.82 | — | — | 1.82 | — | — |
| CCC | 45 days | — | — | 45 days | — | — |
| ICR | — | — | — | — | — | Headroom 22% |
| Shortfall | 2.3 tỷ | — | Resolves | — | — | — |
| ROE | 12.8% | — | — | 12.8% | — | — |

---

## 10. Scenario analysis — "Đã khóa v2" (Locked Scenario v2)

### 10.1 Concept definition

"Đã khóa v2" (Locked Scenario v2) là kịch bản dòng tiền đã được khóa — tức là các khoản mục **Cash Flow** (dòng tiền) không thể điều chỉnh được. Đây là kịch bản mặc định khi:
1. CF-02 forecast đã được "chốt" (certified)
2. Các khoản thu nhập/chi phí dòng tiền đã được phê duyệt
3. Chỉ các khoản ngưng nghỉ (non-CF) có thể điều chỉnh để xử lý shortfall

### 10.2 Implications for HOM-001

| Aspect | HOM-001 Display |
|--------|-----------------|
| Shortfall amount | 2.3 tỷ (displayed in CTA) |
| Breach date | 25/08/2026 (displayed in CTA + chart marker) |
| Scenario | "Đã khóa v2" (CF cannot be adjusted) |
| Resolution | Must navigate to CF-02 → adjust non-CF items |
| CTA text | "Xử lý thiếu hụt tiền 25/08 → CF-02" |

### 10.3 Decision logic

```text
IF Liquidity(Q3-2026) < SafetyThreshold(120 tỷ)
   AND Scenario = LockedV2 (CF locked)
   AND Shortfall(2.3 tỷ) ≤ 30 days from today(26/09 → breach 25/08 was recent)
THEN Show CTA banner (CRITICAL)
AND Disable CF adjustment options
AND Route to CF-02 non-CF adjustment workflow
```

---

## 11. Domain vocabulary (semantic consistency)

| Vietnamese | English | Domain Term | DTO Field |
|------------|---------|-------------|-----------|
| Tiền mặt | Cash | CashPosition.liquidity | cashPosition.liquidityAmount |
| Ngưỡng an toàn | Safety threshold | CashPosition.safetyThreshold | cashPosition.safetyThreshold |
| Thiếu hụt | Shortfall | CashShortfall.shortfallAmount | cashShortfall.shortfallAmount |
| PT quá hạn | Past-due receivables | Receivables.pastDue | kpis[1] |
| DSO | DSO | FinancialRatios.dso | kpis[1], quarterlyMetrics[].dsoDays |
| AP 7 ngày | 7-day payables | Payables.plannedSpending | kpis[2] |
| Current ratio | Current ratio | FinancialRatios.currentRatio | kpis[3], quarterlyMetrics[].roePercentage |
| CCC | Cash conversion cycle | FinancialRatios.ccc | kpis[4], quarterlyMetrics[].cccDays |
| Headroom | Covenant headroom | Covenant.headroom | kpis[5] |
| ROE | Return on equity | FinancialRatios.roe | quarterlyMetrics[].roePercentage |
| Chứng thực | Certification | Certification | certification.status |
| Kỳ | Period | ReportingPeriod | currentPeriod.label |
