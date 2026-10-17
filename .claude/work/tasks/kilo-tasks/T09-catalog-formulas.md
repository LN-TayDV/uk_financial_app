# T09: CATALOG FORMULAS BY WORKBOOK

**Độ khó:** ⭐ Cực dễ
**Thời gian:** 1-2 phút
**Yêu cầu:** T06 PASS
**Mục tiêu:** Phân loại 25 formulas theo sourceFile (workbook gốc).

---

## NHIỆM VỤ

Ghi vào `logs\T09-workbook-distribution.txt`

### Bước 1: Tạo script Node

Lưu `logs\T09-script.js`:
```javascript
const f = require('./src/assets/data/phase6_4_formula_registry.json');

const byFile = {};
const byMetric = {};
const byCell = {};

f.forEach(formula => {
  byFile[formula.sourceFile] = (byFile[formula.sourceFile] || 0) + 1;
  byMetric[formula.relatedMetricId || '—'] = (byMetric[formula.relatedMetricId || '—'] || 0) + 1;
  byCell[formula.sourceSheet || '—'] = (byCell[formula.sourceSheet || '—'] || 0) + 1;
});

console.log('=== BY sourceFile (workbook) ===');
Object.entries(byFile).sort((a,b) => b[1]-a[1]).forEach(([k,v]) => console.log(' ', k, ':', v, 'formulas'));

console.log('\n=== Formulas per sourceFile (detail) ===');
f.forEach(formula => {
  console.log(' ', formula.sourceFile, '/', formula.sourceSheet, '!', formula.sourceCell, ':', formula.formulaId, '→', formula.financialMeaning);
});

console.log('\n=== BY relatedMetric ===');
Object.entries(byMetric).sort((a,b) => b[1]-a[1]).forEach(([k,v]) => console.log(' ', k, ':', v));

console.log('\n=== BY sourceSheet ===');
Object.entries(byCell).sort((a,b) => b[1]-a[1]).forEach(([k,v]) => console.log(' ', k, ':', v));

console.log('\n=== Total ===');
console.log('Formulas:', f.length);
console.log('Unique workbooks:', Object.keys(byFile).length);
console.log('Unique sheets:', Object.keys(byCell).length);
```

### Bước 2: Chạy

```bash
cd .claude\screens\prototype
node ..\..\work\tasks\kilo-tasks\logs\T09-script.js > ..\..\work\tasks\kilo-tasks\logs\T09-workbook-distribution.txt 2>&1
```

## OUTPUT MẪU

```
=== BY sourceFile (workbook) ===
  wacccalc.json : 8 formulas
  cfcalc.json : 6 formulas
  capstru.json : 4 formulas
  ...

=== Formulas per sourceFile (detail) ===
  wacccalc.json / Cost of Capital ! B64 : FM-wacccalc-KE-001 → Cost of equity capital
  wacccalc.json / Cost of Capital ! C64 : FM-wacccalc-KD-POST-001 → After-tax cost of debt
  cfcalc.json / FCFF computation ! C20 : FM-cfcalc-FCFF-001 → Free cash flow to firm
  ...

=== Total ===
Formulas: 25
Unique workbooks: 5
```

**KHÔNG sửa. CHỈ catalog. Output này sẽ dùng cho T18 (WACC recompute).**
