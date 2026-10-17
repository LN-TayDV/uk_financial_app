# T06: FKB DOMAIN INTEGRATION — 80 VIEWS (RỦI RO THẤP - DOMAIN)

**Độ khó:** ⭐⭐⭐⭐ Khó
**Thời gian:** 60-90 phút
**Mục tiêu:** Mỗi view có logic nghiệp vụ dùng FKB (43 metrics + 25 formulas + 250 obs).

---

## BỐI CẢNH

FKB đã có sẵn:
- 43 metrics (MTX-RISK-001, MTX-CASH-006, ...)
- 25 formulas (FM-wacccalc-KE-001, FM-cfcalc-FCFF-001, ...)
- 250 observations (countries + industries)

Đã có provider: `src/services/KnowledgeProvider.ts` với:
- `getMetric(id)`
- `getMetrics()`
- `getFormula(id)`
- `getFormulas()`
- `getHistoricalObservations(metricId?, filters?)`

Đã có 3 Explorer screens: DAT-200A, DAT-201A, DAT-202A.

## MỤC TIÊU

Các view NGHIỆP VỤ (không phải admin) cần dùng FKB:

| View | Domain | FKB cần dùng |
|------|--------|---------------|
| **PFL/001** | Portfolio overview | MTX-RISK-007 (CRP), MTX-RISK-008 (Beta) |
| **PFL/002** | Holding detail | Tính expected return = Rf + Beta × ERP |
| **SEC/001** | Securities list | MTX-RISK-008 (industry beta) |
| **SEC/002** | Security detail | Industry beta, peer comparison |
| **ORD/001** | Orders list | Risk-adjusted return (compute từ FKB) |
| **ORD/002** | Order detail | Expected return vs actual |
| **APA/001** | AR list | FX rate từ reference data |
| **APA/002** | AP list | FX rate từ reference data |
| **ACC/001** | Cash flow | Operating cash flow ratio (FM-cfcalc) |
| **ACC/002** | Account detail | Interest calc (FM-cfcalc) |
| **CAS/001** | Cash dashboard | Cash conversion cycle (formula) |
| **CAS/002** | Forecast | FCFF (FM-cfcalc-FCFF-001) |
| **CFN/001** | DuPont | ROE, ROA formulas |
| **CFN/002** | Z-Score | Altman's Z formula |
| **CFN/003** | Valuation | DCF, DDM (FM-ddm, FM-eva) |
| **CFN/101** | WACC | FM-wacccalc-WACC-001 (đã có sẵn) |
| **CFN/102** | Sustainable growth | Retention × ROE |
| **TSX/001** | Transaction list | Industry classification |
| **TSX/002** | Transaction detail | Currency conversion (FKB) |
| **TAX/001** | Tax mgmt | Tax rate (FKB MTX-TAX-...) |
| **ANL/001** | Analytics | Risk metrics (Sharpe, Sortino) |
| **ANL/002** | Risk dashboard | VaR, CVaR formulas |

## BƯỚC 1: Với mỗi view trong danh sách trên

1. **Đọc VM hiện tại**: tìm inline hardcoded constants
2. **Đọc FKB file**: `src/assets/data/metric_registry.json` và `phase6_4_formula_registry.json`
3. **Tìm metric/formula phù hợp** với logic
4. **Replace inline bằng provider call**:
   ```typescript
   // Trước
   const rf = 4.5  // hardcoded
   
   // Sau
   import { DataSourceClass } from '@/services/KnowledgeProvider'
   const provider = new DataSourceClass()
   const rfMetric = provider.getMetric('MTX-RISK-001')
   const rf = typeof rfMetric?.currentValue === 'number' ? rfMetric.currentValue : 0.045
   ```

## BƯỚC 2: KHÔNG LÀM

- KHÔNG thêm field mới vào form
- KHÔNG đổi layout
- KHÔNG xóa inline (giữ làm fallback nếu FKB không có)
- KHÔNG modify FKB data files
- KHÔNG thêm view mới

## BƯỚC 3: Pattern tham chiếu

Xem `src/views/cfn/101/a/cfn101.vm.ts` (sẽ là reference sau T18 hoàn thành).

Hiện tại, xem `src/views/dat/200/a/dat200.vm.ts`:
```typescript
import {DataSourceClass} from '@/services/KnowledgeProvider'
const provider = new DataSourceClass()
const allMetrics = computed<MetricRegistryEntry[]>(() => provider.getMetrics())
```

## BƯỚC 4: Verify mỗi 3 view

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
```

## BƯỚC 5: Final

```bash
npx vitest run  # ≥ 46 passed
npx vite build  # PASS
```

## GIỚI HẠN

- **22 views** (bảng trên)
- Mỗi view: tối đa **50 dòng sửa**
- Mục tiêu: ít nhất **3 FKB references** per view (nếu applicable)

## GHI KẾT QUẢ

`logs\T06.txt`:
```
Views modified: <N/22>
FKB references added: <N>
  - PFL: <N>
  - SEC: <N>
  - ORD: <N>
  - APA: <N>
  - ACC: <N>
  - CAS: <N>
  - CFN: <N>
  - TSX: <N>
  - TAX: <N>
  - ANL: <N>
vue-tsc: 0 errors
vitest: ≥ 46 passed
vite build: PASS
```

**Màn đã OK (T01-T05 PASS) → giờ research thêm domain. KHÔNG bỏ qua.**
