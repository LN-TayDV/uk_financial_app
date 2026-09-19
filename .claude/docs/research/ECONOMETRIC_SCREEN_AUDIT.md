# ECONOMETRIC SCREEN AUDIT — 72-Screen Inventory & Capability Analysis

**Status: AUDIT ONLY — NO CODE.** Phase 0 rule honored: nothing in routes/components/DB/APIs/UI/
business logic is touched by this document. Builds directly on the source-code-level screen
inventory already compiled in [`SYSTEM_SCREEN_AUDIT.md`](SYSTEM_SCREEN_AUDIT.md) (same 72 screens,
same source-of-truth reads of `index.vue`/`*.vm.ts`, not filenames) — extended here with the new
required dimensions: Inputs/Outputs, Data Capability classification, Temporal Capability, and
Time-Series Potential (Phases 1-2 of the audit brief).

This is the base inventory that [`TIME_SERIES_CAPABILITY_MATRIX.md`](TIME_SERIES_CAPABILITY_MATRIX.md),
[`FORMULA_INTEGRATION_MATRIX.md`](FORMULA_INTEGRATION_MATRIX.md),
[`MODEL_SCREEN_MAPPING.md`](MODEL_SCREEN_MAPPING.md),
[`DATA_ECONOMETRIC_READINESS.md`](DATA_ECONOMETRIC_READINESS.md), and
[`SCREEN_UPGRADE_PRIORITY.md`](SCREEN_UPGRADE_PRIORITY.md) all derive from — read this document
first.

---

## ⚠ MOCK-DATA CORRECTION (2026-09-01) — read before trusting any N/frequency claim below

**The Inputs/Outputs/Data-Capability/Temporal-Capability columns below describe UI-displayed
values, most of which were later verified to be hardcoded illustrative mock data with no backend
path at all** (confirmed by reading the source of `APAR001_A`, `APAR002_A`, `CFO001_A`,
`CFO002_A`, `CF002_A`, `DATA006_A`, `CFO101_A`, `HOME001_A` directly — every one is explicitly
self-labeled *"Phase 0 — chưa có BE"* in its own source comments). **Do not read any N/observation-
count figure in this table as evidence of real historical data.** The verified, corrected picture —
including the one genuinely real backend data path found (`InsightService.dupontRange`/
`zscoreRange`, real but currently unwired to any frontend screen) — is in
[`REAL_DATA_READINESS_REASSESSMENT.md`](REAL_DATA_READINESS_REASSESSMENT.md); the business-
semantic columns (Domain/Purpose/Data Capability *category*/Temporal Capability *concept*) remain
valid, since what a screen is *for* doesn't change based on whether its demo data is real yet — only
treat the specific counts (N=24, N=12, N=8, N=13) as illustrative UI figures, not sample sizes.
Per-screen data-contract detail (what real data *should* look like) is in
[`SEMANTIC_SCREEN_DATA_CONTRACT_AUDIT.md`](SEMANTIC_SCREEN_DATA_CONTRACT_AUDIT.md).

## How to read the Data Capability and Temporal Capability columns

**Data Capability** (Phase 2B) — one or more of: `Financial Statements` (BCTC line items),
`Accounting Data` (ledger/open-item detail), `Operational Data` (schedules, assumptions),
`Time Series` (an actual multi-period array the screen holds), `Cross-sectional Data` (one-period,
multi-entity comparison), `Derived Metrics` (ratios computed from the above), `User Input`
(assumptions/parameters typed by a user), `Market Data` (none found anywhere in the fleet — see
Section 6 of the Integration Audit), `External Data` (none found).

**Temporal Capability** (Phase 2C) — a compact checklist per screen: which of
`period/quarter/year` · `frequency` · `time index (ordered array)` · `lag/lead` · `growth/Δ` ·
`rolling window` · `historical observations (N)` · `forecast horizon` it actually implements, not
just could theoretically support.

---

## Module: CFO — Corporate Finance Office (15 screens)

| ID | Route | Screen | Current Purpose | Inputs | Outputs | Existing Calculations | Data Capability | Temporal Capability |
|---|---|---|---|---|---|---|---|---|
| CFO001_A | cfo/001/a | Phân tích Dupont (ROE) | Break down ROE into DuPont drivers over 8 quarters | 8Q BCTC (DT/LNST/TS/VCSH) | ROE + 3/5-factor decomposition, SGR, QoQ/YoY/CAGR | 3- & 5-factor DuPont, ROIC/EVA/Spread, SGR | Financial Statements, Time Series, Derived Metrics | period(Q) · time index(8) · Δ QoQ/YoY · growth · N=8 — **no** rolling window, **no** forecast horizon |
| CFO002_A | cfo/002/a | Đánh giá Sức khỏe TC (Z-Score) | Z″-Score + covenant headroom over 12 quarters | 12Q BCTC (WC/RE/EBIT/VCSH/NO/TS), covenant thresholds | Z-Score + zone, Merton DD/PD, covenant headroom | Altman Z″, Merton/KMV proxy, ICR/Debt-EBITDA/DSCR | Financial Statements, Time Series, Derived Metrics | period(Q) · time index(12) · Δ QoQ/YoY · N=12 — **no** rolling window/forecast |
| CFO003_A | cfo/003/a | Thẩm định Dự án Đầu tư | DCF/Monte Carlo/scenario capital-budgeting workbench | Project cash-flow assumptions, discount rate | NPV/IRR/MIRR/PI, Monte Carlo VaR95/CVaR95, break-even, real-option value | DCF suite, illustrative Monte Carlo, real options | User Input, Derived Metrics | forecast horizon (project life) — **no** historical time index (forward-looking only) |
| CFO004_A | cfo/004/a | Buồng Chỉ huy Chiến lược | What-if simulation: WC/capital structure/APV/leverage | Capital-structure assumptions | WACC, Hamada beta, 3×3 sensitivity heatmap, APV, DOL/DFL/DCL | WACC/CAPM/Hamada, sensitivity grid | User Input, Derived Metrics | none — single-point-in-time simulation |
| CFO005_A | cfo/005/a | Huy động vốn & Hạn mức tín dụng | Debt vs. credit-limit tracking per bank | Loan/limit records | Headroom %, utilization, syndication % | Simple ratio math | Accounting Data, Cross-sectional | period(current) only — no series |
| CFO006_A | cfo/006/a | Thẩm định M&A | DCF target valuation + synergy + accretion/dilution | Deal assumptions | Deal NPV, Premium, Accretion/Dilution EPS | Synergy NPV, VB-15 threshold logic | User Input, Derived Metrics | none — single-deal snapshot |
| CFO007_A | cfo/007/a | So sánh ngành & Benchmark | 8-metric peer benchmarking, 8Q ranking trend | Peer P25/P50/P75, own 8Q metrics | Percentile score, composite rank, radar chart | Piecewise-linear percentile interpolation | Cross-sectional Data, Time Series | period(Q) · time index(8) · N=8 — cross-sectional AND time dimension combined |
| CFO008_A | cfo/008/a | Hoạch định tăng trưởng | EFN forecast for a target growth rate | Target growth %, current BCTC | EFN, 5-point sensitivity, projected ROE | EFN (Ross full form) | User Input, Derived Metrics | forecast horizon (1 period ahead) — no historical series |
| CFO009_A | cfo/009/a | Cổ tức, Mua lại & Phát hành | Residual dividend, buyback cap, Gordon pricing | Payout policy inputs | Residual dividend, buyback cap, Gordon P0 | Residual dividend, Gordon Growth | User Input, Derived Metrics | none — point-in-time policy calc |
| CFO010_A | cfo/010/a | CAPEX & Tài sản cố định | CAPEX/depreciation/PP&E roll-forward, 8Q | 8Q PP&E/depreciation | Gross/Net PP&E roll-forward, reinvestment ratio | Roll-forward arithmetic | Financial Statements, Time Series | period(Q) · time index(8) · N=8 — **no** growth/Δ shown, **no** rolling window |
| CFO011_A | cfo/011/a | Lịch sử Gọi vốn & Sở hữu | Fundraising history, dilution, exit ROI | Funding round records | Dilution stack, post-money trend, ROI(x) | Build-up cost-of-capital | Time Series (event-indexed, not period-indexed), Derived Metrics | time index (funding rounds, irregular spacing) — **not** a regular-frequency series |
| CFO101_A | cfo/101/a | Tham số WACC & CAPM | Configure CAPM/WACC inputs | Rf/beta/Rm/D/E weights | CAPM Re, WACC, Hamada relever | CAPM, WACC, Hamada | User Input | none — static parameter form (β typed by hand, not estimated) |
| CFO102_A | cfo/102/a | Cam kết Tín dụng | CRUD covenant thresholds | Threshold values | — (config only) | none | User Input | none |
| CFO103_A | cfo/103/a | Danh sách TCTD & Hạn mức | CRUD lender roadmap | Lender %, roadmap dates | Multiplied roadmap values | One multiplication | User Input, Time Series (roadmap, forward-dated) | forecast horizon (roadmap dates) — no historical series |
| CFO104_A | cfo/104/a | Ngưỡng tập trung KT (VB-15) | CRUD concentration thresholds | Threshold values | — (config only) | none | User Input | none |

## Module: CF — Cash Flow (7 screens)

| ID | Route | Screen | Current Purpose | Inputs | Outputs | Existing Calculations | Data Capability | Temporal Capability |
|---|---|---|---|---|---|---|---|---|
| CF001_A | cf/001/a | Bảng điều khiển Dòng tiền | Multi-bank cash dashboard | Bank balances (mock) | Liquidity ratios, weekly Thu/Chi trend | Current/quick/cash ratio | Cross-sectional, Time Series (weekly) | frequency(weekly) · time index — **no** growth/lag shown |
| CF002_A | cf/002/a | Dự báo Dòng tiền | 13-week rolling cash forecast, 3 scenarios | Scenario multipliers, opening balance | 13-week balance path, breach alert, CFaR95 (static) | Scenario-multiplier roll-forward | Time Series (13-wk), User Input, Derived Metrics | frequency(weekly) · time index(13) · **forecast horizon(13wk)** · N=13 — closest thing to a real short forecast in the fleet, but deterministic scaling, not estimated |
| CF003_A | cf/003/a | BC Lưu chuyển Tiền tệ (B03) | Statutory B03 statement, 5Y trend | 5Y BCTC | OCF+CFFI+CFFA roll-forward, waterfall | Indirect-method roll-forward | Financial Statements, Time Series | period(Y) · time index(5) · N=5 — **no** growth/lag |
| CF004_A | cf/004/a | Phòng ngừa Rủi ro Tỷ giá | FX hedge portfolio vs. target ratio | Hedge positions, target ratio | Hedge ratio %, deviation band, compliance flag | Ratio/deviation math | Cross-sectional, User Input | none — single-snapshot compliance check |
| CF101_A | cf/101/a | Cấu hình Nguồn dữ liệu | CRUD bank-account connections | Connection config | — | none | User Input | none |
| CF102_A | cf/102/a | Kịch bản Dự báo | CRUD forecast scenario parameters | Scenario params | — (feeds CF002) | none directly (references Miller-Orr/Baumol by name only) | User Input | none |
| CF103_A | cf/103/a | TCTD phái sinh FX | CRUD FX counterparty/instrument config | Counterparty config | — | none | User Input | none |

## Module: APAR — AR/AP Analysis (4 screens)

| ID | Route | Screen | Current Purpose | Inputs | Outputs | Existing Calculations | Data Capability | Temporal Capability |
|---|---|---|---|---|---|---|---|---|
| APAR001_A | apar/001/a | Phân tích Phải thu & Tuổi nợ | AR aging + **24-month** DSO trend | 24M DSO history, aging buckets | Aging %, DSO series, CCC | DSO/DPO/DIO, CCC=DSO+DIO−DPO | Financial Statements, Time Series | period(M) · frequency(monthly) · time index(24) · Δ · growth(CAGR) · **N=24 — longest regular series in the fleet** — no rolling window/forecast |
| APAR002_A | apar/002/a | Phân tích Phải trả & Lịch đến hạn | AP aging + 24M DPO trend, 7-day calendar | 24M DPO history | DPO series, early-payment savings | Same DPO/CCC math | Financial Statements, Time Series | same as APAR001 — N=24 |
| APAR003_A | apar/003/a | Phân tích Hàng tồn kho | Inventory turnover & DIO, 8Q | 8Q COGS/Inventory | Turnover, DIO | Turnover=COGS/AvgInv | Financial Statements, Time Series | period(Q) · time index(8) · N=8 |
| APAR101_A | apar/101/a | Hạn mức tín dụng & kỳ hạn | CRUD per-partner credit terms | Partner terms | — | none | User Input | none |

## Module: DATA — Data Governance & Statements (13 screens)

| ID | Route | Screen | Current Purpose | Inputs | Outputs | Existing Calculations | Data Capability | Temporal Capability |
|---|---|---|---|---|---|---|---|---|
| DATA001_A | data/001/a | Trung tâm sẵn sàng dữ liệu | Pack×source readiness matrix, 10Q spine | Source status per pack/period | Readiness %, blocking/stale/gap flags | Threshold classification | Time Series (10Q spine), Derived Metrics | period(Q) · time index(10) · N=10 — a **governance-layer** time index, not itself analytical |
| DATA002_A | data/002/a | Bộ BCTC (B01/B02/B03) | Full statement viewer/importer | Raw BCTC entry | 24-field canonical statement, B01 balance check | Balance identity check, B03 roll-forward | Financial Statements, User Input | period(varies, per-import) — no fixed frequency enforced |
| DATA002_B | data/002/b | Import BCTC | Upload dialog | File upload | — | none | User Input | none |
| DATA003_A | data/003/a | Tiền mặt & Sao kê ngân hàng | Bank/cash ledger + reconciliation | Bank statement lines | Multi-account balance, reconciliation variance | Reconciliation diff | Accounting Data | period(varies) — transaction-indexed, not regular-frequency |
| DATA003_B | data/003/b | Import CSV/JSON tiền mặt | Upload dialog | File upload | — | none | User Input | none |
| DATA004_A | data/004/a | Công nợ mở (AR/AP) | Open-item ledger | Invoice records | Aging buckets, DPD | Same aging math as APAR | Accounting Data | due-date indexed — not a regular period series |
| DATA004_B | data/004/b | Import AR/AP | Upload dialog | File upload | — | none | User Input | none |
| DATA005_A | data/005/a | Giả định vận hành dự báo | Loan schedule & recurring-expense drivers | Schedule assumptions | 13-week bucket allocation | Discrete-time scheduling | User Input, Time Series (13-wk) | frequency(weekly) · time index(13) — feeds CF002 |
| DATA006_A | data/006/a | Nạp lịch sử đa kỳ (bulk) | Bulk multi-period loader, panel tracking | Multi-period BCTC upload | Per-field completeness flags, **MaxHistory-capped panel** | Completeness scoring | Time Series (panel, up to MaxHistory), User Input | period(Q) · time index(≤24, capped) · N up to 24 — **the actual physical ceiling on every quarterly-panel model's sample size fleet-wide** |
| DATA006_B | data/006/b | Chọn tệp nạp đa kỳ | Upload dialog | File upload | — | none | User Input | none |
| DATA101_A | data/101/a | Kết nối nguồn & lịch nạp | CRUD intake channel/schedule | Channel config, cron | — | none | User Input | frequency (as configuration, not applied) |
| DATA102_A | data/102/a | Mapping chỉ tiêu & validate | Field↔column↔pack mapping registry | Mapping rules | 16-field canonical map | none (registry only) | User Input | none |
| DATA103_A | data/103/a | Ngưỡng stale & cảnh báo | CRUD staleness/variance thresholds | Threshold values | — | none | User Input | none |

## Module: CBM — Company Business Model (8 screens)

| ID | Route | Screen | Current Purpose | Inputs | Outputs | Existing Calculations | Data Capability | Temporal Capability |
|---|---|---|---|---|---|---|---|---|
| CBM000_A | cbm/000/a | Mục lục mô hình | Hub/index | — | Navigation only | none | — | none |
| CBM001_A | cbm/001/a | Báo cáo tài chính (live) | Live-recomputing P&L/CF/BS/valuation, 18 assumptions | 18 assumption parameters | Full 3-statement model, NPV valuation, ratios | Spreadsheet-formula DAG (SUM/NPV/ROUND/IF), build-up cost of capital | User Input, Derived Metrics, Time Series (multi-period projection) | forecast horizon (multi-period projection) · time index — **forward-looking model, not historical** |
| CBM002_A | cbm/002/a | Nhu cầu & Doanh thu | Read-only revenue/demand/COGS/margin viewer | (cached sheets) | Static tables/charts | none (display only) | Time Series (cached, static) | period · time index — but **static, no client recompute, no lag/growth math shown** |
| CBM003_A | cbm/003/a | Chi phí hoạt động | Read-only OPEX/Staff/Dev viewer | (cached sheets) | Static tables/charts | none | Time Series (cached, static) | same as CBM002 |
| CBM004_A | cbm/004/a | Vốn & Vốn lưu động | Read-only CAPEX/FA/AR/Inventory viewer | (cached sheets) | Static tables/charts | none | Time Series (cached, static) | same as CBM002 |
| CBM005_A | cbm/005/a | Định giá & Tỷ số | Read-only ratio/valuation viewer | (cached sheets, 101+27+39 rows) | Static tables | none | Time Series (cached, static), Derived Metrics | same as CBM002 |
| CBM006_A | cbm/006/a | Nhân sự & Công tác | Read-only HR/travel cost viewer | (cached sheets) | Static tables | none | Time Series (cached, static) | same as CBM002 |
| CBM101_A | cbm/101/a | Giả định mô hình (SET) | Assumption registry (18 live) feeding CBM001 | Assumption values | — (config) | Rf/size-premium/founder-risk build-up inputs | User Input | none |

## Module: SYS — System Settings (6 screens)

| ID | Route | Screen | Current Purpose | Inputs | Outputs | Existing Calculations | Data Capability | Temporal Capability |
|---|---|---|---|---|---|---|---|---|
| SYS101_A | sys/101/a | Doanh nghiệp & chế độ BCTC | Legal-entity profile | Entity fields | — | none | User Input | none |
| SYS102_A | sys/102/a | Thuế suất mô hình | 5Y CIT tax-rate roadmap | Tax rates by year | Roadmap table | none | Time Series (forward roadmap) | period(Y) · time index(5, forward) — no historical series |
| SYS103_A | sys/103/a | Tài khoản ngân hàng | Default bank account selector | Selection | — | none | User Input | none |
| SYS104_A | sys/104/a | Phân quyền màn hình | RBAC matrix | Role/module grid | — | none | User Input | none |
| SYS105_A | sys/105/a | Kỳ phân tích & báo cáo | Active period selector | Period selection | — | none | User Input | period selector — **governs which period every other screen shows, structurally important though not itself analytical** |
| SYS106_A | sys/106/a | Ngôn ngữ & định dạng | Locale/currency settings | Locale selection | — | none | User Input | none |

## Module: FORM, FUNC, HOME, GOV (4 screens)

| ID | Route | Screen | Current Purpose | Inputs | Outputs | Existing Calculations | Data Capability | Temporal Capability |
|---|---|---|---|---|---|---|---|---|
| FORM101_A | form/101/a | Quản lý Biến số Hệ thống | Formula variable ↔ BCTC field mapping | Variable definitions | Usage-tracked mapping table | none (registry) | User Input | none |
| FUNC001_A | func/001/a | Máy tính công thức tài chính | 510-formula library, live evaluate | Formula params (scalar + up to 3 cash-flow arrays) | Evaluated result, LaTeX, dependency chain | 510 closed-form corporate-finance formulas | User Input, Derived Metrics, (some formulas accept a short array — closest thing to a "time series input" pre-Phase A) | array-length inputs for ~15% of formulas (NPV/IRR-style) — **not** a period-indexed series (no dates attached to the array) |
| FUNC002_A | func/002/a | Mô hình Kinh tế lượng | **(New, Phase A)** Model estimation workbench | User-entered Y/X series | Coefficients, diagnostics, forecast | OLS/NLS/ADF (real, Phase A) | User Input, Time Series (manual) | full temporal vocabulary implemented in the *engine* (lag structure for ADF, forecast for future phases) but **data entry is currently manual, not sourced from other screens' series** — see `FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md` §2 |
| HOME001_A | home/001/a | Trung tâm điều hành & Radar rủi ro | Executive dashboard, live-calls formula #30 | Aggregated KPIs from other screens | ROE/Z-Score/DSCR/CF-forecast summary, risk flags | Re-derives + 1 live evaluate call | Derived Metrics, Cross-sectional | period(current) — dashboard snapshot, no own time series |
| GOV001_A | gov/001/a | Chốt số kỳ phân tích | Period certification/lock workflow | KPI set to certify | Certification status | none (governance) | User Input | period(current), certification is **per-period**, an implicit temporal anchor for every downstream analysis |

## Module: DEMO — UI Pattern Catalog (15 screens)

Out of scope for this audit's per-screen analysis — `demo/001/a` through `demo/001/o` are UI-layout
reference implementations with mock data and zero domain logic (confirmed in the prior Integration
Audit). None hold real time-series or econometric-relevant data. `demo/001/a`'s role in this
system is addressed directly in Section 7 of
[`FINANCIAL_ECONOMETRICS_SYSTEM_UPGRADE_PLAN.md`](FINANCIAL_ECONOMETRICS_SYSTEM_UPGRADE_PLAN.md).

---

## Cross-cutting Phase-2 findings

1. **Every screen with a real period-indexed array tops out at N≤24** (APAR001/002's 24-month DSO/
   DPO is the fleet's longest), and the physical ceiling is `DATA006_A`'s `MaxHistory` cap. This one
   fact governs almost every Phase-3/4/7 classification below — no amount of UI work changes it;
   only raising `MaxHistory` (a data-layer, not screen-layer, change) would.
2. **No screen anywhere holds a genuine multi-entity cross-sectional panel** beyond `CFO007_A`'s
   peer-percentile benchmarking (which uses externally-supplied P25/P50/P75, not raw peer-level
   data) — panel-data models are not just "not yet enabled" (per the earlier architecture audit)
   but have no natural home in *any* existing screen's data model.
3. **`CF002_A` (13-week cash forecast) is the only screen in the fleet that already does real
   forward-looking, higher-frequency (weekly) sequential computation** — it is the single strongest
   "natural extension point" candidate for a genuine forecasting upgrade, addressed in Phase 13.
4. **Governance/config screens (`SYS*`, `*101/102/103/104_A` settings pairs, `GOV001_A`,
   `DATA101-103_A`) correctly have zero analytical capability and should stay that way** — flagged
   here early because Phase 16 (Do-Not-Upgrade list) draws heavily on this table.
