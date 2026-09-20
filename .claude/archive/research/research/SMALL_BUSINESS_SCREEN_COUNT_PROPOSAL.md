# Small Business Module — Screen Count Proposal (re-research pass)

**Status: RESEARCH — proposal only, no code changed by this doc.** Answers the question the user
asked directly: does the existing 37-screen plan (`SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`) match
how many screens a UK module is actually supposed to have, and if not, what's the right number?

**Short answer: no, 37 is roughly 35–45% more than UK's own established density supports. A
right-sized plan is ~24 screens**, arrived at mostly by executing merges the spec document's own
research pass already identified and flagged — it just didn't act on them, because an earlier
brief listed 37 distinct IDs and the spec's mandate was to map every one of those IDs, not to
right-size the count.

## 1. What "UK's design philosophy" actually says about screen count

There is no doc in this repo titled "how many screens per module" — but the philosophy is directly
observable in two places, and both point the same direction.

**LAW.md's own desk shape** (`.claude/LAW.md:18`, MUST): *"Desk: Criteria B1 → (nếu có) hàng card
→ content (KPI/B2, MD, table‖chart) → `#actions`."* A screen ("desk") is defined as a container
that bundles a criteria/filter row, optional KPI cards, and one or more table‖chart content panes
— i.e. **a screen answers one business question with everything needed to answer it**, not one
database table or one derived-value display. Nothing in LAW.md, `fn-uk-constitution.md`, or the
master prompt says "one table = one screen"; several MUST rules (table‖chart always paired, tabs
for related analysis views, KPI cards row) exist precisely so that *related* content stays on one
screen instead of being split across pages.

**Every shipped module's real screen count**, pulled directly from the registry
(`programs.json`, 61 real screens total, 2026-09-02):

| Module | Screens | What each screen actually is |
|---|---|---|
| `apar` | 4 | AR desk, AP desk, Inventory&CCC desk, Customer credit-limit params — **AR and AP each bundle partner master data + aging table + DSO/DPO KPI + credit-limit notification in ONE screen**, not split into separate master-data/aging/KPI pages |
| `cbm` | 8 | Hub + Pilot(P&L/CF/BS/Valuation) + Demand&Revenue + Opex + Capital&WC + Valuation&Ratios + HR + Assumptions — **each screen is an entire section of a financial model**, multiple tables/KPIs per screen |
| `cf` | 7 | Dashboard, Forecast, B03 statement, FX hedging, +3 params |
| `cfo` | 15 | Dupont/ROE, Z-Score, Investment appraisal, Strategy command room, Bank credit, M&A appraisal, Industry benchmark, Growth planning, Dividend/buyback, CAPEX, Fundraising history, +4 params — **the densest existing module, and still every screen is a distinct, substantial analytical desk**, none is a single flat CRUD table |
| `data` | 9 | Readiness matrix, 3 statement bundles, cash/bank, AP/AR open items, forecast assumptions, bulk load, +3 admin params |
| `sys` | 6 | 6 distinct settings domains (entity/BCTC regime, and 5 others), each a real settings desk |

The pattern is consistent across every module in this app, from the leanest (`apar`, 4) to the
densest (`cfo`, 15): **a screen = one cohesive business question or one settings domain**, built as
a rich desk (master data + KPI + table + chart together where they belong together), never a bare
single-purpose CRUD page for one entity type in isolation.

## 2. Where the 37-screen plan breaks that pattern

`SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md` groups 37 screens into 15 groups (A–O). Its own research
pass — reading the file closely, not just the summary table — **already flagged 6 of those 15
groups as merge candidates**, with the exact same reasoning LAW.md's desk philosophy would predict
(same underlying data/calculation, split only because an earlier, coarser brief listed separate
IDs):

> F02: *"Arguably **could be a toggle within F01** rather than a separate screen (both share the
> exact same calculation, differing only in `GROUP BY`) — flagged here as a legitimate **MERGE
> candidate**... kept as a separate screen entry in this spec because the brief explicitly lists F01
> and F02 as distinct screen IDs."* (line 899)

> H02: *"Arguably **could be a tab within H01** (both share the same Q-range input and underlying
> MC/MR series) — flagged as a legitimate MERGE candidate..."* (line 1116)

> I02: *"could plausibly be a tab within I01... same MERGE-flagged caveat pattern..."* (line 1205)

> J02: *"could plausibly merge into J01 as a second tab... kept separate per the brief's distinct
> IDs."* (line 1297)

> L02: *"could plausibly be a mode toggle within L01 (single- vs. multi-factor sweep), flagged as a
> MERGE candidate..."* (line 1471)

> N01: *"could plausibly be a section within L02 rather than a standalone screen, flagged as a MERGE
> candidate consistent with other tightly-coupled pairs in this spec, kept separate per the brief's
> distinct IDs."* (line 1708)

That's already 6 screens the spec's own analysis says shouldn't exist as separate pages. This
proposal adds a few more the spec didn't flag (because it wasn't asked to re-evaluate the *count*,
only to map every ID from the older brief), using the exact same test: **does this screen have its
own real input/interaction, or does it only read and re-present another screen's output?**

## 3. Group-by-group proposal

Legend: **kept** = already real/shipped, unchanged. **merge** = 2+ spec screens become 1 desk.
**cut** = removed as a standalone screen, folded into another as a panel/badge, not built at all.

| Group | Spec screens (37) | Proposal | Rationale |
|---|---|---|---|
| A — Business Settings | A01 Business Profile, A02 Unit/Category, A03 Product Master (real, `SBIZ001A`), A04 Material Master, A05 Supplier/Channel — **5** | **3**: (1) Business Profile + Unit/Category settings — pure low-churn reference data, same shape as `sys/*`'s single-settings-desk convention; (2) Product Master (`SBIZ001A`, unchanged); (3) Material Master + Supplier/Channel — adjacent catalog-type master data, same "multi-grid desk" shape already used by `apar/001/a` | Five settings screens for master data alone is more than `cfo`'s entire 4-screen "Tham số CFO" param group, which covers a much larger suite. This session's own Group A build (shipped this same session) already felt this thinness — see §5. |
| B — Recipe/BOM | B01 Recipe Entry, B02 Cost Rollup — **2** | **1**: Recipe (BOM) entry grid + cost-rollup summary panel, same desk | B02 spec: *"no direct input fields of its own"* (line 516) — purely reads B01+A04. Same shape as the 6 spec-flagged pairs, just not flagged there because the spec's own pass didn't re-open Group B's count. |
| C — Cost | C01 Fixed-Cost entry, C02 Variable-Cost entry, C03 Cost Structure Summary — **3** | **2**: (1) Fixed+Variable cost line-item entry (two grids, one desk — same shape as the Group A material+supplier merge); (2) Cost Structure Summary stays separate — it's a genuine TC(Q) sweep-and-chart screen, not just a read of C01/C02, and the spec explicitly justifies it as needing "either N separate calls or a new range-eval capability" (line 660), a materially different interaction than plain entry | C03 is NOT proposed for merging — it's the one case in this group with real independent shape (a curve, not a re-presentation). |
| D — Sales/Production Input | D01 Sales entry, D02 Production entry — **2** | **2, unchanged** | Spec: *"no split occurred here, the old table already had this exact grain"* (line 667-668) — genuinely distinct transactional domains, matches `data/003` vs `data/004` staying separate for the same reason. |
| E — Product Economics | E01 Unit Economics (CM/CMR), E02 Product Cost Dashboard (AFC/AVC/ATC) — **2** | **2, unchanged** | Not spec-flagged for merge. E01 is a point calculation at a given price/VC; E02 is a curve swept across a quantity range — different enough interaction shape to justify separate screens, same reasoning the spec itself used to keep K01/K02 separate (see below). |
| F — P&L | F01 Business P&L, F02 P&L by Product/Channel — **2** | **1**: one P&L screen with a breakdown-dimension selector (Total / by Product / by Channel) | Spec-flagged merge candidate, quoted above. |
| G — Break-Even | G01 Break-Even (real, `SBIZ009A`), G02 Break-Even Detail — **2** | **1, already true today** | Already merged in the real, shipped screen — a prior session's Day-9 slice added current-quantity/margin-of-safety/status directly into `SBIZ009A` and the checkpoint doc explicitly records *"Do not build SBIZ018A / a separate G02 screen."* Listed here only so the total below is honest about what's already resolved. |
| H — Marginal Analysis | H01 MC/MR, H02 Marginal Profit & Q* — **2** | **1**: one desk, MC/MR curve + marginal-profit/Q* panel together | Spec-flagged merge candidate, quoted above. |
| I — Price Analysis | I01 Price-Point, I02 Price Scenario Comparison — **2** | **1**: one desk, price-point analysis with a "compare multiple prices" table mode | Spec-flagged merge candidate, quoted above. |
| J — Demand | J01 Demand Curve/Elasticity, J02 Demand Sensitivity — **2** | **1** | Spec-flagged merge candidate, quoted above. |
| K — Scenario | K01 Scenario Builder, K02 Scenario Comparison — **2** | **2, unchanged** | Spec explicitly does NOT flag this pair, with a real reason: *"K01's builder is a form-heavy single-scenario flow and K02's comparison is a table-heavy multi-scenario flow — different enough interaction shapes to justify separate screens"* (line 1385-1387). This proposal defers to that reasoning. |
| L — Sensitivity/Stress | L01 Sensitivity, L02 Stress Test — **2** | **1**: one desk, single-factor sweep and multi-factor stress as two modes/tabs | Spec-flagged merge candidate, quoted above. |
| M — Optimization | M01 Profit Max, M02 Cost Min, M03 Resource/Mix Allocation, M04 Optimization Model Registry — **4** | **3**: M01/M02/M03 kept separate (three genuinely distinct decision problems with different decision variables and constraints — matches `cfo`'s convention of one screen per distinct analytical question); **M04 cut entirely** | M04 is explicitly a read-only, no-input, no-calculation status page: *"a diagnostic/reference screen, not part of the main task flow"* (line 1653). Its own spec text mirrors the econometrics `MODEL_REGISTRY` pattern, whose own instruction is *"the UI must read this field... never hard-code availability"* — that's a status **badge** requirement, not a page requirement. Fold it as a small `ENABLED`/`CONDITIONALLY_ENABLED`/`REGISTRY_ONLY` badge at the top of M01/M02/M03 (and referenced from N, below), the same kind of inline disclosure already used fleet-wide for provenance notes. |
| N — Risk/Decision | N01 Risk Flag Summary, N02 Decision Synthesis — **2** | **1**: one "Quyết định & Rủi ro" desk — risk-flags panel + ranked-recommendation panel together | Spec-flagged merge candidate (N01, quoted above); N02 itself explicitly synthesizes N01's output (*"Aggregate K02, M04, and N01... into one ranked recommendation"*, line 1721) — same relationship as every other flagged pair. Matches `cfo/004/a` ("Buồng Chỉ huy Chiến lược") — a single command-room desk combining multiple signal types, the closest real precedent this repo has for exactly this kind of screen. |
| O — Time Series | O01 Trend, O02 Seasonality, O03 Forecast — **3** | **2** (low-confidence — whole group is deferred): Trend + Seasonality as one desk (matches `cf/002/a`'s own precedent of combining historical trend and forecast in one screen); Forecast kept separate as a methodology-heavy screen once real transactional history exists | Per the master prompt's own Phase I gating and the mapping doc's `NOT_APPLICABLE for Phase 0` note — this whole group shouldn't be built until Sales/Production entry (D) has accumulated real history, so this count is a placeholder to revisit then, not a near-term commitment. |

**Total: 37 → 24 screens** (a 35% reduction — 13 screens fewer). Breakdown: 6 merges the spec
already self-flagged (F, H, I, J, L, N: −6), 4 additional merges this proposal adds using the same
test (A: −2, B: −1, C: −1), 1 cut (M04: −1), 1 already-resolved-in-practice (G: −1, no further
action needed), 2 groups explicitly left unchanged because the spec's own reasoning (D, K) or this
proposal's reasoning (E) found genuine shape differences that justify separate screens.

## 4. Where 24 lands relative to the rest of the app

24 is denser than every existing module except `cfo` (15) — reasonable, because small-business
microeconomics genuinely spans more distinct concerns than any single existing module: `cfo` reads
its financial statements from `data`/`gov` and never needs its own input-capture screens, while
`sbiz` has to own Settings **and** Input Data **and** Display **and** Calculation **and**
Scenario **and** Optimization **and** Risk/Decision (per the master prompt's own phase list) inside
one module — no other module in this app covers that many phases end-to-end. 24 is roughly 1.6×
`cfo`'s count, which is a defensible ratio for that broader scope; 37 would have made `sbiz` alone
larger than `cfo`+`cbm`+`cf` combined (15+8+7=30), which has no precedent anywhere in this codebase.

## 5. Reconciliation with what's already shipped

Six SBIZ screens are real today: `SBIZ001A` (A03 Product Master, pre-existing), `SBIZ009A` (G01
Break-Even, pre-existing, already includes G02's content per §3 above), and four screens shipped
**this session** for Group A Settings: `SBIZ002A` (Business Profile), `SBIZ003A` (Unit/Category),
`SBIZ004A` (Material Master), `SBIZ005A` (Supplier/Channel) — a 1:1 mapping of the spec's original
5-screen Group A minus A03.

Under this proposal, Group A should be 3 screens, not 4-and-growing-to-5. This is a real,
honest gap between what was just built and what this re-research concludes — flagged here rather
than silently re-implemented, since the shipped screens are working, tested, and live-verified
today; consolidating them is a **fast-follow refactor, not an urgent fix**. Concretely, when that
refactor happens: merge `SBIZ003A`'s content into `SBIZ002A` (Business Profile + Unit/Category on
one desk), merge `SBIZ005A`'s content into `SBIZ004A` (Material + Supplier/Channel on one desk),
retire the `SBIZ003A`/`SBIZ005A` program IDs and redirect their nav entries, keep the backend
(`SbizStore`) exactly as-is — the store already models these as independent collections
(`business`, `units`, `categories`, `materials`, `suppliers`, `channels`), so consolidating the
**screens** that read/write them requires zero backend change, only merging two pairs of Vue
screens into two.

## 6. Recommendation

1. Treat this proposal's 24-screen count (not the original 37) as the target for Phase B onward.
2. Don't re-litigate D, E, K, or G — the existing spec/checkpoint already reasoned those correctly.
3. Before building each of B/C/F/H/I/J/L/M/N, use the merged shape described in §3 directly — don't
   build the spec's original split-screen version first and merge later.
4. Fast-follow: consolidate the 4 shipped Group A screens into 3 (§5) at a convenient point — not
   urgent, current screens work correctly (verified via MCP/browser this session).
5. Leave Group O's exact count as a placeholder — decide for real once Group D has accumulated
   enough real transactional history to need a time-series view at all.
