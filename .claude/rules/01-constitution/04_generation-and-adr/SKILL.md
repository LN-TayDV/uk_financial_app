---
name: rules-01-generation-and-adr
description: >-
  01.04 — Generation Flow & ADR. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 01.04 — Generation Flow & ADR

## Mục lục (§1…§4)

1. [SPA Generation Flow](#spa-generation-flow)
2. [ADR — fn-screen package SSOT](#adr-fn-screen-package-ssot)
3. [ADR — NN-slug layers](#adr-nn-slug-layers)
4. [Skill tree (after cutover)](#skill-tree-after-cutover)

## §1 SPA Generation Flow

# SPA Generation Flow

**Authority:** FINAL-CONSTITUTION §8  
**Ops:** [`../../RULES.md`](../../RULES.md)

## Only valid flow

```
Business Question
  → Financial Hypothesis (register)
  → Decision Objective
  → User Journey
  → Necessary Information
  → Evidence
  → Simulation
  → Experience Layout
  → Visual Components
  → Implementation (`fn-screen/src/{FIN}/` + `spa/` chrome)
  → Test (Constitution Gate + Continuous Validation)
```

Hypothesis law: [`03_continuous-validation/SKILL.md`](../03_continuous-validation/SKILL.md)  
Register: Gate / Accumulation in [`../08-validation/01_gate/SKILL.md`](../08-validation/01_gate/SKILL.md) (Lane E) · product hypotheses in SPEC / Decision Pack.

## Stop conditions

| Missing | Action |
|---------|--------|
| Business question | Do not create screen |
| Evidence invented as primary | Stop |
| Sim without meaning | Stop |
| KPI wall as first story | Reject layout |
| Cannot trace to FINAL-CONSTITUTION | Remove screen definition |

## Read order

1. `01_final/SKILL.md`  
2. One layer folder (`02`–`10`) that owns the change  
3. Implement in `fn-screen/` → `spa/_tools/build-spa.ps1`  
4. `08-validation/01_gate/SKILL.md`

## §2 ADR — fn-screen package SSOT

# ADR — fn-screen package SSOT (zero-downtime cutover)

**Status:** Accepted · **Date:** 2026-07-26  
**Context:** Dual tree `fn-screen` (md) + `fn-spa` (runtime) gây lệch path / skill / Gate.

## Decision

1. **Một package:** `.claude/archive/fn-screen/`
   - `src/{FIN}/` = `{FIN}-doc.md` · `{FIN}-content.md` · `section.html` · `screen.js?`
   - `spa/` = shared chrome · `_tools/build-spa.ps1` · `spa.html`
2. **Modal packs** = sibling `src/{FIN}A…` (doc+content; UI modal = shared runtime).
3. **Law** chỉ `rules/` · Skills mỏng trỏ rules · Reviews ở `screen-reviews/`.
4. **Cutover zero-downtime:** bridge/copy trước — cắt `fn-spa` / `fn-sceen` sau khi smoke xanh.

## Consequences

| Phase | SPA | Fallback |
|-------|-----|----------|
| A | Pointer law/skill → fn-screen | Runtime vẫn `fn-spa` / junction |
| B | `fn-screen/spa` physical (robocopy) | Build đọc FIN; fallback `_src/screens` |
| C | Mọi FIN L1 đã có `section.html` | Smoke theo batch |
| D | Build chỉ fn-screen | Archive cụm dư; không dual SSOT |

## Non-goals

- Không nhét HTML vào constitution.
- SPA hash (`HOME-00`, `MAIN-*`) ổn định — chỉ đổi path file.

## Completed (2026-07-26)

`skills/` = **`rules/` + `fn-screen/`** only. Thin skills → `rules/08-validation/06_agent-skills/`.  
`fn-spa` / `fn-sceen` / `generate-*` / `firde` / `agents` / `_archive` / `_tools` → `_skills-archive` ngoài `skills/`.

## §3 ADR — NN-slug layers

# ADR — rules/ root = only NN-slug layers

**Status:** Accepted · 2026-07-26  
**Context:** Promote từ `firde` / `agents` / `generate-*` / `_tools` từng tạo tên lung tung dưới `skills/`. Cutover hai-folder đã xong; cần khóa tầng `rules/` để không tái sinh junk.

## Decision

Mọi thư mục **cấp trực tiếp** dưới `.claude/rules/` phải match:

```
^\d{2}-[a-z0-9]+(-[a-z0-9]+)*$
```

Ví dụ đúng: `01-constitution` · `08-validation` · `11-agent-skills`  
Ví dụ cấm ở root: `firde` · `agents` · `_archive` · `tools` · `generate-screen-doc` · `misc`

## Layers hiện có (01→10 liên tục)

| NN | Layer | Chứa |
|----|-------|------|
| 01 | constitution | FINAL · Recursive · ADR |
| 02 | business-decision | Quyết định kinh doanh |
| 03 | truth-evidence | Truth / evidence |
| 04 | simulation | Simulation |
| 05 | experience | Experience / RI |
| 06 | visual-system | Visual |
| 07 | screen-builder | Screen builder contract |
| 08 | validation | Gate · Spec Pack · screen-reviews · `agent-skills/` · `_tools/` |
| 09 | product-ba | BA · `research/` (FIRDE memos) |
| 10 | domain | Module docs |

## Khi cần layer mới

1. Viết 1 dòng lý do trong ADR này (hoặc ADR con): vì sao 01–10 không chứa.  
2. `NN = max hiện có + 1` (11, 12, …) + slug kebab ngắn.  
3. `README.md` + `SKILL.md` mỏng trong layer.  
4. Cập nhật `rules/README.md` · `MAP.md` · `RULES.md`.  
5. **Không** chen tên không số ở root `rules/`.

## Phân loại promote (không tạo root junk)

| Việc | Chỗ |
|------|-----|
| Hiến định / Recursive / Gate | 01 / 08 |
| Research-before-UI (FIRDE) | 09-product-ba/research/ (hoặc `11-research` nếu tách) |
| Spec pack + generate playbook | 08-validation/ (+ `agent-skills/` mỏng) |
| Domain module docs | 10-domain/ |
| Tool script còn dùng | 08-validation/_tools/ |
| Lịch sử | `Desktop/.claude/_skills-archive/` — **không** `rules/_archive` |

## Non-goals

- Đổi tên 01–10 lung tung (phá link).  
- Nhét HTML SPA vào `rules/`.  
- Tạo `rules/fn-screen`.

## §4 Skill tree (after cutover)

# Final skill tree (after two-folder cutover)

```
skills/
├── RULES.md · MAP.md · README.md
├── rules/                 ← ONLY NN-slug (01→N); ADR-NN-SLUG-LAYERS
│   ├── 01-constitution/ … 10-domain/
│   └── 08-validation/06_agent-skills/
│         generate-screen-doc|content|review
│         spa-recursive-ux · firde
└── fn-screen/             ← src/{FIN}/ + spa/
```

**rules/ root cấm:** `firde` · `agents` · `_archive` · tên không số — layer mới = 11+.  
**Gone from skills/ top-level:** `fn-spa` · `fn-sceen` · `generate-*` · `firde` · `agents` · `_archive` · `_tools`  
(Archived outside: `Desktop/.claude/_skills-archive/`)
