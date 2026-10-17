# T04: AUDIT CONSOLE.LOG / ALERT / PROMPT

**Độ khó:** ⭐ Cực dễ
**Thời gian:** 2-3 phút
**Yêu cầu:** T01 PASS
**Mục tiêu:** Đếm debug code còn sót (cần xóa/sửa).

---

## NHIỆM VỤ

Đếm console/alert/prompt trong source code. Ghi vào:
`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\tasks\kilo-tasks\logs\T04-debug-audit.txt`

---

### Bước 1: Đếm từng loại

```bash
cd .claude\screens\prototype

echo "=== console.log ===" && grep -rn "console\.log" src\views\ src\services\ src\composables\ 2>/dev/null | wc -l
echo "=== console.warn ===" && grep -rn "console\.warn" src\views\ src\services\ src\composables\ 2>/dev/null | wc -l
echo "=== console.error ===" && grep -rn "console\.error" src\views\ src\services\ src\composables\ 2>/dev/null | wc -l
echo "=== alert( ===" && grep -rn "alert(" src\views\ 2>/dev/null | wc -l
echo "=== prompt( ===" && grep -rn "prompt(" src\views\ 2>/dev/null | wc -l
echo "=== confirm( ===" && grep -rn "confirm(" src\views\ 2>/dev/null | wc -l
```

### Bước 2: Top 20 file có nhiều console.log nhất

```bash
cd .claude\screens\prototype
grep -rl "console\.log" src\views\ src\services\ src\composables\ 2>/dev/null | while read f; do
  n=$(grep -c "console\.log" "$f" 2>/dev/null)
  echo "$n $f"
done | sort -rn | head -20
```

### Bước 3: List 5 file có alert() nhiều nhất

```bash
cd .claude\screens\prototype
grep -rl "alert(" src\views\ 2>/dev/null | while read f; do
  n=$(grep -c "alert(" "$f" 2>/dev/null)
  echo "$n $f"
done | sort -rn | head -5
```

### Bước 4: List file có prompt() (cần cẩn thận vì prompt() cũng có trong browser API)

```bash
cd .claude\screens\prototype
grep -rn "prompt(" src\views\ 2>/dev/null | head -10
```

## OUTPUT MẪU

```
=== COUNTS ===
console.log:   17
console.warn:   3
console.error:  5
alert(:         41
prompt(:        8
confirm(:       2

=== TOP 20 FILES BY console.log ===
15 src/views/acc/001/a/acc001.vm.ts
12 src/views/sec/002/a/sec002.vm.ts
8  src/views/anl/001/a/anl001.vm.ts
...

=== TOP 5 FILES BY alert() ===
18 src/views/sec/002/a/sec002.vm.ts
12 src/views/ord/001/a/ord001.vm.ts
8  src/views/acc/002/a/acc002.vm.ts
...

=== PROMPT() USAGE ===
src/views/frm/102/a/frm102.vm.ts:151: const formulaCode = prompt('Mã công thức:', '')
src/views/frm/102/a/frm102.vm.ts:154: const formulaName = prompt('Tên công thức:', '')
src/views/frm/102/a/frm102.vm.ts:156: const expected = parseFloat(prompt('Giá trị kỳ vọng:', '0') || '0')
```

## NẾU LỖI

| Lỗi | Cách xử lý |
|-----|------------|
| `grep` không tìm được | Dùng `findstr /S /R "console.log" src\views\*.vue src\views\*\*.vue` |
| Quá nhiều (>10000) | Lọc: chỉ đếm file `.vue` và `.ts` trong `src/views/`, `src/services/`, `src/composables/` |

**KHÔNG sửa file. CHỈ audit.**
