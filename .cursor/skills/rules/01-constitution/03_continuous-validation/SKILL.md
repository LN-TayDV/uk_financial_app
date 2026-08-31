---
name: rules-01-continuous-validation
description: >-
  01.03 — Continuous Validation. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 01.03 — Continuous Validation

## Mục lục (§1…§1)

1. [Continuous Validation Constitution](#continuous-validation-constitution)

## §1 Continuous Validation Constitution

# Continuous Validation (extension)

**Authority:** Subordinate to [`01_final/SKILL.md`](../01_final/SKILL.md) · Ops [`../../RULES.md`](../../RULES.md)  
**Status:** Mandatory extension (FINAL §9)  
**Router:** Lane **E** when validating SPA/`fn-screen`; Lane **B/C** for product Vue — do **not** require SPA Gate #0–29 for `uk.fn` view edits.  
Living law is this thin file only — do not restore a competing long constitution beside FINAL.

---

## 1. Principle

Product surfaces (Vue SoI **or** archive SPA) = **hypothesis validation for decisions** — not a report, slide deck, or KPI museum.

Every visible element must answer: *“Thông tin này giúp quyết định gì?”*

---

## 2. Continuous loop (every change)

```
Business Question → Hypothesis → Indicators → Evidence
  → Presentation (screen contract) → Interaction → Understanding (5s/30s/2m)
  → Gate → Improve or DELETE
```

---

## 3. Hard rules (deduped with FINAL)

1. No screen without a named **business question** (VN, one sentence).  
2. Hypothesis registered (Lane E: see Gate / hypothesis sections in [`../08-validation/01_gate/SKILL.md`](../08-validation/01_gate/SKILL.md); product: Decision Pack / SPEC).  
3. Evidence labeled; mocks ≠ institutional truth.  
4. Simulation = rehearsal only; hard wall vs TruthStore.  
5. **Vue (Lane C):** U0 CHECKLIST + U1 constitution. **SPA (Lane E):** [`../07-screen-builder/SKILL.md`](../07-screen-builder/SKILL.md) composition before build.  
6. Prefer delete/simplify — Accumulation Lock in [`../08-validation/01_gate/SKILL.md`](../08-validation/01_gate/SKILL.md).  
7. **No domain expansion** until core Decision screens PASS the right gate (product vs SPA).  
8. **Đệ quy SPA (Lane E only)** — [`02_recursive-deployment/SKILL.md`](./02_recursive-deployment/SKILL.md) §3 (**R0–R26**) · Gate #0–29. Pattern lặp ≥2 → thăng checklist.

---

## 4. Understanding tests

| Test | Must answer |
|------|-------------|
| 5s | Màn này xem vấn đề gì? |
| 30s | Chỉ số / khoảng cách / trạng thái cần chú ý? |
| 2m | Vì sao · ảnh hưởng · việc tiếp theo? |

---

## 5. Living docs

| Doc | Role |
|-----|------|
| `fn-router.mdc` + `CONSOLIDATION.md` | Product lanes A–E |
| `01/02_recursive-deployment/SKILL.md` | R0–R26 (Lane E) |
| `08/01_gate/SKILL.md` | STOP/GO SPA Gate (Lane E) |
| `07-screen-builder/SKILL.md` | SPA chrome / composition archive |
| `08/02_reference-ux/SKILL.md` | Reference UX (Lane E + patterns) |
| `09-product-ba/03_decision-spine/SKILL.md` | Spine + Decision Graph (Lane B) |
| `fn-sceen/vue-ui-components/CHECKLIST-vue-edit.md` | U0 Vue (Lane C) |
| `fn-screen/quality/` | SPA quality reports (Lane E) |

After material **SPA** change → update `fn-screen/quality/`. After **Vue** change → U0 checklist / audit AP0.
