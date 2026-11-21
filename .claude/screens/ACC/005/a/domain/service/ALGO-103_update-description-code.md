# ALGO-103 — update

**Service**: `DescriptionCodeService.update`
**Screen**: ACC-005 · `editModal` (DETAIL)
**File**: domain/service/ALGO-103_update-description-code.md

## Input

```typescript
interface UpdateDescriptionCodePatch {
    label?: string;            // INV-DESC-008: luôn cho phép, kể cả usageCount > 0
    category?: FlowCategory;   // INV-DESC-009: chỉ khi usageCount == 0
}
```

## Output

```typescript
interface DescriptionCode
```

Side effect: ghi vào `DescriptionCodeBook` · phát `DescriptionCodeUpdated`

## Algorithm

```
1. LOAD item ← book.findById(id)
   1.1 null → NotFoundException
2. GHI previousValues ← { label, category }   // cho audit log
3. VALIDATE patch.label (nếu có)
   3.1 trim rỗng                → ValidationException V-003
   3.2 length > 120             → ValidationException V-004
   3.3 trùng label trong cùng nhóm category (sau khi áp patch)
                                   → ValidationException V-003'
4. VALIDATE patch.category (nếu có)
   4.1 ∉ Enum                   → ValidationException V-005
   4.2 item.usageCount > 0      → BusinessException V-008  (INV-DESC-009)
5. APPLY
   5.1 patch.label    có → item.label    ← trim(patch.label)
   5.2 patch.category có → item.category ← patch.category
   5.3 item.updatedAt ← NOW
6. NẾU không có gì đổi (5.1 và 5.2 đều không chạy)
   → RETURN item nguyên trạng, KHÔNG emit event, KHÔNG đụng updatedAt
7. book.store(item)
8. EMIT DescriptionCodeUpdated { id, patch, previousValues, occurredAt }
9. RETURN item
```

> Bước 6 là **no-op guard**: bấm Lưu mà không đổi gì thì không phát event, không đổi `updatedAt` — tránh việc audit log bị nhiễu bởi thao tác vô nghĩa.

## Edge cases

| Case | Lỗi / Xử lý |
|---|---|
| `id` không tồn tại | NotFoundException |
| `usageCount > 0` + đổi `category` | BusinessException V-008 — "Không thể đổi nhóm khi mã đã có lịch sử" |
| `usageCount > 0` + chỉ đổi `label` | **hợp lệ** (INV-DESC-008) |
| `usageCount > 0` + đổi cả hai | V-008 cho `category`; toàn lệnh **fail hết**, không ghi gì dở |
| `label` mới trùng label của mã khác cùng nhóm | V-003' |
| `label` mới trùng chính nó | hợp lệ, bước 6 no-op |
| `patch` rỗng `{}` | bước 6 → no-op, RETURN item |
| Chỉ khác khoảng trắng | trim trước khi so sánh → bước 6 no-op |
| `category` mới = `category` cũ (khác giá trị khác) | `usageCount = 0` → hợp lệ, có emit event vì patch khác rỗng |

## Invariants

| ID | Bảo đảm |
|---|---|
| INV-DESC-007 | `1 ≤ label.length ≤ 120` sau bước 5.1 |
| INV-DESC-003 | `category` thuộc Enum sau bước 5.2 |
| INV-DESC-008 | `label` được ghi kể cả khi `usageCount > 0` |
| INV-DESC-009 | `category` **không** bao giờ đổi khi `usageCount > 0` |
| — | Không đụng `status` và `usageCount` |
| — | Không đụng `createdAt` |
| — | Fail ⇒ không có thay đổi nào được ghi (all-or-nothing) |
| — | Đổi `category` không vi phạm INV-AGGR-01 (số mã ACTIVE theo nhóm không đổi) |

## Data lineage

`editLabelInput` / `editCategorySelect` → `UpdateDescriptionCodePatch` → `DescriptionCodeBook` → ALGO-101 đọc lại → `tableRow`