# AP-FUI-021 Leftover-space / vanity stretch

**Harm:** Components placed then stretched into remainder; giant empty panels; 100% width without reason; empty MD detail dominating.  
**Detect:**
- Flex/grid child `flex:1` / height fill with little content  
- 3–5 short columns spanning full ultra-wide with empty cells  
- Empty detail pane larger than master list  
- Form of few short fields at full viewport width  
- Large whitespace with no hierarchy purpose  

**Prefer:** SPACE-001…008 · GRID-005 · TABLE-005/006 · intentional zones.  
**Severity:** P0  
**Exceptions:** D4 blotter with many columns + real row volume (workspace justified).
