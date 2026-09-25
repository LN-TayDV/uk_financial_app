---
name: rules-08-skill-generate-doc
description: >-
  08.06 — Generate Screen Doc. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 08.06 — Generate Screen Doc

## Mục lục (§1…§1)

1. [Skill body](#skill-body)

## §1 Skill body

# Generate Screen Document

**Input:** FIN code or SPA hash  
**Output:** `.claude/archive/fn-screen/src/{FIN}/{FIN}-doc.md`  
**Law:** `.claude/rules/08-validation/04_spec-pack/SKILL.md` · Registry: `fn-screen/registry/FN-SCREEN-REGISTRY.md`

## Steps

1. Resolve FIN ↔ SPA via `fn-screen/registry/FN-SCREEN-REGISTRY.md`  
2. Read `fn-screen/src/{FIN}/section.html` (modal: sibling FIN*A… + `fn-screen/spa/_shared`)  
3. Write UX/UI only: Overview · Layout · Components · UX Rules · Navigation · Flow · Principles  
4. Cấm Business Rule / Item ID matrix  
5. Nhắc `generate-screen-content` rồi `generate-screen-review` — không gộp  

## One job

Chỉ `*-doc.md`.
