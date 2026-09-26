# PFL-002b — Tạo/Sửa danh mục (Modal)

|              |          |
|--------------|----------|
| **Loại**     | Modal    |
| **Phân hệ**  | PFL      |
| **Parent**   | PFL-001a |
| **Priority** | P0       |
| **Độ chín**  | A        |

---

## 1. Mục đích

Modal tạo mới hoặc sửa thông tin danh mục đầu tư.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **tạo hoặc sửa danh mục**, để **quản lý danh mục**.

## 3. Điều kiện vào

| Từ       | Điều kiện                 |
|----------|---------------------------|
| PFL-001a | Click "Tạo mới"           |
| PFL-001a | Click "Sửa" trên danh mục |

## 4. Bố cục (wire)

```
┌────────────────────────────────────────┐
│ Tạo danh mục mới                  ✕ │
├────────────────────────────────────────┤
│ Tên danh mục *                       │
│ [________________]                    │
│                                        │
│ Mô tả                                 │
│ [________________]                    │
│                                        │
│ Tiền tệ                               │
│ [VND          ▼]                     │
│                                        │
├────────────────────────────────────────┤
│              [Hủy]  [Tạo]           │
└────────────────────────────────────────┘
```

## 5. Trường & control

| Mã          | Nhãn         | Kiểu     | BB | Validation        |
|-------------|--------------|----------|:--:|-------------------|
| name        | Tên danh mục | Text     | ✓  | Required, max 255 |
| description | Mô tả        | Textarea |    | Optional          |
| currency    | Tiền tệ      | Select   | ✓  | Default VND       |

## 6. Hành động

| Nút         | Kết quả                  |
|-------------|--------------------------|
| **Tạo/Sửa** | POST/PUT /api/portfolios |
| **Hủy**     | Đóng modal               |
| **X**       | Đóng modal               |

## 7. API / dữ liệu

| Method | Resource            |
|--------|---------------------|
| POST   | /api/portfolios     |
| PUT    | /api/portfolios/:id |

## 8. Validation

- `name`: Required, max 255 chars
- `currency`: Required, default VND

## 9. Empty / Error

| State            | Copy                       |
|------------------|----------------------------|
| Validation error | "Tên danh mục là bắt buộc" |
| API error        | "Đã xảy ra lỗi khi lưu"    |
| Success          | Đóng modal, reload PFL-001 |

## 10. Liên kết

- Parent: [PFL-001a](../001/a/SPEC.md)
