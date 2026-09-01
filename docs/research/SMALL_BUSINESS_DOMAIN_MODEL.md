# Small-Business Microeconomics — Domain Model (Phase 0)

**Status: RESEARCH — NO CODE.** Maps the brief's business/product/material/recipe-BOM/cost domain
concepts against whatever equivalent already exists in this codebase. Companion to
`SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md` (full citation trail for the architecture claims
reused here).

## Method

Searched for any existing modeling of: a Business/Entity concept, a Product/SKU concept, a
Material/Ingredient concept, a Recipe/Bill-of-Materials concept, Fixed vs. Variable cost line items,
a Sales-transaction concept, and a Production/batch concept — across `uk.fn/fn.web/.../view/**`
(all domains: `cf`, `cfo`, `cbm`, `apar`, `data`, `sys`, `gov`, `func`, `form`, `home`, `demo`) and
`uk.fn/fn.ctx/{ffr,func}/dom/**`.

## Finding: no existing domain model overlaps

The only "business model" that exists today is CBM's (`view/cbm/**`), and it is **not** a
product/material/recipe cost model — it is a spreadsheet-cell replay of a **specific real-estate /
hospitality-development pilot's** Excel workbook. Evidence:

- `packages/cbm-model/src/types.ts` (94 lines, read in full) — every type is spreadsheet-shaped:
  `CbmInputCell {id, sheet, row, col, a1, name, value, periodLabel}` (lines 13-23),
  `CbmFormulaTemplate {id, sheet, row, metric, shape, representative, deps, ...}` (lines 32-48). No
  `Product`, `Material`, `Recipe`, `Business`, or `CostLine` type exists anywhere in this file or its
  siblings (`engine.ts`, `index.ts`, `parity-cli.ts` — same directory, not all opened line-by-line
  but `types.ts` is the shared type surface all of them import).
- `view/cbm/101/a/assumptions.bundle.json`'s `groupOrder` field (read via direct JSON parse) is
  `['forecast', 'pricing', 'opex', 'wc', 'capex', 'staff', 'dev', 'cosm', 'trip', 'valuation', 'cf',
  'bs', 'other', 'excluded']` — group codes for a real-estate/hospitality development project
  (capex, staff, development phases, "trip" and "cosm" likely tourism/cosmetic-clinic revenue
  lines), not a retail/food-stall cost structure. This is this codebase's own SEED_DEMO business
  case, unrelated to the brief's target domain.
- The rest of the app (`cf`, `cfo`, `apar`, `data`, `sys`, `gov`) is corporate treasury / cash-flow /
  AP-AR / financial-statement analysis — entity-level (a single reporting company), not
  product/SKU-level. No `Product`, `SKU`, `Material`, `Ingredient`, `BOM`, or `Recipe` concept was
  found in any of these domains during this pass.

**Conclusion: the brief's domain model is genuinely new to this codebase.** Nothing here should be
"extended" for the entity layer itself — only the *patterns* for how to build it (screen triad,
Formula Registry, bundle-JSON-as-data-source, `AssumptionStatus`-style provenance tagging) are
reusable, and those are cataloged in the architecture doc.

## Proposed domain model (net-new), with pattern provenance noted

| Concept | Fields (indicative, not final) | Nearest existing pattern to build on |
|---|---|---|
| **Business** | id, name, type (food-stall/shop/service), currency, opened-date | No entity precedent exists; would be a new top-level settings screen, shaped like `cbm/101/a`'s assumptions-bundle pattern (`assumptions.bundle.json`'s `{schemaVersion, groupOrder, groupLabels, assumptions[]}` shape, `cbm101.a.vm.ts:41-47`) but for business identity/currency/unit settings rather than model assumptions. |
| **Product** | id, businessId, name, unit (per item/kg/bowl), sellingPrice, active | No precedent. Grid-based master data, per `.claude/fn-uk-constitution.md:15` R8 ("business lists = `nts-grid*`"). |
| **Material** | id, businessId, name, unit, unitCost, source (SEED_DEMO/USER_OBSERVED — see `SMALL_BUSINESS_DATA_PROVENANCE.md`) | No precedent. Same grid-based pattern as Product. |
| **Recipe / BOM** | productId, [{materialId, qtyPerUnit}] | No precedent; closest structural analog is `CbmPilotEngine`'s dependency-graph shape (`cbm-pilot-engine.ts:283-472` — a DAG of cells feeding a computed value) which is the right *shape* for "product cost = Σ(material qty × material unit cost)" but would need to be authored as a genuinely new, small, non-Excel-replay calc, not reuse of `CbmPilotEngine` itself (see architecture doc §11 reusability assessment). |
| **Fixed Cost** | id, businessId, label, monthlyAmount, category | No precedent as a line-item entity; conceptually maps to `FormulaCatalog`'s existing `FC` input parameter used by `#137 breakEvenQuantity(fixedCost, price, variableCost)` (`uk.fn/fn.ctx/func/dom/formula/core/additional_corporate_finance_formulas.py:107-108`) — the *formula* already exists and already expects exactly this input; only the *entry screen* for it is new. |
| **Variable Cost** | id, productId or businessId, label, perUnitAmount | Same as above — feeds the existing `variableCost` parameter of `#137`/`#139`/`#396` (see Formula Model doc). |
| **Sales (transactional)** | id, productId, qty, price, date, channel | No precedent transactional-entry screen exists in this exact shape anywhere searched this pass; nearest pattern is a grid-based data-entry screen, if one exists in `apar`/`cf` (see Screen Mapping doc — flagged there for the delegated agent's findings on real transactional-entry examples). |
| **Production (batch)** | id, productId, qty, date, materialsConsumed | No precedent. |

## Provenance tagging on every entity

Every domain entity above should carry a provenance tag from day one, following the *real* precedent
already proven to work in this codebase — `AssumptionStatus = 'live' | 'frozen' | 'excluded'`
(`view/cbm/101/a/cbm101.a.vm.ts:23`) plus its free-text `sourceNote` field (`cbm101.a.vm.ts:62-63`).
The brief's richer taxonomy (`USER_OBSERVED/SEED_DEMO/DERIVED/ESTIMATED/FORECAST/SCENARIO/
ASSUMPTION/CONTRACTUAL`) does not exist anywhere in this codebase today (architecture doc §17) and
would need to be introduced net-new for this module — see `SMALL_BUSINESS_DATA_PROVENANCE.md` for
the full mapping and a proposed minimal-viable version of the taxonomy for Phase 0/A.

## Relationship to the Formula layer

The domain entities above are exactly the *inputs* the existing `FormulaCatalog` formulas already
expect as parameters (`fixedCost`, `price`, `variableCost`, `contributionMarginRatio` — see
`SMALL_BUSINESS_FORMULA_MODEL.md`). This is a materially favorable finding: the **calculation** side
of unit economics/break-even is largely already-registered math waiting for a UI; the **gap** is
entirely on the domain/data-entry side (Business/Product/Material/Recipe/Sales/Production entities
and their screens), not the math.
