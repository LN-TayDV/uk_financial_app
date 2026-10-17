# T10: FIX I18N TRONG ACC VIEWS

**Độ khó:** ⭐⭐⭐ Trung bình
**Thời gian:** 15-20 phút
**Yêu cầu:** T03 PASS
**Mục tiêu:** Di chuyển text cứng trong ACC folder qua i18n (vi + en).

---

## NHIỆM VỤ

Từ output T03, lấy top 10 file ACC có nhiều hardcoded strings nhất.
Với mỗi file:
1. Thêm key mới vào `i18n.vi` và `i18n.en` trong `*.vm.ts` (cùng folder)
2. Trong `index.vue`: thay `'hardcoded text'` bằng `{{ t('NEW_KEY') }}`
3. **KHÔNG** đổi ngữ nghĩa
4. **KHÔNG** xóa text cũ trong i18n object (có thể đang dùng ở nơi khác)

### Bước 1: Liệt kê file

```bash
cd .claude\screens\prototype
# Tìm 10 file ACC có nhiều text tiếng Việt nhất
grep -rl "'.*[áàảãạăắằẳẵặâấầẩẫậéèẻẽẹ][^']*'" src\views\acc 2>/dev/null | head -10
```

### Bước 2: Với mỗi file, đọc + sửa

Cho mỗi file:
- Mở `*.vue`, tìm dòng có `'text cứng tiếng Việt'`
- Mở `*.vm.ts`, tìm `i18n.vi` và `i18n.en`
- Thêm key mới:
  ```typescript
  'ACCxxx_N': 'text gốc tiếng Việt',
  'ACCxxx_N': 'original English text (nếu đoán được)',
  ```
- Trong vue: thay `'text cứng'` bằng `{{ t('ACCxxx_N') }}`
- Nếu text đã có trong i18n → dùng lại, KHÔNG tạo key mới

### Bước 3: Quy tắc đặt key

- Pattern: `<SCREEN_ID>_<NN>` (ví dụ: `ACC001_42`, `ACC002_15`)
- Bắt đầu từ số tiếp theo sau key cao nhất hiện có trong file đó
- Nếu không biết → dùng `ACC001_99`, `ACC001_98`...

### Bước 4: Verify sau mỗi 3 file

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit
```

Phải: **0 errors**. Nếu có → dừng, fix, tiếp.

### Bước 5: Cuối cùng

```bash
cd .claude\screens\prototype
npx vitest run
```

Phải: **46 passed**.

## GIỚI HẠN

- Tối đa **10 file**
- Tối đa **50 thay đổi** (key mới + replacement)
- Nếu đến giới hạn → dừng, ghi "T10 partial: X/10 file done"

## GHI KẾT QUẢ

`logs\T10.txt`:
```
Files modified: <list>
Keys added: <count>
vue-tsc: 0 errors
vitest: 46 passed
```

**KHÔNG đổi ngữ nghĩa. KHÔNG xóa text cũ trong i18n. KHÔNG sửa SPEC.**
