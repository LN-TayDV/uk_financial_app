# DDD Reference Knowledge — archive/docs/ddd/

> **Purpose:** Reference knowledge extracted from the source book. NOT a runtime skill.
> **Source:** `Learning Domain-Driven Design` by Vlad Khononov (O'Reilly, 2022).
> ISBN 978-1-098-10013-1 · First Edition October 2021 · Copyright © 2022 Vladislav Khononov.
> Errata: http://oreilly.com/catalog/errata.csp?isbn=9781098100131
> **Extracted:** 2026-10-03 · full text: `book_full_text.md` (340 pages).

## ⚠️ Copyright — reference only, do not redistribute

`book_full_text.md` and the source PDF are a verbatim reproduction of a copyrighted
O'Reilly title. They exist locally for verification only. Do not copy, quote at length,
or redistribute them, and do not commit them to a shared remote. See
`../doc-catalog.md` §Open Actions for the outstanding removal decision.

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
| `reference/03-boundary.md` | Bounded Context · BC size heuristic · BC vs Subdomain · Physical Boundary · Ownership Boundary · Semantic Domains |
| `reference/04-context-map.md` | Upstream/Downstream · Conformist · ACL · Shared Kernel · OHS · Published Language · Separate Ways |
| `reference/05-tactical-model.md` | Entity · Value Object · Aggregate · Aggregate Root · Domain Service |
| `reference/06-events-commands-queries.md` | Command · Domain Event · Query · Projection · Read Model · Policy |
| `reference/07-logic-placement.md` | Where business logic belongs (Entity vs Service vs App vs Infra) |
| `reference/08-discovery.md` | EventStorming (Ch12) · Context Mapping (Ch4) · 2 external methods pending verification |
| `reference/09-architecture.md` | Layered · Ports & Adapters · CQRS · Outbox · Saga · Process Manager |
| `reference/10-anti-patterns.md` | Big Ball of Mud · Anemic Model · Primitive Obsession · CRUD = Domain |
| `reference/11-decision-tree.md` | Subdomain-type → pattern → architecture → test decision logic |
| `reference/12-validation.md` | How to validate a model is correct |
| `DOMAIN-DESIGN-FRAMEWORK.md` | **HOW TO DESIGN A DOMAIN** — the master decision document |

## Source traceability

### Page-number convention (mandatory)

The book has two numbering systems. **Always state which one you mean.**

| Form | Meaning | Use |
|---|---|---|
| `Ch6 printed p84-90` | page number as printed in the book | **default — always use this** |
| `PDF p. Z` | page number in `e779b302-*.pdf` | only for technical verification |

Conversion (verified across Ch1–Ch13): **`PDF page = printed page + 26`** for the Arabic
section. Front matter uses roman numerals with a different offset.

Bare `p.84` is **ambiguous and not allowed**.

### Rule provenance classes

Every rule carries a `SOURCE:` marker in exactly one of these classes. Book chapters may only
be cited when the passage was verified to exist.

| Class | Marker | Meaning |
|---|---|---|
| Book-supported | `SOURCE: Ch6 printed p84-90` | verified against the book text |
| Project-authored | `SOURCE: PROJECT` | written by this project; the book does **not** contain it |
| Needs external source | `SOURCE LOCATION: NEEDS EXTERNAL VERIFICATION` | method is real but absent from this book; no citation asserted |
| Needs verification | `SOURCE LOCATION: NEEDS VERIFICATION` | book passage not yet located with confidence |

**`SOURCE: Prompt §NN` is not a valid class.** A conversation prompt is not a document and is
never citable. 8 rules previously carried it; all have been reclassified.

### Two limits of this book, worth knowing before citing it

1. **The book has no Screen/UI concept.** The word "screen" occurs **once** in 340 pages
   (printed p76, a passing reference). Every `Screen ...` rule here is therefore
   `SOURCE: PROJECT`, not book-derived — including `AP-06`, `AP-07`, `V-09`, `V-10`, and
   Step 10 of the decision tree.
2. **The book is a secondary source.** It is a single-author practitioner narrative. The
   canonical authority it derives from is Evans (2003), which is **not** held in this archive.
   Rating: ★★★★.