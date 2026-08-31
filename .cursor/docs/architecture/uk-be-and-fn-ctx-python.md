# Python BE layout — uk.core lib · uk.fn · no `backend/`

## Intent (user SoT)

```
uk.core/                          # LIB common — FN phụ thuộc cái này
  src/main/python/
    nts/arc/**
    application/**                # platform / PlatformApplication / nav / fixtures
  manage.py · config/ · pathsetup # Django composition host
  accounts/                       # minimal auth only (optional host package)
  pyproject: uk-core

uk.fn/
  fn.web/.../view/**              # FE
  fn.ctx/
    # Wave 2+3: ffr|func / {dom,app,infra,ws}/… → import ffr.dom… / func.ws…
    ffr|func / {dom,app,infra,ws,pub,pubimp,ac}/...
    # dom/app không Django; ws owns Ninja routers; phụ thuộc uk.core
    pyproject: uk-fn-ctx → uk-core

uk.vue/  docs/  .cursor/
```

**CẤM:** `backend/` · `uk.be/` · nhét domain SoT ngoài uk.core / fn.ctx · thin feature apps trong uk.core.

## DDD

- `dom` ↛ `app` | `infra` | `ws` | Django  
- `app` → `dom` · `infra` implements ports · `ws` → `app`  
- Namespace packages: `ffr` / `func` (+ layers) — no `__init__.py` required at BC root
- `config/api.py` imports routers **only** from `ffr.ws` / `func.ws` plus platform/nav from `application` (or `nts.arc`). Zero business in config.
- `INSTALLED_APPS`: django.* + corsheaders + ninja only (auth session via django.contrib).
- Feature BCs (cashflow, insight, formulas, apar, datahub, cfo, governance, ai, cbm, syssettings) live under `fn.ctx`.

## pathsetup (`uk.core/pathsetup.py`)

1. `uk.core/` (config + minimal accounts)  
2. `uk.core/src/main/python`  
3. `uk.fn/fn.ctx` (packages `ffr.*` / `func.*` — Wave 2+3)  
4. optional `uk.fn/shr` (`nts.*`)

## Sprint

### BE
```powershell
cd uk.core
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m pytest
python manage.py migrate
python manage.py runserver 8082
```

### FE
```powershell
cd uk.vue\src\main\webapp
npm ci
npm run dev
```

Gateway `:8085` proxies `/webapi/**` → Django `uk.core` `:8082` (no JVM).
