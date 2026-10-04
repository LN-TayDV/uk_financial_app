---
description: "Code scaffolding cho domain layer (entity, VO, enum, aggregate, ALGO-XXX, service method) từ SPEC.md §9 + entity/design.md + usecase/UC-*.md. KHÔNG đụng UI. Chạy SAU khi HTML mock đã PASS uk-review (SoT: .claude/skills/uk-code-domain)."
agent: code
---

Load the uk-code-domain skill via the skill tool now and follow its mandatory workflow exactly.

uk-code-domain scaffolds the domain layer (entity, VO, enum, aggregate, ALGO-XXX, service method) from:
- SPEC.md §9 API/DTO
- entity/design.md
- usecase/UC-*.md (produced by uk-business)

Output: TypeScript/Vue code in domain/. NEVER touches UI.
Runs AFTER the uk-design HTML mock has PASSED uk-review.

IMPLEMENTATION ONLY — this skill does NOT decide:
- Entity / Value Object / Aggregate / Bounded Context
- Domain Service / Domain Event / Domain boundaries

Those decisions MUST already exist in domain design artifacts produced by uk-business / investment-architecture.

Arguments: $ARGUMENTS
