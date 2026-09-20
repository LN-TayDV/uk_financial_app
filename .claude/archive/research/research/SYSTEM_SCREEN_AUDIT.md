# SYSTEM SCREEN AUDIT

**Phase 0 deliverable.** Full audit of the existing UK Financial App screen fleet — every screen's
real purpose, domain, and existing calculation/formula/model capability, read from `index.vue` +
`*.vm.ts` (not inferred from filenames). 72 screens across 12 modules (72 = exact count on disk;
the ~90 figure in the original brief includes 18 legacy screens already deleted earlier this
project — see `.claude/CONSOLIDATION.md` Round 3/history — so 72 is the current, real total).

Produced by three parallel research passes (2026-08-31), one per module group, each reading
`index.vue` (UI/tabs/grids/charts) and `*.vm.ts` (the real business logic — computed properties,
methods, formulas) for every screen in scope. `demo/001/b`–`o` (14 pure UI-pattern reference
screens, zero domain logic) are summarized as one row each is collapsed to save space; everything
else is one row per screen.

---

## Module: CFO — Corporate Finance Office (15 screens)

| Screen ID | Route | Screen Name | Purpose | Domain | Existing Capability | Econometrics Relevance |
|---|---|---|---|---|---|---|
| CFO001_A | cfo/001/a | Phân tích Dupont (ROE) | Break down ROE into DuPont drivers over an 8-quarter range, flag when revenue growth outpaces sustainable growth | Profitability analysis | 3-factor DuPont (ROE=Margin×Turnover×Leverage), 5-factor extended DuPont, ROIC/EVA/Spread, SGR, QoQ/YoY/CAGR | High — DuPont is a multivariate ratio decomposition extendable with regression/variance decomposition |
| CFO002_A | cfo/002/a | Đánh giá Sức khỏe Tài chính (Z-Score) | Score bankruptcy/default risk via Altman Z″ over 12 quarters, monitor covenant headroom | Credit risk / distress prediction | Altman Z″ (private-firm, 4-factor), zone thresholds, Merton/KMV distance-to-default + normal-CDF PD proxy, covenant headroom (ICR/Debt-EBITDA/DSCR) | High — Altman Z-Score and Merton/KMV are canonical econometric credit-risk models (discriminant analysis / structural credit model) |
| CFO003_A | cfo/003/a | Thẩm định Dự án Đầu tư | Capital-budgeting workbench: DCF, Monte Carlo risk, scenarios, break-even, real options | Capital budgeting | NPV/IRR/MIRR/PI/discounted payback, Monte Carlo VaR95/CVaR95/P(NPV&lt;0) (illustrative, not a real RNG engine), 3-type break-even, 2-stage real-option valuation | High — full DCF toolkit + Monte Carlo VaR/CVaR + real options |
| CFO004_A | cfo/004/a | Buồng Chỉ huy Chiến lược | What-if cockpit: WC/capital-structure simulation, APV, lease-vs-buy, leverage | Corporate finance simulation | WACC, Hamada relever, 3×3 sensitivity heatmap, APV with NĐ132 interest cap, DOL/DFL/DCL | High — sensitivity heatmaps and leverage multipliers are classic what-if econometrics tooling |
| CFO005_A | cfo/005/a | Huy động vốn &amp; Hạn mức tín dụng NH | Track debt vs credit limits per bank, syndicated-loan allocation | Bank funding | Legal/actual headroom %, utilization, syndicated % allocation | Medium — rule-based bookkeeping; SGR reuse links to growth econometrics |
| CFO006_A | cfo/006/a | Thẩm định M&amp;A | DCF target valuation, synergy NPV, concentration threshold, accretion/dilution | M&amp;A valuation | Deal NPV, Premium, VB-15 OR-logic thresholds, Accretion/Dilution EPS | Medium-High — synergy NPV / accretion-dilution are standard quantitative M&amp;A methods (DCF piece is mocked) |
| CFO007_A | cfo/007/a | So sánh ngành &amp; Benchmark đối thủ | Benchmark 8 metrics vs industry P25/P50/P75, 8Q ranking trend | Peer/industry benchmarking | Piecewise-linear percentile interpolation, composite ranking score, radar chart | Medium — percentile scoring is light statistics, not a full model |
| CFO008_A | cfo/008/a | Hoạch định tăng trưởng &amp; Dự phóng | Forecast EFN for a target growth rate, project next-period ROE | Financial planning | EFN (Ross full form), 5-point sensitivity table, projected DuPont ROE | High — EFN/percent-of-sales forecasting is a textbook pro-forma model |
| CFO009_A | cfo/009/a | Cổ tức, Mua lại &amp; Phát hành | Residual dividend, buyback cap, bond/IPO eligibility, Gordon pricing | Payout policy | Residual dividend, 30% buyback cap, Gordon Growth P0=D1/(k−g) | High — Gordon Growth Model is a core valuation formula |
| CFO010_A | cfo/010/a | CAPEX &amp; Tài sản cố định | Roll-forward CAPEX/depreciation/PP&amp;E over 8Q, reinvestment ratio | Fixed-asset roll-forward | Gross/Net PP&amp;E roll-forward, reinvestment ratio | Medium — roll-forward bookkeeping, time-series base but not itself a model |
| CFO011_A | cfo/011/a | Lịch sử Gọi vốn &amp; Cơ cấu Sở hữu | Fundraising history, ownership dilution, exit ROI, build-up discount rates | Cap table / venture valuation | Dilution stacked-bar, post-money trend, ROI(x), build-up cost-of-capital | Medium — build-up method is a standard venture cost-of-capital technique (screen is presentational) |
| CFO101_A | cfo/101/a | Tham số WACC &amp; CAPM | Configure CAPM/WACC, Hamada beta relevering, interest-cap | WACC/CAPM settings | **CAPM** Re=Rf+β(Rm−Rf), WACC, **Hamada** unlever/relever | High — CAPM and Hamada relevering are foundational financial-econometrics models |
| CFO102_A | cfo/102/a | Cam kết Tín dụng (Covenant) | CRUD covenant thresholds per bank feeding CFO-002 | Settings | Pure threshold CRUD, no formulas | Low |
| CFO103_A | cfo/103/a | Danh sách TCTD &amp; Hạn mức | CRUD lender list + credit-limit % roadmap feeding CFO-005 | Settings | One multiplication formula, roadmap CRUD | Low |
| CFO104_A | cfo/104/a | Ngưỡng tập trung kinh tế (VB-15) | Configure concentration-notification thresholds feeding CFO-006 | Settings | Plain form CRUD | Low |

## Module: CF — Cash Flow (7 screens)

| Screen ID | Route | Screen Name | Purpose | Domain | Existing Capability | Econometrics Relevance |
|---|---|---|---|---|---|---|
| CF001_A | cf/001/a | Bảng điều khiển Dòng tiền | Multi-bank cash dashboard, quick/cash ratios, weekly trend | Cash monitoring | Liquidity ratios (mock inputs), weekly Thu/Chi trend | Low — descriptive KPIs, no statistical model |
| CF002_A | cf/002/a | Dự báo Dòng tiền | 13-week rolling forecast, 3 scenarios, breach alerting | Cash forecasting | Scenario-multiplier rolling balance, CFaR95 (static, not computed), breach detection | Medium-High — scenario cash forecasting/CFaR are core concepts, but engine is deterministic scaling not stochastic |
| CF003_A | cf/003/a | Báo cáo Lưu chuyển Tiền tệ (B03) | Statutory B03 statement, 5Y trend, 2-col filing view | Statutory reporting | OCF+CFFI+CFFA roll-forward, waterfall chart | Low-Medium — accounting mechanics, feeds econometric cash-flow analysis |
| CF004_A | cf/004/a | Phòng ngừa Rủi ro Tỷ giá | FX hedge portfolio, hedge ratio vs target, rate-deviation compliance | FX risk | Hedge ratio %, deviation-band %, counterparty check | Medium — risk metrics, no VaR/regression hedge-ratio estimation |
| CF101_A | cf/101/a | Cấu hình Nguồn dữ liệu Dòng tiền | CRUD bank-account connections feeding CF-001 | Settings | Pure CRUD | Low |
| CF102_A | cf/102/a | Kịch bản Dự báo Dòng tiền | CRUD forecast scenario parameters feeding CF-002 | Settings | Parameter CRUD; **references** (does not compute) Miller-Orr/Baumol cash models | Low-Medium — settings surface for classic cash-management models by name only |
| CF103_A | cf/103/a | TCTD được cấp phép phái sinh FX | CRUD FX counterparty/instrument settings feeding CF-004 | Settings | Pure CRUD | Low |

## Module: APAR — AR/AP Analysis (4 screens)

| Screen ID | Route | Screen Name | Purpose | Domain | Existing Capability | Econometrics Relevance |
|---|---|---|---|---|---|---|
| APAR001_A | apar/001/a | Phân tích Phải thu &amp; Tuổi nợ | AR aging dashboard, DSO trend, CCC roll-up | Accounts Receivable | Aging buckets, DSO 24M series with Δ/CAGR, CCC=DSO+DIO−DPO | High — DSO/CCC time-series trend/CAGR is applied ratio time-series analysis |
| APAR002_A | apar/002/a | Phân tích Phải trả &amp; Lịch đến hạn | AP aging + 7-day payment calendar, early-payment sim | Accounts Payable | Same aging logic, DPO 24M series, early-payment savings | High — DPO trend/CAGR |
| APAR003_A | apar/003/a | Phân tích Hàng tồn kho | Inventory turnover &amp; DIO trend, 8Q | Inventory | Turnover=COGS/AvgInv, DIO=(AvgInv/COGS)×91d | High — turnover/average-balance ratio, feeds CCC |
| APAR101_A | apar/101/a | Hạn mức tín dụng &amp; kỳ hạn | Settings: per-partner credit limits/terms | Settings | CRUD, no calculation | Low |

## Module: DATA — Data Governance &amp; Statements (13 screens)

| Screen ID | Route | Screen Name | Purpose | Domain | Existing Capability | Econometrics Relevance |
|---|---|---|---|---|---|---|
| DATA001_A | data/001/a | Trung tâm &amp; Ma trận sẵn sàng dữ liệu | Pack×source readiness matrix, certify workflow | Data governance | Readiness %, blocking/stale/gap detection, 10Q spine | Low — governance tracker, gates any model's input data |
| DATA002_A | data/002/a | Bộ BCTC (B01/B02/B03) | Full financial statement viewer/importer | Financial statements | 24 canonical fields, B01 balance check, B03 indirect roll-forward | Medium — raw statement layer feeding DuPont/Z-Score/WC packs, no ratio math itself |
| DATA002_B | data/002/b | Import BCTC | Upload dialog | Data import | Stub | Low |
| DATA003_A | data/003/a | Tiền mặt &amp; Sao kê ngân hàng | Bank/cash ledger + BCTC reconciliation | Cash management | Multi-account balance, reconciliation variance % | Medium — reconciliation statistic, stale-data quality control |
| DATA003_B | data/003/b | Import CSV/JSON tiền mặt | Upload dialog | Data import | Stub | Low |
| DATA004_A | data/004/a | Công nợ mở (AR/AP) | Open-item ledger feeding APAR001/002 | AR/AP open items | Same aging/DPD math as APAR | Medium |
| DATA004_B | data/004/b | Import AR/AP | Upload dialog | Data import | Stub | Low |
| DATA005_A | data/005/a | Giả định vận hành phục vụ dự báo | Loan schedule &amp; recurring-expense drivers feeding CF-002 | Cash flow drivers | 13-week bucket allocator, discrete-time scheduling | Medium — discrete-time cash-flow scheduling model |
| DATA006_A | data/006/a | Nạp lịch sử đa kỳ (bulk) | Bulk multi-period loader, panel-completeness tracking | Data governance / panel intake | 10Q spine, per-field completeness flags, MaxHistory cap | Medium-High — panel-data completeness/gap layer any regression/time-series module would need |
| DATA006_B | data/006/b | Chọn tệp nạp đa kỳ | Upload dialog | Data import | Stub | Low |
| DATA101_A | data/101/a | Kết nối nguồn &amp; lịch nạp | Settings: intake channel/schedule config | Settings | CRUD + cron field | Low |
| DATA102_A | data/102/a | Mapping chỉ tiêu &amp; quy tắc validate | Field↔column↔pack mapping registry | Schema governance | 16-field canonical mapping, pack-rules view (Dupont/Z-Score/TS RANGE/WC/CAPEX tags) | Medium — names/organizes the schema Dupont/Z-Score/econometric models would consume |
| DATA103_A | data/103/a | Ngưỡng stale &amp; cảnh báo | Settings: staleness/variance thresholds | Settings | Threshold form | Low |

## Module: CBM — Company Business Model (8 screens, separate track)

| Screen ID | Route | Screen Name | Purpose | Domain | Existing Capability | Econometrics Relevance |
|---|---|---|---|---|---|---|
| CBM000_A | cbm/000/a | CBM — Mục lục mô hình | Hub/index for CBM fleet | Navigation | Catalog listing, no computation | Low |
| CBM001_A | cbm/001/a | Báo cáo tài chính (live) | Live-recomputing P&amp;L/CF/BS/valuation model, 18 assumptions | Integrated financial modeling | **Custom spreadsheet-formula DAG engine** (SUM/NPV/ROUND/IF, topological recompute), indirect CF, BS identity check, build-up cost-of-capital + NPV valuation, priced-round dilution, liquidity/profitability ratios | High — richest econometrics-adjacent surface: real NPV/DCF + build-up discount rate + live-recompute engine |
| CBM002_A | cbm/002/a | CBM — Nhu cầu &amp; Doanh thu | Read-only revenue/demand/COGS/margin viewer | Revenue forecasting (display) | Static cached sheets as tables/charts, no client recompute | Medium — demand-forecast/margin structure, static |
| CBM003_A | cbm/003/a | CBM — Chi phí hoạt động | Read-only OPEX/Staff/Dev/marketing cost viewer | Cost structure (display) | Static cached sheets | Medium |
| CBM004_A | cbm/004/a | CBM — Vốn &amp; Vốn lưu động | Read-only CAPEX/FA/AR/Inventory viewer | Capital &amp; WC (display) | Static cached sheets, feeds CBM001 live CF | Medium |
| CBM005_A | cbm/005/a | CBM — Định giá &amp; Tỷ số | Read-only ratio-analysis/valuation viewer | Valuation &amp; ratios (display) | 101+27+39-row cached sheets | High — closest analog to a classic financial-statement-analysis chapter (static) |
| CBM006_A | cbm/006/a | CBM — Nhân sự &amp; Công tác | Read-only HR/travel cost viewer | HR/Opex (display) | Partial cached extracts | Low |
| CBM101_A | cbm/101/a | Giả định mô hình (SET) | Assumption registry (18 live) feeding CBM001 engine | Model assumptions | Rf/size-premium/founder-risk (CAP RATE build-up inputs), live-applies to engine | Medium-High — literally the discount-rate/risk-premium parameter panel |

## Module: SYS — System Settings (6 screens)

| Screen ID | Route | Screen Name | Purpose | Domain | Existing Capability | Econometrics Relevance |
|---|---|---|---|---|---|---|
| SYS101_A | sys/101/a | Doanh nghiệp &amp; chế độ BCTC | Legal-entity profile, accounting regime | Settings | Static CRUD | Low |
| SYS102_A | sys/102/a | Thuế suất mô hình | Tax-rate roadmap, VAT meta | Settings / tax | 5Y CIT roadmap table | Low |
| SYS103_A | sys/103/a | Tài khoản ngân hàng | Default bank account selector | Settings | Selector only | Low |
| SYS104_A | sys/104/a | Phân quyền màn hình | RBAC matrix (8 modules × 4 roles) | Settings / RBAC | Permission matrix | Low |
| SYS105_A | sys/105/a | Kỳ phân tích &amp; báo cáo | Active period selector | Settings | Period-spine selector | Low |
| SYS106_A | sys/106/a | Ngôn ngữ &amp; định dạng | Locale/currency settings | Settings | Mostly read-only | Low |

## Module: FORM, FUNC, HOME, GOV (4 screens)

| Screen ID | Route | Screen Name | Purpose | Domain | Existing Capability | Econometrics Relevance |
|---|---|---|---|---|---|---|
| FORM101_A | form/101/a | Quản lý Biến số Hệ thống | Master-detail CRUD: formula variable ↔ BCTC field/param mapping | Formula infrastructure (metadata) | ~14 canonical variables mapped to statement fields, usage-tracked against active formulas | Medium — the variable/data dictionary a regression/formula builder would plug into |
| **FUNC001_A** | **func/001/a** | **Máy tính công thức tài chính** | **The production Financial Formula Calculator** | **Corporate/quant finance formula library** | **See deep-dive below — 510 formulas, 23 categories, live evaluate API, LaTeX, dependency graph, scenario tools (Gordon growth, NPV, Black-Scholes, VaR, WACC-sweep, APV, portfolio rebalance)** | **High — the single richest existing screen; already covers CAPM/beta, Fama-French, option pricing, Monte Carlo, VaR, efficient frontier** |
| HOME001_A | home/001/a | Trung tâm điều hành &amp; Radar rủi ro | Executive dashboard aggregating KPIs/risk flags | Cross-module dashboard | Re-derives ROE/Z-Score/DSCR/CF-forecast/readiness; **live-calls** `formula #30` via the evaluate API on mount | Medium — already an econometric-formula-engine consumer |
| GOV001_A | gov/001/a | Chốt số kỳ phân tích | Certify (lock) a period's KPI set | Financial governance | Readiness checklist, freezes ROE/Z-Score/DSO/DPO/current-ratio/WACC/CCC, bulk wizard | Low-Medium — the natural "publish" gate for any new econometric output |

### Deep-dive: FUNC001_A "Máy tính công thức tài chính" (the real Financial Formula Library)

This is the canonical, production formula library — **not** `demo/001/a` (see note below).

- **Scale:** 510 numbered formulas (`#1`–`#510`), auto-generated from a real Java backend DOM
  (`data/finance-formula-full-catalog.ts`, regenerated via `scripts/generate-formula-catalog.mjs`).
  496 have `hasEvaluate:true` (live-computable), 15 have a dedicated REST endpoint beyond the
  generic evaluator.
- **23 categories:** CAPITAL_STRUCTURE(58), ADDITIONAL_CORE(57), RISK_RETURN(50),
  PORTFOLIO_MANAGEMENT(43), FINANCIAL_RATIOS(29), VALUATION_MODELS(26), ACADEMIC_FINANCE(25),
  OPTIONS(25), CASH_FLOW_MANAGEMENT(21), CORPORATE_TAX(20), TIME_VALUE_OF_MONEY(19),
  STOCK_VALUATION(15), BOND_VALUATION(13), INTERNATIONAL(13), FINANCIAL_STATEMENTS(10),
  BANKING_METRICS(10), CREDIT_RISK(10), ESG_CARBON(10), MONTE_CARLO_SIMULATION(10),
  STRUCTURED_PRODUCTS(10), CAPITAL_BUDGETING(9), WORKING_CAPITAL(9), COST_OF_CAPITAL(8).
- **5 rollout phases** (all `evaluateReady:true`): #1–70 (BCTC/ratios/TVM/bonds/stocks/capital
  budgeting), #71–205 (returns/CAPM/WACC/capital structure/tax), #206–405 (portfolio/efficient
  frontier/DCF/APV/IFRS16/credit), #406–455 (MM theorem/Fisher/binomial options/**Fama-French**/
  quantitative risk), #456–510 (EBIT-EPS/debt sweep/APV scenario sweep/integrated rebalance).
- **Real compute, not a static reference:** each formula's detail panel fetches its live parameter
  spec, renders a dynamic input form (accepts cash-flow arrays), POSTs to
  `ctx/func/formula/evaluate {formulaNumber, params, cashFlows?}`, and renders the numeric result
  from the actual Java backend.
- **Dependency visualization:** a "Lộ trình tính toán" tab renders input→output dependency chains
  (e.g. β → CAPM → WACC) as flowcharts/mind maps, classified against a 9-kind data-source taxonomy
  (`bctc`, `market`, `statistical`, `assumption`, `reference`, `flow_array`, `calculate`, `chain`,
  `output` — `formula-data-source-taxonomy.ts`).
- **Scenario tools layer** beyond single-formula evaluate: Gordon growth, NPV, Black-Scholes-Merton
  call pricing, dollar VaR, WACC/debt-sweep tables, min-WACC search, full APV with debt/distress
  sweep, max-APV search, portfolio rebalancing to the tangency portfolio (covariance-matrix input),
  and an "integrated analysis" endpoint chaining capital-structure+APV+portfolio in one call — 18
  named REST endpoints total, all productionized.
- **Explicitly documented gap** (found during this audit, not assumed): the catalog covers
  classical corporate/quant finance but has **no regression engine, no time-series (ARIMA/GARCH/
  VAR/cointegration), no hypothesis testing, no panel-data machinery** — i.e. it stops exactly
  where the Financial Econometrics book begins.
- **Already wired as a live backend service**, not an isolated demo — HOME001_A calls its evaluate
  API in production.

**Important correction to the original brief:** the brief's example (`demo/001/a` = "Financial
Formula Tab") is not quite accurate. `demo/001/a` is the root of a **15-screen UI-pattern/component
catalog** (layout guides, master-detail, tabbed-detail, approval-layout reference implementations —
all mock data, zero domain logic). One of its 15 sub-pages happens to embed a **smaller, independent
mirror** of the formula calculator (`demo/001/a/pages/finance-formulas/`, 8 files vs. `func/001/a`'s
~90-file tree; the two catalog-data files are confirmed non-identical via diff). `FUNC001_A`
(`func/001/a`) is the real, actively-audited, backend-wired instance and should be treated as
the single source of truth for everything in Phase 8 below.

## Module: DEMO — UI Pattern Catalog (15 screens, out of formula-library scope)

| Screen ID | Route | Purpose | Econometrics Relevance |
|---|---|---|---|
| demo/001/a | demo/001/a | Root shell/nav hub for the UI-pattern catalog; hosts the formula-calculator demo mirror (see above) | Low as a catalog; the embedded mirror carries FUNC001_A's relevance but is not canonical |
| demo/001/b – demo/001/o (14 screens) | demo/001/{b..o} | Each is a reference implementation of one canonical layout pattern (Screen Shell, App Page Layout, Workspace, Inquiry, List+Detail, Tabbed Detail, Summary Board, Report Viewer, Master Entry, Work Page, Approval Layout, Compare Layout, Metric Strip) | Low — pure layout scaffolding, mock data, zero domain calculation |

---

## Cross-cutting observations

1. **72 screens = complete current inventory.** No gap between this audit and the actual `view/`
   directory tree (verified against `find … -mindepth 3 -maxdepth 3 -type d` = 72).
2. **Formula-heavy, model-light.** Every module except FUNC001_A/CBM001_A implements formulas as
   inline, single-purpose calculations baked into a screen's `.vm.ts` (DuPont in CFO001, DSO in
   APAR001, WACC in CFO101, etc.) — genuinely useful, but none of them are *estimated from data*;
   they are all closed-form point calculations from already-known inputs.
3. **Two screens already do something structurally close to "model execution":**
   - `FUNC001_A` — parameter-driven formula evaluation via a real backend API (closest existing
     analog to a "Model Runner", but scoped to closed-form corporate-finance formulas only).
   - `CBM001_A` — a live spreadsheet-formula DAG recompute engine (closest existing analog to a
     "live model that reacts to assumption changes", but it's an Excel-formula interpreter, not a
     statistical estimator).
4. **Time-series data already exists in many screens** that an econometrics engine could consume:
   APAR001/002 (24-month DSO/DPO), CFO001 (8Q ROE/Dupont), CFO002 (12Q Z-Score), CF002 (13-week
   cash forecast), CBM002 (revenue/demand series), DATA002/DATA006 (8–24Q BCTC panel). None of
   these series are currently fed into any statistical model — they are only trended/CAGR'd.
5. **Zero occurrences, anywhere in the 72 screens, of:** OLS regression output, residual
   diagnostics (Durbin-Watson, White, Breusch-Godfrey, Jarque-Bera, RESET, CUSUM, Chow), unit-root/
   stationarity tests (ADF/PP/KPSS), ARMA/ARIMA fitting, any GARCH-family volatility model, VAR,
   Granger causality, impulse response, or cointegration/VECM. Monte Carlo appears twice
   (CFO003 — illustrative/mocked; FUNC's MONTE_CARLO_SIMULATION category — 10 formulas) but neither
   is a general-purpose simulation engine.
