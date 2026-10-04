# TSX-003 — Domain Design

**Screen:** TSX-003 — So sánh kỳ & YoY / TTM / CAGR
**Bounded Context:** Time Series Analytics (Core — Analysis Service)
**Damodaran Refs:** BC-5 (Performance KPIs), BC-3 (Time Spine)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `AnalysisMode` | Chế độ so sánh: COMPARE_2, YOY, TTM, CAGR |
| `KyA` / `KyB` | Hai kỳ so sánh (COMPARE_2 mode) |
| `Delta` | Chênh lệch tuyệt đối: B − A |
| `DeltaPct` | Chênh lệch %: (B − A) / |A| × 100 |
| `CAGR` | Compound Annual Growth Rate: (Vf/Vi)^(1/n) − 1 |
| `TTM` | Trailing Twelve Months (chỉ grain M) |

## Use Cases

### UC-TSX-030: Compare Two Periods
**Actor:** CFO
**Trigger:** Mode = COMPARE_2, select KyA and KyB
**Postconditions:** Bảng Metric | A | B | Δ | Δ% displayed

#### Flow
1. User chọn KyA và KyB từ dropdown
2. `GET /analytics/compare?mode=COMPARE_2&kyA=&kyB=`
3. Render bảng + chart slope (2 points)

### UC-TSX-031: YoY Comparison
**Trigger:** Mode = YOY
**Flow:** Tự động tìm kỳ cùng mùa năm trước → render Δ% YoY

### UC-TSX-032: TTM Calculation
**Trigger:** Mode = TTM (requires grain M)
**Flow:** Sum 12 tháng gần nhất. BR-TSX-003: Grain phải là M

### UC-TSX-033: CAGR Calculation
**Trigger:** Mode = CAGR, dải ≥ 3 kỳ
**Flow:** BR-TSX-002: Dải ≥ 3 kỳ bắt buộc → compute CAGR per metric

## Key Calculations / Business Rules

| Rule | Formula | BC |
|------|---------|-----|
| Δ | `B − A` | BC-5 |
| Δ% | `(B − A) / |A|` (A = 0 → N/A) | BC-5 |
| CAGR | `(Vf / Vi)^(1/n) − 1` (n = số kỳ) | BC-3 |
| TTM | `Σ(monthly_value[i])` for i = −11 to 0 | BC-3 |
| BR-TSX-002 | CAGR cần dải ≥ 3 kỳ | BC-3 |
| BR-TSX-003 | TTM chỉ grain M; Q/Y grain disable TTM | BC-3 |

## API Contract

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/analytics/compare` | `CompareQuery` → `CompareResponse` |

```typescript
interface CompareQuery {
  mode: 'COMPARE_2' | 'YOY' | 'TTM' | 'CAGR';
  metrics: string[];
  kyA?: string; kyB?: string;
  from?: string; to?: string;
  grain: 'M' | 'Q' | 'Y';
}
interface CompareResult {
  metricId: string;
  valueA?: number; valueB?: number;
  delta?: number; deltaPct?: number;
  cagr?: number; ttm?: number;
}
```
