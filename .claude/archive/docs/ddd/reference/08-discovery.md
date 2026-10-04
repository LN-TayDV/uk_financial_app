# Discovery Methods

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch12 p185-198

## EventStorming — METHOD (THE primary discovery tool)

### What
- A low-tech workshop for a group to brainstorm and rapidly model a business process.
- Brings together: domain events, commands, actors, policies, read models, external systems, aggregates, bounded contexts.
- Primary benefit is the PROCESS itself — knowledge sharing — not just the resulting model.

### Participants — DECISION RULE
- Engineers, domain experts, product owners, testers, UI/UX designers, support personnel.
- Max ~10 in-person, ~5 remote.
- SOURCE: Ch12 p186

### Equipment
- Large wall / whiteboard, sticky notes (color-coded), markers, snacks, spacious room (no chairs).

### The 10 Steps — METHOD

| Step | Color | Concept |
|---|---|---|
| 1 | Orange | Domain events (past tense, unstructured brainstorm) |
| 2 | Orange | Timelines (happy path first, then branches) |
| 3 | Pink diamond | Pain points (bottlenecks, missing knowledge) |
| 4 | Orange + bar | Pivotal events (context changes → bounded context candidates) |
| 5 | Light blue | Commands (imperative, before the events they produce) |
| 5a | Small yellow | Actors (who executes the command) |
| 6 | Purple | Policies (event triggers command automatically) |
| 7 | Green | Read Models (data the actor needs to decide) |
| 8 | Pink | External Systems (execute commands or notified of events) |
| 9 | Large yellow | Aggregates (commands left, events right) |
| 10 | — | Bounded Contexts (groups of related aggregates) |

### Variants — DECISION RULE
- Big-picture session: Steps 1-4 only (wide domain view, ubiquitous language foundation, BC candidates).
- Deep session: All 10 steps (complete process model, event-sourced domain model blueprint).
- SOURCE: Ch12 printed p195

### When to use — DECISION RULE
- Build a ubiquitous language. Model a business process. Explore new requirements.
- Recover domain knowledge (brownfield/legacy). Onboard new team members.
- Explore ways to improve an existing business process.
- WHEN NOT: Simple/obvious processes with no interesting business logic.
- SOURCE: Ch12 printed p196

### Facilitation tips
- Start with a quick overview of the process and modeling elements (legend).
- Track group energy. Reignite if slowing. Ensure everyone participates.
- Break: don't resume until everyone is back.
- Remote: use miro.com. Be more patient. Smaller groups (5 max).
- SOURCE: Ch12 p196-197

## Domain Storytelling — METHOD (NOT FROM THIS BOOK)
- Narrative-based discovery. Domain experts tell stories about how work gets done.
- Good for: understanding workflows, identifying entities and their relationships.
- SOURCE LOCATION: NEEDS EXTERNAL VERIFICATION
- EVIDENCE: absent from Khononov 2022 — 0 occurrences of "storytelling" / "storyboard" /
  "wireframe" across all 340 pages. Ch12 covers EventStorming only.
- RESEARCH NOTE (candidate, NOT a citation): Kevin Wayne, *Domain Storytelling* (2018).
  Not authority until acquired + catalogued.

## Example Mapping — METHOD (NOT FROM THIS BOOK)
- Collaborative specification technique. Example = concrete instance of a behavior.
- Three columns: Example, Rules, Notes. Good for defining acceptance criteria.
- SOURCE LOCATION: NEEDS EXTERNAL VERIFICATION
- EVIDENCE: absent from Khononov 2022 — 0 occurrences of "Example Mapping" / "Three Circles" /
  "Circles of Evaluation" across all 340 pages.
- RESEARCH NOTE (candidate, NOT a citation): Matt Wynne, *Example Mapping* (Cucumber / goodwiki).
  Not authority until acquired + catalogued.

## Context Mapping — METHOD
- Plotting bounded contexts and their integration patterns on a visual map.
- Gives bird's-eye view of integration and collaboration landscape.
- SOURCE: Ch4 p57

## DISCOVER vs MODEL vs VALIDATE vs DEFINE BOUNDARY — CONCEPT
- These are FOUR distinct activities. Do NOT merge them into one workflow.
- DISCOVER: uncover domain knowledge (EventStorming, conversations).
- MODEL: build a representation (ubiquitous language, entities, aggregates).
- VALIDATE: check the model against reality (Gherkin tests, example mapping).
- DEFINE BOUNDARY: decide bounded context / aggregate boundaries (strategic decision).
- SOURCE: PROJECT
- EVIDENCE: this 4-way split is project framing, not book content. Khononov 2022 contains no
  "four distinct/separate activities|steps|phases" taxonomy. Component activities ARE
  book-sourced: DISCOVER = Ch2 printed p21-31; VALIDATE = Ch2 printed p29 (Gherkin);
  DEFINE BOUNDARY = Ch3 printed p33-47.