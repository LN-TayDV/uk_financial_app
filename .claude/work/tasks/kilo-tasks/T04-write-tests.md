# T04: WRITE TEST COVERAGE — 80 VIEWS (RỦI RO TRUNG BÌNH)

**Độ khó:** ⭐⭐⭐ Trung bình
**Thời gian:** 60-90 phút
**Mục tiêu:** Mỗi view có ít nhất 1 test file `*.test.ts` ở mức cơ bản.

---

## PHẠM VI: 80 views

Mỗi folder cần có test cho 1-3 file quan trọng nhất.

## BƯỚC 1: Audit test hiện tại

```bash
cd .claude\screens\prototype
for d in ACC ORD PFL SEC APA CAS CFN TAX TSX ANL DAT FRM GOV SET SYS HOM UID; do
  vue_count=$(find src/views/$d -name "index.vue" 2>/dev/null | wc -l)
  test_count=$(find src/views/$d -name "*.test.ts" 2>/dev/null | wc -l)
  echo "$d: $vue_count views, $test_count tests"
done
```

## BƯỚC 2: Chọn file ưu tiên

Với mỗi folder, chọn 1-2 file QUAN TRỌNG NHẤT:
- File có logic phức tạp (validation, calc, form)
- File có business rules
- File có FKB integration

Ví dụ:
- ACC → `acc001.vm.ts`, `acc002.vm.ts`
- ORD → `ord001.vm.ts`, `ord002.vm.ts`
- SEC → `sec002.vm.ts`
- CFN → `cfn101.vm.ts` (WACC)
- DAT → `dat200.vm.ts` (FKB metrics)
- FRM → `frm101.vm.ts`, `frm102.vm.ts`

## BƯỚC 3: Pattern test (theo existing)

Đọc 1 file test có sẵn làm template:
```bash
cd .claude\screens\prototype
ls src\views\**\*.test.ts 2>/dev/null | head -5
```

Có sẵn: `acc002.test.ts` với pattern:
```typescript
import { describe, it, expect } from 'vitest'
import * as vm from './acc002.vm'

describe('ACC002 VM', () => {
  it('formatVND should format correctly', () => {
    expect(vm.formatVND(1000)).toContain('1')
  })

  it('statusColor should return class', () => {
    expect(vm.statusColor('PENDING')).toBe('yellow')
  })

  // ...etc
})
```

## BƯỚC 4: Với mỗi VM, viết test cơ bản

Test phải cover:
- Computed values (nếu có)
- Pure functions (format, calc, validate)
- State initialization
- Edge cases (null, undefined, empty)

**KHÔNG test:**
- async load (mock phức tạp)
- DOM rendering (cần vue test utils, skip)
- Router navigation

## BƯỚC 5: Verify mỗi 3 test file

```bash
cd .claude\screens\prototype
npx vitest run  # phải tăng số test pass
```

## BƯỚC 6: Final

```bash
npx vue-tsc --noEmit  # 0 errors
npx vitest run        # ≥ 46 (có thể nhiều hơn)
npx vite build        # PASS
```

## GIỚI HẠN

- Tối đa **30 test file** (ưu tiên file quan trọng)
- Mỗi test file: tối đa **10 test case**
- Mục tiêu: **80 tests** total (thay vì 46 hiện tại)

## GHI KẾT QUẢ

`logs\T04.txt`:
```
Baseline: 46 tests
Final: <N> tests
New test files: <N>
New test cases: <N>
vue-tsc: 0 errors
vitest: <N> passed
```

**Nếu test fail → DỪNG, fix, tiếp. KHÔNG skip test fail.**
