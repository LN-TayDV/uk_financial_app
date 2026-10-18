# FINORA — DATA DOMAIN NAVIGATION RECOVERY & DAMODARAN DATA WORKSPACE
## ACCESS MATRIX (INTERNAL EVIDENCE)

### 1. DATA ROUTES (ROUTER REGISTRY)
- DAT001A: /view/dat/001/a (Data Readiness - main entry in sidebar data)
- DAT002A: /view/dat/002/a (BCTC) — child of DAT001A in router meta? Check meta: parentScreen not shown; router shows meta makeMeta with parentScreen only for some. Let us check exact.
- DAT002A: /view/dat/002/a (BCTC) — parent: DAT001A
- DAT003A: /view/dat/003/a (Multi-period) — parent: DAT001A
- DAT004A: /view/dat/004/a (BCTC Detail) — parent: DAT001A
- DAT005A: /view/dat/005/a (Reconciliation) — parent: DAT001A
- DAT006A: /view/dat/006/a (Multi-period import) — parent: DAT001A
- DAT101A: /view/dat/101/a (Data Sources) — isMainEntry: true (sidebar)
- DAT102A: /view/dat/102/a (Data Mapping) — isMainEntry: true (sidebar)
- DAT103A: /view/dat/103/a (Stale Data) — isMainEntry: true (sidebar)
- DAT104A: /view/dat/104/a (Validation Errors) — parent: DAT006A
- DAT200A: /view/dat/200/a (FKB Metrics) — parent: DAT001A (titleKey: FKB Metrics)
- DAT201A: /view/dat/201/a (FKB Reference) — parent: DAT001A (titleKey: FKB Reference)
- DAT202A: /view/dat/202/a (FKB Formulas) — parent: DAT001A (titleKey: FKB Formulas)

### 2. DATA WORKSPACE TARGETS (DAMODARAN)
- Metrics (DAT200): MTX-* from metric_registry.json (e.g., MTX-RISK-001..006 etc) — VERIFIED
- Formulas (DAT202): from phase6_4_formula_registry.json — VERIFIED
- FKB Reference (DAT201): observational/reference data — VERIFIED in view
- Historical series/data packs: DAT006 (multi-period import), DAT004, DAT002 — PARTIAL

### 3. SIDEBAR MAIN ENTRIES (DATA SECTION)
From AppSidebar data section:
- DAT001A: Data Readiness (NAV_DAT_READINESS)
- DAT101A: Data Sources (NAV_DAT_SOURCES)
- DAT102A: Data Mapping (NAV_DAT_MAPPING)
- DAT103A: Data Stale (NAV_DAT_STALE)
(Also formulas section has FRM001A, FRM101A; note requirement mentions Metric/Formula registries — currently exposed via DAT200/202; sidebar does not list them as main entries. Need to consider consistent access.)

### 4. IMPLEMENTATION STATUS BY REQUIREMENT
- DAT101 actions (config detail, edit/add, schedule, sync history, dataset links, errors) — PARTIAL (VM has functions but mostly stubs; UI has buttons but no navigation to detail/config views)
- Data Workspace access to domain/dataset/metric/formula — PARTIAL (DAT200/201/202 exist and list Damodaran-backed data; need entry points from workspace/main)
- Parent-child relationships and back navigation — NEEDS VERIFICATION per screen
- Links from metric/formula to related items — PARTIAL in detail panels (some links/click handlers)

### 5. PROPOSED FIXES
- DAT001A: add navigation actions/links to DAT200A (Metrics), DAT201A (Reference), DAT202A (Formulas) - using navigateToChild or router. Also link to History/Import flows.
- DAT101A: wire actions - open config detail, edit/add, access schedule/sync history, navigate to dataset/data (link to DAT002/DAT001 as appropriate). Implement actual navigation instead of stubs.
- Ensure parent-child back navigation works (DAT104A has back to DAT006A; need to use goBack/navigateToChild properly).
- Add or verify i18n keys as needed for new actions.
- No new duplicate screens; reuse existing routes/components.
