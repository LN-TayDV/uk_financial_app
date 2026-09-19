# FRONTEND DATA SOURCE AUDIT

**Status: AUDIT ONLY — NO CODE.** Phase 2 of the Backend↔Frontend Capability & Provenance Audit.
Every one of the 72 screens' actual data flow, verified by direct source reading (not variable
names) — full agent trace archived; this document reports the classified result.

## Correction to the prior round's framing

The prior mock-data correction round ("Phase 0 — chưa có BE" screens) was **directionally correct
but incomplete**: it correctly found these screens' *seed arrays* are hardcoded, but missed that
**14 of them also make a genuine, real `postFormulaEvaluate()` network call on `mount()`**, computed
by the real `func/001/a` formula-evaluate backend, with a **silent fallback to the mock seed value
if the call errors — with no provenance label distinguishing the two outcomes to the user.** These
screens are correctly reclassified as **MIXED**, not pure mock: real computation, mock/local input.

## Full classification (72 screens)

| Data Source | Count | Screens |
|---|---:|---|
| **API** (pure real backend, real input) | 2 | `func/001/a`, `func/002/a` |
| **MIXED** (real formula-evaluate call on mount, mock/local input, silent fallback on error) | 14 | `home/001`, `apar/001`, `apar/002`, `cfo/001,002,003,004,005,006,007,008,009,101` |
| **STATIC_JSON** (reads a static bundle file directly, no network call) | 8 | `cbm/000-006`, `cbm/101` |
| **LOCAL_GENERATOR** (computed client-side from other mock inputs, no network) | 1 (named separately) | `cf/002` |
| **HARDCODED_CONSTANT / MOCK_ARRAY** (pure client mock, zero network) | 46 | `apar/003,101`; `cfo/010,011,102,103,104`; `cf/001,003,004,101,102,103`; `data/001-006,101-103`; `sys/101-106`; `form/101`; `gov/001` |
| **Reference catalog** (out of financial-data scope) | 15 | `demo/001/a-o` |

**InsightService consumption: confirmed 0/72** — a repo-wide grep for `insight-api`,
`InsightService`, and each of its 8 named methods across every `.vm.ts`/`.vue` file returns zero
matches outside the unused `_shared/insight-api.ts` file itself.

## The MIXED pattern, precisely (why "real network call" ≠ "real data")

Every one of the 14 MIXED screens follows the same shape: a `mount()` hook fires one or more
`postFormulaEvaluate({formulaNumber: N, params: {...mock local values...}})` calls, genuinely
round-tripping to the real `func/001/a` backend, which genuinely computes formula `#N` — but the
**parameters fed into that real computation are the screen's own mock seed values**, not observed
data. The formulas actually being live-evaluated this way: `#17`/`#19` (DSO/DIO turnover, in
`apar/001`, `cfo/007`), `#30` (ROE, in `cfo/001`, `cfo/007`, `cfo/008`), `#53` (Gordon Growth, in
`cfo/009`), `#62-67` (NPV/IRR/MIRR/PI family, in `cfo/003`), `#88` (WACC, in `cfo/001,003,004,006`),
`#89`/`#90` (Hamada unlever/relever, in `cfo/101`), `#146` (SGR, in `cfo/005`), `#261` (Merton
default probability, in `cfo/002`). **The computation is genuinely real. The result is still not
meaningful as "real financial data" because a correct calculation on a fabricated input is still a
fabricated output** — this is exactly the "real code, demo data" distinction from the
`OBSERVATION_TYPE_ARCHITECTURE.md` taxonomy, now confirmed to apply one layer deeper than
previously found (not just "the seed array is mock" but "a real computation is silently laundering
that mock seed into a number that looks freshly computed").

## Duplicate-logic findings (screens whose local math shadows a real backend capability)

| Screen | Duplicates | Never calls |
|---|---|---|
| `cf/002/a` | `InsightService.cfForecast()` | Confirmed — builds its own 13-week projection client-side |
| `cfo/102/a` | `InsightService.covenant()` | Confirmed — `const MOCK_COVENANTS` |
| `cfo/103/a` | `covenant()`-adjacent (credit-limit roadmap) | Confirmed |
| `apar/003/a`, `apar/101/a` | `InsightService.aparAging()` | Confirmed |
| `data/003/a` | `InsightService.liquidity()` — **and explicitly, by its own code comment, must reuse `cf/001/a`'s mock verbatim rather than generate independently** ("PHẢI dùng lại đúng MOCK_ACCOUNTS... KHÔNG tự sinh mock độc lập") — a rare case of the *mock itself* being deliberately kept internally consistent across two screens | Confirmed |
| `data/004/a` | `InsightService.aparAging()` | Confirmed |
| `gov/001/a` | References the exact InsightService metric set (`ROE, Z-Score, DSO, DPO, liquidity, WACC, CCC`) by name in its checklist labels, computes none of them | Confirmed |
| `cbm/000-006,101` | Their **own** backend router (`func.ws.cbm`'s `/runtime/*` endpoints, which serve the identical JSON bundle files) | Confirmed — reads the same `.json` files as static frontend assets instead of calling the API that already serves them |

This is now the fullest, verified picture of Phase 2 — carried forward into the Connection Map's
Path classification and the Coverage Matrix's per-screen scoring.
