# 06 — Settings / Configuration / Master Data / CRUD Audit

**Status: RESEARCH — NO CODE CHANGED.** Source: the tables/charts/modals research agent's direct
trace of every settings/CRUD screen's save/delete function, 2026-09-02 (`[CRUD-AGENT]`), cross-
referenced against `01_SYSTEM_ARCHITECTURE_CURRENT.md` §3's persistence-tier taxonomy.

## The one-sentence finding

**Every settings/CRUD screen in this app except SBIZ002A-005A and GOV001A's certify action shows a
real-looking "Đã lưu ..." success toast after a save that never leaves the browser tab** — the data
is mutated into an in-memory `reactive`/`ref` array and discarded on page reload, with no `ajax()`
call anywhere in the file. This is the directive's own named `BROKEN CRUD` pattern (§6: "setting
được UI chỉnh nhưng không persist"), occurring systemically, not as an isolated bug, and the
codebase's own authors already know it — nearly every one of these functions sits directly beneath
a `// TODO BE: gọi API ... thật khi có backend` comment.

## Full CRUD trace table

UI → Validation → State → Persistence → Consumers, per screen. "REAL" = confirmed `ajax()` call in
the save path. "BROKEN" = mutates local state only, discarded on reload, success toast shown anyway.
"OVERLAY" = the `fixtures.py` in-process overlay tier (§3 of doc `01`) — survives until the Django
process restarts, then reverts; a real HTTP round-trip happens but the write isn't durable.

| Screen | Save function | Validation | Persistence | Consumers | Classification |
|---|---|---|---|---|---|
| `SBIZ002A` | `saveBusiness()` | Required-field check in VM | Real `ajax()` → `SbizStore` JSON file | `SBIZ002A` on reload | **REAL** |
| `SBIZ003A` | `saveUnit()`/`saveCategory()` | Grid onChange, positive-factor check | Real `ajax()` → `SbizStore` JSON file | `SBIZ003A`, `SBIZ004A`'s unit-code text field (not FK) | **REAL** |
| `SBIZ004A` | `saveMaterial()` | Grid onChange | Real `ajax()` → `SbizStore` JSON file | `SBIZ004A` | **REAL** |
| `SBIZ005A` | `saveSupplier()`/`saveChannel()` | Grid onChange | Real `ajax()` → `SbizStore` JSON file | `SBIZ005A` | **REAL** |
| `SBIZ001A` | `editField()`/`addProduct()` | `Number.isFinite` on numeric edits only, no required-field/uniqueness check (`[FLEET-era finding, still true]`) | `saveProducts()` → `localStorage.setItem` | `SBIZ001A`, `SBIZ009A` | **Real persistence, wrong tier** — durable across reloads but browser-local, not shared/backend, not durable across devices |
| `GOV001A` certify | `certifySingle()`/`runBulkCertify()` | Real backend response branching | Real `ajax()` → `governanceApi.postCertify` → `InsightService` | `GOV001A`, downstream period-lock consumers | **REAL** — the one confirmed real Create-with-effect action outside SBIZ |
| `SYS101A` | `saveCompanyInfo()` | Form required-field | `this.savedSnapshot = {...form}` (in-memory) | None found reading `savedSnapshot` elsewhere | **BROKEN** — `sys101.a.vm.ts:100`: `// TODO BE: gọi API PUT /settings/sys/company thật` |
| `SYS102A` | `saveTaxModel()` | none traced | In-memory | None | **BROKEN** |
| `SYS103A` | `saveBankDefault()` | none traced | In-memory | `CF001A` conceptually (per `[FLEET]`'s "feeds CF-001" framing) but **zero real read confirmed** | **BROKEN** — `sys103.a.vm.ts:59` TODO |
| `SYS104A` | `savePermissionMatrix()` | none traced | In-memory | None | **BROKEN** — `sys104.a.vm.ts:107` TODO |
| `SYS105A` | `saveCurrentPeriod()` | none traced | In-memory | None | **BROKEN** — `sys105.a.vm.ts:94` TODO |
| `SYS106A` | `saveLocale()` | none traced | In-memory | None | **BROKEN** — `sys106.a.vm.ts:51` TODO |
| `DATA101A` | `saveChannel()`/`deleteChannel()` | none traced | In-memory push/splice/filter | None | **BROKEN** |
| `DATA102A` | `saveMapping()` | none traced | In-memory | None | **BROKEN** — `data102.a.vm.ts:271` TODO |
| `DATA103A` | `saveThresholds()` | none traced | In-memory | None (should feed alert thresholds per its own purpose — an `ORPHAN SETTING`, §6 of the directive, since no alert-rule engine reads it) | **BROKEN** — `data103.a.vm.ts:65` TODO |
| `APAR101A` | `savePartner()` | Confirmed the config source for `AR_CREDIT_LIMIT_NEAR_THRESHOLD`'s threshold, but `apar001.a.vm.ts`'s own `CREDIT_LIMITS` is a **separate hardcoded constant**, not read from `APAR101A`'s saved state — the two are not actually wired together despite the conceptual relationship | none traced | In-memory | Conceptually `APAR001A`, actually none | **BROKEN + DISCONNECTED_CONFIGURATION** — this is the directive's exact named failure mode (§6: "setting được lưu nhưng analytics không sử dụng") |
| `CF101A` | `saveAccount()`/`deleteAccount()` | Confirm dialog on delete | In-memory | Conceptually `CF001A`, not actually wired (`CF001A`'s `MOCK_ACCOUNTS` is separate) | **BROKEN + DISCONNECTED_CONFIGURATION** |
| `CF102A` | `saveScenario()`/`deleteScenario()` | Confirm on delete | In-memory | Conceptually `CF002A`, not actually wired | **BROKEN + DISCONNECTED_CONFIGURATION** |
| `CF103A` | `saveCounterparty()`/`saveBienDo()` | Confirm on delete | In-memory | Conceptually `CF004A`, not actually wired | **BROKEN + DISCONNECTED_CONFIGURATION** |
| `CFO101A` | `save()` (WACC/CAPM params) | none traced | In-memory | Conceptually `CFO001,003,004,006A` (all call `#88`), not actually re-reading this screen's saved overlay per-request (the fixtures overlay tier means a `GET` after a `PUT` in the SAME process session would see the new value — durability is the gap, not same-session wiring) | **OVERLAY** (not BROKEN in the same-session sense, but non-durable) |
| `CFO102A` | `saveCovenant()`/`deleteCovenant()` | none traced | In-memory | Conceptually `CFO002A` | **BROKEN** — `cfo102.a.vm.ts:145` TODO, own `MOCK_COVENANTS` never actually read by `CFO002A` (which has its own separate hardcoded `dscrHienTai`) |
| `CFO103A` | `save()`/`deleteTctd()` | none traced | In-memory | Conceptually `CFO005A` | **BROKEN** — `cfo103.a.vm.ts:144` TODO |
| `CFO104A` | `save()` (concentration thresholds) | none traced | In-memory | Conceptually `CFO006A` | **BROKEN** — `cfo104.a.vm.ts:74` TODO |
| `FORM101A` | `saveVariable()`/`deleteVariable()` | Confirm on delete | In-memory push/splice/filter | None | **BROKEN** — `form101.a.vm.ts:33` TODO |
| `data/002,003,004,006/b` (4 import dialogs) | `proceedImport()` | **None at all** | `closeWith({imported:true})` unconditional | Parent screen's `importFile()`, which itself is mock (`data002.a.vm.ts:420-430`, toast literally contains "(mô phỏng)") | **BROKEN, most severe case** — no validation, no persistence, success is unconditional and hardcoded |

## Setting → Consumer chain: the directive's 3-way classification, applied

Per the directive's §6 framework ("SETTING → WHO READS IT? → WHAT DOES IT CHANGE?"):

- **ORPHAN SETTING** (exists, zero consumer): `SYS101-106A`, `DATA101-103A`, `FORM101A` — none of
  their saved values (even the in-memory version, let alone a persisted one) are read by any other
  screen. `DATA103A`'s staleness/variance thresholds are the most consequential instance — a
  settings screen that exists specifically to configure alert behavior, with no alert-rule engine
  anywhere in the codebase reading it.
- **BROKEN CRUD** (UI edits, doesn't persist): all 18 screens marked BROKEN above.
- **DISCONNECTED CONFIGURATION** (persisted somewhere, analytics doesn't use it): `APAR101A`,
  `CF101-103A`, `CFO102-104A` — each has an obvious, named, intended consumer screen (confirmed by
  matching variable names/comments — e.g. `CF101A`'s accounts vs `CF001A`'s `MOCK_ACCOUNTS`) that
  independently maintains its own separate hardcoded copy instead of reading the settings screen's
  state, real or not.

**None of the settings screens in this app currently complete the directive's required chain**
(`UI → CRUD → Validation → State → Persistence → Database → Consumers`) — every one breaks at
Persistence (BROKEN) or at Consumers (DISCONNECTED_CONFIGURATION), and the two failure modes
frequently compound (a BROKEN screen whose config, even if it did persist, still wouldn't be read).

## The 2 real exceptions, and why they work

`SBIZ002A-005A` and `GOV001A`'s certify action are the only screens in this audit that complete the
full chain. Both share the same structural trait: **the save function's own code path includes a
network call whose response is awaited and branched on** before any success state is shown — not a
special framework feature, just the presence of an actual `ajax()` call where the other 20+ screens
have none. This is the concrete, minimal fix pattern for every BROKEN screen above: replace the
in-memory mutation with a call to a real backend endpoint (which, per `01`'s persistence-tier
analysis, would need to be added for most of these — SysSettings/CFO-settings already have a
`fixtures.py`-backed GET/PUT pair, just not a durable one; the rest have no backend endpoint at all
yet).
