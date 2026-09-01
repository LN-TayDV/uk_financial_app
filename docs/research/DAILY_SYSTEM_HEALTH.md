# Daily System Health Register

**Honesty note:** this register is only as complete as what has actually been measured. Do not treat
a blank/unmeasured row as "healthy" — it means nobody has checked yet. Every entry below states
exactly how it was measured and when, so a future session can tell fresh data from stale data.

## 2026-09-01 — first entry (partial, not a full audit)

A full 90-screen, frontend+backend+CSS+runtime audit was **not** performed today — this session was
mid-way through the SBIZ vertical-slice plan when the broader daily-health directive arrived, and a
genuine full audit is its own multi-hour task deserving a dedicated pass, not a rushed tail-end
addition. What follows is the one concrete, verified finding from a quick `npm run uk -- check`
(architecture + typecheck) run, plus honest "not yet measured" markers for everything else this
register is supposed to track.

| Category | Count | Status | How measured |
|---|---|---|---|
| Build errors (`npm run uk -- check` → `verify-tsconfig`) | 0 | OK | `npm run uk -- check`, 2026-09-01, ran to completion clean for the tsconfig/paths check |
| Build errors (`verify-ports`) | 3 | **FAILED** | Same run — see finding below |
| TypeScript errors | — | NOT MEASURED | `verify-tsconfig` passing is not the same as a full `tsc --noEmit`; not run separately today |
| Runtime errors (console, live) | — | NOT MEASURED | Only `sbiz/001/a` and `sbiz/009/a` were live-checked today (see `docs/research/daily/DAILY_2026-09-01.md`); no fleet-wide console sweep done |
| CSS issues | — | NOT MEASURED (2 shared-CSS bugs already fixed earlier this session — border-radius on the grid/tree family, border-collapse gap in `nts-grid-list` — but no fresh fleet sweep since) | — |
| Broken routes | — | NOT MEASURED | `npm run uk -- sync` codegen ran clean (75 screens) when the 2 SBIZ Program IDs were added; no broken-route sweep beyond that |
| Unregistered screens | 0 known | Both SBIZ screens are registered in `programs.json` and codegen'd | `programs.json` read + `sync` output ("75 screens", exactly +2 from the prior 73) |
| Backend failures | — | NOT MEASURED | No Python test suite run today |
| Frontend/backend mismatches | — | NOT MEASURED | — |
| Mock screens | Known: `sbiz/001/a` data is `SEED_DEMO`-tagged (honest, not silent); many other screens' mock status not re-surveyed today | See `SMALL_BUSINESS_DATA_PROVENANCE.md` for the SBIZ-specific accounting | Read, not re-verified |
| Unconnected screens | — | NOT MEASURED beyond the SBIZ dependency-chain gaps already listed in today's daily report | — |
| Duplicate logic | — | NOT MEASURED | — |
| Missing provenance | — | NOT MEASURED beyond SBIZ | — |
| Missing tests | — | NOT MEASURED beyond SBIZ (both SBIZ screens now have `.vm.test.ts`) | — |

## Finding: `[verify-ports] FAILED` — `fn` module missing all 3 environment properties files

`uk.fn/fn.web/nts.uk.fn.web/src/main/resources/` contains only `META-INF/` — no
`application-local.properties`, `application-dev.properties`, or `application-prod.properties` exist
at all (confirmed via direct directory listing, not just the check script's own claim).
`build/cli/verify-ports.cjs` expects these to declare `server.port` (and, for `dev`, an
`arc.dev.proxy.port` matching the gateway) per `ports.json`'s environment table.

**Important nuance, not yet resolved:** the Spring Boot backend for `fn` has started successfully via
`npm run uk -- run` many times this session ("Spring Boot sẵn sàng" every time) *despite* these files
being absent — so whatever config path it's actually using at runtime is not this one, or there's a
fallback this investigation didn't trace to completion. This is a real, verified GAP against the
project's own `verify-ports` consistency check, but it is **not yet established whether it's an
active runtime blocker or a stale/aspirational check for a config pattern this module never adopted**.

**Deliberately not fixed today**, for two reasons: (1) fabricating Spring Boot properties files
without fully tracing how the currently-working startup actually resolves its port risks introducing
a genuinely wrong config on top of something that already works; (2) this repository has **4 other
Claude Code sessions actively editing it concurrently** as of this check (confirmed via the agent
roster) — touching shared deployment config right now, without full understanding, is higher-risk
than the finding itself warrants. Recommend a dedicated session traces the actual Spring Boot startup
config path (check `uk.cjs run`'s own env-var/arg injection, and whether `application.properties`
with no environment suffix exists and is what's actually loaded) before writing any new properties
file.

## Next audit
A real Day-0 baseline (full TypeScript compile, full console/runtime sweep across the actual screen
count from the registry, Python backend test run, CSS fleet sweep) has not been done and should be
the next session's first action per the daily-health directive's own STEP 1-8, budgeted as its own
task — not squeezed into the end of a session already focused on something else, which is how today's
entry ended up partial.
