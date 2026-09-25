# COMPONENT-GRAMMAR

Every major component needs a **placement passport**:

| Field | Required |
|-------|----------|
| Purpose | Yes |
| Priority (L0–L8 / PRIMARY…) | Yes |
| Dependency | Yes |
| User task | Yes |
| Spatial relationship | Yes |
| Alignment anchor | Yes |
| Container | Yes |
| Width rule | Fixed / Flexible / Content / Full |
| Height rule | Content / Viewport workspace / Forbidden fill |
| Spacing rule | Yes |
| Visibility rule | Always / Progressive / Modal |
| Interaction rule | Yes |

## 7 questions (Engine)

1. Serves which task?  
2. Hierarchy level?  
3. Depends on?  
4. Depended by?  
5. Look before/after?  
6. Operate before/after?  
7. Placement minimizing cognitive load?  

**Unanswered → DO NOT PLACE.**

## Example passport

```text
Date Range
Purpose: Filter analysis period
Priority: High (L3 Context)
Dependency: Affects Table + Chart + KPI
Position: With other global filters, BEFORE primary data
Must NOT: Appear below primary data
Reason: Establish context before reading results
Width: Content
UK evidence: CMM011 history band above tree
```

## Neighborhood

Evaluate 8 directions around each major block. Related must be close; unrelated separated.

## Shared components (P-SHARED)

Shared chrome (`ui-notification`, Function Area, content-sized grids…) owns its **internal** layout.  
Page CSS may place the host; it must not reshape inner `display`/`position`/`flex`/`line-height`/….  
Different behavior → named variant in grammar (`MESSAGE-GRAMMAR.md`), never ad-hoc overrides.
