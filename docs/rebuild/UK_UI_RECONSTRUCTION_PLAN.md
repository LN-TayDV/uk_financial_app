# UK UI Reconstruction Plan

> Phase 5 · **STOP_AFTER_PLAN: true** · **NO_CODE: true**  
> Date: 2026-08-29  
> SoT: UK AT grammar · Audit: `docs/rebuild/_uk_grammar_audit.json`  
> Outputs: this PLAN · [UK_SCREEN_MIGRATION_MATRIX.md](./UK_SCREEN_MIGRATION_MATRIX.md) · [UK_UI_DESIGN_RULES.md](./UK_UI_DESIGN_RULES.md)

---

## 1. Verdict

FN already has **86/86** `uk-design.md` marked `implemented` from a prior COM-oriented Phase 2.  
This reconstruction **re-bases the grammar on UK AT**, reclassifies patterns A–K, and plans foundation → refs → fleet — **without editing Vue yet**.

**Do not start Phase 6 until `APPROVE_PLAN: true`.**

---

## 2. Counts (Phase 0–4)

| Metric | Value |
|--------|------:|
| FN `index.vue` | **86** |
| Design MD present | **86** |
| Pattern A TABLE/INQUIRY | 11 |
| Pattern B TABLE+DETAIL | **10** (incl. CF101/CF102 override) |
| Pattern C SETTING | 0 curated (merge into B for FN catalogs) |
| Pattern D DETAIL FORM | 20 |
| Pattern E SIDEBAR | **0 product** (only DEMO workspace toy) |
| Pattern F HUB | 9 |
| Pattern G DIALOG | 1 (`FFR001_B`) |
| Pattern I REPORT | 8 |
| Pattern J PAIR | 8 |
| Pattern K MATRIX | 4 |
| OTHER / DEMO | 15 DEMO + review |

### Gap hotspot (code audit)

| Gap | Screens (approx) | Severity |
|-----|-----------------:|----------|
| `#actions` without `.fn-actions--halves` | **52** | Medium — Action Grammar |
| Chip/button-tab vs `nts-tab-panel` | **6** | High |
| Inline chart on list (needs modal/J review) | **4** | Medium |
| HTML table vs t-grid (ADR possible) | **1** | Medium |
| Product Pattern E unused | **0** | Low — no false E invent |

---

## 3. Risk summary

| Risk | Why | Mitigation |
|------|-----|------------|
| Over-rewrite “implemented” screens | Prior Phase 2 claimed done on COM grammar | Treat AT as SoT; migrate by gap, not full rewrite |
| Chart grammar conflict | Pair J vs Chart→Modal | MD justification per screen |
| Action 50\|50 mass change | 52 screens | Shared foundation class first (P0) |
| Matrix ADR (CF003, DATA002) | Financial matrices | Keep HTML + ADR; do not force t-grid |
| DEMO fleet | 15 screens | **N/A** for product grammar — leave last |

---

## 4. Execution order (after approve)

```text
P0 Foundation (shared tokens / fn-actions / tab / chart helper)
    ↓
P1 Canonical refs (must match AT REFs)
    CF101_A  → Pattern B  (kmk/003)
    SYS101_A → Pattern D  (kdw/006)
    SYS104_A → Pattern K
    CF003_A  → Pattern I  (+ ADR matrix)
    HOME001_A→ Pattern F  (kmf/001)
    ↓
P2 Fleet by matrix Risk H → M → L
    ↓
P3 QA: build · audit_uk_screens · regression checklist
    ↓
P4 Seal docs (no commit unless user asks)
```

### P0 Foundation checklist (no screen business change)

1. Document/enforce `.fn-actions.fn-actions--halves` in layout guide.
2. Confirm `--uk-app-action-height` / gap tokens in shared CSS.
3. Ban list in lint/doc: chip-tabs, per-screen button height.
4. Optional shared “Chart modal from table” helper (design-only until code wave).
5. Ensure `#functions-area-bottom` path exists for dialogs.

### P1 Refs — success = one screen “teaches” the pattern

| Ref | Pattern | AT twin | Adjust focus |
|-----|---------|---------|--------------|
| CF101_A | B | kmk/003/a | Already strong MD+grid — seal as golden |
| SYS101_A | D | kdw/006/c | Form-row + halves |
| SYS104_A | K | — | Matrix ADR clarity |
| CF003_A | I | — | Criteria in `#actions` + report table |
| HOME001_A | F | kmf/001/a | Hub tiles + caret; no false CRUD |

---

## 5. What we will NOT do

- Card redesign, color play, field alignment one-offs.
- New Pattern E without real sidebar IA.
- Port 75k Excel / CBM UI under this task (separate track).
- Commit unless user requests.

---

## 6. Phase gate

| Item | Status |
|------|--------|
| Phase 0 AT grammar | **DONE** → `docs/research/UK_AT_LAYOUT_GRAMMAR.md` |
| Phase 1 FN inventory | **DONE** → `_uk_grammar_audit.json` |
| Phase 2 classify A–K | **DONE** → matrix |
| Phase 3 gap audit | **DONE** → matrix Gaps column |
| Phase 4 mapping | **DONE** → matrix FN layout |
| Phase 5 PLAN+MATRIX+RULES | **DONE** |
| Phase 6 P0 Foundation | **DONE** → `docs/rebuild/UK_P0_FOUNDATION.md` |
| Phase 7 P1 Canonical refs | **DONE** → CF101 B · SYS101 D · SYS104 K · CF003 I · HOME F |
| Phase 8 Fleet (P2) | **DONE** → `docs/rebuild/UK_FLEET_P2_STATUS.md` · chart ADR |
| Phase 9 QA | Partial — build product modules; DEMO N/A |

```text
APPROVE_PLAN: true
APPROVE_FLEET: true
```
