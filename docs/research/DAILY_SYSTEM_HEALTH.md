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

## 2026-09-02 — root cause traced (still not fixed — see recommendation)

Direct source read (`build/cli/start-springs-dev.cjs`, `build/cli/run-be.cjs`,
`build/cli/start-uk-build-stack.cjs`) resolves the "nuance" above completely:

- **`start-springs-dev.cjs` is a stub that throws on call**, with an explicit header comment:
  *"RETIRED (Mandate B3 / Wave 5) — Spring/JVM product BE deleted. Use: run-be.cjs or uk.core
  `python manage.py runserver`."* (`start-springs-dev.cjs:3-8`).
- **The actual dev backend `npm run uk -- run` starts is Django** (`run-be.cjs:19,62-79`) —
  `uk.core/manage.py runserver <host>:8082`, or a `uvicorn config.asgi:application` fallback if no
  venv exists — with a hardcoded port and zero dependency on any Spring Boot `application-*.properties`
  file. `run-be.cjs:26-38`'s own `assertPythonBackend()` hard-errors if `UK_BE_BACKEND=java|spring` is
  ever set, i.e. the Java/Spring path is not just unused today, it is actively rejected if selected.
- **`verify-ports.cjs`'s check is validating a retired subsystem.** It checks
  `uk.fn/fn.web/nts.uk.fn.web/src/main/resources/application-{local,dev,prod}.properties` for a
  `server.port` Spring Boot would read — but nothing in the current dev/runtime path is Spring Boot;
  the only code that still uses `--server.port=` as a Java CLI arg is `start-uk-build-stack.cjs`
  (a separate, WAR-based `java -jar` stack, `start-uk-build-stack.cjs:56-83`), which is not what
  `npm run uk -- run` or `npm run uk -- run --build` invoke for the backend.

**What's still unresolved, honestly**: whether `uk.fn`'s WAR/Java packaging is still a real deployment
target outside this repo's own npm scripts (e.g. a CI/Gradle/Maven pipeline this session can't see) —
if so, `verify-ports`'s prod-properties check might still be protecting a real deploy path even though
dev no longer uses it, and quietly relaxing the check could remove a real safety net. **Not resolved
this session** — this is a judgment call about infrastructure outside the repo, not something source
reading alone can settle, so `verify-ports.cjs` was left unmodified and no properties files were
fabricated. Recommend confirming with whoever owns deployment/CI before either (a) deleting the
Spring-properties check from `verify-ports.cjs` as dead-subsystem cruft, or (b) writing real
`application-{local,dev,prod}.properties` files for a genuinely-still-used WAR deploy path.

## 2026-09-02 — local dev backend was never actually runnable this session; now fixed

Attempting to live-verify a code change (`cfo/007/a` navigation fix) found that `npm run uk -- run`
had been failing silently for the BE leg the entire time — `uk.core/.venv` did not exist at all, so
`run-be.cjs`'s fallback path (`python -m uvicorn ...`) ran against the **system** Python, which has
neither `django` nor `uvicorn` installed, and BE startup timed out after 45s with no visible error in
the top-level `uk run` log (only a one-line stderr capture in `django-platform.log`, easy to miss).
Fixed by: `python -m venv uk.core/.venv`, then installing **both** `uk.core/requirements.txt` and
`uk.fn/fn.ctx/requirements-formula.txt` into it (the second file is not auto-installed by anything —
its own header comment already says to run it separately, but nothing enforces that a fresh checkout
actually does). After both installs, `django-admin`/`manage.py runserver` come up clean and
`/healthz` returns `200 {"status":"ok"}`; the full `npm run uk -- run --no-open` stack (Django :8082 +
Vite/gateway :8085) now starts end-to-end in ~4s. Confirmed with a live browser check
(`cfo/007/a`, `cfo/008/a`, `cfo/001/a`, `cfo/002/a`, `cfo/005/a` all render, no new console errors
beyond the pre-existing i18n-404 soft-fail).

**Why this matters beyond today's fix**: this means any earlier claim in this project's history of
"Spring Boot sẵn sàng" / a successfully-running dev stack should be treated as **environment-specific,
not durable** — a fresh clone or a wiped `.venv` silently breaks the whole BE with no clear top-level
error, and `[verify-ports] FAILED` (the other BE-adjacent finding, above) was in practice the *only*
loud signal anything was wrong, despite being about a different, unrelated (retired) subsystem. Worth
a `uk.core/README.md` or `uk.cjs run` pre-flight check that fails fast with "run `pip install -r
requirements.txt -r ../uk.fn/fn.ctx/requirements-formula.txt`" instead of a bare 45s timeout — not
implemented today (would touch shared onboarding docs / CLI script, deferred to keep this slice small).

## Next audit
A real Day-0 baseline (full TypeScript compile, full console/runtime sweep across the actual screen
count from the registry, Python backend test run, CSS fleet sweep) has not been done and should be
the next session's first action per the daily-health directive's own STEP 1-8, budgeted as its own
task — not squeezed into the end of a session already focused on something else, which is how today's
entry ended up partial.
