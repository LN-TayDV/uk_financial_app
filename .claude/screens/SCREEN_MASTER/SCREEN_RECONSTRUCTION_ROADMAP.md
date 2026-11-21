# SCREEN RECONSTRUCTION ROADMAP — P1 output (proposes, does not execute)

> Ordered next steps to take the prototype to a **financial-grade** screen layer.
> Each step: goal · scope · owner · entry/exit · stop-gate. Nothing here modifies code;
> execution happens in later phases (P2+) after the user-gated decisions in
> `SCREEN_DISPOSITION_MATRIX.md`. All scope respects `PROJECT_BASELINE.md` §6 boundaries.

## Phase sequence (respects s4 chain: DOMAIN → … → SCREEN)

### P2 — Domain revalidation (clears M-09, M-01, M-10)
- **Goal:** confirm which of the 12 no-runtime-domain contexts (ACC ANL CAS CFN FRM ORD PFL
  SEC SET TAX TSX UID) have a real DDD basis vs design-intent; settle the **ORD semantic**
  (M-01) and Holding/Position synonymy (M-10).
- **Scope:** s4 §8A + runtime `ffr`/`func` evidence only. No screen edits.
- **Entry:** P1 DONE. **Exit:** each context tagged RUNTIME-VERIFIED / DESIGN-INTENT / REWORK-DOMAIN;
  M-01 answered.
- **Stop-gate:** ORD decision (gate 1) requires user sign-off — cannot be inferred.
- **STATUS (2026-11-05): DONE** — `domain/DOMAIN_REVALIDATION.md`. All 18 contexts tagged
  against live disk (not the stale §8A.1 snapshot). Findings: P2-01 (`func`→`fml` rename
  commit `d810d960`, 2026-10-25, 205 renames — stale SoT pointers recorded only), P2-02
  (corrected census: 6 `AggregateRoot` on disk incl. `PeriodFact`; `Customer`/`Invoice`.
  **These pre-date §8A.1 (2026-08-31/2026-09-17)** — the §8A.1/§8A.3 census scope
  under-reported; runtime did **not** grow, see P2-02 note). M-09 revised
  (PFL/SEC/SET design-intent; ANL/CFN/TAX partial; the rest runtime-verified).
  **M-01 (ORD) CLOSED on user Option A** (P2 stop-gate cleared). New M-12 in the
  mismatch register.

### P3 — Financial control kit (clears F-B-01..05, F-E, M-08)
- **Goal:** build ONE shared, accessible financial-control layer:
  `FinoraTable` (money/percent/Δ cells + pagination), `FinoraMatrix` (grid/listbox/combobox
  ARIA for heatmap/reconciliation), `FinoraCombobox` (searchable, constrained pickers),
  `FinoraMultiSelect` (managed checkbox batch-select), `FinoraChart` (scenario overlay).
- **Scope:** `prototype/src/components/ui/*` + token migration `--uk-app-*` (clears F-B-06).
- **Exit:** 5 primitives with component tests (F-F-02); i18n centralized via `useI18n`
  (clears F-B-07).
- **Stop-gate:** no screen reconstructed on raw `<table>`/`<select>` after this phase.
- **STATUS (2026-11-05): DONE (additive scope)** — `audit/FINANCIAL_CONTROL_KIT.md`.
  5 primitives delivered: `FinoraTable` extended (money via explicit currency code,
  percent, Δ cell with sign-driven tone, `aria-sort` + live region), `FinoraMatrix`
  (grid/columnheader/rowheader/gridcell + roving tabindex + arrow-key nav),
  `FinoraCombobox` (ARIA 1.2 combobox, constrained by default), `FinoraMultiSelect`
  (`aria-checked` true/mixed/false), `FinoraChart` (scenario overlay, pure merge
  helper). Global `--uk-app-*` definitions (36 tokens) + `finora` i18n namespace
  (vi/en). **91 new component tests**; `vitest` **1309/1309** green; `vue-tsc`
  exit 0; **0 `views/**` edits**. ⚠ `vite build` fails on a **pre-existing**
  malformed view (`views/sec/001/a/index.vue:173` "Invalid end tag") — reproduces
  with P3 stashed, file identical to HEAD; not a P3 regression (P3 §6.1).
  **Scope note:** the roadmap exit line ("no screen reconstructed on raw
  `<table>`/`<select>`") is **NOT** met and cannot be inside P3 — `views/**` is
  generated runtime ("regenerate, do not hand-edit"). P3 delivers the layer;
  **screen adoption is P9**. The test suite caught **10 real defects** in the new
  code, all fixed (notably: scenario merge mutated the caller's option; combobox
  ignored typed text; matrix could not toggle a selection off; Δ cell read the
  column key as its value field).

### P4 — Screen architecture (applies SPLIT/MERGE from disposition matrix)
- **Goal:** re-arch the flagged screens: **CFN/001–004 → 4 distinct layouts** (M-06/D-04),
  **ACC/001↔CAS/001 metric SoT dedup** (D-01/M-07), **DAT/200–202 → tabs** (D-02/M-04),
  **PFL/001 list→dashboard** (M-05/D-06), **TSX/001↔002 period workspace** (D-03).
- **Exit:** updated SPEC layouts; no code yet.
- **Stop-gate:** registry resync (add AUTH/001, DAT/007–202; drop SYS/107 → M-02/03) done first.
- **Status: DONE 2026-11-07 (scope đã định) — CFN deferred → P5.**
  - ✅ **D-01** (ACC/001 ↔ CAS/001) · **D-02** (DAT/200–202 → tab) · **D-03** (TSX/001+002 → 1 workspace 3 tab) · **D-06/M-05** (PFL/001 → PATTERN-004 dashboard) — 7 SPEC sửa.
  - 🔖 **CFN/001–004 + CFN↔FRM (D-04) → DEFERRED P5**: M-13 chưa re-derive; D-04 re-scoped (CFN/102 = *Covenant*); authority SPEC-vs-ALGO cần domain sign-off.
  - ⚠️ `safetyThreshold` owner (D-01 caveat) → user/domain owner.
  - **Evidence:** `.claude/work/evidence/P04-screen-architecture.md` · validator 82/87 PASS (không regression; 5 FAIL = baseline placeholder)

### P5–P8 — Data / calculation / analytics / API re-derivation
- **Goal:** wire screens to real SoT: calculation from `FormulaCatalog` #1–521 (no
  screen-side recompute, s4 §24), analytics SoT, API contract per s4 §25. Clears F-C-01
  (mock), F-G-02 (financial number semantics).
- **Exit:** MOCK badges or real data for ~60 phantom-live screens; state machines added (F-C-02).

### P9 — Screen reconstruction (KEEP → REWORK execution)
- **Goal:** rebuild ~38 REWORK screens on P3 primitives + P4 architecture, KEEP the ~22.
- **Exit:** all reconstructed screens pass 90%-quality + hard gates; `vitest` ≥1218 and
  `vue-tsc` stay green; no regression vs `PROJECT_BASELINE.md` §2.
- **Stop-gate:** this is where P10 (production promotion) becomes possible — still requires
  user "OK PROMOTE TO PRODUCTION" per CHECKPOINT.

## Registry resync task (small, do before P4)
Update `SCREEN_MASTER/REGISTRY.md` / `SCREEN_MASTER/MATRIX.md` / `SCREEN_MASTER/LAYOUT_INVENTORY.md` to disk truth (18 ctx / 72 groups /
87 SPEC): add AUTH/001, DAT/007, DAT/200–202; remove/flag SYS/107; fix `views/auth` naming.
(Read-only now — P1 records drift only; resync is a later authorized task.)

## WP — Design Review integration track (2026-11-05, DONE)

A **one-off workflow track**, not a phase in the P1–P13 chain. It integrates Design Review
/ UX-UI Audit / Functional Interaction Review / Continuous Improvement into the phases
that already exist, so a screen cannot be accepted on technical correctness alone.

| Step | Status | Where |
|---|---|---|
| WP1 — Workflow Audit | DONE | `audit/WORKFLOW_DESIGN_REVIEW_AUDIT.md` Part A |
| WP2 — Integration Mapping | DONE | same file Part B (§B.2 mapping table, §B.3 statuses, §B.4 deliverables, §B.5 overlap audit, §B.6 rollout) |
| WP3 — Workflow Update | DONE | `s5` §BA-6 · `s7` §4.8/§4.9 + validator · `s10` §3bis · `s12` Part 2 + §36E · `s13` §2bis · `SCREEN-MASTER-TASK.md` §26.1/§28/§29.1/§27 · `work/README.md` Q9 · `tasks/P3` §7.1 · `tasks/P12` step 11–12 · `review/TEMPLATES/*` (4) + `review/UX_UI_ISSUE_REGISTER.md` |
| WP4 — Consistency Audit | DONE | `audit/WORKFLOW_DESIGN_REVIEW_AUDIT.md` Part C |
| WP5 — Baseline & Checkpoint | DONE | `audit/WORKFLOW_DESIGN_REVIEW_AUDIT.md` Part D + `work/CHECKPOINT.md` |

**Effect on this roadmap:** P4 (screen architecture) and P9 (reconstruction) now also carry
§4.8/§4.9 in SPEC, and a per-screen review record. P9's exit line gains "every
reconstructed screen has a non-empty review record + 0 open CRITICAL/HIGH".

## Decision gates that unblock the chain (user sign-off needed)
1. **M-01 ORD semantics** — trade-order intent vs align to runtime `FinancialOrder`. *(cheapest, do first)*
2. **M-06 CFN split** — confirm 4 distinct analytical layouts.
3. **M-02 SYS/107** — delete vs re-provision.
4. **M-03 AUTH/001** — register + provision vs defer.
5. **D-01/D-04 metric SoT** — single-owner per metric (s4 §13).

## Explicit NOT-in-scope (per directive §16/§18)
No `uk.fn`/`uk.vue`/`uk.core` changes · no production promotion · no file deletion · no
prototype regeneration until P9 sign-off · no new SoT beyond these `SCREEN_MASTER/` docs.
