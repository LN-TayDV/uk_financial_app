---
name: financial-ui-grammar-engine
description: >-
  Foundation for /fn-ui: reverse-engineer UK into executable UI Grammar;
  decide component placement by task/relationship/spatial rules — never by
  taste, leftover space, or current DOM. Load before any Financial UI layout
  work. Use when /fn-ui, layout decision, UK grammar, master-detail, table-detail.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# FINANCIAL UI GRAMMAR ENGINE

> **Foundation skill — L6 execution procedure for `/fn-ui` (not a competing SoT).**  
> **SOLE AUTHORITY:** `docs/ui-governance/FINAL-UI-CONSTITUTION.md`  
> **L2 Grammar:** `docs/ui-grammar/` · Living UK index: [`UK-UI-GRAMMAR.md`](./UK-UI-GRAMMAR.md)  
> Full procedure text: [`FINANCIAL-UI-GRAMMAR-ENGINE.md`](./FINANCIAL-UI-GRAMMAR-ENGINE.md) (axioms defer to L0/L2)

---

## What this is / is NOT

**IS:** Reverse-engineer how UK organizes information, space, components, nav, list/detail, form, table, action, state, workflow → **UI Grammar that generates layout decisions**.

**IS NOT:** Make UI prettier · recolor · restyle fonts · copy a few UK screens · invent layout · “look modern”.

```text
UK SCREENS → REVERSE ENGINEERING → UI GRAMMAR
  → SCREEN ANALYSIS → Layout A|B|C → SCORE → IMPLEMENT
  → VISUAL REVIEW → SELF-CRITIQUE → REFACTOR → UPDATE GRAMMAR
```

Learn **how UK decides UI**, not **what one UK screen looks like**.

---

## Absolute rules (never skip)

1. **Current UI is WRONG for layout** — INPUT for capability/binding/data/workflow only.  
2. **Never place a component because there is space** — only for user/business/spatial/UK reasons.  
3. **Do not code until** inventory → UK match → ≥3 layout options → scored decision → `UI-DECISION.md`.  
4. **Relationships over templates** — `Table↔Detail`, `Table↔Chart`, `List↔Detail`, `Filter→Data→Decision` are **relationship patterns**, not rigid frames for every screen.  
5. **Second pass mandatory** — find ≥3 layout problems after first implement; third pass = full-screen recheck.  
6. **Existing rules are not immutable** — KEEP / UPDATE / REPLACE / REMOVE / MERGE.  
7. **Ultimate rule:** WHY HERE / WHY THIS WIDTH / WHY BESIDE / WHY NOT TAB|MODAL|SPLIT — if unanswered, layout fails.

---

## Load order (every `/fn-ui`)

1. `docs/ui-governance/FINAL-UI-CONSTITUTION.md` (**L0 SoT**)  
2. This skill procedure + `FINANCIAL-UI-GRAMMAR-ENGINE.md` (L6 — do not invent axioms)  
3. **`docs/ui-grammar/UK-VIEW-COVERAGE.md`** — forbid UK claims if `NOT_ANALYZED ≠ 0`  
4. `docs/ui-grammar/*` (L2)  
5. L1 `00` / `13` / `12`  
6. U0/U1 · target group screens  

Conflict → `docs/ui-governance/RULE-CONFLICTS.md`; never silently ignore.

**Absolute:** DO NOT DESIGN FROM EXISTING CODE. Explain every important placement or continue refactoring.  
**Do not add rules** without FINAL-UI-CONSTITUTION §7 Abstraction Test.



---

## Component gate (7 questions)

Before placing any major component:

1. Serves which task?  
2. Which information hierarchy level?  
3. Depends on what?  
4. What depends on it?  
5. User looks at it before or after?  
6. User operates it before or after?  
7. Where minimizes cognitive load?  

**If unanswered → DO NOT PLACE.**

---

## Spatial priority (L0–L8)

L0 Global nav → L1 Screen identity → L2 Primary task → L3 Context/filter → L4 Primary data → L5 Supporting → L6 Secondary action → L7 Auxiliary → L8 Rare/technical.  

**L6–L8 must not out-occupy L2–L4.**

---

## Layout decision minimum

| Artifact | Required |
|----------|----------|
| Component inventory table | Yes (else no refactor) |
| ≥3 layout candidates A/B/C | Yes |
| Scorecard /100 | Yes (≥90 to PASS) |
| `UI-DECISION.md` per screen/family | Yes before code |
| UK evidence (≥ multi-screen when pattern) | Yes |
| Hard-fail check | Yes |

Templates: [`templates/UI-DECISION.md`](./templates/UI-DECISION.md)

---

## Priority when rules conflict

1. Business correctness  
2. User task clarity  
3. Information hierarchy  
4. UK Grammar  
5. Financial UI rules  
6. Existing design system  
7. Visual consistency  
8. Implementation convenience ← **last**

---

## After each group

Update Grammar (strengthen/merge/remove). Goal: **fewer, stronger rules** — not more rules.
