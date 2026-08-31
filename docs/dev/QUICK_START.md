# Quick start — local dev

## Prerequisites

- Python 3.11+ (3.13 in CI)
- Node 20+ (`uk.vue/src/main/webapp`)
- Virtualenv: `uk.core/.venv` (canonical — not root `.venv` unless shim scripts use it)

## One-click (repo root)

| Script | Port | Action |
|--------|------|--------|
| [`_tools/dev-be.cmd`](../../_tools/dev-be.cmd) | `:8082` | Kill BE port → Django `runserver` |
| [`_tools/dev-fe.cmd`](../../_tools/dev-fe.cmd) | `:8085` | Kill FE ports → `npm run uk -- run` |
| [`_tools/dev-kill-all.cmd`](../../_tools/dev-kill-all.cmd) | — | Kill BE + FE dev ports |

## Manual

**Terminal A — backend**

```powershell
cd uk.core
.\.venv\Scripts\python manage.py runserver 127.0.0.1:8082
```

**Terminal B — frontend**

```powershell
cd uk.vue\src\main\webapp
npm run uk -- kill-ports
npm run uk -- run --build
```

## Verify

```powershell
# BE health
curl http://127.0.0.1:8082/healthz

# FE smoke (stack running)
cd uk.vue\src\main\webapp
npm run uk -- verify-dev
```

## HOME URL

```
http://127.0.0.1:8085/nts.uk.fn.web/view/home/001/a/
```

Full topology: [../architecture/DEV_STACK_CANONICAL.md](../architecture/DEV_STACK_CANONICAL.md)
