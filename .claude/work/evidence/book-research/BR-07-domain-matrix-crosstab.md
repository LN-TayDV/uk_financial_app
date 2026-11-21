# BR-07 P03 — Matrix & Cross-Tab Modeling

## MM-PORT-001 Covariance Matrix
- Purpose: show pairwise covariances between assets
- Rows: asset i, Cols: asset j
- Cell: Cov(r_i,r_j) (diagonal = variance)
- Rules: symmetric Cov(i,j)=Cov(j,i); diagonal >=0; need PSD
- Evidence: Benninga Ch10 pp.251–267
- Status: DERIVED / CONTRACT_GAPS (symmetry/PSD/short sales)
- UI notes: consider heatmap only if helps explain; table is primary

## MM-PORT-002 Correlation Matrix (derived view)
- Purpose: normalized view
- Rows/Cols: assets
- Cell: correlation
- Derived from MM-PORT-001
- Status: DERIVED

## MM-WACC-001 Sensitivity Matrix (optional)
- Purpose: scenario grid (e.g., ke x kd)
- Status: NOT_VERIFIED (no strong evidence of fixed matrix structure)

## Cross-tabs
- Holdings x metrics (weights/returns/contribution)
- Scenario x component results
- Status: to be refined in P06

Notes: No evidence for fixed cross-tab schemas; only model when grounded in use cases.
