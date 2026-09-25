---
name: rules-08-skill-generate-review
description: >-
  08.06 — Generate Screen Review. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 08.06 — Generate Screen Review

## Mục lục (§1…§1)

1. [Skill body](#skill-body)

## §1 Skill body

# Generate Screen Review

**Output:** `.claude/rules/08-validation/fn-screen/reviews/{FIN}-review.md`  
**Cấm** ghi review vào `fn-screen/src/`.

## Steps

1. Đọc `{FIN}-doc.md` + `{FIN}-content.md`  
2. Critical ≥5 vòng · Visual (Layout/Scroll/Balance/Density/…)  
3. Issue đủ Root Cause · Impact · Proposal; Visual 8 trường  
4. Stop khi 2 vòng sạch mỗi nhánh  

## One job

Chỉ `*-review.md` trong `fn-screen/reviews/`.
