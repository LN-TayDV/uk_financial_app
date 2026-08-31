# FIRDE Quality Scorecard — Decision Graph D1–D5

- Updated: 2026-07-25 (live-field kits + D2 C1)  
- Gate: **min ≥ 9** + live gates for D3/D4 → else **no spa**  
- UI report: [`ui-gate-report.md`](./ui-gate-report.md)

## Scores

| Decision | min | mean | Live | UI |
|----------|-----|------|------|-----|
| D3 Policy→DN | **7** | 8.1 | kit ready · 0 sessions | NO |
| D4 Xin/giữ HM | **5** | 7.2 | kit ready · 0 sessions | NO |
| D2 Propagation | **5** | 6.7 | — | NO |
| D1 Explain | **5** | 6.6 | — | NO |
| D5 KTE | **5** | 6.5 | — | NO |

## Cross-graph (Demo ABC)

```
R7 (D3) → R5 (D4) → R1 (D1)
R4 (AR) → R1
R1 → R8 (D5 Trim/Defer)
```

## Queue

1. ~~Live-field kits D3/D4~~ done → **humans run sessions**  
2. ~~D2 risk propagation~~ C1 done  
3. UI — **blocked** (see ui-gate-report)  
4. After live CSV: re-score → port thin viewports only for modules min≥9  
