# ALGO-106 — reactivateDescriptionCode

## Input
`code: string`

## Algorithm

```
1. LOAD item; throw NotFoundError if missing
2. APPLY INV-DESC-005:
   IF item.usageCount > 0:
     throw BusinessError("Không thể kích hoạt lại — mã vẫn đang được sử dụng bởi N giao dịch")
3. IF item.isActive === true: return item (idempotent)
4. item.isActive = true
5. item.updatedAt = ISO_NOW
6. PERSIST
7. EMIT DescriptionCodeReactivated event
8. RETURN item

## Edge cases

| Case                                              | Error |
|--------------------------------------------------|-------|
| item not found                                   | NotFoundError |
| usageCount > 0                                   | BusinessError |
| already active                                   | no-op, idempotent |