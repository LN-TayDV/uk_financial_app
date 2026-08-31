# financial-app

**Stack:** Python + Vue/TypeScript only.  
**CẤM:** `backend/` · `uk.be/` · Gradle / JDK / `*.gradle` / `*.kts` / wrapper scripts.

| Layer | Path |
|-------|------|
| Common lib + host | `uk.core/` (`nts.arc`, `application`, `manage.py`) |
| FN BE (DDD) | `uk.fn/fn.ctx/**` — depends on uk.core |
| FN FE views | `uk.fn/fn.web/.../view/**` |
| FE shell | `uk.vue/src/main/webapp` |

## BE

```powershell
cd uk.core
python -m venv .venv
.\.venv\Scripts\Activate.ps1
$env:PYTHONDONTWRITEBYTECODE = "1"   # không sinh *.pyc
pip install -r requirements.txt
python -m pytest
python manage.py migrate
python manage.py runserver 8082
```

## FE

```powershell
cd uk.vue\src\main\webapp
npm ci
npm run build    # production
npm run dev      # gateway ~:8085 → Django :8082
```

Proxy `/webapi/**` + `/nts.uk.fn.web/webapi/**` → `http://127.0.0.1:8082`.

CI: `.github/workflows/ci.yml` — pip/pytest + npm ci/build (no JDK).
