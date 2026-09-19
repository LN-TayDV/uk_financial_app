# FRONTEND_RECOVERY_MATRIX — stash@{1} forensic

**Stash:** `stash@{1}` — WIP on `e763a88` (Merge .cursor → .claude)  
**Companion:** `stash@{0}` — BACKUP UK Phase2 + WIP (created before attempted apply)  
**Safety:** no full `stash apply`; no drop; no blind overwrite.

---

## 0. Executive verdict (read this first)

| Question | Answer |
|----------|--------|
| Does `stash@{1}` contain a large **FN product** FE implementation (DATA/CF/CFO/APAR…)? | **No** — **0** `uk.fn/.../view/` paths in stash name-only |
| What is the bulk of FE in `stash@{1}`? | **`uk.com` DEMO001 catalog + `uk.at` HBM001** (legacy paths) + tiny `uk.vue` platform diffs |
| Is that DEMO/HBM work lost in current? | **No** — mapped under `uk.fn/.../view/`; **168/168** finance-formula/page `.ts/.vue` pairs ≈ same LOC (similar) |
| What does `git diff stash^1..stash` look like for FE? | **409 files, +12 / −70 824** — predominantly **deletions** of `uk.com` (migration cleanup), not a net “new app” |
| Where is the large UK FN screen work? | **`stash@{0}` BACKUP** (63 `uk.fn` view paths) + **current worktree** (already restored) + commits `820f354` / `ce17f41` |
| Should we full-apply `stash@{1}`? | **No** — `.claude` rename conflicts + mostly obsolete/deleted `uk.com` paths |

> Forensic conclusion: treating `stash@{1}` as “months of uncommitted FN Frontend” is **not supported by the blob/diff evidence**. The large uncommitted FN UI work lives in **`stash@{0}` / worktree**, not `stash@{1}`.

---

## 1. Inventory summary

| Metric | Value |
|--------|-------|
| Total changed paths (`stash show --name-status`) | **698** |
| `FE_LEGACY_WEB` (`uk.com` / `uk.at`) | **405** |
| `AI_CONFIG` (`.claude` / skills renames) | **235** |
| `GENERATED` (dist / `.generated`) | **41** |
| `FE_VUE_OTHER` | **10** |
| `FE_PLATFORM` (runtime / vue-ui src) | **5** |
| `DOCS` | **2** |
| `FE_SCREEN` under `uk.fn/.../view/` | **0** |
| `BE` / `FINANCIAL` workbook paths in name-status | **0** |

### Diff magnitude (stash parent → stash WIP)

```text
409 files changed, 12 insertions(+), 70824 deletions(-)
```

Interpretation: WIP snapshot relative to stash base is **removing** legacy `uk.com` trees (and related), while adding only **~12 lines** in platform sources — not landing a new FE product surface.

---

## 2. Path migration (SAME LOGIC — DIFFERENT PATH)

| Old stash path prefix | Current home |
|----------------------|--------------|
| `uk.com/com.web/.../view/demo/001/` | `uk.fn/fn.web/.../view/demo/001/` |
| `uk.at/at.web/.../view/hbm/001/` | `uk.fn/fn.web/.../view/hbm/001/` |

Semantic check (finance-formula + demo pages `.ts/.vue` listed in stash):

| Result | Count |
|--------|-------|
| Missing in `uk.fn` | **0** |
| Stash richer (LOC) | **0** |
| Current richer | **0** |
| Similar LOC | **168** |

→ **No lost DEMO catalog implementation** detected vs mapped `uk.fn` paths.

---

## 3. Screen / module matrix

| Screen / Module | Current | Old Stash (`stash@{1}`) | Changes signal | Decision |
|-----------------|---------|-------------------------|----------------|----------|
| DEMO001_A…O | Exists @ `uk.fn` | Listed under `uk.com` (index in `stash^2` ≈ WT LOC) | Path migrate; content similar | **KEEP_CURRENT** (mapped) / SKIP legacy path restore |
| DEMO001 catalog/bootstrap/pages (154+ files) | Exists @ `uk.fn` | Mass name-status under `uk.com` | Similar LOC sample set | **KEEP_CURRENT** |
| HBM001_A | Exists @ `uk.fn` (~14 LOC) | `uk.at` paths | Similar size | **KEEP_CURRENT** |
| DATA*/CF*/CFO*/APAR*/… FN fleet | Exists (Phase2 WIP / BACKUP) | **Not in `stash@{1}`** | N/A for this stash | Use **`stash@{0}`** / worktree — **not** old stash |
| Navigation `fetch-navigation-tree.ts` | Exists (51 LOC) | +3/−3 | Micro | **KEEP_CURRENT** or MERGE if needed |
| `mount-screen.ts` / `init-common.ts` | Exists | +few lines | Micro | **KEEP_CURRENT** |
| `vue-ui/.../registry.ts` | 300 LOC WT / 295 stash tip | +4 | Micro; WT slightly ahead | **KEEP_CURRENT** |
| `.claude` / skills renames | Current `.cursor` layout | 235 paths | Rename/rename hell | **SKIP_OBSOLETE** for apply; never full-apply |
| `dist` / `.generated` | Rebuildable | 41 | Noise | **SKIP_OBSOLETE** |

---

## 4. P0 / P1 from *this* stash alone

| Priority | Finding | Action |
|----------|---------|--------|
| P0 lost FN screens in `stash@{1}` | **None found** | Do not invent recoveries from this stash |
| P0 DEMO/HBM regression | **None** (similar LOC) | Keep `uk.fn` |
| P1 platform micro-diffs | 4 files, tiny churn | Optional manual review only if a bug points here |
| P3 AI_CONFIG | 235 files | **Do not apply** |

---

## 5. Where the large FE work actually is

| Source | FE signal | Status |
|--------|-----------|--------|
| **`stash@{0}` BACKUP** | **63** `uk.fn/.../view/` paths | Restored into worktree (Phase2 UK) |
| **Worktree** | Modified FN screens + `docs/screens` ×86 | Active |
| **Commits** `820f354`, `ce17f41` | Kinjiro / FN snapshot history | In `git log` |
| **`stash@{1}`** | Legacy DEMO/`uk.com` + `.claude` | Inventory only; no FN fleet |

---

## 6. Recommended controlled process (updated)

1. **Keep** both stashes — never `stash drop`.
2. **Do not** `git stash apply stash@{1}` (rename conflicts + mass `uk.com` deletions).
3. Treat FN product recovery as **already centered on `stash@{0}` + worktree** — validate screens with build/smoke, not re-apply old stash.
4. If a *specific* DEMO catalog file still looks wrong, cherry-pick with:
   `git show 'stash@{1}^2:uk.com/.../file' > compare` against `uk.fn/.../file`.
5. Next forensic pass (optional): BE/Java + formula W3/W4 vs `ce17f41` / `9b166d7` — **outside** this stash’s name-status.

---

## 7. Artifacts

| File | Purpose |
|------|---------|
| `docs/recovery/stash1_name_status.tsv` | All 698 paths + bucket |
| `docs/recovery/stash1_fe_deep.tsv` | Per FE source decision (auto) |
| `docs/recovery/FRONTEND_RECOVERY_MATRIX.md` | This report |
| `docs/recovery/MASTER_RECOVERY_MATRIX.md` | Cross-area summary |
| `docs/recovery/_inventory_stash1.py` | Re-runnable inventory |

---

## 8. Definition of success (this phase)

```text
IDENTIFIED what stash@{1} actually contains
    ↓
COMPARED mapped FE (DEMO/HBM/platform) to current uk.fn
    ↓
DOCUMENTED: no P0 lost FN product FE inside stash@{1}
    ↓
POINTED large FN WIP to stash@{0}/worktree (already restored)
    ↓
SKIPPED full apply / drop / blind overwrite
```

_Generated against `stash@{1}`; updated after LOC compare of 168 demo/finance-formula files and diffstat +12/−70824._
