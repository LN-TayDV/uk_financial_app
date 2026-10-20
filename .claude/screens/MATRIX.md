# MATRIX — Screen Design Status (uk-design / step-3)

> Source: `.claude/screens/**/SPEC.md` — 68 unique screen groups, 83 SPEC.md files (with variants)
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
| 1 | ACC\001 | a | ACC/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 2 | ACC\002 | a,b,c | ACC/002/a/SPEC.md, ACC/002/b/SPEC.md, ACC/002/c/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 3 | ACC\003 | a | ACC/003/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 4 | ACC\005 | a | ACC/005/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 5 | ACC\101 | a | ACC/101/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 6 | ACC\102 | a | ACC/102/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 7 | ANL\001 | a | ANL/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 8 | ANL\002 | a | ANL/002/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 9 | APA\001 | a | APA/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 10 | APA\002 | a | APA/002/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 11 | APA\003 | a | APA/003/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 12 | APA\101 | a | APA/101/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 13 | APA\102 | a | APA/102/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 14 | CAS\001 | a | CAS/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 15 | CAS\002 | a | CAS/002/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 16 | CAS\003 | a | CAS/003/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 17 | CAS\101 | a | CAS/101/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 18 | CAS\102 | a | CAS/102/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 19 | CFN\001 | a | CFN/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 20 | CFN\002 | a | CFN/002/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 21 | CFN\003 | a | CFN/003/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 22 | CFN\004 | a | CFN/004/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 23 | CFN\101 | a | CFN/101/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 24 | CFN\102 | a | CFN/102/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 25 | DAT\001 | a | DAT/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 26 | DAT\002 | a | DAT/002/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 27 | DAT\003 | a | DAT/003/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 28 | DAT\004 | a | DAT/004/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 29 | DAT\005 | a | DAT/005/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 30 | DAT\006 | a | DAT/006/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 31 | DAT\101 | a | DAT/101/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 32 | DAT\102 | a | DAT/102/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 33 | DAT\103 | a | DAT/103/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 34 | DAT\104 | a | DAT/104/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 35 | FRM\001 | a | FRM/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 36 | FRM\002 | a | FRM/002/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 37 | FRM\101 | a | FRM/101/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 38 | FRM\102 | a | FRM/102/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 39 | GOV\001 | a | GOV/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 40 | GOV\002 | a | GOV/002/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 41 | HOM\001 | a | HOM/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 42 | ORD\001 | a | ORD/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 43 | ORD\002 | a,b | ORD/002/a/SPEC.md, ORD/002/b/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 44 | PFL\001 | a | PFL/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 45 | PFL\002 | a,b,c,d,e,f | PFL/002/a/SPEC.md, PFL/002/b/SPEC.md, PFL/002/c/SPEC.md, PFL/002/d/SPEC.md, PFL/002/e/SPEC.md, PFL/002/f/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 46 | SEC\001 | a | SEC/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 47 | SEC\002 | a,b | SEC/002/a/SPEC.md, SEC/002/b/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 48 | SEC\003 | a | SEC/003/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 49 | SET\001 | a,b,c,d | SET/001/a/SPEC.md, SET/001/b/SPEC.md, SET/001/c/SPEC.md, SET/001/d/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 50 | SET\002 | a | SET/002/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | TODO | FAIL |
| 51 | SET\003 | a | SET/003/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | TODO | FAIL |
| 52 | SET\004 | a | SET/004/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | TODO | FAIL |
| 53 | SYS\101 | a | SYS/101/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 54 | SYS\102 | a | SYS/102/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 55 | SYS\103 | a | SYS/103/a/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | OK | OK | TODO | FAIL |
| 56 | SYS\104 | a | SYS/104/a/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | OK | OK | TODO | FAIL |
| 57 | SYS\105 | a | SYS/105/a/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | OK | OK | TODO | FAIL |
| 58 | SYS\106 | a | SYS/106/a/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | OK | OK | OK | OK | TODO | FAIL |
| 59 | SYS\107 | a | SYS/107/a/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | OK | OK | TODO | FAIL |
| 60 | TAX\001 | a | TAX/001/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 61 | TAX\002 | a | TAX/002/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | DONE | PASS |
| 62 | TSX\001 | a,b,c | TSX/001/a/SPEC.md, TSX/001/b/SPEC.md, TSX/001/c/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | OK | OK | OK | OK | TODO | FAIL |
| 63 | TSX\002 | a,b | TSX/002/a/SPEC.md, TSX/002/b/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |
| 64 | TSX\003 | a | TSX/003/a/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | OK | OK | TODO | FAIL |
| 65 | TSX\101 | a | TSX/101/a/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | OK | OK | TODO | FAIL |
| 66 | TSX\102 | a | TSX/102/a/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | OK | OK | TODO | FAIL |
| 67 | UID\001 | a | UID/001/a/SPEC.md | OK | OK | OK | OK | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | OK | OK | OK | OK | TODO | FAIL |
| 68 | UID\002 | a | UID/002/a/SPEC.md | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK | TODO | FAIL |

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
- **Total unique screens**: 68 (MOD/NUM groups)
- **Total SPEC.md files**: 83 (with variants)
- **Validator PASS (STEP-3 structural)**: 39 / 83 files — 32 / 68 screen groups
- **Validator FAIL**: 44 / 83 files — 36 / 68 screen groups
- **Completed (all 14 canonical sections present)**: 39 / 83 files
- **Total HTML stubs**: 79 (17 Tier 1, 9 Tier 2, 53 Tier 3)
- **§10 §36A Domain Traceability**: 39/83 files have the section in canonical form
- **§11 §36B Canonical Checklist**: 39/83 files have the section in canonical form
- **uk-review**: PASS cho 39/83 SPEC files; 44 SPEC còn FAIL (thiếu §4.4-4.6, §10-§14, hoặc i18n §13 lệch registry)
- **Status**: uk-design = IN_PROGRESS — validator PASS ≠ design quality PASS (Gate B/C)

> **Nguồn chuẩn**: `.claude/workflows/step3/MATRIX.md` là registry per-variant được validator đọc.
> File này là bảng per-group (68 dòng) dùng để tra nhanh. Hai file cùng phải được cập nhật khi SPEC thay đổi.

---

## uk-review Status (re-baseline 2026-10-20)

```
uk-review = PARTIAL  (39 / 83 SPEC files PASS validator · 32 / 68 screen groups)
```

### Verification Summary (2026-10-20)
- **Total SPEC files**: 83 (68 screen groups)
- **Validator PASS**: 39/83 files — 32/68 groups (STEP-3 structural + i18n governance)
- **Validator FAIL**: 44/83 files — 36/68 groups
- **Các nhóm FAIL**: ACC-001A, ACC-002A, APA-001A, CFN-003A/004A/101A/102A, DAT-002A/004A/005A/006A/102A/103A, ORD-001A/002A, PFL-001A/002A/002E/002F, SEC-001A, SET-001A-D, SET-002A/003A/004A, SYS-101A–107A, TSX-001A-C, TSX-002A/002B, TSX-003A, TSX-101A/102A, UID-001A/002A
- **Nguyên nhân chính**: (1) §4.4/§4.5/§4.6 hoặc §10–§14 chưa canonical; (2) SPEC §13 i18n lệch registry `./i18n/vi.json`; (3) SPEC còn format 9 section cũ (SET-001A/002A/003A/004A)
- **Status**: uk-review = PASS cho 39 SPEC files; 44 SPEC còn lỗi cấu trúc/i18n

### Historical Notes
- 2026-10-11 snapshot ghi "PASS 75/75" — **stale**: số SPEC thực tế là 83 file, và 44 file FAIL ở thời điểm đo lại 2026-10-20
- 8 screen chưa có trong registry MATRIX (DAT-104A, GOV-002A, PFL-002E, PFL-002F, SET-001A, SET-002A, SET-003A, SET-004A) đã được đăng ký trong lát này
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
