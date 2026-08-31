# uk.core refactor — Phase index (P1–P10) [legacy archive]

**Module:** `uk.core` — historical Java modernization notes (runtime is Python now)  
**Completed:** 2026-06-30

| Phase | Topic | Doc |
|------:|-------|-----|
| P1–P10 | See active index | [../../fn-sceen/uk-core-refactor/README.md](../../fn-sceen/uk-core-refactor/README.md) |

## Test gate

```powershell
cd uk.core
python -m pytest
```

## Smoke dev

```powershell
cd uk.core
python manage.py runserver 8082
cd uk.vue/src/main/webapp
npm run dev
```
