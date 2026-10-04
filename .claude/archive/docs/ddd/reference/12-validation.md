# Validation

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch2 p28-30 · Ch6 p85-88 · Ch10 p162-165 · Ch13 p203-204

## How to validate a model is correct

### V-01: Ubiquitous Language consistency
- Every term in the model has exactly ONE meaning.
- No ambiguous terms. No synonymous terms.
- Domain experts use the same terms in conversations.
- TEST: Ask a domain expert to explain a term. Ask another. Same answer?
- SOURCE: Ch2 p25-26

### V-02: Model purpose clarity
- Every model exists to solve a SPECIFIC problem.
- "What problem does this model solve?" must be answerable.
- TEST: If a model is useful for everything, it is useful for nothing.
- SOURCE: Ch2 p27-28

### V-03: Aggregate boundary correctness
- "Need to modify multiple aggregates in one transaction?" → WRONG boundary.
- All data inside the aggregate is strongly consistent. All data outside is eventually consistent.
- TEST: Identify every invariant. Is it protected by ONE aggregate? If an invariant spans aggregates → redesign.
- SOURCE: Ch6 p87-88

### V-04: State modification only through aggregate commands
- External components can READ aggregate state but NEVER modify it directly.
- All business logic is colocated inside the aggregate.
- TEST: Compile-error test — make all setters private. See where state modification happens outside.
- SOURCE: Ch6 p84-86; Ch11 p174-175

### V-05: Subdomain type vs pattern match
- Core subdomain with transaction script/active record → mismatch. Revisit.
- Supporting subdomain with domain model/event sourcing → mismatch. Revisit.
- TEST: Does the pattern match the subdomain's complexity and volatility?
- SOURCE: Ch10 p162

### V-06: Concurrency protection
- Every aggregate has a version field.
- Updates use optimistic concurrency: `WHERE id=@id and version=@expected_version`.
- TEST: Can two concurrent updates corrupt the aggregate?
- SOURCE: Ch6 p85-86

### V-07: Event publishing reliability
- Domain events are committed atomically with state (Outbox pattern).
- Events are published AFTER successful transaction commit.
- TEST: If the DB transaction fails, are any events published? (Must be NO.)
- SOURCE: Ch9 p144-146

### V-08: Event type appropriateness
- Event notification: consumer needs to query for details.
- ECST: consumer can settle for eventual consistency.
- Domain event: describes a business event, not a state snapshot.
- TEST: Does the event type match the consumer's consistency requirement?
- SOURCE: Ch15 p236-240

### V-09: No orphan UI elements
- Every UI element traces to a domain meaning, DTO field, use case, state, and interaction.
- TEST: "What domain meaning does this represent?" must be answerable for every element.
- SOURCE: PROJECT
- EVIDENCE: project-authored UI rule. Khononov 2022 has no Screen concept (1 occurrence of
  "screen" in 340 pages). Book-sourced precursor: Ch6 printed p77 — model objects carry
  business logic and expose no infrastructural concerns.

### V-10: CRUD ≠ Domain
- Create/Update/Delete operations must map to BUSINESS operations, not just Entity lifecycle.
- TEST: "What business operation does this button trigger?" must be answerable.
- SOURCE: PROJECT
- EVIDENCE: the BUTTON-level test is project-authored. Book-sourced core claim, already cited
  under AP-03: Ch5 printed p71, Ch6 printed p77.

### V-11: Acceptance tests (Gherkin)
- Domain experts can read and verify the tests.
- Tests are written in the ubiquitous language.
- TEST: Can a domain expert read the test and say "yes, that's correct"?
- SOURCE: Ch2 p29-30

### V-12: EventStorming validation
- After EventStorming, all commands are executed by actors, triggered by policies, or called by external systems.
- All pain points are documented. All pivotal events identified.
- TEST: Is there any command with no executor? Any event with no producer?
- SOURCE: Ch12 p190, p193