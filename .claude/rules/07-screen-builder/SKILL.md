---
name: rules-07-screen-builder
description: >-
  07 — Screen Builder (mục lục). Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 07 — Screen Builder (mục lục)

## Mục lục (§1…§2)

1. [Nhánh con](#nhánh-con)
2. [Rules](#rules)

## §1 Nhánh con

- [`01_domain-template/SKILL.md`](./01_domain-template/SKILL.md)

## §2 Rules

# 07 — Screen Builder

**Law:** `01_final/SKILL.md` §8 · **Ops:** [`../../RULES.md`](../../RULES.md) · **Flow:** [`04_generation-and-adr/SKILL.md`](../01-constitution/04_generation-and-adr/SKILL.md)

## Rules

1. **Gate PASS first** (`08-validation/01_gate/SKILL.md`) — then build.  
2. Follow generation flow only — no shortcuts from old files.  
3. Domain content shape: [`DOMAIN-SCREEN-TEMPLATE.md`](./DOMAIN-SCREEN-TEMPLATE.md).  
4. Presentation chrome: `07-screen-builder/SKILL.md`.  
5. Implement in `fn-screen/src/{FIN}/` (+ `spa/` chrome) → `spa/_tools/build-spa.ps1`.  
6. Thin skills: `08-validation/06_agent-skills/` (cannot override Gate).

## Own

[`DOMAIN-SCREEN-TEMPLATE.md`](./DOMAIN-SCREEN-TEMPLATE.md)
