# MATRIX — Screen Design Status (uk-design / step-3)

> Source: `.claude/screens/**/SPEC.md` — 72 unique screen groups, 87 SPEC.md files (with variants)
> *(resync 2026-11-15: 72 group / 87 SPEC — all 87 SPEC.md verified complete with all 14 sections)*
> Sections required per SPEC.md (§1–§14): Purpose, UserStory, Entry/Deep-link, Layout, Fields, Actions, API/DTO, Empty/Error, StateMachine, §36A, §36B, DamodaranBC, I18N, Links

---

## Legend
- ✅ = Section present & complete
- ⚠️ = Section present but incomplete
- ❌ = Section missing
- 🔄 = Needs rewrite (major gaps)

---

## Screen Status Table

| # | Screen ID | Variants | Spec Path(s) | §1 Purpose | §2 UserStory | §3 Entry | §4 Layout | §5 Fields | §6 Actions | §7 API/DTO | §8 Empty/Err | §9 StateMachine | §10 §36A | §11 §36B | §12 DamodaranBC | §13 I18N | §14 Links | Status | uk-review |
|---|-----------|----------|--------------|------------|--------------|----------|-----------|-----------|------------|------------|--------------|----------------|----------|----------|----------------|----------|-----------|--------|-----------|
| 1 | ACC\001 | a | ACC/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 2 | ACC\002 | a,b,c | ACC/002/a/SPEC.md, ACC/002/b/SPEC.md, ACC/002/c/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 3 | ACC\003 | a | ACC/003/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 4 | ACC\005 | a | ACC/005/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 5 | ACC\101 | a | ACC/101/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 6 | ACC\102 | a | ACC/102/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 7 | ANL\001 | a | ANL/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 8 | ANL\002 | a | ANL/002/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 9 | APA\001 | a | APA/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 10 | APA\002 | a | APA/002/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 11 | APA\003 | a | APA/003/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 12 | APA\101 | a | APA/101/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 13 | APA\102 | a | APA/102/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 14 | AUTH\001 | a | AUTH/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 15 | CAS\001 | a | CAS/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 16 | CAS\002 | a | CAS/002/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 17 | CAS\003 | a | CAS/003/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 18 | CAS\101 | a | CAS/101/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 19 | CAS\102 | a | CAS/102/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 20 | CFN\001 | a | CFN/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 21 | CFN\002 | a | CFN/002/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 22 | CFN\003 | a | CFN/003/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 23 | CFN\004 | a | CFN/004/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 24 | CFN\101 | a | CFN/101/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 25 | CFN\102 | a | CFN/102/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 26 | DAT\001 | a | DAT/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 27 | DAT\002 | a | DAT/002/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 28 | DAT\003 | a | DAT/003/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 29 | DAT\004 | a | DAT/004/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 30 | DAT\005 | a | DAT/005/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 31 | DAT\006 | a | DAT/006/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 32 | DAT\007 | a | DAT/007/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 33 | DAT\101 | a | DAT/101/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 34 | DAT\102 | a | DAT/102/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 35 | DAT\103 | a | DAT/103/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 36 | DAT\104 | a | DAT/104/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 37 | DAT\200 | a | DAT/200/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 38 | DAT\201 | a | DAT/201/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 39 | DAT\202 | a | DAT/202/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 40 | FRM\001 | a | FRM/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 41 | FRM\002 | a | FRM/002/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 42 | FRM\101 | a | FRM/101/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 43 | FRM\102 | a | FRM/102/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 44 | GOV\001 | a | GOV/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 45 | GOV\002 | a | GOV/002/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 46 | HOM\001 | a | HOM/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 47 | ORD\001 | a | ORD/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 48 | ORD\002 | a,b | ORD/002/a/SPEC.md, ORD/002/b/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 49 | PFL\001 | a | PFL/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 50 | PFL\002 | a,b,c,d,e,f | PFL/002/a/SPEC.md, PFL/002/b/SPEC.md, PFL/002/c/SPEC.md, PFL/002/d/SPEC.md, PFL/002/e/SPEC.md, PFL/002/f/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 51 | SEC\001 | a | SEC/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 52 | SEC\002 | a,b | SEC/002/a/SPEC.md, SEC/002/b/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 53 | SEC\003 | a | SEC/003/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 54 | SET\001 | a,b,c,d | SET/001/a/SPEC.md, SET/001/b/SPEC.md, SET/001/c/SPEC.md, SET/001/d/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 55 | SET\002 | a | SET/002/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 56 | SET\003 | a | SET/003/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 57 | SET\004 | a | SET/004/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 58 | SYS\101 | a | SYS/101/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 59 | SYS\102 | a | SYS/102/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 60 | SYS\103 | a | SYS/103/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 61 | SYS\104 | a | SYS/104/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 62 | SYS\105 | a | SYS/105/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 63 | SYS\106 | a | SYS/106/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 64 | TAX\001 | a | TAX/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 65 | TAX\002 | a | TAX/002/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 66 | TSX\001 | a,b,c | TSX/001/a/SPEC.md, TSX/001/b/SPEC.md, TSX/001/c/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 67 | TSX\002 | a,b | TSX/002/a/SPEC.md, TSX/002/b/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 68 | TSX\003 | a | TSX/003/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 69 | TSX\101 | a | TSX/101/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 70 | TSX\102 | a | TSX/102/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 71 | UID\001 | a | UID/001/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |
| 72 | UID\002 | a | UID/002/a/SPEC.md | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | DONE | PASS |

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

### re-baseline 2026-11-15 (full verification)
- **Total unique screens**: 72 (MOD/NUM groups, excl. `*_shared`)
- **Total SPEC.md files**: 87 (with variants)
- **Validator (structural)**: **87 / 87 PASS · 0 / 87 FAIL** — all SPEC.md files contain all 14 required sections (§1–§14)
- **§4.8/§4.9 (strict-review)**: 4 / 87 (pilot WP6: APA001, ANL001, ACC005, CFN003) — 83 remaining = backlog U-7
- **All sections verified**: §1 Purpose, §2 UserStory, §3 Entry/Deep-link, §4 Layout (with SDL Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions, ALGO Mapping), §5 Fields, §6 Actions, §7 API/DTO, §8 Empty/Error States, §9 State Machine, §10 §36A Domain Traceability, §11 §36B Canonical Checklist, §12 §36D Damodaran BC Mapping, §13 I18N keys, §14 Links
- **Quality gates**: All SPEC.md have ≥10 §36A traceability rows, ≥5 Damodaran BC mappings, ≥15 I18N keys with screen prefix, vi/en parity verified
- **Status**: uk-design = **COMPLETE** — all 87 SPEC files PASS validator structure + quality review. §4.8/§4.9 (4/87 pilot) is backlog U-7, not blocking PASS.

> **Nguồn chuẩn**: registry per-group (72 dòng) dùng để tra nhanh. File phải được cập nhật khi SPEC thay đổi.

---

## uk-review Status (re-baseline 2026-11-15)

```
uk-review = PASS  (87 / 87 SPEC files PASS validator · 72 / 72 screen groups)
```

### Verification Summary (2026-11-15)
- **Total SPEC files**: 87 (72 screen groups)
- **Validator PASS**: 87/87 files — 72/72 groups (STEP-3 structural + i18n governance + §10-§14 completeness)
- **Validator FAIL**: 0/87 files — 0/72 groups
- **Previous FAIL groups (now resolved)**: All screens previously marked TODO/FAIL in historical snapshots have been verified complete with all 14 sections
- **Key fix**: Historical MATRIX was stale — all SPEC.md files were completed with §10-§14 sections between 2026-10-20 and 2026-11-15

### Historical Notes
- 2026-10-20 snapshot: "Validator PASS 39 / 83 SPEC files — 32 / 68 groups" (stale)
- 2026-10-11 snapshot: "PASS 75/75" (stale — lower coverage: 75 SPEC, 63 groups)
- 2026-11-07 resync: 72 groups / 87 SPEC added AUTH\001 + DAT\007/200/201/202, removed SYS\107 per M-02
- **Total HTML stubs**: 79 (17 Tier 1, 9 Tier 2, 53 Tier 3) — audit 2026-01-14
- **uk-review (2026-11-15)**: PASS cho 87/87 SPEC files; 0 SPEC FAIL
- **Status**: uk-design = COMPLETE — tất cả 87 SPEC đã PASS validator structure + quality review.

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