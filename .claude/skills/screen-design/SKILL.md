# SCREEN DESIGN SKILL — Thống nhất thiết kế

## MỤC LỤC
1. [Cấu trúc thư mục](#1-cấu-trúc-thư-mục)
2. [Quy ước mã hóa](#2-quy-ước-mã-hóa)
3. [Mỗi màn hình cần có](#3-mỗi-màn-hình-cần-có)
4. [SPEC.md template](#4-specmd-template)
5. [i18n template](#5-i18n-template)
6. [Quy trình thiết kế](#6-quy-trình-thiết-kế)

---

## 1. CẤU TRÚC THƯ MỤC

```
.claude/screens/{CONTEXT}/{NUMBER}/{SECTION}/

Ví dụ:
.claude/screens/HOM/001/a/      → HOM-001 Màn chính
.claude/screens/HOM/001/b/      → HOM-001 Tab/Modal con
.claude/screens/PFL/001/a/      → PFL-001 Màn chính
.claude/screens/PFL/001/b/      → PFL-001 Tab/Modal con
.claude/screens/SEC/001/a/      → SEC-001 Màn chính
```

### Context Prefix (thống nhất)
| Context | Prefix |
|---------|--------|
| Home | HOM |
| Portfolio | PFL |
| Securities | SEC |
| Orders | ORD |
| Tax | TAX |
| Accounts | ACC |
| Analytics | ANL |
| Settings | SET |

---

## 2. QUY ƯỚC MÃ HÓA

### Screen ID
```
HOM-001     → HOM-001 (giữ dấu gạch)
PFL-001     → PFL-001
SEC-001     → SEC-001
```

### Section Convention
```
Section a   = MÀN CHÍNH (Parent)
Section b, c, d... = Tab/Modal con

HOM-001a    → Màn chính của HOM-001
HOM-001b    → Tab/Modal con của HOM-001
HOM-001c    → Tab/Modal con khác

HOM-002a    → KHÔNG CÓ - a luôn là màn chính của screen đó
HOM-002b    → Tab/Modal con của HOM-002
```

### I18N Key Convention
```
Không có a, b, c trong I18N key
Chỉ dùng số

HOM-001     → Screen name
HOM-001_1   → Section 1
HOM-001_2   → Section 2
HOM-001_2_1 → Item 1 in section 2

KHÔNG: HOM-001_1a, HOM-001_1b
CÓ:   HOM-001_1, HOM-001_2
```

---

## 3. MỖI MÀN HÌNH CẦN CÓ

```
{Context}/{Number}/{Section}/
├── SPEC.md              # BA spec (bắt buộc)
├── {home-001}.html     # HTML wireframe
├── domain/
│   └── design.md       # Domain design
├── entity/
│   └── design.md       # Entity design
└── i18n/
    ├── vi.json
    └── en.json
```

---

## 4. SPEC.md TEMPLATE

```markdown
# {CONTEXT}-{NUMBER} — {Screen Name}

| | |
|--|--|
| **Loại** | Main / Modal / Tab |
| **Phân hệ** | {CONTEXT} |
| **Parent** | {parent-screen-if-modal} |
| **Menu** | {menu-location} |
| **Priority** | P0 / P1 / P2 / P3 |
| **Độ chín** | A / B / C / D |

---

## 1. Mục đích (1–2 câu)

{Mô tả ngắn màn hình làm gì}

## 2. User story

> Là **{persona}**, tôi muốn **{hành động}**, để **{mục đích}**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| Menu | Có quyền | {screen-id} |
| ... | ... | ... |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────┐
│ Header                                               │
├─────────────────────────────────────────────────────────┤
│ {SECTION-1}                                          │
│ ...                                                  │
├─────────────────────────────────────────────────────────┤
│ {SECTION-2}                                          │
│ ...                                                  │
└─────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn | Kiểu | BB | Nguồn |
|----|-------|------|:--:|--------|
| field1 | Nhãn 1 | Text | ✓ | API |

## 6. Table · Chart

| | Giá trị |
|--|---------|
| AnalysisMode | RANGE |
| Grain | M |
| Horizon | 12 |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| Submit | Save | Edit |

## 8. Quy tắc & validation

### 8.1 Validation rules
- Rule 1
- Rule 2

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | /api/{resource} |
| POST | /api/{resource} |

## 10. Empty / Error

| State | Copy |
|-------|------|
| No data | "Không có dữ liệu" |
| Error | "Đã xảy ra lỗi" |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-01 | ... | ... | ... |

## 12. Liên kết

- Parent: {link}
- Related: {link}
```

---

## 5. I18N TEMPLATE

### vi.json
```json
{
  "screenId": "{CONTEXT}-{NUMBER}",
  "screenName": "{Screen Name}",
  "fields": {
    "field1": "Nhãn 1",
    "field2": "Nhãn 2"
  },
  "messages": {
    "loading": "Đang tải...",
    "error": "Đã xảy ra lỗi",
    "noData": "Không có dữ liệu",
    "save": "Lưu",
    "cancel": "Hủy",
    "delete": "Xóa",
    "edit": "Sửa",
    "add": "Thêm",
    "export": "Xuất Excel",
    "refresh": "Làm mới",
    "confirm": "Xác nhận"
  },
  "sections": {
    "section1": "Phần 1",
    "section2": "Phần 2"
  },
  "ENUM": {
    "STATUS": {
      "ACTIVE": "Hoạt động",
      "INACTIVE": "Không hoạt động"
    }
  }
}
```

### en.json
```json
{
  "screenId": "{CONTEXT}-{NUMBER}",
  "screenName": "{Screen Name}",
  "fields": {
    "field1": "Label 1",
    "field2": "Label 2"
  },
  "messages": {
    "loading": "Loading...",
    "error": "An error occurred",
    "noData": "No data",
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "edit": "Edit",
    "add": "Add",
    "export": "Export Excel",
    "refresh": "Refresh",
    "confirm": "Confirm"
  },
  "sections": {
    "section1": "Section 1",
    "section2": "Section 2"
  },
  "ENUM": {
    "STATUS": {
      "ACTIVE": "Active",
      "INACTIVE": "Inactive"
    }
  }
}
```

---

## 6. QUY TRÌNH THIẾT KẾ

### Bước 1: Tạo cấu trúc
```bash
mkdir -p .claude/screens/{CONTEXT}/{NUMBER}/{a,b,c}/
```

### Bước 2: Viết SPEC.md
Theo template ở trên

### Bước 3: Thiết kế HTML
- Wireframe đơn giản
- Dùng CSS variables thống nhất

### Bước 4: Domain/Entity Design
- design.md cho mỗi

### Bước 5: I18N
- vi.json + en.json

---

## CSS VARIABLES THỐNG NHẤT

```css
:root {
  --primary: #2563eb;
  --primary-dark: #1d4ed8;
  --success: #16a34a;
  --danger: #dc2626;
  --warning: #d97706;
  --bg: #f8fafc;
  --card-bg: #ffffff;
  --border: #e2e8f0;
  --text: #1e293b;
  --text-light: #64748b;
}
```

---

## ➡️ NEXT

Gõ **"thiết kế {CONTEXT}"** → Bắt đầu thiết kế màn hình mới
