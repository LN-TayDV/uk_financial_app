# REPO HYGIENE REPORT

> 2026-08-28 — non-code folder cleanup (docs, tools, legacy, archive).

## A. Before / after (top level)

**Before:** Reports scattered in `.cursor/fn-run/`; Java refactor docs in `fn-sceen/uk-core-refactor/`; HTML walkthroughs mixed with BA specs; `uk.build/*.log` noise; no `docs/README.md`.

**After:**

```text
financial-app/
├── README.md          ← map + quick start
├── docs/              ← human SSOT (README, dev, reports, meta)
├── _tools/            ← dev-be/fe/kill + README
├── uk.core|fn|vue/    ← code (unchanged)
├── .cursor/
│   ├── fn-run/        ← queue artifacts only
│   ├── fn-sceen/      ← BA specs (financial-screens *.md kept)
│   └── archive/       ← Java refactor, HTML screens, deep-research
└── uk.build/          ← retired README, logs removed
```

## B. Moved files

| From | To |
|------|-----|
| `.cursor/fn-run/UK-RECONSTRUCTION-REPORT.md` | `docs/reports/` |
| `.cursor/fn-run/FORMULA-W3.md` | `docs/reports/` |
| `.cursor/fn-run/FORMULA-W4-ADR.md` | `docs/reports/` |
| `.cursor/fn-sceen/uk-core-refactor/*` | `.cursor/archive/uk-core-refactor-java/` |
| `.cursor/fn-sceen/financial-screens/screens/` | `.cursor/archive/financial-screens-walkthrough/screens/` |

**Restored:** `financial-screens/*.md` BA specs remain in `fn-sceen/financial-screens/` (only `screens/` HTML archived).

## C. Archived

- `uk-core-refactor-java/` — P1–P10 Java/Spring notes
- `financial-screens-walkthrough/screens/` — static HTML mocks
- `deep-research-skills-master/` — partial (some files access-denied during move)

## D. Deleted

- `uk.build/*.log` (fn-run.log, com-run.log, fn-live*.log, …)

## E. New / updated index files

| File | Purpose |
|------|---------|
| `docs/README.md` | Human doc map |
| `docs/dev/QUICK_START.md` | Run commands |
| `docs/dev/LEGACY_GRADLE.md` | Gradle retired note |
| `docs/dev/legacy-build.md` | uk.build retired |
| `docs/meta/REPO_INVENTORY.md` | Full inventory |
| `docs/research/UI_GRAMMAR_INDEX.md` | Bridge to `.cursor/docs` |
| `_tools/README.md` | Script descriptions |
| Root `README.md` | Quick start + map |
| `.cursor/fn-run/README.md` | Points to docs/reports |
| `uk.build/README.md` | Retired pointer |
| `.cursor/fn-sceen/uk-core-refactor-README.md` | Archive redirect |

## F. Broken links fixed

- `.cursor/skills/fn-formula/SKILL.md` → `docs/reports/FORMULA-*.md`
- `docs/reports/FORMULA-W3.md` cross-link
- `financial-screens/README.md` → archive paths for HTML
- `AGENTS.md`, `CONSOLIDATION.md` — human vs agent map
- `UK-RECONSTRUCTION-REPORT.md` self-path

## G. Intentionally unchanged

- `.cursor/skills/**` (except fn-formula paths)
- `uk.core`, `uk.fn`, `uk.vue` runtime code
- `_tools/*.cmd` behavior
- `fn-sceen/vue-ui-components/**` active UI SoT
- `fn-sceen/financial-screens/*.md` module specs
- Gradle files on disk (gitignored — separate removal task)

## H. IDE updates

- `.vscode/settings.json` — interpreter `uk.core/.venv`, hide `.cursor/archive`
- `docs/IDE/PYCHARM_SETUP.md` — Phase 8 exclude folders

## I. Follow-up

1. Delete `gradle/`, `gradlew*` from disk if still present ([LEGACY_GRADLE.md](../dev/LEGACY_GRADLE.md))
2. Finish moving `Deep-Research-skills-master` if folder still at `.cursor/` root
3. Optional: rename `fn-sceen` → `fn-screen` (large ref grep)
4. Many agent skills still link `financial-screens/screens/` — update incrementally or rely on archive README

## Validation

- [x] `docs/README.md` exists
- [x] Reports in `docs/reports/`
- [x] uk.build logs removed
- [x] fn-run reports removed
- [ ] Full link grep for `screens/index.html` in skills (non-blocking; archive exists)
