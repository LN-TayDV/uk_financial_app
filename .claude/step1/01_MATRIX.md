# MATRIX — 5 Steps × 68 Screens

> **Ground truth:** Python scan 2026-10-04 (after all 4 SPEC §7 agents)
> **Skills:** Step-1 → Step-2 → Step-3 → Step-4 → Step-5
> **Canonical reference:** ACC-001 domain (13KB, 5 ALGO, §6.1=34 items)

## LUỒNG NGUỒN THAM CHIẾU

```
Damodaran (NGUỒN DATA)
  └─ Step-1: Research — extract formula, metric, concept
        ↓
DDD Framework (THAM CHIẾU)
  └─ Step-2: Domain Design — BC → Entity → VO → Aggregate → Event → Rule → ALGO → UC
        ↓
ACC-001 (TEMPLATE)
  └─ Step-3: Screen Design — SPEC 14 sections từ domain artifacts
        ↓
Step-4: Review — §36A domain trace audit (P0 gate)
        ↓
Step-5: Code — domain layer + UI layer
```

## Legend

| Code | Meaning |
|------|---------|
| ✅ DONE | Hoàn thành |
| 🔍 PENDING | Chưa làm |
| ⏳ IN_PROGRESS | Đang làm |
| ❌ FAIL | Có lỗi P0/P1 |
| 🔒 BLOCKED | Chờ step trước |
| < 2KB | Stub — cần full rewrite |

## ARTIFACT INVENTORY (Step-2)

| Artifact | Total | ✅ Done | Disk scan |
|---|---|---|---|
| `entity/design.md` | 58 | 58 | 2026-10-05 |
| `domain/design.md` | 58 | 58 | 2026-10-05 |
| `domain/service/ALGO-*.md` | 139 | 139 | 2026-10-05 |
| `domain/usecase/UC-*.md` | 122 | 122 | 2026-10-05 |
| `domain/design.md §10 ALGO Index` | 58 | 16 | 42 remaining |

**13 Stubs rewritten (2026-10-05):** All expanded from ~1.5KB to 8-21KB each (162KB total). Status: ✅ DONE.
**139 ALGO files:** disk scan 2026-10-05.
**122 UC files:** disk scan 2026-10-05.
**16 gaps extracted (step-1 gap research):** G-01..G-17 + G-28 + G-50 from 6 Damodaran .xls files. All sources on disk — no download needed. See `.claude/step1_gap_research.md`.

---

## Step-1: Research

> **NGUỒN DATA:** Damodaran Excel + fn-formula.md + VAS/Thông tư
> **COMPLETED:** 30 artifacts in `.claude/step1_output/`

| Module | Screens | Status | Notes |
|---|---|---|---|
| ACC | 5 | ✅ DONE | 77 concepts verified |
| APA | 4 | ✅ DONE | 67 gaps need BA |
| CAS | 5 | ✅ DONE | |
| CFN | 6 | ✅ DONE | BC-1..5 WACC/FCFF/DDM |
| DAT | 9 | ✅ DONE | |
| FRM | 4 | ✅ DONE | |
| GOV | 1 | ✅ DONE | |
| HOM | 1 | ✅ DONE | BC-15 Performance |
| ORD | 3 | ✅ DONE | |
| PFL | 5 | ✅ DONE | BC-14 Portfolio |
| SEC | 4 | ✅ DONE | BC-6 Market Data |
| SET | 3 | ✅ DONE | |
| SYS | 6 | ✅ DONE | |
| TAX | 2 | ✅ DONE | VAS Tax |
| TSX | 5 | ✅ DONE | |
| UID | 2 | ✅ DONE | |
| **TOTAL** | **58** | **✅ DONE** | |

**Key findings:**
- 3 synthetic rating tables (Large Mfg, Sm/Risky, Infrastructure) — not one
- Hamada formula confirmed: β_U = β_L / (1 + D/E × (1−t)) ← division
- CountryERP: 144 countries + 11 regional = 158 rows
- **P-1 ✅ DONE (COMPLETE)**: LibreOffice .xls→.xlsx conversion for ALL 41 Damodaran files
- **S01 ✅ DONE**: 11,412 formulas extracted from 40 workbooks (15 unique Excel functions)
- **S01-CBM ✅ DONE**: 65,390 formulas from CBM workbook (42 data sheets, 4 functions)
- **S02 ✅ DONE**: 25 domains discovered from source, 29 financial methods catalogued, 13 reference datasets mapped
- **S03 ✅ DONE**: 25 computational models detected, 14 operations catalogued, 4 representations (SCALAR/VECTOR/MATRIX/TIME_SERIES)
- P-4/5/6 DONE: Option models, capstru sheets, named ranges
- Q-1 DONE: Stale metadata removed
- **uk-review SKILL.md §EXCEL (12 checks) — ✅ APPLIED**

**Reports:** `.claude/step1_output.md` + `step1_rebuild/S01_ALL_FORMULAS.md` + `step1_rebuild/S01_CBM_FORMULAS.md` + `step1_rebuild/S02_DOMAIN_DISCOVERY.md` + `step1_rebuild/S03_COMPUTATIONAL_MODEL_REGISTRY.md`
**Key artifacts:** 27_MASTER_FORMULA_REGISTRY (FR-001..FR-024), 17_TEST_VECTORS (42 cases), 30_VERIFICATION_ENGINE (Python harness), S01 formula catalog (11,412 formulas), S02 domain map (25 domains, 29 methods, 13 reference datasets), S03 Computational Model Registry (25 models, 14 operations, 4 representations)

---

## Step-2: Domain Design

> **FRAMEWORK:** DDD 10-step + ACC-001 canonical
> **Stubs:** 13 domain/design.md < 2KB cần full rewrite
> **Gap:** 0 ALGO cho 55 screens, 0 UC cho 58 screens

### Domain Stubs (cần full rewrite theo ACC-001 template)

| Screen | Size | BC Code | Priority |
|---|---|---|---|
| ANL/001 | <2KB | BC-6 | HIGH |
| DAT/103 | <2KB | N/A | MED |
| ORD/001 | <2KB | BC-14 | MED |
| SEC/001 | <2KB | BC-6 | MED |
| SYS/102 | <2KB | N/A | LOW |
| SYS/103 | <2KB | N/A | LOW |
| SYS/104 | <2KB | N/A | LOW |
| SYS/105 | <2KB | N/A | LOW |
| SYS/107 | <2KB | N/A | LOW |
| TAX/001 | <2KB | BC-14 | MED |
| TSX/101 | <2KB | BC-14 | MED |
| TSX/102 | <2KB | BC-14 | MED |
| UID/002 | <2KB | N/A | HIGH |

### ALGO Coverage

| Module | Screens | ALGO | Coverage |
|---|---|---|---|
| ACC | 3 | 24 | ✅ FULL (ACC-001: 5, ACC-002: 5, ACC-005: 14) |
| ANL | 2 | 0 | 🔍 NEED |
| APA | 4 | 0 | 🔍 NEED |
| CAS | 5 | 0 | 🔍 NEED |
| CFN | 6 | 0 | 🔍 NEED |
| DAT | 9 | 0 | 🔍 NEED |
| FRM | 4 | 0 | 🔍 NEED |
| GOV | 1 | 0 | 🔍 NEED |
| HOM | 1 | 0 | 🔍 NEED |
| ORD | 3 | 0 | 🔍 NEED |
| PFL | 5 | 0 | 🔍 NEED |
| SEC | 4 | 0 | 🔍 NEED |
| SET | 3 | 0 | 🔍 NEED |
| SYS | 6 | 0 | 🔍 NEED |
| TAX | 2 | 0 | 🔍 NEED |
| TSX | 5 | 0 | 🔍 NEED |
| UID | 2 | 0 | 🔍 NEED |
| **TOTAL** | **58** | **24** | **ACC only** |

### UC Coverage

| Module | Screens | UC | Status |
|---|---|---|---|
| ALL | 58 | 0 | 🔍 100% NEED |

---

## Step-3: Screen Design (SPEC 14 sections)

> **KEY:** [A=§36A, B=§36B, D=§7DTO✅ALL, S=StateMachine, C=BC, I=I18N]
> **§7 DTO: ALL 58 screens ✅ DONE** (4 agents, 2026-10-04)

### ACC — Cash & Liquidity (3 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| ACC-001 | . | . | ✅ | . | ✅ | ✅ | HIGH |
| ACC-002/a | . | . | ✅ | . | . | . | HIGH |
| ACC-005 | . | . | ✅ | . | . | ✅ | HIGH |

**Gap:** §36A, §36B, StateMachine for all 3

### ANL — Analytics (2 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| ANL-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | READY |
| ANL-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | READY |

**Status:** ✅ ALL 6 sections — READY for step-4 review

### APA — Receivables (4 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| APA-001 | . | . | ✅ | . | . | ✅ | HIGH |
| APA-002 | . | . | ✅ | . | . | . | HIGH |
| APA-003 | . | . | ✅ | . | . | ✅ | HIGH |
| APA-101 | . | . | ✅ | . | . | ✅ | HIGH |

**Gap:** §36A, §36B, StateMachine, BC for all 4

### CAS — Cash Flow (5 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| CAS-001 | . | . | ✅ | . | . | . | HIGH |
| CAS-002 | . | . | ✅ | . | . | . | HIGH |
| CAS-003 | . | . | ✅ | . | . | . | HIGH |
| CAS-101 | . | . | ✅ | . | . | . | MED |
| CAS-102 | . | . | ✅ | . | . | . | MED |

**Gap:** §36A, §36B, StateMachine, BC, I18N for all 5

### CFN — Consolidation (6 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| CFN-001 | . | . | ✅ | . | . | . | HIGH |
| CFN-002 | . | . | ✅ | . | . | . | HIGH |
| CFN-003 | . | . | ✅ | . | . | . | HIGH |
| CFN-004 | . | . | ✅ | . | . | . | HIGH |
| CFN-101 | . | . | ✅ | . | . | . | HIGH |
| CFN-102 | . | . | ✅ | . | . | . | HIGH |

**Gap:** §36A, §36B, StateMachine, BC, I18N for all 6

### DAT — Data (9 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| DAT-001 | . | . | ✅ | . | . | . | HIGH |
| DAT-002 | . | . | ✅ | . | . | . | HIGH |
| DAT-003 | . | . | ✅ | . | . | . | HIGH |
| DAT-004 | . | . | ✅ | . | . | . | HIGH |
| DAT-005 | . | . | ✅ | . | . | . | HIGH |
| DAT-006 | . | . | ✅ | . | . | . | HIGH |
| DAT-101 | . | . | ✅ | . | . | . | MED |
| DAT-102 | . | . | ✅ | . | . | . | MED |
| DAT-103 | . | . | ✅ | . | . | . | MED |

**Gap:** §36A, §36B, StateMachine, BC, I18N for all 9

### FRM — Formula (4 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| FRM-001 | . | . | ✅ | . | . | . | HIGH |
| FRM-002 | ✅ | ✅ | ✅ | ✅ | . | . | MED |
| FRM-101 | . | . | ✅ | . | . | . | HIGH |
| FRM-102 | . | . | ✅ | . | . | . | HIGH |

**Gap:** §36A, §36B, StateMachine, BC, I18N for FRM-001/101/102; BC for FRM-002

### GOV — Governance (1 screen)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| GOV-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | READY |

**Status:** ✅ ALL 6 sections — READY for step-4 review

### HOM — Decision Hub (1 screen)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| HOM-001 | . | . | ✅ | . | . | . | CRITICAL |

**Gap:** §36A, §36B, StateMachine, BC, I18N — HOM-001 is the canonical hub

### ORD — Order (3 screens, variants a/b)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| ORD-001 | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |
| ORD-002/a | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |
| ORD-002/b | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |

**Gap:** I18N for all 3

### PFL — Portfolio (5 screens, variants a/b/c/d)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| PFL-001 | ✅ | . | ✅ | . | ✅ | . | HIGH |
| PFL-002/a | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |
| PFL-002/b | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |
| PFL-002/c | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |
| PFL-002/d | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |

**Gap:** §36B + StateMachine for PFL-001; I18N for all

### SEC — Securities (4 screens, variants a/b)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| SEC-001 | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |
| SEC-002/a | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |
| SEC-002/b | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |
| SEC-003 | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |

**Gap:** I18N for all 4

### SET — Settings (3 variants b/c/d)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| SET-001/b | ✅ | ✅ | ✅ | ✅ | ✅ | . | LOW |
| SET-001/c | ✅ | ✅ | ✅ | ✅ | ✅ | . | LOW |
| SET-001/d | ✅ | ✅ | ✅ | ✅ | ✅ | . | LOW |

**Gap:** I18N for all 3

### SYS — System (6 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| SYS-101 | ✅ | . | ✅ | . | ✅ | . | MED |
| SYS-102 | ✅ | ✅ | ✅ | ✅ | ✅ | . | LOW |
| SYS-103 | ✅ | ✅ | ✅ | ✅ | ✅ | . | LOW |
| SYS-104 | ✅ | ✅ | ✅ | ✅ | ✅ | . | LOW |
| SYS-105 | ✅ | ✅ | ✅ | ✅ | ✅ | . | LOW |
| SYS-107 | ✅ | ✅ | ✅ | ✅ | ✅ | . | LOW |

**Gap:** §36B + StateMachine for SYS-101; I18N for all 6

### TAX — Tax (2 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| TAX-001 | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |
| TAX-002 | ✅ | ✅ | ✅ | ✅ | ✅ | . | MED |

**Gap:** I18N for all 2

### TSX — Transactions (5 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| TSX-001 | . | . | ✅ | . | . | . | HIGH |
| TSX-002 | . | . | ✅ | . | . | . | HIGH |
| TSX-003 | . | . | ✅ | . | . | . | HIGH |
| TSX-101 | . | . | ✅ | . | . | . | MED |
| TSX-102 | . | . | ✅ | . | . | . | MED |

**Gap:** §36A, §36B, StateMachine, BC, I18N for all 5

### UID — Shared Components (2 screens)

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | Priority |
|---|---|---|---|---|---|---|---|
| UID-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | READY |
| UID-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | READY |

**Status:** ✅ ALL 6 sections — READY for step-4 review

---

## Step-4: Review

> **Gate:** §36A domain trace = P0. §36B + §36D = P1/P2.

| Screen | §36A | §36B | §36D | StateMachine | Overall | Priority |
|---|---|---|---|---|---|---|
| ANL-001 | ✅ | ✅ | ✅ | ✅ | PASS | REVIEW |
| ANL-002 | ✅ | ✅ | ✅ | ✅ | PASS | REVIEW |
| GOV-001 | ✅ | ✅ | ✅ | ✅ | PASS | REVIEW |
| UID-001 | ✅ | ✅ | ✅ | ✅ | PASS | REVIEW |
| UID-002 | ✅ | ✅ | ✅ | ✅ | PASS | REVIEW |
| All others | 🔍 | 🔍 | 🔍 | 🔍 | 🔍 PENDING | WAIT |

**READY for step-4:** 5 screens (ANL-001, ANL-002, GOV-001, UID-001, UID-002)

---

## Step-5: Code

> **Prerequisite:** step-4 PASS for each screen.

| Screen | Step-4 | Code |
|---|---|---|
| ANL-001 | READY | 🔒 |
| ANL-002 | READY | 🔒 |
| GOV-001 | READY | 🔒 |
| UID-001 | READY | 🔒 |
| UID-002 | READY | 🔒 |
| All others | 🔍 PENDING | 🔒 BLOCKED |

---

## OVERALL STATUS

| Step | Done | Pending | Priority |
|---|---|---|---|
| **Step-1: Research** | 58/58 ✅ | 0 | ✅ DONE (30 artifacts) |
| **Step-2: Domain Design** | 45/58 design, 24 ALGO | 13 stubs, 34 ALGO, 58 UC | FOCUS |
| **Step-3: Screen Design** | 5/58 READY, §7=58/58 ✅ | 53 need §36A/§36B/BC/I18N | HIGH |
| **Step-4: Review** | 0/58 | 58 | WAIT step-3 |
| **Step-5: Code** | 0/58 | 58 | BLOCKED |

**Step-1 completed with:** 41 Damodaran workbooks, 95+ formulas verified, 24 FR-IDs, 42 test vectors, 9 reference tables, 30 artifacts in `.claude/step1_output/`

---

## PRIORITY WORK QUEUE

### NOW (Step-2 + Step-3, parallel)

**Step-2 — Domain stubs (13 screens, full rewrite):**
1. HOM-001 (CRITICAL — canonical hub)
2. ACC-001, ACC-005, ANL-001 (HIGH)
3. APA-001/002/003/101 (HIGH)
4. Others (MED/LOW)

**Step-3 — §36A/§36B for 53 screens:**
1. HOM-001 + ACC-001/ACC-005 (CRITICAL)
2. APA/CAS/CFN/DAT — 24 screens (HIGH, many needed by HOM-001 drill-down)
3. TSX-001/002/003 (HIGH)
4. FRM-001/101/102, PFL-001, SYS-101 (MED)
5. I18N for ORD/SEC/SET/SYS/TAX (LOW)

**Step-2 — ALGO for 55 screens (ACC done):**
- Start with screens that are CRITICAL for HOM-001 drill-down
- APA-001 (DSO), CAS-001 (CF), CFN-001 (WACC/FCFF), HOM-001 (Portfolio)

---

## COMMAND SUMMARY

| Lệnh | Scope | Prerequisite |
|---|---|---|
| `/step-2` | 13 stubs → full domain/design.md | ACC-001 canonical |
| `/step-2-algo` | 55 screens → ALGO files | domain/design.md §8 |
| `/step-2-uc` | 58 screens → UC files | domain/design.md |
| `/step-3` | 53 screens → §36A/§36B/BC/I18N | domain/design.md |
| `/step-4` | 5 READY screens → review | step-3 |
| `/step-5` | PASS screens → code | step-4 PASS |
