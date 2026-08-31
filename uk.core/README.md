# uk.core — common lib + Django host

```
uk.core/
  src/main/python/
    nts/arc/**           # platform library
    application/**       # platform application / nav / fixtures / jobs WS
  manage.py              # composition root
  config/                # Django settings — mounts routers only (zero business)
  pathsetup.py           # uk.core + uk.fn/fn.ctx (ffr.* / func.*) + shr
  accounts/              # minimal auth host (session login) — not a feature BC
  fixtures/              # API_REGISTRY JSON
  tests/
  pyproject.toml         # package name: uk-core
```

**No thin feature Django apps in uk.core.** Feature routers and domain live in
`uk.fn/fn.ctx/{ffr|func}/nts.uk.ctx.*.{dom,app,infra,ws}/`.

FN modules depend on this package. **No** `backend/` or `uk.be/` in the monorepo.

```powershell
.\.venv\Scripts\python -m pytest
.\.venv\Scripts\python manage.py runserver 8082
```
