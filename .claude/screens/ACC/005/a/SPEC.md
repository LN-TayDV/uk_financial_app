# ACC-005 — Description Code Master Data

> **Screen mapping**: ACC-001 (parent — cash flow detail) → ACC-005 (master-data CRUD for description codes referenced by cash flow statements)
> **Pattern**: Master-Detail S3 Admin | **Density**: D2 | **Anchor**: descriptionCodeTable
> **Domain**: Cash Flow & Liquidity Management (sub-domain: Master Data)

---

## 1. Purpose

`DescriptionCode` is the controlled vocabulary used by `CashFlowStatement.description`.
Today ACC-001 stores descriptions as free-text strings ("Chi phí cuối kỳ", "Đầu tư cổ phiếu", "Lương tháng 9", "Vay ngân hàng", ...).
This screen lets an admin register, update, soft-delete, and reactivate those codes.

## 2. Business rules

| Rule | Source |
|---|---|
| `code` is exactly 4 numeric digits (0001–9999) | INV-DESC-001 |
| `code` is unique across the catalogue | INV-DESC-002 |
| `category` must be one of Operating/Investing/Financing | INV-DESC-003 |
| A code can only be deleted (soft) if no `CashFlowStatement` references it | INV-DESC-004 |
| A code can only be reactivated if usageCount == 0 | INV-DESC-005 |
| Once a code is referenced, `isActive` is automatically `false` (soft-deleted) and cannot be edited until un-referenced | INV-DESC-006 |
| `label` is required, max 120 chars | INV-DESC-007 |
| Editing a referenced code's `label` is allowed (does not break history) | INV-DESC-008 |
| Editing a referenced code's `category` is **denied** (would change aggregation) | INV-DESC-009 |

## 3. Wireframe

```
┌────────────────────────────────────────────────────────────────────────┐
│ ACC-005 — Quản lý Danh mục Mô tả                                       │
├────────────────────────────────────────────────────────────────────────┤
│ [Tạo mới]  [Đăng ký]  [Xóa]                  [Tìm kiếm __________]   │
├──────────────────────────────────┬─────────────────────────────────────┤
│ Mã    Tên                    TT │ Phiếu đăng ký: Tạo mới              │
│ ───── ─────────────────────── ── │ [Lưu] [Hủy]                        │
│ 0001  Chi phí cuối kỳ        ĐD ├─────────────────────────────────────┤
│ 0002  Đầu tư cổ phiếu        ĐD │ Mã *:    [____]   Tên mô tả *: [__]│
│ 0003  Vay ngân hàng          ĐD │                                     │
│ 0004  Trả lương              ĐD │ Danh mục *: [___▾] Trạng thái: [__]│
│ 0005  Mua thiết bị           ĐD │                                     │
│ 0006  Thu tiền bán hàng      ĐD │ Mô tả:                              │
│ 0007  Chi trả nhà cung cấp   ĐD │ [____________________________]      │
│ 0008  Hoàn tất danh mục cũ   NĐ │                                     │
│ 0009  Dự phòng tài chính     NĐ │ Ghi chú:                            │
│ 0010  Đầu tư trái phiếu      ĐD │ [____________________________]      │
│                                  │ Đang được dùng: 0  Tạo lúc: 09:00  │
└──────────────────────────────────┴─────────────────────────────────────┘
```

**3 toolbar buttons (top):**
- Tạo mới — auto-generate next code, focus label input
- Đăng ký — save current form
- Xóa — soft-delete selected item

**3 table columns:** Mã | Tên | Trạng thái

**Form fields (right panel — pattern from "Phiếu thu"):**
- Title bar: "Phiếu đăng ký: Tạo mới" / "Phiếu đăng ký: Sửa mã 0001"
- Action bar: [Lưu] [Hủy]
- 2-col grid:
  - Row 1: Mã (readonly) | Tên mô tả * (required)
  - Row 2: Danh mục * (select, required) | Trạng thái (readonly)
- Mô tả (textarea, optional)
- Ghi chú (textarea, optional)
- Meta footer: Đang được dùng + Tạo lúc

## 4. Field & Control table

| Item             | Type          | Control   | Required | DTO                       | ALGO    |
|------------------|---------------|-----------|----------|---------------------------|---------|
| headerTitle      | DISPLAY       | h1        | —        | DescriptionCodeListVM.title| —      |
| createBtn        | COMMAND       | button    | —        | —                         | ALGO-102|
| saveBtn          | COMMAND       | button    | —        | —                         | ALGO-102/103|
| deleteBtn        | COMMAND       | button    | —        | —                         | ALGO-104|
| searchInput      | SEARCH        | text      | —        | DescriptionCodeListQuery.search| —     |
| descriptionCodeTable| DISPLAY     | table     | —        | DescriptionCodeListVM.items| —      |
| colCode          | DISPLAY       | th/td     | —        | DescriptionCode.code      | —       |
| colLabel         | DISPLAY       | th/td     | —        | DescriptionCode.label     | —       |
| colStatus        | STATUS        | badge     | —        | DescriptionCode.isActive  | —       |
| tableRow         | SELECTION     | tr        | —        | DescriptionCode.code      | —       |
| formTitle        | DISPLAY       | h3        | —        | DescriptionCode (mode)    | —       |
| formSaveBtn      | COMMAND       | button    | —        | —                         | ALGO-102/103|
| formCancelBtn    | COMMAND       | button    | —        | —                         | —       |
| codeInput        | INPUT         | readonly  | —        | DescriptionCode.code      | —       |
| labelInput       | INPUT         | text      | ✓        | DescriptionCode.label     | ALGO-102/103|
| categorySelect   | INPUT         | select    | ✓        | DescriptionCode.category  | ALGO-102/103|
| statusInput      | DISPLAY       | readonly  | —        | DescriptionCode.isActive  | —       |
| descriptionInput | INPUT         | textarea  | —        | DescriptionCode.description| —      |
| notesInput       | INPUT         | textarea  | —        | DescriptionCode.notes     | —       |
| usageBadge       | STATUS        | badge     | —        | DescriptionCode.usageCount| ALGO-105|
| metaCreated      | DISPLAY       | span      | —        | DescriptionCode.createdAt | —       |
| confirmModal     | FEEDBACK      | modal     | —        | —                         | —       |
| breadcrumb       | NAV           | nav       | —        | —                         | —       |
| emptyState       | FEEDBACK      | message   | —        | —                         | —       |
| labelError       | VALIDATION    | inline    | —        | —                         | —       |
| categoryError    | VALIDATION    | inline    | —        | —                         | —       |

**Total: 26 items. Target ≥ 25. Status: PASS.**

## 5. Domain events

| Event                       | Trigger                                       |
|-----------------------------|-----------------------------------------------|
| DescriptionCodeCreated      | ALGO-102 success                              |
| DescriptionCodeUpdated      | ALGO-103 success                              |
| DescriptionCodeDeactivated  | ALGO-104 (soft-delete) OR auto when referenced|
| DescriptionCodeReactivated  | ALGO-106 success (only when usageCount==0)    |

## 6. Invariants

- INV-DESC-001..009 as listed in §2
- INV-AGGR: `DescriptionCodeBook.count >= 0`; deleting all is allowed but at least one OPERATING code must remain (system invariant)

## 7. I18N

| Prefix     | Count | Purpose                        |
|------------|-------|--------------------------------|
| ACC005_1..50| 50    | Header, table, form, actions   |
| ACC005_ENUM| 4     | Status, mode                   |

Total: 54 keys. 2 locales (vi, en).
