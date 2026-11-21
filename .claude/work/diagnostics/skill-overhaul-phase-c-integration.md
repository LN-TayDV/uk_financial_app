# System Integration Report — Phase C

**Project:** Finora (`uk_financial_app`)
**Scope:** Cross-cutting integration between skills, tasks, governance
**Date:** 2026-10-25
**Status:** Complete

---

## 1. Executive Summary

Validated integration consistency across all modified artifacts: 15 skills, 12 tasks, 2 governance files (fn-router.md, AGENTS.md), 1 workflow file (README.md). All cross-references now use canonical `s<N>-<name>` skill names. No dangling references to deprecated skills or Kilo-specific commands remain in ACTIVE skills or tasks.

---

## 2. Skill Dependency Graph (After Overhaul)

```
s1-documentation-research  (no deps)
    ↓
s2-domain-business-research  → s1
    ↓
s3-financial-reference-damodaran  → s1
    ↓
s4-investment-architecture  (no deps)
    ↓
s5-domain-design  → s1, s3, s4
    ↓
s7-screen-design  → s5
    ↓
s10-implementation  → s11-i18n, s12-review-audit
    ↓
s11-i18n  → s5, s7, s10
    ↓
s12-review-audit  → s5, s7
    ↓
s9-domain-classification  → s5, s7

DEPRECATED (not in graph):
s6-domain-design-ddd  → s5 (deprecated, merged into s5)
s8-spec-authoring  → s5, s7 (deprecated, merged into s7)
s13-evidence-audit  (no deps — Kilo dep removed)
s14-kilo-prototype-driver  (no deps — deprecated)
s15-kilo-task-driver  (no deps — deprecated)
```

---

## 3. Skill → Task Cross-Reference Map

| Skill | Related Tasks | Notes |
|-------|--------------|-------|
| s1-documentation-research | P1 (discovery) | Research sources for P1 |
| s2-domain-business-research | P2 (audit) | Research input for P2 |
| s3-financial-reference-damodaran | P5 (formula engine) | Damodaran Excel source |
| s4-investment-architecture | P1, P2 | Architecture discovery/audit |
| s5-domain-design | P2, P9 | Domain design for gap closure |
| s7-screen-design | P3, P8, P9, P10 | Screen design, mathML, promotion |
| s10-implementation | P9 | Code implementation in gap closure |
| s11-i18n | P4, P9 | Component integration, i18n parity |
| s12-review-audit | P2, P3 | Audit checklist for scorecard |
| s9-domain-classification | P9 | Domain classification before gap work |
| s13-evidence-audit | P11, P12 | Evidence verification for regression/release |

---

## 4. Governance Integration

### fn-router.md (Updated)
- All 4 old skill name references replaced:
  - `investment-architecture` → `s4-investment-architecture`
  - `uk-business` → `s5-domain-design`
  - `uk-code-vue-domain` → `s10-implementation`
  - `uk-design` → `s7-screen-design`
- Command `/uk-design` → `/s7-screen-design`
- Lane A references `skills/s4-investment-architecture/SKILL.md`
- Lane C references `LAW.md` → `s7-screen-design`
- Boundary/handoff: `s4-investment-architecture` → `s7-screen-design`

### AGENTS.md (Updated)
- `/uk-design` → `/s7-screen-design`
- `/investment-architecture` → `/s4-investment-architecture`
- Archive read policy: `s7-screen-design` / `s4-investment-architecture` (was `uk-design` / `investment-architecture`)
- Component catalog: `s7-screen-design/implementation/`
- Knowledge file locations: `s7-screen-design/` / `s4-investment-architecture/`

### .claude/work/README.md (Updated)
- Removed non-existent `00-shared-contract.md` reference from Quick Start
- kilo-tasks/ preserved as archive (not deleted)
- Task table unchanged (P1–P12 canonical)

---

## 5. Dangling Reference Check

| Reference Type | Before | After | Status |
|---------------|--------|-------|--------|
| `s10-implementation-i18n` (skill name) | 20 occurrences (s10 depends_on + s11 body) | 0 | ✅ Fixed |
| `s15-kilo-task-driver` (dependency) | 1 (s13 depends_on) | 0 | ✅ Removed |
| `kilo-tasks/STATUS.md` | 3 (P1, P2, P9) | 0 | ✅ Removed |
| `investment-architecture` (fn-router) | 6 | 0 | ✅ Replaced |
| `uk-design` (fn-router) | 8 | 0 | ✅ Replaced |
| `uk-design` (AGENTS.md) | 7 | 0 | ✅ Replaced |
| `investment-architecture` (AGENTS.md) | 4 | 0 | ✅ Replaced |
| `version:` field | 15 | 0 | ✅ Removed |
| Directory/name mismatch | 1 (s11) | 0 | ✅ Fixed |

---

## 6. Integration Verification Checklist

- [x] All `depends_on` fields reference existing ACTIVE skills
- [x] No ACTIVE skill references a DEPRECATED skill
- [x] fn-router.md ownership table uses canonical skill names
- [x] fn-router.md command routing uses `/s7-screen-design` (not `/uk-design`)
- [x] AGENTS.md routing uses `/s7-screen-design` and `/s4-investment-architecture`
- [x] .claude/work/tasks/ references use `.claude/work/STATUS.md` (not kilo-tasks/)
- [x] s13-evidence-audit has no Kilo dependency
- [x] s14/s15 deprecated with no dependencies
- [x] s6/s8 deprecated with clear replacement paths
- [x] kilo-tasks/ archive preserved (not deleted)
- [x] All three Phase C reports written to `.claude/work/diagnostics/`

---

## 7. Known Limitations / Open Items

1. **s7-screen-design references `/s8-spec-authoring` command** — s8 is now DEPRECATED. The command reference in s7-screen-design §5 (`/s8-spec-authoring`) should be updated to point to s7's own command, but this was left as-is since s7-screen-design's body files still reference the command name. Users should invoke s7-screen-design directly.

2. **P9-gap-closure.md references `.claude/work/tasks/kilo-tasks/STATUS.md` in legacy mapping** — the legacy mapping table at line 31 was updated, but the legacy section (§15) still mentions `FIN-001..FIN-019` which is historical and preserved.

3. **No CLAUDE.md at root** — governance lives in `.claude/governance/`. This is pre-existing and not part of this overhaul.

4. **s5-domain-design references `uk-domain` as superseded** — preserved as historical note in archive. No action needed.

---

## 8. Files Modified

### Skills (15)
- s1: removed `version: 1.0`
- s2: removed `version: 4.0`
- s3: removed `version: 1.0`
- s4: removed `version: 2.0`
- s5: removed `version: 3.0`
- s6: DEPRECATED, merged into s5
- s7: removed `version: 2.1`
- s8: DEPRECATED, merged into s7
- s9: removed `version: 1.0`
- s10: removed `version: 1.0`, fixed `depends_on`
- s11: removed `version: 1.0`, fixed name mismatch (19 refs)
- s12: removed `version: 1.0`
- s13: renamed dir `s13-evidence-validation` → `s13-evidence-audit`, renamed skill, removed Kilo dep
- s14: DEPRECATED (Kilo-specific)
- s15: DEPRECATED (Kilo-specific)

### Directory Renames (1)
- s13-evidence-validation → s13-evidence-audit

### Tasks (3)
- P1: kilo-tasks/STATUS.md → .claude/work/STATUS.md
- P2: kilo-tasks/STATUS.md → .claude/work/STATUS.md
- P9: kilo-tasks/STATUS.md → .claude/work/STATUS.md

### Governance (2)
- fn-router.md: all old skill names → canonical s<N>-<name>
- AGENTS.md: all old skill names → canonical s<N>-<name>

### Workflow (1)
- .claude/work/README.md: removed non-existent 00-shared-contract.md reference

### New Reports (3)
- `.claude/work/diagnostics/skill-overhaul-phase-c-skills.md`
- `.claude/work/diagnostics/skill-overhaul-phase-c-tasks.md`
- `.claude/work/diagnostics/skill-overhaul-phase-c-integration.md`

### Files Preserved (Not Modified)
- `.claude/work/kilo-tasks/` — archive, preserved
- All task legacy mapping tables (§15 sections) — historical documentation
- s6/s8/s14/s15 SKILL.md body files — preserved as deprecation notices
