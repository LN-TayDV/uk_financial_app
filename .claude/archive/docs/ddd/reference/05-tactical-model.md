# Tactical Model

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch6 p76-95

## Domain Model Pattern — CONCEPT
- For COMPLEX business logic. Building blocks: Value Objects, Aggregates, Domain Services.
- Unlike transaction script / active record, the model incorporates both behavior AND data.
- Objects are POCOs/POJOs/POPOs — no infrastructural dependencies.
- SOURCE: Ch6 p77, p102-103

## Value Object — DECISION RULE
- CONCEPT: An object identified by the COMPOSITION of its values. No explicit ID.
- WHY: Eliminates "primitive obsession" — using String/int where a domain concept belongs.
- DECISION: Use whenever you can. Use for domain elements that describe properties of other objects.
- TRADE-OFF: Immutability means every change creates a new instance.
- COMMON MISTAKE: Adding a redundant ID field (ColorId) that opens bugs.
- WHEN TO USE: Concepts identifiable purely by their values (Money, Email, PhoneNumber, Height, Color, Status).
- WHEN NOT TO USE: When the concept has its own lifecycle or continuity (that's an Entity).
- VALIDATION: Two value objects with the same values ARE equal. Changing any field creates a new value.
- IMPLEMENTATION: Immutable. Override Equals/GetHashCode based on values.
- SPECIAL CASE: Money and monetary values are prime value object candidates. Using primitives causes rounding/precision bugs.
- SOURCE: Ch6 p78-82

## Entity — DECISION RULE
- CONCEPT: Opposite of value object. Requires an EXPLICIT identification field.
- WHY: Different instances can have identical values but still be different (two people named the same).
- DECISION: Entities are NOT implemented independently — only as part of an Aggregate.
- TRADE-OFF: Mutable state = consistency challenges. Must be protected by the aggregate.
- WHEN TO USE: When the concept has identity, lifecycle, continuity, and behavior.
- VALIDATION: ID is unique per instance. ID value is immutable throughout the entity's lifecycle (rare exceptions).
- SOURCE: Ch6 p83

## Aggregate — DECISION RULE (THE CORE DDD RULE)
- CONCEPT: A hierarchy of entities and value objects sharing ONE transactional boundary. One entry point = the Aggregate Root.
- WHY: Protect consistency. An aggregate is a CONSISTENCY ENFORCEMENT BOUNDARY.
- PROBLEM: How do I decide what belongs inside one transaction boundary?
- INPUT: Business rules, invariants, data that must be strongly consistent.
- DECISION:
  - Keep aggregates as SMALL as possible.
  - Include only objects REQUIRED to be strongly consistent by the business logic.
  - Only the aggregate's own business logic may modify its state. External components may only READ.
  - All state changes go through the aggregate's public interface (commands).
  - External aggregates are referenced ONLY BY ID.
- OUTPUT: Aggregate boundaries defined.
- TRADE-OFF: Smaller aggregates = more references/queries. Larger aggregates = performance/scalability issues, more concurrency contention.
- COMMON MISTAKE: Making aggregates too large ("Entity + child tables"). Making all relationships bidirectional.
- WHEN TO USE: When business rules span multiple entities and require strong consistency.
- WHEN NOT TO USE: When data can be eventually consistent — put it in a separate aggregate.
- VALIDATION: "Need to modify multiple aggregates in one transaction" = WRONG aggregate boundary. Redesign.
- CONCURRENCY: Use a version field. UPDATE ... WHERE id=@id and version=@expected_version.
- SOURCE: Ch6 p84-90

## Aggregate Root — CONCEPT
- The single entry point of an aggregate's public interface.
- Only the aggregate root's methods are publicly callable. Internal objects' methods are private.
- Internal entities can only be accessed THROUGH the aggregate root.
- SOURCE: Ch6 p90

## Domain Event — CONCEPT
- A message describing a significant event that has ALREADY occurred in the business domain.
- Names MUST be past tense: TicketEscalated, OrderShipped, PaymentConfirmed.
- Part of the aggregate's public interface. The aggregate PUBLISHES events; others SUBSCRIBE.
- SOURCE: Ch6 p91

## Domain Service — DECISION RULE
- CONCEPT: A stateless object hosting business logic that does NOT naturally belong to any aggregate or value object.
- WHEN TO USE: Logic requires data from MULTIPLE aggregates (calculation, orchestration, analysis).
- WHEN NOT TO USE: When the logic belongs inside an aggregate. Do NOT create a Domain Service just because you don't want to put logic in the aggregate.
- TRADE-OFF: Domain services coordinate multiple aggregates but CANNOT modify multiple aggregates in one transaction.
- COMMON MISTAKE: Using domain services as a loophole around the one-aggregate-per-transaction rule.
- VALIDATION: If the logic only touches ONE aggregate's data → put it IN the aggregate. If it touches MULTIPLE → domain service.
- SOURCE: Ch6 p92-93

## Degrees of Freedom (Goldratt) — CONCEPT
- A system's degrees of freedom = the data points needed to describe its state.
- ClassA (5 independent fields) = 5 degrees of freedom. ClassB (B,C,E derived from A,D) = 2 degrees of freedom.
- The class with MORE degrees of freedom is HARDER to control/predict.
- Aggregates and value objects REDUCE degrees of freedom by encapsulating invariants.
- SOURCE: Ch6 p94