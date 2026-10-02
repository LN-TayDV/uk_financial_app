# ALGO-103 — updateDescriptionCode

## Input

```typescript
interface UpdateDescriptionCodePatch {
    label?: string;
    category?: FlowCategory;
}
```

## Algorithm

```
1. LOAD item by code; throw NotFoundError if missing
2. APPLY INV-DESC-009:
   IF patch.category !== undefined AND item.usageCount > 0:
     throw BusinessError("Không thể đổi danh mục khi mã đang được sử dụng")
3. IF patch.label !== undefined:
     VALIDATE non-empty AND length <= 120
     item.label = patch.label.trim()
4. IF patch.category !== undefined:
     item.category = patch.category
5. item.updatedAt = ISO_NOW
6. PERSIST
7. EMIT DescriptionCodeUpdated event
8. RETURN item

## Edge cases

| Case                                              | Error |
|--------------------------------------------------|-------|
| item not found                                   | NotFoundError |
| change category on referenced item               | BusinessError "INV-DESC-009" |
| label empty                                      | ValidationError |
| label > 120 chars                                | ValidationError |