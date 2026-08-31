# PERFORMANCE CLEANUP AUDIT

> Date: 2026-08-30  
> Scope: Cursor workspace `Financial-app/financial-app` (outer) + git root `financial-app/` (nested)  
> Principle: **SOURCE CODE > DATA SAFETY > BUILDABILITY > CURSOR PERFORMANCE > DISK CLEANUP**

---

## PHASE 0 — Safety baseline

| Item | Value |
|------|-------|
| Git root | `financial-app/financial-app` (nested) |
| Branch | `main` |
| Working tree | **Dirty** — hundreds of modified/untracked product files (prior UI work). **Not touched by cleanup.** |
| Outer folder | Not a git repo; contains nested project + zip + `__MACOSX` |
| Destructive git | **Not used** (`git clean -fdx` / `reset --hard` forbidden) |

### Never delete (confirmed)

- Source under `uk.fn/**/view/**`, `uk.vue/**/src/**`, `uk.core/src/**`
- `package.json` / `package-lock.json`
- `.env*`, CI, Vite/TS configs
- `node_modules` / `.venv` (runtime deps — ignore only)
- `financial-app.zip` until user confirms (possible backup) — **ignore only**
- `.git/**` including `lost-found` (do not touch)

---

## 1. Workspace structure

### Outer (Cursor parent ≈ 2.9 GB)

| Path | Size | Notes |
|------|-----:|-------|
| `financial-app/` (nested project) | **1741 MB** | Git product root |
| `financial-app.zip` | **1159 MB** | Extract artifact / backup |
| `__MACOSX/` | **5.7 MB** | macOS zip junk |

### Nested top-level (approx)

| Path | Size | Files (est.) |
|------|-----:|-------------:|
| `uk.vue/` | 914 MB | includes node_modules + .tools |
| `uk.core/` | 429 MB | includes `.venv` |
| `.venv/` (root) | 427 MB | Python venv |
| `.git/` | 359 MB | history + objects |
| `.cursor/` | 29 MB | skills/docs/archive |
| `uk.fn/` | 8 MB | product views |
| `docs/` | 3 MB | |

### Counts (nested)

| Metric | Value |
|--------|------:|
| Total files | **~47,570** |
| Under `node_modules` | ~13,779 |
| Under `.venv` | ~19,881 |
| Indexing-heavy without ignore | zip + nm + venv + test-dist + .tools |

### Indexing-heavy directories

1. Outer `financial-app.zip` (1.16 GB single file)
2. `**/node_modules/**`
3. `**/.venv/**` / root `.venv`
4. `uk.vue/.../build/view-vm-test-dist` (~196 MB)
5. `uk.vue/.../vue-ui/src/test-dist` (~145 MB)
6. `uk.vue/.../.tools/` (node toolchain + tmp zips)
7. `**/dist/**`, `dist-runtime/`
8. `.cursor/archive/**` (already partially ignored)

---

## 2. Dependency analysis

| Item | Finding |
|------|---------|
| Package manager | **npm** (`package-lock.json` present; no pnpm/yarn lock) |
| Hub | `uk.vue/src/main/webapp` |
| `node_modules` | ~252 MB — **MUST_KEEP** (or reinstall); **SAFE_TO_IGNORE** |
| Python | `uk.core/.venv` + root `.venv` — **MUST_KEEP** / **SAFE_TO_IGNORE** |
| Unused deps | Not auto-removed (unsafe without usage graph) |

---

## 3. Build artifacts classification

| Path | Class | Action |
|------|-------|--------|
| `**/node_modules/**` | SAFE_TO_IGNORE | cursorignore |
| `**/.venv/**` | SAFE_TO_IGNORE | cursorignore |
| `view-vm-test-dist/` | SAFE_TO_REMOVE | delete + ignore |
| `vue-ui/src/test-dist/` | SAFE_TO_REMOVE | delete + ignore |
| `.tools/tmp/` (node zip/tar caches) | SAFE_TO_REMOVE | delete + ignore |
| `.tools/node/` | MUST_KEEP / SAFE_TO_IGNORE | ignore only (project Node) |
| `screen-runtime/dist/` | SAFE_TO_IGNORE | ignore (partially tracked historically — do not wipe) |
| `screen-runtime/dist-runtime/` | SAFE_TO_IGNORE | ignore |
| `vue-ui/dist/` | SAFE_TO_IGNORE | ignore |
| `.generated/` | SAFE_TO_IGNORE | ignore (regenerable hub HTML) |
| `__pycache__`, `.pytest_cache` | SAFE_TO_REMOVE | delete |
| Outer `__MACOSX/` | SAFE_TO_REMOVE | delete |
| Outer `financial-app.zip` | SAFE_TO_IGNORE | **keep file**; cursorignore — ask before delete |
| `docs/excel/**` | SAFE_TO_IGNORE | already ignored |
| `.cursor/archive/**` | SAFE_TO_IGNORE | already ignored |

---

## 4. Cache

| Cache | Location | Action |
|-------|----------|--------|
| npm | `node_modules` | ignore |
| Vite | `.vite` if present | ignore |
| pytest | `.pytest_cache` | remove |
| Python | `__pycache__` | remove |
| CDP temp | `_uk-cdp-*.cjs` | remove |
| IDE | `.idea`, `.vscode` logs | ignore |

---

## 5. Large data / binaries

| Item | Size | Class |
|------|-----:|-------|
| Outer zip | 1159 MB | IGNORE (backup) |
| `.tools/tmp` node archives | 96 MB | REMOVE |
| Fonts `NotoSansCJKjp-Light.woff` | ~13 MB ×2 | MUST_KEEP (runtime) |
| Git objects / lost-found | large | MUST_KEEP (do not touch) |

---

## Plan (execute next)

1. Write/update **outer** + **nested** `.cursorignore`.
2. Delete only SAFE_TO_REMOVE listed above (not zip, not nm, not venv, not source).
3. Validate git status (no source loss) + light build check.
4. Write `PERFORMANCE_CLEANUP_REPORT.md`.
