# Phase transition — Verification & M-003 prep

**SPA Decision Intelligence Alignment:** architecture accepted.  
**UI expansion:** FROZEN until evidence flow validated / Primary arrives.

| Gate | Status |
|------|--------|
| TruthStore v1.1 | READY |
| Decision Context (46 screens) | CONNECTED |
| Design Language | PASS |
| Test payloads Case 1–3 | READY (`test-payloads/`) |
| Verification harness | `verify-hardening.py` → `VERIFICATION-REPORT.md` |
| M-003 live | **WAITING FOR PRIMARY EVIDENCE** |

## Browser QA (data flow)

```
spa.html?truthCase=1   → No Delta
spa.html?truthCase=2   → Blocked
spa.html?truthCase=3   → Major candidate
spa.html?truthCase=demo → restore Minh họa
```

One `loadVerified` must update HOME + OBSERVE + all `.di-ctx` identically.

## Invariant

`supporting` ≠ Decision Evidence. Never promote supporting into Decision / Recommendation / Belief / Risk conclusion.
