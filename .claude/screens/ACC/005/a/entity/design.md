# ACC-005 — DescriptionCode Entity Design

> **Bounded Context**: Cash Flow & Liquidity Management (Master Data sub-domain)
> **Aggregate Root**: `DescriptionCodeBook`
> **File**: entity/design.md
> **Authority**: ACC-005 domain. DTO/algorithm: `../domain/design.md`

---

## 1. Entity: DescriptionCode

```typescript
interface DescriptionCode {
    id: DescriptionCodeId;              // VO — 4 chữ số "0001".."9999", PK
    label: string;                      // "Chi phí cuối kỳ" — 1..120 ký tự sau trim
    category: FlowCategory;             // Enum — quyết định nhóm tổng hợp dòng tiền
    status: DescriptionCodeStatus;      // Enum — vòng đời do admin quyết định, KHÔNG suy ra
    usageCount: number;                 // read-model — số CashFlowStatement tham chiếu
    createdAt: string;                  // ISO datetime
    updatedAt: string;                  // ISO datetime
}
```

> **FINAL-SIMP-TEST (2026-10-03):** đã **xoá** `description` và `notes`. Trước đó 2 field này tồn tại trên UI nhưng không có trong entity, không có trong `CreateDescriptionCodeInput`/`UpdateDescriptionCodePatch`, không được ALGO-102/103 ghi → người dùng gõ xong bấm Lưu thì dữ liệu biến mất. Đây là **fake UI** theo §4.3. Xoá khỏi UI thay vì thêm vào entity: giảm ~25% form, đúng FINAL-SIMP-TEST.

## 2. Value Objects

```typescript
/** Danh mục dòng tiền — quyết định nhóm tổng hợp. INV-DESC-003 */
type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';

/** Vòng đời mã — quyết định admin có được CHỌN mã này cho giao dịch mới hay không. */
type DescriptionCodeStatus = 'ACTIVE' | 'INACTIVE';

/** Định danh mã — bọc regex INV-DESC-001. Bắt buộc dùng, không dùng string trần. */
interface DescriptionCodeId {
    value: string;                      // /^[0-9]{4}$/
}
```

### 2.1 VO dẫn xuất (read-model, không lưu)

```typescript
/** Mã này có được phép chọn cho CashFlowStatement MỚI không. */
type isSelectable = boolean;            // = (status === 'ACTIVE')
/** Mã này có bị khóa sửa category không (vì đã có lịch sử tham chiếu). */
type isCategoryLocked = boolean;        // = (usageCount > 0)
```

`isSelectable` là **cơ chế đúng** để "không cho chọn mã đã ngưng": nó chặn **giao dịch mới**, đồng thời bảo toàn hiển thị lịch sử — đúng mô hình SAP S/4HANA "only active master data is used **for postings**". Trước đó `isActive` bị gán bằng `usageCount > 0` → sai nghĩa, gây deadlock (mã đã dùng thì không xoá được, không kích hoạt lại được, không chọn cho giao dịch mới).

## 3. Aggregate Root: DescriptionCodeBook

```typescript
class DescriptionCodeBook {
    private items: DescriptionCode[];

    findById(id: DescriptionCodeId): DescriptionCode | null;
    exists(id: DescriptionCodeId): boolean;
    existsLabelIn(label: string, category: FlowCategory): boolean;
    all(): readonly DescriptionCode[];
    countByStatus(status: DescriptionCodeStatus): number;
    countActiveByCategory(category: FlowCategory): number;
    nextCode(): DescriptionCodeId;       // max(code) + 1, zero-pad 4
}
```

**Ràng buộc aggregate**: mọi thao tác tạo/sửa/ngưng đều đi qua `DescriptionCodeBook`. Không có service nào ghi thẳng vào store.

## 4. Relationship

| Quan hệ | Nguồn | Nghĩa domain | Ảnh hưởng khi xoá/đổi |
|---|---|---|---|
| `DescriptionCode` 1 ── * `CashFlowStatement` | `CashFlowStatement.descriptionId: DescriptionCodeId` | Mỗi dòng báo cáo lưu tiền trỏ về đúng 1 mã | `usageCount > 0` → **cấm xoá cứng** (INV-DESC-004) · **cấm đổi category** (INV-DESC-009) · `label` vẫn sửa được (INV-DESC-008) |
| `DescriptionCode` * ── 1 `FlowCategory` | `category` | Mã thuộc 1 nhóm tổng hợp | Đổi category khi đã tham chiếu sẽ làm sai lịch sử tổng hợp → cấm |

## 5. Invariants

| ID | Mô tả | Nguồn quyết định |
|---|---|---|
| INV-DESC-001 | `id.value` khớp `/^[0-9]{4}$/` | Số khoản mục 4 số |
| INV-DESC-002 | `id` duy nhất trong catalogue | PK |
| INV-DESC-003 | `category ∈ {OPERATING, INVESTING, FINANCING}` | Báo cáo lưu tiền chỉ có 3 nhóm |
| INV-DESC-004 | Xoá cứng chỉ khi `usageCount == 0` | **Dynamics 365**: master record đã dùng trong posted document không thể xoá |
| INV-DESC-005 | Kích hoạt lại chỉ khi `usageCount == 0` | Mã đang bị tham chiếu thì không được kích hoạt lại vì lịch sử đã ghi nhận nó đang ngưng |
| ~~INV-DESC-006~~ | ~~`usageCount > 0` ⇒ tự `status = INACTIVE`~~ | **ĐÃ BỊ BỎ 2026-10-03** — sai theo SAP S/4HANA + SAP FI-AA + SAP B1. Tạo deadlock: mã đã dùng thì không xoá được, không kích hoạt lại được, không chọn cho giao dịch mới được. `status` nay là **quyết định của admin**, độc lập với `usageCount` |
| INV-DESC-007 | `label` không rỗng sau trim, ≤ 120 ký tự | Nhãn hiển thị trên báo cáo |
| INV-DESC-008 | `label` sửa được kể cả khi `usageCount > 0` | Nhãn là thuộc tính trình bày, sửa không phá lịch sử |
| INV-DESC-009 | `category` **không** sửa được khi `usageCount > 0` | Đổi nhóm sẽ làm sai số tổng hợp lịch sử |
| INV-AGGR-01 | Catalogue phải có **ít nhất 1 mã ACTIVE** thuộc `OPERATING` | Báo cáo lưu tiền không thể thiếu hoạt động kinh doanh |

## 6. CRUD Operations

| Operation | Ảnh hưởng | Invariant chặn |
|---|---|---|
| **Create** | Thêm 1 mã, `status = ACTIVE`, `usageCount = 0` | 001, 002, 003, 007, AGGR-01 |
| **Read (list)** | Trả về theo `search`/`category`/`status`, có phân trang | — |
| **Read (detail)** | Trả 1 mã theo `DescriptionCodeId` | — |
| **Update** | `label` luôn OK; `category` chỉ khi `usageCount == 0` | 007, 009 |
| **Delete (soft)** | `status = INACTIVE`; **không** xoá bản ghi | 004, AGGR-01 |
| **Delete (hard)** | Xoá hẳn khỏi catalogue | 004 (chỉ khi `usageCount == 0`) |
| **Reactivate** | `status = INACTIVE` → `ACTIVE` | 005 |

> **Không có "ngưng tự động".** `CashFlowStatement` tạo/xoá không được đụng vào `status` của mã. Đổi trạng thái là **quyết định của admin qua ALGO-104/106**.

## 7. Domain Events

| Event | Payload | Emit khi | Consumer |
|---|---|---|---|
| `DescriptionCodeCreated` | `{ id, label, category, occurredAt }` | ALGO-102 thành công | `DescriptionCodeAuditLog`, `DescriptionCodeCache` |
| `DescriptionCodeUpdated` | `{ id, patch, previousValues, occurredAt }` | ALGO-103 thành công | `DescriptionCodeAuditLog`, `DescriptionCodeCache` |
| `DescriptionCodeDeactivated` | `{ id, reason: 'manual', occurredAt }` | ALGO-104 thành công | `DescriptionCodeAuditLog`, `DescriptionCodeCache`, `CashFlowEntryPicker` (ẩn khỏi danh sách chọn) |
| `DescriptionCodeReactivated` | `{ id, occurredAt }` | ALGO-106 thành công | `DescriptionCodeAuditLog`, `DescriptionCodeCache`, `CashFlowEntryPicker` (hiện lại) |

**Mọi event đều có producer (ALGO) và consumer (3 listener)** — đóng §5.1 Step 1 (3b). `reason` chỉ nhận `'manual'` vì không còn nhánh auto-deactivate.

## 8. Seed Data (10 bản ghi — nhất quán với `../acc-005.html`)

`status` là giá trị lưu thật, **không** suy ra từ `usageCount`.

| Mã | Nhãn | Danh mục | Trạng thái | usageCount | Ghi chú |
|---|---|---|---|---|---|
| 0001 | Chi phí cuối kỳ | OPERATING | ACTIVE | 1 | đang được dùng → category khoá |
| 0002 | Đầu tư cổ phiếu | INVESTING | ACTIVE | 1 | đang được dùng → category khoá |
| 0003 | Vay ngân hàng | FINANCING | ACTIVE | 1 | đang được dùng → category khoá |
| 0004 | Trả lương | OPERATING | ACTIVE | 1 | đang được dùng → category khoá |
| 0005 | Mua thiết bị | INVESTING | ACTIVE | 1 | đang được dùng → category khoá |
| 0006 | Thu tiền bán hàng | OPERATING | ACTIVE | 1 | đang được dùng → category khoá |
| 0007 | Chi trả nhà cung cấp | OPERATING | ACTIVE | 1 | đang được dùng → category khoá |
| 0008 | Hoàn tất danh mục cũ | OPERATING | INACTIVE | 0 | đã ngưng, có thể kích hoạt lại |
| 0009 | Dự phòng tài chính | FINANCING | INACTIVE | 0 | đã ngưng, có thể kích hoạt lại |
| 0010 | Đầu tư trái phiếu | INVESTING | ACTIVE | 0 | ACTIVE + chưa dùng → mẫu đầy đủ cho cả 2 nhánh |

**Kiểm tra INV-AGGR-01 trên seed:** OPERATING & ACTIVE = 0001, 0004, 0006, 0007 → **4 mã** ✅ (không vi phạm từ trạng thái khởi tạo).

**Kiểm tra trạng thái nghiệp vụ:** 2 mã có thể kích hoạt lại (0008, 0009) · 2 mã chưa dùng nên xoá cứng được (0008, 0009, 0010) · 7 mã đã dùng nên chỉ sửa được `label` · `nextCode()` = **0011**.