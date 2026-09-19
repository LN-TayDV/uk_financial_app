# 17 — Fake Data Forensics

**Status: RESEARCH — NO CODE CHANGED.** Source: a background research agent's repo-wide grep
(`mock|dummy|fake|fixture|placeholder|seed|Math.random|faker`, case-insensitive) across every
production `.vm.ts`/`.vue` file (excluding `*.test.ts` and the `demo/` module, which is explicitly
dev-catalog, not production), cross-checked against each screen's own `index.vue` for a UI-visible
disclosure label, 2026-09-02 (`[NOTIF-AGENT]` §4). Classification per the directive's own §21
scheme, collapsed to the two categories that matter for a production honesty audit: **(a) labeled**
(a real provenance tag or on-screen "minh hoạ"/mock disclosure exists) vs. **(b) unlabeled**
(presented as if real, no disclosure, no path to becoming real user data).

## Category (a) — labeled, honest

- **`sbiz/001-005/a`** — genuine `SEED_DEMO` → `USER_OBSERVED` provenance, shown to the user via a
  grid column formatter (e.g. `sbiz001.a.vm.ts:91`), backed by a real Python service
  (`func/app/sbiz/sbiz_app_service.py`). This is the pattern every other mock in this app should be
  measured against.
- **`gov/001/a`**'s `GOV_READINESS_MATRIX_MOCK` notification (see `14_ALERT_NOTIFICATION_AUDIT.md`).
- **`cfo/010/a`** (+ `index.vue:71-75`) and **`apar/003/a/index.vue:54`** — per-row "Thật"/"Minh hoạ"
  grid column.
- **`cf/003/a/index.vue:66`** — banner text: *"2 nguồn mock độc lập, chỉ mang tính demo."*
- **`cfo/003/a/index.vue:422,509,562`**, **`cfo/004/a/index.vue:224`** — inline "(minh hoạ)" labels
  next to specific derived values (Monte Carlo, Max APV).
- **13 screens using `formulaProvenanceNote()`** (`view/_shared/provenance-note.ts:13-19`) —
  `home/001`, `cfo/001,002,003,004,005,006,007,008,009,101`, `apar/001,002` — a help-tooltip
  disclosure covering the specific Formula-Evaluate-backed value it sits beside. **Important
  scope limit, confirmed this pass**: this tooltip covers only that one value — it does **not**
  cover other mock data elsewhere on the same screen (e.g. `cfo/002/a` has this tooltip on its
  Merton PD (#261) value, but its Z-Score/covenant mock data feeding the CRITICAL notifications in
  `14_ALERT_NOTIFICATION_AUDIT.md` has no such disclosure anywhere).

## Category (b) — unlabeled, presented as real (the list that matters)

Verified: no mock/minh-hoạ/demo disclosure exists anywhere in each screen's own `index.vue` template
(checked via a targeted grep, not just absence from the category-(a) list above).

| Screen | File:line | What it fakes | Severity of the gap |
|---|---|---|---|
| `apar/001/a` | `apar001.a.vm.ts:5,64,149-163` | AR aging/customer credit-limit table | **High** — feeds a CRITICAL global notification, see `14` |
| `apar/001/a` | `apar001.a.vm.ts:165-170` | 24-month DSO trend series | Medium |
| `apar/002/a` | `apar002.a.vm.ts:5,183` | AP/DPO 24-month series | Medium |
| `cfo/002/a` | `cfo002.a.vm.ts:67-96,110,113,149` | 12Q Z″-Score/Merton series + DSCR headroom | **High** — feeds 2 CRITICAL global notifications, see `14` |
| `cfo/101/a` | `cfo101.a.vm.ts:5,10,50,77` | WACC/CAPM inputs, `isCertified=true` (fake "already certified" state) | Medium |
| `cfo/005/a` | `cfo005.a.vm.ts:14` | Credit-institution ("TCTD") dataset, duplicated with `cfo103` | Low-medium |
| `cfo/001/a` | `cfo001.a.vm.ts:329` | Dividend retention ratio | Low |
| `cfo/006/a` | `cfo006.a.vm.ts:42,45,48,49,51,53,54` | M&A target valuation inputs (share price, LNST, leverage) | Medium |
| `cfo/007/a` | `cfo007.a.vm.ts:12,13,41,58` | 8-metric benchmark panel | Medium |
| `cfo/008/a` | `cfo008.a.vm.ts:43` | Financial-statement params tuned so SGR≈EFN=0 | Low |
| `cfo/009/a` | `cfo009.a.vm.ts:37,39` | Charter capital, market share price | Low |
| `cfo/011/a` | `cfo011.a.vm.ts:5` | Entire CapTable/fundraising-history module | Medium (but classified `LEGITIMATE_SNAPSHOT` per `CBM_SCREEN_ARCHITECTURE_AUDIT.md` — an intentionally-immutable historical record, not a live-data gap) |
| `cf/001/a` | `cf001.a.vm.ts:6,43-60,135` | Bank account, transactions, 4-week cash series | Medium |
| `cf/002/a` | `cf002.a.vm.ts:47,61-63,65,94,118` | 13-week forecast base numbers, CFaR 95% | **High** — feeds a CRITICAL global notification, see `14` |
| `cf/004/a` | `cf004.a.vm.ts:6,7,46,50,51,166` | FX/TCTD data, FX reference rate `25_000` (`cf-money-display.ts:9`) | Medium |
| `data/001/a` | `data001.a.vm.ts:5,150` | Company-wide readiness matrix | Medium — this is the screen most conceptually "about" data quality, itself mock |
| `data/002/a` | `data002.a.vm.ts:5,16,420,439` | Core BCTC statements; import/publish flows are mocked | Medium |
| `data/003/a` | `data003.a.vm.ts:5,10,260,262` | Bank-reconciliation vs BCTC discrepancy + threshold | Medium |
| `data/004/a` | `data004.a.vm.ts:5,10` | AR/AP aging-bucket data | Medium |
| `data/005/a` | `data005.a.vm.ts:5,6,39` | Loan repayment schedule | Low-medium |
| `sys/101-105/a` | see `01`/`02` | Company settings, tax rate, bank list, permissions, period spine | Low (settings, user-editable) |
| `apar/101/a` | (config consumer of `apar001`'s mock chain) | Credit-limit thresholds feeding a CRITICAL alert | **High** by association |
| `form/101/a` | `form101.a.vm.ts:5` | Entire form-module domain data | Low |

Lower-severity settings-CRUD-only hits (user-editable local lists, not presented financial facts):
`data/006/a`, `data/101/a`, `data/102/a`, `data/103/a`, `cf/101/a`.

## Cross-reference: this list vs. the 2026-09-01 fleet audit's MOCK/MIXED tally

`PRODUCT_FLEET_INVENTORY.md`'s status tally (2 HEALTHY / 17 NEEDS_FIX / 15 MOCK / 13 UNWIRED, 47
screens) already captured most of this category-(b) list under its NEEDS_FIX/MOCK labels — this
document adds the exact file:line per screen and, critically, **the fact that 4 of these entries now
feed a CRITICAL-severity global notification** (not known at the time of the 2026-09-01 pass, since
the notification system didn't exist yet). That escalation — mock data silently becoming a
CRITICAL user-facing alert — is this document's one genuinely new finding beyond confirming the
prior tally still holds.

## `Math.random()` / `faker` usage

Confirmed: **zero real runtime `Math.random()`/`faker` calls generating fake numbers found in
production screens.** One grep hit in `gov/001/a/gov001.a.vm.ts` was flagged but not confirmed to be
a live call vs. a comment/string match — marked **NOT FULLY VERIFIED**, follow-up needed before
treating this as fully clean.
