---
name: rules-01-constitution
description: >-
  01 — Constitution (mục lục tầng). Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 01 — Constitution (mục lục tầng)

## Mục lục (§1…§4)

1. [Phạm vi](#phạm-vi)
2. [Nhánh con](#nhánh-con)
3. [Quy ước đánh số](#quy-ước-đánh-số)
4. [Liên kết](#liên-kết)

## §1 Phạm vi

Tầng hiến định gốc. Mọi điều khoản sống trong folder con `NN_*/SKILL.md` — không file lẻ cạnh SKILL cha.

## §2 Nhánh con

- [`01_final/SKILL.md`](./01_final/SKILL.md) — FINAL constitution
- [`02_recursive-deployment/SKILL.md`](./02_recursive-deployment/SKILL.md) — Recursive **R0–R26** (+ **R-BF**)
- [`03_continuous-validation/SKILL.md`](./03_continuous-validation/SKILL.md)
- [`04_generation-and-adr/SKILL.md`](./04_generation-and-adr/SKILL.md) — Generation flow + ADR
- [`05_best-first-recursive/SKILL.md`](./05_best-first-recursive/SKILL.md) — **«đệ quy» = Best-First Graph Search**
- [`06_financial-decision-intelligence/SKILL.md`](./06_financial-decision-intelligence/SKILL.md) — Master prompt: mỗi màn phải có ý nghĩa tài chính/quyết định thật (không chỉ KPI/chart trang trí), ưu tiên tái dùng UI có sẵn

## §3 Quy ước đánh số

Cha `^\d{2}-…$` · Con `^\d{2}_…$` · Lá = đúng 1× `SKILL.md`. Layer mới = 11+. Corpus → `fn-screen/`.

## §4 Liên kết

Ops [`../../RULES.md`](../../RULES.md) · Map [`../../MAP.md`](../../MAP.md) · Package [`../../fn-screen/`](../../fn-screen/README.md)
