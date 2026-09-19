# T-024 — Global Data & Business Connectivity Audit

**Read-only audit. No code changed in this pass — per directive: "Claude phải lập cho toàn bộ màn hình
[inventory] ... Sau đó mới sửa."**

## 0. Scope correction (verify-before-act)

The originating request cited **"790 màn hình."** Direct count from this repository:

| Source | Count |
|---|---|
| `programs.json` (registered/navigable screens) | **62** |
| `*.vm.ts` files on disk (incl. `registerOnly` dialogs) | **81** |
| `*.vm.ts` files excluding `demo/*` (dev component-catalog, not business screens) | **66** |
| Occurrences of "790" anywhere in `docs/research/**/*.md` | **0** |

No document in this repository's audit trail, business-analysis specs, or architecture docs states a
790-screen target. This audit covers the **66 real business screens** that actually exist
(`apar`, `sbiz`, `gov`, `home`, `cf`, `cfo`, `data`, `sys`, `form`, `func`, `cbm`). If "790" refers to a
roadmap document outside this repo, point me at it and I will re-scope; until then this is the
honest, evidence-based number, per this audit series' own standing rule (no inference, no assumption).

## 1. The real entity landscape (what actually exists, as of this pass)

Four independent, mutually-disconnected persistence tiers exist today. There is **no single shared
data graph** — each tier is its own silo:

| Tier | Real entities | Persisted via | Consumed by |
|---|---|---|---|
| **A — Invoice (T-020..T-023)** | `Invoice` (customerName, issueDate, dueDate, amount, currency, status) | Django `func.ws.invoice` / `InvoiceStore` (JSON-file) | `apar/001/a` (read), `apar/004/a`+`apar/004/b` (full CRUD), `data/004/a` **AR tab only** |
| **B — SbizStore** | Business, Material, Unit, Category, Supplier, Channel | Django `func.ws.sbiz` / `SbizStore` (JSON-file) | `sbiz/002/a`..`sbiz/005/a` only. Zero connection to Tier A or any non-sbiz screen. |
| **C — Formula/Econometrics engines** | Stateless compute (`FormulaCatalog`, `ModelRunRecord`, `QuantificationRecord`) | Django `func.ws.formula`, `func.ws.econometrics` | `func/001/a`, `func/002/a` fully; **15 of the 22 `cf`/`cfo` screens** call `postFormulaEvaluate` but treat the result as advisory only (see §3.2) |
| **D — Governance certify/reopen** | Period certification state | Django `func.ws.governance` + `InsightService` | `gov/001/a` only — and only the certify/reopen actions; the readiness matrix it displays is still mock |
| **E — Product (localStorage)** | Product cost inputs | Browser `localStorage` (`sbiz-products.ts`) | `sbiz/001/a`, `sbiz/009/a` — client-only, not backend, not shared with Tier B despite same module |
| **F — CBM assumptions (localStorage)** | Assumption overrides | Browser `localStorage` (`cbm-assumptions-bridge.ts`) | `cbm/001/a`, `cbm/101/a` — shared with each other via the same key, isolated from everything else |

Everything else — **Customer, Payment, Supplier (outside sbiz), Account, Transaction, Employee,
Budget, Asset, Loan** — named in the request as entities that should be shared **do not exist as
persisted entities anywhere in this codebase.** Every screen that touches these concepts (bank
accounts in `cf/101/a` vs `sys/103/a`; credit limits in `apar/101/a` vs `cfo/005/a` vs `cfo/103/a`;
TCTD lists in `cf/103/a` vs `cfo/005/a` vs `cfo/103/a`) maintains its **own independent hardcoded
mock array**, hand-kept "in sync" with sibling screens only via source comments like *"khớp CHÍNH
XÁC apar101.a.vm.ts"* — never by an actual shared read.

## 2. Per-screen inventory

Full per-screen detail (capability / reads / writes / cross-refs / mock-boundary comment) for all 66
screens was captured by 4 parallel research passes and is preserved in this session's transcript.
Condensed to the connectivity question that matters:

| Module | Screens | Real backend reads | Real backend writes | Fully mock |
|---|---:|---:|---:|---:|
| `apar` | 6 | 3 (001/a, 004/a, 004/b — Invoice) | 2 (004/a delete, 004/b save/update) | 3 (002/a, 003/a, 101/a) |
| `sbiz` | 6 | 4 (002/a–005/a — SbizStore) | 4 (same) | 0 backend-mock, but 2 (001/a, 009/a) are localStorage-only |
| `gov` | 1 | 1 (certify/reopen actions) | 1 | partial (readiness matrix itself mock) |
| `home` | 1 | 1 (notification feed + 1 formula call) | 0 | mostly (16 hardcoded consts reproducing other screens' mock formulas) |
| `cf` | 7 | 0 | 0 | 7 (2 of 7 — 102/a, 103/a — don't even carry a "Phase 0" disclosure) |
| `cfo` | 15 | 0 persisted entities (15 call `postFormulaEvaluate` but discard results outside ±0.05pp of a frozen constant) | 0 | 15 |
| `data` | 13 | 1 (004/a AR tab only) | 0 | 12 full, 1 partial |
| `sys` | 6 | 0 | 0 | 6 |
| `form` | 1 | 0 | 0 | 1 |
| `func` | 2 | 2 (formula eval, econometrics CRUD) | 1 (002/a model runs/quantifications) | 0 |
| `cbm` | 8 | 0 backend (static Excel-extracted JSON + localStorage) | 0 backend, 1 localStorage (101/a) | 8 (by design — frozen Excel migration, not yet wired) |
| **Total** | **66** | **12 screens touch a real backend for reads** | **8 screens perform a real write** | **~50 screens are pure mock, 0 real backend I/O** |

## 3. Cross-cutting failure patterns (the actual "why" behind the silo problem)

### 3.1 Parallel hardcoded constants instead of a shared source
The dominant pattern across all 66 screens is: **duplicate the number, cite the source in a
comment, never actually read from it.** Examples found directly:

- `apar/001/a`'s `CREDIT_LIMITS`, `apar/002/a`'s `CK_SOM_PERCENT`, `apar/101/a`'s `PARTNERS` — three
  independent hardcoded tables of the same 5 customers' credit terms, kept in sync by hand.
- `cfo/005/a`'s `buildDefaultTctds()` and `cfo/103/a`'s `buildDefaultTctds()` — two separately
  hardcoded 4-TCTD arrays, comment-enforced to match, never actually shared.
- `cf/101/a`'s `MOCK_ACCOUNTS` and `sys/103/a`'s `MOCK_ACCOUNT_OPTIONS` — `sys/103/a`'s own header
  states this explicitly: *"độc lập với mock của fn-cf-101 (KHÔNG chia sẻ state thật)."*
- `cfo/010/a`'s `QUARTERS` (2 quarters flagged `isThat: true` to *look* like they match
  `data002.a.vm.ts`) — hand-typed to match, not read from `data002.a.vm.ts` at runtime.
- `home/001/a` — the one screen that should function as the aggregation hub instead **reproduces**
  16 other screens' formula outputs as its own hardcoded constants (`CFO01_ROE_HIEN_TAI`,
  `GOV01_CERT_STATUS`, etc.) — its own header calls this out: *"TÁI TẠO lại đúng công thức/giá trị
  trong *.vm.ts nguồn (không bịa số khác)"* — reproduced, not fetched.

This is precisely the failure mode described in the request's second diagram
(`mockInvoices[]`/`mockArInvoices[]`/`mockDashboardInvoices[]` — many silos giving the *appearance*
of connectivity through matching numbers, none of it structurally real).

### 3.2 Real compute, fake trust — the formula-engine pattern
15 of 22 `cf`/`cfo` screens call the real `postFormulaEvaluate` backend (Tier C above), but every
call site is written to **accept the real result only if it lands within ~0.05 percentage points of
a frozen hardcoded "canonical BA" constant**, otherwise silently falls back to the mock value. This
is real backend connectivity that has been deliberately neutered to never actually change what the
user sees. It proves the wiring works (T-003 already verified this live) but does not constitute
"real data drives the screen."

### 3.3 Settings screens: 0-for-~20
Every settings-style screen (`apar/101/a`, `cf/101–103/a`, `cfo/101–104/a`, `sys/101–106/a`,
`form/101/a`, `data/101–103/a`) saves to a **local in-memory `ref` only**, each with its own explicit
`// TODO BE:` comment. None persist. This means even where two screens' mock data is *supposed* to
match a setting (e.g., `apar/001/a`'s `CANH_BAO_DAT_PHAN_TRAM` vs `apar/101/a`'s configurable
threshold), there is no live settings source for either to read from — both are independently frozen.

### 3.4 Two screens with no mock-boundary disclosure at all
`cf/102/a` and `cf/103/a` are the only 2 of 66 screens whose own file carries no "Phase 0 — chưa có
BE" / "TODO BE" admission anywhere. Their mock data is not flagged as mock in the source at all —
worth fixing for consistency with every sibling screen, independent of the larger connectivity work.

### 3.5 Dead cross-screen references
`cfo/006/a`'s `goToCapitalStructure()` and `cfo/007/a`'s `goToTsHub()` are no-op stubs blocked on a
condition ("module chưa bootstrap") that is now false — `cfo/004/a` and `home/001/a` both already
exist. These are stale TODOs, not architectural gaps, but they are exactly the kind of "screen 247
doesn't render" bug the request explicitly says is the *wrong* question to be asking — the *right*
finding is "this edge claims a dependency that could now be wired and isn't."

## 4. The propagation question, answered honestly

> "Nếu tạo/sửa/xóa một dữ liệu nghiệp vụ thật ở màn hình A, mọi màn hình B/C/D có liên quan phải
> phản ánh thay đổi đó theo đúng business rule."

Tested against every entity that exists in this codebase today:

- **Invoice (Tier A)**: **Holds, but only for 2 of the ≥9 screens that conceptually relate to AR.**
  Verified live in T-021/T-022/T-023: create in `apar/004/a` → correctly appears in `apar/001/a`
  (aging) and `data/004/a` (AR tab) → delete → both correctly clear, and the severely-overdue alert
  correctly resolves. It does **not** propagate to `cf/002/a` (cash forecast — still fully mock
  `BASE_THU`), `home/001/a` (still hardcoded `CF02_SO_DU_CUOI_KY` etc.), `cfo/001-011/a` (no AR
  linkage at all), or any Working Capital/Financial Statement screen — exactly the chain the request
  diagrams (`Invoice → Cash Forecast → Working Capital → Financial Statements`) does not exist past
  its second node.
- **SbizStore entities (Tier B)**: Holds within its own 4 screens (`sbiz/002-005/a`), verified during
  this session's earlier work. Zero connection to any screen outside the `sbiz/*` module — a Product
  created in `sbiz/001/a` (localStorage) is invisible to `sbiz/004/a`'s Material master (SbizStore)
  despite both conceptually being "product-adjacent" data.
- **Every other named entity** (Customer, Payment, Supplier, Account, Transaction, Employee, Budget,
  Asset, Loan): **the question is moot — there is nothing to propagate, because no real entity exists
  to mutate in the first place.** A "Customer" in `apar/001/a` and a "Customer" in `cf/101/a` and a
  "Customer" in `sys/103/a` are three unrelated hardcoded strings today, matching the request's own
  "Customer ở CRM / Customer ở AR / Customer ở Sales / Customer ở Dashboard là bốn object độc lập"
  warning exactly.

## 5. Verdict against the 4-layer framework

| Layer | Status |
|---|---|
| **1 — Real data** | ~50 of 66 screens still 100% local mock with zero backend I/O. 12 read real data, 8 write real data — all concentrated in Invoice/Sbiz/Formula/Econometrics/Governance, none elsewhere. |
| **2 — Shared entities** | Fails everywhere except within Tier A (4 screens) and Tier B (4 screens). No cross-tier sharing exists at all. |
| **3 — Cross-screen propagation** | Proven to work end-to-end exactly once (Invoice, T-020→T-023) — the one real vertical slice in the entire application. Every other conceptual entity has no propagation because it has no shared source to propagate from. |
| **4 — End-to-end business flow** | The AR flow the request diagrams (Customer→Invoice→AR Aging→Alert→Collection→Payment→Reconciliation→Customer Balance→Financial Reports) is real only through step 4 (Alert). Collection, Payment, Reconciliation, and Financial Reports have no backing entity at all. |

## 6. What this means for next steps (not started — audit only, per directive)

The honest scope of "make 66 screens into one connected system" is **not** a fix-it pass over 66
screens — it's building out Tiers analogous to Invoice (real entity + store + API + capture UI +
consuming screens + propagation) for each of: **Customer, Payment, and at minimum the AR chain's
remaining links (Collection, Cash Forecast wiring, Financial Statement wiring)** before the same can
even be attempted for Payables, Payroll, Assets, Loans, or the CFO/CBM analytics that currently float
on frozen constants. This is a multi-slice roadmap on the same scale as T-020–T-023, repeated per
entity — not a single task.

Given the acceptance criterion in §4 already has exactly one working example, the highest-leverage
next slice (mirroring how T-020→T-023 was sequenced) is: **Customer as a real entity**, since Invoice
already has a bare `customerName` string begging to become a real FK, and `apar/001/a`'s
`CREDIT_LIMITS` / `apar/101/a`'s `PARTNERS` / `cf/103/a`'s `MOCK_COUNTERPARTIES` are the 3 most
duplicated silos this audit found — collapsing them into one real Customer entity would be the
second proof point (after Invoice) that this architecture generalizes, and would let the
credit-limit alert (T-023's acknowledged permanent limitation) finally become genuinely real.

I'm not starting that build — flagging it as the recommended next gate for you to confirm or
redirect, per this audit's own mandate to report before fixing.
