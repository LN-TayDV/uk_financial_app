# Live results aggregator

Fill after ≥3 sessions per decision.

## D3 cohort

| Metric | Bar | Actual | Pass? |
|--------|-----|--------|-------|
| % Δ assumption easy→conditional/none | ≥60% | _ | _ |
| Median time-to-patch | ≤180s | _ | _ |
| Median trust | ≥4 | _ | _ |
| False ease count | 0 | _ | _ |

**D3 LIVE GATE:** all Pass? ☐  

## D4 cohort

| Metric | Bar | Actual | Pass? |
|--------|-----|--------|-------|
| CBTD trap score (4/4) rate | ≥75% | _ | _ |
| CFO leaves easy | ≥75% | _ | _ |
| False ease | 0 | _ | _ |

**D4 LIVE GATE:** all Pass? ☐  

## UI permission

```
UI_PORT = (D3 LIVE GATE ∨ not shipping D3) 
       ∧ (D4 LIVE GATE ∨ not shipping D4)
       ∧ (FIRDE min(axes) ≥ 9 for that module)
```

Current: LIVE gates **OPEN (no rows)** · FIRDE min **&lt;9** → **NO spa**.
