# MASTER_RECOVERY_MATRIX — forensic (stash@{0} + stash@{1} + HEAD)

**Date:** 2026-08-29  
**Rule:** recover by **feature**, not blind file restore. No full apply. No stash drop.

## Stash map

| Ref | Message | Role |
|-----|---------|------|
| `stash@{0}` | BACKUP: UK Phase2 + WIP before applying old stash | **Primary FN FE snapshot** (63 `uk.fn` views) — restored to worktree |
| `stash@{1}` | WIP on `e763a88` Merge .cursor → .claude | Legacy DEMO/`uk.com` + HBM + `.claude` renames + tiny platform — **not** FN fleet |

## Cross-area matrix

| Area | Feature | Old `stash@{1}` | Current / other | Status | Action |
|------|---------|-----------------|-----------------|--------|--------|
| Frontend | FN screens (DATA/CF/CFO/APAR/…) | Absent | Worktree + `stash@{0}` | Present (WIP) | **KEEP_CURRENT** / continue from BACKUP — not from `stash@{1}` |
| Frontend | DEMO001 catalog + finance-formula pages | Under `uk.com` (large name-status) | Under `uk.fn` · 168 files similar LOC | Migrated, not lost | **KEEP_CURRENT** |
| Frontend | HBM001 | Under `uk.at` | Under `uk.fn` | Migrated | **KEEP_CURRENT** |
| Frontend | vue-ui registry / mount-screen / nav tree | Micro +/− | Current ≥ stash tip | No regression found | **KEEP_CURRENT** |
| Frontend | Generated dist/html | Present | Rebuildable | Noise | **SKIP_OBSOLETE** |
| AI config | `.claude` skills renames | 235 paths | `.cursor` layout | Conflict source | **SKIP_OBSOLETE** (never full-apply) |
| Backend | Java/API in `stash@{1}` name-status | 0 | Separate commits | N/A this stash | Next pass vs `ce17f41` if needed |
| Financial | Excel/workbook in `stash@{1}` name-status | 0 | Repo/`ce17f41` | N/A this stash | Next pass if user points workbook |
| Docs | BA / fn-sceen moves in stash | Many under `.claude` | `.cursor` / archive | Rename archaeology | Review only if content missing |

## Priority

| P | Scope | Finding |
|---|--------|---------|
| P0 | Lost FN product FE inside `stash@{1}` | **None** |
| P0 | Lost DEMO/HBM vs `uk.fn` | **None** (similar) |
| P0 | Protect UK Phase2 WIP | Use **`stash@{0}`** (already applied to worktree) |
| P3 | Full apply `stash@{1}` | **Forbidden** |

## Success criteria (this forensic phase)

- [x] Inventory `stash@{1}` (698 paths, buckets)
- [x] Diff/stat semantic read (+12/−70k = deletions)
- [x] Mapped DEMO/finance-formula compare (168 similar)
- [x] Separated FN FE source (`stash@{0}`) from old stash myth
- [x] Documented decisions without applying/dropping stash
