# 📐 SCREEN DESIGN PATTERN GUIDE

## 1. SET Pattern (Màn Cài đặt / Settings)

### Đặc điểm
- Màn quản lý danh sách + chi tiết
- CRUD operations cơ bản

### Cấu trúc
```
┌─────────────────────────────────────────────────────────┐
│ FUNCTION AREA                                          │
│ [ + Tạo mới ] [ Đăng ký ] [ Xóa ]                  │
├─────────────────────────────────────────────────────────┤
│ CONTENT AREA (padding: 1px)                          │
│ ┌─────────────────┐ ┌──────────────────────────────┐ │
│ │ TABLE           │ │ DETAIL FORM                  │ │
│ │ (3-4 columns)  │ │ (vertical: label + input)    │ │
│ │                 │ │                              │ │
│ │ Mã | Tên | TT  │ │ Label:                      │ │
│ │ VCB-001|...|✓ │ │ [Input                       ] │
│ │ VCB-002|...|✓ │ │                              │ │
│ │                 │ │ Label:                      │ │
│ │                 │ │ [Input                       ] │
│ └─────────────────┘ └──────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Rules
- ✅ Function Area: chỉ buttons
- ✅ Table: 3-4 columns tối đa
- ✅ Detail Form: vertical layout
- ✅ Không border giữa các panel
- ✅ Content Area: padding 1px, gap 16px
- ✅ Không tiêu đề panel
- ❌ Không để content dính mép

---

## 2. MODAL Pattern (Popup nhỏ)

### Đặc điểm
- Thao tác nhanh, không cần full screen
- Confirm dialog, quick edit

### Cấu trúc
```
┌──────────────────────────────────────┐
│ Title                    [×]         │
├──────────────────────────────────────┤
│ Content...                          │
│                                      │
├──────────────────────────────────────┤
│              [Cancel] [Confirm]      │
└──────────────────────────────────────┘
```

### Rules
- Header: title + close button
- Body: nội dung ngắn gọn
- Footer: action buttons (Cancel | Confirm)

---

## 3. TAB Pattern (Màn có nhiều phần)

### Đặc điểm
- Một đối tượng có nhiều khía cạnh
- Ví dụ: Account có Tab "Thông tin", "Giao dịch", "Lịch sử"

### Cấu trúc
```
┌─────────────────────────────────────────────────────────┐
│ FUNCTION AREA                                          │
│ [ + Tạo mới ] [ Đăng ký ] [ Xóa ]                  │
├─────────────────────────────────────────────────────────┤
│ TABS: [Thông tin] [Giao dịch] [Lịch sử]            │
├─────────────────────────────────────────────────────────┤
│ CONTENT                                                │
│ Tab nội dung...                                        │
│                                                      │
│                                                      │
└─────────────────────────────────────────────────────────┘
```

### Rules
- Tabs nằm ngang
- Active tab được highlight
- Mỗi tab là một phần độc lập

---

## 4. WIZARD Pattern (Màn thực thi nhiều bước)

### Đặc điểm
- Quy trình nhiều bước (setup, configure, confirm)
- Ví dụ: Tạo tài khoản mới, Import data

### Cấu trúc
```
┌─────────────────────────────────────────────────────────┐
│ STEP INDICATOR                                         │
│ [●Step1] ── [○Step2] ── [○Step3] ── [○Step4]       │
├─────────────────────────────────────────────────────────┤
│ CONTENT                                                │
│ Step 2: Cấu hình                                      │
│                                                      │
│ Label: [Input                                        ] │
│ Label: [Input                                        ] │
│                                                      │
├─────────────────────────────────────────────────────────┤
│                    [Back] [Next →]                    │
└─────────────────────────────────────────────────────────┘
```

### Rules
- Step indicator ở trên
- Mỗi step là một form
- Navigation: Back | Next/Finish

---

## 5. INQUIRY Pattern (Màn tra cứu)

### Đặc điểm
- Filter nhiều, kết quả dạng table
- Không có detail panel

### Cấu trúc
```
┌─────────────────────────────────────────────────────────┐
│ FUNCTION AREA                                          │
│ [Export] [Refresh]                                     │
├─────────────────────────────────────────────────────────┤
│ FILTER BAR                                             │
│ [Filter1 ▼] [Filter2 ▼] [Filter3    ] [Search]       │
├─────────────────────────────────────────────────────────┤
│ RESULTS TABLE                                          │
│ Col1 | Col2 | Col3 | Col4 | Col5 | Col6             │
│ ─────────────────────────────────────────────────────  │
│ Data...                                                │
│                                                      │
│ Total: 100 rows | Page 1/10                          │
└─────────────────────────────────────────────────────────┘
```

---

## 6. DASHBOARD Pattern (Màn tổng quan)

### Đặc điểm
- KPIs, charts, summary
- Home screen

### Cấu trúc
```
┌─────────────────────────────────────────────────────────┐
│ HEADER / KPIs                                          │
│ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐          │
│ │ KPI 1  │ │ KPI 2  │ │ KPI 3  │ │ KPI 4  │          │
│ │ 1.2M   │ │ 85%    │ │ 3.5T   │ │ +12%   │          │
│ └────────┘ └────────┘ └────────┘ └────────┘          │
├─────────────────────────────────────────────────────────┤
│ CHARTS                                                 │
│ ┌─────────────────────┐ ┌─────────────────────┐      │
│ │ Chart 1             │ │ Chart 2             │      │
│ └─────────────────────┘ └─────────────────────┘      │
├─────────────────────────────────────────────────────────┤
│ DETAIL TABLE                                           │
│ ...                                                    │
└─────────────────────────────────────────────────────────┘
```

---

## 7. PAIR Pattern (Bảng + Biểu đồ)

### Đặc điểm
- Table bên trái, Chart bên phải
- So sánh trực quan

### Cấu trúc
```
┌─────────────────────────────────────────────────────────┐
│ FUNCTION AREA                                          │
│ [ + Tạo mới ] [ Đăng ký ] [ Xóa ]                  │
├─────────────────────────────────────────────────────────┤
│ CONTENT (2 columns)                                   │
│ ┌──────────────────────┐ ┌──────────────────────────┐ │
│ │ TABLE               │ │ CHART                   │ │
│ │                     │ │                         │ │
│ │ Data...            │ │    [Chart Area]        │ │
│ │                     │ │                         │ │
│ └──────────────────────┘ └──────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

## Quick Reference

| Screen Type | Pattern | Khi nào dùng |
|-------------|---------|---------------|
| Settings/Setup | SET | CRUD list + detail |
| Quick action | MODAL | Confirm, quick edit |
| Multi-aspect | TAB | Nhiều tabs cho 1 object |
| Multi-step | WIZARD | Setup, wizard flow |
| Search/Report | INQUIRY | Filter + results |
| Overview | DASHBOARD | KPIs, summary |
| Analysis | PAIR | Table + Chart |

---

## Checklist khi thiết kế màn mới

- [ ] Chọn pattern phù hợp
- [ ] Function Area: buttons nào?
- [ ] Content: table columns? Form fields?
- [ ] Margins: không dính mép
- [ ] Padding: 1px cho content area
- [ ] No unnecessary borders
