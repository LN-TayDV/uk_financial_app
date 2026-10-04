# MATRIX — 5 Skills × 68 Screens

> **Ground truth:** Python grep scan 2026-10-04
> **Skills:** uk-research → uk-domain → uk-design → uk-review → uk-code

## Legend

| Code | Meaning |
|------|---------|
| ✅ DONE | Hoàn thành |
| 🔍 PENDING | Chưa làm |
| ⏳ IN_PROGRESS | Đang làm |
| ❌ FAIL | Có lỗi P0/P1 |
| 🔒 BLOCKED | Chờ skill trước |
| ⚠️ NEEDS_SOURCE | Cần research trước |

---

## Step-1 Results (2026-10-04)

Research done: verified sources + identified gaps.

| Category | Count | Status |
|---|---|---|
| Entity-only (no formula) | 25 | ✅ READY for /step-2 |
| Formula verified in fn-formula | 17 | ✅ READY for /step-2 |
| Formula needs verify in catalog.py | 18 | ⚠️ VERIFY before /step-2 |
| Regulatory dependent (VAS/Thông tư) | 8 | ❌ BLOCKED (G-01, G-02) |

**Critical gaps:**
- **G-01**: VAS 01–26 not in archive (CAS-002/003, CFN-002, TAX-001/002)
- **G-02**: CIT rates (25%/20%/15%) not sourced (TAX-001/002)
- **G-03**: Full formula_catalog.py not read (#1–521)
- **G-04**: FCFF/FCFE formula not verified (CFN-101)

Full report: `.claude/step1_output.md`

---

## Overall Status

| Skill | Done | Pending | Blocked |
|-------|------|---------|---------|
| uk-research | 68 | 0 | 0 |
| uk-domain | 0 | 68 | 0 |
| uk-design | 15 | 53 | 0 |
| uk-review | 0 | 68 | 0 |
| uk-code | 0 | 68 | 68 (blocked by review) |

---

## Module: ACC (Cash & Liquidity) — 5 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| ACC-001/a | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| ACC-002/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| ACC-002/b | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| ACC-002/c | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| ACC-005/a | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |

**Notes:**
- ACC-001: §36A/§36B missing; DTO/StateMachine present (partial)
- ACC-002a/b/c: all missing — needs full rewrite
- ACC-005: same as ACC-001

---

## Module: ANL (Analytics) — 2 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| ANL-001/a | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔍 | 🔒 |
| ANL-002/a | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔍 | 🔒 |

**Notes:**
- ANL-001/002: ✅ ALL canonical sections present (P0 FIXED 2026-10-04)
- Ready for uk-review audit

---

## Module: APA (Receivables) — 4 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| APA-001/a | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| APA-002/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| APA-003/a | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| APA-101/a | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |

**Notes:**
- ALL 4 screens missing all canonical sections
- APA-001/003/101 have i18n (partial)

---

## Module: CAS (Cash Flow) — 5 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| CAS-001/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| CAS-002/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| CAS-003/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| CAS-101/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| CAS-102/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |

**Notes:**
- ALL 5 screens completely blank — needs full SPEC rewrite
- CAS-101/102: "invented" wire — need real wire first

---

## Module: CFN (Consolidation) — 6 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| CFN-001/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| CFN-002/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| CFN-003/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| CFN-004/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| CFN-101/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| CFN-102/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |

**Notes:**
- ALL 6 screens completely blank
- CFN-001: needs BC-1 (WACC), BC-3 (FCFF), BC-5 (DDM)
- CFN-102: "invented" wire

---

## Module: DAT (Data) — 9 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| DAT-001/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| DAT-002/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| DAT-003/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| DAT-004/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| DAT-005/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| DAT-006/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| DAT-101/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| DAT-102/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| DAT-103/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |

**Notes:**
- ALL 9 screens completely blank
- DAT-101/102/103: "invented" wires

---

## Module: FRM (Formula) — 4 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| FRM-001/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| FRM-002/a | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| FRM-101/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| FRM-102/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |

**Notes:**
- FRM-002: §36A/§36B/DTO/StateMachine OK; BC mapping missing

---

## Module: GOV (Governance) — 1 screen

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| GOV-001/a | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔍 | 🔒 |

**Notes:**
- GOV-001: ✅ ALL canonical sections (P0 FIXED 2026-10-04)

---

## Module: HOM (Decision Hub) — 1 screen

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| HOM-001/a | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |

**Notes:**
- HOM-001: DTO + StateMachine present; §36A/§36B/BC/I18N missing
- This is the canonical reference screen — must be fully complete

---

## Module: ORD (Order) — 3 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| ORD-001/a | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| ORD-002/a | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| ORD-002/b | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |

**Notes:**
- ORD-001/002/002b: §36A/§36B/DTO/StateMachine ✅; BC mapping missing

---

## Module: PFL (Portfolio) — 5 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| PFL-001/a | ✅ | ❌ | ✅ | ❌ | ✅ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| PFL-002/a | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| PFL-002/b | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| PFL-002/c | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| PFL-002/d | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |

**Notes:**
- PFL-001: §36B + StateMachine missing
- PFL-002a/b/c/d: ✅ ALL except I18N

---

## Module: SEC (Securities) — 4 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| SEC-001/a | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| SEC-002/a | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| SEC-002/b | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| SEC-003/a | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |

**Notes:**
- SEC-001/002/002b/003: ✅ ALL except I18N
- SEC-002/002b: P0 FIXED 2026-10-04

---

## Module: SET (Settings) — 3 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| SET-001/b | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| SET-001/c | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| SET-001/d | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |

**Notes:**
- SET-001b/c/d: §36A/§36B/DTO/StateMachine ✅; BC missing

---

## Module: SYS (System) — 6 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| SYS-101/a | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| SYS-102/a | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| SYS-103/a | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| SYS-104/a | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| SYS-105/a | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| SYS-107/a | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |

**Notes:**
- SYS-101: §36A ✅ but §36B/DTO/StateMachine missing — needs fix
- SYS-102..107: §36A/§36B/DTO/StateMachine ✅; BC missing

---

## Module: TAX (Tax) — 2 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| TAX-001/a | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |
| TAX-002/a | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 🔍 | 🔍 | ✅ | 🔍 | 🔒 |

**Notes:**
- TAX-001/002: §36A/§36B/DTO/StateMachine ✅; BC missing

---

## Module: TSX (Transactions) — 5 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| TSX-001/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| TSX-002/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| TSX-003/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| TSX-101/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |
| TSX-102/a | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔍 | 🔍 | 🔍 | 🔍 | 🔒 |

**Notes:**
- ALL 5 screens completely blank
- TSX-101/102: "invented" wires

---

## Module: UID (Shared Components) — 2 screens

| Screen | §36A | §36B | DTO | StateMachine | BC | I18N | uk-research | uk-domain | uk-design | uk-review | uk-code |
|--------|-------|-------|-----|-------------|----|------|------------|----------|----------|----------|--------|
| UID-001/a | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔍 | 🔒 |
| UID-002/a | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔍 | 🔒 |

**Notes:**
- UID-001: ✅ ALL canonical sections (P0 FIXED 2026-10-04)
- UID-002: §36A/§36B/StateMachine/BC/I18N ✅; DTO missing (PeriodQuery needed)

---

## Priority Order for /step-3

Screens that need full SPEC rewrite (0 canonical sections):

**TIER 1 — CRITICAL (0 sections, no research needed):**
```
APA-001  APA-002  APA-003  APA-101    (4 screens)
CAS-001  CAS-002  CAS-003           (3 screens)
CFN-001  CFN-002  CFN-003  CFN-004  CFN-101  CFN-102  (6 screens)
DAT-001  DAT-002  DAT-003  DAT-004  DAT-005  DAT-006  (6 screens)
FRM-001  FRM-101  FRM-102           (3 screens)
TSX-001  TSX-002  TSX-003           (3 screens)
```

**TIER 2 — NEEDS SECTION ADD (has partial):**
```
ACC-001  ACC-005                        (2 screens) — add §36A/§36B/BC
ACC-002a ACC-002b ACC-002c            (3 screens) — add all
HOM-001                                 (1 screen) — add §36A/§36B/BC/I18N
PFL-001                                 (1 screen) — add §36B/StateMachine
SYS-101                                 (1 screen) — add §36B/DTO/StateMachine
UID-002                                 (1 screen) — add PeriodQuery DTO
FRM-002                                 (1 screen) — add BC mapping
ORD-001  ORD-002  ORD-002b             (3 screens) — add BC mapping
SEC-001  SEC-002  SEC-002b  SEC-003   (4 screens) — add I18N
PFL-002a PFL-002b PFL-002c PFL-002d  (4 screens) — add I18N
SET-001b SET-001c SET-001d            (3 screens) — add BC mapping
SYS-102..SYS-107                       (5 screens) — add BC mapping
TAX-001  TAX-002                       (2 screens) — add BC mapping
```

**TIER 3 — READY FOR UK-REVIEW (canonical complete):**
```
ANL-001  ANL-002    GOV-001    UID-001    (4 screens)
```

---

## Command Summary

| Lệnh | Skill | Scope | Anti-fab |
|-------|-------|-------|---------|
| `/step-1` | uk-research | all 68 screens | grep source trước |
| `/step-2` | uk-domain | all 68 screens | grep domain/design.md trước |
| `/step-3` | uk-design | all 68 screens | đọc SPEC.md §4/§5 trước |
| `/step-4` | uk-review | all 68 screens | grep thực sự, file:line |
| `/step-5` | uk-code | all 68 screens | SPEC PASS review trước |
