# uk.core refactor — Phase index (P1–P10)

**Module:** `uk.core` — historical Java modernization notes (runtime is Python now)  
**Completed:** 2026-06-30

| Phase | Topic | Doc |
|------:|-------|-----|
| P1 | Baseline & safety net | [P1-inventory.md](P1-inventory.md), [P1-baseline.md](P1-baseline.md) |
| P2 | Observability | [P2-observability.md](P2-observability.md) |
| P3 | ScopedValue context | [P3-scoped-context.md](P3-scoped-context.md) |
| P4 | Web stack | [P4-web-stack.md](P4-web-stack.md) |
| P5 | Time bridge | [P5-time-bridge.md](P5-time-bridge.md) |
| P6 | Data layer | [P6-data-layer.md](P6-data-layer.md) |
| P7 | Validation | [P7-validation.md](P7-validation.md) |
| P8 | Concurrency | [P8-concurrency.md](P8-concurrency.md) |
| P9 | Spring config (archive) | [P9-spring-config.md](P9-spring-config.md) |
| P10 | Legacy cleanup | [P10-legacy-cleanup.md](P10-legacy-cleanup.md) |

## Test gate

```powershell
cd uk.core
python -m pytest
```

## Smoke dev

```powershell
cd uk.core
python manage.py runserver 8082
# FE
cd uk.vue/src/main/webapp
npm run dev
```
