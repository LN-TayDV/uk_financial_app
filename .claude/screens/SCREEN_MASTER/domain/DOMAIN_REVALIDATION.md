# P2 — DOMAIN REVALIDATION (evidence vs live disk, 2026-11-05)

> Scope (per `SCREEN_RECONSTRUCTION_ROADMAP.md` P2): tag each of the 12 no-runtime-domain
> contexts **RUNTIME-VERIFIED / PARTIAL / DESIGN-INTENT / REWORK-DOMAIN** using s4 §8A +
> live `ffr`/`fml` runtime evidence only. **No screen edits, no `uk.fn` changes, no
> `uk.fn` commit.** All claims cite the file on disk; nothing here trusts the 2026-10-04
> s4 §8A.1 snapshot — the `func`→`fml` tree moved after it (2026-10-25), and the 2026-10-04
> audit scope itself missed pre-existing aggregates (P2-02 note).
>
> Evidence order (s4 §53.2): runtime code (behavior) → `ffr`/`fml` tree → s4 §8A (classification
> decisions) → SPEC domain docs. Disk state: branch `feat/apa-101-impl-improvements` @ `90fe27b0`
> (P1 audit commit; already contains the `func`→`fml` rename commit `d810d960`, 2026-10-25).

## P2-01 — MAJOR DRIFT: `func` was renamed to `fml` (stale SoT pointers)

- `uk.fn/fn.ctx/` on disk = `{ffr, fml}` — **there is no `func` directory anymore.**
- Rename commit: `d810d960` (2026-10-25, commit message `addd`) renamed
  `fn.ctx/func` → `fn.ctx/fml` — git rename-detection reports **205 `R100`/`R09x` renames**
  in that commit (309 files total, the commit also carries unrelated vue-ui churn).
- `uk.core/pathsetup.py` docstring now reads: "Imports: ``ffr.dom…`` / ``fml.ws…`` — sys.path
  root = ``uk.fn/fn.ctx``" (the §53.4 Q3 "KEEP `func`" decision was a naming decision; the
  name changed later without updating the SoT docs).
- **Stale references (record only — P2 does not edit s4 or `uk.fn`):**
  - `uk.fn/fn.ctx/README.md:6` still documents `func/{dom,app,infra,ws,…}`.
  - s4 `ARCHITECTURE.md` §8A.1 header says "CODE-VERIFIED (`ffr/dom/`)", §8A.3/§53.4 Q3 say
    "`fn.ctx/func`" and "152 file · 640 import" (now `fml`, 220 files).
  - P1's `SCREEN_RECONSTRUCTION_ROADMAP.md` P5–P8 text still says "from `func`" —
    execution time it means `fml.dom.formula` (FormulaCatalog #1–521 unchanged, still the
    calculation SoT — rename doesn't change the numbers).
- Impact: P9 (reconstruction) and P5–P8 (calc re-derivation) must target `fml`, and the
  registry-resync task should flag `fn.ctx/README.md` + s4 §8A.3/§53.4-Q3 for a P9-era
  governance update. **No P2 action beyond this record.**

## P2-02 — Runtime domain census (live, supersedes §8A.1 2026-10-04 snapshot)

`AggregateRoot` subclasses on disk: **6** (was 4 in the §8A.1 verification table — §8A.1
audited `ffr/dom/**` only and omitted `PeriodFact` in `func/dom/insight`, which existed
on disk since 2026-08-31 — see P2-02 note below):

| Entity / aggregate | Location | Notes |
|---|---|---|
| `CashFlowActual` | `ffr/dom/cashflow/` | R-103+104, `cfo/cfi/cff` fields — unchanged, still valid |
| `CashFlowForecast` | `ffr/dom/cashflow/` | id `{period}\|{mode}`, `update()` — unchanged |
| `CashFlowSetting` | `ffr/dom/cashflow/` | singleton config — unchanged |
| `CashFlowForecastSeries` | `ffr/dom/cashflow/series/` | Projection (§8A.1 verdict unchanged — no `save/update`) |
| `FinancialOrder` | `ffr/dom/order/` | see M-01 below — unchanged |
| **`PeriodFact`** | `fml/dom/insight/period.py` | AggregateRoot: identity `period_id`, lifecycle `DRAFT→CERTIFIED→REOPENED`, events `PeriodCertified`/`PeriodReopened`, provenance model `real/fixture/partial/empty` + `verified/partial/none`, invariant `certify()` requires full Dupont pack. **Not new** — git: present since the 2026-08-31 baseline (`76faf9d2`) under `func/dom/insight/`, i.e. **before** the §8A.1/§8A.3 verification (2026-10-04). Its absence from §8A.1/§8A.3 is a census-scope gap (see P2-02 note), not runtime growth |

New app-layer entities (frozen dataclass, `Decimal` boundary, per-field validation — T-020/T-025):

| Entity | Location | Notes |
|---|---|---|
| `Invoice` (AR) | `fml/app/invoice/` | status `OPEN/PAID/VOID`; canonical source for future AR-aging/receivables (none wired yet) |
| `Customer` (AR counterparty) | `fml/app/customer/` | `creditLimit` + `alertThresholdPercent` **consumed today** by `apar/001/a` credit-limit check |

Runtime REST surface actually mounted (`uk.core/config/api.py:73–101`): `/api/v1/{sys,cf,data,apar,cfo,insight,formulas,econometrics,governance,jobs,ai,cbm,sbiz,invoice,customer}` + `/api/v1/auth`, plus legacy `/nts.uk.fn.web/webapi/ctx/{fml,ffr}/…` compat mounts.

> **P2-02 note — the drift is in the *census scope*, not in the runtime's chronology.**
> §8A.1 is titled "CODE-VERIFIED (`ffr/dom/`)" and §8A.3 covers `fn.ctx/func` — i.e. the
> 2026-10-04 census deliberately looked at `ffr/dom/**` for aggregates and at `func` as
> "0 entity · 0 repository". **It never enumerated `func/dom/insight`**, so `PeriodFact`,
> `Customer`, `Invoice` were outside the audited tree. Git confirms `func/dom/insight/period.py`
> existed since 2026-08-31 (`76faf9d2`) and `customer.py`/`invoice.py` since 2026-09-17
> (`ae03ef01` / `6a3c1225`) — **all before** the §8A.1/§8A.3 verification date.
> Therefore: the runtime did **not** grow after §8A.1; §8A.1/§8A.3's stated scope
> (`ffr/dom/**` + "func = calc kernel") **under-reports** the runtime that already existed.
> The P2 tags below are a **corrected census**, not a new-runtime finding.
> Consequence for governance: s4 §8A.1/§8A.3 need a scope-corrected restatement at P9
> (same task that covers the `func`→`fml` rename — P2-01).

## Per-context P2 tags (18 contexts, 12 flagged in P1 + the other 6 for completeness)

| Context | P2 tag | Evidence on disk |
|---|---|---|
| **ACC** | **RUNTIME-VERIFIED** (AR domain) | `fml.app.invoice.Invoice` + `fml.app.customer.Customer` entities, `/api/v1/invoice`, `/api/v1/customer`, `ffr.ws.apar.aparAging()` + `apar-credit-limits-*` fixtures. M-07 (ACC/001↔CAS/001 cash-metric dup) **still open** — tag is about entity existence, not metric dedup |
| **ANL** | **PARTIAL** (calc/analytics surface, no portfolio entity) | `fml/dom/formula/portfolio/*.py` (portfolio_management_formulas, scenario engine), `fml/dom/formula/scenario/rebalance_trade.py` (frozen VO — calc, not entity), `fml/dom/econometrics/*`. **0 `Portfolio`/`Position`/`Holding` class** — P1's "0 runtime DDD" stands for the *entity* layer; the analytics surface is real |
| **CAS** | **RUNTIME-VERIFIED** (strongest alongside TSX) | `ffr.dom.cashflow.*` (4 aggregates) + `fml/dom/formula/cashflow/*` + `InsightService.liquidity()/covenant()/cfForecast()/cfLock()`, mounted `/api/v1/cf` |
| **CFN** | **PARTIAL** (calc verified, entity design-intent) | `fml/dom/formula/capital/cost_of_capital_formulas.py` + `fml/dom/formula/capitalstructure/*` (scenario engine, financing plan) + FormulaCatalog #85–89 + Damodaran BC-1…4 (§8A.2). `ValuationModel`/`ValuationRun` = 0 class |
| **FRM** | **RUNTIME-VERIFIED** (calc SoT) | `fml/dom/formula/` = FormulaCatalog #1–521 + `fml/ws/formula` `/api/v1/formulas` (was `func` at §8A.1 — see P2-01) |
| **ORD** | **REWORK-DOMAIN** (M-01, HIGH) | `ffr.dom.order.FinancialOrder` is minimal (id+title+status DRAFT→SUBMITTED only); screen ORD/001 is a **trade-order** lifecycle — see §M-01 |
| **PFL** | **DESIGN-INTENT** | `PortfolioScenarioFloat`/`PortfolioScenarioEngine` = scenario VO + calc; `native/portfolio.py` = numpy kernel. **0 aggregate, 0 repository, 0 persistence adapter** — §53.4 Q1 ruling unchanged |
| **SEC** | **DESIGN-INTENT** | **0 `Security`/`SecurityMaster`/price class** on disk; `fml/dom/formula/bond/*` = bond valuation formulas only. P1's "screens run on mock" confirmed at entity layer |
| **SET** | **DESIGN-INTENT** | No user-settings runtime (`fml.ws.syssettings` is *system* settings — enterprise/tax/coa/rbac/period/locale; user profile/notification/security screens have no backing service) |
| **TAX** | **PARTIAL** (settings+formula, no entity) | `/api/v1/sys/tax` (`citLadder` 2024–2028 verified in §53.4 Q4) + `fml/dom/formula/tax/corporate_tax_formulas.py`. **0 `TaxLot` class** — §8A ruling stands |
| **TSX** | **RUNTIME-VERIFIED** (strongest analytical) | `fml.dom.insight.PeriodFact` aggregate + `fml.app.insight.InsightService` (multi-period metric chains `dupontRange/zscoreRange/roicRange`, `metricDetail`, `explain`, `importBulk`/`importDemoPack`, SEC EDGAR source at `fml/app/insight/sources/sec_edgar.py`) + `fml/dom/insight/period_compare.py` (grain-aware period compare) + `/api/v1/insight`, `/api/v1/formulas/catalog` |
| **UID** | **RUNTIME-VERIFIED** (service layer) | `InsightService.explain()` + `metricDetail()` back UID-001 KPI-explain panel; `fml/ws/ai` `/api/v1/ai` explain/analyze |
| **APA** | RUNTIME-VERIFIED (was already `ffr`-verified at P1) | `ffr.ws.apar` aging/credit-limits + `apar/001/a` consuming `Customer` fields |
| **GOV** | RUNTIME-VERIFIED | `fml/ws/governance` `/api/v1/governance` + `PeriodFact.certify/reopen` lifecycle + `fml.ws.governance.CertifyIn` schema |
| **HOM** | RUNTIME-VERIFIED | `InsightService.homePulse()` feeds HOM-001 |
| **SYS** | RUNTIME-VERIFIED | `fml.ws.syssettings` 6 resources / 12 routes mounted `/api/v1/sys` (enterprise, tax, coa-defaults, rbac, period, locale — GET+PUT each) — "SYS-101…106 read/write through a single adapter" (sysApi.ts) is **true** at the service layer; the P1 REWORK finding (Tier-3 tokens) is UI-level, not domain-level |
| **DAT** | RUNTIME-VERIFIED | `ffr.ws.datahub` `/api/v1/data` + `InsightService.importBulk()` + `sec_edgar.py` source + `fml/ws/… jobs` — provenance `real/fixture/partial/empty` model is the DAT domain's real SoT |
| **AUTH** | RUNTIME-VERIFIED (new — was P1 gap M-03) | `uk.core/accounts/api.py`: `POST /login`, `GET /me`, `POST /logout`, `POST /token` mounted `/api/v1/auth`. AUTH-001 entry screen has a **live API surface** — supports P4 registry resync (register + provision AUTH/001) |

### M-09 revision (P1 finding, now stale at 2026-11-05)
P1 said "12/17 contexts have 0 runtime DDD model." **Revised against live disk:**

- **Pure DESIGN-INTENT (entity layer): PFL, SEC, SET** — 3 of the 12.
- **PARTIAL (calc/settings surface verified, entity design-intent): ANL, CFN, TAX** — 3 of 12.
- **RUNTIME-VERIFIED: ACC, CAS, TSX, UID** (+ SYS/DAT/HOM/GOV/APA/FRM, which P1 had
  counted as verified `ffr`/`func` surfaces) — the §53.4 Q1 "Portfolio Management = design
  intent + formula capability" ruling is confirmed **only for PFL/SEC**; the other contexts
  P1 lumped in **do have** real aggregates/entities/services on disk — they were always there,
  but were outside §8A.1/§8A.3's audited scope, so P1 inherited the §8A under-report (P2-02 note).
- **REWORK-DOMAIN: ORD** — M-01 below.

`M-10` (Holding/Position synonymy) **unchanged** — still 0 class on disk, `portfolio.py`
still a numpy kernel, §53.4 Q2 ruling stands (TRACK, DO-NOT-PROMOTE).

## M-01 — ORD SEMANTIC MISMATCH: verdict (user sign-off = decision gate 1)

**Screen side** (`ORD/001/a/SPEC.md` §1 + `ORD/002`): "lệnh BUY/SELL khớp → Transaction"
— a **trade-order** lifecycle (Draft→Submitted→Accepted→Executed/Cancelled), the canonical
§8A `TradeOrder` concept ("Chưa có code").

**Runtime side** (`ffr/dom/order/financial_order.py`): `FinancialOrder(id, title, status)`
with **only** `DRAFT→SUBMITTED` + invariant "only draft can submit." No side, quantity,
price, security, portfolio, execution, or cancel path. `OrderWebService` exposes a
**read-only** `GET /{id}`. This is a generic org/work-order aggregate — the
"đơn vị tổ chức" semantic recorded in §8A.1 — **not** a trading order.

**P2 verdict (evidence-based recommendation — user decides):**

| Option | Meaning | Evidence support |
|---|---|---|
| **A — ORD screen keeps trade-order intent (recommended)** | ORD/001–002 stay "lệnh giao dịch" per §8A `TradeOrder`; P5–P8 (s4 §25 API contract) defines the **real** trade-order domain (entity + lifecycle + execution) and does **not** wire ORD screens to `ffr.ws.order` (different concept, read-only, org-order semantic). Runtime `FinancialOrder` is **left as-is** (P2 forbids `uk.fn` edits); its name collision is recorded, not resolved, until P9 governance. | §8A already renamed Order→TradeOrder to avoid this exact collision; `ffr` order has zero trade fields (verified); forcing option B makes a trade screen financially empty |
| **B — ORD screens align to runtime `FinancialOrder`** | Screen becomes a minimal org-order (id/title/DRAFT→SUBMITTED). | **Not supported** — discards the trade-domain intent of the whole ORD context and the §8A `TradeOrder` lifecycle (Accepted/Executed/Cancelled) has no runtime to align to; the screen would be a stub with no financial content |

**Gate 1 is a user decision.** P2 records option A as the evidence-backed recommendation;
if the user confirms, P4 (screen architecture) and P5–P8 (domain re-derivation) proceed on
the A-track (ORD = `TradeOrder` design-intent, `ffr.ws.order` out of scope for ORD screens).
If the user chooses B, the ORD context collapses to a near-empty config screen and the
§8A `TradeOrder` lifecycle row should be marked DELETED-in-design (governance change).

> **RESOLVED — user sign-off 2026-11-05: Option A.** ORD keeps the trade-order intent
> (§8A `TradeOrder` lifecycle Draft→Submitted→Accepted→Executed/Cancelled). The screen is
> **not** wired to `ffr.ws.order` (a read-only org-order aggregate, different concept).
> `ffr.dom.order.FinancialOrder` is **left as-is** (P2 forbids `uk.fn` edits); its name
> collision with the trade-order domain is **recorded, not resolved**, and is scheduled as
> a governance decision at P9 (the `fn.ctx`/s4 §8A/§53.4 update that also covers the
> P2-01 `func`→`fml` drift). P4/P5 proceed on the A-track. M-01 is **CLOSED** in the
> mismatch register on this basis.

## P2 exit criteria (per roadmap)
- [x] All 18 contexts tagged (RUNTIME-VERIFIED / PARTIAL / DESIGN-INTENT / REWORK-DOMAIN)
  with on-disk evidence — §Per-context table above.
- [x] M-01 answered with evidence + recommended option (A) — **user sign-off received
  2026-11-05: Option A** (P2 stop-gate cleared; M-01 CLOSED in the mismatch register).
- [x] M-09 revised against live disk (PFL/SEC/SET = design-intent; ANL/CFN/TAX = partial;
  ACC/CAS/TSX/UID/SYS/DAT/HOM/GOV/APA/FRM = runtime-verified).
- [x] New findings recorded: P2-01 (`func`→`fml` rename, 2 stale SoT docs), P2-02
  (corrected census: 6 `AggregateRoot` subclasses on disk incl. `PeriodFact`; app entities
  `Customer`/`Invoice`. **These pre-date §8A.1 — the §8A.1/§8A.3 census scope
  (`ffr/dom/**` + "func = 0 entity") under-reported; the runtime did not grow — see
  P2-02 note).**

## Not done in P2 (P2 discipline)
No screen edits · no `uk.fn`/`fml` code change · no s4 §8A/§53.4 rewrite (drift is **recorded**
here, governance update is a P9 task) · no P3/P4 work started · M-06/M-02/M-03/D-01/D-04
gates remain open per `SCREEN_DISPOSITION_MATRIX.md` (P2 evidence touches them: gate 3
SYS/107 is strengthened by **no** feature-flag service existing on disk → DELETE stays;
gate 4 AUTH/001 is supported by the live `/api/v1/auth` surface → register+provision is
now evidence-backed; gate 5 D-01/D-04 SoT ownership → CAS owns cash metrics
(§ffr+insight cf*), FRM owns formula-config (§fml.formula), CFN/1xx references the FRM
catalog).
