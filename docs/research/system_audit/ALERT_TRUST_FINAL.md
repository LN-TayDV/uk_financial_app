# Alert Trust Model (FINAL)

**Status: RESEARCH — READ-ONLY, NO CODE CHANGED.** Third and final re-verification of the P0 alert
finding, per the review directive's §10. Re-read `gov001.a.vm.ts`, `cfo002.a.vm.ts`, `cf002.a.vm.ts`,
`apar001.a.vm.ts` directly this pass — findings unchanged, now given the directive's exact required
classification (REAL / MOCK / MIXED / UNSAFE-MISLEADING) and an explicit CONNECT/REMOVE/DEMO-DISCLOSURE
disposition per alert.

| Alert | Source data → Calculation → Threshold → Alert object → Store → UI | Classification | Disposition |
|---|---|---|---|
| `GOV_READINESS_MATRIX_MOCK` | Hardcoded → N/A → N/A → published unconditionally on mount → real store → INFO card, message self-discloses mock status | **MOCK, but disclosed** | **DEMO/SIMULATION WITH EXPLICIT DISCLOSURE** — already correct, no change needed |
| `GOV_REAL_STATUS_FETCH_FAILED` | Real `fetchRealPeriods()` → error branch → N/A → real store → ERROR card | **REAL** | No change |
| `GOV_PERIOD_NO_REAL_DATA` | Real `fetchRealPeriods()` → absence check → N/A → real store → WARNING card | **REAL** | No change |
| `CFO_ZSCORE_DISTRESS_ZONE` | Hardcoded `buildZRows()` → inline arithmetic (not catalog `#256/257`) → inline threshold → published CRITICAL/WARNING, **no disclosure** → real store → renders identically to a real alert | **UNSAFE / MISLEADING** | **CONNECT TO REAL DATA** (blocked on Transaction Capture, `SYSTEM_DATA_BACKBONE_FINAL.md`) — until then, **downgrade to DEMO/SIMULATION WITH EXPLICIT DISCLOSURE** (T-001) |
| `CFO_COVENANT_HEADROOM_NARROW` | Hardcoded `dscrHienTai=1.42` → inline → inline threshold → published CRITICAL/WARNING, **no disclosure** | **UNSAFE / MISLEADING** | Same disposition as above |
| `CF_LIQUIDITY_THRESHOLD_BREACH` | Hardcoded `BASE_THU`/`BASE_CHI` → local recompute (not a cataloged algorithm) → inline threshold → published CRITICAL/WARNING, **no disclosure** | **UNSAFE / MISLEADING** | Same disposition |
| `AR_CREDIT_LIMIT_NEAR_THRESHOLD` | Hardcoded `AR_INVOICES`/`CREDIT_LIMITS` → threshold compare → published CRITICAL/WARNING, **no disclosure** | **UNSAFE / MISLEADING** | Same disposition |

## Explicit rule, restated as the final word on this topic

**No fabricated financial alert may be presented at the same visual severity as a real one, ever,
under any circumstance, regardless of implementation-plan phase timing.** The 4 UNSAFE/MISLEADING
alerts above must be downgraded to INFO-with-disclosure **immediately** (T-001), independent of and
prior to any other phase in `FINAL_IMPLEMENTATION_ORDER.md` — this is the one task in the entire
plan with zero dependencies, zero risk, and P0 urgency, and it should not wait for Transaction
Capture (which is the *real* fix, but is a large, multi-week-scale task) to land.

## Why "REMOVE" was considered and rejected for the 4 UNSAFE alerts

The directive offers REMOVE as an option. Rejected here because: (a) the underlying business
question each alert asks (is this customer over their credit limit? is this covenant close to
breach? is cash about to run low? is this company financially distressed?) is real and valuable —
removing the alert entirely would delete a legitimate future capability, not just a bug; (b) a
disclosed DEMO/SIMULATION alert still has value (shows the *shape* of the alerting system working,
useful for stakeholder review of the target UX) as long as it cannot be mistaken for a real one.
REMOVE would be the right call only if there were no realistic path to making the underlying data
real — that's not the case here (Transaction Capture is a known, scoped, IMPLEMENT-classified task).
