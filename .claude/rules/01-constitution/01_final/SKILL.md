---
name: rules-01-final
description: >-
  01.01 — FINAL Constitution. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 01.01 — FINAL Constitution

## Mục lục (§1…§1)

1. [FINAL Constitution](#final-constitution)

## §1 FINAL Constitution

# Final Constitution

**Document:** `01_final/SKILL.md` (was FINAL-CONSTITUTION)  
**Path:** `.claude/rules/01-constitution/01_final/SKILL.md`  
**Date:** 2026-07-25  
**Status:** **SOLE AUTHORITY** for product & SPA skill work  
**Operating rules (deduped):** [`../RULES.md`](../../RULES.md) — agents apply RULES; this file remains law.

All prior constitutions, SPA-46 reports, Product OS scaffolds, and skill instructions are subordinate.  
**If they conflict with this file or RULES — ignore `_archive` and competing drafts.**

---

## 1. Product purpose

**Vietnam Financial Decision Observatory**

Help Vietnamese business users **prepare financial decisions**:

- see the situation  
- understand why it matters  
- explore alternatives  
- know what to think next  

**Not:** ship dashboards, metric museums, or developer consoles as the product.

**Conflict stack (never invert):**  
Decision quality → User understanding → Financial correctness → Explainability → Workflow → Interaction → Visualization → Beauty

**Vietnam backbone:**  
Policy → Macro → Industry → Enterprise → Statements → Cash → Risk → Valuation → Decision

---

## 2. User decision model

- Design unit = **business question**, not page title.  
- Product screens follow: Situation → Insight → Reason → Exploration → Understanding → Next step.  
- Guide by **next business question**, not screen codes.  
- Domains connect (e.g. Cash ↔ APAR).  
- A screen that cannot name its decision is **invalid** → remove definition.

---

## 3. Truth model

- One shared decision context for the journey.  
- Illustration / demo must be labeled — never silent substitute for truth.  
- UI and mocks **cannot** create institutional truth.

---

## 4. Evidence model

- Evidence = support for understanding.  
- Supporting / reference / illustration allowed and labeled.  
- **Do not invent** primary verified evidence when absent.  
- Forbidden fake outcomes: `approved`, `verified`, `confirmed`, `finalDecision` from mock/sim.

---

## 5. Simulation model

- Simulation = **rehearsal**, not truth.  
- Hard wall: Simulation ✕→ TruthStore.  
- Every control: “Bạn muốn thử điều gì?” → change → impact → **business meaning**.  
- Calculator-without-meaning is unconstitutional.

---

## 6. Experience model

| Forbidden (delete) | Required |
|--------------------|----------|
| Dashboard-first | Decision support |
| Data dumping | Understanding first |
| KPI wall / card collection | Insight → reason → explore |
| Technical metadata in main UI | Audit/disclose only |
| Developer terms in UI | Vietnamese business language |
| Fake approval feeling | Honest boundaries |
| Sim pretending to be truth | Labeled rehearsal |

Progressive disclosure. Dialogue with user — not system log.

---

## 7. Visual model

- Importance = visual weight.  
- Product layout: L1 insight · L2 why · L4 explore · L3 evidence disclose.  
- Numbers = evidence, not the message.  
- Visual cannot invent a new decision model.

---

## 8. Screen creation rules

Only this pipeline:

```
Business Question
  → Decision Objective
  → User Journey
  → Necessary Information
  → Evidence
  → Simulation
  → Experience Layout
  → Visual Components
  → Implementation
  → Test
```

No shortcuts. No “because an old file asked.”  
Trace backward to purpose required. Missing link → do not build / remove definition.

Runtime: **product UI** = `uk.fn/**/view/**` (Lane C/D). **Archive SPA** = `.claude/archive/fn-screen/` (Lane E).  
Screen contract Vue: U0+U1. SPA chrome: `07-screen-builder/SKILL.md`.

---

## 9. Validation rules

**Constitution Gate (first):** Business · Truth · Evidence · Simulation · Experience · Visual — all answered or **STOP**.

**Financial Dashboard Continuous Validation (mandatory extension):**  
[`03_continuous-validation/SKILL.md`](../03_continuous-validation/SKILL.md)

**SPA Recursive Deployment (mandatory for mọi đệ quy màn — Lane E):**  
`02_recursive-deployment/SKILL.md` — checklist pattern đã lặp; thăng cấp khi học lại ≥2 lần.

- Business Question → Hypothesis → Indicators → Evidence → Dashboard → Interaction → Understanding  
- No Domain Expansion without Gate  
- Hypotheses / quality: `fn-screen/quality/` + Gate §2 Accumulation (Lane E). Product Vue: U0+U1 + registry.

**Then** technical gates on the **correct surface** (Vue SoI Lane C/D **or** SPA Lane E).

New developer: top-level `01`–`08` (law) + `09` BA + project `fn-router` / `CONSOLIDATION` — not historical forests.

---

## Sole chain

```
Management Thinking
  → Business Decision Philosophy
  → Product Constitution (this file)
  → Financial Dashboard Continuous Validation (extension)
  → SPA Recursive Deployment Constitution (đệ quy checklist)
  → System (Truth / Evidence / Simulation)
  → Experience
  → Visual
  → Screen Contract
  → SPA Implementation
  → Validation
```

Anything outside this chain is **removed from the active skill system**.
