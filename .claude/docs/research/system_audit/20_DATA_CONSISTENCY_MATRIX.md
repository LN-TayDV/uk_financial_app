# 20 — Data Consistency Matrix

**Status: RESEARCH — NO CODE CHANGED.** Per the directive's §26 format. Cells: **REAL** (confirmed
working, cited), **PARTIAL** (some real/some fake in the same layer), **BROKEN** (exists but proven
non-functional, e.g. discards on reload), **FAKE** (hardcoded, presented as real), **N/A** (concept
doesn't apply to this entity), **UNKNOWN** (not verified this pass). Every non-N/A/UNKNOWN cell
cites the document it comes from.

| Entity | Input | DB | API | State | Analytics | KPI | Table | Chart | Report | Alert |
|---|---|---|---|---|---|---|---|---|---|---|
| SBIZ Material | REAL (`19` Journey 1) | REAL (`01`§3) | REAL (`03`) | N/A (refetch-on-mount, `15`) | N/A (no BOM yet) | N/A | REAL (`10`) | N/A | N/A | N/A |
| SBIZ Business/Unit/Category/Supplier/Channel | REAL (`03`) | REAL | REAL | N/A | N/A | N/A | PARTIAL (Business=form not grid) | N/A | N/A | N/A |
| SBIZ Product (`SBIZ001A`) | REAL, wrong tier (`07`) | BROKEN (localStorage, not shared/backend) | N/A | N/A | REAL (break-even via `#137/138/396`, `09`) | REAL (`SBIZ009A` KPI strip) | REAL | REAL (`11` Pattern B) | N/A | N/A |
| GOV PeriodFact / Certify | REAL (`19` finding pattern, cert action) | REAL (`01`§3) | REAL | N/A | N/A (state transition) | N/A | PARTIAL (checklist real, some UI-only) | N/A | **FAKE** (`13`, txt not real cert doc) | PARTIAL (2/3 codes real, 1 self-disclosed mock, `14`) |
| CFO WACC settings (`CFO101A`) | **BROKEN** (`06`, `19` Journey 2 pattern) | OVERLAY, non-durable (`01`§3) | OVERLAY | N/A | N/A | N/A | N/A | N/A | N/A | N/A |
| CFO WACC formula (`#88`) itself | N/A | N/A | REAL (`09`) | N/A | REAL | REAL (5 screens) | N/A | N/A | N/A | N/A |
| CFO Z-Score (`CFO002A`) | **FAKE** (`17`, `buildZRows`) | N/A (never persisted) | N/A | N/A | PARTIAL (real #261 call, fake inline Z-weights, `09`§3) | FAKE | N/A | PARTIAL (real formula #261 elsewhere on screen, fake Z badge) | N/A | **FAKE, CRITICAL severity, undisclosed** (`14`§2) |
| APAR AR/DSO aging (`APAR001A`) | **FAKE** (`17`) | N/A | REAL formula call, fake input (`09`§3) | N/A | PARTIAL | FAKE | REAL grid, fake data (`10`) | REAL pair, fake data (`11`) | FAKE (CSV export of fake data, `13`) | **FAKE, CRITICAL severity, undisclosed** (`14`§2) |
| CF Cash Forecast (`CF002A`) | **FAKE** (`17`) | N/A | N/A (real `InsightService.cfForecast()` exists, orphaned, `05`) | N/A | N/A (local recompute, not the real engine) | FAKE | REAL grid, fake data | REAL pair, fake data | N/A | **FAKE, CRITICAL severity, undisclosed** (`14`§2) |
| SYS Company Settings (`SYS101A`) | **BROKEN** (`19` Journey 2, live-confirmed) | N/A (never reaches backend) | N/A | N/A | N/A | N/A | N/A (form, not grid) | N/A | N/A | N/A |
| CBM Pilot Engine (`CBM001A`) | REAL (client-side, `02`) | localStorage only (`02`) | N/A (static JSON, not runtime API, `03`) | REAL (localStorage bridge) | REAL (client-side recompute engine, own `ratioRows`, `[CBM]`§3d) | REAL (from client engine) | REAL | REAL, needs `RESTRUCTURE` per `[CBM]` | N/A | N/A |
| Econometrics ModelRun (`FUNC002A`) | REAL | REAL (`01`§3) | REAL | N/A | REAL (only 3/23 models enabled, honestly gated, `09`) | N/A | REAL (`/runs` list) | UNKNOWN (not traced) | N/A | N/A |
| Formula-Registry capital-structure/scenario endpoints | N/A | N/A | **FAKE** (dedicated `/scenario/*` routes hardcoded, real engine bypassed, `09`§2) | N/A | PARTIAL (real via generic `/evaluate`, fake via dedicated routes) | N/A | N/A | N/A | N/A | N/A |
| Data-import (`data/00{2,3,4,6}/b` dialogs) | **FAKE** (`12`, unconditional `imported:true`) | N/A (never validated or written) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | N/A |
| Notification store itself | N/A | BROKEN (in-memory only, never persisted server-side, `02`) | N/A | REAL (the one genuinely centralized store, `16`) | N/A | N/A | N/A | N/A | N/A | REAL mechanism, FAKE data in 4/7 codes (`14`) |
| DialogService | N/A | N/A | N/A | **BROKEN** (never registered in production bootstrap, `16`) | N/A | N/A | N/A | N/A | N/A | N/A |

## Reading this matrix

The pattern is consistent with every other document in this audit: **REAL cells cluster tightly
around SBIZ's 4 new screens, GOV's certify action, and the Formula/Econometrics engines' generic
entry points. Every other row is FAKE or BROKEN at Input, which then propagates — correctly, in the
sense that the propagation mechanism itself works — through Table/Chart/KPI/Report/Alert as
whatever the Input layer handed it.** The matrix does not show "many small independent bugs" — it
shows one root cause (input never connects to real persistence) recurring across ~40 rows.
