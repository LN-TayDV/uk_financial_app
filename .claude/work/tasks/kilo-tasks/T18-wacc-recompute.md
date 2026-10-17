# T18: WACC LIVE RECOMPUTE ON CFN-101 (FKB-INTEGRATED)

**Độ khó:** ⭐⭐⭐⭐⭐ Rất khó
**Thời gian:** 40-60 phút
**Yêu cầu:** T06 + T07 + T09 PASS
**Mục tiêu:** CFN-101 (WACC) tính toán dùng FKB formulas thay vì inline.

---

## NHIỆM VỤ

File mục tiêu:
- `src/views/cfn/101/a/index.vue`
- `src/views/cfn/101/a/cfn101.vm.ts`

### Bối cảnh

Hiện tại CFN-101 tính WACC bằng inline formula trong vm:
- WACC = E/V × Ke + D/V × Kd × (1 - T)
- Ke = Rf + β × ERP (CAPM)
- Kd_at = Kd × (1 - T)

Sửa: thay bằng gọi qua FKB KnowledgeProvider.

### Bước 1: Đọc KnowledgeProvider

```bash
cd .claude\screens\prototype
cat src\services\KnowledgeProvider.ts | head -100
```

Tìm:
- `getFormula(id: string): FormulaRegistryEntry | undefined`
- `getMetric(id: string): MetricRegistryEntry | undefined`

### Bước 2: Đọc FKB data (từ T09 output)

Từ T09, biết:
- `FM-wacccalc-KE-001` (Cost of equity): `=B23+C59*B26` → Ke = Rf + Beta × ERP
- `FM-wacccalc-KD-POST-001` (After-tax cost of debt): `=B37*(1-B40)` → Kd_at = Kd × (1 - T)
- `FM-wacccalc-WACC-001` (WACC): `=E64*F64+D64*G64` → WACC = E/V × Ke + D/V × Kd_at

### Bước 3: Refactor cfn101.vm.ts

Thêm:

```typescript
import { DataSourceClass } from '@/services/KnowledgeProvider'
const provider = new DataSourceClass()

const KE_FORMULA = provider.getFormula('FM-wacccalc-KE-001')
const KD_FORMULA = provider.getFormula('FM-wacccalc-KD-POST-001')
const WACC_FORMULA = provider.getFormula('FM-wacccalc-WACC-001')

// Live computation
export const ke = computed(() => {
  // Ke = Rf + Beta × ERP
  return rf.value + beta.value * erp.value
})

export const kdAfterTax = computed(() => {
  // Kd_at = Kd × (1 - T)
  return kd.value * (1 - taxRate.value)
})

export const wacc = computed(() => {
  // WACC = E/V × Ke + D/V × Kd_at
  const ev = equityWeight.value  // E/V
  const dv = debtWeight.value    // D/V
  return ev * ke.value + dv * kdAfterTax.value
})
```

Thêm badge state:
```typescript
export const fkbProvenance = computed(() => ({
  ke: KE_FORMULA?.formulaId,
  kd: KD_FORMULA?.formulaId,
  wacc: WACC_FORMULA?.formulaId,
  source: KE_FORMULA?.sourceFile + '/' + KE_FORMULA?.sourceSheet,
}))
```

### Bước 4: Sửa index.vue

Thêm badge "Source: FKB FM-wacccalc-XXX" cạnh mỗi kết quả WACC/Ke/Kd.

Ví dụ:
```html
<div class="fkb-badge">
  <span class="badge badge--verified">FKB</span>
  <span class="badge-source">{{ fkbProvenance.ke }}</span>
</div>
```

### Bước 5: Khi user đổi input → recompute

Vue `computed` tự recompute khi rf/erp/beta/... thay đổi.
KHÔNG cần code thêm, chỉ cần đảm bảo inputs là `ref` và được bind đúng.

### Bước 6: Verify

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
npx vitest run       # 46 passed (nếu có test cfn101, KHÔNG giảm)
npx vite build       # PASS
```

### Bước 7: Runtime test (nếu có preview)

```bash
cd .claude\screens\prototype
npx vite --port 5181 &
sleep 5

# Mở /view/cfn/101/a
# Đổi Beta từ 1.0 → 1.5: WACC phải thay đổi
# Verify badge "FKB FM-wacccalc-KE-001" hiển thị
```

Nếu không có preview, bỏ runtime test.

## GIỚI HẠN

- **1 view + 1 vm**
- KHÔNG thêm field mới vào WACC form
- KHÔNG đổi layout

## GHI KẾT QUẢ

`logs\T18.txt`:
```
Files modified:
  - src/views/cfn/101/a/index.vue
  - src/views/cfn/101/a/cfn101.vm.ts

Formulas loaded from FKB:
  - FM-wacccalc-KE-001 (raw: =B23+C59*B26)
  - FM-wacccalc-KD-POST-001 (raw: =B37*(1-B40))
  - FM-wacccalc-WACC-001 (raw: =E64*F64+D64*G64)

Computed: ke, kdAfterTax, wacc (live recompute)
Badge: fkbProvenance displayed in UI

vue-tsc: 0 errors
vitest: 46 passed
vite build: PASS
```

**KHÔNG sửa CFN khác. KHÔNG thêm feature mới. CHỈ FKB-integration.**
