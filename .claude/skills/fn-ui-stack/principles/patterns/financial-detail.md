# PATTERN-005 Financial Detail

**Purpose:** One object deep (account, formula, covenant).  
**When:** S6 · after selection from list.  
**When NOT:** Detail without clear MASTER selection relationship.  
**Hierarchy:** Master list (PRIMARY) → detail (DETAIL) → evidence.  
**Relations:** LIST/TABLE ↔ DETAIL (REL-006) · optional KPI as SUPPORTING of selected row.  
**Density:** D3–D4.  
**UK:** `app-master-detail-layout` + row select (R-comp-03).  
**Anti:** Tab-per-entity (AP-FUI-008) · empty giant detail (AP-FUI-021) · equal-weight master+unrelated panel.  
**Gold fix:** `cf/001` (post 2026-08-07).
