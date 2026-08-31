# PERFORMANCE CLEANUP REPORT

> Date: 2026-08-30  
> Workspace: `Documents/Financial-app/financial-app` (outer) + nested git root  
> Status: **PARTIAL** — disk cleanup + Cursor ignore done; outer zip kept on purpose

---

## Before

```text
Total files (nested):     ~47,570
Total nested size:        ~1741 MB
Outer workspace size:     ~2906 MB (1741 nested + 1159 zip + 5.7 __MACOSX)

Largest directories:
  uk.vue/                 ~914 MB (incl. node_modules + .tools)
  uk.core/ + .venv        ~856 MB
  .git/                   ~359 MB
  Outer financial-app.zip 1159 MB

Largest files / indexing-heavy:
  financial-app.zip
  node_modules, .venv
  view-vm-test-dist (~196 MB), vue-ui/src/test-dist (~145 MB)
  .tools/tmp node archives (~96 MB)
```

---

## Actions

### Removed (SAFE_TO_REMOVE — nested git root only)

```text
uk.vue/.../.tools/tmp/                 ~96 MB   (Node download caches)
uk.vue/.../build/view-vm-test-dist/    ~196 MB  (gitignored test emit)
uk.vue/.../vue-ui/src/test-dist/       ~145 MB  (gitignored test emit)
.pytest_cache/, uk.core/.pytest_cache/
**/__pycache__/ (outside .venv)
uk.vue/.../_uk-cdp-*.cjs               (temp CDP scripts)
```

**Nested saved ≈ 439 MB** (1741 → 1302 MB).

### Not removed (safety)

```text
financial-app.zip (~1159 MB)   KEEP — possible backup; excluded via .cursorignore
Outer __MACOSX/                KEEP for now (outer path; excluded via .cursorignore)
node_modules/, .venv/          KEEP — runtime; ignored for indexing
**/dist/, dist-runtime/        KEEP — may be served; ignored for indexing
.git/                          UNTOUCHED
All product source / lockfiles UNTOUCHED
```

### Ignored (Cursor indexing)

```text
Outer:  .cursorignore  (zip, __MACOSX, nested heavy paths)
Nested: .cursorignore  (expanded: nm, venv, dist, .tools, excel, fonts, archives, …)
.gitignore: appended uk.vue/.../.tools/tmp/
```

### Kept / Changed

```text
Kept: package.json, package-lock.json, source views, configs, .env*, CI
Changed: .cursorignore (outer+nested), .gitignore (+.tools/tmp), docs/meta audit+report
```

---

## After

```text
Total nested size:                 ~1302 MB
Outer still includes zip:          ~1159 MB (ignored by Cursor)
Estimated Cursor-excluded mass:    zip + nm + venv + dist + .tools + archives ≈ >2 GB
```

---

## Safety

```text
Git status:     PASS — no source wipe; dirty tree = prior product work (unchanged by cleanup)
                Note: pre-existing D entries under .generated/form-* may remain (not from this cleanup)
Build:          PASS (uk -- build home/001/a --force codegen) — see validation log
TypeCheck:      N/A (no type-check script in package.json)
Lint:           N/A (no lint script)
Tests:          N/A (not run full suite; cleanup did not remove test sources)
```

---

## Remaining bottlenecks

1. **Outer `financial-app.zip` (1.16 GB)** — still on disk; Cursor-ignored. Delete manually when you confirm it is only a backup of the extracted tree.
2. **`node_modules` + `.venv` (~680 MB)** — required for FE/BE; already ignored for indexing.
3. **`.git` (~359 MB)** including large objects / lost-found — do not prune without an explicit git maintenance task.
4. **Tracked `dist` / fonts** — runtime assets; ignored from Cursor index (`.woff` patterns).

---

## Recommendation

Open Cursor on the **nested** git root `financial-app/financial-app` when possible, or rely on the new **outer** `.cursorignore`. After reload window, indexing should skip zip/nm/venv/test-dist.
