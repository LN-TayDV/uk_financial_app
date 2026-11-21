# Logic Placement

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch5 p63-72 · Ch6 p84-93 · Ch8 p118-127

## Where does business logic belong? — DECISION RULE

### Entity / Aggregate behavior
- Belongs INSIDE the aggregate. All state-modifying logic MUST be colocated there.
- External components may only READ aggregate state. State changes go through aggregate commands.
- WHY: Ensures all business logic is in one place, not duplicated. Protects invariants.
- WHEN: Logic operates on ONE aggregate's data and enforces its invariants.
- SOURCE: Ch6 p84-86

### Domain Service
- Belongs in a stateless object when logic requires data from MULTIPLE aggregates.
- Does NOT replace aggregate logic. Coordinates reads across aggregates.
- WHEN NOT: When logic belongs inside an aggregate. Do not create a domain service to avoid putting logic in the aggregate.
- SOURCE: Ch6 p92-93

### Application Service (Service Layer)
- ORCHESTRATION belongs here. Loads aggregate, executes command, persists, publishes events.
- Implements the transaction script pattern. Coordinates the unit of work.
- Does NOT contain business rules. Delegates to the domain model.
- WHEN: You need to coordinate a use case across aggregates and infrastructure.
- SOURCE: Ch6 p85-86; Ch8 p121-123

### Infrastructure Service
- Persistence, external integration, messaging, file storage.
- Never contains business logic. Pure technical concerns.
- SOURCE: Ch8 p119-120

## Decision tree for logic placement
```
Does the logic operate on ONE aggregate's data and enforce its invariants?
  YES → Put it INSIDE the aggregate (as a command method)
  NO  → Does it require data from MULTIPLE aggregates?
          YES → Domain Service (stateless, read-only orchestration)
          NO  → Does it orchestrate a use case (load, execute, persist, publish)?
                YES → Application Service
                NO  → Infrastructure (persistence, messaging, external calls)
```

## Transaction Script — DECISION RULE
- CONCEPT: Business logic organized as procedures. Each procedure handles one request.
- WHEN TO USE: Simple business logic (ETL, CRUD, data transformation). Supporting subdomains.
- WHEN NOT TO USE: NEVER for Core subdomains. Complexity → duplicated logic → inconsistent behavior.
- TRADE-OFF: Simple, minimal overhead. But prone to duplication and inconsistency as complexity grows.
- COMMON MISTAKE: Failing transactional behavior (missing transactions, distributed transactions without outbox).
- SOURCE: Ch5 p63-68

## Active Record — DECISION RULE
- CONCEPT: An object wrapping a DB row, encapsulating DB access + simple domain logic.
- WHEN TO USE: Simple business logic on complex data structures. Supporting subdomains.
- WHEN NOT TO USE: Complex business rules and invariants (use domain model instead).
- TRADE-OFF: Encapsulates data-mapping complexity. But business logic can leak outside the object.
- NOTE: Not an "anemic model antipattern" — it is a tool. Wrong context = harm.
- SOURCE: Ch5 p69-72

## Pattern → Subdomain mapping — DECISION RULE
```
Event-sourced domain model → Core subdomain (money, audit log, deep analytics)
Domain model             → Core subdomain (complex rules, invariants, algorithms)
Active record            → Supporting subdomain (complex data, simple logic)
Transaction script       → Supporting subdomain (simple data, simple logic) / Generic integration
```
- SOURCE: Ch10 p161-162