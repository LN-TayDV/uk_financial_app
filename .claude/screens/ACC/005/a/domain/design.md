# ACC-005 — Domain Design

> **Bounded Context**: Cash Flow & Liquidity Management (Master Data sub-domain)
> **Aggregate Root**: DescriptionCodeBook
> **Domain Service**: DescriptionCodeService
> **File**: domain/design.md

---

## 1. Domain Events

| Event                       | Trigger                                       | Listener                      |
|-----------------------------|-----------------------------------------------|-------------------------------|
| `DescriptionCodeCreated`    | ALGO-102 success                              | AuditLog, CacheInvalidation   |
| `DescriptionCodeUpdated`    | ALGO-103 success                              | AuditLog, CacheInvalidation   |
| `DescriptionCodeDeactivated`| ALGO-104 or auto (usageCount>0)               | AuditLog, UI badge refresh    |
| `DescriptionCodeReactivated`| ALGO-106 success                              | AuditLog, UI badge refresh    |

## 2. Domain Service

```typescript
class DescriptionCodeService {
    listDescriptionCodes(query: DescriptionCodeListQuery): DescriptionCodeListVM;
    getDescriptionCode(code: string): DescriptionCode;
    createDescriptionCode(input: CreateDescriptionCodeInput): DescriptionCode;
    updateDescriptionCode(code: string, patch: UpdateDescriptionCodePatch): DescriptionCode;
    deleteDescriptionCode(code: string): void;          // soft-delete
    reactivateDescriptionCode(code: string): DescriptionCode;
    getUsageCount(code: string): number;
}
```

## 3. ALGO Index

| ALGO-ID | Service Method                  | File                                                              |
|---------|----------------------------------|-------------------------------------------------------------------|
| ALGO-101| listDescriptionCodes             | domain/service/ALGO-101_list-description-codes.md                 |
| ALGO-102| createDescriptionCode            | domain/service/ALGO-102_create-description-code.md                |
| ALGO-103| updateDescriptionCode            | domain/service/ALGO-103_update-description-code.md                |
| ALGO-104| deleteDescriptionCode            | domain/service/ALGO-104_delete-description-code.md                |
| ALGO-105| getUsageCount                    | domain/service/ALGO-105_get-usage-count.md                        |
| ALGO-106| reactivateDescriptionCode        | domain/service/ALGO-106_reactivate-description-code.md            |

## 4. Query / DTO

```typescript
interface DescriptionCodeListQuery {
    search?: string;          // matches code or label
    category?: FlowCategory;   // OPERATING | INVESTING | FINANCING
    isActive?: boolean;       // filter by status
}

interface CreateDescriptionCodeInput {
    code: string;             // "0001"
    label: string;            // "Chi phí cuối kỳ"
    category: FlowCategory;
}

interface UpdateDescriptionCodePatch {
    label?: string;           // always allowed (INV-DESC-008)
    category?: FlowCategory;  // only if usageCount == 0 (INV-DESC-009)
}
```

## 5. State machine

```
[Initial] → load → [Loaded]
[Loaded] → click row → [Editing]
[Loaded] → click + → [Creating]
[Editing/Creating] → save → [Saving] → [Loaded]
[Editing] → delete (usageCount=0) → [ConfirmingDelete] → confirm → [Loaded]
[Editing] → reactivate (usageCount=0) → [Saving] → [Loaded]
[Editing] → cancel → [Loaded]
```

## 6. Edge cases

| Case                                            | Handling                                                |
|-------------------------------------------------|---------------------------------------------------------|
| Code already exists                             | ALGO-102 throws ValidationError "Code đã tồn tại"        |
| Code format invalid                             | ALGO-102 throws ValidationError "Code phải là 4 số"     |
| Label empty / > 120 chars                       | ALGO-102 throws ValidationError                         |
| Category not in enum                            | ALGO-102 throws ValidationError                         |
| Try to delete code with usageCount > 0          | ALGO-104 throws BusinessError "Đang được sử dụng"       |
| Try to reactivate code with usageCount > 0      | ALGO-106 throws BusinessError "Vẫn đang được sử dụng"   |
| Try to change category of referenced code       | ALGO-103 throws BusinessError (INV-DESC-009)            |
| Try to delete the last OPERATING code           | ALGO-104 throws BusinessError "Phải giữ ít nhất 1 OPERATING code" (INV-AGGR-01) |
