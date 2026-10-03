# ALGO-104 — deactivate (soft-delete)

**Service**: `DescriptionCodeService.deactivate`
**Screen**: ACC-005 · `btnDeactivate` → `confirmDialog`
**File**: domain/service/ALGO-104_delete-description-code.md

> **Tên đúng**: `deactivate`. "Delete" trong tài liệu cũ là soft-delete = chuyển `status` sang `INACTIVE`. Xoá cứng **không** nằm trong phạm vi màn này (xem `Cân nhắc` bên dưới).

## Input

```typescript
DescriptionCodeId          // mã đang được chọn trên bảng
```

## Output

```typescript
interface DescriptionCode
```

Side effect: ghi `status = INACTIVE` · phát `DescriptionCodeDeactivated { reason: 'manual' }`

## Algorithm

```
1. LOAD item ← book.findById(id)
   1.1 null → NotFoundException
2. CHECK item.status === 'INACTIVE'
   2.1 true → return item (no-op, không emit event)
3. APPLY INV-DESC-004
   3.1 item.usageCount > 0
       → BusinessException V-006  "Không thể ngưng — mã đang được dùng trong {n} lượt ghi nhận"
4. APPLY INV-AGGR-01
   4.1 item.category === 'OPERATING'
       AND book.countActiveByCategory('OPERATING') === 1
       → BusinessException V-009  "Phải giữ ít nhất 1 mã hoạt động kinh doanh đang dùng"
5. item.status ← 'INACTIVE'
6. item.updatedAt ← NOW
7. book.store(item)
8. EMIT DescriptionCodeDeactivated { id, reason: 'manual', occurredAt }
9. RETURN item
```

> `usageCount` **không** được đụng: dòng tiền cũ vẫn trỏ về mã này và vẫn hiển thị nhãn của nó (SAP S/4HANA: inactive master data chỉ bị loại khỏi **postings mới**).

### Cân nhắc — vì sao chặn khi `usageCount > 0`

| Ngày | Xử lý | Hệ quả |
|---|---|---|
| **Cũ (sai)** | Chặn ngưng khi `usageCount > 0` **VÀ** tự gán `INACTIVE` khi `usageCount > 0` (INV-DESC-006) | Mã đã dùng bị kẹt: không ngưng được, không xoá được, không kích hoạt lại được, không chọn cho giao dịch mới → deadlock |
| **Mới** | Chặn ngưng khi `usageCount > 0`; `status` **không** suy ra từ `usageCount` | Admin muốn ngưng mã đang có lịch sử vẫn **không** được — nhưng đó là chủ ý: muốn ngưng thì phải `label` ghi rõ "ngưng từ kỳ nào", hoặc dùng cơ chế khác. Giữ đây là quyết định BA cần xác nhận. |

## Edge cases

| Case | Lỗi / Xử lý |
|---|---|
| `id` không tồn tại | NotFoundException |
| `usageCount > 0` | BusinessException V-006 |
| `usageCount = 0`, `status = ACTIVE` | ngưng thành công |
| `usageCount = 0`, `status = INACTIVE` | no-op bước 2, không emit event |
| Mã OPERATING ACTIVE cuối cùng | BusinessException V-009 |
| Mã INVESTING/FINANCING cuối cùng của nhóm | **được phép** ngưng — INV-AGGR-01 chỉ bảo vệ OPERATING |
| Ngưng xong rồi tạo dòng tiền mới dùng mã này | `CashFlowEntryPicker` lọc `isSelectable = true` → mã biến khỏi danh sách chọn |
| Báo cáo lịch sử có dòng trỏ về mã vừa ngưng | vẫn hiển thị đúng nhãn — đây là mục đích của soft-delete |

## Invariants

| ID | Bảo đảm |
|---|---|
| INV-DESC-004 | Chỉ ngưng được khi `usageCount == 0` |
| INV-AGGR-01 | Không để lại 0 mã ACTIVE thuộc `OPERATING` |
| — | `status` chỉ đổi `ACTIVE → INACTIVE`, không bao giờ ngược lại ở ALGO này |
| — | `usageCount` và `createdAt` bất biến |
| — | Bản ghi **không** bị xoá khỏi catalogue |
| — | Fail ⇒ `status` giữ nguyên `ACTIVE` |

## Data lineage

`tableRow` (selection) → `btnDeactivate` → `confirmDialog` → `DescriptionCodeBook` → `DescriptionCodeDeactivated` → `CashFlowEntryPicker` ẩn mã