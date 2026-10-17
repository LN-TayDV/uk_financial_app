# T03: i18N HARDCODED STRINGS — 80 VIEWS (RỦI RO CAO-TRUNG BÌNH)

**Độ khó:** ⭐⭐⭐ Trung bình
**Thời gian:** 60-90 phút
**Mục tiêu:** Di chuyển text cứng tiếng Việt/Anh trong tất cả 80 views qua i18n (vi + en).

---

## PHẠM VI: 80 views

Tất cả `src/views/**/*.vue` (template section) và `src/views/**/*.ts` (i18n object).

## BƯỚC 1: Audit

```bash
cd .claude\screens\prototype
# Đếm file có hardcoded tiếng Việt
grep -rln "'.*[áàảãạăắằẳẵặâấầẩẫậéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụướừửữựýỳỷỹỵđ][^']*'" src\views\ 2>/dev/null | wc -l
```

## BƯỚC 2: Pattern thay thế

Cho mỗi file:
1. Đọc `index.vue`, tìm text cứng `'...'`
2. Đọc `*.vm.ts`, tìm `i18n.vi` và `i18n.en`
3. Thêm key mới (nếu chưa có):
   ```typescript
   'SCREENID_NN': 'text gốc tiếng Việt',
   'SCREENID_NN': 'text gốc tiếng Anh',  // nếu đoán được
   ```
4. Trong vue: thay `'text'` bằng `{{ t('SCREENID_NN') }}`

## BƯỚC 3: Quy tắc đặt key

- Pattern: `<SCREEN_ID>_<NN>` (e.g., `ACC001_42`)
- NN bắt đầu từ số tiếp theo sau key cao nhất hiện có
- Nếu không rõ → dùng `_99`, `_98`...
- Nếu text đã có key trong i18n → DÙNG LẠI, không tạo mới

## BƯỚC 4: KHÔNG LÀM

- KHÔNG xóa text cũ trong i18n (có thể đang dùng chỗ khác)
- KHÔNG đổi ngữ nghĩa
- KHÔNG dịch sai (giữ nguyên tiếng Việt gốc)
- KHÔNG thêm key cho binding/component class

## BƯỚC 5: Verify mỗi 5 file

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
```

## BƯỚC 6: Final verify

```bash
npx vitest run        # 46 passed
npx vite build        # PASS
```

## GHI KẾT QUẢ

`logs\T03.txt`:
```
Files scanned: 80
Files with hardcoded: <N>
Files modified: <N>
Keys added (vi): <N>
Keys added (en): <N>
Hardcoded remaining: <N>
vue-tsc: 0 errors
vitest: 46 passed
```

**Nếu đến 90 phút vẫn chưa xong → DỪNG, ghi "partial: X/80 done", tiếp T04 sau.**
