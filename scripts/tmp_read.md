# Finora Work â€” Workflow Guide (Outside Tasks)

> **Nguá»“n chÃ­nh thá»©c duy nháº¥t** cho workflow Finora â†’ `uk.fn` production.
> ThÆ° má»¥c nÃ y chá»©a tÃ i liá»‡u hÆ°á»›ng dáº«n chung, checkpoint, roadmap vÃ  evidence.
> ThÆ° má»¥c `.claude/work/tasks/` chá»‰ chá»©a file task canonical P1â€“P12.

---

## Cáº¥u trÃºc thÆ° má»¥c

```
.claude/work/
â”œâ”€â”€ README.md              â† File nÃ y (hÆ°á»›ng dáº«n workflow)
â”œâ”€â”€ CHECKPOINT.md          â† Tráº¡ng thÃ¡i thá»±c thi (single source of truth)
â”œâ”€â”€ ROADMAP.md             â† Dependency graph P1â†’P12, hard gates, legacy mapping
â”œâ”€â”€ STATUS.md              â† Status tracker chi tiáº¿t tá»«ng task
â”œâ”€â”€ evidence/              â† Báº±ng chá»©ng tá»«ng phase (P01â€“P12)
â”‚   â”œâ”€â”€ FIN-P01-discovery.md
â”‚   â”œâ”€â”€ P02-audit-domains.md
â”‚   â”œâ”€â”€ P03-quality-scorecard.md
â”‚   â”œâ”€â”€ P04-shared-component-integration.md
â”‚   â”œâ”€â”€ P05-formula-engine.md
â”‚   â”œâ”€â”€ P06-backend-api-integration.md
â”‚   â”œâ”€â”€ P07-data-realness.md
â”‚   â””â”€â”€ P08-mathml-presentation.md
â”œâ”€â”€ kilo-tasks/            â† Há»‡ thá»‘ng task cÅ© (T01â€“T12, P01â€“P12 trong kilo-tasks/) â€” archive, khÃ´ng xÃ³a
â”‚   â”œâ”€â”€ README.md
â”‚   â”œâ”€â”€ STATUS.md
â”‚   â”œâ”€â”€ tasks/
â”‚   â””â”€â”€ evidence/
â””â”€â”€ tasks/                 â† Chá»‰ chá»©a task canonical P1â€“P12
    â”œâ”€â”€ P1-repository-discovery.md
    â”œâ”€â”€ P2-domain-design-audit.md
    â”œâ”€â”€ P3-quality-scorecard.md
    â”œâ”€â”€ P4-shared-component-integration.md
    â”œâ”€â”€ P5-formula-engine.md
    â”œâ”€â”€ P6-backend-api-integration.md
    â”œâ”€â”€ P7-data-realness.md
    â”œâ”€â”€ P8-mathml-presentation.md
    â”œâ”€â”€ P9-gap-closure.md
    â”œâ”€â”€ P10-controlled-promotion.md
    â”œâ”€â”€ P11-regression-verification.md
    â””â”€â”€ P12-independent-review.md
```

---

## Quick Start (Phase Execution Protocol)

### Äiá»u kiá»‡n tiÃªn quyáº¿t

1. Äá»c `.claude/work/ROADMAP.md` (dependency graph Ä‘áº§y Ä‘á»§)
2. Äá»c `.claude/work/CHECKPOINT.md` (tráº¡ng thÃ¡i hiá»‡n táº¡i)

### Tráº¡ng thÃ¡i hiá»‡n táº¡i (2026-10-25)

| Phase | TÃªn | Status | Dependencies |
|-------|-----|--------|--------------|
| P1 | Repository & Architecture Discovery | DONE | â€” |
| P2 | T12 Domain & Design Audit (86 screens) | DONE | P1 |
| P3 | Screen Quality Scorecard (90% Gate) | DONE | P1, P2 |
| P4 | Shared Component Integration Map | READY | P1 |
| P5 | Financial Formula Engine & Provenance | READY | P1 |
| P6 | Python Backend & API Integration | DONE | P1 |
| P7 | Real Data, Lineage & Scientific Computing | DONE | P1 |
| P8 | MathML & Financial Information Presentation | DONE | P1, P3 |
| P9 | Screen Implementation & Gap Closure | BLOCKED | P3, P4, P5, P6, P7, P8 |
| P10 | Controlled Promotion | BLOCKED | P9 + user approval |
| P11 | Regression & Integration Verification | BLOCKED | P10 |
| P12 | Independent Review & Release Readiness | BLOCKED | P11 |

**CÃ¡c phase cÃ³ thá»ƒ cháº¡y ngay: P4 hoáº·c P5** (cáº£ hai chá»‰ phá»¥ thuá»™c P1 Ä‘Ã£ DONE).

---

## CÃ¡ch cháº¡y má»™t phase (trong phiÃªn Claude má»›i)

Khi user yÃªu cáº§u cháº¡y `Pn`:

1. Äá»c `.claude/work/tasks/00-shared-contract.md`
2. Äá»c `.claude/work/CHECKPOINT.md`
3. Äá»c Ä‘Ãºng file Ä‘á»‹nh nghÄ©a phase: `.claude/work/tasks/Pn-....md`
4. Äá»c cÃ¡c evidence liÃªn quan táº¡i `.claude/work/evidence/`
5. Kiá»ƒm tra `git status` vÃ  `git diff`
6. Thá»±c hiá»‡n cÃ´ng viá»‡c theo task file
7. Cháº¡y kiá»ƒm thá»­, cáº­p nháº­t checkpoint, bÃ¡o cÃ¡o káº¿t quáº£

### VÃ­ dá»¥ cháº¡y P4

```
# Kilo Ä‘á»c file task:
.claude/work/tasks/P4-shared-component-integration.md
```

### VÃ­ dá»¥ cháº¡y P5

```
# Kilo Ä‘á»c file task:
.claude/work/tasks/P5-formula-engine.md
```

---

## Hard Gates (KhÃ´ng thá»ƒ bÃ¹ báº±ng Ä‘iá»ƒm sá»‘)

| Gate | YÃªu cáº§u | Ãp dá»¥ng |
|------|---------|---------|
| Q1 | Domain fidelity â‰¥ 3/4 | Táº¥t cáº£ FULL/PARTIAL |
| Q2 | Backend wiring (service import) | Táº¥t cáº£ mÃ n consume backend |
| Q3 | Formula provenance (#N â†’ FormulaCatalog) | Táº¥t cáº£ mÃ n cÃ´ng thá»©c |
| Q4 | i18n vi/en parity (0 lá»‡ch) | Táº¥t cáº£ mÃ n i18n |
| Q5 | Test coverage â‰¥ 1 *.test.ts | Táº¥t cáº£ promotion candidate |
| Q6 | vue-tsc --noEmit PASS | Táº¥t cáº£ VM/.vue Ä‘Ã£ sá»­a |
| Q7 | No console.log debug | Táº¥t cáº£ file Ä‘Ã£ sá»­a |
| Q8 | No SHELL screen promoted | 18 mÃ n SHELL |
| U1â€“U17 | LAW.md MUST/MUST NOT | Táº¥t cáº£ mÃ n production (P09â€“P12) |

---

## Ranh giá»›i báº£o há»™ (Production Gate)

| Khu vá»±c | Quyá»n | Ghi chÃº |
|---------|-------|---------|
| `.claude/work/tasks/` | âœ… FULL | Chá»‰ task canonical P1â€“P12 |
| `.claude/screens/` | âŒ READ-ONLY | Immutable reference |
| `uk.vue` | âŒ READ-ONLY (cho Ä‘áº¿n P4/P9) | Shared component lib |
| `uk.core` | âŒ READ-ONLY (cho Ä‘áº¿n P9) | Backend |
| `uk.fn/fn.ctx` | âŒ READ-ONLY | FormulaCatalog SSOT |
| `uk.fn/fn.web/view/` | âŒ FORBIDDEN (cho Ä‘áº¿n P10 approval) | Production target |
| `scripts/` | âŒ READ-ONLY | Data scripts |

**KhÃ´ng tá»± sá»­a `uk.fn`. KhÃ´ng tá»± promote vÃ o production trÆ°á»›c khi user phÃª duyá»‡t rÃµ rÃ ng.**

---

## Tiáº¿p sau khi giÃ¡n Ä‘oáº¡n phiÃªn

1. Äá»c `.claude/work/CHECKPOINT.md` cho tráº¡ng thÃ¡i hiá»‡n táº¡i
2. Äá»c `.claude/work/STATUS.md` cho chi tiáº¿t task cuá»‘i cÃ¹ng
3. Äá»c `.claude/work/evidence/P{last}-*.md` cho ngá»¯ cáº£nh
4. Resume tá»« phase READY tiáº¿p theo

---

## Legacy Mapping (Há»‡ thá»‘ng cÅ© â†’ Official)

| Há»‡ thá»‘ng cÅ© | PhÃ¢n loáº¡i | Ãnh xáº¡ sang |
|-------------|-----------|-------------|
| T01â€“T12 | SUPERSEDED / MERGE_INTO_TASK | P1â€“P12 |
| FIN-001â€“FIN-019 | KEEP_CANONICAL / MERGE_INTO_TASK | P1â€“P12 |
| P01â€“P12 (T12 Pack) | REPLACED | P1â€“P12 (this workspace) |

Chi tiáº¿t táº¡i `.claude/work/ROADMAP.md` Â§Task Classification.

---

## Governance References

- `.claude/CLAUDE.md` â†’ `.claude/governance/AGENTS.md` â†’ `fn-router.md` â†’ `LAW.md`
- `.claude/screens/` = REFERENCE ONLY (immutable, khÃ´ng táº¡o/sá»­a/xÃ³a)
- `uk.fn/fn.web/view/` = EMPTY, Ä‘Æ°á»£c báº£o há»™ cho Ä‘áº¿n khi P10 user approval
- FormulaCatalog = `uk.fn/fn.ctx/fml/dom/formula/` (SSOT #1â€“521)
- 3 SÃ¡ch tÃ i chÃ­nh = `.claude/knowledge/books/` (Ä‘Ã£ kiá»ƒm tra inventory)

---

## Contact / Escalation

- **Phase bá»‹ block**: Kiá»ƒm tra `.claude/work/CHECKPOINT.md` cho blocker cá»¥ thá»ƒ
- **Tranh cháº¥p pháº¡m vi**: Tham kháº£o `.claude/work/tasks/00-shared-contract.md` Â§0.6
- **Khoáº£ng trá»‘ng nghiá»‡p vá»¥**: Escalate lÃªn `investment-architecture` skill
- **Violation LAW UI**: Tham kháº£o `LAW.md` U1â€“U17

---

**Cáº­p nháº­t láº§n cuá»‘i**: 2026-10-25 (Phase A consolidation hoÃ n thÃ nh)
**Next Review**: Sau khi P4/P5 thá»±c thi
