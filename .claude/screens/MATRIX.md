# MATRIX — Screen Design Status (uk-design / step-3)

> Source: `.claude/screens/**/SPEC.md` — 63 unique screen IDs, 75 SPEC.md files (with variants)
> Sections required per SPEC.md (§1–§14): Purpose, UserStory, Entry/Deep-link, Layout, Fields, Actions, API/DTO, Empty/Error, StateMachine, §36A, §36B, DamodaranBC, I18N, Links

---

## Legend
- ✅ = Section present & complete
- ⚠️ = Section present but incomplete
- ❌ = Section missing
- 🔄 = Needs rewrite (major gaps)

---

## Screen Status Table

| # | Screen ID | Variants | Spec Path(s) | §1 Purpose | §2 UserStory | §3 Entry | §4 Layout | §5 Fields | §6 Actions | §7 API/DTO | §8 Empty/Err | §9 StateMachine | §10 §36A | §11 §36B | §12 DamodaranBC | §13 I18N | §14 Links | Status |
|---|-----------|----------|--------------|------------|--------------|----------|-----------|-----------|------------|------------|--------------|----------------|----------|----------|----------------|----------|-----------|--------|
| 1 | ACC\001 | a | ACC\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 2 | ACC\002 | a,b,c | ACC\002\a\SPEC.md, ACC\002\b\SPEC.md, ACC\002\c\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 3 | ACC\003 | a | ACC\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 4 | ACC\005 | a | ACC\005\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 5 | ACC\101 | a | ACC\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 6 | ACC\102 | a | ACC\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 7 | ANL\001 | a | ANL\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 8 | ANL\002 | a | ANL\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 9 | APA\001 | a | APA\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 10 | APA\002 | a | APA\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 11 | APA\003 | a | APA\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 12 | APA\101 | a | APA\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 13 | APA\102 | a | APA\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 14 | CAS\001 | a | CAS\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 15 | CAS\002 | a | CAS\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 16 | CAS\003 | a | CAS\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 17 | CAS\101 | a | CAS\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 18 | CAS\102 | a | CAS\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 19 | CFN\001 | a | CFN\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 20 | CFN\002 | a | CFN\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 21 | CFN\003 | a | CFN\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 22 | CFN\004 | a | CFN\004\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 23 | CFN\101 | a | CFN\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 24 | CFN\102 | a | CFN\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 25 | DAT\001 | a | DAT\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 26 | DAT\002 | a | DAT\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 27 | DAT\003 | a | DAT\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 28 | DAT\004 | a | DAT\004\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 29 | DAT\005 | a | DAT\005\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 30 | DAT\006 | a | DAT\006\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 31 | DAT\101 | a | DAT\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 32 | DAT\102 | a | DAT\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 33 | DAT\103 | a | DAT\103\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 34 | FRM\001 | a | FRM\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 35 | FRM\002 | a | FRM\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 36 | FRM\101 | a | FRM\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 37 | FRM\102 | a | FRM\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 38 | GOV\001 | a | GOV\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 39 | HOM\001 | a | HOM\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 40 | ORD\001 | a | ORD\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK |
| 41 | ORD\002 | a,b | ORD\002\a\SPEC.md, ORD\002\b\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK |
| 42 | PFL\001 | a | PFL\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 43 | PFL\002 | a,b,c,d | PFL\002\a\SPEC.md, PFL\002\b\SPEC.md, PFL\002\c\SPEC.md, PFL\002\d\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 44 | SEC\001 | a | SEC\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 45 | SEC\002 | a,b | SEC\002\a\SPEC.md, SEC\002\b\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 46 | SEC\003 | a | SEC\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 47 | SET\001 | b,c,d | SET\001\b\SPEC.md, SET\001\c\SPEC.md, SET\001\d\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 48 | SYS\101 | a | SYS\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 49 | SYS\102 | a | SYS\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 50 | SYS\103 | a | SYS\103\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 51 | SYS\104 | a | SYS\104\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 52 | SYS\105 | a | SYS\105\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 53 | SYS\106 | a | SYS\106\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 54 | SYS\107 | a | SYS\107\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 55 | TAX\001 | a | TAX\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 56 | TAX\002 | a | TAX\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 57 | TSX\001 | a,b,c | TSX\001\a\SPEC.md, TSX\001\b\SPEC.md, TSX\001\c\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 58 | TSX\002 | a | TSX\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 59 | TSX\003 | a | TSX\003\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 60 | TSX\101 | a | TSX\101\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 61 | TSX\102 | a | TSX\102\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 62 | UID\001 | a | UID\001\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |
| 63 | UID\002 | a | UID\002\a\SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE |

---

## Summary
- **Total unique screens**: 63
- **Total SPEC.md files**: 75
- **Completed (all 14 sections)**: 75
- **§10 traceability**: 75/75 reference domain/design.md §6.1 (no self-created tables)
- **§4 SDL reference**: 75/75 reference SCREEN_DESIGN_LANGUAGE.md
- **Status**: uk-design = DONE (step-3 §10/§4 compliance)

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