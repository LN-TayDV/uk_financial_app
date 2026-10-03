# ALGO-105 — getUsageCount

**Service**: `DescriptionCodeService.getUsageCount`
**Screen**: ACC-005 · `colUsage` · `editUsageNote`
**File**: domain/service/ALGO-105_get-usage-count.md

## Input

```typescript
DescriptionCodeId
```

## Output

```typescript
number    // số lượt ghi nhận tham chiếu mã này
```

Side effect: không có (read-only)

## Algorithm

```
1. VALIDATE id — /^[0-9]{4}$/ → fail: ValidationException V-001
2. LOAD item ← book.findById(id)
   2.1 null → NotFoundException
3. RETURN item.usageCount
```

### Ghi chú hiện thực (mock)

`CashFlowStatement` chưa nằm trong phạm vi repo `.claude/screens/ACC/005`, nên mock **không** dựng collection `CashFlowStatement`. `usageCount` được lưu sẵn trong seed entity (7 mã có `1`, 3 mã có `0`) và được đọc như một read-model.

Khi nối backend thật, bước 3 thay bằng truy vấn đếm:

```
3'. RETURN count(CashFlowStatement WHERE descriptionId = id)
```

→ Đây là **read-model**, không phải trạng thái ghi. Vì vậy `usageCount` **không bao giờ** được dùng để suy ra `status` (bug INV-DESC-006 đã bỏ).

### Drive UI affordances

| Điều kiện | UI phản ứng |
|---|---|
| `usageCount === 0` | `btnDeactivate` cho phép · `btnReactivate` cho phép (nếu `status = INACTIVE`) · `editCategorySelect` **không** khoá |
| `usageCount > 0` | `btnDeactivate` **disable** + tooltip giải thích · `btnReactivate` **ẩn** · `editCategorySelect` **khoá** + `editUsageNote` giải thích |
| `usageCount > 0` | `colUsage` hiển thị số kèm nhãn "đang dùng" → **không** chỉ dựa vào màu (A11Y-001) |

## Edge cases

| Case | Xử lý |
|---|---|
| `id` sai định dạng | ValidationException V-001 |
| `id` không tồn tại | NotFoundException |
| `usageCount = 0` | trả `0` — đây là giá trị hợp lệ, không phải lỗi |
| `usageCount` âm (dữ liệu hỏng) | `max(0, count)` — phòng thủ read-model |
| Gọi lại nhiều lần cho cùng mã | read-only, idempotent |

## Invariants

| ID | Bảo đảm |
|---|---|
| INV-DESC-004 | Giá trị trả về là điều kiện duy nhất ALGO-104 dùng để quyết định cho phép ngưng |
| INV-DESC-005 | Là điều kiện ALGO-106 dùng để quyết định cho phép kích hoạt lại |
| INV-DESC-009 | Là điều kiện ALGO-103 dùng để khoá `category` |
| — | Không ghi, không phát event, không thay đổi bất kỳ field nào |

## Data lineage

`CashFlowStatement.descriptionId` → `usageCount` → `DescriptionCodeListItemVM.usageCount` / `.isCategoryLocked` → `colUsage` · `editUsageNote` · trạng thái enable của 3 nút