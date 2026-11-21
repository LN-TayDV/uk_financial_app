# Task Overhaul — Phase C Report (Tasks)

**Project:** Finora (`uk_financial_app`)
**Scope:** `.claude/work/tasks/` — 12 canonical task files P1–P12
**Date:** 2026-10-25
**Status:** Complete

---

## 1. Executive Summary

Audited all 12 task files in `.claude/work/tasks/`. Tasks already use canonical P1–P12 naming and directory structure is correct (`tasks/` contains only P1–P12 per `.claude/work/README.md`). Removed Kilo-specific references (kilo-tasks/STATUS.md, kilo-tasks/logs) and updated status cross-references. No production code touched.

| Metric | Before | After |
|--------|--------|-------|
| Total tasks | 12 | 12 |
| Canonical naming (P1–P12) | 12 | 12 |
| Kilo-tasks references | 3 (P1, P2, P9) | 0 |
| Legacy FIN-XXX references | Preserved (historical) | Preserved (historical) |
| DONE tasks | 5 (P1, P2, P3, P6, P7, P8) | 5 (unchanged) |
| TODO tasks | 3 (P4, P5, P9) | 3 (unchanged) |
| BLOCKED tasks | 4 (P10, P11, P12 + P9 waiting) | 4 (unchanged) |

---

## 2. Task-by-Task Status

| ID | Name | Status | Dependencies | Changes Made |
|----|------|--------|-------------|-------------|
| P1 | Repository & Architecture Discovery | DONE | — | kilo-tasks/STATUS.md → .claude/work/STATUS.md |
| P2 | T12 Domain & Design Audit (86 screens) | DONE | P1 | kilo-tasks/STATUS.md → .claude/work/STATUS.md |
| P3 | Screen Quality Scorecard (90% Gate) | DONE | P1, P2 | None |
| P4 | Shared Component Integration Map | TODO | P1 | None |
| P5 | Financial Formula Engine & Provenance | TODO | P1 | None |
| P6 | Python Backend & API Integration | DONE | P1 | None |
| P7 | Real Data, Lineage & Scientific Computing | DONE | P1 | None |
| P8 | MathML & Financial Information Presentation | DONE | P1, P3 | None |
| P9 | Screen Implementation & Gap Closure | TODO | P3, P4, P5, P6, P7, P8 | kilo-tasks/STATUS.md → .claude/work/STATUS.md |
| P10 | Controlled Promotion | TODO | P9 + user approval | None |
| P11 | Regression & Integration Verification | TODO | P10 | None |
| P12 | Independent Review & Release Readiness | TODO | P11 | None |

---

## 3. Changes Made

### P1-repository-discovery.md
- Line 18: `.claude/work/tasks/kilo-tasks/STATUS.md` → `.claude/work/STATUS.md`

### P2-domain-design-audit.md
- Line 18: `.claude/work/tasks/kilo-tasks/STATUS.md` → `.claude/work/STATUS.md`

### P9-gap-closure.md
- Line 31: `.claude/work/tasks/kilo-tasks/STATUS.md` → `.claude/work/STATUS.md`

### Tasks with no changes
P3, P4, P5, P6, P7, P8, P10, P11, P12 — no kilo-tasks or Kilo references found.

---

## 4. Preserved (Historical — Not Changed)

The following legacy references were intentionally preserved as they document the legacy→canonical mapping:

| Task | Legacy References Preserved |
|------|---------------------------|
| P1 | `P01-repo-discovery.md (T12 Prompt Pack)`, `FIN-P01-discovery.md (evidence)` |
| P2 | `P02-audit-domains.md (T12 Prompt Pack)`, `FIN-P02-audit-domains.md (evidence)` |
| P3 | `P03-quality-scorecard.md (T12 Prompt Pack)`, `FIN-P03-quality-scorecard.md (evidence)` |
| P4 | `P04-shared-component-integration.md (T12 Prompt Pack)`, `FIN-005`, `FIN-006` |
| P5 | `P05-formula-engine.md (T12 Prompt Pack)`, `FIN-016` |
| P6 | `P06-backend-api-integration.md (T12 Prompt Pack)`, `FIN-P06` |
| P7 | `P07-data-realness.md (T12 Prompt Pack)`, `FIN-006`, `FIN-004` |
| P8 | `P08-mathml-presentation.md (T12 Prompt Pack)`, `FIN-005` |
| P9 | `T02–T12 (merged)`, `FIN-002, 003, 004, 007, 010, 012, 013, 016, 018, 019` |
| P10 | `PROTOTYPE-LAW.md §8`, `T12 F-10` |
| P11 | `T01`, `T04` |
| P12 | `T12 final verification`, `IFWST/Cát Truồi model` |

---

## 5. Kilo-tasks Archive (Preserved — Not Deleted)

`.claude/work/kilo-tasks/` is preserved as an archive per `.claude/work/README.md`:
> "Hệ thống task cũ (T01–T12, P01–P12 trong kilo-tasks/) — archive, không xóa"

No files in kilo-tasks/ were modified or deleted. Tasks P1–P12 no longer reference kilo-tasks/STATUS.md.

---

## 6. Dependency Graph (Unchanged)

```
P1  →  P2, P3, P4, P5, P6, P7
P2  →  P3
P1,P2 → P3
P1 → P4, P5, P6, P7
P3 → P8
P3,P4,P5,P6,P7,P8 → P9
P9 → P10
P10 → P11
P11 → P12
```

---

## 7. Verification Checklist

- [x] All 12 task files use canonical P1–P12 naming
- [x] No kilo-tasks/STATUS.md references remain (3 removed)
- [x] No Kilo-specific command references remain in tasks
- [x] Legacy FIN-XXX mappings preserved as historical documentation
- [x] kilo-tasks/ archive preserved (not deleted)
- [x] .claude/work/tasks/ contains only P1–P12 (per README.md)
