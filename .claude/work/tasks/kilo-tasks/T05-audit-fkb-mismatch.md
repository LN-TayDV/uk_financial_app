# T05: AUDIT DOMAIN/REGISTRY MISMATCH

**Độ khó:** ⭐⭐ Dễ
**Thời gian:** 3-5 phút
**Yêu cầu:** T02 PASS
**Mục tiêu:** Tìm orphan IDs, broken references, missing data.

---

## NHIỆM VỤ

So sánh 3 FKB files để tìm inconsistency. Ghi vào:
`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\tasks\kilo-tasks\logs\T05-mismatch-audit.txt`

---

### Bước 1: Tạo script Node và chạy

Lưu file `.claude\work\tasks\kilo-tasks\logs\T05-script.js`:

```javascript
const metric = require('./src/assets/data/metric_registry.json');
const obs = require('./src/assets/data/phase6_3_historical_data_domain.json');
const formula = require('./src/assets/data/phase6_4_formula_registry.json');

const metricIds = new Set(metric.map(m => m.metricId));
const obsMetricIds = new Set(obs.map(o => o.metricId));
const formulaMetricIds = new Set(formula.map(f => f.relatedMetricId).filter(Boolean));

// A. metricId trong registry nhưng KHÔNG có observation
const A = [...metricIds].filter(id => !obsMetricIds.has(id));

// B. metricId trong observation nhưng KHÔNG có trong registry (orphan)
const B = [...obsMetricIds].filter(id => !metricIds.has(id));

// C. relatedMetricId trong formula trỏ tới metricId không tồn tại
const C = [...formulaMetricIds].filter(id => !metricIds.has(id));

// D. formula dependsOn không tồn tại
const allFormulaDeps = new Set();
formula.forEach(f => (f.dependsOn || []).forEach(d => allFormulaDeps.add(d)));
const D = [...allFormulaDeps].filter(id => !metricIds.has(id));

// E. Đếm theo sourceArtifact
const sourceCount = {};
obs.forEach(o => { sourceCount[o.sourceArtifact] = (sourceCount[o.sourceArtifact] || 0) + 1; });

// F. Đếm theo sourceFile (formula)
const fileCount = {};
formula.forEach(f => { fileCount[f.sourceFile] = (fileCount[f.sourceFile] || 0) + 1; });

console.log('=== A. Metric IDs without observations ===');
A.forEach(id => console.log('  -', id));
console.log('Count:', A.length);

console.log('\n=== B. Orphan observation metricIds (not in registry) ===');
B.forEach(id => console.log('  -', id));
console.log('Count:', B.length);

console.log('\n=== C. Broken formula relatedMetricId ===');
C.forEach(id => console.log('  -', id));
console.log('Count:', C.length);

console.log('\n=== D. Broken formula dependsOn ===');
D.forEach(id => console.log('  -', id));
console.log('Count:', D.length);

console.log('\n=== E. Observations by sourceArtifact ===');
Object.entries(sourceCount).sort((a,b) => b[1]-a[1]).forEach(([k,v]) => console.log('  ', k, ':', v));

console.log('\n=== F. Formulas by sourceFile ===');
Object.entries(fileCount).sort((a,b) => b[1]-a[1]).forEach(([k,v]) => console.log('  ', k, ':', v));

console.log('\n=== Summary ===');
console.log('Total metrics:', metric.length);
console.log('Total observations:', obs.length);
console.log('Total formulas:', formula.length);
```

### Bước 2: Chạy script

```bash
cd .claude\screens\prototype
node ..\..\work\tasks\kilo-tasks\logs\T05-script.js > ..\..\work\tasks\kilo-tasks\logs\T05-mismatch-audit.txt 2>&1
```

## OUTPUT MẪU

```
=== A. Metric IDs without observations ===
  - MTX-RISK-001 (Risk-Free Rate)
  - MTX-RISK-002 (Equity Risk Premium)
  ...
Count: 38

=== B. Orphan observation metricIds ===
Count: 0

=== C. Broken formula relatedMetricId ===
Count: 0

=== D. Broken formula dependsOn ===
Count: 0

=== E. Observations by sourceArtifact ===
   reference_data_damodaran.json : 154
   industry_data.json : 96

=== F. Formulas by sourceFile ===
   wacccalc.json : 8
   cfcalc.json : 6
   capstru.json : 4
   ...

=== Summary ===
Total metrics: 43
Total observations: 250
Total formulas: 25
```

## NẾU LỖI

| Lỗi | Cách xử lý |
|-----|------------|
| `Cannot find module` | Đảm bảo `cd .claude/screens/prototype` trước khi `node` |
| JSON parse error | In lỗi parse, dừng. Tôi sẽ check. |
| Mismatch quá nhiều (>20) | Chỉ in 20 đầu, ghi "xem đầy đủ trong logs/T05-full.txt" |

**KHÔNG sửa file. CHỈ audit. Đây là input cho T06–T09.**
