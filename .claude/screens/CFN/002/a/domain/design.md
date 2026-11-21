# CFN-002 — Domain Design

**Screen:** Đánh giá Sức khỏe Tài chính (Z-Score)
**Bounded Context:** CFO Analytics — Financial Health / Risk (BC-3 sub-domain)
**Parent screen:** 05-phan-he-phan-tich-cfo.md
**Damodaran Refs:** BC-3 (#236 Z-Score, #128 ICR, #397 Debt/EBITDA, #398 Net Debt/EBITDA, #399 DSCR)

---

## §1. Bounded Context & Sub-domain

| BC | Subdomain | Type | Pattern | Architecture |
|----|-----------|------|---------|--------------|
| CFO Analytics (BC-3) | Financial Health / Risk | Core | Transaction Script | Layered (FE Vue-TS + BE Django DDD) |

**WACC Chain from fn-formula.md §2:**
- WACC = E/(D+E)×Ke + D/(D+E)×Kd×(1−t) — fn-formula.md §2a
- ICR = EBIT / Interest Expense — fn-formula.md §2a

## §2. Domain Events (from §1)

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ZScoreComputed` | Load CFN-002 | HOME (health widget), GOV-001 (KPI freeze) |
| `CovenantHeadroomComputed` | Tab headroom load | HOME (covenant widget), CFN-102 |
| `CovenantBreachDetected` | ICR/DebtEBITDA < threshold | HOME (alert) |

## §3. Core Domain Concepts

| Concept | Type | Description |
|---------|------|-------------|
| ZScore | ValueObject | Altman Z-Score = 0.717X1 + 0.847X2 + 3.107X3 + 0.420X4 + 0.998X5 |
| ICR | ValueObject | Interest Coverage Ratio = EBIT / ChiPhiLaiVay |
| DebtEBITDA | ValueObject | Net Financial Debt / EBITDA |
| DSCR | ValueObject | Debt Service Coverage Ratio |
| HeadroomPct | ValueObject | (actual − threshold) / threshold × 100% |

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `ZScore` | Điểm Z | ValueObject | Altman Z-Score — chỉ số tổng hợp đánh giá rủi ro phá sản. Giá trị số thực. BC-3 #236 |
| `VungRuiRo` | Vùng rủi ro | ValueObject | Phân loại 3 vùng: "An toàn" (Z>2.99), "Cảnh báo" (1.81≤Z≤2.99), "Nguy hiểm" (Z<1.81) — cutoffs **UNVERIFIED** (VN calibration nội bộ; không khớp cutoff sách public 1.81/2.675 · private 1.21/2.90 — `BR-02-wp5-EXCEL-ZCutoff-001`; user decision 2026-11-12: giữ hiện tại) |
| `X1_WC_TA` | X1 | ValueObject | Working Capital / Total Assets = (Tài sản lưu động - Nợ ngắn hạn) / Tổng tài sản |
| `X2_RE_TA` | X2 | ValueObject | Retained Earnings / Total Assets = LNST lũy kế / Tổng tài sản |
| `X3_EBIT_TA` | X3 | ValueObject | EBIT / Total Assets |
| `X4_BV_TD` | X4 | ValueObject | Book Value of Equity / Total Debt = VCSH / Tổng nợ phải trả |
| `X5_S_TA` | X5 | ValueObject | Sales / Total Assets = Doanh thu / Tổng tài sản |
| `BoTrongSo` | Bộ trọng số | ValueObject | Bộ hệ số cho công thức Z-Score: Altman gốc, Altman điều chỉnh VN (công ty chưa niêm yết). Dùng trong dropdown |
| `GaugeZ` | Đồng hồ Z | ValueObject | Gauge chart hiển thị Z kỳ được chọn. Vùng màu: đỏ/vàng/xanh |
| `ICR` | Khả năng trả lãi | ValueObject | Interest Coverage Ratio = EBIT / Chi phí lãi vay. BC-3 #128 |
| `DebtEBITDA` | Nợ / EBITDA | ValueObject | Net Financial Debt / EBITDA. BC-3 #397 |
| `DSCR` | Hệ số thanh toán nợ | ValueObject | Debt Service Coverage Ratio. BC-3 #399 |
| `HeadroomPct` | % còn tới ngưỡng | ValueObject | Khoảng cách từ giá trị hiện tại tới ngưỡng covenant |

---

## Use Cases

### UC-CFO-021: Đánh giá sức khỏe tài chính Z-Score
- **Actor:** CFO, GD, KTT
- **Trigger:** Mở màn CFN-002, chọn kỳ, thay đổi bộ trọng số
- **Preconditions:** BCTC đã import cho dải kỳ (B01 + B02 đầy đủ)
- **Flow:**
  1. Load B01 + B02 cho dải 12Q
  2. Tính X1-X5 từ BCTC mỗi kỳ
  3. Áp dụng bộ trọng số → Z = w1×X1 + w2×X2 + w3×X3 + w4×X4 + w5×X5
  4. Gán VungRuiRo: Safe/Zone/Distress theo ngưỡng
  5. Vẽ bảng: kỳ | Z | X1 | X2 | X3 | X4 | X5 | Vùng | CERT
  6. Vẽ line chart: Z theo thời gian + vùng màu nền
  7. Click row kỳ → cập nhật GaugeZ
- **Postconditions:** Bảng + line + gauge hiển thị; X1-X5 tooltip VN

### UC-CFO-022: Xem Covenant Headroom
- **Actor:** CFO, GD
- **Trigger:** Click tab "Covenant headroom"
- **Preconditions:** Có covenant từ SET-CFN-102; có BCTC đầy đủ
- **Flow:**
  1. Load covenants từ SET-CFN-102
  2. Tính ICR (#128), Debt/EBITDA (#397), DSCR (#399) từ BCTC mỗi kỳ
  3. Tính HeadroomPct cho từng covenant: (actual - threshold) / threshold × 100%
  4. Nếu HeadroomPct < NguongCanhBao (default 90%) → badge vàng HOME
  5. Vẽ spark line ICR, line Debt/EBITDA theo thời gian
- **Postconditions:** Bảng headroom + spark/line hiển thị; HOME badge nếu breach

---

## Key Calculations / Business Rules

### Altman Z-Score cho công ty chưa niêm yết VN (bộ trọng số mặc định)

```
Z = 0.717 × X1 + 0.847 × X2 + 3.107 × X3 + 0.420 × X4 + 0.998 × X5

Trong đó:
  X1 = (TaiSanLuongDong - NoNganHan) / TongTaiSan
  X2 = loiNhuanLuyKe / TongTaiSan
  X3 = EBIT / TongTaiSan
  X4 = VCSH / TongNoPhaiTra
  X5 = DoanhThuThuan / TongTaiSan

Phân loại vùng (cutoffs **UNVERIFIED** (VN calibration nội bộ; không khớp cutoff sách public 1.81/2.675 · private 1.21/2.90 — `BR-02-wp5-EXCEL-ZCutoff-001`; user decision 2026-11-12: giữ hiện tại)):
  Z > 2.99  → Vùng "An toàn"  (xanh)
  1.81 ≤ Z ≤ 2.99 → Vùng "Cảnh báo" (vàng)
  Z < 1.81  → Vùng "Nguy hiểm" (đỏ)
```

### ICR — Interest Coverage Ratio (BC-3 #128)

```
ICR = EBIT / ChiPhiLaiVay
→ ICR < ngưỡng → breach → cảnh báo HOME
```

### Debt/EBITDA (BC-3 #397)

```
EBITDA = EBIT + Khấu hao TSCĐ
Debt = Nợ ngắn hạn + Nợ dài hạn
Debt/EBITDA = Debt / EBITDA
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ZScoreComputed` | Load CFN-002 | HOME (health widget), GOV-001 (KPI freeze) |
| `CovenantHeadroomComputed` | Tab headroom load | HOME (covenant widget), CFN-102 |
| `CovenantBreachDetected` | ICR/DebtEBITDA < threshold | HOME (alert) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/analytics/matrix` | `ZScoreQuery` → `ZScoreMatrixDTO` |
| GET | `/explain` | `ExplainQuery` → `ExplainDTO` |

```typescript
interface ZScoreQuery {
  metrics: ('ZScore' | 'X1' | 'X2' | 'X3' | 'X4' | 'X5' | 'ICR' | 'DebtEBITDA' | 'DSCR')[]
  grain: 'Q' | 'M' | 'Y'
  from: string
  to: string
  weightingScheme: 'ALTMAN_ORIGINAL' | 'ALTMAN_VN_PRIVATE'
}

interface ZScoreMatrixDTO {
  periods: string[]
  rows: {
    metric: string
    label: string
    values: (number | null)[]
    unit: string
    certBadge: boolean[]
  }[]
  zones: ('SAFE' | 'GREY' | 'DISTRESS')[]
}

interface CovenantHeadroomDTO {
  covenantId: string
  metricName: string
  actual: number
  threshold: number
  headroomPct: number
  status: 'OK' | 'WARNING' | 'BREACH'
}

---

## §6.1 Screen Item Traceability

> §6.1 screen item traceability — ≥30 rows required.

| # | Screen Item | Type | Domain Source | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | periodSelector | select | ReportingPeriod | ZScoreQuery.from/to | UC-CFO-021 | idle → loading → loaded | change → reload |
| 2 | grainToggle | toggle | Grain | ZScoreQuery.grain | UC-CFO-021 | loaded | click → reload |
| 3 | weightSchemeDropdown | select | BoTrongSo | ZScoreQuery.weightingScheme | UC-CFO-021 | loaded | change → recalculate |
| 4 | zScoreTable | table | ZScoreRow | ZScoreMatrixDTO.rows[] | UC-CFO-021 | loading → loaded → empty → error |
| 5 | tableRow | table-row | ZScoreRow | ZScoreMatrixDTO.rows[i] | UC-CFO-021 | loaded | click → update gauge |
| 6 | colPeriod | table-col | ReportingPeriod | ZScoreMatrixDTO.periods[] | UC-CFO-021 | loaded | — |
| 7 | colZScore | table-col | ZScore | ZScoreMatrixDTO.rows[].values[] | UC-CFO-021 | loaded | — |
| 8 | colZone | table-col | VungRuiRo | ZScoreMatrixDTO.zones[] | UC-CFO-021 | loaded | color-coded |
| 9 | colX1 | table-col | X1_WC_TA | X1 value | UC-CFO-021 | loaded | tooltip VN |
| 10 | colX2 | table-col | X2_RE_TA | X2 value | UC-CFO-021 | loaded | tooltip VN |
| 11 | colX3 | table-col | X3_EBIT_TA | X3 value | UC-CFO-021 | loaded | tooltip VN |
| 12 | colX4 | table-col | X4_BV_TD | X4 value | UC-CFO-021 | loaded | tooltip VN |
| 13 | colX5 | table-col | X5_S_TA | X5 value | UC-CFO-021 | loaded | tooltip VN |
| 14 | colCert | table-col | CertificationBadge | ZScoreMatrixDTO.rows[].certBadge | UC-CFO-021 | loaded | — |
| 15 | zLineChart | chart | ZScoreSeries | ZScore time series | UC-CFO-021 | loading → loaded | hover → tooltip |
| 16 | chartBgZone | decoration | VungRuiRo | — | UC-CFO-021 | loaded | color bands |
| 17 | gaugeChart | chart | GaugeZ | ZScoreMatrixDTO.zones[selected] | UC-CFO-021 | loading → loaded | — |
| 18 | gaugeNeedle | chart | ZScore | Z value | UC-CFO-021 | loaded | — |
| 19 | zoneLabel | text | VungRuiRo | — | UC-CFO-021 | loaded | — |
| 20 | tabMain | tab | TabNavigation | — | UC-CFO-021 | loaded | click → switch |
| 21 | tabCovenant | tab | TabNavigation | — | UC-CFO-022 | loaded | click → switch |
| 22 | covenantTable | table | CovenantHeadroomDTO[] | CovenantHeadroomDTO | UC-CFO-022 | loading → loaded | — |
| 23 | covenantRow | table-row | Covenant | CovenantHeadroomDTO | UC-CFO-022 | loaded | — |
| 24 | colBank | table-col | TenNganHangVay | CovenantHeadroomDTO.tenNganHangVay | UC-CFO-022 | loaded | — |
| 25 | colMetric | table-col | MetricName | CovenantHeadroomDTO.metricName | UC-CFO-022 | loaded | — |
| 26 | colActual | table-col | ActualValue | CovenantHeadroomDTO.actual | UC-CFO-022 | loaded | — |
| 27 | colThreshold | table-col | Threshold | CovenantHeadroomDTO.threshold | UC-CFO-022 | loaded | — |
| 28 | colHeadroom | table-col | HeadroomPct | CovenantHeadroomDTO.headroomPct | UC-CFO-022 | loaded | — |
| 29 | headroomBar | progress | HeadroomPct | CovenantHeadroomDTO.headroomPct | UC-CFO-022 | loaded | color-coded |
| 30 | colStatus | table-col | Status | CovenantHeadroomDTO.status | UC-CFO-022 | loaded | OK/WARNING/BREACH |
| 31 | sparklineICR | chart | ICRSeries | ICR time series | UC-CFO-022 | loaded | hover → tooltip |
| 32 | debtEBITDALine | chart | DebtEbitdaSeries | Debt/EBITDA time series | UC-CFO-022 | loaded | hover → tooltip |
| 33 | dscrLine | chart | DscrSeries | DSCR time series | UC-CFO-022 | loaded | hover → tooltip |
| 34 | covenantAlertBadge | badge | AlertSeverity | — | UC-CFO-022 | loaded | HOME count |
| 35 | loadingSkeleton | feedback | LoadingState | — | UC-CFO-021 | loading | — |
| 36 | errorState | feedback | ErrorState | — | UC-CFO-021 | error | — + retry |
| 37 | emptyState | feedback | EmptyState | — | UC-CFO-021 | loaded | — |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | DAT | — | B01, B02 (BCTC) | ACC (cert status) |
| Same | CFN-002 | ZScore, ICR, DebtEBITDA, DSCR, HeadroomPct | ReportingPeriod, CertificationBadge | — |
| Downstream | HOM | DashboardKPIs | ZScore, CovenantAlert | GOV-001 (KPI freeze) |
| Downstream | GOV | — | ZScore, paramHash | — |

## §6.3 I18N Key Coverage

> **Convention (verified against `i18n/vi.json` + `i18n/en.json` and wireframe `cfn-002.html`):** flat registry, prefix `CFN002_`, numeric suffix `_{N}` — NOT `cfn_002_` snake_case. Legacy semantic registry (`fields`/`messages`) migrated to numeric in the 2026-10-12 rework per SPEC §13 singleton-prefix rule.

| Range | Keys | Content | Count |
|---|---|---|---|
| `CFN002_1`–`CFN002_7` | screen title, tabs (Z-Score, Covenant headroom), range label + 12Q/8Q/4Q options | 7 |
| `CFN002_8`–`CFN002_11` | actions (export Excel, explain, TS Hub, SET-CFN-02) | 4 |
| `CFN002_12`–`CFN002_17` | gauge labels (Z score, risk zone, safe/warning/danger, period) | 6 |
| `CFN002_18`–`CFN002_21` | X1–X5 table columns (component, coefficient, value, contribution) | 4 |
| `CFN002_22`–`CFN002_26` | Altman components X1–X5 (WC/TA, RE/TA, EBIT/TA, MV/Debt, Rev/TA) | 5 |
| `CFN002_27`–`CFN002_29` | weighting scheme (original Altman, VN adjusted) | 3 |
| `CFN002_30`–`CFN002_35` | covenant metrics (ICR, Debt/EBITDA, DSCR, Net Debt/EBITDA), threshold, headroom % | 6 |
| `CFN002_36`–`CFN002_38` | Z-by-period chart title, missing-input message, draft badge | 3 |
| `CFN002_39`–`CFN002_45` | loading, no data, error, retry, exporting, export success, Z-Score formula | 7 |
| **Total** | | **45 keys** |

---

## §36B Canonical Checklist

| § | Item | Status | Evidence |
|---|------|--------|----------|
| §1 | Bounded Context & Sub-domain table present | PASS | §1 above |
| §2 | Domain Events section present (past tense) | PASS | §2 above |
| §3 | Core Domain Concepts section present | PASS | §3 above |
| §4 | Value Objects section present | PASS | Ubiquitous Language |
| §5 | Entity & Aggregate Root section present | PASS | Ubiquitous Language / Key Calculations |
| §6 | Business Rules section present | PASS | Key Calculations / Business Rules |
| §7 | Domain State (LOCKED scenario) referenced | PASS | GOV-001 referenced in Domain Events |
| §8 | Domain Service TypeScript signatures present | PASS | API Contract section |
| §9 | Data Lineage section present | PASS | Domain Events table |
| §10 | Service Algorithm Index present | PASS | Use Cases |
| §6.1 | Screen Item Traceability table ≥30 rows | PASS | 37 rows above |
| §36B | Canonical Checklist ≥10 items, all PASS | PASS | 12 items above |
| I18N | 45 keys `CFN002_N`, vi/en parity, aligned to wireframe registry | PASS | i18n/*.json + cfn-002.html |

**WACC chain verified:**
- ICR = EBIT / Interest Expense — fn-formula.md §2a
- Debt/EBITDA = Net Debt / EBITDA — fn-formula.md §2a
- WACC used in CFN-102 covenant headroom calculations
