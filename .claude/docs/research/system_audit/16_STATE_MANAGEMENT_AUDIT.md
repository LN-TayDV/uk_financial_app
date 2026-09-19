# 16 — State Management Audit

**Status: RESEARCH — NO CODE CHANGED.** Source: the notification/fake-data research agent,
2026-09-02 (`[NOTIF-AGENT]` §3/§5).

## No global state library — confirmed, by design, documented in-repo

Zero `pinia`/`vuex`/`createStore`/`defineStore` hits anywhere in the codebase. The one code comment
addressing this directly (`notification-service-state.ts:3`) states explicitly: *"không có
Pinia/Vuex trong repo này, không tự thêm mới"* (no Pinia/Vuex in this repo, do not add one). This is
a deliberate architectural constraint, not an oversight.

## Exactly 2 shared-state singletons exist, confirmed by exhaustive glob

`**/*-service-state.ts` matches exactly:
1. `screen-dialog-service-state.ts` — the modal dialog service (pre-dates this session).
2. `notification-service-state.ts` — the global notification store (built this session).

A broader `export const \w+ = reactive(` search found no additional module-level singletons beyond
these two. Every other piece of "shared" state in this app is either per-screen local
`reactive()`/`ref()` state (not shared across screens) or the backend-side JSON-file/overlay/
in-memory tiers documented in `01`/`06`.

## The one confirmed real state-management bug: `DialogService` is never wired

`getDialogService()` throws `"DialogService is not registered..."` unless `setDialogService()` was
called first. The real implementation, `registerScreenDialogService()`
(`register-screen-dialog-service.ts:48-54`), exists and calls `setDialogService(screenDialogService)`
— but **is never imported or called anywhere in the production bootstrap chain**. Its own header
comment and an architecture doc both claim it's wired into `ensureCommonSyncBootstrap()`
(`init-common.ts:76-82`) — read directly, that function calls 5 other setup functions and does
**not** call `registerScreenDialogService()`. Confirmed by grep: the function's only 2 call sites
in the whole repo are its own definition and a demo-catalog-scoped stub
(`demo/001/a/catalog/bootstrap/dialog-service.ts:41`, a `window.alert/confirm`-based fallback for
the component catalog only, not production screens).

**Impact**: 35 production `.vm.ts` files call `getDialogService()` 85 times (every settings/CRUD
screen's save/delete confirm-and-toast flow, per `06_SETTINGS_CRUD_AUDIT.md`). Any of those code
paths is a live trigger for the error in a real user session where nothing upstream happened to
register a dialog service first — this is not a race condition or intermittent timing issue, it's
a straightforward "the wiring call was never added" gap, fully deterministic once you know which
bootstrap path ran.

**This explains a symptom observed earlier this session** (an intermittent
`"DialogService is not registered"` console error on an untouched screen, `sys/106/a`) — now
root-caused with certainty rather than left as an unexplained pre-existing quirk.

## What this means for the CRUD audit (`06`)

Every BROKEN-classified save/delete function in `06_SETTINGS_CRUD_AUDIT.md` calls
`getDialogService().info(...)`/`.confirm(...)` as its very last step. If the dialog-service
bootstrap gap manifests for a given user session (order-of-operations dependent, not yet fully
characterized), the fake "Đã lưu ..." success toast **itself would fail to render**, throwing a
console error instead of showing the false-positive success message. This is a second-order finding
worth stating precisely: the BROKEN CRUD pattern's user-visible symptom (misleading success) and
this state-management bug (dialog service not registered) are two independent problems that happen
to share the same call site — fixing one doesn't fix the other, and depending on session state, a
user might see either the misleading-success toast (bug 1, no bug 2 triggered) or a broken/silent
save with a console error (bug 2 masking bug 1's symptom). Both need independent fixes.
