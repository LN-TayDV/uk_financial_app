# T03: AUDIT i18n HARDCODED STRINGS

**Độ khó:** ⭐⭐ Dễ
**Thời gian:** 3-5 phút
**Yêu cầu:** T02 PASS
**Mục tiêu:** Đếm và liệt kê text cứng trong template (chưa qua t()).

---

## NHIỆM VỤ

Dùng ripgrep/grep tìm text cứng trong template Vue. Ghi vào:
`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\tasks\kilo-tasks\logs\T03-i18n-audit.txt`

---

### Bước 1: Tìm text cứng trong `<template>`

```bash
cd .claude\screens\prototype

# Pattern: text tiếng Việt/Anh không qua t() — chỉ trong <template>
# Tìm tất cả: >'some text'<  hoặc >"some text"<
# (heuristic: chữ cái đầu viết hoa, length > 2, không phải binding)

rg --no-heading -n ">[A-Z\u00C0-\u017F][^<>'\"]{2,40}<" src\views\ -t vue 2>/dev/null | head -50
```

(Nếu `rg` không có: dùng `findstr`)

```bash
cd .claude\screens\prototype
findstr /S /R /N ">[A-Z]" src\views\*.vue src\views\*\*.vue src\views\*\*.vue src\views\*\*.vue 2>nul | findstr /V "t('" | findstr /V "{{" | head -50
```

### Bước 2: Đếm tổng occurrences + group theo folder

```bash
cd .claude\screens\prototype
# Đếm tất cả file *.vue
for f in $(find src/views -name "*.vue" 2>/dev/null); do
  # Đếm số dòng có text cứng (heuristic: có dấu tiếng Việt + dấu nháy đơn)
  n=$(grep -c "'.*[áàảãạăắằẳẵặâấầẩẫậéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵđÁÀẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬÉÈẺẼẸÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴĐ].*'" "$f" 2>/dev/null || echo 0)
  if [ "$n" -gt 0 ]; then
    echo "$f: $n"
  fi
done | head -30
```

### Bước 3: Tìm text có dấu tiếng Việt không qua t()

```bash
cd .claude\screens\prototype
# Lấy 30 dòng đầu có chứa tiếng Việt có dấu
grep -rn "'[^']*[áàảãạăắằẳẵặâấầẩẫậéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵđ][^']*'" src\views\ -t vue 2>/dev/null | head -30
```

## OUTPUT MẪU

```
=== TOTAL HARD-CODED STRINGS IN TEMPLATE ===
Total occurrences: 247
Top files:
  src/views/acc/001/a/index.vue: 18
  src/views/sec/002/a/index.vue: 15
  src/views/ord/001/a/index.vue: 12
  ...

=== VIETNAMESE STRINGS NOT VIA t() ===
src/views/acc/001/a/index.vue:42: 'Tổng quan'
src/views/acc/001/a/index.vue:88: 'Phân tích xu hướng'
...
```

## NẾU LỖI

| Lỗi | Cách xử lý |
|-----|------------|
| `rg: command not found` | Dùng `findstr` (Windows) hoặc `grep` |
| Pattern regex không match | Đơn giản hóa: chỉ cần tìm text tiếng Việt có dấu + dấu nháy đơn |
| Quá nhiều (>1000 dòng) | Head -50 là đủ, ghi "Xem chi tiết trong logs/T03-full.txt" |

**KHÔNG sửa file. CHỈ audit.**
