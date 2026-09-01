# Small-Business Microeconomics — Optimization Model (Phase 0)

**Status: RESEARCH — NO CODE.** Covers profit maximization, cost minimization, and resource/
product-mix allocation for a small business, against what optimization capability actually exists in
this repo's Python backend today.

## What's actually installed — verified against real dependency files, not assumed

Repo-wide grep of every `*.txt`/`*.toml`/`*.py` file for `pulp|ortools|or-tools|cvxpy` returned **zero
matches** outside worktree duplicates of files already covered. The only optimization-adjacent
dependency anywhere is `scipy>=1.11`, declared in `uk.fn/fn.ctx/requirements-formula.txt:6` and
`uk.fn/fn.ctx/pyproject.toml` (dependencies list). It is explicitly **not** allowed in `uk.core`:
`.claude/fn-be-python-ddd.md:21` — *"CẤM numpy/pandas/scipy trong `uk.core` common source"* — and
`uk.core/requirements.txt:12` carries the corroborating comment *"Formula scientific stack lives in
uk.fn/fn.ctx... not uk.core common"*. **No `PuLP`, `python-mip`, `or-tools`, `cvxpy`, `Pyomo`, or any
dedicated LP/MILP library is installed anywhere in this repo.**

`scipy.optimize` is, however, **already used live in this exact codebase**, twice:

1. `uk.fn/fn.ctx/func/dom/formula/native/optimize_frontier.py:1,7` — `"""Mean-variance frontier
   helpers — scipy.optimize (#431–438 path)."""` / `from scipy.optimize import minimize` — backing
   the portfolio efficient-frontier formulas (`FormulaCatalog` band 431-438,
   `EFFICIENT_FRONTIER_END = 438` in `formula_catalog.py:31`). This is a **constrained continuous
   optimization** (find portfolio weights minimizing variance subject to a target-return constraint
   and weights summing to 1) — structurally the closest existing precedent to
   product-mix/resource-allocation optimization.
2. `uk.fn/fn.ctx/func/dom/econometrics/engines/nls_engine.py:14` — `from scipy.optimize import
   curve_fit` — backing `FE-M-002` (Nonlinear Least Squares) in the Model Registry
   (`model_registry.py:101-122`, `registry_status=RegistryStatus.ENABLED`). Curve-fitting, not
   allocation, but confirms `scipy.optimize` is an approved, working dependency with a registered,
   `ENABLED` model built on it — not merely installed-but-unused.

## Classifying the brief's three optimization problems

**Profit maximization** (`max π(Q) = TR(Q) − TC(Q)` over quantity `Q`, single product, no binding
constraint): **analytically solvable** — the classroom MR=MC condition. For a small business with a
*linear* demand/cost structure (constant price, constant unit variable cost — the common case for a
food-stall/shop that is a price-taker, not a price-setter with a downward-sloping demand curve), `π(Q)
= (P − VC)×Q − FC` is **linear in Q**, so profit is monotonically increasing (if `P > VC`) with no
interior maximum — the real business question becomes "what's the max Q achievable" (a
capacity/demand ceiling), not calculus. If the business *does* set price with a demand curve
`Q(P)` (e.g. more units sell at a lower price), the problem becomes a genuine one-variable nonlinear
optimization — solvable analytically for simple functional forms (linear or constant-elasticity
demand) or numerically via `scipy.optimize.minimize_scalar`/`minimize` otherwise, following the exact
pattern already proven in `optimize_frontier.py`.

**Cost minimization** (`min TC` for a fixed output target `Q`, subject to input-mix choices — e.g.
choosing between substitute materials/suppliers): for a **fixed recipe/BOM** (the realistic small-
business case — a food stall doesn't usually have continuously substitutable ingredient ratios), cost
minimization degenerates to **no optimization at all** — the recipe fixes material quantities, cost is
just Σ(qty × unit cost), and the only lever is *supplier choice per material* (a discrete min-over-
suppliers per line item, not a continuous optimization). If the business *does* have substitutable
inputs (e.g. two suppliers of the same material at different prices, or a recipe with acceptable
substitution ratios), this becomes a small **linear program** (minimize cost subject to a nutritional/
recipe-equivalence constraint) — classically solved via LP, which this repo has no dedicated library
for (see below).

**Resource/product-mix allocation** (given limited capacity/material/labor-hours, choose how much of
each product to make/sell to maximize total contribution margin): this is the **textbook linear
program** — `max Σ(CMᵢ × Qᵢ)` subject to `Σ(resource_usageᵢⱼ × Qᵢ) ≤ capacityⱼ` for each constrained
resource `j`, `Qᵢ ≥ 0`. For a small business with **1-2 binding constraints and a handful of products**
(the realistic case — a food stall might be constrained by oven-hours and one scarce ingredient
across 5-10 menu items), this is genuinely small-scale LP, not "big data" optimization.

## Does scipy cover this without adding a dependency?

**Partially, with real caveats — not a clean substitute for a dedicated LP library.**
`scipy.optimize.linprog` (part of the already-installed `scipy>=1.11`) *does* solve exactly this
class of problem (linear objective, linear inequality/equality constraints, non-negativity bounds) —
it was not found imported anywhere in this repo (only `minimize` and `curve_fit` are actually used
today, per the grep above), but it is available in the already-approved `scipy` package with **no new
dependency needed**. For small, well-conditioned LPs (few products, few constraints — the realistic
small-business scale), `linprog`'s interior-point/HiGHS backend is adequate and is what SciPy itself
recommends over building a custom simplex implementation. The caveat: `scipy.optimize.linprog` is
less ergonomic than `PuLP`/`or-tools` for expressing constraints symbolically (no natural
"variable × coefficient" modeling layer — constraints must be assembled as raw coefficient matrices),
and it has no native MILP (integer) support in the sense `PuLP`/`or-tools` do — if the business
question ever needs integer batch sizes (can't make 3.7 trays of bread) rather than continuous
relaxation + rounding, `scipy.optimize.milp` (added in SciPy 1.9+, so covered by the installed
`scipy>=1.11`) would be the fallback, still without a new dependency, but again with a rawer API than
a dedicated MILP modeler.

**Recommendation**: for Phase 0/F scoping (not executed here), use `scipy.optimize.linprog` /
`scipy.optimize.milp` for the resource-allocation and any LP-shaped cost-minimization problem, and
`scipy.optimize.minimize_scalar` (or a closed-form MR=MC solve where the functional form allows) for
single-product profit maximization — all inside `uk.fn/fn.ctx` (never `uk.core`, per the hard
constraint in §"What's actually installed" above), following the exact placement precedent of
`optimize_frontier.py`. Do **not** add `PuLP`/`or-tools`/`cvxpy` unless a concrete Phase F requirement
(e.g. large product catalogs, many simultaneous constraints, or a need for symbolic constraint
modeling) makes `linprog`'s raw-matrix API genuinely too costly to maintain — that threshold is far
above what a single small business's product mix realistically needs.

## Registering an optimization "model" honestly

Per `SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md` §10, the econometrics `MODEL_REGISTRY`
(`uk.fn/fn.ctx/func/dom/econometrics/model_registry.py:17-20, 44-66, 77-395`) is a proven, working
pattern for declaring a model's status (`ENABLED | CONDITIONALLY_ENABLED | REGISTRY_ONLY`) with a
machine-readable `ineligibility_reason_vi` when it isn't fully wired yet. A small-business
optimization module should follow this same discipline — e.g. register "single-product profit
maximization (closed-form)" as `ENABLED` from Phase F day one, but register "multi-constraint LP
product-mix" as `REGISTRY_ONLY` with reason "requires ≥2 products with recorded per-unit resource
consumption" until the domain data (§`SMALL_BUSINESS_DOMAIN_MODEL.md`) actually supports it — rather
than either hard-coding a fake result or hiding the capability until fully built.

## Explicitly out of scope for "optimization" in this module

Anything requiring stochastic optimization, probabilistic constraints, or fabricated probability
distributions is **not** optimization in this brief's sense and is explicitly excluded — see
`SMALL_BUSINESS_SCENARIO_RISK_MODEL.md`'s rule against fabricated distributions. Sensitivity/stress
testing (deterministic scenario sweeps) is a **different**, simpler capability than the optimization
work above and does not require `scipy.optimize` at all — see that document.
