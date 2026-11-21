# Step-4 uk-review FIX Assignment — P0/P1/P2 Tasks

> **Type**: TASK TICKET — Step teams fix issues identified by step-4 audit
> **Status**: **uk-review = FAIL** — 56 screen IDs blocked (P0)
> **Date**: 2026-10-10
> **Audit source**: `.claude/step4_audit_report.md` | MATRIX updated ✅

---

## Executive Summary

| Priority | Count | Finding | Fix By Step |
|----------|-------|---------|-------------|
| **P0** | 65 SPEC files (56 screen IDs) | §36A KPIs/charts/tables/computed values không có ALGO-\w+ trace | **Step-2 + Step-3** |
| **P0** | 72 SPEC files | §36A thiếu ALGO column header | **Step-2 + Step-3** |
| **P1** | 44 SPEC files | §36A header sai: "Domain Concept"/"Domain Source" thay vì "Domain Meaning" | **Step-3** |
| **P1** | 74 SPEC files | §7 DTO không trace về domain/design.md §7 | **Step-3** |
| **P1** | 11 SPEC files | §7 thiếu API table (Method/Resource) | **Step-3** |
| **P1** | 27 SPEC files | §7 thiếu Request DTO keyword | **Step-3** |
| **P1** | 24 SPEC files | §7 thiếu Response DTO keyword | **Step-3** |
| **P1** | 7 screens | §9 State Machine thiếu INITIAL/LOADING/LOADED/ERROR | **Step-3** |
| **P1** | 10 screens | §13 I18N: cả vi.json + en.json đều missing | **Step-5** |
| **P1** | 3 screens | §13 I18N: 1 file (vi hoặc en) missing | **Step-5** |
| **P1** | 3 screens | §13 I18N: vi/en key count mismatch | **Step-5** |
| **P1** | 1 screen | §36B FAIL items (ANL-002A) không có Evidence column | **Step-3** |
| **P1** | 4 screens | §36B thiếu Evidence column (0 FAIL, P2-level) | **Step-3** |
| **P2** | 75 files | domain/design.md §6.1 thiếu ALGO column | **Step-2** |
| **P2** | 1 file | SET-001A domain/design.md thiếu §6.1 section | **Step-2** |

---

## 🔴 STEP-2 (uk-domain) — Domain Model + ALGO Files

### TASK 2A — Tạo ALGO files cho KPIs chưa trace (P0, 65 SPEC files)

**Scope**: 65 SPEC.pdf files có §36A table nhưng **zero** `ALGO-\w+` inline references. Cần tạo ALGO files cho tất cả KPIs/metrics/charts/tables/computed values.

**Screens cần ALGO files mới** (đã có KPIs nhưng không có ALGO refs):

| Screen | KPI/Metric/Chart cần ALGO |
|--------|--------------------------|
| ACC-102A | `balanceBefore`, `balanceAfter`, `balanceCheck` |
| APA-003A | `kpiTotalReceived`, `kpiTotalApplied`, `kpiTotalUnapplied` |
| CAS-001A | `totalAvailableBalance`, `netCashFlowYtd`, `quickRatio` |
| CAS-003A | `lineChart5Y`, `waterfallChart`, `b03Table` |
| CFN-001A | `roeKpi`, `deltaQoQ`, `deltaYoY`, `cagr`, `bienLoiNhuanRong` |
| CFN-002A | `zScoreKpi`, `x1ToX5Table`, `zLineChart` |
| CFN-003A | `laiSuatChietKhau` (discount rate) |
| CFN-004A | `roResult`, `waccResult`, `leverageSlider` |
| CFN-101A | `rfInput`, `debtRatioInput`, `taxRateLabel` |
| CFN-102A | `covenantList`, `heSoThanhToanToiThieu` |
| DAT-001A | `overallReadyPct`, `historyCoverage`, `missingPeriodCount` |
| DAT-003A | `totalAvailable`, `lechBctcNh` |
| DAT-004A | `totalOpen`, `itemCount`, `errorCount` |
| DAT-005A | `preview13w` (chart) |
| GOV-001A | `kpiStrip`, `kpiTransactionCount`, `kpiAdjustmentCount` |
| HOM-001A | `kpiCash`, `kpiArOverdue`, `kpiApDue7d` |
| ORD-002B | `computedSummary` (qty × price + fee 0.3%) |
| PFL-001A | `totalValue`, `totalGainLoss`, `portfolioCount` |
| PFL-002A | `totalValue`, `totalGainLoss`, `totalReturn` |
| SEC-001A | `resultsTable` (security master) |
| SEC-002A | `kpiStrip`, `volumeKpi`, `marketCapKpi` |
| SEC-002B | `priceChart`, `chartTypeSelector` |
| SEC-003A | `watchlistTable` |
| SET-001D | `sessionsTable` |
| SYS-104A | `matrixTable`, `matrixScreenRow` |
| TAX-001A | `kpiTaxLiabilities`, `kpiRealizedGains`, `kpiUnrealizedGains` |
| TAX-002A | `taxLotsTable`, `lotSymbol`, `lotAcquisitionDate` |
| TSX-001A | `metricSelector`, `workspaceMatrix` |
| TSX-001B | `convertedMatrix` |
| TSX-002A | `heatmapTable` |
| TSX-002B | `varianceTable` |
| TSX-003A | `metricSelector`, `comparisonTable` |
| TSX-101A | `favoriteMetricsSelector`, `presetPacksGrid` |
| TSX-102A | `horizonInfo` (computed maxQuarters) |
| UID-001A | `kpiExplainPanel`, `kpiValueDisplay` |

**Exception**: 9 SPEC files đã có ALGO refs → không cần tạo mới:
- ACC-001A (ALGO-001/002/003/005/011), ACC-002A/B/C (ALGO-001~007), ACC-005A (ALGO-101~106)
- ANL-001A (ALGO-ANL), CAS-002A (ALGO-CF), DAT-101A (ALGO-DAT101), SYS-106A (ALGO-SYS)

### TASK 2B — Cập nhật design/design.md §6.1 — Thêm ALGO column (P2, 75 files)

**Target**: `.claude/screens/{CTX}/{NUM}/{VARIANT}/domain/design.md`

**Current §6.1 header**:
```
| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
```

**Required §6.1 header** (theo step-4/SKILL.md §36A checklist):
```
| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
```

**Action**: Thêm cột `ALGO` vào §6.1 table của tất cả 75 design/design.md files. Điền `ALGO-XXX` hoặc `-` cho mỗi row.

### TASK 2C — Fix SET-001A missing §6.1 (P2, 1 file)

- File: `.claude/screens/SET/001/a/domain/design.md`
- Thêm §6.1 Screen Item Traceability table (reference từ SPEC §36A)

---

## 🔵 STEP-3 (uk-design) — SPEC.md Updates

### TASK 3A — Fix §36A header column name (P1, 44 files)

**Rule**: §36A header phải dùng "Domain Meaning" (không được "Domain Concept" hay "Domain Source")

| Header hiện tại | Files (34 + 11 = 44) | Header cần |
|-----------------|----------------------|------------|
| "Domain Concept" | ACC-001A, ACC-003A, ACC-005A, ACC-101A, ACC-102A, ANL-001A, APA-102A, CAS-001A, CAS-002A, CAS-003A, CAS-101A, CAS-102A, CFN-001A~102A, DAT-001A~006A, ORD-001A, ORD-002A, ORD-002B, PFL-002B~D, SEC-001A, SEC-002A, SEC-002B | "Domain Meaning" |
| "Domain Source" | DAT-101A~103A, FRM-001A, FRM-002A, FRM-101A, FRM-102A, GOV-001A, HOM-001A, PFL-001A, PFL-002A | "Domain Meaning" |

### TASK 3B — §36A cite ALGO refs từ design.md §6.1 (P0, 65 files)

**Rule**: §36A table phải = trích dẫn từ design/design.md §6.1, KHÔNG tự tạo row mới. Và KPIs phải link tới ALGO-\w+ files.

**Action**: Với mỗi SPEC §36A table:
1. Đối chiếu với design.md §6.1 table
2. Thêm `ALGO-\w+` reference vào cell Domain Meaning của KPIs/charts/tables/computed values
3. Đảm bảo row count §36A = row count §6.1

**72 SPEC files** thiếu cả ALGO column header và inline ALGO refs → cần update header + thêm refs.

### TASK 3C — Fix §7 DTO tracing (P1, 74 files cần update)

**Rule**: §7 DTO phải trace về `domain/design.md §7`

**Sub-tasks**:
1. **11 SPEC files** thiếu API table → thêm bảng `| Method | Resource | Request DTO | Response DTO |`
   - ACC-005A, ANL-002A, APA-001A, APA-002A, APA-003A, CAS-001A, CAS-002A, CAS-003A, CAS-101A, CAS-102A, TSX-002B
2. **27 SPEC files** thiếu "Request DTO" keyword → thêm `Request DTO` header
3. **24 SPEC files** thiếu "Response DTO" keyword → thêm `Response DTO` header
4. **74 SPEC files** (trừ UID-001A) → thêm reference `domain/design.md §7` vào §7 section

### TASK 3D — Fix §9 State Machine (P1, 7 screens)

**Rule**: State Machine phải có INITIAL / LOADING / LOADED / ERROR

| Screen | States hiện tại | States cần thêm |
|--------|-----------------|-----------------|
| ACC-002B (modal) | CLOSED, OPEN, PROCESSING, SUCCESS, ERROR | INITIAL, LOADING, LOADED |
| ACC-002C (modal) | CLOSED, OPEN, PROCESSING, SUCCESS, ERROR | INITIAL, LOADING, LOADED |
| ACC-003A (modal) | CLOSED, OPEN, PROCESSING, SUCCESS, ERROR | INITIAL, LOADING, LOADED |
| ORD-002B (modal) | INITIAL, VALIDATING, READY, SUBMITTING, SUCCESS, ERROR | LOADING, LOADED |
| TAX-002A | INITIAL, LOADED, ERROR | LOADING |
| TSX-001C (export tab) | IDLE, CONFIGURING, EXPORTING, COMPLETED, FAILED | INITIAL, LOADING, LOADED |
| UID-002A (component) | INITIAL, VALID, APPLYING, APPLIED, ERROR | LOADING, LOADED |

**Action**: Cập nhật §9 State Machine để có đủ 4 base states: INITIAL, LOADING, LOADED, ERROR. Các state domain-specific vẫn giữ lại.

### TASK 3E — Fix §36B Evidence column (P1, 1 screen + P2, 4 screens)

**P1**: ANL-002A — 2 FAIL items cần Evidence column:
```
| 4 | 5-layer architecture... | FAIL | Evidence: [TODO] |
| 9 | A11Y: ARIA roles...   | FAIL | Evidence: [TODO] |
```

**P2**: APA-003A, APA-101A, CAS-002A, UID-002A — thêm Evidence column vào §36B header

---

## 🟡 STEP-5 (uk-code-i18n) — I18N Bundle Creation

### TASK 5A — Tạo i18n bundles (P1, 16 screens)

**BOTH_MISSING** (10 screens — tạo cả vi.json + en.json):
| Screen | Action |
|--------|--------|
| ACC-003A | Tạo cả 2 file từ §13 keys |
| ACC-101A | Tạo cả 2 file |
| ACC-102A | Tạo cả 2 file |
| APA-102A | Tạo cả 2 file |
| ORD-002B | Tạo cả 2 file |
| PFL-002C | Tạo cả 2 file |
| PFL-002D | Tạo cả 2 file |
| SEC-002B | Tạo cả 2 file |
| SEC-003A | Tạo cả 2 file |
| SYS-106A | Tạo cả 2 file |

**ONE_MISSING** (3 screens — en.json missing):
| Screen | Action |
|--------|--------|
| SET-001B | Tạo en.json, đồng bộ keys với vi.json |
| SET-001C | Tạo en.json, đồng bộ keys với vi.json |
| SET-001D | Tạo en.json, đồng bộ keys với vi.json |

**MISMATCH** (3 screens — en có thừa keys):
| Screen | vi | en | Action |
|--------|-----|-----|--------|
| CAS-001A | 17 | 30 | Thêm 13 keys vào vi.json |
| CAS-002A | 19 | 31 | Thêm 12 keys vào vi.json |
| CAS-003A | 21 | 24 | Thêm 3 keys vào vi.json |

---

## 🔄 Execution Order (Strict)

```
Step-2 (uk-domain)
  ├─ TASK 2A: Tạo ALGO files cho 65 SPEC files (P0)
  ├─ TASK 2B: Thêm ALGO column vào §6.1 của 75 design files (P2)
  └─ TASK 2C: Fix SET-001A §6.1 (P2)
      ↓
Step-3 (uk-design)
  ├─ TASK 3A: Fix §36A header (Domain Meaning) — 44 files (P1)
  ├─ TASK 3B: Cập nhật §36A cite ALGO refs — 65 files (P0)
  ├─ TASK 3C: Fix §7 DTO — 74 files (P1)
  ├─ TASK 3D: Fix §9 State Machine — 7 screens (P1)
  └─ TASK 3E: Fix §36B Evidence — 5 files (P1/P2)
      ↓
Step-4 re-audit (uk-review)
  └─ Verify: 0 P0 → uk-review = PASS for all 63 screen IDs
      ↓
Step-5 (uk-code-i18n)
  └─ TASK 5A: Tạo/fix i18n bundles — 16 screens (P1)
      ↓
Step-5 (uk-code-domain + uk-code-html) — unblocked
```

> **BLOCKER**: 56 screen IDs đang FAIL → **không thể chạy step-5 code generation** cho đến khi step-2 + step-3 hoàn thành và step-4 re-audit PASS.

---

## File Deliverables

| File | Purpose |
|------|---------|
| `.claude/step4_audit_report.md` | Full audit findings (READ-ONLY reference) |
| `.claude/screens/MATRIX.md` | Updated with uk-review column (PASS/FAIL per screen) |
| `.claude/step4_fix_assignment.md` | This file — task ticket for step teams |
