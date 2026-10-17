const path = require('path');
const f = require(path.join('C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/screens/prototype/src/assets/data/phase6_4_formula_registry.json'));

const byFile = {};
const byMetric = {};
const byCell = {};

f.forEach(formula => {
  byFile[formula.sourceFile] = (byFile[formula.sourceFile] || 0) + 1;
  byMetric[formula.relatedMetricId || '-'] = (byMetric[formula.relatedMetricId || '-'] || 0) + 1;
  byCell[formula.sourceSheet || '-'] = (byCell[formula.sourceSheet || '-'] || 0) + 1;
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
