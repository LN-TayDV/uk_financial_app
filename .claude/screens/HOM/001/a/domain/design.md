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
