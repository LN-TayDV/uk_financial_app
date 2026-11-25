# Consolidation Plan — Financial App → `uk.fn` production

**Repo:** `C:\Users\PC\Documents\AI_project\uk_financial_app` (Finora)  
**Plan file:** `.kilo/plans/1795482586037-uk-fn-consolidation-plan.md`  
**Mode:** Plan only — no source edits, no writes to `uk.fn/fn.web/view/`, no promotion without explicit `OK PROMOTE TO PRODUCTION`.

---

## 1. Context & verified current state

**Stack & boundaries** (`.claude/governance/AGENTS.md`, `CLAUDE.md`, `CHECKPOINT.md`):

| Area | Role | Permission |
|---|---|---|
| `uk.core` | Django common lib (`nts.arc`, `application`) + thin host | READ-ONLY |
| `uk.fn/fn.ctx` | BE DDD feature incl. `FormulaCatalog` (#1–521) | READ-ONLY |
| `uk.fn/fn.web` + `uk.vue` | Vue-TS FE | READ-ONLY |
| `uk.fn/shr` | shared | — |
| `uk.fn/fn.web/view/` | production view tree = **EMPTY** (0 files, deleted @ f91e4f16) | **FORBIDDEN** until P10 + user approval |
| `programs.json` | absent; runtime registry = Python `ProgramsManager` (`_PROGRAMS`, 62 entries, `uk.core/application/web/navigation/`) | — |
| `.claude/work/tasks/`, `.claude/work/evidence/` | writable workflow state | FULL |
| `.claude/screens/{CTX}/{NNN}/**` spec content | evidence-gated edits only | ✅ w/ `evidence_id`/`#ID`/user directive |
| `.claude/screens/` tree layout, `REGISTRY.md`, `prototype/` | READ-ONLY | ❌ |

**P-state** (SoT = `work/STATUS.md` / `CHECKPOINT.md` / `ROADMAP.md`):

| Phase | Status | Note |
|---|---|---|
| P1–P8 | DONE | discovery, audit, scorecard, components, formula, backend, data realness, MathML |
| P9 | IN_PROGRESS | gap closure; G1 = 0 promotion candidates (max score 68.8%); vitest 1218/1218 PASS, vue-tsc PASS |
| P10 | AWAITING_APPROVAL | needs P9 ≥5 candidates + `OK PROMOTE TO PRODUCTION` |
| P11/P12 | BLOCKED | wait P10 |
| BR-01…BR-07 | DONE | independent book-research track, no production edits |

**Key findings carried forward:** 60 MOCK screens (phantom live data); 4 screens NO_BACKEND_ENDPOINT; 87 screens across 18 contexts (ACC, ANL, APA, AUTH, CAS, CFN, DAT, FRM, GOV, HOM, ORD, PFL, SEC, SET, SYS, TAX, TSX, UID); 83/87 screens unreviewed (Q9 backlog U-7); 35 screens no test; 50 screens Q1<3; 18 SHELL screens; prior out-of-gate deletion of 28 `view/apar/**` files (rollback baseline `dbb3fbd3`, left untouched per user decision 2026-11-04).

---

## 2. Locked decisions

1. Keep the existing P1→P12 chain as the consolidation backbone; do **not** re-run DONE phases (P1–P8, BR chain).
2. P9 is the live work: raise **≥5 screens** to promotion-ready (≥90% + Q1–Q9 + test + not SHELL).
3. P10 prepares a **diff proposal only**; **no write to `uk.fn/fn.web/view/`** until `OK PROMOTE TO PRODUCTION`.
4. New-screen sequence Domain → Entity Research → Entity Model → Data → Calculation → Analytics → Screen → Integration → Validation maps to skills **s4 → s5 → s7 → s10 → s11 → s12 → s13** (per `fn-router.md` §5, `AGENTS.md` hard boundary).
5. `.claude` workflow/tasks/skills cleanup (remove overlapping processes) is a writable prep step limited to `.claude/work/` + pointer files; tree layout, `REGISTRY.md`, `prototype/` stay read-only.

---

## 3. Plan tasks (P1–Pn)

### P0 — `.claude` workflow, tasks & skills consolidation (prep)
**Objective:** remove overlapping processes in `.claude/`; single owner per concern.
- Input: `.claude/work/`, `.claude/skills/`, `.claude/governance/`, `CLAUDE.md`, `INDEX.md`
- Dependencies: none
- Output: pointer cleanup in `work/README.md`/`ROADMAP.md`/`CHECKPOINT.md` (defer to `STATUS.md` as SoT); confirm 11 active skills (s1–s15 minus superseded s6/s8/s14/s15) remain canonical; archive already moved, no new duplicates
- Acceptance: exactly one owner per concern (`INDEX.md` §5 precedence); no duplicate task/evidence files; `CLAUDE.md` §2 scope unchanged
- Verification: read-only review; UTF-8/BOM clean (`CHECKPOINT.md` maintenance log)

### P9 — Screen gap closure (live)
**Objective:** ≥5 screens promotion-ready to unblock P10.
- Input: `evidence/P03-quality-scorecard.md`, P04–P08 evidence, screen SPECs
- Dependencies: P1–P8 DONE
- Output: `evidence/P09-gap-closure.md` (G1–G9); `STATUS.md` P9→DONE
- Acceptance: ≥5 screens ≥90% + Q1–Q9 + test + not SHELL; i18n vi/en parity 0; 0 console.log/alert in modified files; Q9 review record + §4.8/§4.9 per candidate screen
- Verification: `npm run uk -- check`, `npm run uk -- test`, per-screen vitest; `vue-tsc --noEmit`
- Note: user designates screens/cycles (CHECKPOINT requires user designation)

### P10 — Controlled promotion (gated)
**Objective:** batch diff proposal into `uk.fn/fn.web/view/`; await approval.
- Input: P9 promotion candidates, `evidence/P09`, P04/P06 evidence
- Dependencies: P9 DONE (≥5 candidates)
- Output: `evidence/P10-controlled-promotion.md` (R1–R8); diff proposal (not applied); rollback plan
- Acceptance: batch 3–5 screens; compatibility matrix per screen (component/API/route/i18n/state); `programsJsonRelativePath` finding recorded; report delivered; **stop** awaiting `OK PROMOTE TO PRODUCTION`
- Verification: dry-run `npm run uk -- sync` (codegen impact); dry-run rollback
- **Gate:** no production write without explicit user approval

### P11 — Regression & integration verification
**Objective:** full BE/FE suite PASS after promotion.
- Depends: P10 approval + production write
- Output: regression report (formula correctness, API contracts, navigation tree); `STATUS.md` P11→DONE
- Verification: `pytest uk.core`, vitest suite, navigation/programs tree check

### P12 — Independent review & release readiness
**Objective:** PASS/FAIL/BLOCKED classification; spot-check 5 screens; U1–U17.
- Depends: P11 DONE
- Output: release-readiness report; source→dest mapping report + missing-items list (master prompt §5); `STATUS.md` P12→DONE
- Verification: U1–U17 (LAW.md) on all production screens; spot checks

---

## 4. Risks

- Production `view/` empty + `programs.json` missing → codegen/sync gaps may block P10; assess, do **not** auto-create a new registry.
- P9 G1 = 0 → P10 cannot open until ≥5 screens reach ≥90% + Q9 (design-review backlog 83/87).
- 60 MOCK screens / 4 NO_BACKEND_ENDPOINT → document findings; never upgrade MOCK/UNVERIFIED to VERIFIED.
- Out-of-gate `view/apar/**` deletion (baseline `dbb3fbd3`) — leave as-is; no rollback action now.

---

## 5. Validation

- Tests: vitest suite + per-screen `*.test.ts`; BE `pytest uk.core`
- Type-check: `vue-tsc --noEmit`
- Build: `npm run build` (prototype)
- Gates: Q1–Q9 + U1–U17 (LAW.md)
- Evidence: mapping source→dest report + missing items list (master prompt §5)

---

## 6. Open questions (resolve before execution)

1. Which screens/cycles does the user want prioritized in P9 (CHECKPOINT requires user designation)?
2. Confirm reuse of existing P1–P12 chain as consolidation backbone (no new P-numbers).
3. Confirm P0 cleanup scope limited to `work/tasks/`, `work/evidence/`, pointer files (no tree-layout changes).
