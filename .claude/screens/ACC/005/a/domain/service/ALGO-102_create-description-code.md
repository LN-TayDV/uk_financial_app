# ALGO-102 — create

**Service**: `DescriptionCodeService.create`
**Screen**: ACC-005 · View `create` (PATTERN-005 Màn B)
**File**: domain/service/ALGO-102_create-description-code.md

## Input

```typescript
interface CreateDescriptionCodeInput {
    id: DescriptionCodeId;       // "0001".."9999"
    label: string;
    category: FlowCategory;
}
```

## Output

```typescript
interface DescriptionCode
```

Side effect: ghi vào `DescriptionCodeBook` · phát `DescriptionCodeCreated`

## Algorithm

```
1. VALIDATE id       — /^[0-9]{4}$/                        → fail: ValidationException V-001
2. VALIDATE label    — trim(label) không rỗng              → fail: ValidationException V-003
3. VALIDATE label    — trim(label).length ≤ 120            → fail: ValidationException V-004
4. VALIDATE category — ∈ {OPERATING, INVESTING, FINANCING} → fail: ValidationException V-005
5. CHECK UNIQUE      — book.exists(id) === false           → fail: ValidationException V-002
6. CHECK DUPLICATE LABEL trong cùng nhóm
                     — book.existsLabelIn(trim(label), category) === false
                                                       → fail: ValidationException V-003'
7. BUILD record
     id        ← DescriptionCodeId(trim(id))
     label     ← trim(label)
     category  ← category
     status    ← 'ACTIVE'          // mã mới luôn chọn được cho giao dịch mới
     usageCount← 0
     createdAt ← updatedAt ← NOW
8. book.add(record)
9. EMIT DescriptionCodeCreated { id, label, category, occurredAt }
10. RETURN record
```

## Edge cases

| Case | Lỗi / Xử lý |
|---|---|
| `id` = `"12"`, `"00001"`, `"ABCD"`, `" 12"` | ValidationException V-001 — "Mã phải gồm đúng 4 chữ số" |
| `id` đã tồn tại | ValidationException V-002 — "Mã này đã có trong danh mục" |
| `label` rỗng hoặc toàn khoảng trắng | ValidationException V-003 |
| `label` 121 ký tự sau trim | ValidationException V-004 |
| `label` có khoảng trắng thừa đầu/cuối | trim trước khi validate lẫn khi lưu |
| `category` rỗng / sai giá trị | ValidationException V-005 |
| `label` trùng nhưng khác `category` | **cho phép** — chỉ cấm trùng trong cùng nhóm |
| `id` = `"9999"` | hợp lệ; `nextCode()` sau đó trả `"10000"` → ALGO-101/102 clamp, xem ghi chú |
| Catalogue rỗng, tạo mã đầu tiên | hợp lệ (INV-AGGR-01 thoả sau khi thêm) |

## Invariants

| ID | Bảo đảm |
|---|---|
| INV-DESC-001 | `id.value` khớp `/^[0-9]{4}$/` sau bước 1 |
| INV-DESC-002 | `book.exists(id) === false` trước bước 8 |
| INV-DESC-003 | `category` thuộc Enum sau bước 4 |
| INV-DESC-007 | `1 ≤ label.length ≤ 120` sau bước 3 |
| INV-AGGR-01 | Tạo không làm giảm số mã ACTIVE → không thể vi phạm |
| — | `status` mới luôn `ACTIVE`; `usageCount` mới luôn `0` |
| — | Idempotency: cùng `id` gọi 2 lần → lần 2 trả V-002, không tạo bản ghi trùng |

## Data lineage

`createTitle` / `codeInput` / `labelInput` / `categorySelect` → `CreateDescriptionCodeInput` → `DescriptionCodeBook` → ALGO-101 đọc lại → `tableRow`