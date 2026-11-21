# DOMAIN COVERAGE MATRIX (Living)

> 18 bounded contexts currently registered: HOM,PFL,SEC,ORD,ACC,TAX,ANL,SET,APA,CAS,CFN,DAT,FRM,GOV,SYS,TSX,UID,AUTH
> Must assess gaps vs all book knowledge; may expand/restructure domains with evidence.

| domain | bounded_context | current_business_purpose (baseline) | current_screens | knowledge_integrated (so far) | knowledge_gaps (identified) | needed_capabilities | ownership_note | evolution_action | status |
|---|---|---|---|---|---|---|---|---|---|
| HOM | HOM | Home/dashboard | HOM-001 | BR seeds (partial) | Cross-domain KPI synthesis, decision hub vs domain SoT boundaries | Dashboard aggregation, provenance-aware KPIs | HOM = decision hub/navigation; domain metrics owned by domains | REVIEW | INIT |
| PFL | PFL | Portfolio management | PFL-001,002(a-f) | Portfolio/var-cov/efficient frontier seeds | Full MPT/APM/optimization/attribution/rebalancing/risk budgeting coverage | Construction, allocation, benchmark-relative, active risk, attribution, rebalancing | Design-intent entity layer per prior reval; formula/analytics surface to verify | REVIEW |
| SEC | SEC | Securities/master data | SEC-001,002(a-b),003 | Limited | Security analytics, bond/equity instruments depth, microstructure links | Instrument master, pricing/valuation views, watchlist analytics | - | REVIEW |
| ORD | ORD | Orders/trade intent | ORD-001,002(a-b) | None explicit | Trade lifecycle vs runtime mismatch (M-01 resolved Option A), execution/microstructure/transaction costs | TradeOrder lifecycle, execution analytics | ORD = trade-order intent (design), distinct from runtime FinancialOrder | REVIEW |
| ACC | ACC | Accounts/AR-AP views | ACC-001,002(a-c),003,005,101,102 | AR/invoice/customer runtime seeds | Full AR/AP/GL/accounting statement integration, cash metric ownership (D-01) | Account registers, AR/AP analytics, reconciliation | D-01: CAS owns cash-metric definitions | REVIEW |
| TAX | TAX | Tax | TAX-001,002 | Partial (settings/formula) | Tax lot, jurisdictional rules, VN/intl considerations where evidenced | Tax configuration, reporting, lot/impact analytics | - | REVIEW |
| ANL | ANL | Analytics | ANL-001,002 | Risk/portfolio/backtest seeds | Full performance attribution, factor models, econometrics, backtest/validation governance | Risk/performance/attribution/factor/forecast analytics | - | REVIEW |
| SET | SET | User/settings | SET-001(a-d),002,003,004 | None explicit | User preference models, notification/security settings domain backing | Settings management | - | REVIEW |
| APA | APA | Accounts payable/receivable context per registry naming (APAR) | APA-001,002,003,101,102 | Aging/credit seeds | Credit policy, DSO/CCC (evidence-limited), collections workflow depth | AR/AP workflows, credit risk, aging analytics | - | REVIEW |
| CAS | CAS | Cash flow | CAS-001,002,003,101,102 | Strong runtime + cashflow seeds | Liquidity, covenant, forecasting/scenario, treasury linkage | Cash position, forecast, scenarios, reconciliation | D-01 CAS owns cash metrics | REVIEW |
| CFN | CFN | CFO analytics/corporate finance | CFN-001..004,101,102 | WACC/DCF/valuation seeds | Full valuation, capital structure, capital budgeting, forecasting, DuPont/ROIC/EVA depth | Valuation, WACC, capital structure, planning | D-04 FRM owns formula-config ref; M-13 ALGO/SPEC mismatch noted | REVIEW |
| DAT | DAT | Data management/governance | DAT-001..007,101..104,200..202 | Provenance/quality refs (some no-evidence) | Data quality frameworks, lineage, reconciliation, time-series conventions | Ingestion, quality, lineage, provenance, reconciliation | Ownership in established scope to be respected | REVIEW |
| FRM | FRM | Forecasting/formulas | FRM-001,002,101,102 | Formula catalog/calc SoT seeds | Forecasting models, scenario/sensitivity architecture, model validation | Formula/model config, forecasting, sensitivity | FRM formula-config ownership (D-04) | REVIEW |
| GOV | GOV | Governance | GOV-001,002 | Period certification/provenance seeds | Controls, auditability, model governance, policy workflows | Certification, audit, controls | - | REVIEW |
| SYS | SYS | System settings/admin | SYS-101..106 | Runtime settings seeds | System config breadth, admin workflows | System configuration | SYS-107 removed per decision history | REVIEW |
| TSX | TSX | Treasury/multi-period analysis | TSX-001(a-c),002(a-b),003,101,102 | Strong PeriodFact/insight seeds | Multi-period financial analysis depth, bridges, statements/trends | Multi-period analysis, treasury analytics | TSX owns Multi-period Financial Analysis (must preserve) | REVIEW |
| UID | UID | UID/KPI explain | UID-001,002 | Explain/metric detail seeds | Explainability, KPI drill-down contracts | Explanation UX/data contracts | - | REVIEW |
| AUTH | AUTH | Authentication | AUTH-001 | Runtime auth surface noted | Identity/session flows, provisioning scope caveats | Authentication | P9 caveats noted in status | REVIEW |

> Baseline only. All rows require chapter-evidence-backed updates in subsequent batches.
