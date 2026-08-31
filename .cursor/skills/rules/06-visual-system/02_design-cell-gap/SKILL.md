---
name: rules-06-design-cell-gap
description: >-
  06.02 — Design Cell + Gap Grammar. Map Cell System → existing --fd-* tokens.
  Pointer only — implement in fn-screen/spa CSS. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 06.02 — Design Cell + Gap Grammar

## Mục lục (§1…§3)

1. [Vibe & type](#1-vibe--type)
2. [Token map (zero-break)](#2-token-map-zero-break)
3. [Gap Grammar L1](#3-gap-grammar-l1)

## §1 Vibe & type

**Vibe:** Financial Decision Dense — một mạch focus; không biển trắng; không marketing airy.

**Type bậc (một SPA):** H1 / H2 / H3 / body / label / status — chỉ dùng token mục §2. Không invent size lạ.

**Control:** input · select · chip · button cùng hàng timebar / Vùng 1 = `--btn-h` (25). Không invent 32px.

## §2 Token map (zero-break)

Extend & align — **cấm** rewrite `:root` / hệ token song song.

| Cell | Token sẵn |
|------|-----------|
| intra | `--fd-gap-xs` |
| inter | `--fd-gap-sm` |
| section | `--fd-gap` |
| body | `--text-base` |
| label | `--text-sm` |
| H2 | `--text-lg` / `--ig-font-title` |
| H1 | `--text-xl` → `--text-2xl` chỉ khi đã có |
| control height | `--btn-h` |

Code CSS chỉ `var(--fd-*)` · 8pt · WCAG `focus-visible`. Hạn chế `!important`.

## §3 Gap Grammar L1

**Proximity:** cùng việc gần; khác việc xa **một** bậc.

**4 chunk L1:** Hỏi | Chức năng màn (Vùng 1) | Lấy số (Vùng 2 / timebar) | Vị thế + Việc

| Luật | PASS | FAIL |
|------|------|------|
| inter | ≈ 0.75–1× `--btn-h` giữa chunk | ≥ `--fd-gap-xl` mặc định giữa hỏi/V1/timebar/Position/Focus |
| timebar→Position | ≤ 2× `--btn-h` | > 2× = FAIL |
| park / hidden / empty | `display:none` — không giữ chỗ | placeholder cao trống |
| `main.content` | `flex-start` + `gap: var(--fd-gap-sm)` | `space-between` / `flex-grow` phình hố |

**Runtime SSOT:** `fn-screen/spa/_src/css/spa-product.css` · bone order JS: `product-modals.js` (`ensureTopActions` / `ensureTimebarRow2`).

**Không đổi cùng densify PR:** `--btn-h` · `ig-row-h` · modal R19–R23 size-lock.
