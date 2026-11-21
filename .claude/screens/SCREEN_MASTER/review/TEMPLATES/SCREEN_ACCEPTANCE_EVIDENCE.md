# TEMPLATE — Screen Acceptance Evidence

> **Dùng cho:** mỗi màn hình, điền vào `.claude/screens/SCREEN_MASTER/review/screens/{SCREEN_ID}.md`.
> **Mục đích:** là bằng chứng có thể **kiểm chứng độc lập** cho quyết định nghiệm thu.
> `s13-evidence-audit` cross-check file này: mọi dòng PASS phải có bằng chứng trỏ tới
> một artefact thật; PASS không có artefact ⇒ **FABRICATION**.

---

## 0. Identity

| Field | Value |
|---|---|
| Screen ID | `CTX-NNNv` |
| Domain | |
| Review round | (lần review) |
| Reviewer | |
| Date | |
| SPEC path | |
| Prototype path | |
| Test file(s) | |

## 1. Six acceptance statuses

| Status | Verdict | Evidence artefact | Verified by | Date |
|---|---|---|---|---|
| `TECHNICAL_PASS` | | `vue-tsc` / build / i18n parity / no `console.log` — cite the command output | | |
| `DOMAIN_PASS` | | `domain/design.md §6.1` + SPEC §10 | | |
| `FUNCTIONAL_PASS` | | interaction review matrix §"Behaviour verified" + test refs | | |
| `DESIGN_REVIEW_PASS` | | review checklist §1–§5 | | |
| `UX_REVIEW_PASS` | | review checklist §6–§8 + critique report §5 | | |
| `SCREEN_ACCEPTANCE_PASS` | | **only** GATE I may set this | | |

> **Rule:** `TECHNICAL_PASS` alone never implies any other status.

## 2. Command evidence (re-runnable)

| Check | Command | Expected | Actual | Verdict |
|---|---|---|---|---|
| Type check | `npx vue-tsc --noEmit` | exit 0 | | |
| Tests | `npx vitest run <screen test>` | all pass | | |
| Build | `npx vite build` | exit 0 | | |
| i18n parity | vi/en key set diff | 0 | | |
| Debug residue | `grep -rn "console\.log" <screen dir>` | 0 | | |

> These cover `TECHNICAL_PASS` only. They say nothing about design quality — that is
> what §1 rows 4–6 and the review checklist are for.

## 3. Traceability evidence

| Item | Artefact | Present |
|---|---|---|
| Business design brief (domain-sourced) | `domain/design.md` / SPEC §1–§2 | |
| §36A traceability (≥10 rows, referenced not inlined) | SPEC §10 → `domain/design.md §6.1` | |
| §36B canonical checklist | SPEC §11 | |
| State machine (declared + reachable) | SPEC §9 + review checklist §7 | |
| DTO definitions | SPEC §7 | |
| i18n keys (screen prefix) | SPEC §13 + `i18n/vi.json`, `i18n/en.json` | |
| Financial number semantics | `s4` §19.1 via `finoraFormat.ts` / screen formatter | |

## 4. Open findings at acceptance time

| Finding ID | Severity | Area | Status | Note |
|---|---|---|---|---|
| | | | OPEN / FIXED / ACCEPTED | |

| Severity | Count | Blocking? |
|---|---|---|
| CRITICAL | | yes — blocks acceptance |
| HIGH | | yes — blocks acceptance |
| MEDIUM | | tracked, may stay open |
| LOW | | tracked |

**Rule:** any open CRITICAL or HIGH finding ⇒ `DESIGN_REVIEW_PASS` and
`UX_REVIEW_PASS` = FAIL, and `SCREEN_ACCEPTANCE_PASS` cannot be set.

## 5. Evidence status labelling (§22 taxonomy)

| Aspect | Status (VERIFIED / DERIVED / FINANCIAL_REFERENCE / MOCK / UNVERIFIED / DOMAIN_GAP / UNKNOWN) | Note |
|---|---|---|
| Domain source of the screen's entities | | |
| Calculations shown | | |
| Data shown | | |
| Behaviours simulated in the prototype | | |

**Rule:** MOCK data must be visibly marked as MOCK on the screen. A screen that reports
MOCK behaviour as production-complete is a `FUNCTIONAL_PASS` failure, not a warning.

## 6. Acceptance decision

| Field | Value |
|---|---|
| Decision | ACCEPT / ACCEPT WITH CONDITIONS / REJECT |
| Decided by | |
| Date | |
| Conditions (if any) | |
| Next action | |
