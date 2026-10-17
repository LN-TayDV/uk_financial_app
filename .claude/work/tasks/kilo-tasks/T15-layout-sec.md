# T15: APPLY LAYOUT CHUẨN TỚI 3 SEC SCREENS

**Độ khó:** ⭐⭐⭐ Trung bình
**Thời gian:** 20-30 phút
**Yêu cầu:** T14 PASS
**Mục tiêu:** Tương tự T14, áp dụng cho 3 file SEC.

---

## NHIỆM VỤ

3 file mục tiêu (chọn 3 trong 4):
- `src/views/sec/001/a/index.vue` (Securities list)
- `src/views/sec/002/a/index.vue` (Securities detail)
- `src/views/sec/002/b/index.vue` (Securities holdings)
- `src/views/sec/003/a/index.vue` (Securities search) — skip nếu cần

### Pattern & Quy tắc

Giống T14 hoàn toàn:
- Action Toolbar (New, Export)
- Filter Toolbar (Search, Industry filter, Exchange filter)
- Data Table (sticky header, click row → detail)
- KHÔNG button Xem/Sửa/Xóa per row
- Detail panel bên cạnh khi click

### Bước 1: Template reference

Đọc `src/views/dat/200/a/index.vue` + `dat200.style.css` để copy pattern.

### Bước 2: SEC-specific

Securities có thêm concept:
- Industry (sector)
- Exchange (HOSE/HNX/UPCOM)
- Market cap
- Industry beta (từ FKB MTX-RISK-008)

Có thể thêm filter Industry/Exchange nếu chưa có.

### Bước 3: Verify

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
npx vite build        # PASS
```

## GIỚI HẠN

- **3 file**
- Mỗi file: tối đa 200 dòng sửa

## GHI KẾT QUẢ

`logs\T15.txt`:
```
Files modified: <list>
Lines added/removed: <count>
vue-tsc: 0 errors
vite build: PASS
```

**KHÔNG thêm bulk action. KHÔNG sửa VM logic. CHỈ layout.**
