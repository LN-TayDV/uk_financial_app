# ALGO-101 — list

**Service**: `DescriptionCodeService.list`
**Screen**: ACC-005 · View `list` (PRIMARY anchor)
**File**: domain/service/ALGO-101_list-description-codes.md

## Input

```typescript
interface DescriptionCodeListQuery {
    search?: string;                 // khớp id.value HOẶC label, không phân biệt hoa thường
    category?: FlowCategory;
    status?: DescriptionCodeStatus;
    page: number;                    // 1-based
    pageSize: number;                // 20 | 50 | 100
}
```

## Output

```typescript
interface DescriptionCodeListVM {
    items: DescriptionCodeListItemVM[];
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    totalActive: number;
    totalInactive: number;
}
```

## Algorithm

```
1. NORMALIZE query
   1.1 pageSize ← pageSize ∈ {20, 50, 100} ? pageSize : 20
   1.2 search   ← trim(search); nếu length > 120 → search = ''      (V: chặn client, chống query rác)
   1.3 page     ← max(1, page)
2. LOAD items ← DescriptionCodeBook.all()
3. PROJECT mỗi item thành DescriptionCodeListItemVM
   3.1 isSelectable     ← (status === 'ACTIVE')
   3.2 isCategoryLocked ← (usageCount > 0)
4. FILTER
   4.1 search   hợp lệ → giữ item nếu item.id.value chứa search HOẶC item.label chứa search (case-insensitive)
   4.2 category có giá trị → giữ item nếu item.category === category
   4.3 status   có giá trị → giữ item nếu item.status === status
5. SORT item.id.value ASC (chuỗi 4 số nên thứ tự lexicographic = thứ tự số)
6. TÍNH tổng trên TẬP SAU FILTER
   6.1 totalItems   ← items.length
   6.2 totalActive  ← đếm item.status === 'ACTIVE'
   6.3 totalInactive ← totalItems − totalActive
   6.4 totalPages   ← totalItems === 0 ? 0 : ceil(totalItems / pageSize)
7. CLAMP trang
   7.1 totalPages === 0 → page ← 1
   7.2 page > totalPages → page ← totalPages
8. CẮT trang
   8.1 offset ← (page − 1) × pageSize
   8.2 items  ← items.slice(offset, offset + pageSize)
9. RETURN DescriptionCodeListVM
```

> **Không còn bước ép `isActive` theo `usageCount`** — đây là bug INV-DESC-006 đã bỏ 2026-10-03. `status` đọc thẳng từ entity.

## Edge cases

| Case | Xử lý |
|---|---|
| Catalogue rỗng | `items = []`, `totalItems = 0`, `totalPages = 0`, `page = 1` → screen vào `EMPTY` |
| Filter không khớp dòng nào | `totalItems = 0` nhưng catalogue có dữ liệu → screen vào `EMPTY_FILTERED` |
| `page` âm / 0 / NaN | `max(1, page)` |
| `page > totalPages` | clamp về `totalPages` (bước 7.2) |
| `pageSize` không hợp lệ (7, 0, -5, undefined) | fallback `20` |
| `search` dài > 120 ký tự | coi như không lọc (`search = ''`) |
| `search` chỉ khoảng trắng | `search = ''` |
| `search` = `"0001"` | khớp theo mã; `search` = `"0"` khớp mọi mã (substring) |
| `category` không thuộc Enum | coi như không lọc, đồng thời `filterCategory` hiển thị "Tất cả" |
| `status` không thuộc Enum | coi như không lọc |
| Lọc theo cả `category` + `status` | AND |
| `search` tiếng Việt có dấu | so khớp **không** chuẩn hoá Unicode ở tầng domain; UI dùng `toLocaleLowerCase()` phía client |

## Invariants

| ID | Bảo đảm bởi ALGO-101 |
|---|---|
| INV-DESC-002 | Không bao giờ trả 2 item trùng `id.value` (nguồn là aggregate đã enforce) |
| — | `items.length ≤ pageSize` |
| — | `items.length + (page − 1) × pageSize ≤ totalItems` |
| — | `totalActive + totalInactive === totalItems` |
| — | `page ∈ [1, max(1, totalPages)]` |
| — | Chỉ đọc, không ghi → không phát event |

## Data lineage

`DescriptionCodeBook.all()` → filter/sort → `DescriptionCodeListItemVM[]` → `ScreenController._renderTable` → `tableRow`