# SET Pattern — Master-Detail CRUD Flow

> Nguồn: user định nghĩa qua /uk-design (2026-09-27)
> Pattern code: **PATTERN-005** — SET Master-Detail CRUD

## 1. Tổng quan

```
SET Pattern = Master (list) + Detail (create/edit) + shared form logic

Màn A (Master/List) ─── "Thêm mới" ───→ Màn B (Form/Detail - page navigation)
Màn A (Master/List) ─── "Check → Update" ──→ Modal (Form/Detail - overlay)

Màn B ≠ Modal về navigation, nhưng = Modal về form schema
```

**Điểm quan trọng:** Form schema, validation, API, business rules, permission **dùng chung** cho cả Create (Màn B) và Update (Modal).

---

## 2. Màn A — Master/List

### 2.1 Chức năng

| Chức năng | Vị trí | Mô tả |
|---|---|---|
| Thêm mới | Function area | Navigate đến Màn B |
| Import master | Function area | Import hàng loạt |
| Danh sách/Table | Primary | Hiển thị bản ghi |
| Checkbox | Mỗi row | Chọn record để Update |

### 2.2 Layout

```
┌─ Page Header ──────────────────────────────────────────────────┐
│  Tiêu đề màn                                   [Fn Area]     │
│  Breadcrumb / Meta                                          │
└──────────────────────────────────────────────────────────────┘
┌─ Function Area ──────────────────────────────────────────────┐
│  [+ Thêm mới]  [Import master]                              │
└──────────────────────────────────────────────────────────────┘
┌─ Criteria Strip ─────────────────────────────────────────────┐
│  [Tìm kiếm...]                                             │
└──────────────────────────────────────────────────────────────┘
┌─ Primary: Table ─────────────────────────────────────────────┐
│  □ | Mã | Tên | Trạng thái | ... |                    │
│  □ | 001 | A   | Active     | ... |                       │
│  □ | 002 | B   | Active     | ... |                       │
│  □ | 003 | C   | Inactive   | ... |                       │
└──────────────────────────────────────────────────────────────┘
```

### 2.3 Table với Checkbox

| Column | Ý nghĩa |
|---|---|
| Checkbox | Chọn record để Update |
| Mã | Entity identifier |
| Tên | Entity name |
| Trạng thái | Entity status |
| ... | Các cột domain |

---

## 3. Màn B — Form/Detail (Create)

### 3.1 Chức năng

| Chức năng | Vị trí | Mô tả |
|---|---|---|
| Thêm mới | Function Area | Reset form → form trắng |
| Đăng ký | Function Area | Validate → Save → quay lại Màn A |
| Xóa | Function Area | Delete current → quay lại Màn A |
| Form | Content Area | Nhập liệu theo entity structure |

### 3.2 Layout

```
┌─ Page Header ──────────────────────────────────────────────────┐
│  Thêm mới [Tên đối tượng]                                   │
│  Breadcrumb: Màn A > Thêm mới                                │
└──────────────────────────────────────────────────────────────┘
┌─ Function Area ──────────────────────────────────────────────┐
│  [Thêm mới]  [Đăng ký]  [Xóa]                            │
└──────────────────────────────────────────────────────────────┘
┌─ Content Area ────────────────────────────────────────────────┐
│  ┌─ Form ─────────────────────────────────────────────────┐ │
│  │  Field 1 (required)                                     │ │
│  │  Field 2                                                │ │
│  │  Field 3                                                │ │
│  │  ...                                                     │ │
│  └──────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

### 3.3 Form Design Principles

- **Field rõ ràng** — label đầy đủ, không dev term
- **Required field** — mark `*`, validate trước khi submit
- **Phân nhóm** — nếu form lớn, group field theo domain concept
- **Validate ngay** — real-time validation khi blur hoặc submit
- **No fake data** — mock phải consistent với domain universe

---

## 4. Modal Update (Edit)

### 4.1 Trigger

Từ Màn A: Check record → nhấn "Update" → Modal mở

### 4.2 Layout

```
┌─ Modal: Cập nhật [Tên đối tượng] ─────────────────────────┐
│  ┌─ Form ─────────────────────────────────────────────────┐ │
│  │  Field 1 (pre-filled)                                 │ │
│  │  Field 2 (pre-filled)                                 │ │
│  │  Field 3 (pre-filled)                                 │ │
│  │  ...                                                   │ │
│  └────────────────────────────────────────────────────────┘ │
│  [Hủy]                                    [Đăng ký]        │
└──────────────────────────────────────────────────────────────┘
```

### 4.3 Flow

```
Check record → Load data → Populate form → Edit → Đăng ký
                                                     ↓
                                            Validate
                                                     ↓
                                            Update DB
                                                     ↓
                                           Close Modal
                                                     ↓
                                         Refresh Màn A
```

---

## 5. Shared Form Logic

### 5.1 Dùng chung cho cả Create và Update

| Thành phần | Màn B (Create) | Modal (Update) |
|---|---|---|
| Form schema | ✅ | ✅ |
| Field definition | ✅ | ✅ |
| Validation rules | ✅ | ✅ |
| API endpoint | ✅ | ✅ |
| Business rules | ✅ | ✅ |
| Permission | ✅ | ✅ |
| **Context** | Page navigation | Overlay modal |

### 5.2 Form State

| State | Mô tả |
|---|---|
| Empty | Form trắng (Create) |
| Filled | Form pre-populated (Edit) |
| Valid | Validation pass |
| Invalid | Validation fail — show errors |
| Saving | Disable submit, show loading |
| Saved | Show success, redirect/close |

---

## 6. Validation

### 6.1 Client-side

- Required field: không trống
- Format: email, số, ngày tháng
- Range: số trong khoảng cho phép
- Duplicate: kiểm tra trùng lặp trước submit

### 6.2 Server-side

- Invariant: `creditLimit > 0`, `paymentDays ∈ [1, 365]`
- Unique constraint: partner name + type
- Permission: quyền Create/Update

---

## 7. Delete Flow

### 7.1 Từ Màn B (Form)

```
Màn B → [Xóa] → Confirmation dialog → Delete DB → Redirect Màn A
```

### 7.2 Từ Màn A (List)

```
Màn A → Check record → [Xóa] → Confirmation dialog → Delete DB → Refresh
```

### 7.3 Confirmation Dialog

- Thông báo rõ đối tượng bị xóa
- Cảnh báo hành động không thể hoàn tác
- Confirm / Cancel buttons

---

## 8. CRUD Flow Summary

```
CREATE:  Màn A → "Thêm mới" → Màn B → Nhập form → "Đăng ký" → Validate → Save → Màn A
UPDATE:  Màn A → Check → "Update" → Modal → Edit → "Đăng ký" → Validate → Update → Modal close → Màn A
DELETE:  Màn A/B → "Xóa" → Confirm → Delete → Màn A
```

---

## 9. UX Principles

### 9.1 Navigation

- Create = **page navigation** (Màn B là destination riêng)
- Edit = **modal overlay** (cùng context với list)
- Sau khi Create/Update thành công → quay lại list

### 9.2 Feedback

- Success: toast notification
- Error: inline field error + top-level message
- Loading: disable submit button + spinner

### 9.3 Keyboard

- Tab: field → field
- Enter: submit (khi không có textarea đang focus)
- Escape: close modal / cancel form

---

## 10. Relationship với SPEC.md

| SPEC section | Pattern section |
|---|---|
| §1 Mục đích | §2 Tổng quan |
| §7 Hành động | §3-4 Màn B + Modal |
| §8 Validation | §6 Validation |
| §9 API | Shared form logic |
| §10 Empty/Error | §36A Loading/Error states |

---

## 11. Reference Implementation

| Screen | Pattern role | Reference |
|---|---|---|
| APA-101 (tab A) | Màn A | `screens/APA/101/a/apa-101.html` |
| APA-101 form | Màn B / Modal | Đang implement |

**Canonical specimen:** Khi có SPEC.md hoàn chỉnh cho một SET screen — dùng làm reference.
