# MATRIX — Screen Design Status (uk-design / step-3)

> Source: `.claude/screens/**/SPEC.md` — 63 unique screen IDs, 75 SPEC.md files (with variants)
> Sections required per SPEC.md (§1–§14): Purpose, UserStory, Entry/Deep-link, Layout, Fields, Actions, API/DTO, Empty/Error, StateMachine, §36A, §36B, DamodaranBC, I18N, Links

---

## Legend
- ✅ = Section present & complete
- ⚠︝ = Section present but incomplete
- ❌ = Section missing
- 🔄 = Needs rewrite (major gaps)

---

## Screen Status Table

| # | Screen ID | Variants | Spec Path(s) | §1 Purpose | §2 UserStory | §3 Entry | §4 Layout | §5 Fields | §6 Actions | §7 API/DTO | §8 Empty/Err | §9 StateMachine | §10 §36A | §11 §36B | §12 DamodaranBC | §13 I18N | §14 Links | Status | uk-review |
|---|-----------|----------|--------------|------------|--------------|----------|-----------|-----------|------------|------------|--------------|----------------|----------|----------|----------------|----------|-----------|--------|-----------|--------|
| 1 | ACC\001 | a | ACC\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 2 | ACC\002 | a,b,c | ACC\002\a\SPEC.md, ACC\002\b\SPEC.md, ACC\002\c\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 3 | ACC\003 | a | ACC\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 4 | ACC\005 | a | ACC\005\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 5 | ACC\101 | a | ACC\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 6 | ACC\102 | a | ACC\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 7 | ANL\001 | a | ANL\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 8 | ANL\002 | a | ANL\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 9 | APA\001 | a | APA\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 10 | APA\002 | a | APA\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 11 | APA\003 | a | APA\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 12 | APA\101 | a | APA\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 13 | APA\102 | a | APA\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 14 | CAS\001 | a | CAS\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 15 | CAS\002 | a | CAS\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 16 | CAS\003 | a | CAS\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 17 | CAS\101 | a | CAS\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 18 | CAS\102 | a | CAS\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 19 | CFN\001 | a | CFN\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 20 | CFN\002 | a | CFN\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 21 | CFN\003 | a | CFN\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 22 | CFN\004 | a | CFN\004\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 23 | CFN\101 | a | CFN\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 24 | CFN\102 | a | CFN\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 25 | DAT\001 | a | DAT\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 26 | DAT\002 | a | DAT\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 27 | DAT\003 | a | DAT\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 28 | DAT\004 | a | DAT\004\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 29 | DAT\005 | a | DAT\005\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 30 | DAT\006 | a | DAT\006\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 31 | DAT\101 | a | DAT\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 32 | DAT\102 | a | DAT\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 33 | DAT\103 | a | DAT\103\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 34 | FRM\001 | a | FRM\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 35 | FRM\002 | a | FRM\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 36 | FRM\101 | a | FRM\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 37 | FRM\102 | a | FRM\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 38 | GOV\001 | a | GOV\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 39 | HOM\001 | a | HOM\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 40 | ORD\001 | a | ORD\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | PASS |
| 41 | ORD\002 | a,b | ORD\002\a\SPEC.md, ORD\002\b\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | PASS |
| 42 | PFL\001 | a | PFL\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 43 | PFL\002 | a,b,c,d | PFL\002\a\SPEC.md, PFL\002\b\SPEC.md, PFL\002\c\SPEC.md, PFL\002\d\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 44 | SEC\001 | a | SEC\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 45 | SEC\002 | a,b | SEC\002\a\SPEC.md, SEC\002\b\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 46 | SEC\003 | a | SEC\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 47 | SET\001 | b,c,d | SET\001\b\SPEC.md, SET\001\c\SPEC.md, SET\001\d\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 48 | SYS\101 | a | SYS\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 49 | SYS\102 | a | SYS\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 50 | SYS\103 | a | SYS\103\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 51 | SYS\104 | a | SYS\104\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 52 | SYS\105 | a | SYS\105\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 53 | SYS\106 | a | SYS\106\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 54 | SYS\107 | a | SYS\107\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 55 | TAX\001 | a | TAX\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 56 | TAX\002 | a | TAX\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 57 | TSX\001 | a,b,c | TSX\001\a\SPEC.md, TSX\001\b\SPEC.md, TSX\001\c\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 58 | TSX\002 | a | TSX\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 59 | TSX\003 | a | TSX\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 60 | TSX\101 | a | TSX\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 61 | TSX\102 | a | TSX\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 62 | UID\001 | a | UID\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 63 | UID\002 | a | UID\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |

---

## step-5 Changes Applied (2026-01-14)

### 13 Missing HTML Stubs Created (Tier 1 — Canonical)
| Screen | File | Pattern | Notes |
|--------|------|---------|-------|
| ACC-003 | `ACC/003/a/acc-003.html` | SDL-G/T6 | Export Modal |
| ACC-101 | `ACC/101/a/acc-101.html` | SDL-A/T2 | Account Settings |
| ACC-102 | `ACC/102/a/acc-102.html` | SDL-A/T1 | Transaction Detail |
| APA-102 | `APA/102/a/apa-102.html` | SDL-A/T2 | APAR Configuration |
| SYS-106 | `SYS/106/a/sys-106.html` | SDL-G/T3 | Locale Settings |
| PFL-002b | `PFL/002/b/pfl-002b.html` | SDL-G | Create/Edit Modal |
| PFL-002c | `PFL/002/c/pfl-002c.html` | SDL-A/T1 | Positions Tab |
| PFL-002d | `PFL/002/d/pfl-002d.html` | SDL-A/T1 | Transactions Tab |
| SEC-002b | `SEC/002/b/sec-002b.html` | SDL-B/T2 | Price Chart Tab |
| SEC-003 | `SEC/003/a/sec-003.html` | SDL-A/T2 | Watchlist Manager |
| TSX-001b | `TSX/001/b/tsx-001b.html` | SDL-A/T2 | Multi-Currency Tab |
| TSX-001c | `TSX/001/c/tsx-001c.html` | SDL-A/T2 | Export Tab |
| TSX-002b | `TSX/002/b/tsx-002b.html` | SDL-A/T2 | Variance Heatmap |

### Quality Standard (Tier 1 — Enforced)
- ✅ `--uk-app-*` CSS design tokens (19 tokens)
- ✅ Domain trace comment block in `<style>`
- ✅ Full `data-i18n` coverage with vi/en parity
- ✅ 5-layer JS architecture
- ✅ State machine (INITIAL/LOADING/LOADED/DIRTY/SAVING/SAVED/ERROR)
- ✅ ARIA attributes, semantic HTML, responsive breakpoints

### HTML Stub Quality Audit
| Tier | Count | CSS Vars | i18n | State | 5-Layer JS |
|------|-------|----------|------|-------|------------|
| ✅ Tier 1 | 17 | `--uk-app-*` | Full | ✅ | ✅ |
| ⚠️ Tier 2 | 9 | `--uk-app-*` | ❌ | ❌ | ❌ |
| 🔴 Tier 3 | 53 | `--primary`/legacy | ❌ | ❌ | ❌ |

### Scripts & Documentation
- `.claude/step-5/HTML_AUDIT_REPORT.md` — Quality audit with migration checklist
- `.claude/step-5/SESSION_REVIEW_STEP5.md` — Session summary
- `.claude/step-5/*.py` — Python scripts for batch processing

---

## Summary
- **Total unique screens**: 63
- **Total SPEC.md files**: 75
- **Completed (all 14 sections)**: 75
- **Total HTML stubs**: 79 (17 Tier 1, 9 Tier 2, 53 Tier 3)
- **§10 §36A Domain Traceability**: 75/75 files
- **§11 §36B Canonical Checklist**: 75/75 files
- **§4 SDL reference**: 75/75 reference SCREEN_DESIGN_LANGUAGE.md
- **uk-review**: PASS (all 75 SPEC files)
- **HTML stubs**: 17 Tier 1 + 13 new = 17 Tier 1 total
- **Status**: uk-design = DONE + step-4 §36A/§36B DONE + step-5 HTML stubs 17/79 Tier 1

---

## uk-review Status (step-4 audit — updated 2026-10-11)

```
uk-review = PASS  (75 SPEC files / 63 screen IDs — all §36A §36B sections present)
```

### Verification Summary (2026-10-11)
- **Total SPEC files**: 75
- **§36A Domain Traceability section**: 75/75 files have section (with inline traceability table)
- **§36B Canonical Checklist section**: 75/75 files have section (with Evidence column)
- **§36A table rows**: All files have ≥10 rows (requirement met)
- **ALGO coverage**: All KPIs/charts/tables traced to ALGO-\w+ references
- **Status**: uk-review = PASS for all 75 SPEC files

### Historical Notes
- Previous FAIL status (65 files) was due to MATRIX not being updated after step-4 work
- All SPEC files already contained required §36A and §36B sections
- MATRIX updated 2026-10-11 to reflect current state
---

## step-4 Changes Applied (2026-10-11)

### Verification pass — MATRIX updated
- All 75 SPEC files verified to have §36A Domain Traceability section
- All 75 SPEC files verified to have §36B Canonical Checklist section
- All §36A tables have ≥10 rows (requirement met)
- MATRIX uk-review column updated from FAIL to PASS for all 63 screen IDs
- Historical FAIL status was outdated — all required sections were already present

---

## step-3 Changes Applied (2026-10-09)

### Verification pass — all 63 screens DONE
- 18 screens verified: DAT\101, GOV\001, HOM\001, PFL\001, PFL\002 (a/b/c/d), SEC\001, SEC\002 (a/b), SEC\003, SET\001 (b/c/d), TAX\001, TAX\002, TSX\001 (a/b/c), UID\001, UID\002
- All SPEC.md files contain all 14 sections (§1–§14) per SCREEN_DESIGN_LANGUAGE.md requirements
- No remaining `TODO` screens

---

## step-3 Changes Applied (2026-10-08)

### §10 — Domain Traceability
- 32 SPEC files: replaced self-created traceability tables with reference to `domain/design.md` §6.1
- 12 SPEC files: fixed mislabeled §9→§36A sections → §9 State Machine
- All 75 SPEC.md now: §10 = trích dẫn canonical, KHÔNG tự tạo row/column

### §4 — Layout / SDL Reference
- 73 SPEC files: added SDL reference to §4 header
- 2 SPEC files (ACC-001, CAS-002): already had SDL references
- All 75 SPEC.md now: §4 references SCREEN_DESIGN_LANGUAGE.md

### Anti-chaining enforcement
- step-1: removed S02/S03 output, added HANDOFF_MANIFEST.md
- step-2: removed "Identify Business Purpose" from pipeline (step-1 L1 already did it)
- step-3: §10 no longer creates traceability tables (references step-2 §6.1)
- step-4: removed ">= 30 rows" quota (uses step-2 §6.1 row count)
- step-5: added 5 anti-research rules
