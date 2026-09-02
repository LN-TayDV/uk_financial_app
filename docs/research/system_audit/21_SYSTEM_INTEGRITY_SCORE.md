# 21 — System Integrity Score

**Status: RESEARCH — NO CODE CHANGED.** A quantified rollup of `01`-`20`, not a new analysis.

## Screen-level tally (60 real, non-demo screens)

| Category | Count | Screens |
|---|---:|---|
| Full real chain (Input→Persistence→Presentation, backend-confirmed) | 4 | `SBIZ002A-005A` |
| Real backend action, no typed-input CRUD shape | 1 | `GOV001A` (certify) |
| Real persistence, wrong tier (localStorage, not shared backend) | 2 | `SBIZ001A`, `CBM101A` |
| MIXED — real formula call, fabricated input feeding it | 15 | `CFO001-009A,101A`, `APAR001-002A`, `HOME001A`, `CBM005A` |
| Fully hardcoded, zero backend call | 39 | `CF001-004A,101-103A`; `SYS101-106A`; `DATA001-006A,101-103A`; `CFO004A,010A,011A,102-104A`; `APAR003A,101A`; `FORM101A`; `CBM000A,001-004A,006A`; `FUNC001A` (indirect only) |

**4 of 60 real screens (7%) have a confirmed, live-verified, complete real data chain.** This is the
single number that best summarizes this audit's finding, and it should anchor
`22_IMPLEMENTATION_PLAN.md`'s prioritization — not because 7% is a target to feel bad about, but
because it tells you where the proven, working pattern already is (copy `SbizStore`'s shape) versus
where 39 screens need a persistence tier built from scratch that doesn't exist yet at all.

## Subsystem-level score

| Subsystem | Status | Evidence |
|---|---|---|
| Formula/Analytics engine | **STRONG** — real, live, substantial (`#1-519`, 2 confirmed gaps out of ~500 implemented ranges) | `09` |
| Econometrics Model Registry | **STRONG** — honestly gated, 3/23 runnable, rejects rather than fakes | `09` §5 |
| Notification architecture (mechanism) | **STRONG** — one real centralized store, no competing systems | `14`, `16` |
| Notification content (data behind the alerts) | **CRITICAL WEAKNESS** — 4/7 codes fake, including all 3 non-INFO severities | `14` §2 |
| Settings/CRUD persistence | **CRITICAL WEAKNESS** — 18+ screens systemically fake-success | `06` |
| Modal/dialog persistence | **CRITICAL WEAKNESS** — the one production `ScreenModal` usage is unconditionally fake | `12` |
| Reporting | **NOT IMPLEMENTED** (mislabeled as implemented — CSV called "Excel", txt called "PDF") | `13` |
| Navigation/registry hygiene | **STRONG** — zero orphans, zero dead entries, freshly re-verified | `03`, `18` |
| Database/persistence infrastructure | **PARTIAL** — a proven, working pattern exists (`SbizStore`) but is used by only 3 of ~10 modules that need it | `01` §3, `08` |
| State management | **STRONG pattern, 1 confirmed bootstrap bug** (DialogService never registered) | `16` |
| SBIZ module specifically | **STRONG relative to the rest of the app** — this session's own work, live-verified | `19` |

## What "system integrity" actually means for this app, stated plainly

This is not a system where core infrastructure is missing or badly designed — the formula engine,
the econometrics registry, the notification architecture, and the `SbizStore` persistence pattern
are all genuinely good, working engineering. The integrity problem is **coverage**: real
infrastructure was built once (mostly for SBIZ, Formula, Econometrics, Insight-certify), and ~40
other screens were built earlier against a mock-data placeholder that was never swapped out, with
the app's own authors leaving `// TODO BE` comments at nearly every one of those sites rather than
silently hiding the gap. The honest self-documentation throughout the codebase (the sheer density
of `TODO BE` comments found by the CRUD agent) is itself evidence this was always understood as
temporary scaffolding, not a design choice presented as finished.
