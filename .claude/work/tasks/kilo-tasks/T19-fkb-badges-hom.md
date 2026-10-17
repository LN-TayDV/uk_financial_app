# T19: FKB BADGES ON HOM-001 (Decision Center)

**Độ khó:** ⭐⭐⭐ Trung bình
**Thời gian:** 15-25 phút
**Yêu cầu:** T18 PASS
**Mục tiêu:** Trang chủ hiển thị FKB status + link tới 3 Explorer screens.

---

## NHIỆM VỤ

File: `src/views/hom/001/a/index.vue` + `hom001.vm.ts`

### Bối cảnh

HOM-001 (Trang chủ) hiện không hiển thị FKB stats.
Thêm card "FKB Status" làm 1 phần dashboard.

### Thêm vào

1. **Card "FKB Status"** (KPI strip hoặc dashboard widget):
   - 43 metrics (link → /view/dat/200/a)
   - 25 formulas (link → /view/dat/202/a)
   - 250 observations (link → /view/dat/201/a)
   - 9 domains (text)

2. **Sub-cards** (4 cards):
   - **Metrics**: "43 chỉ số Damodaran" + 4 mini-stats (VERIFIED: X, PARTIALLY: Y, DERIVED: Z)
   - **Formulas**: "25 công thức WACC/FCFF/DDM/EVA" + link tới Excel
   - **Observations**: "250 quan sát (154 quốc gia + 96 ngành)"
   - **Sources**: "5 workbook Damodaran: wacccalc, cfcalc, capstru, ..."

3. **Badge màu theo verification**:
   - VERIFIED → xanh
   - PARTIALLY_VERIFIED → vàng
   - DERIVED → xám

### Bước 1: Đọc HOM-001 hiện tại

```bash
cd .claude\screens\prototype
cat src\views\hom\001\a\hom001.vm.ts | head -50
cat src\views\hom\001\a\index.vue | head -100
```

### Bước 2: Sửa hom001.vm.ts

Thêm:
```typescript
import { DataSourceClass } from '@/services/KnowledgeProvider'
const provider = new DataSourceClass()

export const fkbStats = computed(() => {
  const metrics = provider.getMetrics()
  const formulas = provider.getFormulas()
  const obs = provider.getHistoricalObservations()
  
  const verCount = { VERIFIED: 0, PARTIALLY_VERIFIED: 0, DERIVED: 0, PENDING: 0, FAILED: 0 }
  metrics.forEach(m => { if (verCount[m.verificationStatus] !== undefined) verCount[m.verificationStatus]++ })
  
  return {
    totalMetrics: metrics.length,
    totalFormulas: formulas.length,
    totalObservations: obs.length,
    verificationCount: verCount,
    domains: [...new Set(metrics.map(m => m.metricId.match(/^MTX-([A-Z]+)-/i)?.[1]).filter(Boolean))],
  }
})
```

### Bước 3: Sửa index.vue

Thêm 1 section:
```html
<div class="fkb-status-card">
  <h2>FKB Status</h2>
  <div class="kpi-strip">
    <div class="kpi-card" @click="navigateTo('/view/dat/200/a')">
      <div class="kpi-label">Chỉ số</div>
      <div class="kpi-value">{{ fkbStats.totalMetrics }}</div>
    </div>
    <div class="kpi-card" @click="navigateTo('/view/dat/202/a')">
      <div class="kpi-label">Công thức</div>
      <div class="kpi-value">{{ fkbStats.totalFormulas }}</div>
    </div>
    <div class="kpi-card" @click="navigateTo('/view/dat/201/a')">
      <div class="kpi-label">Quan sát</div>
      <div class="kpi-value">{{ fkbStats.totalObservations }}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Domains</div>
      <div class="kpi-value">{{ fkbStats.domains.length }}</div>
    </div>
  </div>
  <div class="badge-row">
    <span class="badge badge--verified">VERIFIED: {{ fkbStats.verificationCount.VERIFIED }}</span>
    <span class="badge badge--pending">PARTIALLY: {{ fkbStats.verificationCount.PARTIALLY_VERIFIED }}</span>
    <span class="badge badge--unknown">DERIVED: {{ fkbStats.verificationCount.DERIVED }}</span>
  </div>
</div>
```

### Bước 4: Style

Thêm vào `hom001.style.css` (nếu có) hoặc inline:
```css
.fkb-status-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin: 16px;
}
.fkb-status-card .kpi-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-top: 12px;
}
.fkb-status-card .kpi-card {
  background: #f9fafb;
  padding: 12px;
  border-radius: 6px;
  cursor: pointer;
  text-align: center;
}
.fkb-status-card .kpi-card:hover {
  background: #f3f4f6;
}
```

### Bước 5: Verify

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
npx vitest run       # 46 passed
npx vite build       # PASS
```

## GIỚI HẠN

- **1 view + 1 vm**
- **1 card mới**, không xóa/thay đổi card cũ
- KHÔNG thêm navigation menu mới (3 link qua router push)

## GHI KẾT QUẢ

`logs\T19.txt`:
```
Files modified:
  - src/views/hom/001/a/index.vue
  - src/views/hom/001/a/hom001.vm.ts

FKB Stats Card added:
  - 4 KPI cards (metrics, formulas, observations, domains)
  - 3 verification badges
  - 3 navigation links (DAT-200A, DAT-201A, DAT-202A)

vue-tsc: 0 errors
vitest: 46 passed
vite build: PASS
```

**KHÔNG xóa card cũ. KHÔNG đổi layout tổng thể. CHỈ thêm 1 FKB card.**
