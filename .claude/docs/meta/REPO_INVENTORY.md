# Repository inventory (non-code layout)

> Snapshot after repo hygiene pass. **Code SSOT:** `uk.core`, `uk.fn`, `uk.vue`.

## Root map

| Path | Type | Action | Notes |
|------|------|--------|-------|
| `uk.core/` | Code | **Keep** | Django host + `nts.arc` |
| `uk.fn/` | Code | **Keep** | Domain + Vue views |
| `uk.vue/` | Code | **Keep** | FE hub, build, runtime |
| `packages/` | Code | **Keep** | Shared packages (`cbm-model`) |
| `docs/` | Human docs | **Keep** | SSOT for onboarding & UK recovery |
| `_tools/` | Dev scripts | **Keep** | `dev-be.cmd`, `dev-fe.cmd`, `dev-kill-all.cmd` |
| `.claude/` | Agent | **Keep** | Skills, fn-sceen, fn-run; archive subfolder |
| `manage.py` | Shim | **Keep** | Forwards to `uk.core/manage.py` |
| `.venv/` (root) | Python | **Optional** | Used by `_tools/*.cmd`; canonical doc: `uk.core/.venv` |
| `gradle/`, `gradlew*` | Legacy | **Removed** | Đã gỡ khỏi disk; patterns trong `.gitignore` |
| `uk.build/` | Legacy | **Retire** | Manifest only; logs removed |
| `.idea/` | IDE | **Local** | Gitignored |
| `.vscode/` | IDE | **Keep** | Shared editor settings |

## docs/ structure

```text
docs/
├── README.md           ← start here (humans)
├── architecture/
├── research/
├── audit/
├── rebuild/
├── reports/            ← moved from .claude/fn-run
├── dev/
├── IDE/
└── meta/
```

## .claude/ structure

| Path | Role |
|------|------|
| `fn-sceen/` | BA + UI specs (`MASTER.md`, vue-ui-components) |
| `fn-run/` | Queue artifacts only |
| `skills/` | Agent skills |
| `docs/` | UI grammar/governance (agent deep ref) |
| `archive/` | Java refactor, HTML walkthroughs, old research |

### Archived (2026 hygiene)

| From | To |
|------|-----|
| `fn-sceen/uk-core-refactor/` | `.claude/archive/uk-core-refactor-java/` |
| `fn-sceen/financial-screens/screens/` (HTML) | `.claude/archive/financial-screens-walkthrough/screens/` |
| `fn-run/*.md` reports | `docs/reports/` |

**Note:** `financial-screens/*.md` specs remain in `fn-sceen/financial-screens/` (agent SoT).

## Typos / aliases

- Folder `fn-sceen` = intentional legacy name (aka fn-screen). Do not rename without full ref grep.

## Follow-up

- Remove `gradle/` from disk if still present
- Partial move of `Deep-Research-skills-master` — verify `.claude/archive/deep-research-skills-master/`
- PyCharm: exclude `.claude/archive`, `node_modules`, `**/__pycache__`
