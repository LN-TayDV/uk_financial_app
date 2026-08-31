# AP-FUI-022 Orphan / competing relations

**Harm:** Components placed without semantic link; selection≠detail; filter≠result; table+chart+KPI+detail all equal weight.  
**Detect:**
- No named PRIMARY anchor  
- Detail shows different object than selected row  
- Filter far from / unbound to its result  
- Chart domain ≠ adjacent table domain  
- Squint test: equal blocks, no anchor  

**Prefer:** REL-001…011 · REL-TEST · one anchor (REL-004).  
**Severity:** P0  
**Exceptions:** Explicit mode switch that changes the primary chain (documented).
