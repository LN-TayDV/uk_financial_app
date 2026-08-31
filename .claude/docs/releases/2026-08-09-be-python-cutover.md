# Release — BE Python cutover (Wave 4) + Java delete (Wave 5)

**Date:** 2026-08-09  
**ADR:** [be-java-to-python-full-replace.md](../architecture/be-java-to-python-full-replace.md)

## What changed

- **Single Python SoT:** `backend/src/`. `uk.be/` **removed** (no dual SoT with `backend/`).
- Product BE = Django on `:8082` (`backend/`), health `GET /healthz`.
- FE proxy key `springPort` remains `8082` (legacy name); runtime is Django.
- Flag: `VITE_API_BACKEND=python` (default) — see `uk.vue/.../build/config/api-backend.json`.
- Compat AJAX paths stay under `/nts.uk.fn.web/webapi/...` (incl. `ctx/func/insight`).
- Wave 5 / Mandate B3: Java BE trees deleted (`uk.core`, `uk.fn/fn.ctx` Java, `nts.shr.fn`, `fn.web` Java sources). No JVM for product runtime.
- FE = **npm only** (`npm run dev` / `npm run uk`). Sprint BE = pip / migrate / pytest / `runserver` in `uk.core`.

## Smoke checklist

| Area | Check | Pass? |
|------|--------|:-----:|
| Health | `GET http://localhost:8082/healthz` → `{"status":"ok"}` | ☑ (smoke 2026-08-09) |
| OpenAPI / SYS | `GET /api/v1/sys/period` → 200 | ☑ (smoke 2026-08-09) |
| Nav | `GET/POST /nts.uk.fn.web/webapi/navigation/tree` | ☐ |
| CF | CF-001 / CF-002 screens load; mock or CF compat OK | ☐ |
| DATA | DATA-001 matrix / import stubs | ☐ |
| CFO | CFO-001… analytics screens | ☐ |
| APAR | APAR-001 aging | ☐ |
| SET / SYS | SYS-101… settings | ☐ |
| FUNC | FUNC-001 formula + `ctx/func/formula` compat | ☐ |
| FRP / Insight | FRP / FOV if used; `insight-api.ts` → `ctx/func/insight` | ☐ |
| FE hub | `npm run dev` → gateway `:8085` | ☐ |

## Dev commands

```powershell
# Sprint BE (no JDK)
cd uk.core
.\.venv\Scripts\pip install -r requirements.txt
.\.venv\Scripts\python manage.py migrate
.\.venv\Scripts\python -m pytest
.\.venv\Scripts\python manage.py runserver 8082

# FE
cd uk.vue\src\main\webapp
npm run dev
```

## Rollback

**Not available** after Mandate B3 / Wave 5: `uk.core`, `fn.ctx` Java, and `uk.be/` are gone from the tree. Restore from git history only if needed. Product BE = Django (`backend/`); SoT = `backend/src/`.

## Residual FE registry

Program list for Vite sync is JSON (not Java runtime):

`uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json`
