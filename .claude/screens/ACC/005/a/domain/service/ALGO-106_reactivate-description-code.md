# ALGO-106 — reactivate

**Service**: `DescriptionCodeService.reactivate`
**Screen**: ACC-005 · `btnReactivate` → `confirmDialog`
**File**: domain/service/ALGO-106_reactivate-description-code.md

## Input

```typescript
DescriptionCodeId
```

## Output

```typescript
interface DescriptionCode
```

Side effect: ghi `status = ACTIVE` · phát `DescriptionCodeReactivated`

## Algorithm

```
1. LOAD item ← book.findById(id)
   1.1 null → NotFoundException
2. APPLY INV-DESC-005
   2.1 item.usageCount > 0
       → BusinessException V-007  "Không thể kích hoạt lại — mã vẫn đang được dùng"
3. APPLY idempotency
   3.1 item.status === 'ACTIVE' → RETURN item (no-op, không emit event)
4. item.status ← 'ACTIVE'
5. item.updatedAt ← NOW
6. book.store(item)
7. EMIT DescriptionCodeReactivated { id, occurredAt }
8. RETURN item
```

### Vì sao `usageCount > 0` lại chặn kích hoạt lại

`status` quyết định mã có được chọn cho **giao dịch mới** hay không. Nếu một mã đang có `usageCount > 0` mà bị ngưng, thì các lượt ghi cũ đã được sinh ra **trong lúc mã còn ACTIVE**. Kích hoạt lại lúc đó không làm mất ý nghĩa gì, nhưng cũng không cần thiết — và cho phép sẽ mở đường cho việc ngưng/kích hoạt lại hàng loạt mà không có ý nghĩa nghiệp vụ.

Đây là **quyết định BA cần xác nhận** (xem `Cân nhắc`). Hiện chọn phương án **chặn**, đồng thời đảm bảo `btnReactivate` chỉ hiện khi `status === 'INACTIVE' AND usageCount === 0` → với seed hiện tại là 2 mã: `0008`, `0009`.

## Edge cases

| Case | Lỗi / Xử lý |
|---|---|
| `id` không tồn tại | NotFoundException |
| `usageCount > 0` | BusinessException V-007 |
| `usageCount = 0`, `status = INACTIVE` | kích hoạt lại thành công |
| `usageCount = 0`, `status = ACTIVE` | no-op bước 3, không emit event |
| Kích hoạt lại mã OPERATING | hợp lệ — làm catalogue thoả INV-AGGR-01 |
| Sau khi kích hoạt lại | `CashFlowEntryPicker` hiện lại mã trong danh sách chọn |
| Người dùng bấm 2 lần liên tiếp | lần 2 no-op (bước 3) → không có event trùng |

## Invariants

| ID | Bảo đảm |
|---|---|
| INV-DESC-005 | Chỉ kích hoạt lại được khi `usageCount == 0` |
| — | `status` chỉ đổi `INACTIVE → ACTIVE` |
| — | Không đụng `usageCount`, `label`, `category`, `createdAt` |
| — | Mỗi lần đổi trạng thái phát **đúng 1** event |
| — | Fail ⇒ `status` giữ nguyên `INACTIVE` |

## Data lineage

`tableRow` (selection, `status = INACTIVE`) → `btnReactivate` → `confirmDialog` → `DescriptionCodeBook` → `DescriptionCodeReactivated` → `CashFlowEntryPicker` hiện lại mã