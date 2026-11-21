# Boundary

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch3 p33-47

## CONCEPT: Bounded Context
- The solution to conflicting mental models of the same business entity.
- A bounded context is the boundary within which a ubiquitous language (and its model) is CONSISTENT.
- Same term can have DIFFERENT meanings in different bounded contexts (e.g. "lead" in Marketing vs Sales).
- SOURCE: Ch3 p35-37

## Bounded Context — DECISION RULE
- CONCEPT: A model boundary + consistency boundary + physical boundary + ownership boundary.
- WHY: Source code does not cope with ambiguity. A single model for all use cases = "jack of all trades, master of none."
- PROBLEM: How do I handle the same business term meaning different things to different departments?
- INPUT: Conflicting domain expert mental models.
- DECISION: Split the ubiquitous language into multiple smaller languages, each assigned to an explicit bounded context.
- OUTPUT: Distinct bounded contexts, each with one consistent model.
- TRADE-OFF: Smaller contexts = more integration overhead. Wider contexts = harder to keep consistent.
- COMMON MISTAKE: Splitting a coherent functionality into multiple bounded contexts (causes simultaneous deployment).
- WHEN TO USE: When domain experts hold conflicting models of the same concept.
- WHEN NOT TO USE: For small systems where a single model works.
- VALIDATION: Within one bounded context, every term has exactly one meaning.
- SOURCE: Ch3 printed p34-37

## Bounded Context SIZE — DECISION RULE
- CONCEPT: How big should a bounded context be?
- DECISION: Size is NOT a deciding factor. Models need to be USEFUL, not big or small.
- Wider boundary = safer to be wrong about boundaries; refactoring logical boundaries is cheaper than physical.
- HEURISTIC: Start with WIDER boundaries for Core subdomains. Decompose later as domain knowledge grows.
- Splitting reasons: new team, non-functional requirement (independent scaling), separate development lifecycle.
- SOURCE: Ch3 printed p37; Ch10 printed p160-161

## Bounded Context vs Subdomain — RELATIONSHIP
- SOURCE: Ch3 p38-40, p46
- Subdomains are DISCOVERED (defined by business strategy). Bounded contexts are DESIGNED.
- A bounded context can contain MULTIPLE subdomains. A subdomain can be split across multiple bounded contexts.
- One-to-one is reasonable but NOT mandatory.
- A bounded context is the boundary of the LARGEST valid monolith — not a big ball of mud.

## Physical Boundary — CONCEPT
- SOURCE: Ch3 p41
- Each bounded context should be implemented as an individual service/project: independently implemented, evolved, versioned.
- Clear physical boundaries allow each context to use the technology stack best fitting its needs.
- Within a bounded context: subdomains = logical boundaries (namespaces, modules, packages).

## Ownership Boundary — DECISION RULE
- SOURCE: Ch3 p42
- A bounded context must be implemented, evolved, and maintained by ONE team only.
- No two teams can work on the same bounded context (eliminates implicit assumptions).
- Relationship is ONE-DIRECTIONAL: one team → can own multiple bounded contexts.
- SOURCE: Ch3 p42

## Semantic Domains — CONCEPT (real-life bounded contexts)
- SOURCE: Ch3 p43-45
- Bounded contexts are based on the lexico-graphical notion of semantic domains: "an area of meaning and the words used to talk about it."
- Example: "tomato" = fruit (botany), vegetable (culinary), vegetable (taxation), feedback mechanism (theater).
- Different models of gravity (Newton vs Einstein) are both useful in their suitable bounded contexts.
- A cardboard refrigerator model solves "will it fit through the door?" — a 3D model would be gross overengineering.