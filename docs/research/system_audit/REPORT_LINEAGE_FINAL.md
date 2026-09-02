# Report Lineage (FINAL)

**Status: RESEARCH — READ-ONLY, NO CODE CHANGED.** Finalizes `REPORT_DATA_LINEAGE.md` per the
review directive's §9 question list, answered directly.

| Question | Answer |
|---|---|
| Where does report data originate? | Whatever the exporting screen's own already-rendered grid/state holds at the moment of export — never a separate fetch |
| What entity supplies it? | The screen's own local `computed()`/`ref` — real for SBIZ, fake for every other module (`ANALYTICS_TRUST_MATRIX_FINAL.md`) |
| Can the report be generated from persisted real data? | Only for SBIZ today — no other module's screen state is backed by real persistence to export from |
| Does the report call analytics directly? | No — it formats whatever the screen already computed; no report re-runs a calculation |
| Does it use duplicated calculations? | No — this is the one place in the app with zero duplication risk, because there is no second calculation to duplicate |
| Does it use mock data? | Yes, for every module except SBIZ, inherited from the screen it exports |
| Can a user change input data and see the report change? | **Yes, always, immediately** — because the report literally re-reads the screen's current state at click time, it is *definitionally* in sync with whatever the screen shows, real or fake |

## Concrete lineage, one representative chain

```
CFO001A's "Xuất Excel" button
        ↓
this.dupontGridRows (screen's own computed state)
        ↓
.map() to CSV string (client-side, no new query)
        ↓
Blob download
```
No Persistence, Domain, or Analytics stage is re-entered at export time — the chain the review
directive's template implies (`Input → Persistence → Domain → Analytics → Report`) collapses to
`Screen state → Report` for every export in this app. This is architecturally clean (no duplication)
but means **the report layer has no independent existence** — it cannot be evaluated separately
from its source screen's own realness, and fixing a screen's underlying data automatically and
completely fixes its report, with zero additional report-specific engineering.

## Every break, explicitly

1. **Label break** (not a data break): CSV presented as "Xuất Excel," plain text presented as PDF —
   cosmetic, `T-018` in `FINAL_IMPLEMENTATION_ORDER.md`, independent of data realness.
2. **Realness break**: inherited entirely from the source screen — no report-specific break exists
   beyond what `ANALYTICS_TRUST_MATRIX_FINAL.md` already documents per capability.
3. **No "does the report call analytics directly" break** — this question's answer (No) is actually
   the *correct* architecture already in place; nothing to fix here.
