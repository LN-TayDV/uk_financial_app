# T01: FIX TYPESCRIPT ERRORS — TOÀN BỘ 80 VIEWS (RỦI RO CAO)

**Độ khó:** ⭐⭐⭐ Trung bình-Khá
**Thời gian:** 30-45 phút
**Mục tiêu:** Type check pass 0 errors trên toàn bộ prototype.

---

## PHẠM VI: 80 views

Áp dụng cho tất cả `src/views/**/*.vue` và `src/views/**/*.ts`.

## BƯỚC 1: Baseline

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit > ..\..\work\tasks\kilo-tasks\logs\T01-baseline.txt 2>&1
echo "Errors: $(grep -c "error TS" ..\..\work\tasks\kilo-tasks\logs\T01-baseline.txt)"
```

## BƯỚC 2: Phân loại lỗi

```bash
grep "error TS" ..\..\work\tasks\kilo-tasks\logs\T01-baseline.txt | head -20
```

Các loại lỗi thường gặp:
- `TS2307: Cannot find module` → thêm import
- `TS2339: Property 'X' does not exist` → cast `as any` hoặc thêm prop
- `TS2322: Type 'X' is not assignable` → đổi type
- `TS2459: Module declares X locally, but it is not exported` → thêm `export`
- `TS2345: Argument of type` → cast

## BƯỚC 3: Sửa từng lỗi

Nguyên tắc:
- **Cast `as any`** cho test data
- **Thêm `export`** thay vì bỏ import
- **Đổi type** ưu tiên hơn cast
- **KHÔNG xóa** code chỉ để hết lỗi
- **KHÔNG** sửa business logic

## BƯỚC 4: Verify

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # Phải 0 errors
npx vitest run        # KHÔNG giảm
npx vite build        # PASS
```

## BƯỚC 5: Nếu còn lỗi > 0

Lặp lại Bước 2-4 cho đến khi `vue-tsc --noEmit` ra 0 errors.

## GHI KẾT QUẢ

`logs\T01.txt`:
```
Baseline: N errors
Final: 0 errors
Files modified: <count>
vue-tsc: 0 errors
vitest: 46 passed
vite build: PASS
```

**KHÔNG sửa logic. CHỈ fix types. Nếu hết cách → dùng `as any` và ghi vào log.**
