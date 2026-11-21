# Context Map

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch4 p49-59

## Context Relationship types

### Cooperation patterns (well-established communication)

#### Partnership — DECISION RULE
- CONCEPT: Integration coordinated ad hoc. Two-way. Neither team dictates the language.
- WHEN TO USE: Teams with dependent goals, high commitment, frequent synchronization.
- WHEN NOT TO USE: Geographically distributed teams (synchronization challenges).
- SOURCE: Ch4 p50

#### Shared Kernel — DECISION RULE
- CONCEPT: Two or more bounded contexts share a limited overlapping model.
- WHY: Cost of duplication > cost of coordination.
- DECISION: Extract a limited shared model designed according to ALL participating contexts' needs. Must be consistent across all.
- TRADE-OFF: Couples lifecycles. A change to the shared model immediately affects all contexts.
- WHEN TO USE: When duplication cost > coordination cost. For subdomains that change most (Core).
- WHEN NOT TO USE: When contexts are not implemented by the same team (violates ownership principle).
- COMMON MISTAKE: Making the shared kernel too large.
- VALIDATION: Trigger integration tests for every change to the shared kernel.
- SOURCE: Ch4 p50-52

### Customer-Supplier patterns (power imbalance)

#### Upstream / Downstream
- Upstream = supplier (provides service). Downstream = customer/consumer.
- SOURCE: Ch4 p53

#### Conformist — DECISION RULE
- CONCEPT: Downstream conforms to the upstream bounded context's model. "Take it or leave it."
- WHEN TO USE: Upstream has power, no motivation to support clients; contract is industry-standard or good enough.
- WHEN NOT TO USE: When downstream contains a Core subdomain that needs its own model.
- TRADE-OFF: Lose some autonomy, but avoid integration complexity.
- SOURCE: Ch4 p53

#### Anticorruption Layer (ACL) — DECISION RULE
- CONCEPT: Downstream translates the upstream model into a model tailored to its own needs.
- WHEN TO USE: (1) Downstream contains a Core subdomain. (2) Upstream model is inefficient/inconvenient (legacy). (3) Supplier's contract changes often.
- TRADE-OFF: Extra translation complexity, but protects downstream model.
- COMMON MISTAKE: Letting foreign concepts leak into the downstream ubiquitous language.
- VALIDATION: Downstream's ubiquitous language contains NO concepts from the upstream model.
- SOURCE: Ch4 p54

#### Open-Host Service (OHS) — DECISION RULE
- CONCEPT: Supplier decouples its implementation model from its public interface. Exposes a PUBLISHED LANGUAGE optimized for consumers.
- WHEN TO USE: Power skewed toward consumers. Supplier wants to protect consumers from implementation changes.
- TRADE-OFF: Supplier must maintain translation logic.
- VALIDATION: Changing the implementation model does NOT affect consumers.
- SOURCE: Ch4 p54-55

#### Published Language — CONCEPT
- The integration-oriented language exposed by an OHS. NOT intended to conform to the ubiquitous language. Designed for consumer convenience.
- SOURCE: Ch4 p55

### Separate Ways — DECISION RULE
- CONCEPT: Teams do not collaborate. Duplicate functionality in multiple bounded contexts.
- WHEN TO USE: (1) Communication problems (size/politics). (2) Generic subdomain easy to integrate locally (e.g. logging). (3) Models too different to relate.
- WHEN NOT TO USE: NEVER for Core subdomains. Duplicating Core defeats the company's strategy.
- TRADE-OFF: Duplication cost vs collaboration cost.
- SOURCE: Ch4 p56

## Context Map — METHOD
- A visual representation of the system's bounded contexts and the integrations between them.
- Gives strategic insight on: high-level design, communication patterns, organizational issues.
- Maintenance: shared effort. Each team updates its own integrations. Can be managed as code (Context Mapper).
- LIMITATION: A context map can be complicated — multiple integration patterns between just two contexts.
- SOURCE: Ch4 p57-58

## Integration pattern selection — DECISION TREE
```
Do the teams communicate well?
  YES → Partnership or Shared Kernel
  NO  → Is there a power imbalance?
          Upstream has power → Conformist or ACL
          Downstream has power → OHS
          No collaboration possible → Separate Ways (only if NOT Core)
```
- ACL is most likely used by: Core subdomain downstream.
- OHS is most likely used by: Core/Supporting subdomain upstream.
- Separate Ways should NEVER be used for a Core subdomain.
- SOURCE: Ch4 p59 (Exercises 1-4)