# T01: VERIFY TYPE & TEST BASELINE

**Độ khó:** ⭐ Cực dễ
**Thời gian:** 1-2 phút
**Yêu cầu:** _Không_
**Mục tiêu:** Biết baseline hiện tại: TS errors, test pass, build status.

---

## NHIỆM VỤ

Từ `C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\prototype`, chạy 3 lệnh và ghi kết quả vào `C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\tasks\kilo-tasks\logs\T01.txt`

### Bước 1: Tạo thư mục logs

```bash
mkdir -p .claude\work\tasks\kilo-tasks\logs
```

### Bước 2: Chạy 3 lệnh

```bash
cd .claude\screens\prototype

# 1. TypeScript check
npx vue-tsc --noEmit > ..\..\work\tasks\kilo-tasks\logs\T01-tsc.txt 2>&1
echo "TSC errors: $(findstr /R "error TS" ..\..\work\tasks\kilo-tasks\logs\T01-tsc.txt | find /c "error TS")"

# 2. Unit tests
npx vitest run > ..\..\work\tasks\kilo-tasks\logs\T01-vitest.txt 2>&1
echo "Vitest result:" && findstr /B "Test Files" ..\..\work\tasks\kilo-tasks\logs\T01-vitest.txt
findstr /B "      Tests" ..\..\work\tasks\kilo-tasks\logs\T01-vitest.txt

# 3. Production build
npx vite build > ..\..\work\tasks\kilo-tasks\logs\T01-build.txt 2>&1
echo "Build result:" && findstr /B "built in" ..\..\work\tasks\kilo-tasks\logs\T01-build.txt
```

### Bước 3: Ghi summary

Ghi vào `logs\T01.txt` 3 dòng sau:

```
TSC errors: <số>
Vitest: <X passed (Y)>
Build: <built in X.XXs> hoặc <FAIL: lý do>
```

## NẾU LỖI

| Lỗi | Cách xử lý |
|-----|------------|
| `npx: command not found` | Cài Node 18+; hoặc dùng `npm run typecheck` nếu có script |
| `vue-tsc` chạy quá lâu (>5 min) | Dừng. Ghi lại. Tôi sẽ xem xét. |
| `vitest` không tìm thấy test | Có thể là OK nếu repo chưa có test. Ghi 0 passed. |
| `vite build` fail | Ghi toàn bộ output vào log, dừng. Tôi sẽ quyết. |

**KHÔNG sửa code. KHÔNG tạo file mới. CHỈ chạy lệnh và ghi kết quả.**
