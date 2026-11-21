# PROJECT BASELINE — P1 Forensic Snapshot

> Snapshot: **2026-11-05** · Branch `feat/apa-101-impl-improvements` · HEAD `71a0f9a2` ("addd" chain, 5 commit "addd" = book→spec wave 1–4).
> Re-verified live this run (do NOT trust historical numbers — P1 rule).

## 1. Repository / git state
| Item | Value | Evidence |
|---|---|---|
| HEAD | `71a0f9a2` | `git rev-parse --short HEAD` |
| Branch | `feat/apa-101-impl-improvements` | `git branch --show-current` |
| Untracked in `.claude/` | Bodie PDF (190 MB, scan, deliberately untracked) + `work/tasks/SCREEN-MASTER-TASK.md` | `git status --porcelain .claude/` |
| Finding carried | 28 prod files `uk.fn/fn.web/view/apar/**` deleted **outside** P10 gate | baseline rollback `dbb3fbd3`; status preserved, not acted on (per CHECKPOINT) |

## 2. Prototype build & test baseline (re-run this session)
| Check | Result | Command / evidence |
|---|---|---|
| `vue-tsc -p tsconfig.json --noEmit` | **PASS (exit 0)** | `npx vue-tsc -p tsconfig.json --noEmit` |
| `vitest run` | **1218 / 1218 PASS (71 files)** | `npx vitest run --reporter=dot` → "Test Files 71 passed · Tests 1218 passed" |
| `node_modules` | present | `ls node_modules` |

> These are the **pre-reconstruction** green baseline. Any screen reconstruction (P9+) must not regress 1218 tests or `vue-tsc`.

## 3. Reconciled inventory counts (disk truth, 2026-11-05)
The three prior inventories disagree → **no single source of truth** (a P1 finding, see Failure Analysis A).

| Artifact | Contexts | Groups | SPEC files | Date | Status |
|---|---|---|---|---|---|
| `REGISTRY.md` | 17 | — | — | 2026-10-21 | STALE (no AUTH) |
| `MATRIX.md` | 17 | 68 | 83 | 2026-10-20 | STALE |
| `LAYOUT_INVENTORY.md` | 17 | 63 | 75 | 2026-10-19 | STALE |
| **Disk (this run)** | **18** | **72** | **87** | **2026-11-05** | **AUTHORITATIVE** |

Reconciled deltas (disk 87 vs MATRIX 83):
- **On disk, NOT in MATRIX/REGISTRY (5 new, unregistered):** `AUTH/001`, `DAT/007`, `DAT/200`, `DAT/201`, `DAT/202`.
- **In MATRIX, NOT on disk (1 missing):** `SYS/107` (MATRIX row 59) — no `SYS/107/` dir.
- `AUTH` context (18th) absent from REGISTRY/MATRIX context tables (both say 17).

## 4. Component census (across all 87 `index.vue`) — **layout & control evidence**
Re-counted this run (`grep -rl` per control across `*/…/index.vue`). This is the core of the user's redirect: audit what is *actually placed*, not what domain docs say.

| Control / element | Views using it | Notes |
|---|---|---|
| raw `<table>` | **63** | 72% hand-rolled tables; **shared `FinoraTable.vue` used by only 1 view** (`ord/001`) |
| raw `<select>` | **49** | 56% native select used as "combobox"; no accessible combobox/autocomplete anywhere |
| `<input type="checkbox">` | 20 | batch-select in tables; unmanaged state, no `role="grid"`/`aria-multiselectable` |
| `<input type="radio">` | 7 | mode/cycle toggles |
| `<button>` | 85 | near-universal; glyph/priority conventions inconsistent |
| tab UI (`tab`/`Tab`) | 69 | ad-hoc; no shared `role="tablist"` (0 `role="tab"`) |
| inline `<svg>` | 4 | charts hand-inlined, not the shared `FinoraChart` |
| `role="grid"/"listbox"/"combobox"` | **0** | **no matrix/heatmap has table-or ARIA semantics** despite 5 screens claiming "matrix" |
| `aria-*` present | 40 | partial a11y, not systematic |

## 5. Data reality
- `mocks/` (accounts, orders, portfolio, securities) + `services/{sysApi,tsxApi}.ts` + `sysFixtures/tsxFixtures`.
- **30 views** import live-ish `tsxApi`/`sysApi`; P7 evidence flags **~60 screens as MOCK (phantom live data)**.
- i18n: `composables/useI18n.ts` exists; **84 views** import `useLanguage`, but **~70 `.vm.ts` still carry their own `t()`** (not centralized) — LAYOUT_INVENTORY §6.3.
- CSS tokens: **37/87** `*.style.css` use `--uk-app-*`; **68/87** still legacy `--primary`/`--bg` (matches MATRIX "53/79 Tier 3").

## 6. Scope boundaries (enforced this P1 — no violations)
- ✅ READ: `prototype/`, `uk.fn`, `uk.core`, `uk.vue` (inspection only).
- ✅ WRITE: **only** `.claude/screens/SCREEN_MASTER/**` (new docs) — nothing else touched.
- ❌ No UI edits · no file deletions · no prototype regeneration · no `uk.fn` change · no commit.
- P1 = forensic audit + classification only. Reconstruct / delete / merge happen in later phases after user sign-off.
