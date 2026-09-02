# Canonical Domain Model (FINAL)

**Status: RESEARCH — READ-ONLY, NO CODE CHANGED.** Entity-first, not screen-first, per the review
directive's §4. Cross-references `CANONICAL_SOURCE_OF_TRUTH.md` and
`TRANSACTION_CAPTURE_GAP_FINAL.md` rather than re-deriving their evidence.

| Entity | Canonical representation | PK | Persistence | Create | Update | Delete | Read | Backend owner | Frontend owner | Consumers | Analytics consumers | Reporting consumers | Alert consumers |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Business (SBIZ) | `SbizBusiness` dict | implicit (single record) | JSON file | `saveBusiness()` | same | N/A | `getBusiness()` | `SbizStore` | `SBIZ002A` | `SBIZ002A` | none yet | none | none |
| Material | `SbizMaterial` dict | `id` (`MATnnn`) | JSON file | `saveMaterial()` | same | `deleteMaterial()` | `listMaterials()` | `SbizStore` | `SBIZ004A` | `SBIZ004A` | none yet (BOM not built) | none | none |
| Unit / Category / Supplier / Channel | same shape | `id` | JSON file | real | real | real | real | `SbizStore` | `SBIZ003A`/`005A` | same module | none yet | none | none |
| Product (SBIZ) | `SbizProduct` | `id` | **`localStorage`, not shared backend** | real (wrong tier) | real | real | real | `sbiz-products.ts` (frontend-only) | `SBIZ001A` | `SBIZ001A`, `SBIZ009A` | Break-even (`#137/138/396`, real) | none | none |
| PeriodFact (BCTC period) | `InsightService.by_org[org][period]` | `(org, periodId)` | JSON file | `POST /bctc/import` (real, **zero callers**) | `certify()`/`reopen()` (real, called by `GOV001A`) | none | `/periods` | `InsightService` | `GOV001A` (metadata only) | `GOV001A` | `liquidity()` (partial, never sees real data since import is uncalled) | `GOV001A`'s fake txt export | none |
| **Company / Customer / Supplier (general business, non-SBIZ)** | — | — | — | — | — | — | — | **MISSING DOMAIN ENTITY** | — | — | — | — | — |
| **Invoice / Receivable / Payable** | — | — | — | — | — | — | — | **MISSING DOMAIN ENTITY** (`TRANSACTION_CAPTURE_GAP_FINAL.md`) | — | — | AR/AP aging (blocked) | — | `AR_CREDIT_LIMIT_NEAR_THRESHOLD` (blocked, currently fake) |
| **Bank Transaction / Cash Transaction** | `CashFlowActual` (period-aggregate, not transaction-level) | `period` | In-memory, non-durable | Endpoint exists, **zero callers** | same | same | same | `ffr.dom.cashflow` | none | none | Cash Forecast (blocked) | — | `CF_LIQUIDITY_THRESHOLD_BREACH` (blocked, currently fake) |
| **Sales / Expense / Inventory transactions** | — | — | — | — | — | — | — | **MISSING DOMAIN ENTITY** | — | — | — | — | — |
| **Assets / Liabilities / Equity** | Raw fields inside `DATA002A`'s hardcoded BCTC viewer only | — | None (never persisted as entities) | — | — | — | — | **MISSING as a queryable entity** — exists only as display-time literals | `DATA002A` | none | Every ratio formula that needs these as input currently gets them from a screen-local mock instead | — | — |
| **Financial Statement** | `PeriodFact.statements` dict (real shape) but **never populated by real import** | `(org, periodId)` | JSON file (empty in practice) | `POST /bctc/import` (real, uncalled) | — | — | `/periods` | `InsightService` | `DATA002A` (doesn't call it) | none real | Every DuPont/Z-Score/Liquidity/Covenant calc that needs it | GOV's fake export | none |
| WACC/CAPM params | Ad hoc dict via `fixtures.py` overlay | `sys`/`cfo` key | In-process overlay, non-durable | `PUT /cfo/wacc-params` | same | N/A | `GET` | `application/web/fixtures.py` | `CFO101A` | `CFO001,003,004,006A` (but don't actually read it — `CANONICAL_SOURCE_OF_TRUTH.md`) | WACC-dependent valuation | none | none |
| Covenant config | 3 independent copies (`CANONICAL_SOURCE_OF_TRUTH.md`) | varies | Mixed (overlay / stub-seed / screen-local) | varies | varies | varies | varies | split across 3 owners | `CFO102A` | `CFO002A` (doesn't read any of the 3) | Covenant display | none | `CFO_COVENANT_HEADROOM_NARROW` (fake) |
| ModelRunRecord (Econometrics) | Real dataclass | `run_id` | JSON file | `/estimate` | N/A (immutable record) | N/A | `/runs` | `EconometricsRunStore` | `FUNC002A` | `FUNC002A` | Regression results | none | none |
| Notification | `UkNotification` | `id` | In-memory, session-only | `publishNotification()` | `markNotificationRead`/`resolveNotification` | `dismissNotification` | store read | `notification-service-state.ts` | every screen | every screen | N/A | N/A | itself |

## Reading this table

Of the 17 rows requested by the review directive's own domain list (Companies, Products, Customers,
Suppliers, Invoices, Receivables, Payables, Bank transactions, Cash balances, Sales, Expenses,
Inventory, Assets, Liabilities, Equity, Financial statements, Reporting periods), **only 2 have a
real, fully-owned canonical representation** (Business/Product-adjacent master data via `SbizStore`,
and Reporting Periods via `InsightService`, though the latter's *statement content* is never
populated). **Every transaction-shaped entity (Invoices, Receivables, Payables, Bank transactions,
Sales, Expenses, Inventory) is a confirmed MISSING DOMAIN ENTITY** — not hidden behind an existing
screen, not partially implemented under a different name, genuinely absent. This table is the
direct evidentiary basis for `SYSTEM_DATA_BACKBONE_FINAL.md` §3's corrected dependency ranking.
