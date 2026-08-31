# FIN024 — Business / Content Spec (Screen)

> SPA hash: `MAIN-FORM-01` · Role: `setting` · **Không mô tả layout** (xem `FIN024-doc.md`)  
> Depth-5: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN024 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN024 |
| SPA Hash | MAIN-FORM-01 |
| Screen Name | Công thức nào giải thích chỉ số đang xem trên màn quyết định? |
| Business Purpose | Surface `setting` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN024-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN024-001 |
| Tên | Screen question (H1) |
| Business Meaning | Câu hỏi quyết định / mục đích surface |
| Control Type | heading |
| Data Type | string |
| Source | markup |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | Công thức nào giải thích chỉ số đang xem trên màn quyết định? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN024-002 — Period label

| Field | Value |
|---|---|
| ID | FIN024-002 |
| Tên | Period label |
| Business Meaning | Kỳ dữ liệu đang xem |
| Control Type | text |
| Data Type | periodId |
| Source | FdTimeContext / data-dd-period |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | Via timebar/SET-SYS-05 |
| ReadOnly | Display |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | Quý II/2026 |
| Business Rule | — |
| Related Items | FIN024-003 |

### FIN024-003 — Table:data:1

| Field | Value |
|---|---|
| ID | FIN024-003 |
| Tên | Table:data:1 |
| Business Meaning | Bảng dữ liệu kiểm chứng |
| Control Type | grid |
| Data Type | table |
| Source | demo-series |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | # | Tên (VN) | Nhóm | Pha | Trạng thái | Phiên bản |  |
| Example | #, Tên (VN), Nhóm |
| Business Rule | — |
| Related Items | FIN024-004 |

### FIN024-004 — Col:#

| Field | Value |
|---|---|
| ID | FIN024-004 |
| Tên | Col:# |
| Business Meaning | Cột # của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-005 — Col:Tên (VN)

| Field | Value |
|---|---|
| ID | FIN024-005 |
| Tên | Col:Tên (VN) |
| Business Meaning | Cột Tên (VN) của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-006 — Col:Nhóm

| Field | Value |
|---|---|
| ID | FIN024-006 |
| Tên | Col:Nhóm |
| Business Meaning | Cột Nhóm của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-007 — Col:Pha

| Field | Value |
|---|---|
| ID | FIN024-007 |
| Tên | Col:Pha |
| Business Meaning | Cột Pha của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-008 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN024-008 |
| Tên | Col:Trạng thái |
| Business Meaning | Cột Trạng thái của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-009 — Col:Phiên bản

| Field | Value |
|---|---|
| ID | FIN024-009 |
| Tên | Col:Phiên bản |
| Business Meaning | Cột Phiên bản của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-010 — Col:

| Field | Value |
|---|---|
| ID | FIN024-010 |
| Tên | Col: |
| Business Meaning | Cột  của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-011 — Table:data:2

| Field | Value |
|---|---|
| ID | FIN024-011 |
| Tên | Table:data:2 |
| Business Meaning | Bảng dữ liệu kiểm chứng |
| Control Type | grid |
| Data Type | table |
| Source | demo-series |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | # | Tên (VN) | Nhóm | Trạng thái | Dùng ở màn |
| Example | #, Tên (VN), Nhóm |
| Business Rule | — |
| Related Items | FIN024-012 |

### FIN024-012 — Col:#

| Field | Value |
|---|---|
| ID | FIN024-012 |
| Tên | Col:# |
| Business Meaning | Cột # của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-013 — Col:Tên (VN)

| Field | Value |
|---|---|
| ID | FIN024-013 |
| Tên | Col:Tên (VN) |
| Business Meaning | Cột Tên (VN) của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-014 — Col:Nhóm

| Field | Value |
|---|---|
| ID | FIN024-014 |
| Tên | Col:Nhóm |
| Business Meaning | Cột Nhóm của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-015 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN024-015 |
| Tên | Col:Trạng thái |
| Business Meaning | Cột Trạng thái của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-016 — Col:Dùng ở màn

| Field | Value |
|---|---|
| ID | FIN024-016 |
| Tên | Col:Dùng ở màn |
| Business Meaning | Cột Dùng ở màn của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-017 — Table:data:3

| Field | Value |
|---|---|
| ID | FIN024-017 |
| Tên | Table:data:3 |
| Business Meaning | Bảng dữ liệu kiểm chứng |
| Control Type | grid |
| Data Type | table |
| Source | demo-series |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | # | Tên (VN) | Nhóm | Trạng thái | Dùng ở màn |
| Example | #, Tên (VN), Nhóm |
| Business Rule | — |
| Related Items | FIN024-018 |

### FIN024-018 — Col:#

| Field | Value |
|---|---|
| ID | FIN024-018 |
| Tên | Col:# |
| Business Meaning | Cột # của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-019 — Col:Tên (VN)

| Field | Value |
|---|---|
| ID | FIN024-019 |
| Tên | Col:Tên (VN) |
| Business Meaning | Cột Tên (VN) của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-020 — Col:Nhóm

| Field | Value |
|---|---|
| ID | FIN024-020 |
| Tên | Col:Nhóm |
| Business Meaning | Cột Nhóm của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-021 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN024-021 |
| Tên | Col:Trạng thái |
| Business Meaning | Cột Trạng thái của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-022 — Col:Dùng ở màn

| Field | Value |
|---|---|
| ID | FIN024-022 |
| Tên | Col:Dùng ở màn |
| Business Meaning | Cột Dùng ở màn của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-023 — Table:data:4

| Field | Value |
|---|---|
| ID | FIN024-023 |
| Tên | Table:data:4 |
| Business Meaning | Bảng dữ liệu kiểm chứng |
| Control Type | grid |
| Data Type | table |
| Source | demo-series |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | # | Tên (VN) | Nhóm | Trạng thái | Dùng ở màn |
| Example | #, Tên (VN), Nhóm |
| Business Rule | — |
| Related Items | FIN024-024 |

### FIN024-024 — Col:#

| Field | Value |
|---|---|
| ID | FIN024-024 |
| Tên | Col:# |
| Business Meaning | Cột # của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-025 — Col:Tên (VN)

| Field | Value |
|---|---|
| ID | FIN024-025 |
| Tên | Col:Tên (VN) |
| Business Meaning | Cột Tên (VN) của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-026 — Col:Nhóm

| Field | Value |
|---|---|
| ID | FIN024-026 |
| Tên | Col:Nhóm |
| Business Meaning | Cột Nhóm của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-027 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN024-027 |
| Tên | Col:Trạng thái |
| Business Meaning | Cột Trạng thái của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-028 — Col:Dùng ở màn

| Field | Value |
|---|---|
| ID | FIN024-028 |
| Tên | Col:Dùng ở màn |
| Business Meaning | Cột Dùng ở màn của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-029 — Table:data:5

| Field | Value |
|---|---|
| ID | FIN024-029 |
| Tên | Table:data:5 |
| Business Meaning | Bảng dữ liệu kiểm chứng |
| Control Type | grid |
| Data Type | table |
| Source | demo-series |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | # | Tên (VN) | Nhóm | Trạng thái | Ghi chú |
| Example | #, Tên (VN), Nhóm |
| Business Rule | — |
| Related Items | FIN024-030 |

### FIN024-030 — Col:#

| Field | Value |
|---|---|
| ID | FIN024-030 |
| Tên | Col:# |
| Business Meaning | Cột # của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-031 — Col:Tên (VN)

| Field | Value |
|---|---|
| ID | FIN024-031 |
| Tên | Col:Tên (VN) |
| Business Meaning | Cột Tên (VN) của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-032 — Col:Nhóm

| Field | Value |
|---|---|
| ID | FIN024-032 |
| Tên | Col:Nhóm |
| Business Meaning | Cột Nhóm của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-033 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN024-033 |
| Tên | Col:Trạng thái |
| Business Meaning | Cột Trạng thái của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-034 — Col:Ghi chú

| Field | Value |
|---|---|
| ID | FIN024-034 |
| Tên | Col:Ghi chú |
| Business Meaning | Cột Ghi chú của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-035 — Table:data:6

| Field | Value |
|---|---|
| ID | FIN024-035 |
| Tên | Table:data:6 |
| Business Meaning | Bảng dữ liệu kiểm chứng |
| Control Type | grid |
| Data Type | table |
| Source | demo-series |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | # | Tên (VN) | Nhóm | Trạng thái | Dùng ở màn |
| Example | #, Tên (VN), Nhóm |
| Business Rule | — |
| Related Items | — |

### FIN024-036 — Col:#

| Field | Value |
|---|---|
| ID | FIN024-036 |
| Tên | Col:# |
| Business Meaning | Cột # của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-037 — Col:Tên (VN)

| Field | Value |
|---|---|
| ID | FIN024-037 |
| Tên | Col:Tên (VN) |
| Business Meaning | Cột Tên (VN) của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-038 — Col:Nhóm

| Field | Value |
|---|---|
| ID | FIN024-038 |
| Tên | Col:Nhóm |
| Business Meaning | Cột Nhóm của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-039 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN024-039 |
| Tên | Col:Trạng thái |
| Business Meaning | Cột Trạng thái của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN024-040 — Col:Dùng ở màn

| Field | Value |
|---|---|
| ID | FIN024-040 |
| Tên | Col:Dùng ở màn |
| Business Meaning | Cột Dùng ở màn của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |


---

## Business Actions

### Action — NavigateIn

| Field | Value |
|---|---|
| Action Name | NavigateIn |
| Trigger | hash #MAIN-FORM-01 / sidebar |
| Input | screen id |
| Business Logic | Activate screen-section; declutter; refresh ProductModals |
| Validation | — |
| Output | L1 rendered |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:2026-Q2 ✎

| Field | Value |
|---|---|
| Action Name | button:2026-Q2 ✎ |
| Trigger | a «2026-Q2 ✎» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:← Tình hình &amp; rủi ro

| Field | Value |
|---|---|
| Action Name | button:← Tình hình &amp; rủi ro |
| Trigger | a «← Tình hình &amp; rủi ro» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Giải thích chỉ số

| Field | Value |
|---|---|
| Action Name | button:Giải thích chỉ số |
| Trigger | a «Giải thích chỉ số» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Danh mục đầy đủ

| Field | Value |
|---|---|
| Action Name | button:Danh mục đầy đủ |
| Trigger | button «Danh mục đầy đủ» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Báo cáo &amp; Ross cơ bản #1–70

| Field | Value |
|---|---|
| Action Name | button:Báo cáo &amp; Ross cơ bản #1–70 |
| Trigger | button «Báo cáo &amp; Ross cơ bản #1–70» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Rủi ro, vốn &amp; thuế #71–205

| Field | Value |
|---|---|
| Action Name | button:Rủi ro, vốn &amp; thuế #71–205 |
| Trigger | button «Rủi ro, vốn &amp; thuế #71–205» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Danh mục &amp; định giá #206–405

| Field | Value |
|---|---|
| Action Name | button:Danh mục &amp; định giá #206–405 |
| Trigger | button «Danh mục &amp; định giá #206–405» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tài chính học thuật #406–455

| Field | Value |
|---|---|
| Action Name | button:Tài chính học thuật #406–455 |
| Trigger | button «Tài chính học thuật #406–455» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Cơ cấu vốn &amp; kịch bản #456–510

| Field | Value |
|---|---|
| Action Name | button:Cơ cấu vốn &amp; kịch bản #456–510 |
| Trigger | button «Cơ cấu vốn &amp; kịch bản #456–510» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Lộ trình

| Field | Value |
|---|---|
| Action Name | button:Lộ trình |
| Trigger | button «Lộ trình» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem lộ trình

| Field | Value |
|---|---|
| Action Name | button:Xem lộ trình |
| Trigger | button «Xem lộ trình» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | button «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | button «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | button «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | button «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | button «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | button «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | button «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | button «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | button «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | button «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tính

| Field | Value |
|---|---|
| Action Name | button:Tính |
| Trigger | a «Tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Tính thử

| Field | Value |
|---|---|
| Action Name | primary:Tính thử |
| Trigger | button «Tính thử» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem CFO-01

| Field | Value |
|---|---|
| Action Name | button:Xem CFO-01 |
| Trigger | a «Xem CFO-01» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Nhân bản

| Field | Value |
|---|---|
| Action Name | button:Nhân bản |
| Trigger | a «Nhân bản» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Đóng băng

| Field | Value |
|---|---|
| Action Name | button:Đóng băng |
| Trigger | button «Đóng băng» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CF-02

| Field | Value |
|---|---|
| Action Name | button:CF-02 |
| Trigger | a «CF-02» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:HOME-00

| Field | Value |
|---|---|
| Action Name | button:HOME-00 |
| Trigger | a «HOME-00» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CF-01

| Field | Value |
|---|---|
| Action Name | button:CF-01 |
| Trigger | a «CF-01» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CF-01

| Field | Value |
|---|---|
| Action Name | button:CF-01 |
| Trigger | a «CF-01» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:APAR-01

| Field | Value |
|---|---|
| Action Name | button:APAR-01 |
| Trigger | a «APAR-01» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:APAR-02

| Field | Value |
|---|---|
| Action Name | button:APAR-02 |
| Trigger | a «APAR-02» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CFO-01

| Field | Value |
|---|---|
| Action Name | button:CFO-01 |
| Trigger | a «CFO-01» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CFO-03

| Field | Value |
|---|---|
| Action Name | button:CFO-03 |
| Trigger | a «CFO-03» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:SET-CFO-01

| Field | Value |
|---|---|
| Action Name | button:SET-CFO-01 |
| Trigger | a «SET-CFO-01» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CFO-02

| Field | Value |
|---|---|
| Action Name | button:CFO-02 |
| Trigger | a «CFO-02» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CFO-01

| Field | Value |
|---|---|
| Action Name | button:CFO-01 |
| Trigger | a «CFO-01» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CFO-02

| Field | Value |
|---|---|
| Action Name | button:CFO-02 |
| Trigger | a «CFO-02» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:SET-CFO-02

| Field | Value |
|---|---|
| Action Name | button:SET-CFO-02 |
| Trigger | a «SET-CFO-02» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:SET-CFO-02

| Field | Value |
|---|---|
| Action Name | button:SET-CFO-02 |
| Trigger | a «SET-CFO-02» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CFO-04

| Field | Value |
|---|---|
| Action Name | button:CFO-04 |
| Trigger | a «CFO-04» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CFO-04

| Field | Value |
|---|---|
| Action Name | button:CFO-04 |
| Trigger | a «CFO-04» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:CFO-04

| Field | Value |
|---|---|
| Action Name | button:CFO-04 |
| Trigger | a «CFO-04» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:MAIN-CFO-01

| Field | Value |
|---|---|
| Action Name | button:MAIN-CFO-01 |
| Trigger | a «MAIN-CFO-01» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |


---

## Business Workflow

NavigateIn
↓
Validate route + role chrome
↓
Load demo dataset for periodId
↓
Map → Position / tables
↓
Compute status badges
↓
Update View (L1)
↓
Save Cache (FdTimeContext / section memory)
↓
Return Result (ready)

TimeApply (if any)
↓
Validate range
↓
Reload series slice
↓
Recalc derived metrics
↓
Update View
↓
Return Result

---

## Data Interaction

No cross-field demo interactions beyond NavigateIn.

### Modal handoff (không “đồng bộ”)

| Direction | Trigger | Data | Mapping | Refresh | Conflict | Rollback |
|-----------|---------|------|---------|---------|----------|----------|
| Screen → FIN024A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN024B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN024C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

---

## State Management

| State | UI effect |
|-------|-----------|
| Loading | Time status busy; tables optionally skeleton |
| Ready | Content interactive |
| DirtyTime | Preset/controls changed trước Apply |
| Applied | After TimeApply |
| ModalOpen-* | L1 inert under overlay; modal has own state |
| Failed | Error status on timebar |
| Readonly | Demo tables readonly |

---

## Validation Rules

| Layer | Rule |
|-------|------|
| Frontend | from ≤ to; grain allowed; slider min/max |
| Backend | N/A demo (client) |
| Cross Field | RANGE requires from+to |
| Business | Domain series length (CF 13W / APAR 24M / CFO 8Q) |
| Permission | Action hidden if role < viewer (prod) |

---

## Error Messages

| Trigger | Code | Message | Recovery |
|---------|------|---------|----------|
| from > to | ERR_TIME_RANGE | Khoảng thời gian không hợp lệ | Sửa from/to rồi Áp dụng |
| Missing period | ERR_PERIOD | Chưa chọn kỳ | Mở SET-SYS-05 / asOf |
| Chart fail | ERR_CHART | Không vẽ được biểu đồ | Resize / reload |

---

## Business Rules

1. Role `setting` quyết định chrome (không gắn Decision giả lên Setting).  
2. L1 không hash-jump (R5).  
3. Evidence/sim không nằm active L1 khi đã park (R17).  
4. Neo CT chỉ attribute / Explain — không jargon L1 (R16).  
5. Spec pack này độc lập với modal packs FIN024A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/MAIN-FORM-01` | Structure + demo rows |
| screen.js (nếu có) | Sim formulas |
| FdTimeContext | period / grain / range |
| formulas-map (#n) | CT neo |
| Local state | section memory |
| Cache | browser memory session |

---

## Events

| Event | Handler intent |
|-------|----------------|
| onLoad | declutter + refresh |
| onHashChange | NavigateIn |
| onClick Apply | TimeApply |
| onClick open-* | Open modal pack |
| onChange time controls | DirtyTime |
| onResize | fit tables/charts |
| onClose modal | drop modal state |

---

## CRUD Matrix

| Item | C | R | U | D | Execute | Approve |
|------|---|---|---|---|---------|---------|
| Position rows | — | ✓ | — | — | — | — |
| Time fields | — | ✓ | ✓ | — | Apply | — |
| Sim sliders | — | ✓ | ✓ (modal) | — | Recalc | — |
| Evidence tables | — | ✓ | — | — | Export* | — |

\* Export chỉ khi surface có action Xuất.

---

## Dependency Matrix

Time controls → TimeApply → Grids → Charts → Status  
OpenSim → Modal FIN024B state (independent)  
OpenSupport → Modal FIN024C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)
