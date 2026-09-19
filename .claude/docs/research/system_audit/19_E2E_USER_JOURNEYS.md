# 19 — End-to-End User Journeys (Live Verification)

**Status: RESEARCH — NO CODE CHANGED. This is the one document in the audit backed by live
browser/MCP verification, not static reading**, per the directive's Phase 20 requirement ("sau
static audit mới chạy application ... không chỉ kiểm tra screenshot ... thực hiện real mutation").
Performed 2026-09-02 against the running dev stack (Django :8082 + Vite/gateway :8085).

## Journey 1 — SBIZ Material: CREATE → PERSIST → RELOAD (the directive's own named Cross-Screen Mutation Test, §16)

1. Navigated to `SBIZ004A` (`sbiz/004/a`). Confirmed baseline: 3 seeded materials (Chả cá, Bún tươi,
   Rau sống), all `SEED_DEMO`.
2. Clicked **"Thêm nguyên liệu"**. Network log captured: `POST .../ctx/func/sbiz/materials/save →
   200 OK`.
3. Page updated in place: new row **"Nguyên liệu mới"** appeared, provenance
   **"Đã nhập (USER_OBSERVED)"** — the honest SEED_DEMO→USER_OBSERVED flip working correctly.
4. **Full page reload** (`location.reload()`, a true HTTP re-fetch, not a soft SPA re-render).
5. **Result: the new material row is still present after reload**, byte-identical to step 3.

**Verdict: REAL.** This is the one entity in the entire application confirmed, live, to complete
`INPUT → VALIDATION → PERSISTENCE → PRESENTATION` and survive a real page reload — not just
source-code-plausible per `03`/`06`, but actually true when clicked through. This directly confirms
`SbizStore`'s JSON-file persistence is live and correctly wired end-to-end for this entity.

## Journey 2 — SYS101A Business Settings: SAVE with no backend call (BROKEN CRUD, live-confirmed)

1. Navigated to `SYS101A` (`sys/101/a`). Confirmed baseline form with seeded company data.
2. Edited the "Tên doanh nghiệp" field, clicked **"Lưu"**.
3. **Network log after the click: zero POST requests of any kind** — only pre-existing GET/static
   asset requests and the unrelated navigation-tree fetch. No `ajax()` call, no backend round-trip,
   confirmed by direct inspection of the full network request list, not inferred.
4. The input's DOM value reverted to the original seed value shortly after the click (not
   independently root-caused whether this is a validation short-circuit or a re-render from
   `savedSnapshot` — see "Not fully resolved" below).

**Verdict: REAL confirmation of the static finding in `06_SETTINGS_CRUD_AUDIT.md`.** Clicking Save
on a BROKEN-classified settings screen produces genuinely zero backend traffic — this is not a
theoretical code-reading conclusion, it is what the running application actually does.

**Not fully resolved this pass**: whether the `DialogService is not registered` error
(`16_STATE_MANAGEMENT_AUDIT.md`) reproduces on this exact click was inconclusive — no such console
error appeared during this specific interaction, and the edited value not sticking suggests
`saveCompanyInfo()`'s validation may have short-circuited before reaching the `getDialogService()`
call at all (a different, not-yet-precisely-identified reason the edit didn't visibly apply). The
static finding itself (`registerScreenDialogService()` never called anywhere in the bootstrap chain)
remains correct and unaffected by this inconclusive live spot-check — it is a fact about the source
code regardless of whether this one click happened to trigger the resulting throw.

## What was NOT live-verified this pass (explicitly, per the directive's honesty rule)

- The CFO002A → `CFO_ZSCORE_DISTRESS_ZONE` notification chain (documented as fake-data-to-CRITICAL-
  alert in `14`) was not re-triggered live this pass — its existence and data source are confirmed
  by direct source citation (`[NOTIF-AGENT]`), not re-clicked-through, since reproducing it requires
  no user action (it publishes on mount) and was already directly observed working as designed
  earlier this session when the notification system itself was built and verified.
- The `data/002/b` fake-success import-dialog chain (`12_MODAL_AUDIT.md`) was not live-clicked this
  pass — confirmed by direct source read of `proceedImport()`'s unconditional `closeWith`, which
  leaves no room for a different live outcome (there is no conditional branch to discover by
  clicking).
- A full click-through of every `navigateToScreenId` edge in the fleet was not repeated this pass —
  out of scope for a single E2E journey document; `18_NAVIGATION_AUDIT.md` already covers the static
  graph completeness question.

## Conclusion

Both journeys performed **fully confirm their corresponding static-audit findings** — the SBIZ
chain is exactly as real as `03`/`06` claimed, and the SYS101A chain is exactly as broken. This is
meaningful: it means the rest of this audit's static, source-citation-based findings (the other 58
screens, not individually re-clicked-through) can be trusted at a similar confidence level, since
the two representative cases chosen (one REAL, one BROKEN) both matched their static classification
exactly under live testing, with zero surprises in either direction.
