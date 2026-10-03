# Memory Index

- [uk-damodaran skill](skills/uk-damodaran/SKILL.md) — Phân tích Excel → DDD Domain Model
- [Damodaran Extraction Matrix](archive/docs/excel/EXTRACTION_MATRIX.md) — 41 files, 4 artifacts
- [Financial Concept Catalog](archive/docs/excel/FINANCIAL_CONCEPT_CATALOG.md) — 40+ concepts
- [DDD Domain Map](archive/docs/excel/DDD_DOMAIN_MAP.md) — 15 bounded contexts
- [Concept Relationship Graph](archive/docs/excel/CONCEPT_RELATIONSHIP_GRAPH.md) — DCF chain, WACC, EVA, LBO, Real Options
- [Investment Architecture](skills/investment-architecture/ARCHITECTURE.md) — Full system architecture
- [Investment Skills](skills/investment-architecture/) — fn-damodaran, uk-business, uk-design
- [FN Formula Reference](fn-formula.md) — Tổng hợp công thức tài chính

---

## Project Context

- **Owner:** PC
- **Project:** uk_financial_app — Investment Analysis System (Vietnamese)
- **Framework:** DDD (Domain-Driven Design)
- **UI:** HTML-based screens (UK design system)
- **Excel Source:** Damodaran NYU Stern (41 files)
- **Language:** Vietnamese (primary), English (labels)

## Damodaran Excel → Domain Pipeline

```
Damodaran Excel (41 files)
    ↓ [uk-damodaran]
EXTRACTION_MATRIX.md          — File inventory, sheet architecture, formula chains
FINANCIAL_CONCEPT_CATALOG.md  — 40+ concepts with definitions, formulas, sources
DDD_DOMAIN_MAP.md             — 15 bounded contexts, entities, VOs, services, events
CONCEPT_RELATIONSHIP_GRAPH.md — DCF pipeline, WACC, EVA, LBO, Real Options chains
    ↓ [uk-business]
Domain detail design
    ↓ [uk-design]
HTML screens
    ↓ [uk-code-*]
Implementation
```
