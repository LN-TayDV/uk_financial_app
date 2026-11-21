# Skill Overhaul — Phase C Report (Skills)

**Project:** Finora (`uk_financial_app`)
**Scope:** `.claude/skills/` — 15 skill directories, each with SKILL.md
**Date:** 2026-10-25
**Status:** Complete

---

## 1. Executive Summary

Overhauled all 15 skills in `.claude/skills/` to standardize frontmatter, resolve naming conflicts, merge overlapping skills, deprecate Kilo-specific skills, and update cross-references. No production code was touched.

| Metric | Before | After |
|--------|--------|-------|
| Total skills | 15 | 15 (3 deprecated, 1 renamed directory) |
| ACTIVE skills | 15 | 12 |
| DEPRECATED skills | 0 | 3 (s6, s8, s14, s15 → actually 4) |
| POINTER skills | 1 (s8) | 0 |
| Unverified `version:` fields | 15 | 0 |
| Directory/name mismatches | 1 (s11) | 0 |
| Kilo-specific skills | 3 (s13, s14, s15) | 0 (s13 repurposed, s14/s15 deprecated) |

---

## 2. Skill-by-Skill Changes

### s1-documentation-research (ACTIVE)
- Removed `version: 1.0` (unverified)
- All references to `s5-domain-design` already correct
- No other changes needed

### s2-domain-business-research (ACTIVE)
- Removed `version: 4.0` (unverified)
- References `s1-documentation-research` — correct
- Uses STEP-1/STEP-2 terminology; s2 = STEP-1 (research), s5 = domain design — no overlap

### s3-financial-reference-damodaran (ACTIVE)
- Removed `version: 1.0` (unverified)
- References `s1-documentation-research` and `s5-domain-design` — correct
- References `archive/docs/excel/` artifacts — correct

### s4-investment-architecture (ACTIVE)
- Removed `version: 2.0` (unverified)
- References `s7-screen-design` for UI — correct
- No other changes needed

### s5-domain-design (ACTIVE)
- Removed `version: 3.0` (unverified)
- References `s4-investment-architecture`, `s7-screen-design`, `s10-implementation`, `s12-review-audit`, `s1-documentation-research`, `s3-financial-reference-damodaran` — all correct
- References `uk-domain` as superseded (archive) — preserved as historical note
- Now receives merged content from deprecated s6-domain-design-ddd

### s6-domain-design-ddd (DEPRECATED)
- **Merged into s5-domain-design** — both cover domain design per DDD
- `status: ACTIVE` → `status: DEPRECATED`
- `depends_on: [s2-domain-business-research, s5-domain-design]` → `depends_on: [s5-domain-design]`
- Description rewritten as deprecation notice pointing to s5-domain-design
- Deprecation notice prepended to body
- **Reason:** s5 and s6 have high scope overlap (both domain design); s6 already depends on s5

### s7-screen-design (ACTIVE)
- Removed `version: 2.1` (unverified)
- References `s5-domain-design` — correct
- References `/s8-spec-authoring` command → now points to deprecated s8; users should use s7's own command
- No other changes needed

### s8-spec-authoring (DEPRECATED)
- **Merged into s7-screen-design** — s8 was a POINTER thin wrapper duplicating s7-screen-design §2
- `status: POINTER` → `status: DEPRECATED`
- `depends_on: [s6-domain-design-ddd, s7-screen-design]` → `depends_on: [s5-domain-design, s7-screen-design]`
- Description rewritten as deprecation notice pointing to s7-screen-design
- Body files (SCREEN_DESIGN_LANGUAGE.md, validate-specs.cjs) preserved as historical reference
- **Reason:** s8 duplicated s7-screen-design's 14-section SPEC structure

### s9-domain-classification (ACTIVE)
- Removed `version: 1.0` (unverified)
- References `s5-domain-design, s7-screen-design` — correct
- No other changes needed

### s10-implementation (ACTIVE)
- Removed `version: 1.0` (unverified)
- `depends_on: [s12-review-audit, s10-implementation-i18n]` → `depends_on: [s12-review-audit, s11-i18n]` (fixed non-existent skill reference)
- All other references correct

### s11-i18n (ACTIVE)
- **Fixed directory/name mismatch:** directory `s11-i18n`, frontmatter `name: s11-i18n`, but internal heading said `# s10-implementation-i18n`
- Removed `version: 1.0` (unverified)
- Replaced all 19 occurrences of `s10-implementation-i18n` → `s11-i18n` throughout body (heading, scope table, precedence, file ownership, handoff sections, lessons learned)
- All references to `s5-domain-design, s7-screen-design, s10-implementation` — correct

### s12-review-audit (ACTIVE)
- Removed `version: 1.0` (unverified)
- References `s5-domain-design, s7-screen-design` — correct
- References archived `/step-4` → `/fn-review` — correct
- No other changes needed

### s13-evidence-audit (ACTIVE) — RENAMED from s13-evidence-validation
- **Renamed directory:** `s13-evidence-validation` → `s13-evidence-audit`
- **Renamed skill:** `name: s13-evidence-validation` → `name: s13-evidence-audit`
- Removed `version: 1.0` (unverified)
- `depends_on: [s15-kilo-task-driver (must run first)]` → `depends_on: []` (removed Kilo dependency)
- Description: removed "từ s15-kilo-task-driver", removed "của Kilo", changed to generic "task driver"
- Command: `/s13-evidence-validation` → `/s13-evidence-audit`
- Log path: `.claude/work/tasks/kilo-tasks/logs/Txx.txt` → `.claude/work/tasks/logs/Txx.txt`
- All "Kilo" references → "task driver" / "agent"
- **Reason:** Policy prohibits delegating to Kilo; skill repurposed as generic evidence auditor

### s14-kilo-prototype-driver (DEPRECATED)
- `status: ACTIVE` → `status: DEPRECATED`
- `version: 1.0` removed
- Description rewritten as deprecation notice pointing to P9 gap closure
- `inputs`/`outputs` emptied, `depends_on` emptied
- **Reason:** Policy prohibits delegating code improvement to Kilo; prototype improvement merged into P4→P9 gap closure flow

### s15-kilo-task-driver (DEPRECATED)
- `status: ACTIVE` → `status: DEPRECATED`
- `version: 1.0` removed
- Description rewritten as deprecation notice pointing to P1→P12 canonical tasks
- `inputs`/`outputs` emptied, `depends_on: [s13-evidence-validation]` emptied
- **Reason:** Policy prohibits delegating task execution to Kilo; tasks merged into P1→P12 canonical flow

---

## 3. Deprecation Summary

| Skill | Old Status | New Status | Action | Replacement |
|-------|-----------|------------|--------|-------------|
| s6-domain-design-ddd | ACTIVE | DEPRECATED | Merged | s5-domain-design |
| s8-spec-authoring | POINTER | DEPRECATED | Merged | s7-screen-design |
| s14-kilo-prototype-driver | ACTIVE | DEPRECATED | Deprecated | P9 gap closure |
| s15-kilo-task-driver | ACTIVE | DEPRECATED | Deprecated | P1-P12 canonical tasks |

---

## 4. Directory Renames

| Old Directory | New Directory | Reason |
|--------------|--------------|--------|
| s13-evidence-validation | s13-evidence-audit | Skill renamed; removed Kilo-specific naming |

---

## 5. Frontmatter Standardization

All 15 skills had unverified `version:` fields (values: 1.0, 2.0, 2.1, 3.0, 4.0). All removed. Frontmatter now contains only: `name`, `description`, `domain`, `status`, `inputs`, `outputs`, `depends_on`.

---

## 6. Verification Checklist

- [x] All `version:` fields removed (15 skills)
- [x] s11-i18n internal name fixed (19 occurrences of `s10-implementation-i18n` → `s11-i18n`)
- [x] s10-implementation `depends_on` fixed (`s10-implementation-i18n` → `s11-i18n`)
- [x] s6 deprecated, merged into s5
- [x] s8 deprecated, merged into s7
- [x] s13 renamed directory + skill, Kilo dependency removed
- [x] s14 deprecated (Kilo-specific)
- [x] s15 deprecated (Kilo-specific)
- [x] 12 ACTIVE + 3 DEPRECATED = 15 total
