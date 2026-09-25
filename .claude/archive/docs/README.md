# Documentation — financial-app

**Human SSOT:** start here. Agent/skills live under [`.claude/`](../.claude/) (optional).

## Stack

| Layer | Path |
|-------|------|
| Python BE + `nts.arc` | [`uk.core/`](../uk.core/) |
| Domain (DDD) | [`uk.fn/fn.ctx/`](../uk.fn/fn.ctx/) |
| Vue screens | [`uk.fn/fn.web/.../view/`](../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/) |
| FE hub + build | [`uk.vue/src/main/webapp/`](../uk.vue/src/main/webapp/) |

**Stack:** Python + Vue/TypeScript only. No Gradle/JDK.

## Quick start

```powershell
# From repo root
_tools\dev-be.cmd    # Django :8082
_tools\dev-fe.cmd    # Gateway :8085
```

Browser: `http://127.0.0.1:8085/nts.uk.fn.web/view/home/001/a/` (use `127.0.0.1`, not `localhost` on Windows).

Details: [dev/QUICK_START.md](dev/QUICK_START.md) · [architecture/DEV_STACK_CANONICAL.md](architecture/DEV_STACK_CANONICAL.md)

## Doc index

| Folder | Contents |
|--------|----------|
| [architecture/](architecture/) | Dev stack baseline, UK screen system |
| [research/](research/) | UK source map, archetypes, component taxonomy |
| [audit/](audit/) | Current screens vs UK gaps |
| [rebuild/](rebuild/) | Screen rebuild plan + [UK factory prompt](rebuild/UK_SCREEN_FACTORY_PROMPT.md) |
| [reports/](reports/) | Runtime reports (UK recovery, formula waves) |
| [dev/](dev/) | Ports, legacy build notes, quick start |
| [IDE/](IDE/) | PyCharm / VS Code setup |
| [meta/](meta/) | Repo inventory, hygiene notes |

See also: [meta/REPO_HYGIENE_REPORT.md](meta/REPO_HYGIENE_REPORT.md) (latest cleanup pass).

## UK recovery (2026)

1. [DEV_STACK_CANONICAL.md](architecture/DEV_STACK_CANONICAL.md) — do not break run path
2. [UK_SCREEN_SYSTEM.md](architecture/UK_SCREEN_SYSTEM.md) — shell → layout → components
3. [CURRENT_SCREEN_VS_UK.md](audit/CURRENT_SCREEN_VS_UK.md) — per-screen gaps
4. [SCREEN_REBUILD_PLAN.md](rebuild/SCREEN_REBUILD_PLAN.md) — execution order

## Agent zone

| Path | Role |
|------|------|
| `.claude/fn-sceen/` | BA specs, UI constitution (Lane A/C) |
| `.claude/fn-run/` | `/fn-*` queue artifacts (`VALIDATE.md`) |
| `.claude/skills/` | Agent skills |
| `.claude/docs/` | UI grammar & governance (deep reference) |

Bridge to UI grammar: [research/UI_GRAMMAR_INDEX.md](research/UI_GRAMMAR_INDEX.md)
