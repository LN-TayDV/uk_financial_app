# T13: REMOVE CONSOLE.LOG (GIỮ CONSOLE.ERROR)

**Độ khó:** ⭐ Cực dễ
**Thời gian:** 5 phút
**Yêu cầu:** T04 PASS
**Mục tiêu:** Xóa debug console.log, giữ console.error/warn (semantic).

---

## NHIỆM VỤ

Từ output T04, lấy top 30 file có nhiều `console.log` nhất.

### Quy tắc

| Lệnh | Hành động |
|------|-----------|
| `console.log(...)` | **XÓA** (debug only) |
| `console.warn(...)` | **GIỮ** (semantic) |
| `console.error(...)` | **GIỮ** (error reporting) |
| `console.debug(...)` | **XÓA** |
| `console.info(...)` | **XÓA** |

### Bước 1: Liệt kê file

```bash
cd .claude\screens\prototype
grep -rl "console\.log" src\views\ src\services\ src\composables\ 2>/dev/null | head -30
```

### Bước 2: Với mỗi file

Đọc file, tìm dòng chứa `console.log(...)`. **Quan trọng:**
- Nếu dòng đó chỉ chứa `console.log(...)` → xóa cả dòng
- Nếu dòng có nhiều statement: `const x = 1; console.log(x)` → chỉ xóa phần `console.log(x)`, giữ `const x = 1`
- Nếu dòng là: `if (debug) console.log(x)` → xóa cả dòng (vì nó chỉ để debug)

### Bước 3: Verify

```bash
cd .claude\screens\prototype
# 1. Tìm console.log còn sót
grep -rn "console\.log" src\views\ src\services\ src\composables\ 2>/dev/null | wc -l
# (phải = 0, hoặc ít hơn trước)

# 2. Type check
npx vue-tsc --noEmit  # 0 errors

# 3. Tests
npx vitest run  # 46 passed (KHÔNG giảm)
```

### Bước 4: Nếu tests giảm

→ DỪNG. Console.log có thể đang được test assert. Ghi vào log, đợi tôi review.

## GIỚI HẠN

- Tối đa **30 file**
- Xóa TẤT CẢ console.log (nếu file có 50 cái, xóa hết 50)

## GHI KẾT QUẢ

`logs\T13.txt`:
```
Files modified: <count>
console.log removed: <count>
console.warn kept: <count>
console.error kept: <count>
console.log remaining: <count> (should be 0 or near-0)
vue-tsc: 0 errors
vitest: 46 passed
```

**KHÔNG xóa console.error/warn. KHÔNG sửa test.**
