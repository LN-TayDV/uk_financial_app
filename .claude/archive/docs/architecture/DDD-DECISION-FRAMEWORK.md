# DDD DECISION FRAMEWORK
**Central DDD Tactical Decision Authority**

This is the **single source of truth for HOW TO DECIDE** DDD tactical modeling questions.
All skills (investment-architecture, uk-business, uk-code-domain, uk-design) must reference this file for DDD decisions.
No skill may redefine rules already defined here.

> **Usage**: Given a business concept, start at R-101 and work downward.
> Stop when your question is answered.
> Do not skip nodes.

---

## R-101 — SUBDOMAIN TYPE

**QUESTION**
What type of subdomain is this business capability?

**INPUT**
Business capability description, competitive landscape, complexity assessment.

**DECISION RULE**
| Ask | Core | Generic | Supporting |
|---|---|---|---|
| Competitive advantage? | YES | No | No |
| Complexity? | High | High | Low (CRUD/ETL) |
| Volatility? | High | Low | Low |
| Solution exists? | No | Yes | No |
| Implementation | In-house | Buy/adopt | In-house/outsource |

**IF YES (Core)**
→ Requires Domain Model or Event-Sourced Domain Model. High engineering investment. Own the model.

**IF YES (Generic)**
→ Buy/adopt existing solution. Do not build in-house unless strategic shift.

**IF YES (Supporting)**
→ Simple implementation. Transaction Script or Active Record sufficient. Do not over-engineer.

**OUTPUT**
Subdomain classification: Core / Generic / Supporting

**COMMON MISTAKE**
* Assuming competitive advantage must be technical (can be design, talent, process).
* Treating Supporting as Core and over-engineering CRUD.
* Building Generic in-house when battle-tested solutions exist.

**EXAMPLE**
Portfolio optimization → Core (algorithms, competitive)
Market data ingestion → Generic (external providers exist)
Security master data → Supporting (CRUD, stable)

---

## R-102 — BOUNDED CONTEXT

**QUESTION**
Should this capability be in its own bounded context?

**INPUT**
Ubiquitous language conflicts, team boundaries, deployment requirements, consistency needs.

**DECISION RULE**
Create a new bounded context when:
1. **Language conflict**: Same term has different meanings (e.g., "Position" in Trading vs Risk).
2. **Team autonomy**: Different team owns lifecycle and evolution.
3. **Independent deployment**: Different release cadence, scaling, or infrastructure.
4. **Consistency boundary**: Different invariants that must not be coupled.

Start WIDE for Core subdomains. Decompose later.

**IF YES**
→ Define explicit context boundary. Ownership = ONE team. Define integration pattern (R-106).

**IF NO**
→ Keep in current context. Use modules/namespaces for logical separation.

**OUTPUT**
Bounded context name, boundary description, owning team, integration pattern.

**COMMON MISTAKE**
* Splitting coherent functionality into multiple contexts (causes simultaneous deployment).
* Not splitting when language conflicts exist (leads to ambiguous model).
* Confusing subdomains (discovered) with bounded contexts (designed).

**EXAMPLE**
Portfolio (Core) → Portfolio BC
Market Data (Generic) → Market Data BC (external provider integration)
Tax (Core) → Tax BC (different invariants, regulatory boundary)

---

## R-103 — ENTITY vs VALUE OBJECT

**QUESTION**
Is this business concept an Entity or a Value Object?

**INPUT**
Business concept description, identity needs, lifecycle, business rules, relationships.

**DECISION RULE**
Evaluate ALL five criteria:

| Criterion | Entity | Value Object |
|---|---|---|
| **1. Identity** | Has unique business identity (not just DB ID) | Identified solely by its values |
| **2. Lifecycle** | Has distinct lifecycle (create → states → end) | No independent lifecycle |
| **3. Responsibility** | Owns business rules/invariants | No business rules of its own |
| **4. Business Rules** | Enforces invariants | Immutable; validation only in constructor |
| **5. Relationships** | Other objects reference it by ID | Embedded in parent; no external references |

**IF ≥3 criteria = Entity**
→ Entity. Define ID, lifecycle, invariants, aggregate membership.

**IF ≤2 criteria = Entity**
→ Value Object. Immutable. Validation in constructor. No ID.

**OUTPUT**
Classification: Entity / Value Object + rationale per criterion.

**COMMON MISTAKE**
* Adding redundant ID to VO (ColorId, MoneyId) — opens bugs.
* Treating concepts with lifecycle as VO (e.g., TaxLot has FIFO/LIFO lifecycle = Entity).
* Treating immutable calculated values as Entity (XIRR, VaR = Calculation Result, not Entity).

**EXAMPLE**
Portfolio → Entity (identity, lifecycle, invariants, relationships)
Holding → Entity (identity, lifecycle, references Security)
Money → VO (identified by amount+currency, no lifecycle)
Quantity → VO (identified by amount+unit)
TaxLot → Entity (identity, FIFO/LIFO lifecycle, tax rules)
CostBasis → VO/Calculation (derived from TaxLots, no identity)
XIRR → Calculation Result (R-110)

---

## R-104 — AGGREGATE BOUNDARY

**QUESTION**
What belongs inside this aggregate's consistency boundary?

**INPUT**
Business invariants, entities, value objects, consistency requirements.

**DECISION RULE**
1. **List invariants**: What business rules must ALWAYS hold?
2. **Group data**: Which entities/values are REQUIRED to enforce those invariants together?
3. **Select root**: Single aggregate root entity — all external access through root.
4. **Minimize**: Include ONLY what must be strongly consistent.
5. **External refs**: Other aggregates referenced ONLY by ID.
6. **Validate**: "Need to modify multiple aggregates in one transaction?" → WRONG boundary.

**IF invariant spans current aggregate + another**
→ Redesign. Either merge into one aggregate, or make consistency eventual.

**OUTPUT**
Aggregate name, root entity, child entities/value objects, invariants protected, external references (by ID).

**COMMON MISTAKE**
* Making aggregates too large ("Entity + all child tables").
* Bidirectional relationships between aggregates.
* Putting eventually-consistent data inside aggregate (performance, read models).
* Assuming one screen = one aggregate (screens combine projections).

**EXAMPLE**
Portfolio Aggregate:
- Root: Portfolio
- Children: Holding[], CashBalance (VO)
- Invariants: Total value = sum(holdings) + cash; Allocation limits; Risk limits
- External refs: Account (by ID), Benchmark (by ID)
- NOT inside: Performance, Risk, Valuation (derived, eventually consistent)

---

## R-105 — DOMAIN SERVICE

**QUESTION**
Does this logic belong in a Domain Service?

**INPUT**
Business behavior description, involved aggregates/entities, statefulness, external dependencies.

**DECISION RULE**
Evaluate in order:

1. **Belongs to ONE aggregate?**
   → Put in Aggregate (as command method). NOT a Domain Service.

2. **Pure calculation on domain concepts?**
   → Calculation Component (stateless function). NOT a Domain Service.

3. **Multi-aggregate coordination?**
   → Domain Service. Stateless. Reads from multiple aggregates. Does NOT modify multiple aggregates in one transaction.

4. **External system orchestration?**
   → Domain Service (if domain logic) OR Application Service (if use case orchestration).

5. **Use case orchestration (load → execute → persist → emit)?**
   → Application Service. NOT Domain Service.

**IF multi-aggregate domain logic + stateless + no external I/O**
→ Domain Service.

**OUTPUT**
Service name, input/output, involved aggregates, side effects (none for Domain Service), rationale.

**COMMON MISTAKE**
* Using Domain Service to bypass "one aggregate per transaction" rule.
* Putting aggregate logic in Domain Service (anemic aggregate).
* Confusing Domain Service with Application Service (orchestration vs pure domain logic).
* Making Domain Service stateful.

**EXAMPLE**
XIRR Calculator → Calculation Component (pure function: CashFlow[] → XIRR)
Portfolio Rebalancing → Domain Service (reads Holdings, Prices, TargetAllocation → computes trades)
Tax Optimization → Domain Service (reads TaxLots, Transactions, TaxRules → computes optimal lots)
Execute Rebalance → Application Service (loads Portfolio, calls Domain Service, persists, emits events)

---

## R-106 — DOMAIN EVENT

**QUESTION**
Should this state change emit a domain event?

**INPUT**
Aggregate state change, business significance, downstream consumers.

**DECISION RULE**
Emit domain event when:
1. **Past tense**: Something HAPPENED (PortfolioCreated, OrderExecuted, TaxLotAcquired).
2. **Part of aggregate public interface**: Published by aggregate, not infrastructure.
3. **Business significance**: Other parts of domain need to react.
4. **Not every CRUD update**: Not "PortfolioUpdated" for every field change.

**Event types (choose one):**
- **Private Event**: Internal to bounded context. Not exposed.
- **Public Event**: Published language for integration (via Open-Host Service).
- **Event Notification**: Minimal payload, consumer queries for details.
- **ECST**: Full state transfer, consumer maintains local cache.

**OUTPUT**
Event name (past tense), payload, event type (private/public/notification/ECST), consumers.

**COMMON MISTAKE**
* Publishing events BEFORE database commit (use Outbox pattern).
* Exposing private events to other bounded contexts.
* Creating events for every setter ("PropertyChanged").
* Past tense missing ("CreatePortfolio" → should be "PortfolioCreated").

**EXAMPLE**
PortfolioCreated (private) — internal projections update
OrderExecuted (public) — downstream Risk, Performance, Tax consume
TaxLotAcquired (private) — Tax BC internal

---

## R-107 — TRANSACTION

**QUESTION**
Is this business action a Transaction (distinct from Entity)?

**INPUT**
Business action description, lifecycle states, compensation needs.

**DECISION RULE**
Classify as Transaction when:
1. Represents a **business action** with distinct lifecycle (Draft → Submitted → Executed → Settled).
2. Has **state machine** with valid transitions and terminal states.
3. May require **compensation** (cancel, reverse, adjust).
4. Is NOT merely an Entity state change.

**IF business action with lifecycle + compensation**
→ Transaction (can be persisted as Entity but semantics = Transaction).

**OUTPUT**
Transaction name, lifecycle states, valid transitions, terminal states, compensation rules.

**COMMON MISTAKE**
* Creating `status VARCHAR` without defining valid states/transitions.
* Treating every Entity update as a Transaction.
* Not modeling compensation (what happens on cancel?).

**EXAMPLE**
Order: Draft → Submitted → Accepted → Executed (terminal) | Cancelled (terminal)
Deposit: Initiated → Processing → Completed | Failed | Reversed
TaxLotDisposal: Identified → Matched → Disposed | Adjusted

---

## R-108 — POLICY

**QUESTION**
Should this event→command automation be a Policy?

**INPUT**
Domain event, triggered command, conditions, automation scope.

**DECISION RULE**
Create Policy when:
1. **Event triggers command automatically** (no human decision).
2. **Business rule**: "When X happens, always do Y."
3. **Stateless**: No internal state tracking (if stateful → Process Manager).
4. **Part of domain**: Not infrastructure (e.g., not "send email").

**IF conditional automation with state**
→ Process Manager (event-sourced aggregate tracking received events + issued commands).

**OUTPUT**
Policy name, triggering event, condition, emitted command, rationale.

**COMMON MISTAKE**
* Putting policy logic in Application Service (hidden coupling).
* Making Policy stateful (that's a Process Manager).
* Not documenting policy in ubiquitous language.

**EXAMPLE**
When PortfolioRebalanced → Trigger RiskRecalculation (if risk changed > threshold)
When DividendReceived → Trigger TaxLotAdjustment (if qualified dividend)
When CashBelowThreshold → Trigger SweepOrder (policy, not human decision)

---

## R-109 — PROJECTION

**QUESTION**
Is this read model a Projection?

**INPUT**
Read model description, source, update mechanism, query requirements.

**DECISION RULE**
Classify as Projection when:
1. **Read-oriented**: Optimized for query, not write.
2. **Derived**: Computed from event stream or domain state.
3. **Disposable**: Can be wiped and regenerated from source.
4. **Not authoritative**: Does not own business state.
5. **Event-driven update**: Updated via event handlers (sync or async).

**IF single metric from formula**
→ Calculation Result (R-110), not Projection.

**IF multi-metric analytical insight**
→ Analytics Result (R-111), not Projection.

**OUTPUT**
Projection name, source events/domain, update strategy, query interface, consumers.

**COMMON MISTAKE**
* Treating Projection as authoritative (updating it directly).
* Not making it regeneratable (hard to fix bugs).
* Confusing Projection with Calculation Result or Analytics Result.

**EXAMPLE**
PortfolioSummary (Projection) — from PortfolioCreated, HoldingChanged, CashChanged events
PositionSummary (Projection) — from TransactionExecuted, PriceUpdated events
MarketDataSnapshot (Projection) — from external price feed events

---

## R-110 — CALCULATION RESULT

**QUESTION**
Is this output a Calculation Result?

**INPUT**
Formula, inputs, output type, statelessness, reusability.

**DECISION RULE**
Classify as Calculation Result when:
1. **Formula-driven**: Defined mathematical formula.
2. **Single metric/result**: One output value (or small fixed set).
3. **Stateless**: Same inputs → same output (deterministic).
4. **Reusable**: Same calculation used in multiple contexts.
5. **No business lifecycle**: Does not have states, transitions, ownership.

**IF multi-metric + comparison/interpretation**
→ Analytics Result (R-111).

**IF derived read model for querying**
→ Projection (R-109).

**OUTPUT**
Calculation name, inputs, formula reference (fn-formula.md), precision, edge cases, consumers.

**COMMON MISTAKE**
* Calling every calculation a Domain Service (XIRR is pure function, not service).
* Storing calculation results as Entity state (they are derived).
* Not defining conventions (day count, compounding, missing data handling).

**EXAMPLE**
XIRR (CashFlow[] → rate)
CAGR (beginValue, endValue, years → rate)
TWR (periodReturns[] → rate)
MWR (cashFlows, periods → rate)
VaR (returns, confidence, horizon → value)
Volatility (returns, period → value)
Beta (assetReturns, marketReturns → value)
Sharpe (returns, riskFree → value)
Correlation (seriesA, seriesB → value)
Covariance (seriesA, seriesB → value)

---

## R-111 — ANALYTICS RESULT

**QUESTION**
Is this output an Analytics Result?

**INPUT**
Business question, input metrics, comparison dimensions, time series, interpretation.

**DECISION RULE**
Classify as Analytics Result when:
1. **Answers analytical question**: "How did we perform?" "What is our risk?"
2. **Multi-metric**: Combines multiple calculations.
3. **Comparison dimension**: Benchmark, peer, prior period, target.
4. **Time-series**: Trend, attribution, decomposition.
5. **Interpretation**: Not just numbers — insight, ranking, attribution.

**IF single formula output**
→ Calculation Result (R-110).

**IF read model for querying**
→ Projection (R-109).

**OUTPUT**
Analytics name, analytical question, input calculations, comparison dimensions, time dimension, output structure, consumers.

**COMMON MISTAKE**
* Confusing Analytics Result with Projection (one is insight, one is data).
* Putting analytical logic in screen/UI (belongs in analytics engine).
* Not defining comparison dimension (benchmark? peer group? prior period?).

**EXAMPLE**
PortfolioPerformanceAnalysis:
- Inputs: TWR, MWR, XIRR, CAGR
- Comparison: Benchmark, Peer Group, Target
- Time: MTD, QTD, YTD, ITD
- Output: Returns, Attribution, Ranking

RiskAnalysis:
- Inputs: VaR, Volatility, Beta, Drawdown, Correlation
- Comparison: Benchmark, Regulatory Limits
- Time: Daily, Weekly, Monthly
- Output: Risk Metrics, Limit Utilization, Stress Test

AllocationAnalysis:
- Inputs: Current Weights, Target Weights, Drift
- Comparison: Policy, Benchmark
- Output: Drift Analysis, Rebalance Trades

---

## R-112 — REFERENCE DATA

**QUESTION**
Is this Reference Data?

**INPUT**
Data description, volatility, ownership, consumers, governance.

**DECISION RULE**
Classify as Reference Data when:
1. **Shared across domains**: Used by multiple bounded contexts.
2. **Infrequently changing**: Stable, governed externally or centrally.
3. **No business behavior**: Pure data, no invariants, no lifecycle.
4. **Externally governed**: Standards body, regulator, market convention.

**OUTPUT**
Reference data name, values, governance, consumers, update process.

**COMMON MISTAKE**
* Treating Reference Data as Entity (no identity, no lifecycle).
* Putting business logic in Reference Data (it's data, not behavior).
* Not defining ownership/update process (stale data).

**EXAMPLE**
Currency (ISO 4217) — external standard
Benchmark (index provider) — external governance
SecurityType (classification) — shared, stable
TaxCategory (regulatory) — external governance
Market (exchange) — external standard
Country (ISO 3166) — external standard

---

## USAGE FLOW

```
Business Concept
    ↓
R-101 Subdomain Type
    ↓
R-102 Bounded Context
    ↓
R-103 Entity vs VO
    ↓
R-104 Aggregate Boundary
    ↓
R-105 Domain Service?
    ↓
R-106 Domain Event?
    ↓
R-107 Transaction?
    ↓
R-108 Policy?
    ↓
R-109 Projection?
    ↓
R-110 Calculation Result?
    ↓
R-111 Analytics Result?
    ↓
R-112 Reference Data?
    ↓
Application Service (R-105 IF NOT Domain Service)
    ↓
DTO / View Model (defined by uk-business / uk-design)
```

---

## TRACEABILITY TEMPLATE

For every classification decision, record:

| Field | Value |
|---|---|
| Concept | e.g., Portfolio |
| Decision Node | e.g., R-103 |
| Rule Applied | e.g., 4/5 Entity criteria met |
| Result | Entity |
| Rationale | Identity: portfolioId. Lifecycle: open→rebalance→close. Responsibility: allocation invariants. Relationships: referenced by Orders, Holdings. |
| Date | 2026-10-03 |
| Decided By | investment-architecture |

This table MUST be included in `entity/design.md` for every domain concept.