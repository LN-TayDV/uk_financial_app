# Dev shortcuts (`_tools/`)

Run from **repo root** (`financial-app/`).

| Script | Description |
|--------|-------------|
| `dev-be.cmd` | Kill `:8082` → Django `manage.py runserver 127.0.0.1:8082` (root shim + `.venv`) |
| `dev-fe.cmd` | Kill FE ports → `npm run uk -- run --build` in `uk.vue/src/main/webapp` |
| `dev-kill-all.cmd` | Kill BE + FE dev ports |

## When to use

- **Daily dev:** `dev-be.cmd` + `dev-fe.cmd` in two terminals
- **Port stuck:** `dev-kill-all.cmd` then restart
- **PyCharm ▶:** same commands via `.idea/runConfigurations` (see [AGENTS.md](../AGENTS.md))

Full docs: [docs/dev/QUICK_START.md](../docs/dev/QUICK_START.md)
