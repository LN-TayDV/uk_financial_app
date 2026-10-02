# ALGO-101 — listDescriptionCodes

**Service:** DescriptionCodeService
**File:** domain/service/ALGO-101_list-description-codes.md
**Screen:** ACC-005

## Input

```typescript
interface DescriptionCodeListQuery {
    search?: string;
    category?: FlowCategory;
    isActive?: boolean;
}
```

## Output

```typescript
interface DescriptionCodeListVM {
    items: DescriptionCode[];
    total: number;
    activeCount: number;
    inactiveCount: number;
}
```

## Algorithm

```
1. LOAD catalog from store
2. APPLY INV-DESC-006 (recompute isActive based on usageCount)
   FOR EACH item:
     IF item.usageCount > 0 THEN item.isActive = false
3. APPLY filters:
   IF query.search  → match code OR label (case-insensitive)
   IF query.category → match item.category
   IF query.isActive !== undefined → match item.isActive
4. SORT by code ASC
5. RETURN items + total/active/inactive counts
```