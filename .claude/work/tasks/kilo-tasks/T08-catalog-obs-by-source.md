# T08: CATALOG 250 OBSERVATIONS BY SOURCE

**Độ khó:** ⭐ Cực dễ
**Thời gian:** 1-2 phút
**Yêu cầu:** T06 PASS
**Mục tiêu:** Phân loại 250 observations theo sourceArtifact để biết dữ liệu gốc từ đâu.

---

## NHIỆM VỤ

Ghi vào `logs\T08-source-distribution.txt`

### Bước 1: Tạo script Node

Lưu `logs\T08-script.js`:
```javascript
const obs = require('./src/assets/data/phase6_3_historical_data_domain.json');

const bySource = {};
const byMetric = {};
const byCountry = {};
const byYear = {};

obs.forEach(o => {
  bySource[o.sourceArtifact] = (bySource[o.sourceArtifact] || 0) + 1;
  byMetric[o.metricId] = (byMetric[o.metricId] || 0) + 1;
  byCountry[o.geographicScope || '—'] = (byCountry[o.geographicScope || '—'] || 0) + 1;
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
```

### Bước 2: Chạy

```bash
cd .claude\screens\prototype
node ..\..\work\tasks\kilo-tasks\logs\T08-script.js > ..\..\work\tasks\kilo-tasks\logs\T08-source-distribution.txt 2>&1
```

## OUTPUT MẪU

```
=== BY sourceArtifact ===
  reference_data_damodaran.json : 154
  industry_data.json : 96

=== BY metricId ===
  MTX-RISK-007 : 154  (Country Risk Premium)
  MTX-RISK-008 : 96   (Industry Unlevered Beta)

=== Top 10 countries ===
  United States : 1
  United Kingdom : 1
  China : 1
  ...

=== BY period ===
  2026 : 250

=== Total ===
Observations: 250
Unique sources: 2
Unique metrics: 2
Unique countries: 154
```

**KHÔNG sửa. CHỈ catalog.**
