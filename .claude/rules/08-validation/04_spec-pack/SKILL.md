---
name: rules-08-spec-pack
description: >-
  08.04 — Screen Spec Pack (R26). Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 08.04 — Screen Spec Pack (R26)

## Mục lục (§1…§2)

1. [Spec Pack R26](#spec-pack-r26)
2. [Component Catalog](#component-catalog)

## §1 Spec Pack R26

# SPA Screen Spec Pack (R26) — Screen Detail

**Package:** [`fn-screen/README.md`](../../fn-screen/README.md)  
**Registry:** [`FN-SCREEN-REGISTRY.md`](./FN-SCREEN-REGISTRY.md)  
**Chrome:** `fn-screen/spa/` (tokens · modal shell · build) — **không** CSS nghiệp vụ màn ở đây  

## Screen Detail (mỗi FIN — Main hoặc Modal)

```
fn-screen/src/{FIN}/
  {FIN}-doc.md       — Overview · Layout · Components · Modal size · R-refs
  {FIN}-content.md   — copy VN · nhãn control · CTA
  section.html       — markup L1 hoặc body modal
  screen.js          — behavior (có thể stub có comment)
  screen.css         — layout/spacing riêng màn (scoped data-fin / #SPA)
```

| Surface | Folder | SPA |
|---------|--------|-----|
| Main L1 | `FIN00n` | hash registry (`MAIN-*`…) |
| Modal A–D | `FIN00nA…` | template `fd-tpl-{FIN}` trong build |

## Luật cứng

1. Mỗi FIN trong registry **đủ 5 file** trên — thiếu = FAIL.  
2. Shared chỉ `fn-screen/spa/` — cấm màn phụ “ăn ké” CSS/JS của CF-01.  
3. CSS nghiệp vụ màn → `src/{FIN}/screen.css` (token chung OK ở spa).  
4. Sửa html/js/css FIN → cùng turn cập nhật doc+content (changelog 1–3 dòng).  
5. Review ngoài fn-screen → `screen-reviews/`.  
6. Main ⊄ Modal. Item `{FIN}-NNN`. Cấm sửa tay `spa.html`.  
7. Thiên vị chỉ CF-01 đủ pack = FAIL.

## Build

`fn-screen/spa/_tools/build-spa.ps1`

- Assemble mọi L1 `section.html` theo registry order  
- Link mọi `screen.css` / `screen.js`  
- Modal packs → `_src/modals/{FIN}/` + `<template id="fd-tpl-{FIN}">`  
- `legacy=0` · preflight đủ Screen Detail  

Ensure scaffold: `_tools/_ensure-screen-detail.js`

## Skills

`rules/08-validation/06_agent-skills/generate-screen-{doc|content|review}` — một việc/skill.

## §2 Component Catalog

# SPA Screen Component Catalog

**Document:** `SPA-SCREEN-COMPONENT-CATALOG.md`  
**Path:** `.claude/rules/08-validation/SPA-SCREEN-COMPONENT-CATALOG.md`  
**Authority:** FINAL-CONSTITUTION · Continuous Validation · [`01_gate/SKILL.md` § Accumulation](../01_gate/SKILL.md#accumulation-lock)
**Date:** 2026-07-25  

**Lock:** Không được giữ component chỉ vì đã tạo. See Accumulation Lock.

---

## KEEP — Financial Dashboard Components (shared)

| Component | Role | Canonical |
|-----------|------|-----------|
| DecisionHeader | Question · kỳ · phạm vi · data status | `.dd-header` |
| PositionTable | Hiện tại / ngưỡng / gap / trạng thái | `.dd-position` |
| TrendChart | Time-series answering the question | `.chart-host` + business title · unit · period |
| EvidenceTable | Same model as chart | `.data` / live tbody |
| ScenarioPanel | Input → engine | `.dd-sim` |
| **ImpactComparison** | **Before / After / Change** | `.dd-impact` (required when sim exists) |
| Impact explanation | Short VN meaning after change | `.px-impact` (one per screen) |
| ActionPanel | Business CTAs | `.dd-actions` |
| Progressive evidence | Secondary detail / source / assumptions | below fold — **not** primary Position |

Domains (Cash · AR · Credit · Debt · Funding) compose **only** these. No per-domain layout kits.


---

## MERGE — Duplicate insight / summary families

| Current variants | Merge into |
|------------------|------------|
| `.biz-read` stacks · radar banners · `ri-hero` conclusion | Position table + optional one-line status note |
| Multiple `da-guides` + page-shell L1 + px-rail journeys | One actions block + one domain bridge |
| `fd-evidence` strip + duplicate KPI walls | Position table + one evidence strip OR KPIs under sim only |
| Summary cards equal weight | Hierarchy: position → trend → risk → detail |
| CF scenario panel biz-read × N | Live banner/impact once (Cash pattern) |

---

## REMOVE / demote from product path

| Element | Reason |
|---------|--------|
| Large conclusion banner first | Presentation, not dashboard |
| Paragraph-first explanation | Text before numbers |
| Decorative equal cards | No decision role |
| Technical labels (engine, TruthStore, screen codes in CTA) | VN UX + Constitution |
| Duplicate HOME journeys | One rail only |
| Fake Save pretending TruthStore | Honest flash or disable |
| Accordion holding Position / primary aging / Impact | Primary evidence must be above fold |
| Chart without table when chart is primary evidence | Standardization §8 · Rebuild §2 L3 |
| Slider that only changes a % label | Rebuild §2 L4 — need Before/After + chart |

---

## Support-screen components (allowed)

Settings / GOV / Period / Intake:

- Why-this-setting card  
- Form controls with validation  
- Honest persist feedback  
- Link “used on decision screen X”  

Not required: full Position → Trend → Sim stack (declare archetype `support`).

---

## Implementation note

New UI must **compose KEEP primitives**.  
Do not invent a third summary card type.  
Domain adapters paint data into shared chrome — they do not ship new layout systems.
