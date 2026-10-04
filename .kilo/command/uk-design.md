---
description: "Domain-driven screen design — design, fix, reconstruct, or audit a screen following the uk-design skill workflow (SoT: .claude/skills/uk-design)."
agent: code
---

Load the uk-design skill via the skill tool now and follow its mandatory workflow exactly.

MANDATORY WORKFLOW CHAIN:
DOMAIN → BOUNDED CONTEXT → ENTITY / VALUE OBJECT / ENUM → RELATIONSHIP → DOMAIN RULE / INVARIANT → DOMAIN SERVICE (if needed) → USE CASE / APPLICATION SERVICE → REQUEST DTO → RESULT DTO / VIEW MODEL → SCREEN → SCREEN ITEM → STATE → INTERACTION → UI / VISUAL

SCOPE — NOT JUST UI/UX:
uk-design is domain-driven screen design. Every screen item must have domain mapping, including:
- table (domain projection, not a generic UI component)
- table row / table column
- checkbox, select, filter, input, date picker, toggle, tab
- button (must map to a use case)
- modal, drawer
- chart (must map to analytical result or domain result)
- KPI/card, badge/status, pagination
- empty state, loading state, error state

Each item must be traceable:
Screen Item → Domain Meaning → DTO/View Model → Use Case / Query / Command → State → Interaction

Table must be treated as a domain projection, not a generic UI component.
Button must map to a use case.
Filter/select/checkbox/input must map to a request/query DTO.
Chart/KPI must map to an analytical result or domain result.
Mock data across screens must maintain domain consistency.

PRIORITY ORDER (DO NOT REVERSE):
1. Domain correctness
2. Business correctness
3. Entity / Value Object / Enum
4. Relationship
5. Domain Rule / Invariant
6. Domain Service (if needed)
7. Use Case
8. Request DTO
9. Result DTO / View Model
10. Screen mapping
11. Screen-item mapping
12. State
13. Interaction
14. Data consistency
15. UX
16. Accessibility
17. Visual design

DO NOT start with visual polish.
DO NOT treat uk-design as UI-only.
Do not invent business meaning when the domain is not yet defined — take it from investment-architecture or the equivalent SoT.

Arguments: $ARGUMENTS
