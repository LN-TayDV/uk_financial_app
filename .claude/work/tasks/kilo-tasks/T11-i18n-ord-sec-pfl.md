# T11: FIX I18N TRONG ORD/SEC/PFL VIEWS

**Độ khó:** ⭐⭐⭐ Trung bình
**Thời gian:** 20-30 phút
**Yêu cầu:** T10 PASS
**Mục tiêu:** Tiếp tục di chuyển hardcoded strings sang i18n ở 3 folder Investment.

---

## NHIỆM VỤ

Tương tự T10, áp dụng cho 3 folder:
- `src\views\ord\`
- `src\views\sec\`
- `src\views\pfl\`

### Bước 1: Tìm file có nhiều hardcoded

```bash
cd .claude\screens\prototype
for d in ord sec pfl; do
  echo "=== $d ==="
  grep -rl "'.*[áàảãạăắằẳẵặâấầẩẫậéèẻẽẹ][^']*'" "src\views\$d" 2>/dev/null
done
```

### Bước 2: Sửa theo quy tắc T10

Cho mỗi file:
1. Đọc `index.vue`, tìm hardcoded text
2. Đọc `*.vm.ts`, tìm i18n object
3. Thêm key mới (pattern `<FILE_ID>_<NN>`)
4. Replace trong vue
5. **KHÔNG** xóa text cũ

### Bước 3: Verify mỗi 3 file

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit
```

### Bước 4: Final

```bash
npx vitest run
```

## GIỚI HẠN

- **15 file** tổng (chia đều 5 mỗi folder)
- **75 thay đổi** (5 keys/file trung bình)
- Nếu đến giới hạn → dừng, ghi "T11 partial"

## GHI KẾT QUẢ

`logs\T11.txt`:
```
Files modified: <list theo folder>
Keys added: <count>
vue-tsc: 0 errors
vitest: 46 passed
```

**KHÔNG đổi ngữ nghĩa. KHÔNG đụng ACC/APA/CAS/... (folder khác).**
