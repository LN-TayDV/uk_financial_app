# 12 — Modal Audit

**Status: RESEARCH — NO CODE CHANGED.** Source: the tables/charts/modals research agent, 2026-09-02
(`[CRUD-AGENT]` item 3).

## `ScreenModal` — the framework's real detached-modal-screen class — is used in exactly 4 places, all with the same fake-success bug

`data/002/b`, `data/003/b`, `data/004/b`, `data/006/b` — the four `registerOnly` import dialogs
identified in `03_SCREEN_REGISTRY.md`. Every one's `proceedImport()` does:

```
proceedImport(): void { this.closeWith({imported: true, filename: this.filename.value}); }
```

**No file validation. No upload. No `ajax()` call. `imported: true` is unconditional** — clicking
the button always reports success regardless of what (if anything) was selected. The parent screen's
handler (`data002.a.vm.ts:408-430`, representative of all 4) then unconditionally runs
`importFile()`, whose own comment states: *"OP-05: Import JSON/Excel — mock validate, KHÔNG gọi API
thật"* (mock validate, does NOT call the real API), ending in a `getDialogService().info(...)` toast
whose message **contains the literal Vietnamese word "(mô phỏng)"** ("(simulated)") — this is the
clearest, most self-documented `Save → Toast "Success" → Close` fake-success chain in the codebase
(the directive's own named anti-pattern, §11), and the app's own author already labeled it as fake
in the user-facing string, not hidden.

## `ScreenModal` is not the dominant CRUD pattern in this app — most "create/edit" is not modal-shaped at all

No other real screen (`apar/`, `cbm/`, `cf/`, `cfo/`, `sys/`, `form/`, `gov/`, `home/`, `sbiz/`)
extends `ScreenModal`. The actual dominant pattern for settings/master-data CRUD (see
`06_SETTINGS_CRUD_AUDIT.md` for the full per-screen table) is an inline master-detail form —
grid/list + side panel with Save/Delete buttons, on the same screen, no modal at all —
using `getDialogService()` only for confirm-before-delete prompts and post-save info toasts, never
for the create/edit form itself. 49 files import `getDialogService()`.

## Read/Detail modals

Not separately inventoried this pass beyond the import-dialog category above — `nts-modal(` call
sites outside `data/00{2,3,4,6}/a`'s import triggers were not traced. **PENDING** a follow-up sweep
if a future pass needs the full read/detail-modal inventory; the directive's most actionable modal
finding (the fake-success import chain) is already fully covered above.

## Acceptance-criteria check (directive §11)

| Criterion | Status |
|---|---|
| Create/Edit modal → Validation → Command → Service → Repository → Database → State Invalidation → Parent Refresh | **Fails at Validation and Database for all 4 `ScreenModal` instances** — no validation exists, and "success" never touches a backend at all |
| "Save → Toast Success → Close" without real persistence, forbidden per directive | **This exact pattern is what all 4 modals do**, and it's the only real production usage of `ScreenModal` found in the app |
