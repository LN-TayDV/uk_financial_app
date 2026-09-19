# Report Data Lineage

**Status: RESEARCH — NO CODE CHANGED.** Supersedes/extends `13_REPORT_AUDIT.md` with an explicit
lineage-chain view per the review directive's §9.

## Do reports consume raw, derived, or analytical data?

**All three, depending on the screen — but always the exact same in-memory object the screen's own
table already renders**, never a separate query or recomputation. Traced for every export function
found in `13`:

| Report | Data Source | Query | Transformation | Analytics | Database |
|---|---|---|---|---|---|
| `CFO001A,006-011A`, `APAR001A,003A`, `CF001A,004A` "Xuất Excel" | The screen's own already-rendered grid rows (raw or derived, whichever the screen shows) | None — no separate fetch | `.map()` to CSV string, client-side | None — no recomputation, exports exactly what's on screen | None — no database round-trip at export time |
| `GOV001A` "Xuất biên bản" (labeled PDF) | Hardcoded field-list string built from screen state | None | String template, client-side | None | None |
| `DATA001A,002A,005A` "sample template" downloads | Static hardcoded string | None | None (already a finished string) | None | None |

**Conclusion**: reports do not independently recreate business logic — they have no logic to
duplicate incorrectly, because they perform no computation at all. This is architecturally the
*correct* non-duplication shape (`REPORT ↛ own copy of business rules`), but only because the report
layer does essentially nothing beyond string-formatting whatever the screen already computed. Once a
screen's underlying data becomes real (per `22_IMPLEMENTATION_PLAN.md`), its report will
automatically become real too, with zero report-specific engineering — **except** for the two label
mismatches (CSV called "Excel," txt called "PDF"), which are cosmetic/honesty fixes independent of
data realness.

## What "real reporting" would require, if ever prioritized

A genuine report engine (server-rendered PDF/real `.xlsx` via a library, versioned, re-queryable
independent of the currently-open screen's in-memory state) does not exist and was not found
anywhere in this codebase. Per `22_IMPLEMENTATION_PLAN.md` Phase J, this is correctly sequenced
last — building it before the underlying data is real would produce a professionally-formatted PDF
of fabricated numbers, which is a regression in trustworthiness, not a feature.
