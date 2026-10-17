# T02: DISCOVER FKB & SPEC STRUCTURE

**Độ khó:** ⭐ Cực dễ
**Thời gian:** 2-3 phút
**Yêu cầu:** T01 PASS
**Mục tiêu:** Khảo sát cấu trúc FKB data + view tree. Không đọc code logic.

---

## NHIỆM VỤ

Khảo sát file system + JSON, ghi kết quả vào:
`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\tasks\kilo-tasks\logs\T02-fkb-discovery.txt`

---

### Bước 1: Liệt kê FKB data files

```bash
cd .claude\screens\prototype
ls -la src\assets\data\*.json
```

Ghi từng file: `<filename> : <bytes> bytes`

### Bước 2: Đếm entries trong mỗi FKB file

```bash
cd .claude\screens\prototype
node -e "console.log('metric_registry:', require('./src/assets/data/metric_registry.json').length, 'entries')"
node -e "console.log('phase6_3_historical:', require('./src/assets/data/phase6_3_historical_data_domain.json').length, 'entries')"
node -e "console.log('phase6_4_formula:', require('./src/assets/data/phase6_4_formula_registry.json').length, 'entries')"
```

### Bước 3: List 9 domain code từ metric_registry

```bash
cd .claude\screens\prototype
node -e "
const m = require('./src/assets/data/metric_registry.json');
const set = new Set();
m.forEach(x => { const r = x.metricId.match(/^MTX-([A-Z]+)-/i); if (r) set.add(r[1].toUpperCase()); });
console.log('Domains:', [...set].sort().join(', '));
console.log('Count:', set.size);
"
```

### Bước 4: List verification status duy nhất

```bash
cd .claude\screens\prototype
node -e "
const m = require('./src/assets/data/metric_registry.json');
const set = new Set();
m.forEach(x => set.add(x.verificationStatus));
console.log('Metric statuses:', [...set].sort().join(', '));

const o = require('./src/assets/data/phase6_3_historical_data_domain.json');
const so = new Set();
o.forEach(x => so.add(x.verificationStatus));
console.log('Obs statuses:', [...so].sort().join(', '));

const f = require('./src/assets/data/phase6_4_formula_registry.json');
const sf = new Set();
f.forEach(x => sf.add(x.verificationStatus));
console.log('Formula statuses:', [...sf].sort().join(', '));
"
```

### Bước 5: Đếm view theo folder

```bash
cd .claude\screens\prototype
for d in ACC ORD PFL SEC APA CAS CFN TAX TSX ANL DAT FRM GOV SET SYS HOM UID; do
  count=$(find src\views -maxdepth 2 -type d -name "$d" 2>/dev/null | head -1)
  if [ -n "$count" ]; then
    n=$(find "$count" -name "*.vue" 2>/dev/null | wc -l)
    echo "$d: $n"
  fi
done
```

## OUTPUT MẪU

```
=== FKB DATA FILES ===
metric_registry.json            : 12345 bytes
phase6_3_historical_data_domain.json : 567890 bytes
phase6_4_formula_registry.json  : 4567 bytes

=== ENTRY COUNTS ===
metric_registry: 43 entries
phase6_3_historical: 250 entries
phase6_4_formula: 25 entries

=== DOMAINS (9 expected) ===
ADJ, CAP, CASH, EVA, LBO, MAC, MUL, RISK, VAL
Count: 9

=== VERIFICATION STATUSES ===
Metric: VERIFIED, PARTIALLY_VERIFIED, DERIVED
Obs: VERIFIED
Formula: VERIFIED, PARTIALLY_VERIFIED

=== VIEW COUNT BY FOLDER ===
ACC: 14
ORD: 5
PFL: 6
SEC: 5
...
```

**KHÔNG sửa file. KHÔNG đọc logic. Chỉ structural discovery.**
