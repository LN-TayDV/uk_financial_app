# Architecture

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch8 p117-135 · Ch9 p137-153

## Layered Architecture — DECISION RULE
- CONCEPT: Horizontal layers: Presentation (PL) → Business Logic (BLL) → Data Access (DAL).
- Can be extended with a Service Layer (facade between PL and BLL).
- WHEN TO USE: Transaction script or active record patterns.
- WHEN NOT TO USE: Domain model (business entities should have no dependency on infrastructure — layered makes this hard).
- TRADE-OFF: Simple, well-understood. But couples business logic to data access implementation.
- COMMON MISTAKE: Letting presentation layer access database directly.
- TERMINOLOGY: Presentation = UI layer. Service layer = application layer. Business logic = domain layer = model layer. Data access = infrastructure layer.
- SOURCE: Ch8 p118-124

## Ports & Adapters (Hexagonal / Onion / Clean) — DECISION RULE
- CONCEPT: Business logic at the CENTER. Depends on NOTHING. Infrastructure implements ADAPTERS for PORTS defined by the business logic.
- WHY: Dependency Inversion Principle. High-level modules (business logic) should NOT depend on low-level modules (infrastructure).
- WHEN TO USE: Domain model pattern. Event-sourced domain model.
- WHEN NOT TO USE: Transaction script (overkill for simple logic).
- TRADE-OFF: More decoupling, more boilerplate. But enables swapping infrastructure.
- VALIDATION: Business logic layer has ZERO dependencies on infrastructure.
- SOURCE: Ch8 p125-127

## CQRS — DECISION RULE
- CONCEPT: Command-Query Responsibility Segregation. Separate command execution model from read models.
- WHEN TO USE: Event-sourced domain models (MANDATORY). Any system needing multiple persistent models.
- WHEN NOT TO USE: Single-model systems with no analytical needs.
- TRADE-OFF: More moving parts. But enables polyglot persistence, independent scaling of reads/writes.
- PROJECTION: Synchronous (catch-up subscription, checkpoint) recommended. Asynchronous (message bus) optional on top.
- COMMON MISTAKE: Believing commands cannot return data. They CAN — from the strongly consistent model.
- SOURCE: Ch8 p128-133

## Outbox Pattern — DECISION RULE (RELIABLE EVENT PUBLISHING)
- CONCEPT: Ensures reliable publishing of domain events using an atomic transaction.
- Algorithm:
  1. Commit updated aggregate state AND new domain events in ONE atomic transaction.
  2. A message relay fetches newly committed events from the database.
  3. Relay publishes events to the message bus.
  4. Upon success, relay marks events as published (or deletes them).
- WHEN TO USE: Whenever publishing domain events to a message bus.
- WHEN NOT TO USE: When not using messaging (no need).
- TRADE-OFF: Guarantees at-least-once delivery. Requires a polling publisher or transaction-log tailing.
- COMMON MISTAKE: Publishing events BEFORE the database transaction commits (inconsistent state) or AFTER without outbox (lost events on failure).
- SOURCE: Ch9 p144-146

## Saga — DECISION RULE
- CONCEPT: A long-running business process spanning MULTIPLE transactions (aggregates/components).
- HOW: Listens to events, issues subsequent commands. If a step fails, issues COMPENSATING actions.
- WHEN TO USE: Business processes that span multiple aggregates and cannot be one atomic transaction.
- WHEN NOT TO USE: When the operation belongs inside a single aggregate (wrong boundary).
- TRADE-OFF: Eventually consistent. No atomicity across components.
- COMMON MISTAKE: Using sagas to compensate for improper aggregate boundaries.
- STATELESS vs STATEFUL: Simple sagas have no state. Complex sagas are event-sourced aggregates tracking received events and issued commands.
- VALIDATION: "Only the data within an aggregate's boundaries can be considered strongly consistent. Everything outside is eventually consistent."
- SOURCE: Ch9 p147-149

## Process Manager — DECISION RULE
- CONCEPT: A central processing unit that maintains state of a sequence and determines next steps.
- DIFFERENCE from Saga: If a saga contains if-else to choose the course of action, it is a process manager.
- Saga is instantiated IMPLICITLY when a relevant event is observed. Process manager is instantiated EXPLICITLY (it IS the process).
- WHEN TO USE: Complex business workflows with branching logic and no central entity to trigger them.
- SOURCE: Ch9 p150-153

## Scope — DECISION RULE
- Architectural patterns (layered, ports & adapters, CQRS) are NOT system-wide principles.
- They apply per bounded context, even per subdomain within a bounded context.
- Enforcing ONE architecture across a whole bounded context = accidental complexity.
- Vertical partitioning: define logical boundaries for modules encapsulating distinct subdomains.
- SOURCE: Ch8 p134

## Pattern → Architecture mapping — DECISION RULE
```
Event-sourced domain model → CQRS (mandatory)
Domain model              → Ports & Adapters
Active record             → Layered + Service Layer
Transaction script        → Minimal layered (3 layers)
```
- SOURCE: Ch10 p163