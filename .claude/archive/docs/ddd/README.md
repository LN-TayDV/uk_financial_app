# DDD Reference Knowledge — archive/docs/ddd/

> **Purpose:** Reference knowledge extracted from the source book. NOT a runtime skill.
> **Source:** `Learning Domain-Driven Design` by Vlad Khononov (O'Reilly, 2022).
> **Extracted:** 2026-10-03 · full text: `book_full_text.md` (340 pages).

## Role in the project

```
BOOK
  ↓
DDD KNOWLEDGE EXTRACTION
  ↓
.claude/archive/docs/ddd/          ← THIS DIRECTORY (REFERENCE)
  │
  ├── reference/                   ← concepts, decision rules, methods
  │
  └── (reference only — NOT absorbed wholesale into)
        ↓
.claude/skills/uk-design/          ← only rules Screen Design actually needs
```

`uk-design` does **not** absorb the whole of DDD. It absorbs only the subset that
answers: *"What domain rule must I know before I design this screen?"*

## Files

| File | Covers |
|---|---|
| `reference/01-principles.md` | PRINCIPLE · CONCEPT · RELATIONSHIP · TRADE-OFF · ANTI-PATTERN · VALIDATION |
| `reference/02-strategic-design.md` | Domain · Subdomain (Core/Supporting/Generic) · Capability · Strategy |
| `reference/03-boundary.md` | Domain Boundary · Subdomain Boundary · Bounded Context · Ownership |
| `reference/04-context-map.md` | Upstream/Downstream · Conformist · ACL · Shared Kernel · OHS · Published Language · Separate Ways |
| `reference/05-tactical-model.md` | Entity · Value Object · Aggregate · Aggregate Root · Domain Service |
| `reference/06-events-commands-queries.md` | Command · Domain Event · Query · Projection · Read Model · Policy |
| `reference/07-logic-placement.md` | Where business logic belongs (Entity vs Service vs App vs Infra) |
| `reference/08-discovery.md` | EventStorming · Domain Storytelling · Example Mapping · Context Mapping |
| `reference/09-architecture.md` | Layered · Ports & Adapters · CQRS · Outbox · Saga · Process Manager |
| `reference/10-anti-patterns.md` | Big Ball of Mud · Anemic Model · Primitive Obsession · CRUD = Domain |
| `reference/11-decision-tree.md` | Subdomain-type → pattern → architecture → test decision logic |
| `reference/12-validation.md` | How to validate a model is correct |
| `DOMAIN-DESIGN-FRAMEWORK.md` | **HOW TO DESIGN A DOMAIN** — the master decision document |

## Source traceability

Every rule carries `SOURCE:` (book chapter/section) or `SOURCE LOCATION: NEEDS VERIFICATION`.
No invented chapter/page numbers.