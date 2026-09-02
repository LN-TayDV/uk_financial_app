# 03 — Screen Registry (fresh, 2026-09-02)

**Status: RESEARCH — NO CODE CHANGED.** Source: a background research agent's fresh grep/read of
every one of 79 `.vm.ts` files under `view/**`, cross-referenced against `programs.json` and
`navigation_tree_builder.py`, 2026-09-02 (`[SCREEN-AGENT]`). This **supersedes**
`PRODUCT_FLEET_INVENTORY.md`'s 2026-09-01 counts for the parts that changed this session (SBIZ went
from 2→6 screens, CBM/FUNC002A/SBIZ nav-wiring gaps are now closed) — the older document's
per-screen MOCK/MIXED/HEALTHY *content* classification is still cited where this pass didn't
re-derive it (Tables/Charts/Modals persistence-tracing is a separate, still-pending agent, feeding
`10`/`11`/`12`).

**Method note, load-bearing**: no `.vm.ts` file anywhere calls `ajax(` directly. Every real backend
call routes through one of 4 shared wrapper modules — `finance-formula-api.ts`, `sbiz-api.ts`,
`governance-api.ts`, `econometrics-api.ts` — each independently confirmed to call `ajax()`. A screen
is "ajax (real)" only if it imports one of these four.

## Registry totals

- **79 `.vm.ts` files total** under `view/`: 61 `programs.json`-registered (60 real screens +
  `DEMO001A`), 14 unregistered `demo/001/{b..o}` sub-screens, 4 unregistered `registerOnly`
  `ScreenModal` dialog stubs (`data/00{2,3,4,6}/b`).
- **75 are `ScreenModel`-based** (render through `ScreenLayout.vue`, get the global notification
  widget automatically) — every registered screen plus the 14 demo sub-screens. **4 are
  `ScreenModal`+`registerOnly`** dialog stubs — different render path, no notification widget, no
  `programId`. **1 uses `layout:false`** — `DEMO001A` only, bypasses `ScreenLayout.vue` entirely.
- **Only 21 of 60 real screens import a real backend wrapper** (ajax-real, fully or partially):
  `func002`, `home001`, `gov001`, `sbiz002-005,009`, `apar001-002`, `cbm005`, `cfo001-009,101`.
- **The remaining 39 real screens have zero real backend call anywhere in their `.vm.ts`** —
  entirely hardcoded literal data, `localStorage`, or static build-time JSON.

## Full per-screen table

Legend: **ajax** = imports a real `*-api.ts` wrapper. **mock** = hardcoded literal array/object.
**localStorage** = browser-local persistence. **static-json** = build-time-imported JSON bundle, no
network fetch. A screen can have more than one tag.

| Module | Screen | Data source | Key evidence |
|---|---|---|---|
| FUNC | FUNC001A | ajax (indirect, via composables not the `.vm.ts` itself) | `func001.a.vm.ts:14-16` |
| FUNC | FUNC002A | **ajax** | `func002.a.vm.ts:17-30` → `econometrics-api.ts:15-16` |
| CF | CF001A | mock | `cf001.a.vm.ts:61,144` `MOCK_ACCOUNTS` |
| CF | CF002A | mock | `cf002.a.vm.ts:61-62,68` |
| CF | CF003A | mock | `cf003.a.vm.ts:32,65` `MOCK_ROWS` |
| CF | CF004A | mock | `cf004.a.vm.ts:52,54` `MOCK_CONTRACTS` |
| CF | CF101A | mock | `cf101.a.vm.ts:46,88` `MOCK_ACCOUNTS` |
| CF | CF102A | mock | `cf102.a.vm.ts:38,95` `MOCK_SCENARIOS` |
| CF | CF103A | mock | `cf103.a.vm.ts:41,72` `MOCK_COUNTERPARTIES` |
| SYS | SYS101A | mock | `sys101.a.vm.ts:29-30` `MOCK_COMPANY` |
| SYS | SYS102A | mock | `sys102.a.vm.ts:7,38` hardcoded 20% tax |
| SYS | SYS103A | mock | `sys103.a.vm.ts:25,32` `MOCK_ACCOUNT_OPTIONS` |
| SYS | SYS104A | mock | `sys104.a.vm.ts:56` |
| SYS | SYS105A | mock | `sys105.a.vm.ts:28,43` `MOCK_PERIOD_SPINE` |
| SYS | SYS106A | mock | `sys106.a.vm.ts:30-34,51` explicit TODO to call a real PUT |
| DATA | DATA001A | mock | `data001.a.vm.ts:5,150,178` |
| DATA | DATA002A | mock | `data002.a.vm.ts:81,113,174,254,286` |
| DATA | DATA003A | mock | `data003.a.vm.ts:62,104` — deliberately re-derived from `CF001A`'s mock |
| DATA | DATA004A | mock | `data004.a.vm.ts:45,106` `AR_INVOICES`/`AP_INVOICES` |
| DATA | DATA005A | mock | `data005.a.vm.ts:5-6` |
| DATA | DATA006A | mock | `data006.a.vm.ts:32,46` |
| DATA | DATA101A | mock | `data101.a.vm.ts:33,58` `MOCK_CHANNELS` |
| DATA | DATA102A | mock | `data102.a.vm.ts:179` |
| DATA | DATA103A | mock | `data103.a.vm.ts:27,39` `MOCK_THRESHOLDS` |
| GOV | GOV001A | **ajax + mock + `Math.random()`** | ajax: `gov001.a.vm.ts:15` → `governance-api.ts:11-12` (periods/certify/reopen real); mock: `'GOV_READINESS_MATRIX_MOCK'` rule `:263,267`; fake-ID generator `Math.random()` `:339,542`. Top-of-file comment "Toàn bộ dữ liệu là mock hard-code" (`:5`) is **stale** — contradicted by the real ajax wiring added since |
| FORM | FORM101A | mock | `form101.a.vm.ts:5` |
| HOME | HOME001A | **ajax + mock** | ajax: `postFormulaEvaluate` `home001.a.vm.ts:14`; mock: 3 hardcoded arrays `:116,224,231` |
| CFO | CFO001A | **ajax + mock** | ajax `:17`; mock `tyLeGiuLai=0.65` `:329` |
| CFO | CFO002A | **ajax + mock** | ajax `:17`; mock 12Q Z-Score/Merton series `:82`, covenant `:110` |
| CFO | CFO003A | **ajax + mock** | ajax `:22`; mock project `:58` |
| CFO | CFO004A | mock | no api import found; `:71,104` |
| CFO | CFO005A | **ajax + mock** | ajax `:22`; mock TCTD `:45`, shared w/ CFO103 |
| CFO | CFO006A | **ajax + mock** | ajax `:15`; mock M&A inputs `:48-54` |
| CFO | CFO007A | **ajax + mock** | ajax `:17`; mock benchmark `:41,58` |
| CFO | CFO008A | **ajax + mock** | ajax `:18`; mock params `:43` |
| CFO | CFO009A | **ajax + mock** | ajax `:19`; mock share price `:39` |
| CFO | CFO010A | mock | no api import; `:5` |
| CFO | CFO011A | mock | no api import; `:5` — classified `LEGITIMATE_SNAPSHOT` (immutable historical record by design), see `CBM_SCREEN_ARCHITECTURE_AUDIT.md` |
| CFO | CFO101A | **ajax + mock** | ajax `:16`; mock `isCertified=true` `:77` |
| CFO | CFO102A | mock | no api import; `:34,87` `MOCK_COVENANTS` |
| CFO | CFO103A | mock | no api import; `:41,53` |
| CFO | CFO104A | mock | no api import; `:29` |
| CBM | CBM000A | static-json | `cbm-catalog.ts:44`, no network fetch |
| CBM | CBM001A | static-json | build-time `pilot.bundle.json`/`assumptions.bundle.json` `cbm001.a.vm.ts:9,11` |
| CBM | CBM002A | static-json | `cbm-catalog` `:6` |
| CBM | CBM003A | static-json | `cbm-catalog` `:6` |
| CBM | CBM004A | static-json | `cbm-catalog` `:6` |
| CBM | CBM005A | **static-json + ajax** | `cbm-catalog` `:14` + `postFormulaEvaluate` `:15` |
| CBM | CBM006A | static-json | `cbm-catalog` `:6` |
| CBM | CBM101A | **static-json + localStorage** | bundles `:14,16`; `cbm-assumptions-bridge.ts:17,31,35` |
| SBIZ | SBIZ001A | localStorage | `sbiz-products.ts:68,80`; header explicitly "No backend/DB exists yet" |
| SBIZ | SBIZ002A | **ajax only** | `sbiz-api.ts` via `sbiz002.a.vm.ts:13` |
| SBIZ | SBIZ003A | **ajax only** | `sbiz003.a.vm.ts:21,114` |
| SBIZ | SBIZ004A | **ajax only** | `sbiz004.a.vm.ts:19,92` |
| SBIZ | SBIZ005A | **ajax only** | `sbiz005.a.vm.ts:20,111` |
| SBIZ | SBIZ009A | **ajax + localStorage** | `postFormulaEvaluate` `:25` + `sbiz-products` `:26` |
| APAR | APAR001A | **ajax + mock** | ajax `:23`; mock AR/DSO `:71,167` |
| APAR | APAR002A | **ajax + mock** | ajax `:20`; mock AP/DPO `:62,152` |
| APAR | APAR003A | mock | no api import; `:49` |
| APAR | APAR101A | mock | no api import; `:46,131-132,135` |
| DEMO | DEMO001A | none (out of scope, dev catalog) | `layout:false` `:33`, the only such screen |

## Task 3/4 — navigation cross-reference, RESULT: zero orphans (a change from 2026-09-01)

**`programs.json`'s 61 `programId`s and `navigation_tree_builder.py`'s `_PROGRAMS` dict's 61 keys are
an exact match — zero orphan screens, zero dead nav entries, every `_PROGRAMS` key is used inside
`_GROUPS`.** This is a real, measured change from `PRODUCT_FLEET_INVENTORY.md`'s 2026-09-01 baseline
(which found 12 true orphans + a CFO003/004 dead-end pair) — those gaps were the CFO007/008 nav-TODO
fix and the CBM/FUNC002A/SBIZ nav-wiring work done in this same session, now independently
re-confirmed fresh rather than assumed carried-forward. Detail in `18_NAVIGATION_AUDIT.md`.

**Registration-type totals, freshly counted**: 75 `ScreenModel` (60 registered + 14 demo unregistered
+ ... wait — 60+14=74, plus `DEMO001A` itself is also `ScreenModel` = 75, matching the agent's own
sum), 4 `ScreenModal`+`registerOnly`, 1 `layout:false` (`DEMO001A`, which is simultaneously
`ScreenModel` AND `layout:false` — the flag changes rendering path, not the base class).

## Known stale comment, flagged not fixed

`GOV001A`'s file-header comment (`gov001.a.vm.ts:5`, "Toàn bộ dữ liệu là mock hard-code") no longer
matches the code — a real `governanceApi` wiring for periods/certify/reopen was added after that
comment was written (`governance-api.ts:1-5`'s own changelog note). Cosmetic/documentation drift,
not a functional bug — worth a one-line comment fix whenever that file is next touched for a real
reason, not urgent enough to justify a standalone commit.
