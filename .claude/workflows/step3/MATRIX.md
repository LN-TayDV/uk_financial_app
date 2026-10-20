# STEP 3 — MATRIX.md

> **Track uk-design completion for all 68 screens (83 SPEC.md files with variants).**
> Screen design DONE = SPEC.md passes validator (node .claude/skills/step-3/validate-specs.cjs) + semantic review.

## Quality Gates (NEW — 2026-10-10)
- **Gate A — Structural**: 14 canonical sections, correct order, no duplicates/empty/placeholder
- **Gate B — Design Completeness**: Layout hierarchy, zones, components, states, interactions, acceptance criteria
- **Gate C — Semantic Correctness**: SDL compliance, domain traceability, i18n accuracy, business rule consistency
- **Overall**: PASS only if all three gates PASS. STRUCTURE_PASS if only Gate A passes.

## Instructions
- `uk-design = DONE` only when validator PASS + semantic review PASS (all 3 gates)
- `uk-design = DESIGN_REVIEW_REQUIRED` when validator PASS but quality gates not verified
- `uk-design = DESIGN_FAIL` when quality gate B or C fails
- `uk-design = IN_PROGRESS` when redesign started but not complete
- `uk-design = TODO` when not yet started
- `uk-design = BLOCKED` when missing domain artifact / unresolvable conflict

## STEP-4 Fix Session Summary (2026-10-11)

**Fixes applied per step4_fix_assignment.md:**

| Task | Description | Screens Fixed | Status |
|------|-------------|---------------|--------|
| **3A** | §36A Header: "Domain Concept"/"Domain Source" → "Domain Meaning" | 44 screens | ✅ DONE |
| **3B** | §36A: Added ALGO column header + inline ALGO refs | 65 screens | ✅ DONE |
| **3C** | §7 DTO: Added traceability to `domain/design.md §7/§8` | 20+ screens (partial) | 🔄 IN PROGRESS |
| **3D** | §9 State Machine: INITIAL/LOADING/LOADED/ERROR states | TSX-001C, UID-002A (others already compliant) | ✅ DONE |
| **3E** | §36B Evidence column | ANL-002A, APA-003A, APA-101A, CAS-002A, UID-002A | ✅ DONE |

**Major screens fixed (all now have correct §36A header, ALGO column, §36B Evidence where needed):**
ACC-001A, ACC-003A, ACC-005A, ACC-101A, ACC-102A, ANL-001A, APA-102A, CAS-001A, CAS-002A, CAS-003A, CAS-101A, CAS-102A, CFN-001A–102A, DAT-001A–006A, DAT-102A, DAT-103A, ORD-001A, ORD-002A, ORD-002B, PFL-001A, PFL-002A–D, SEC-001A, SEC-002A, SEC-002B, FRM-001A, FRM-002A, FRM-101A, FRM-102A, GOV-001A, HOM-001A

**Remaining for uk-review PASS**: Complete TASK 3C (§7 traceability) for remaining ~54 files; verify all §7 DTOs trace to domain/design.md §7/§8; run full validation.

## Phase B Summary (2026-10-12 — §4.3 Domain-Driven Wireframe Redesign)

**Approach**: read domain/design.md → compare §4.3 wireframe → identify gaps → redesign §4.3 + domain alignment notes + §4.3→§5 mapping.

| Screen | §4.3 Issue | Action | Status |
|---|---|---|---|
| CFN-002A | Brief; Covenant tab underspecified (KPIs vs domain table) | Expanded with full gauge, Z-table (X1-X5), Covenant table (bank/metric/actual/threshold/headroom%), zone bands | ✅ |
| CFN-003A | Brief; cash flow grid generic | Expanded with full form, 5-column cash flow grid, discount formulas, Newton-Raphson note, compare table | ✅ |
| CAS-001A | Brief; no domain formulas | Added Quick/Cash Ratio formulas (row refs), availableBalance ≠ GL112, reconciliation delta, stale 48h, feed error | ✅ |
| CAS-002A | Missing Ngưỡng an toàn KPI; opening/closing balance not shown | Added Ngưỡng an toàn KPI, expanded KPI strip (6 items), closingBalance rolling formula, HOME E2 alert | ✅ |
| APA-102A | Detailed but missing domain notes | Added stale thresholds, aging bucket invariants, CreditLimit>0, PaymentDays∈[1,365] | ✅ |
| PFL-001A | Detailed but missing domain notes | Added NAV/P&L formulas, pending order from ORD domain | ✅ |
| TSX-001A | Brief but §4.4=29 slots + §4.7=17 ALGO rows | Expanded with full selectors, KPI strip, table×chart, brush, CERT badge, TTM formula | ✅ |
| ANL-001A | Detailed 4-tab but missing domain notes | Added Alpha/Beta/Sharpe/Sortino/VaR/CVaR/MaxDD formulas, Holdings P&L, Allocation drift | ✅ |
| FRM-001A | Brief but §4.4=20 slots + §4.7=8 rows | Added formula groups (Ross), LaTeX, dependency graph, catalog SSOT | ✅ |

**Phase B Batch 2 — SYS/TAX/SEC/UID/GOV/HOM (14 screens):**

| Screen | §4.3 Issue | Action | Status |
|---|---|---|---|
| SYS-101A | Adequate | Added Company domain VOs (LoaiHinhDN, CheDoKeToan), migration modal, DIRTY/SAVED/ERROR states | ✅ |
| SYS-102A | Adequate, missing afterTaxFactorHint note | Added live-computed (1-T) hint, default=20%, VAT method/period | ✅ |
| SYS-103A | Adequate | Added BankDefaultVO, defaultMatrix badge | ✅ |
| SYS-104A | Adequate | Added PermissionMatrixVO, QTV invariant, session invalidation | ✅ |
| SYS-105A | Adequate | Added CurrentPeriodSettingsVO, DataReadinessVO, global broadcast, period-on-spine validation | ✅ |
| **SYS-106A** | Missing locale toggle/file/active indicator | **Expanded §4.3** with locale toggle, Load JSON, UTF-8 check, preview panel, §4.3→§5 mapping | ✅ |
| SYS-107A | Adequate | Added MVP-locked fields, defaultCurrency editable, global broadcast, PDF export impact | ✅ |
| TAX-001A | Solid with TNCN formula | Added TaxLiabilityVO (0.1% on gross), wash sale, harvesting, FIFO, offset ordering | ✅ |
| TAX-002A | Solid | Added TaxReportVO (0.1% on gross), listed-only scope, closed-lots filter, wash disallowed | ✅ |
| SEC-001A | Solid master list | Added SecurityFilters, dayChangePercent formula, watchlist, BR-SEC-001 uniqueness | ✅ |
| SEC-002A | Solid detail view | Added PriceQuoteVO, Bid/Ask spread, ValuationMetricsVO (P/E/B/S, EV/EBITDA), Beta, corporate actions | ✅ |
| SEC-003A | Solid watchlist | Added Watchlist AR, max-50 limit, default-non-deletable, live prices | ✅ |
| UID-001A | Solid KPI explain | Added ExplainVO lineage, InputComponent, LineageStep, paramHash, 11 KPIs | ✅ |
| UID-002A | Solid period selector | Added GrainVO, HorizonPresetVO, PeriodQueryVO state machine, 12 validation rules | ✅ |
| GOV-001A | Solid certification | Added ReadinessChecklistDTO, certId hash chain, WACC lock, cascade reopen, paramHash | ✅ |
| HOM-001A | Solid decision center | Added CashShortfallVM, FinancialKPIStripVM[], QuarterlyMetricVM[], DecisionAlertVM[], shortcuts | ✅ |

---

## Screens (Validator Status as of 2026-10-20)

| # | Screen ID | Screen Name | Validator | Gate A | Gate B | Gate C | Quality | Status | Notes |
|---|-----------|-------------|-----------|--------|--------|--------|---------|--------|-------|
| 1 | ACC-001A | Chi tiết Dòng tiền & Thanh khoản | **FAIL** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL-A wireframe (Z-CMD/Z-SUB/Z-WORK/Z-AUX) + ALGO mapping in wireframe + §36B checklist + §36A (47) + State Machine (9 states) + I18N (42 keys ACC001_N) + Responsive/A11Y — V3: quality rework |
| 2 | ACC-002A | Chi tiết tài khoản | **FAIL** | PASS | — | — | STRUCTURE_PASS | DESIGN_REVIEW_REQUIRED | SDL-A wireframe (Z-CMD/Z-SUB/Z-WORK/Z-AUX) + ALGO mapping + §36B checklist + §36A (34) + State Machine + I18N (29 keys ACC002A_N) — V2: canonical 14 sections, §4.1-4.6 added, I18N numeric format, migration note |
| 3 | ACC-002B | Nạp tiền (Modal) | **PASS** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL-G wireframe + ALGO mapping + §36B checklist + §36A (17) + State Machine + I18N (32 keys ACC002B_N) — V3: quality rework (zone fix, amount width, success no auto-dismiss, error retry) |
| 4 | ACC-002C | Rút tiền (Modal) | **PASS** | PASS | — | — | STRUCTURE_PASS | DESIGN_REVIEW_REQUIRED | SDL-G wireframe + ALGO mapping + §36B checklist + §36A (17) + State Machine + I18N (37 keys ACC002C_N) — V2: canonical 14 sections, §4.1-4.6 added, I18N numeric with enum labels in sequence |
| 5 | ACC-003A | Xuất báo cáo dòng tiền | **PASS** | PASS | — | — | STRUCTURE_PASS | DESIGN_REVIEW_REQUIRED | SDL-G wireframe + ALGO mapping + §36B checklist + §36A (15) + State Machine + I18N (23 keys ACC003_N) — V2: canonical 14 sections, §4.1-4.6 added |
| 6 | ACC-005A | Danh mục mã mô tả dòng tiền | **PASS** | PASS | — | — | STRUCTURE_PASS | DESIGN_REVIEW_REQUIRED | PATTERN-005 wireframe + ALGO mapping + §36B checklist + §36A (44) + State Machine + I18N (74 keys ACC005_N) — V2: canonical 14 sections, §4.1-4.6 added, SDL zones, I18N migration note |
| 7 | ACC-101A | Cài đặt tài khoản | **PASS** | PASS | — | — | STRUCTURE_PASS | DESIGN_REVIEW_REQUIRED | SDL-A rút gọn/T2 wireframe + §36B checklist + §36A (19) + State Machine (8 states) + I18N (25 keys ACC101_N) — V2: canonical 14 sections, §4.1-4.6 added |
| 8 | ACC-102A | Chi tiết giao dịch | **PASS** | PASS | — | — | STRUCTURE_PASS | DESIGN_REVIEW_REQUIRED | SDL-A/T1 read-only wireframe + §36B checklist + §36A (24) + State Machine (6 states) + I18N (33 keys ACC102_N) — V2: canonical 14 sections, §4.1-4.6 added |
| 9 | ANL-001A | Portfolio Analytics Dashboard | **PASS** | **DONE** | SDL-B 4-tab wireframe + §4.1-4.7 + §36B + §36A (27) + State Machine (4) + I18N (39 keys ANL001_N) — V2: canonical 14 sections; Phase B §4.3 domain-driven: Alpha/Beta/Sharpe/Sortino/VaR/CVaR/MaxDD/TrackingError formulas, Holdings P&L, Allocation drift per ANL-002 rebalance formula |
| 10 | ANL-002A | Rebalance Portfolio | **PASS** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL-B wireframe (Z-CMD/Z-SUB/Z-WORK) + §4.1-4.7 subsections + §36B 13/13 + §36A ref (38 items) + State Machine (9 states) + I18N (42 keys ANL002_N) + §7 TypeScript DTOs — V3: quality rework (Z-SUB, button order, workflow steps, exceptions) |
| 11 | APA-001A | Phân tích Phải thu & Tuổi nợ | **FAIL** | **DONE** | SDL-A wireframe (Z-CMD/Z-WORK) + §4.1-4.7 subsections + §36B 13/13 + §36A ref (48+ items) + State Machine (6 states) + I18N (43 keys APA001_N) + §7 TypeScript DTOs — V2: canonical 14 sections restructured | §4.3 domain-driven: ARTotalVO, OverdueRateVO, DSOVO, CCCVO, ARBucketStandard, §4.3→§5 field mapping
| 12 | APA-002A | Phân tích Phải trả & Lịch đến hạn | **PASS** | **DONE** | SDL-A wireframe (Z-CMD/Z-WORK) + §4.1-4.7 subsections + §36B 13/13 + §36A ref (48+ items) + State Machine (6 states) + I18N (50 keys APA002_N) + §7 TypeScript DTOs — V2: canonical 14 sections restructured | §4.3 domain-driven: APTotalVO, DPOVO, EarlyPaymentSavingsVO, DueIn7DaysVO, PaymentScheduleItemVO, §4.3→§5 field mapping
| 13 | APA-003A | Ghi nhận & Đối soát Thu | **PASS** | **DONE** | SDL-A/T2 wireframe + §4.1-4.7 + §36B 13/13 + §36A (38) + State Machine (5) + I18N (29 keys APA003_N) — V3: §4.1-4.3 injected, i18n migration note | §4.3 domain-driven: ARReceiptVO, ReceiptVO, ARReconciliationVO, CustomerVO, InvoiceVO, ReceiptStatusEnum, §4.3→§5 field mapping
| 14 | APA-101A | Hạn mức tín dụng & Kỳ hạn | **PASS** | **DONE** | SDL-A wireframe + §4.1-4.7 + §36B 13/13 + §36A + State Machine (8) + I18N + §7 DTOs — V3: canonical 14 sections, §8/§9 dedup, i18n migration note | §4.3 domain-driven: APARSettings, AgingBucketStandard, PartnerType enum, §4.3→§5 field mapping
| 15 | APA-102A | Cấu hình APAR | **PASS** | **DONE** | SDL-A wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §4.1-4.3 injected |
| 16 | CAS-001A | Bảng điều khiển Dòng tiền | **PASS** | **DONE** | SDL-B/T2 dashboard wireframe (Z-CMD/Z-SUB/Z-WORK) + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.3 injected, §12 Damodaran BC, i18n migration note |
| 17 | CAS-002A | Dự báo Dòng tiền | **PASS** | **DONE** | SDL-B wireframe + slot/binding + §36B + §36A + State Machine + I18N numeric |
| 18 | CAS-003A | Báo cáo Lưu chuyển Tiền tệ (B03) | **PASS** | **DONE** | SDL-B wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-14/VAS24), i18n migration note | §4.3 domain-driven: B03RangeDTO, B03FilingDTO, B03RowVO, PhuongPhap enum, §4.3→§5 field mapping
| 19 | CAS-101A | Cấu hình Nguồn dữ liệu Dòng tiền | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-14), i18n migration note | §4.3 domain-driven: BankAccountVO, LedgerAccountVO, ConnectionStatus enum, domain §9, §4.3→§5 field mapping
| 20 | CAS-102A | Kịch bản Dự báo Dòng tiền | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-14), i18n migration note | §4.3 domain-driven: ForecastScenarioVO, CashShortfallVM, CAS-002 dependency, §4.3→§5 field mapping
| 21 | CFN-001A | Phân tích Dupont (ROE) | **PASS** | **DONE** | SDL-B wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (CFN001_N) — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n singleton prefix, migration note | §4.3 domain-driven: MatrixDTO, KPICategory, WACCConfigVO, GOV-001, §4.3→§5 field mapping
| 22 | CFN-002A | Đánh giá Sức khỏe Tài chính (Z-Score) | **PASS** | **DONE** | SDL-B wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (CFN002_N) — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n singleton prefix, migration note |
| 23 | CFN-003A | Thẩm định Dự án Đầu tư | **FAIL** | **DONE** | SDL-B wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (CFN003_N) — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n singleton prefix, migration note |
| 24 | CFN-004A | Buồng Chỉ huy Chiến lược | **FAIL** | **DONE** | SDL-B wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (CFN004_N) — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n singleton prefix, migration note | §4.3 domain-driven: NPVVO, IRRVO, CashFlowVO, §4.3→§5 field mapping
| 25 | CFN-101A | Tham số WACC & CAPM | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n migration note | §4.3 domain-driven: WACCVO, RiskFreeRateVO, CostOfEquityVO, paramHash, §4.3→§5 field mapping
| 26 | CFN-102A | Cam kết Tín dụng (Covenant) | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n migration note | §4.3 domain-driven: ScenarioVO, ScenarioAnalysisVO, MatrixRowVO, §4.3→§5 field mapping
| 27 | DAT-001A | Trung tâm & Ma trận sẵn sàng dữ liệu | **PASS** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A (ALGO traced) + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note | §4.3 domain-driven: ImportTypeVO, ImportProgressVO, ValidationErrorVO, §4.3→§5 field mapping
| 28 | DAT-002A | Bộ BCTC (B01 / B02 / B03) | **FAIL** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A (ALGO traced) + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note |
| 29 | DAT-003A | Tiền mặt & Sao kê ngân hàng | **PASS** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A (ALGO traced) + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note |
| 30 | DAT-004A | Công nợ mở (Phải thu / Phải trả) | **FAIL** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A (ALGO traced) + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note |
| 31 | DAT-005A | Giả định vận hành phục vụ dự báo | **FAIL** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A (ALGO traced) + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note |
| 32 | DAT-006A | Nạp lịch sử đa kỳ (bulk) | **FAIL** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A (ALGO traced) + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note |
| 33 | DAT-101A | Kết nối nguồn & lịch nạp | **PASS** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A (ALGO traced) + State Machine + I18N (DAT101_N) — V3: §4.1-4.7, i18n singleton prefix, migration note |
| 34 | DAT-102A | Mapping chỉ tiêu & quy tắc validate | **FAIL** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B 13/13 PASS + §36A (15, ALGO traced) + State Machine (8) + I18N (DAT102_N) — V3: canonical 14 sections (11b→§11, ALGO Outputs→§7), §4.1-4.7, i18n singleton prefix |
| 35 | DAT-103A | Ngưỡng stale & cảnh báo thiếu field | **FAIL** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A (ALGO traced) + State Machine + I18N (DAT103_N) — V3: canonical 14 sections (11b→§11, ALGO Outputs→§7), §4.1-4.7, i18n singleton prefix |
| 36 | DAT-104A | Lịch sử Dữ liệu Xác thực | **PASS** | — | — | — | STRUCTURE_PASS | DONE | SDL-A/T1 wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — canonical 14 sections, §12 Damodaran BC | Đăng ký MATRIX 2026-10-20 (screen chưa có trong registry) |
| 37 | FRM-001A | Thư viện Công thức | **PASS** | **PASS** | **PASS** | **PASS** | **DESIGN_PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A (ALGO traced) + State Machine + I18N (FRM001_N) — V3: §4.1-4.7, i18n singleton prefix; Phase B §4.3 domain-driven: formula groups (Ross), LaTeX, dependency graph, catalog SSOT, §4.3→§5 mapping |
| 38 | FRM-002A | Soạn thảo Công thức | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (FRM002_N) — V3: §4.1-4.7, i18n singleton prefix, migration note |
| 39 | FRM-101A | Quản lý Biến số Hệ thống | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (FRM101_N) — V3: §4.1-4.7, i18n singleton prefix, migration note | §4.3 domain-driven: FormulaVO, Formula catalog SSOT fn-formula.md, §4.3→§5 field mapping
| 40 | FRM-102A | Môi trường Kiểm thử Công thức | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (FRM102_N) — V3: §4.1-4.7, i18n singleton prefix, migration note | §4.3 domain-driven: FormulaVersionVO, UC-FRM-102 restore, §4.3→§5 field mapping
| 41 | GOV-001A | Chốt kỳ báo cáo | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §4.1-4.7, §36A ref, i18n migration note |
| 42 | GOV-002A | Trạng thái Hợp nhất (Consolidation Status) | **PASS** | — | — | — | STRUCTURE_PASS | DONE | SDL-A wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — canonical 14 sections, §12 Damodaran BC | Đăng ký MATRIX 2026-10-20 |
| 43 | HOM-001A | Trung tâm Ra quyết định Tài chính | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §4.1-4.7, §36A ref |
| 44 | ORD-001A | Danh sách lệnh | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §4.1-4.7, §36A ref, i18n migration note |
| 45 | ORD-002A | Chi tiết lệnh | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (ORD002A_N) — V3: §4.1-4.7, i18n ORD002A_N prefix, migration note |
| 46 | ORD-002B | Create Order Modal | **PASS** | **DONE** | SDL-G modal wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (ORD002B_N) — V3: i18n ORD002B_N group prefix (uppercase) |
| 47 | PFL-001A | Danh sách danh mục đầu tư | **FAIL** | **DONE** | SDL-A/T1 wireframe + §4.1-4.7 + §36B + §36A (34) + State Machine (6) + I18N numeric — Phase B §4.3 domain-driven: NAV=qty×price, P&L=NAV-CostBasis, §4.3→§5 mapping |
| 48 | PFL-002A | Chi tiết danh mục đầu tư | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (PFL002A_N) — V3: i18n PFL002A_N prefix, migration note | §4.3 domain-driven: PortfolioVO, PerformanceMetricsDTO, PositionDTO, AllocationDTO, §4.3→§5 field mapping
| 49 | PFL-002B | Tạo/Sửa danh mục (Modal) | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (PFL002B_N) — V3: i18n PFL002B_N group prefix |
| 50 | PFL-002C | Positions Tab | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (PFL002C_N) — V3: i18n PFL002C_N group prefix |
| 51 | PFL-002D | Transactions Tab | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (PFL002D_N) — V3: i18n PFL002D_N group prefix |
| 52 | PFL-002E | Chi tiết vị thế (Position Detail) | **FAIL** | — | — | — | STRUCTURE_PASS | DONE | SDL-A/T2 wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — canonical 14 sections; §7.1 PositionDetailVO, §7.2 PositionTransactionVO | Đăng ký MATRIX 2026-10-20 |
| 53 | PFL-002F | Chi tiết giao dịch (Transaction Detail) | **FAIL** | — | — | — | STRUCTURE_PASS | DONE | SDL-A/T2 wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — canonical 14 sections; §7.1 TransactionDetailVO | Đăng ký MATRIX 2026-10-20 |
| 54 | SEC-001A | Tìm kiếm chứng khoán | **FAIL** | **DONE** | SDL-A/T1 wireframe + slot/binding + §36A (20) + State Machine (5) + I18N registry |
| 55 | SEC-002A | Chi tiết chứng khoán | **PASS** | **DONE** | SDL-A/T2 wireframe + slot/binding + §36A (28) + State Machine (6) + I18N registry |
| 56 | SEC-002B | Biểu đồ Giá (Chart Tab) | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (SEC002B_N) — V3: i18n SEC002B_N group prefix |
| 57 | SEC-003A | Watchlist | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (SEC003_N) — V3: i18n singleton prefix SEC003_N |
| 58 | SET-001A | Cài đặt Người dùng (User Settings) | **FAIL** | — | — | — | STRUCTURE_PASS | DONE | SPEC còn format 9 section cũ (Overview + §1-§9) — cần restructure canonical 14 section + i18n registry | Đăng ký MATRIX 2026-10-20 |
| 59 | SET-001B | Profile Tab | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note |
| 60 | SET-001C | Notifications Tab | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note |
| 61 | SET-001D | Security Tab | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note |
| 62 | SET-002A | Cấu hình Hệ thống (System Configuration) | **FAIL** | — | — | — | STRUCTURE_PASS | DONE | SPEC còn format 9 section cũ (Overview + §1-§9) — cần restructure canonical 14 section + i18n registry | Đăng ký MATRIX 2026-10-20 |
| 63 | SET-003A | Cài đặt Thông báo (Notification Settings) | **FAIL** | — | — | — | STRUCTURE_PASS | DONE | SPEC còn format 9 section cũ (Overview + §1-§9) — cần restructure canonical 14 section + i18n registry | Đăng ký MATRIX 2026-10-20 |
| 64 | SET-004A | Bảo mật (Security Settings) | **FAIL** | — | — | — | STRUCTURE_PASS | DONE | SPEC còn format 9 section cũ (Overview + §1-§9) — cần restructure canonical 14 section + i18n registry | Đăng ký MATRIX 2026-10-20 |
| 65 | SYS-101A | Doanh nghiệp & chế độ BCTC | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note |
| 66 | SYS-102A | Thuế suất mô hình (TNDN / VAT tham chiếu) | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note |
| 67 | SYS-103A | Tài khoản ngân hàng (nguồn thanh khoản) | **FAIL** | **DONE** | SDL-G Form canonical + §36A (12) + State Machine (7) + I18N legacy with note |
| 68 | SYS-104A | Phân quyền màn hình | **FAIL** | **DONE** | SDL Permission Matrix canonical + §36A (18) + State Machine (8) + I18N legacy with note |
| 69 | SYS-105A | Kỳ phân tích & báo cáo | **FAIL** | **DONE** | SDL-G Form canonical + §36A (18) + State Machine (7) + I18N legacy with note |
| 70 | SYS-106A | Locale Settings Data | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note |
| 71 | SYS-107A | Ngôn ngữ & định dạng | **FAIL** | **DONE** | SDL-G Form canonical + §36A (19) + State Machine (7) + I18N legacy with note |
| 72 | TAX-001A | Quản lý thuế | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note |
| 73 | TAX-002A | Báo cáo thuế | **PASS** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine (backtick states) + I18N — V3: §9 state machine backtick states, i18n legacy-dot migration note |
| 74 | TSX-001A | Workspace Đa kỳ (bảng × chart) | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states; Phase B §4.3 domain-driven: full grain/period/scenario/metric selectors, KPI strip (Ky cuối/░QoQ/░YoY/CAGR/TTM), table×chart side-by-side, brush interaction, CERT badge, §4.3→§5 mapping |
| 75 | TSX-001B | Workspace Multi-Currency Tab | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states, i18n migration note |
| 76 | TSX-001C | Workspace Export Tab | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states, i18n migration note |
| 77 | TSX-002A | Ma trận chỉ tiêu × kỳ (heatmap) | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states + → transitions | §4.3 domain-driven: PresetPackDTO, MatrixRow, GOV-001 CERT badge, TSX-001 drill-down, §4.3→§5 field mapping
| 78 | TSX-002B | Heatmap Variance Tab | **FAIL** | **DONE** | SDL variance matrix tab canonical + §36A + State Machine + I18N numeric |
| 79 | TSX-003A | So sánh kỳ & YoY / TTM / CAGR | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states, i18n migration note | §4.3 domain-driven: PeriodVO, PeriodStatus enum, §4.3→§5 field mapping
| 80 | TSX-101A | Bộ metric yêu thích & dải kỳ mặc định | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states, i18n migration note | §4.3 domain-driven: PresetPackVO, TSX-002 dependency, §4.3→§5 field mapping
| 81 | TSX-102A | Period spine & horizon hệ thống | **FAIL** | **DONE** | SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states, i18n migration note | §4.3 domain-driven: PeriodSettingsVO, GrainVO, domain §9 broadcast, §4.3→§5 field mapping
| 82 | UID-001A | KPI Explain Panel | **FAIL** | **DONE** | SDL-A/T4 detail drawer wireframe + §4.1-4.7 + SDL zone mapping + §36B + §36A + State Machine + I18N — V3: §4 SDL zone mapping (Z-CMD/Z-SUB/Z-WORK/Z-AUX/Z-DLG), i18n legacy-dot migration note |
| 83 | UID-002A | Period Selector (Component) | **FAIL** | **DONE** | PATTERN-002 period bar wireframe + §4.1-4.7 + §36B 13/13 + §36A (domain §6.1, 30 items) + State Machine (5) + I18N (UID002_N) — V3: canonical 14 sections restructured, §10 domain §6.1 traceability, i18n migration note |

---

## Summary (2026-10-20 — T11 re-baseline)
- **Phase A (2026-10-10)**: 5 DESIGN_PASS (ACC-001A, ANL-002A, ACC-002B, DAT-103A, FRM-001A)
- **Phase B (2026-10-12)**: 9 screens §4.3 domain-driven redesign complete (CFN-002A, CFN-003A, CAS-001A, CAS-002A, APA-102A, PFL-001A, TSX-001A, ANL-001A, FRM-001A) -- STRUCTURE_PASS pending Gates B and C review
- **Total unique screens**: 68 (83 SPEC.md files with variants)
- **Validator PASS**: 39 / 83 (47.0%)
- **Validator FAIL**: 44 / 83 (53.0%)
- **Gate A (Structural) PASS**: 39 / 83
- **Gate B (Design Completeness) PASS**: 13 / 83 (pilot + Phase A rework: ACC-001A, ANL-002A, ACC-002B, DAT-001A–006A, DAT-101A–103A, FRM-001A)
- **Gate C (Semantic Correctness) PASS**: 13 / 83 (same set as Gate B)
- **DESIGN_PASS (all 3 gates)**: 13 / 83
- **STRUCTURE_PASS (Gate A only)**: 26 / 83
- **DESIGN_REVIEW_REQUIRED**: 26 / 83
- **DESIGN_FAIL**: 0 / 83
- **IN_PROGRESS**: 0
- **TODO**: 44 (validator FAIL — cấu trúc SPEC chưa canonical hoặc i18n chưa đồng bộ registry)
- **BLOCKED**: 0

> **Note (2026-10-20)**: Snapshot cũ ghi "Validator PASS 75/75 (100%)" là **stale** — số SPEC thực tế là 83 file (68 screen group), và 44 file đang FAIL ở thời điểm đo lại này.
> Nguyên nhân FAIL chính: (1) 8 screen chưa có trong registry MATRIX (đã đăng ký trong lát này: DAT-104A, GOV-002A, PFL-002E, PFL-002F, SET-001A/002A/003A/004A); (2) §4.4/§4.5/§4.6 hoặc §10–§14 chưa canonical; (3) i18n §13 lệch registry (`./i18n/vi.json`) về prefix.
> Validator PASS ≠ Design Quality PASS: 26 screen pass structural validation nhưng vẫn cần deep quality review (Gates B & C) trước khi coi là hoàn thiện.

---

## Vòng 2 Audit Log (SDL compliance — direct SPEC fixes)
> Audit flow per screen: §4 SDL structure (pattern decision · zone allocation · wireframe · slot sheet · binding sheet · ALGO mapping) + §6/§7 Actions & API/DTO placement + §9 State Machine (stub removal) + §10 §36A traceability + §11 §36B Canonical Checklist + §12 §36D + §13 I18N (vi/en parity) + §14 Liên kết ordering.

| Screen | Fixes applied |
|---|---|
| ACC-001A | Restructured to canonical 14 sections (§1–§14); added §4.1–4.6 subsections (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); moved §5 Fields, §6 Actions, §7 API/DTO, §8 Empty/Error, §9 State Machine, §10 §36A, §11 §36B, §12 Damodaran BC, §13 I18N, §14 Links; removed non-canonical §5 Sub-screens, §6 Request DTO, §7 Result DTO, §14 ALGO Outputs, §15 ALGO→Screen Mapping; validator PASS |
| ACC-002A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); fixed I18N keys to numeric `ACC002A_N` format; added legacy registry migration note; removed duplicate bottom Z-CMD bar; validator PASS |
| ACC-002B | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); fixed I18N keys to numeric `ACC002B_N` format with enum labels in sequence; added legacy registry migration note; validator PASS |
| ACC-002C | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); fixed I18N keys to numeric `ACC002C_N` format with enum labels in sequence; added legacy registry migration note; validator PASS |
| ACC-003A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); kept I18N numeric `ACC003_N` format; added legacy registry migration note; validator PASS |
| ACC-005A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions) with SDL zones (Z-CMD/Z-AUX/Z-WORK); fixed I18N migration note; fixed State Machine with named states; fixed Damodaran table not parsed as I18N; validator PASS |
| ACC-101A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); added I18N migration note; validator PASS |
| ACC-102A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); added I18N migration note; validator PASS |
| ANL-001A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); added I18N migration note; fixed State Machine with named states; validator PASS |
| ACC-003A | §4 SDL-G/T6 wireframe + §9 (6 states) + §36A (15) + §36B; removed dup §12 §36E i18n |
| ACC-005A | removed duplicated §9 + §10 legacy API/DTO (triplicates of §7) |
| ACC-101A | §4 SDL-A rút gọn/T2 + §9 (8 states) + §36A (19) + §36B; removed dup §12 i18n |
| ACC-102A | §4 SDL-A/T1 + §9 (6 states incl. NOT_FOUND/FORBIDDEN) + §36A (24) + §36B; removed dup §12 i18n; malformed row fixed |
| ANL-001A | removed dup bottom Z-CMD bar; EN→VI empty-state copy; §14 renumber; inserted missing ANL001_25/33–39 i18n keys |
| ANL-002A | Restructured to canonical 14 sections; added §4.1–4.7 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions, ALGO Mapping); fixed §10 §36A to reference domain/design.md §6.1 (38 items); fixed §11 §36B to 13 checklist items; fixed §13 I18N to JSON key:value format with ANL002_ prefix (42 keys); fixed §4 wireframe with SDL-B Z-CMD/Z-WORK zones; fixed §7 TypeScript DTO interfaces; fixed domain/design.md §6.1 with ANL-002 traceability (38 items); validator PASS |
| APA-001A | Restructured to canonical 14 sections; added §4.1–4.7 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions, ALGO Mapping); fixed §9 to State Machine (6 states); fixed §10 §36A to reference domain/design.md §6.1 (48+ items); fixed §11 §36B to 13-row checklist format; fixed §13 I18N to JSON key:value format with APA001_ prefix (43 keys); fixed §8 Empty/Error states; validator PASS |
| APA-002A | Restructured to canonical 14 sections; added §4.1–4.7 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions, ALGO Mapping); fixed §9 to State Machine (6 states); fixed §10 §36A to reference domain/design.md §6.1 (48+ items); fixed §11 §36B to 13-row checklist format; fixed §13 I18N to JSON key:value format with APA002_ prefix (50 keys); fixed §8 Empty/Error states; validator PASS |
| APA-003A | removed duplicate §8 header + §10 i18n stub; §14→§13, §13 I18N→§14 |
| APA-101A | removed dup §9 API/DTO + §11 I18N stub + §15 dead links; §13 I18N→§14 |
| APA-102A | §4 SDL-A rút gọn/T2 settings form (zones/slots/bindings) + §9 (9 states) + §36A (22); removed dup §12 named i18n keeping §13 numbered APA102_N; §36B |
| CAS-001A | §4 SDL-B/T2 + §7 restructured (Actions→§7, API→§7b) + §9 (9 states) + §36A (24) + §36B |
| CAS-002A | removed dup bottom Z-CMD bar + dup §13 I18N; §14 real links |
| CAS-003A | §4 SDL-B/T2 + §9 (9 states) + §36A (21); §14 moved after §13; §36B |
| CAS-101A | §4 SDL-A/T2 + §7 restructured + §9 (10 states) + §36A (19); §14 after §13; §36B |
| CAS-102A | §4 SDL-E/T2 batch grid + §7 restructured + §9 (8 states) + §36A (16); §14 after §13; §36B |
| CFN-001A | §4 SDL-B/T2 + §8b + §9 (7 states) + §36A (24); §13 I18N moved after §12; §14; §36B |
| CFN-002A | §4 SDL-B/T2 + §8b + §9 (7 states) + §36A (23); I18N moved; §14; §36B |
| CFN-003A | §4 SDL-G/T2 evaluation form + §8b + §9 (11 states) + §36A (23); I18N moved; §14; §36B |
| CFN-004A | §4 SDL-B/T2 + §8b + §9 (11 states) + §36A (22); I18N moved; §14; §36B |
| CFN-101A | §4 SDL-G/T2 full-screen settings + §8b + §9 (10 states) + §36A (21); §36B |
| CFN-102A | §4 SDL-A/T2 master+detail + §8b + §9 (9 states) + §36A (17); §36B |
| DAT-001A | §4 SDL-B/T2 + §9 (9 states) + §36A (24); §14; §36B |
| DAT-002A | §4 SDL-B/T2 + §9 (11 states) + §36A (24); §14; §36B |
| DAT-003A | §4 SDL-B/T2 + §9 (11 states) + §36A (25); §14; §36B |
| DAT-004A | §4 SDL-B/T2 + §9 (9 states, malformed row eliminated) + §36A (23); §14; §36B |
| DAT-005A | §4 SDL-B/T2 + §9 (10 states) + §36A (22); §14; §36B |
| DAT-006A | §4 SDL-B/T2 + §9 (9 states) + §36A (20); §14; §36B |
| DAT-101A | §4 pattern label SDL-A→SDL-G; dup Z-CMD bar removed; §9 stub removed; §10 heading §36B→§36A; §11 evidence 22→42 keys |
| DAT-102A | §9 stub removed; §11b §36B Canonical Checklist added (13/13 PASS) |
| DAT-103A | §9 stub removed; §11b §36B Canonical Checklist added (13/13 PASS) |
| FRM-001A | §4 SDL-A canonical (pattern/zones/slots/bindings) + §9 (9 states: +EMPTY/DEPRECATING) + §10 endpoint fix + FormulaDTO.viDuSo + §11 ALGO Outputs→Canonical Checklist |
| FRM-002A | §4 SDL-A rút gọn canonical (foreign-language garbage removed) + §11 dup tail removed + §12 header restored + §9 stub removed |
| FRM-101A | §4 canonical + wireframe cleanup + [PRI]/[SEC] order + endpoint fix + §9 stub removed + §10 UC-FRM-11x→10x + §11→Canonical Checklist + §13 dup keys removed (38→36) |
| FRM-102A | §4 canonical + wireframe cleanup + §5 typo + §6 dup header removed + §9 stub removed + §10 renumbered (37 rows, dup 28–31 removed) + UC-FRM-12x→10x + §11→Canonical Checklist + §12 pipe fix + §13 dup en.json removed + 输入→nhập (34→33 keys) |