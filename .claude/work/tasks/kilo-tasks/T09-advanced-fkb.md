# T09: ADVANCED FKB RESEARCH — 80 VIEWS (RỦI RO THẤP - DOMAIN)

**Độ khó:** ⭐⭐⭐⭐ Khó
**Thời gian:** 60-90 phút
**Mục tiêu:** Tận dụng FKB formulas cho advanced calculations.

---

## BỨC TRANH

Sau T06, các view đã dùng FKB metrics. T09 tiếp tục dùng **FKB FORMULAS** (25 có sẵn) cho advanced calc:

| Formula ID | Meaning | Use case |
|------------|---------|----------|
| FM-wacccalc-KE-001 | Cost of equity (CAPM) | CFN-101, CFN-003 |
| FM-wacccalc-KD-POST-001 | After-tax cost of debt | CFN-101 |
| FM-wacccalc-WACC-001 | WACC | CFN-101 |
| FM-cfcalc-FCFF-001 | Free cash flow to firm | CFN-002, CFN-003 |
| FM-cfcalc-FCFE-001 | Free cash flow to equity | CFN-002 |
| FM-eva-EVA-001 | Economic value added | CFN-002 |
| FM-ddm-GORDON-001 | Gordon growth DDM | CFN-003 |
| FM-ddm-DPS-001 | Dividend per share | CFN-003 |
| FM-shcapm-001 | CAPM expected return | PFL-001, SEC-001 |
| FM-sharpe-001 | Sharpe ratio | ANL-001 |
| FM-corr-001 | Correlation | ANL-001 |
| FM-npv-001 | Net present value | CFN-003 |
| FM-irr-001 | Internal rate of return | CFN-003 |
| FM-payback-001 | Payback period | CFN-003 |
| FM-hamada-001 | Hamada equation | CFN-102 |
| FM-levbeta-001 | Levered beta | SEC-002 |
| FM-betarelv-001 | Unlevered beta | SEC-002 |
| FM-betarelv-002 | Re-levered beta | PFL-002 |
| FM-costofdebt-001 | Cost of debt | CFN-101 |
| FM-taxshield-001 | Tax shield value | CFN-102 |
| FM-wacccalc-DV-001 | D/V ratio | CFN-101 |
| FM-wacccalc-EV-001 | E/V ratio | CFN-101 |
| FM-fcffsimple-001 | Simple FCFF | CFN-002 |
| FM-fcffgrow-001 | FCFF with growth | CFN-003 |
| FM-fcffend-001 | Terminal FCFF | CFN-003 |

## BƯỚC 1: Implement FormulaEvaluator utility

Tạo `src/services/FormulaEvaluator.ts`:

```typescript
import { DataSourceClass } from './KnowledgeProvider'
import type { FormulaRegistryEntry, MetricRegistryEntry } from '@/types/knowledge'

/**
 * Evaluates a FKB formula by substituting inputs and computing the result.
 * @param formulaId FKB formula ID
 * @param inputs Map of input cell references to numeric values
 * @returns computed value or null if any input missing
 */
export function evaluateFormula(
  formulaId: string,
  inputs: Record<string, number>
): number | null {
  const provider = new DataSourceClass()
  const formula = provider.getFormula(formulaId)
  if (!formula) return null
  
  const rawFormula = formula.rawFormula  // e.g., "=B23+C59*B26"
  if (!rawFormula) return null
  
  // Remove leading '='
  const expr = rawFormula.replace(/^=/, '').trim()
  
  // Substitute inputs: B23 -> 4.5
  let substituted = expr
  for (const [cell, value] of Object.entries(inputs)) {
    substituted = substituted.replace(new RegExp(cell, 'g'), String(value))
  }
  
  // Check all placeholders are replaced
  if (/[A-Z]\d+/.test(substituted)) {
    return null  // missing input
  }
  
  // Evaluate (safe: only digits and operators)
  try {
    // eslint-disable-next-line no-new-func
    return Function('"use strict"; return (' + substituted + ')')() as number
  } catch {
    return null
  }
}

/**
 * Get the live value of a metric from FKB.
 * Falls back to hardcoded default if currentValue missing.
 */
export function getMetricValue(
  metricId: string,
  fallback: number = 0
): number {
  const provider = new DataSourceClass()
  const metric = provider.getMetric(metricId)
  if (!metric) return fallback
  if (typeof metric.currentValue === 'number') return metric.currentValue
  return fallback
}
```

## BƯỚC 2: Với mỗi view nghiệp vụ (22 views từ T06)

Với mỗi view, nếu có tính toán nào dùng công thức trong bảng trên:

1. **Đọc VM** → tìm inline calculation
2. **Replace inline bằng** `evaluateFormula(formulaId, inputs)`:
   ```typescript
   // Trước
   const wacc = (E/V) * ke + (D/V) * kd_at
   
   // Sau
   import { evaluateFormula } from '@/services/FormulaEvaluator'
   const wacc = evaluateFormula('FM-wacccalc-WACC-001', {
     E64: E/V,
     F64: ke,
     D64: D/V,
     G64: kd_at,
   })
   ```
3. **Hiển thị formula source** (badge) cạnh kết quả:
   ```html
   <div class="fkb-badge">
     <span class="badge badge--verified">FKB</span>
     {{ fkbProvenance }}
   </div>
   ```

## BƯỚC 3: Views ưu tiên

| View | Formulas cần dùng |
|------|-------------------|
| **CFN-101** (WACC) | FM-wacccalc-WACC-001, KE-001, KD-POST-001 |
| **CFN-002** (DuPont) | FM-eva-EVA-001 |
| **CFN-003** (Valuation) | FM-ddm-GORDON-001, FM-npv-001, FM-irr-001 |
| **PFL-001** (Portfolio) | FM-shcapm-001, FM-sharpe-001 |
| **PFL-002** (Holding) | FM-levbeta-001, FM-betarelv-002 |
| **SEC-002** (Security) | FM-betarelv-001, FM-levbeta-001 |
| **ANL-001** (Analytics) | FM-sharpe-001, FM-corr-001 |
| **APA-001/002** (AR/AP) | FM-costofdebt-001 (interest calc) |
| **ACC-001** (Cash flow) | FM-fcffsimple-001 |
| **CAS-002** (Forecast) | FM-fcffgrow-001, FM-fcffend-001 |
| **CFN-102** (Growth) | FM-hamada-001, FM-taxshield-001 |

## BƯỚC 4: Verify mỗi 2 view

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
npx vitest run        # ≥ 46 passed
```

## BƯỚC 5: Final

```bash
npx vite build  # PASS
```

## GIỚI HẠN

- **11 views** ưu tiên
- Mỗi view: tối đa **1 formula** apply (giữ scope nhỏ)
- KHÔNG modify FKB data files
- KHÔNG thêm formula mới

## GHI KẾT QUẢ

`logs\T09.txt`:
```
FormulaEvaluator.ts created: yes
Views modified: <N/11>
Formulas applied:
  - CFN-101: <list formulaIds>
  - CFN-002: <list>
  ...
FKB badges added: <N>
vue-tsc: 0 errors
vitest: ≥ 46 passed
vite build: PASS
```

**Nếu formula eval sai → DỪNG, fix, tiếp. KHÔNG skip.**

**Màn đã OK từ T01-T08 → giờ research advanced FKB formulas. KHÔNG bỏ qua.**
