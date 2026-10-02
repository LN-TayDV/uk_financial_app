# ALGO-102 — createDescriptionCode

## Input

```typescript
interface CreateDescriptionCodeInput {
    code: string;
    label: string;
    category: FlowCategory;
}
```

## Output

```typescript
interface DescriptionCode { ... }
```

## Algorithm

```
1. VALIDATE code: /^[0-9]{4}$/ else throw ValidationError("Code phải là 4 số")
2. VALIDATE exists(code) === false else throw ValidationError("Code đã tồn tại")
3. VALIDATE label non-empty AND length <= 120 else throw ValidationError
5. VALIDATE category ∈ {OPERATING, INVESTING, FINANCING}
6. CREATE record:
   code = input.code
   label = input.label.trim()
   category = input.category
   isActive = true
   usageCount = 0
   createdAt = updatedAt = ISO_NOW
7. PERSIST to catalog
8. EMIT DescriptionCodeCreated event
9. RETURN new record
```

## Edge cases

| Case                                              | Error |
|--------------------------------------------------|-------|
| code regex fail                                  | ValidationError "Code phải là 4 số (0000-9999)" |
| code exists                                      | ValidationError "Code đã tồn tại trong danh mục" |
| label empty                                      | ValidationError "Tên mô tả không được để trống" |
| label > 120 chars                                | ValidationError "Tên mô tả không quá 120 ký tự" |
| category not in enum                             | ValidationError "Danh mục không hợp lệ" |