# 06 — Tables

## TABLE-FIRST-001 (P0)
If job = find/compare/verify/audit/export/correct rows → **table is L1**, not decorative chart  

## TABLE-002 (P1)
Structure: header → context → filters → toolbar → table → paging/summary  

## TABLE-003 (P0)
Business lists = `nts-t-grid` + `createTGridOptions` (R-comp-03); no raw `<table>` unless ADR-FE-07  

## TABLE-004 (P0)
**MUST NOT** nest page + card + table + modal scroll traps (AP-FUI-018)  

## TABLE-005 (P1) — MODIFIED vs blind 100%
Primary table gets **adequate workspace** when dataset/columns need it (`10` fill-width page family).  
**MUST NOT** stretch 3–5 short columns across huge empty cells (SPACE-008/011).  
Height follows content or real large-data workspace — not fixed giant empty body.

## TABLE-006 (P0)
Master-detail: no giant empty detail panel — light empty state with next action (SPACE-011)  
