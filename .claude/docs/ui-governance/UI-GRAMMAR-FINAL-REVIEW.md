# UI GRAMMAR CONSOLIDATION — FINAL REVIEW (v2)

> Completes user mission: **UI Grammar Consolidation — Final Review & Constitution**.  
> **No Vue UI edits** in this pass. CF = test case only.

---

## Pipeline executed

```text
UK SOURCE (561 xhtml, NOT_ANALYZED=0)
  → EXHAUSTIVE signal inventory (existing coverage)
  → DEEP exemplars (cmm001, cas001, cas001d, cas003, cmf001, cps016, cli001, cmm011, …)
  → ARCHETYPE A–M map + frequency
  → CORE-RULES (16 WHEN/MUST cards + evidence)
  → CONSTITUTION v2 (Layers 1–7)
  → SPA VIOLATION AUDIT (81 Vue screens)
  → REMOVE/MERGE (no new micro-rules)
  → FINAL GRAMMAR (small, strong)
```

---

## Deliverables

| Artifact | Path |
|----------|------|
| Constitution v2 | `FINAL-UI-CONSTITUTION.md` |
| Core rule cards | `CORE-RULES.md` |
| Archetype map | `UK-ARCHETYPE-MAP.md` |
| SPA reverse-test | `SPA-VIOLATION-AUDIT.md` |
| Grammar pack | `docs/ui-grammar/*` (unchanged owners; CORE points in) |
| Coverage proof | `docs/ui-grammar/UK-VIEW-COVERAGE.md` |

---

## UK → Grammar (not appearance)

| Observation | Abstraction |
|-------------|-------------|
| functions-area / contents-area everywhere | UI-SHELL-001 |
| fixed-flex / L\|R MD, card≈0 | UI-LAYOUT-001 · 002 |
| Search above grid in master | UI-SRCH-001 |
| proceed + danger + goback edge | UI-ACT-001 · 002 · UI-NAV-001 |
| Tabs inside detail | UI-TAB-001 |
| Dialog bottom actions | UI-MOD-001 |
| Hub = big task buttons | UI-HUB-001 |
| Charts nearly absent | UI-CHART-001 default omit |
| Form label columns | UI-FORM-001 |

**Hard evidence:** 200/202 UK focus-pattern screens have **no** `card` token → decorative card walls are **SPA drift**, not UK grammar.

---

## SPA audit headline

| | |
|--|--|
| Worst drift | **CFO** `*-a-card` (~83) — violates Structure≠Container |
| Secondary | **APAR** carded sections |
| Test case | **CF** post-`/fn-ui` — journey/actions/chart progressive ≈ aligned |
| Shell | `#actions` / `app-page-layout` generally OK |

---

## Rule hygiene this pass

| Action | Result |
|--------|--------|
| ADD L0 micro-rules | **0** |
| ADD CORE cards | **16** (formalized from existing grammar — not a flood of new ideas) |
| MERGE | Narrative “be like UK / be simple” → CORE WHEN/MUST |
| REMOVE as law | Pixel copy · CF-as-SoT · card-as-hierarchy |
| DEMOTE | Hard px → tokens/intent |
| GAPS kept thin | Scroll/loading — notes only |

---

## Decision tests (can `/fn-ui` decide?)

| Case | Decidable? | Via |
|------|------------|-----|
| Table+Detail L/R vs wrap card | **Yes** | UI-LAYOUT-001/002 |
| Button placement | **Yes** | UI-ACT-001 ownership |
| Chart yes/no | **Yes** | UI-CHART-001 |
| Tabs meaning | **Yes** | UI-TAB-001 |
| Hub vs dashboard | **Yes** | UI-HUB-001 |
| Filter placement | **Yes** | UI-SRCH-001 |
| Flattened metrics | **Yes** | UI-IA-001 |

---

## What “success” means

A **new** screen is **generated from Grammar**, not copied from UK pixels or from Dòng tiền.

Next application target (not done here): **`/fn-ui` on CFO** (then APAR) using this Constitution.
