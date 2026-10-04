# Anti-Patterns

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch3 printed p34-35 · Ch5 printed p67-68, p71 · Ch6 printed p78, p83 · Ch10 printed p159-160 · Ch11 printed p180 · Ch13 printed p203

## AP-01: Big Ball of Mud
- A haphazardly structured, sprawling, spaghetti-code jungle.
- Result of unregulated growth without re-evaluating design decisions.
- SOURCE: Ch11 p180 (Foote & Yoder)

## AP-02: Distributed Big Ball of Mud
- Decomposing to fine-grained services but then adding enormous integration interfaces.
- "Won the battle but lost the war" — individual services simpler, system orders of magnitude more complex.
- SOURCE: Ch14 p220-221

## AP-03: Anemic Domain Model
- Data structures with NO behavior. Business logic outside in transaction scripts.
- Fowler's term. Khononov notes: active record is NOT inherently an anemic model — it is a tool for simple logic.
- COMMON MISTAKE: Calling every active record an "anemic model antipattern."
- SOURCE: Ch5 p71; Ch6 p77

## AP-04: Primitive Obsession
- Using String/int/dict instead of domain-specific value objects.
- Causes: duplicated validation, hard to enforce invariants, unclear intent.
- FIX: Replace primitives with value objects (Email, PhoneNumber, Money, Height).
- SOURCE: Ch6 p78

## AP-05: Redundant ID on Value Object
- Adding an ID field to something that should be identified by its values.
- Opens bugs: two rows with same values but different IDs.
- SOURCE: Ch6 p78

## AP-06: CRUD = Domain Model
- Treating a CRUD screen as proof that Entity = CRUD resource.
- Create/Update/Delete do NOT automatically mean Create/Update/Delete Entity.
- Must identify the BUSINESS OPERATION first.
- SOURCE: PROJECT
- EVIDENCE: the SCREEN-level claim is project-authored — Khononov 2022 uses the word "screen"
  exactly once in 340 pages (printed p76, a passing reference), and has no Screen concept.
  Only the underlying claim is book-sourced: Ch5 printed p71 ("this pattern can only support
  relatively simple business logic, such as CRUD operations") and Ch6 printed p77 (domain model
  "incorporates both behavior and data").

## AP-07: Screen creates Domain
- Screen needs a field → create Entity field. Table needs column → create DB column.
- Button needs action → create CRUD endpoint. Chart needs data → create Entity for the chart.
- KPI needs number → create convenient field.
- FIX: Business Meaning → Domain Model → Use Case → Query/Projection → View Model → Screen.
- SOURCE: PROJECT
- EVIDENCE: entirely project-authored. The book has no Screen/UI-design concept (see AP-06
  evidence: 1 occurrence of "screen" in 340 pages). The direction-of-dependency principle it
  restates IS book-sourced: Ch6 printed p77 (domain model free of infrastructural concerns).

## AP-08: Enterprise-wide model (jack of all trades, master of none)
- One model for all use cases. Enormous ERD spanning office walls.
- Effective for nothing. Complexity of filtering, finding, keeping consistent.
- FIX: Bounded contexts. Each model solves ONE problem.
- SOURCE: Ch3 printed p34-35

## AP-09: Prefix-based context disambiguation
- "marketing lead" and "sales lead" prefixes.
- Disadvantages: cognitive load (when to use each?), implementation not aligned with ubiquitous language (no one uses prefixes in conversation).
- FIX: Bounded contexts. Same term, different meanings in different contexts is OK.
- SOURCE: Ch3 printed p35

## AP-10: Publishing domain events directly from the aggregate
- Aggregate publishes to message bus BEFORE database transaction commits.
- Two failures: (1) subscriber sees event but DB state not committed. (2) DB rolls back but event already published.
- FIX: Outbox pattern. Commit state + events atomically. Relay publishes after commit.
- SOURCE: Ch9 p143-145

## AP-11: Exposing all domain events (implementation coupling)
- Letting downstream bounded contexts subscribe to ALL domain events from an event-sourced aggregate.
- Creates: temporal coupling, functional coupling, implementation coupling.
- FIX: Published language. Event notifications. Public vs private events.
- SOURCE: Ch15 p241-244

## AP-12: Using transaction script or active record for Core subdomains
- Core subdomains are complex and volatile. Simple patterns cannot cope.
- Result: duplicated logic, inconsistent behavior, unmaintainable big ball of mud.
- SOURCE: Ch5 printed p68, p71; Ch10 printed p161-162

## AP-13: Over-engineering Supporting/Generic subdomains
- Applying domain model, event sourcing, CQRS to simple CRUD/ETL logic.
- Introduces accidental complexity. "Using a more elaborate pattern when implementing simple business logic results in harm."
- SOURCE: Ch5 p72; Ch10 p159, p166

## AP-14: Decomposing past the microservices threshold
- Services become shallow. Interfaces grow back due to integration needs.
- Cost of change goes UP, not down. Distributed big ball of mud.
- SOURCE: Ch14 p224

## AP-15: Ignoring transactional behavior in transaction scripts
- Multiple updates without overarching transaction → inconsistent state.
- Distributed transactions without outbox → lost notifications.
- Implicit distributed transactions (void method, caller assumes failure) → duplicate execution.
- FIX: Proper transactions, idempotency, optimistic concurrency control, outbox pattern.
- SOURCE: Ch5 p65-67