# PFL_FULL_CHAIN_TRACEABILITY

> Phase I — traceability map. Each link marked with evidence status. **No fabricated IDs beyond artifacts read.**

## Chain: Source → Domain

| Source ref | Domain/knowledge ref | PFL concept | Evidence |
|---|---|---|---|
| SRC-BK-01 (Elton) MVP/risk | `KB_DOMAIN_KNOWLEDGE` A1-A2, D2 | Allocation, diversification, beta/risk context | VERIFIED KB/index partial / UNVERIFIED full extraction |
| SRC-BK-02 (Palomar) optimization/risk parity | KB A3-A4, SCREEN_MAPPING PFL-002f | Portfolio optimization | VERIFIED mapping / UNVERIFIED content |
| SRC-BK-08 (Harris) microstructure/costs | KB D3 | Transaction costs/liquidity (fees, execution context) | UNVERIFIED extraction |
| SRC-BK-16 (Khononov DDD) | KB G1, PFL domain `design.md` bounded context | Portfolio aggregate, Position/Transaction entities | VERIFIED artifact read / DERIVED mapping |
| SRC-KB-01 internal KB | `screens/PFL/*/a|b|c|d/e/f/domain/design.md` | BC-14 NAV/cost basis/unrealized gain; BC-15 performance (002a); BC-6 security price ref | VERIFIED files exist/read partially |

## Chain: Domain → Entity

| Domain artifact | Entity/VO/AR | Screen(s) | Status |
|---|---|---|---|
| `PFL/001/a/domain/design.md`, `entity/design.md` | Portfolio overview/list concepts (DOMAIN_GAP noted in KB mapping historically) | PFL-001a | PARTIAL read / DOMAIN_GAP per KB |
| `PFL/002/a/domain/design.md` | `Portfolio` AR, `Position` entity, `MoneyVO`, `PositionVO`, `PerformanceMetricsVO`, `AllocationBreakdownVO`; BR-PFL002A-01..07 | PFL-002a | VERIFIED read (header/sections) |
| `PFL/002/c/domain/design.md` | `Position` entity, `PositionVO`, `PositionSummaryVO`; BR-PFL002C-01..08; avg cost VWAP BUY lots | PFL-002c, 002e context | VERIFIED read |
| `PFL/002/d/domain/design.md` | `Transaction` entity/VO, `TransactionFilterVO`, `TransactionType`; BR-PFL002D-01..09; realized gain SELL | PFL-002d, 002f context | VERIFIED read |
| `PFL/002/b/domain/entity` | Portfolio create/edit fields | PFL-002b | PARTIAL (inventory) |
| `PFL/002/e,f/domain/entity` | Position/Transaction detail | PFL-002e/f | PARTIAL |

## Chain: Entity → Data

| Entity/VO | Field (sample, from SPEC/domain/prototype) | Type/unit/currency | Nullable/validation (evidence) | Data source | Status |
|---|---|---|---|---|---|
| Portfolio (002a) | `portfolioId`, `name`, `currency`, `totalValue` (NAV), `totalGainLoss`, `cashBalance` | UUID/Text/Enum/Money | BB/validation in SPEC §5; full nullability not re-audited | MOCK VM / API domain gap | PARTIAL/MOCK |
| Position (002c, BC-14) | `quantity`, `averageCost`, `costBasis`, `currentPrice`, `marketValue`, `unrealizedGain`, `unrealizedGainPct` | number/money/% VND | BR-PFL002C-01..06; qty>=0, avg cost VWAP | MOCK `PositionService`; `currentPrice` from SEC domain per SPEC (not wired) | PARTIAL/MOCK; SEC dep UNVERIFIED |
| PositionSummaryVO | `totalMarketValue`, `totalCostBasis`, `totalUnrealizedGain`, `totalUnrealizedGainPct`, `positionCount` | money/%/int | Σ formulas in domain/SPEC | DERIVED in VM mock | MOCK/DERIVED |
| Transaction (002d) | `type`, `executedAt`, `quantity`, `executedPrice`, `executedValue`, `brokerFee`, `realizedGain`, `status` | enum/datetime/number/money | BR-PFL002D-01..08; filter range inclusive | MOCK `TransactionService` | PARTIAL/MOCK |
| Performance (002a) | `totalReturn/ytd/1y/3y CAGR/alpha/beta/sharpe/maxDrawdown/volatility/benchmark` | %/decimal | SPEC §5 refs BC-15/fn-formula; prototype uses fixture values | MOCK fixture | MOCK/FINANCIAL_REFERENCE labels in SPEC, impl not formula-traced |

## Chain: Data → Calculation

| Formula ID/ref | Meaning | Inputs | Output | Unit/currency/timing/rounding | Edge cases (from domain/SPEC) | Test cases | Status |
|---|---|---|---|---|---|---|---|
| BR-PFL002A-01 / BC-14 | NAV | Σ positions.marketValue + cashBalance | `totalValue` | Money/VND; point-in-time | Cash missing; positions empty | vitest PFL-002 tests (not all formula cases audited) | DERIVED in mock / UNVERIFIED production |
| BR-PFL002A-02, BR-PFL002C-03 | Unrealized gain | marketValue − costBasis | unrealizedGain | Money | costBasis 0 | PARTIAL (VM computes) | MOCK/DERIVED |
| BR-PFL002A-03 / BR-PFL002C-02 / ALGO-PFL002C-003 | Avg cost (VWAP BUY lots) | BUY lots qty/price | averageCost | Money/share | partial sell keeps avg cost (BR-PFL002C-05); multiple lots FIFO vs VWAP — **SPEC states VWAP** | UNVERIFIED in prototype (fixtures use fixed avgCost) | **DOMAIN/RULE RISK** if backend differs |
| BR-PFL002C-01 | Cost basis | quantity × averageCost | costBasis | Money | qty 0 | fixture | MOCK |
| BC-14 market value | Market value | quantity × currentPrice | marketValue | Money | stale price; SEC feed missing | fixture | MOCK; price provenance UNVERIFIED |
| BR-PFL002C-04 | Unrealized gain % | unrealizedGain / costBasis × 100 | pct | % | costBasis 0 → divide-by-zero guard? UNVERIFIED | fixture | PARTIAL |
| Allocation weight (002a/c spec refs) | Position weight | position.marketValue / portfolio.totalValue × 100 | % | % | total 0; Σ+cash=100% invariant UNVERIFIED | fixture | MOCK |
| BR-PFL002D-01 | Executed value | quantity × executedPrice | executedValue | Money | BUY/SELL | fixture | MOCK |
| BR-PFL002D-08 | Realized gain (SELL) | SELL proceeds − proportional cost basis | realizedGain | Money | lot method, fees/tax treatment **not fully specified in inspected snippets** | fixture | **UNVERIFIED/MOCK** |
| BR-PFL002D-09 | Date filter | executedAt in [from,to] inclusive | filtered rows | datetime | timezone/locale | VM filter logic (not line-audited) | PARTIAL |
| BC-15 performance (XIRR/CAGR/Sharpe/Alpha/Beta/MaxDD/Vol) | Performance metrics | returns series, benchmark, Rf | metrics | %/ratio | series length, missing benchmark, annualization | fixtures only | **MOCK** (explicit in 002a labels) |

## Chain: Calculation → Analytics

| Analytics/KPI | Source calc/entity | Screen | Status |
|---|---|---|---|
| Total NAV, Gain/Loss, return, position count | Portfolio/Position aggregates | PFL-002a Z-SUB, PFL-002c KPI strip | MOCK/DERIVED |
| Allocation target vs actual, drift, rebalance suggestion | Allocation/drift rules (002a SPEC refs ANL-002) | PFL-002a allocation tab | MOCK; ANL-002 consumes portfolioId but gap noted in SPEC |
| Transaction totals/realized gain KPI strip | Transaction aggregation | PFL-002d | MOCK/DERIVED |
| Performance chart vs benchmark, alpha/beta/sharpe/etc. | BC-15 metrics | PFL-002a overview/performance | MOCK |

## Chain: Analytics → Screen SPEC

| SPEC | Key requirement | Implementation ref | Status |
|---|---|---|---|
| `PFL/002/a/SPEC.md` | FB-02 master-detail/dashboard hybrid; tabs overview/allocation/performance inline; positions/transactions child pages PFL-002c/d via nav | `views/pfl/002/a/index.vue` embeds `Pfl002c`/`Pfl002d` inline (`isNavTab` false) | **MISMATCH** (SPEC child navigation vs impl embed) |
| `PFL/002/a/SPEC.md` | `portfolioId` required; NOT_FOUND state for invalid ID | No explicit NOT_FOUND UI branch found in template | **GAP/FAIL** vs test expectation |
| `PFL/002/c/SPEC.md` | BC-14 columns, summary, add/edit/delete/filter/sort, deep-link `/portfolios/:id/positions` | Router uses `/view/pfl/002/c?portfolioId=`; view implements table/modals/filters | **Route/deeplink contract mismatch** (legacy path in SPEC) |
| `PFL/002/d/SPEC.md` | Filter/export/transaction columns/realized gain; deep-link `/portfolios/:id/transactions` | Router `/view/pfl/002/d`; filters/detail/export present (mock) | **Route mismatch**; export/realized gain MOCK |
| `PFL/002/b/e/f` SPECs | Modal/create-edit, position detail, transaction detail | Implementations/tests exist partially | PARTIAL |

## Chain: Screen SPEC → UI

| UI file | SPEC mapping | Notes |
|---|---|---|
| `views/pfl/002/a/index.vue` | §4 zones/tabs/actions, §6 actions, §9 state concepts | Delete modal reset fixed earlier; TS unused vars fixed; embeds children instead of navigating to 002c/d |
| `views/pfl/002/c/index.vue` | §4 Z-CMD/Z-AUX/Z-WORK, §6 actions, §10 §36A traceability in SPEC | `embedded` prop; back hidden in embedded; add/edit/delete modals; FinoraTable columns; provenance badges |
| `views/pfl/002/d/index.vue` | §4 filter/table, §6 export/filter/clear | `embedded` prop; detail panel; KPI strip; toast; provenance notice |
| `views/pfl/002/*/*.style.css` | SDL/design tokens intent | Scoped; tokens; embedded adjustments; no visual regression proof |

## Chain: UI → Interaction

| Interaction | Expected (SPEC/domain) | Actual (code) | Evidence |
|---|---|---|---|
| Click Positions/Transactions tab in 002a | Navigate to child PFL-002c/d with portfolioId | Sets `activeTab` and renders embedded components | **Mismatch vs SPEC §4.2/§4.3/§4.5** |
| Open 002c/002d standalone routes | Independent screen, back to parent | Route works; uses `ScreenTemplate`; back calls `goBack()` | PARTIAL |
| Add/Edit/Delete position | UC-PFL-006/007/008 intent; modal/local state in prototype | Modals + local array mutation + toast | MOCK |
| Filter/sort positions | UC/filter | Computed filter/sort in VM | VERIFIED code |
| Filter transactions, clear, export | UC-PFL002D-001/002 | Filter applied; export mocked | MOCK/PARTIAL |
| Delete portfolio in 002a | Confirm then soft delete/deactivate and return | Confirm modal + `confirmDeletePortfolio` then `goBack()` | MOCK/local (test covers) |
| Invalid portfolioId | NOT_FOUND state (SPEC/test expectation) | No explicit UI state | **FAIL** |

## Chain: Interaction → Test

| Test | Covers | Result (this pass) |
|---|---|---|
| `pfl001.test.ts`, `pfl001.component.test.ts` | PFL-001 VM/component | PASSED (vitest glob) |
| `pfl002.test.ts` | PFL-002 VM | PASSED |
| `pfl002a.component.test.ts` | 002a render, not-found, tab inline behavior, rebalance, edit modal, delete, back | **1 FAILED / others passed** |
| `pfl002e.test.ts/component` | Position detail | PASSED |
| `pfl002f.test.ts/component` | Transaction detail | PASSED |
| PFL-002b/c/d | — | **No component/VM tests found** | NOT APPLICABLE/PARTIAL |
| TypeScript | compile | PFL-002 clean; PFL-003/004 errors | PARTIAL/FAIL domain-wide |

## PFL-002a/c/d ID crosswalk (quick ref)
| Spec/Registry ID | Prototype route | Vue file | VM | CSS | Tests |
|---|---|---|---|---|---|
| PFL-002a | `/view/pfl/002/a` | `views/pfl/002/a/index.vue` | `pfl002.vm.ts` | `pfl002.style.css` | `pfl002*.test.ts` |
| PFL-002b (modal) | `/view/pfl/002/b` | `views/pfl/002/b/index.vue` | `pfl002b.vm.ts` | `pfl002b.style.css` | — |
| PFL-002c | `/view/pfl/002/c` | `views/pfl/002/c/index.vue` | `pfl002c.vm.ts` | `pfl002c.style.css` | — |
| PFL-002d | `/view/pfl/002/d` | `views/pfl/002/d/index.vue` | `pfl002d.vm.ts` | `pfl002d.style.css` | — |
