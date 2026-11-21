# DOMAIN OWNERSHIP MATRIX (Living)

> Preserve established ownership. Any change requires explicit business justification and evidence.

| domain | owns (capabilities/data/responsibilities) | must_not_own / boundaries | dependencies (upstream/downstream) | established_constraints | evidence/status |
|---|---|---|---|---|---|
| TSX | Multi-period Financial Analysis (owner) | Must not be reassigned to DAT by default | DAT (data/provenance inputs), FRM/CAS/CFN analytics feeds as applicable | Explicit mission constraint: TSX owns Multi-period Financial Analysis | CONFIRMED_CONSTRAINT |
| DAT | Data governance and data sources within established scope | Not owner of all analytical functions by default; not owner of TSX multi-period analysis | Feeds TSX/ANL/CFN/CAS etc. | Mission constraint | CONFIRMED_CONSTRAINT |
| CAS | Cash metrics definitions (per prior decision D-01 context) | ACC views consume; ownership boundary to keep | ACC/APA/TSX/CFN | D-01 noted in STATUS artifacts | BASELINE_TO_VERIFY |
| FRM | Formula/model configuration ownership (per prior decision D-04 context) | CFN references FRM catalog | CFN/ANL/TSX/CAS | D-04 noted | BASELINE_TO_VERIFY |
| ORD | Trade-order intent/domain (design) distinct from runtime org FinancialOrder | Not wired to ffr.ws.order org semantics (Option A) | SEC/PFL/ACC | M-01 resolved Option A | BASELINE_TO_VERIFY |
| HOM | Cross-domain decision hub/navigation | Must not redefine domain-owned metrics | All domains (links/aggregates) | D-06/HOM boundary intent | BASELINE_TO_VERIFY |
| (others) | Pending detailed mapping | Pending | Pending | Pending | INIT |
