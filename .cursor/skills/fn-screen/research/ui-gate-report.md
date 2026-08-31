# UI gate report — FIRDE

- Date: 2026-07-25  
- Rule: **spa.html only if** `min(axes) ≥ 9` **and** live gates when shipping D3/D4  

| Module | FIRDE min | Live gate | UI port? |
|--------|----------:|-----------|----------|
| D1 Liquidity explain | 5 | n/a | **NO** |
| D2 Risk propagation | 5 | n/a | **NO** |
| D3 Policy traverser | 7 | OPEN (0 live rows) | **NO** |
| D4 Facility dual | 5 | OPEN (0 live rows) | **NO** |
| D5 KTE | 5 | n/a | **NO** |

**Verdict: zero modules cleared for spa.**  

Next human step: run [`live-field/`](./live-field/) sessions → fill aggregator → re-score.  
Agent next: deepen research / seeds only — or wait for live CSV rows.
