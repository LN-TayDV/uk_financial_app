# 01 — Layout

## PURPOSE-001 (P0)
**WHEN** designing any screen  
**MUST** state purpose in one sentence (“Để …”) before layout  
**MUST** equal the single primary job (SIMP-001)  
**MUST NOT** start from card/dashboard/column template  
**VALIDATION** purpose present; fails FINAL-SIMP-TEST #1 → STOP  

## LAYOUT-DECISION-003 (P0)
**WHEN** choosing primary visual region  
**MUST** match primary decision or task (table-first if task = find/verify rows; KPI/trend if task = decide position)  
**MUST NOT** assume KPI strip is always L1  
**MUST NOT** add KPI/chart “because data exists” (SIMP-003)  
**RATIONALE** Forced dashboard-first broke operational screens; Kinjirou = task-first  

## LAYOUT-TREE-001 (P1)
Run decision tree: Decision? → S1 · Explore? → S2/S4 · Operate? → S3/S9 · Enter? → S5 · Compare? → S7 · Simulate? → S8 · else investigate  
**THEN** apply SIMP-002 smallest viable set before picking pattern  

## LAYOUT-DISCLOSE-001 (P1) — MODIFIED
**MUST** keep primary task + context + action scannable (SIMP-005/006)  
**MAY** put L4–L5 below fold / tab / drill / child screen  
**MUST NOT** force all content above fold  
**MUST NOT** interpret simplicity as “everything above fold”  

## LAYOUT-PRIMARY-AREA-001 (P0)
Primary area gets highest weight, width, height, lowest friction  
**MUST** own space per SPACE-004 — secondary must not visually dominate  

## LAYOUT-SPLIT-001 (P0)
**WHEN** SIMP-008 triggers  
**MUST** prefer split / drill / workflow over compressing jobs into one mega screen (AP-FUI-001)  
**DEFAULT** several simple screens > one overloaded screen unless simultaneous access is evidenced  

## LAYOUT-SPATIAL-001 (P0)
**MUST** apply `constitution/12-spatial.md` before CSS/flex/grid choices  
**MUST NOT** treat layout as decoration or leftover-space filling  

## LAYOUT-REL-001 (P0)
**MUST** apply `constitution/13-relational.md` before spatial placement  
**MUST** name PRIMARY anchor + neighbor relationships (filter/explain/detail/action)  
