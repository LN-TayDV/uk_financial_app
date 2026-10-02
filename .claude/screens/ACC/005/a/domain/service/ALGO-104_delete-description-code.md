# ALGO-104 — deleteDescriptionCode (soft-delete)

## Input
`code: string`

## Algorithm

```
1. LOAD item; throw NotFoundError if missing
2. APPLY INV-DESC-004:
   IF item.usageCount > 0:
     throw BusinessError("Không thể xóa — mã đang được sử dụng bởi N giao dịch")
3. APPLY INV-AGGR-01:
   IF item.category === 'OPERATING' AND countActiveByCategory('OPERATING') == 1:
     throw BusinessError("Phải giữ ít nhất 1 mã Hoạt động đang hoạt động")
4. item.isActive = false
5. item.updatedAt = ISO_NOW
6. PERSIST
7. EMIT DescriptionCodeDeactivated event { reason: 'manual' }
```

## Edge cases

| Case                                              | Error |
|--------------------------------------------------|-------|
| item not found                                   | NotFoundError |
| usageCount > 0                                   | BusinessError |
| last OPERATING active code                       | BusinessError "INV-AGGR-01" |