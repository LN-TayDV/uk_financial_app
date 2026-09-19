# uk.build — retired module runner

`uk.build/` held WAR/multi-webapp Gradle orchestration (fn/com/at JVM stacks).

## Current stack

- **BE:** Django `uk.core` on `:8082`
- **FE:** Vite gateway on `:8085` via `uk.vue/src/main/webapp`
- **SSOT ports:** `uk.vue/src/main/webapp/build/config/ports.json`

See [QUICK_START.md](QUICK_START.md) and [../architecture/DEV_STACK_CANONICAL.md](../architecture/DEV_STACK_CANONICAL.md).

## What remains in uk.build/

| File | Purpose |
|------|---------|
| `modules.manifest.json` | Historical module list (reference only) |
| `.gitkeep` | Placeholder |
| `README.md` | Points here |

`*.log` files were removed (local run noise). Folder is gitignored except manifest; do not commit WAR artifacts.
