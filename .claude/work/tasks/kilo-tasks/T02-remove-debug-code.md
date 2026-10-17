# T02: REMOVE DEBUG CODE (console.log / alert / prompt) — 80 VIEWS (RỦI RO CAO)

**Độ khó:** ⭐⭐ Dễ
**Thời gian:** 20-30 phút
**Mục tiêu:** Xóa debug code còn sót trong tất cả 80 views.

---

## PHẠM VI: 80 views

Tất cả `src/views/**/*.vue` và `src/views/**/*.ts`.

## QUY TẮC

| Lệnh | Hành động |
|------|-----------|
| `console.log(...)` | **XÓA** |
| `console.debug(...)` | **XÓA** |
| `console.info(...)` | **XÓA** |
| `alert(...)` | **GIỮ** nếu là business alert (approval, confirm), **GHI VÀO LOG** |
| `prompt(...)` | **GIỮ** nếu là user input, **GHI VÀO LOG** |
| `console.warn(...)` | **GIỮ** |
| `console.error(...)` | **GIỮ** |

## BƯỚC 1: Audit toàn bộ

```bash
cd .claude\screens\prototype
echo "=== console.log ===" && grep -rln "console\.log" src\views\ 2>/dev/null | wc -l
echo "=== console.warn ===" && grep -rln "console\.warn" src\views\ 2>/dev/null | wc -l
echo "=== console.error ===" && grep -rln "console\.error" src\views\ 2>/dev/null | wc -l
echo "=== alert( ===" && grep -rln "alert(" src\views\ 2>/dev/null | wc -l
echo "=== prompt( ===" && grep -rln "prompt(" src\views\ 2>/dev/null | wc -l
```

## BƯỚC 2: Xóa console.log

Với mỗi file có `console.log`:
- Nếu dòng chỉ chứa `console.log(...)` → xóa cả dòng
- Nếu dòng có nhiều statement: `const x = 1; console.log(x)` → chỉ xóa phần `console.log(x)`

## BƯỚC 3: Với alert/prompt

KHÔNG xóa. Chỉ:
- Di chuyển text qua i18n (nếu là hardcoded)
- Ghi vào log: file:line - alert(...) - text

## BƯỚC 4: Verify

```bash
cd .claude\screens\prototype
# Verify xóa
remaining=$(grep -rln "console\.log" src\views\ 2>/dev/null | wc -l)
echo "console.log remaining: $remaining"

# Build check
npx vue-tsc --noEmit  # 0 errors
npx vitest run        # 46 passed (KHÔNG giảm)
npx vite build        # PASS
```

## GHI KẾT QUẢ

`logs\T02.txt`:
```
Files scanned: <80>
Files with console.log: <N>
Files modified: <N>
console.log removed: <N>
console.warn kept: <N>
console.error kept: <N>
alert() (kept, business): <N files>
prompt() (kept, business): <N files>
vue-tsc: 0 errors
vitest: 46 passed
```

**Nếu vitest giảm → DỪNG. Test có thể assert console.log. Ghi vào log.**
