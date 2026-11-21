# Events, Commands, Queries

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch6 p91 · Ch7 p99-115 · Ch9 p143-153 · Ch15 p233-246

## Command — CONCEPT
- A message describing an operation that HAS TO BE carried out.
- Formulated in the IMPERATIVE: "Publish campaign", "Submit order", "Roll back transaction".
- A command CAN BE REJECTED (invalid, contradicts business rules).
- SOURCE: Ch12 p190; Ch15 p234

## Domain Event — DECISION RULE
- CONCEPT: A message describing something that has ALREADY happened in the business domain.
- WHY: Decouple components. Enable event sourcing. Provide audit trail.
- DECISION: Name in PAST TENSE. Include all data describing the event. Part of the aggregate's public interface.
- WHEN TO USE: When something significant happens that other parts of the system need to react to.
- WHEN NOT TO USE: For every CRUD update. Not every state change is a domain event.
- TRADE-OFF: More complex to implement. Enables powerful patterns (event sourcing, sagas).
- COMMON MISTAKE: Publishing domain events directly from the aggregate BEFORE the database transaction commits (causes inconsistent state).
- VALIDATION: Event name is past tense. Event carries all data needed to understand what happened.
- SOURCE: Ch6 p91; Ch9 p143-145

## Event types (Chapter 15) — DECISION RULE
Three distinct types of events for integration. Choosing the wrong type = distributed big ball of mud.

### Event Notification
- A message that something happened. Does NOT carry all data. Consumer must QUERY for details.
- Example: `"type": "paycheck-generated", "payload": { "link": "/paychecks/..." }`
- WHEN TO USE: Security (don't share sensitive data over messaging), concurrency (consumer reads latest state), decoupling.
- SOURCE: Ch15 p236

### Event-Carried State Transfer (ECST)
- Includes ALL data reflecting the state change. Consumer can maintain a local cache.
- Two forms: complete snapshot, or only modified fields.
- WHEN TO USE: When components can settle for EVENTUALLY consistent data.
- WHEN NOT TO USE: When consumer needs to read the LAST WRITE in the producer's state (too stale).
- SOURCE: Ch15 p237-238

### Domain Event
- Describes a business event with all its data. Modeled close to the nature of the event in the business domain.
- DIFFERENT from event notification: includes all info, no extra query needed.
- DIFFERENT from ECST: describes a business event, NOT a state snapshot. Other events may affect the same fields.
- WHEN TO USE: Sparingly for external communication. Design a dedicated set of PUBLIC domain events.
- SOURCE: Ch15 p239

## Public vs Private Events — DECISION RULE
- SOURCE: Ch9 p140; Ch15 p245
- PRIVATE events: internal to the bounded context. Never expose them.
- PUBLIC events: designed for integration. Part of the published language (OHS).
- COMMON MISTAKE: Exposing domain events as they are, exposing the bounded context's implementation model.
- VALIDATION: External consumers never see private events. Public events form a stable published language.

## Query — CONCEPT
- A request for data. Does NOT modify state.
- SOURCE: Ch8 p128-129

## Projection / Read Model — DECISION RULE
- CONCEPT: A precached, read-only view of data derived from the command execution model.
- WHY: Event sourcing makes querying by aggregate ID only — CQRS enables flexible querying.
- DECISION: Read models are READ-ONLY. No operation can directly modify them. Can be wiped and regenerated.
- WHEN TO USE: When the system needs multiple persistent models of the same data (OLTP vs OLAP, search vs report).
- WHEN NOT TO USE: When a single strongly-consistent model suffices.
- SOURCE: Ch7 p103-106; Ch8 p129-133

## CQRS — DECISION RULE
- CONCEPT: Command-Query Responsibility Segregation. Segregates command execution model from read models.
- DECISION: A command CAN return data — but it must originate from the STRONGLY CONSISTENT model, not eventually-consistent projections.
- COMMON MISTAKE: Believing a command cannot return any data. This is WRONG and causes bad UX.
- WHEN TO USE: Event-sourced domain models (mandatory). Any system needing multiple persistent models.
- SOURCE: Ch8 p128-133

## Policy — CONCEPT
- An automation policy: a scenario where an EVENT triggers the execution of a COMMAND.
- Represented in EventStorming as purple sticky notes connecting events to commands.
- SOURCE: Ch12 p191