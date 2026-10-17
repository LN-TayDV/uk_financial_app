# T07: EXTEND VERIFICATION STATUS TYPE

**Độ khó:** ⭐ Cực dễ
**Thời gian:** 1 phút
**Yêu cầu:** T06 PASS
**Mục tiêu:** Cập nhật TypeScript enum cho đúng với FKB data thực tế.

---

## NHIỆM VỤ

Từ output T05, FKB dùng các verificationStatus:
- `VERIFIED` (chuẩn)
- `PARTIALLY_VERIFIED` (đã xác minh một phần)
- `DERIVED` (tính ra từ formula khác)

Nhưng `src\types\knowledge.ts` chỉ declare:
- `'VERIFIED' | 'PENDING' | 'FAILED'`

### Bước 1: Đọc file trước khi sửa

```bash
cd .claude\screens\prototype
grep -n "verificationStatus:" src\types\knowledge.ts
```

Phải thấy 3 dòng (MetricRegistryEntry, HistoricalObservation, FormulaRegistryEntry).

### Bước 2: Replace

Dùng Edit tool replace tất cả 3 dòng giống nhau:

**Old:**
```
    verificationStatus: 'VERIFIED' | 'PENDING' | 'FAILED';
```

**New:**
```
    verificationStatus: 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'DERIVED' | 'PENDING' | 'FAILED';
```

(Chú ý: indentation 4 spaces, có thể khác — kiểm tra file thực tế.)

### Bước 3: Verify

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit
```

Phải: **0 errors**.

Nếu còn lỗi → ghi lại traceback vào log, DỪNG. KHÔNG tự sửa tiếp.

### Bước 4: Run tests

```bash
npx vitest run
```

Phải: **46 passed (46)**. Nếu giảm → DỪNG, ghi vào log.

### Bước 5: Ghi kết quả

Ghi vào `logs\T07.txt`:
```
Replaced: 3 occurrences in src/types/knowledge.ts
vue-tsc: 0 errors
vitest: 46 passed
```

**KHÔNG thay đổi logic. CHỈ mở rộng enum.**
