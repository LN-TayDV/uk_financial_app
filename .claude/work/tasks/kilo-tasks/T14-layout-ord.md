# T14: APPLY LAYOUT CHUẨN TỚI 3 ORD SCREENS

**Độ khó:** ⭐⭐⭐ Trung bình
**Thời gian:** 20-30 phút
**Yêu cầu:** T11 PASS
**Mục tiêu:** Áp dụng pattern Action Toolbar → Filter Toolbar → Data Table cho 3 file ORD.

---

## NHIỆM VỤ

3 file mục tiêu:
- `src/views/ord/001/a/index.vue` (Order list)
- `src/views/ord/002/a/index.vue` (Order detail)
- `src/views/ord/002/b/index.vue` (Order create/edit)

### Pattern chuẩn (theo MASTER §18)

Mỗi màn hình có table PHẢI theo thứ tự:

```
┌─────────────────────────────────────────┐
│ Action Toolbar                          │  ← New, Export, Bulk actions
├─────────────────────────────────────────┤
│ Filter Toolbar                          │  ← Search, Dropdown filter
├─────────────────────────────────────────┤
│ Data Table                              │  ← Sticky header, click row
│                                         │
│   click row → mở detail panel/drawer    │
│   KHÔNG có button Xem/Sửa/Xóa per row   │
└─────────────────────────────────────────┘
```

### Quy tắc quan trọng (MASTER §19)

- **KHÔNG** thêm button Xem/Sửa/Xóa trên từng row
- **CÓ** thể dùng checkbox ở đầu row nếu có selection
- **Click row** → mở detail panel hoặc navigate

### Bước 1: Đọc template có sẵn

Đọc file `src/views/dat/200/a/index.vue` (đã có pattern hoàn chỉnh). Copy CSS class structure:
- `.dat200__toolbar` (action toolbar)
- `.dat200__filters` (filter toolbar)
- `.dat200__table` (data table)
- `.dat200__detail` (detail panel)
- Badge classes (verified/pending/failed)

### Bước 2: Với mỗi file ORD

1. **Tạo file CSS riêng**: `src/views/ord/00X/a/ord00X.style.css`
   - Copy pattern từ `dat200.style.css`
   - Đổi `.dat200` thành `.ord00X`
   - Giữ nguyên class structure

2. **Sửa `index.vue`**:
   - Thêm `<template #actions>` cho Action Toolbar (nếu chưa có)
   - Thêm Filter Toolbar ngay sau
   - Đảm bảo Data Table có: sticky header, hover row, click row → detail
   - Xóa button Xem/Sửa/Xóa trên row (nếu có)
   - Thêm detail panel bên cạnh (nếu có data phù hợp)

3. **Không sửa VM** trừ khi cần thêm state cho filter/selection

### Bước 3: Verify

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
npx vite build        # PASS
```

### Bước 4: Nếu có thể

Mở preview (nếu Kilo có quyền start dev server):
```bash
npx vite --port 5180 &
sleep 5
curl -s http://localhost:5180/view/ord/001/a | head -3
```

Nếu không có preview → bỏ qua, dùng type check + build.

## GIỚI HẠN

- **3 file** (T14)
- Mỗi file: tối đa 200 dòng sửa
- **KHÔNG** thêm feature mới, chỉ layout

## GHI KẾT QUẢ

`logs\T14.txt`:
```
Files modified:
  - src/views/ord/001/a/index.vue
  - src/views/ord/001/a/ord001.style.css (new)
  - src/views/ord/002/a/index.vue
  ...
Lines added/removed: <count>
vue-tsc: 0 errors
vite build: PASS
```

**KHÔNG thêm checkbox (T17 sẽ làm). KHÔNG sửa VM logic. CHỈ layout.**
