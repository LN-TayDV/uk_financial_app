# uk.fn/fn.ctx — FN BE (depends on uk.core)

```
# Wave 2+3 — flat modules + short packages
ffr/{dom,app,infra,ws,pub,pubimp,ac}/…   → import ffr.dom… / ffr.ws…
func/{dom,app,infra,ws,pub,pubimp}/…     → import func.dom… / func.ws…
```

- `dom` / `app`: no Django  
- `ws`: thin HTTP → app  
- Depends on **`uk-core`** (`../uk.core`) via `pathsetup` / `pyproject.toml`
- Sources Root (PyCharm) = **`uk.fn/fn.ctx`** (one root → `ffr.*` + `func.*`)

FE: `../fn.web`. Host runserver: `uk.core/manage.py`.
