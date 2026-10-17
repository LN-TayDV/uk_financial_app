const path = require('path');
const obs = require(path.join('C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/screens/prototype/src/assets/data/phase6_3_historical_data_domain.json'));

const bySource = {};
const byMetric = {};
const byCountry = {};
const byYear = {};

obs.forEach(o => {
  bySource[o.sourceArtifact] = (bySource[o.sourceArtifact] || 0) + 1;
  byMetric[o.metricId] = (byMetric[o.metricId] || 0) + 1;
  byCountry[o.geographicScope || '-'] = (byCountry[o.geographicScope || '-'] || 0) + 1;
  byYear[o.period] = (byYear[o.period] || 0) + 1;
});

console.log('=== BY sourceArtifact ===');
Object.entries(bySource).sort((a,b) => b[1]-a[1]).forEach(([k,v]) => console.log(' ', k, ':', v));

console.log('\n=== BY metricId ===');
Object.entries(byMetric).sort((a,b) => b[1]-a[1]).forEach(([k,v]) => console.log(' ', k, ':', v));

console.log('\n=== Top 10 countries ===');
Object.entries(byCountry).sort((a,b) => b[1]-a[1]).slice(0,10).forEach(([k,v]) => console.log(' ', k, ':', v));

console.log('\n=== BY period ===');
Object.entries(byYear).sort().forEach(([k,v]) => console.log(' ', k, ':', v));

console.log('\n=== Total ===');
console.log('Observations:', obs.length);
console.log('Unique sources:', Object.keys(bySource).length);
console.log('Unique metrics:', Object.keys(byMetric).length);
console.log('Unique countries:', Object.keys(byCountry).length);
