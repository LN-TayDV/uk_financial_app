# T12: REPLACE ALERT/PROMPT VỚI I18N

**Độ khó:** ⭐⭐ Dễ
**Thời gian:** 10-15 phút
**Yêu cầu:** T04 PASS
**Mục tiêu:** Di chuyển text trong alert()/prompt() qua i18n.

---

## NHIỆM VỤ

Từ output T04, lấy 20 file có nhiều alert() nhất.

### Quy tắc quan trọng

**KHÔNG tự tạo composable** (như `useAlert`, `usePrompt`). Nếu composable đã có sẵn → dùng. Nếu chưa có → chỉ audit + sửa signature i18n, KHÔNG thay đổi logic.

### Bước 1: Check composable có sẵn

```bash
cd .claude\screens\prototype
ls src\composables\ 2>/dev/null
grep -l "useAlert\|usePrompt\|showAlert\|showPrompt" src\composables\*.ts 2>/dev/null
```

Nếu KHÔNG có → ghi vào log: "No alert composable exists, will leave alert() in place but move text to i18n."

### Bước 2: Với mỗi file (có alert())

Cho mỗi file:
- `alert('text cứng')` → `alert(t('KEY_MSG'))` (giữ nguyên alert)
- `prompt('msg', default)` → `prompt(t('KEY_MSG'), default)`
- Key mới thêm vào i18n object (pattern: `<FILE_ID>_ALERT_<NN>`)

### Bước 3: Với file có composable

Nếu composable tồn tại:
- `alert('msg')` → `showAlert(t('KEY_MSG'))`
- `prompt('msg', def)` → `showPrompt(t('KEY_MSG'), def)`
- Import composable nếu chưa có

### Bước 4: Verify

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit
```

### Bước 5: Final

```bash
npx vitest run
```

## GIỚI HẠN

- **20 file** có nhiều alert() nhất
- **100 thay đổi** tối đa

## GHI KẾT QUẢ

`logs\T12.txt`:
```
Composable available: yes/no
Files modified: <list>
Keys added: <count>
Files skipped (no composable + alert kept): <list>
vue-tsc: 0 errors
vitest: 46 passed
```

**KHÔNG tự tạo composable. CHỈ i18n-ize text trong alert/prompt.**
