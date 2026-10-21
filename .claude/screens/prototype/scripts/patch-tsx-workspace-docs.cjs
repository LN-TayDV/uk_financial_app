#!/usr/bin/env node
/**
 * Patch TSX docs (SPEC + domain/design.md + entity/design.md) để ghi nhận
 * Metric Detail Workspace dùng chung 8 màn TSX.
 *
 * Usage:
 *   node scripts/patch-tsx-workspace-docs.cjs          # áp dụng
 *   node scripts/patch-tsx-workspace-docs.cjs --check  # chỉ báo cáo
 *
 * Idempotent: mỗi khối patch có marker riêng, đã có thì bỏ qua.
 * CommonJS (file .cjs) — dùng `import` sẽ lỗi "Cannot use import statement outside a module".
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const SCREENS_DIR = path.join(ROOT, '.claude', 'screens', 'TSX');
const CHECK_ONLY = process.argv.includes('--check');

const MARKER = 'metricDetailWorkspace';

const SCREENS = [
  {
    dir: path.join('001', 'a'),
    screen: 'TSX-001a',
    prefix: 'TSX001A',
    algo: 'ALGO-TSX001-004',
    uc: 'UC-TSX-001-005',
    mode: 'metric',
    entryAlgo: 'kpiDetailBtn · metricTable code',
    entryBinding: 'kpiDetailBtn / metricTable code (click)',
    slotEnable: 'LOADED · mã có trong registry workspace',
    actionEffect: 'Mở Metric Detail Workspace dùng chung 8 màn — BR-TSX-046…048',
  },
  {
    dir: path.join('001', 'b'),
    screen: 'TSX-001b',
    prefix: 'TSX001B',
    algo: 'ALGO-TSX001B-005',
    uc: 'UC-TSX-002-003',
    mode: 'picker',
    entryAlgo: 'actionDetailBtn',
    entryBinding: 'actionDetailBtn (click)',
    slotEnable: 'LOADED · mở ở chế độ chọn chỉ tiêu',
    actionEffect: 'Mở Metric Detail Workspace (chế độ chọn chỉ tiêu) — BR-TSX-046…048',
  },
  {
    dir: path.join('001', 'c'),
    screen: 'TSX-001c',
    prefix: 'TSX001C',
    algo: 'ALGO-TSX001C-005',
    uc: 'UC-TSX-003-005',
    mode: 'picker',
    entryAlgo: 'actionDetailBtn',
    entryBinding: 'actionDetailBtn (click)',
    slotEnable: 'LOADED · mở ở chế độ chọn chỉ tiêu',
    actionEffect: 'Mở Metric Detail Workspace (chế độ chọn chỉ tiêu) — BR-TSX-046…048',
  },
  {
    dir: path.join('002', 'b'),
    screen: 'TSX-002b',
    prefix: 'TSX002B',
    algo: 'ALGO-TSX002B-004',
    uc: 'UC-TSX-003-004',
    mode: 'metric',
    entryAlgo: 'metricCode · metricLabel nổi bật',
    entryBinding: 'metricCode / metricLabel (click)',
    slotEnable: 'LOADED · mã có trong registry workspace',
    actionEffect: 'Mở Metric Detail Workspace dùng chung 8 màn — BR-TSX-046…048',
  },
  {
    dir: path.join('003', 'a'),
    screen: 'TSX-003a',
    prefix: 'TSX003A',
    algo: 'ALGO-TSX003-006',
    uc: 'UC-TSX-004-006',
    mode: 'metric',
    entryAlgo: 'metricCode (mở tại kỳ gốc)',
    entryBinding: 'metricCode (click)',
    slotEnable: 'LOADED · mã có trong registry workspace',
    actionEffect: 'Mở Metric Detail Workspace dùng chung 8 màn — BR-TSX-046…048',
  },
  {
    dir: path.join('101', 'a'),
    screen: 'TSX-101a',
    prefix: 'TSX101A',
    algo: 'ALGO-TSX101-005',
    uc: 'UC-TSX-005-005',
    mode: 'metric',
    entryAlgo: 'metricCode (chỉ mã có trong registry)',
    entryBinding: 'metricCode (click)',
    slotEnable: 'LOADED · mã có trong registry workspace',
    actionEffect: 'Mở Metric Detail Workspace dùng chung 8 màn — BR-TSX-046…048',
  },
  {
    dir: path.join('102', 'a'),
    screen: 'TSX-102a',
    prefix: 'TSX102A',
    algo: 'ALGO-TSX102-005',
    uc: 'UC-TSX-006-005',
    mode: 'picker',
    entryAlgo: 'actionDetailBtn',
    entryBinding: 'actionDetailBtn (click)',
    slotEnable: 'LOADED · mở ở chế độ chọn chỉ tiêu',
    actionEffect: 'Mở Metric Detail Workspace (chế độ chọn chỉ tiêu) — BR-TSX-046…048',
  },
];

/* ------------------------------------------------------------------ utils */

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

function write(file, content) {
  if (CHECK_ONLY) return;
  fs.writeFileSync(file, content, 'utf8');
}

/** Vị trí chèn cuối bảng markdown: sau header + separator, trước dòng không bắt đầu bằng '|'. */
function tableEndIndex(lines, headerRe, from = 0) {
  const hi = lines.findIndex((l, i) => i >= from && headerRe.test(l));
  if (hi === -1) return -1;
  let i = hi + 2; // bỏ header + separator
  while (i < lines.length && lines[i].trim().startsWith('|')) i++;
  return i;
}

function insertAt(lines, index, rows) {
  lines.splice(index, 0, ...rows);
}

function hasMarker(text, marker) {
  return text.includes(marker);
}

/* -------------------------------------------------------------- SPEC patch */

function patchSpec(cfg, file) {
  let text = read(file);
  const changed = [];
  if (hasMarker(text, MARKER)) return { file, changed: [], skipped: true };

  const lines = text.split(/\r?\n/);
  const appOp = cfg.mode === 'picker'
    ? '`openMetricPicker()` → `GET /api/v1/insight/metrics` (registry) → `POST /api/v1/insight/metric-detail`'
    : '`openMetricDetailFor(metricCode, periodId)` → `POST /api/v1/insight/metric-detail`';
  const nextState = cfg.mode === 'picker'
    ? 'mở Metric Detail Workspace (chế độ chọn chỉ tiêu)'
    : 'mở Metric Detail Workspace (overlay)';

  // 4.4 Slot Sheet
  let idx = tableEndIndex(lines, /^\| Slot \| Zone \| Glyph \|/);
  if (idx === -1) throw new Error(`${cfg.screen}: không tìm thấy bảng Slot Sheet`);
  insertAt(lines, idx, [`| metricDetailWorkspace | Z-DLG (overlay) | panel | ✓ | XL | ${cfg.slotEnable} |`]);
  changed.push('§4.4 Slot Sheet');

  // 4.5 Binding Sheet
  idx = tableEndIndex(lines, /^\| Slot \| Event \| App Operation \|/);
  if (idx === -1) throw new Error(`${cfg.screen}: không tìm thấy bảng Binding Sheet`);
  insertAt(lines, idx, [
    `| ${cfg.entryBinding} | click | ${appOp} | ${cfg.algo} | ${nextState} | ${cfg.prefix}_DETAIL_HINT |`,
  ]);
  changed.push('§4.5 Binding Sheet');

  // 4.6 Exceptions
  idx = tableEndIndex(lines, /^\| Exception \| Reason \| Impact \|/);
  if (idx === -1) throw new Error(`${cfg.screen}: không tìm thấy bảng Exceptions`);
  insertAt(lines, idx, [
    '| Mở chi tiết chỉ tiêu nhưng chỉ tiêu không có trong registry | `METRIC_NOT_SUPPORTED` (HTTP 404) | Overlay hiện lỗi; màn đang xem **không** bị ảnh hưởng | BR-TSX-046 |',
    '| Workspace mở nhưng kỳ không giữ dòng số liệu gốc | `sourceFacts = []` | Tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*; `provenanceStatus = none` — không dựng filing giả | BR-TSX-047 |',
    '| Workspace hiển thị giá trị thiếu | `status ≠ OK` | Hiện `—` kèm mã lý do ổn định — **không** phải `0` | BR-TSX-048 |',
  ]);
  changed.push('§4.6 Exceptions');

  // 4.7 ALGO Mapping
  idx = tableEndIndex(lines, /^\| Screen Element \| ALGO ID \|/);
  if (idx === -1) throw new Error(`${cfg.screen}: không tìm thấy bảng ALGO Mapping`);
  insertAt(lines, idx, [
    `| ${cfg.entryAlgo} | ${cfg.algo} | Mở Metric Detail Workspace dùng chung — 1 hợp đồng \`metric-detail\`, 8 tab (BR-TSX-046…048) |`,
  ]);
  changed.push('§4.7 ALGO Mapping');

  // §6 Hành động — mã A kế tiếp
  const sec6 = lines.findIndex((l) => l.startsWith('## §6 '));
  if (sec6 === -1) throw new Error(`${cfg.screen}: không tìm thấy §6`);
  let maxA = 0;
  for (let i = sec6; i < lines.length && !lines[i].startsWith('## §7'); i++) {
    const m = lines[i].match(/^\| A(\d+) \|/);
    if (m) maxA = Math.max(maxA, Number(m[1]));
  }
  idx = tableEndIndex(lines, /^\| Mã \| Hành động \|/, sec6);
  if (idx === -1) throw new Error(`${cfg.screen}: không tìm thấy bảng §6 Hành động`);
  insertAt(lines, idx, [
    `| A${maxA + 1} | Mở chi tiết chỉ tiêu | query | \`POST /api/v1/insight/metric-detail\` | LOADED | ${cfg.actionEffect} |`,
  ]);
  changed.push(`§6 Hành động (A${maxA + 1})`);

  // §7 — ghi chú hợp đồng workspace (không thêm heading mới)
  const sec7 = lines.findIndex((l) => l.startsWith('## §7 '));
  const sec8 = lines.findIndex((l) => l.startsWith('## §8 '));
  if (sec7 === -1 || sec8 === -1) throw new Error(`${cfg.screen}: không tìm thấy §7/§8`);
  const note = [
    '',
    '> **Metric Detail Workspace (dùng chung 8 màn TSX)** — hợp đồng đầy đủ:',
    '> `POST /api/v1/insight/metric-detail` body `{orgTaxId, metricCode, periodId}` ⇒ `MetricDetailDto`',
    '> (`metric` · `value` · `displayValue` · `dataStatus` · `provenanceStatus` · `certStatus` · `source` ·',
    '> `history` · `comparisons` · `inputs` · `steps` · `sourceFacts` · `matrix` · `dependencies` ·',
    '> `consistency` · `model` · `warnings`); registry chỉ tiêu: `GET /api/v1/insight/metrics`.',
    '> Mã lỗi ổn định (HTTP 404): `METRIC_NOT_SUPPORTED` · `NO_DATA` · `PERIOD_NOT_FOUND`.',
    '> 8 tab: Tổng quan · Lịch sử · **Biểu đồ** · Bảng đầu vào · Ma trận · Công thức · Dữ liệu nguồn · Provenance.',
    '> Nhãn nằm ở bundle chung `.claude/screens/TSX/_shared/i18n/{vi,en}.json` (namespace `TSXMD_`) —',
    '> chi tiết: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §13.',
  ];
  insertAt(lines, sec8, note);
  changed.push('§7 (ghi chú hợp đồng workspace)');

  // §10 Domain Traceability
  const sec10 = lines.findIndex((l) => l.startsWith('## §10 '));
  if (sec10 === -1) throw new Error(`${cfg.screen}: không tìm thấy §10`);
  idx = tableEndIndex(lines, /^\| UI element \| DTO field \|/, sec10);
  if (idx === -1) throw new Error(`${cfg.screen}: không tìm thấy bảng §10`);
  insertAt(lines, idx, [
    `| metricDetailWorkspace | \`metric-detail.value\` · \`.comparisons\` · \`.history\` · \`.sourceFacts\` | MetricDetailWorkspace | ${cfg.algo} | ${cfg.uc} |`,
  ]);
  changed.push('§10 §36A Domain Traceability');

  // §11 — cập nhật dải số hành động
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(.*§6 \(A\d+–A)(\d+)(\).*)$/);
    if (m) {
      lines[i] = m[1] + (maxA + 1) + m[3];
      changed.push('§11 §36B (dải số hành động)');
      break;
    }
  }

  // §14 Liên kết
  const sec14 = lines.findIndex((l) => l.startsWith('## §14 '));
  if (sec14 === -1) throw new Error(`${cfg.screen}: không tìm thấy §14`);
  idx = tableEndIndex(lines, /^\| Màn \| Loại quan hệ \|/, sec14);
  if (idx === -1) throw new Error(`${cfg.screen}: không tìm thấy bảng §14.1`);
  insertAt(lines, idx, [
    `| 8 màn TSX | **shared (component)** | Metric Detail Workspace — mở từ ${cfg.entryAlgo}, dùng **chung** 1 hợp đồng \`metric-detail\` | \`MetricDetailWorkspace.vue\` + \`tsxMetricDetailState.ts\` |`,
  ]);
  changed.push('§14 Liên kết');

  // AC bổ sung
  const acBlock = [
    '',
    '#### AC-7: Mở chi tiết chỉ tiêu từ entry point của màn',
    '',
    `- **Given** đang ở ${cfg.screen}`,
    `- **When** bấm ${cfg.entryBinding}`,
    `- **Then** mở Metric Detail Workspace với đúng \`(metricCode, periodId)\` của entry point;`,
    '  tab "Tổng quan" hiện giá trị + so sánh (kỳ trước · cùng kỳ năm trước) + trạng thái dữ liệu',
    '  (hợp đồng chung `metric-detail` — dùng chung 8 màn TSX).',
    '',
    '#### AC-8: Thiếu dữ liệu trong workspace ≠ 0',
    '',
    '- **Given** kỳ thiếu pack dữ liệu',
    '- **When** mở chi tiết chỉ tiêu của kỳ đó',
    '- **Then** ô giá trị hiện `—` kèm lý do ổn định, **không** hiện `0`; Δ% hiện `—` khi',
    '  mẫu số bằng 0 hoặc thiếu dữ liệu (BR-TSX-048).',
    '',
    '#### AC-9: Không bịa dữ liệu nguồn',
    '',
    '- **Given** kỳ **không** giữ dòng số liệu gốc (`sourceFacts = []`)',
    '- **Then** tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*, badge provenance = `none`,',
    '  và **không** hiện accession / filing URL giả (BR-TSX-047).',
  ];
  lines.push(...acBlock);
  changed.push('§14.3 Acceptance Criteria (AC-7…AC-9)');

  write(file, lines.join('\n'));
  return { file, changed, skipped: false };
}

/* ------------------------------------------------------- domain design patch */

function patchDomain(cfg, file) {
  const text = read(file);
  const lines = text.split(/\r?\n/);
  const changed = [];

  // §6.1 — thêm dòng cuối + tăng Total
  if (!hasMarker(text, 'metricDetailWorkspace | SECTION')) {
    const totalRe = /^\*\*Total: (\d+) screen items\./;
    const totalIdx = lines.findIndex((l) => totalRe.test(l));
    if (totalIdx === -1) throw new Error(`${cfg.screen}: không tìm thấy dòng Total trong domain/design.md`);
    const m = lines[totalIdx].match(totalRe);
    const nextNo = Number(m[1]) + 1;
    lines[totalIdx] = lines[totalIdx].replace(totalRe, `**Total: ${nextNo} screen items.`);
    lines.splice(totalIdx, 0, `| ${nextNo} | metricDetailWorkspace | SECTION | Metric Detail Workspace dùng chung (8 tab) — mở từ ${cfg.entryAlgo} | \`POST /api/v1/insight/metric-detail\` (\`metric-detail.*\`) | ${cfg.algo} | ${cfg.uc} | LOADED | Click → mở overlay | BC-1 · BC-5 |`);
    changed.push('§6.1');
  }

  // §6.2 — bảng tổng hợp domain concept
  if (!hasMarker(text, 'MetricDetailDto')) {
    const sec62 = lines.findIndex((l) => l.startsWith('## §6.2'));
    if (sec62 !== -1) {
      const idx = tableEndIndex(lines, /^\|\s*Domain Concept\s*\|/, sec62);
      if (idx !== -1) {
        const total = (text.match(/\*\*Total: (\d+) screen items\./) || [])[1] || '?';
        lines.splice(idx, 0, `| MetricDetailWorkspace | \`POST /api/v1/insight/metric-detail\` | \`MetricDetailDto\` (chung 8 màn) | #${total} |`);
        changed.push('§6.2');
      }
    }
  }

  // §6 — business rules mới
  if (!hasMarker(text, 'BR-TSX-046')) {
    const sec6 = lines.findIndex((l) => l.startsWith('## 6. Business Rules'));
    if (sec6 !== -1) {
      const idx = tableEndIndex(lines, /^\|\s*Rule ID\s*\|/, sec6);
      if (idx !== -1) {
        lines.splice(idx, 0,
          '| BR-TSX-046 | Mở Metric Detail Workspace phải truyền đúng `(metricCode, periodId)`; chỉ tiêu ngoài registry ⇒ lỗi `METRIC_NOT_SUPPORTED` (404) — **không** che màn đang xem | MUST | `metric_definitions` · `insight_app_service.metricDetail()` |',
          '| BR-TSX-047 | Workspace **không được bịa dữ liệu nguồn**: `sourceFacts` rỗng ⇒ `provenanceStatus = none` + cảnh báo; không dựng accession / filing URL giả | CRITICAL | `source_fact.py` · `period.provenance_status()` |',
          '| BR-TSX-048 | Giá trị thiếu trong workspace ≠ `0`: `status ≠ OK` ⇒ hiện `—` + mã lý do; `deltaPct = null` khi thiếu dữ liệu hoặc mẫu số bằng 0 | MUST | `period_compare.py` (`delta_pct`) |');
        changed.push('§6 Business Rules');
      }
    }
  }

  // §10 — ALGO index + Use Case
  const sec10 = lines.findIndex((l) => l.startsWith('## §10'));
  if (sec10 !== -1) {
    if (!hasMarker(text, 'openMetricDetailFor')) {
      const idx = tableEndIndex(lines, /^\|\s*ALGO-ID\s*\|/, sec10);
      if (idx !== -1) {
        lines.splice(idx, 0, `| ${cfg.algo} | \`openMetricDetailFor\` | \`(metricCode, periodId)\` | \`MetricDetailDto\` | \`POST /api/v1/insight/metric-detail\` (contract chung 8 màn — \`TSX_DOMAIN_RESET.md\` §13) |`);
        changed.push('§10 ALGO index');
      }
    }
    if (!hasMarker(text, 'Inspect the metric detail workspace')) {
      const idx = tableEndIndex(lines, /^\|\s*Use Case ID\s*\|/, sec10);
      if (idx !== -1) {
        lines.splice(idx, 0, `| ${cfg.uc} | Inspect the metric detail workspace | ${cfg.screen} | Mở Metric Detail Workspace dùng chung — 1 hợp đồng \`metric-detail\`, 8 tab (BR-TSX-046…048) |`);
        changed.push('§10 Use Case');
      }
    }
  }

  if (changed.length) write(file, lines.join('\n'));
  return { file, changed, skipped: changed.length === 0 };
}

/* ------------------------------------------------------- entity design patch */

function patchEntity(cfg, file) {
  const text = read(file);
  const lines = text.split(/\r?\n/);
  const changed = [];

  // Thêm VO dùng chung trước mục "## Entity" hoặc "## DTOs"
  if (!hasMarker(text, '### MetricDetailVO')) {
    const anchor = lines.findIndex((l) => /^## (Entity|DTOs)/.test(l));
    if (anchor === -1) throw new Error(`${cfg.screen}: không tìm thấy mục Entity/DTOs trong entity/design.md`);
    const voBlock = [
      '### MetricDetailVO — **contract dùng chung 8 màn TSX** (`POST /api/v1/insight/metric-detail`)',
      '',
      '> Nguồn chuẩn: `uk.fn/fn.ctx/func/dom/insight/metric_detail.py` (`MetricDetail.as_dict()`)',
      '> · mô tả đầy đủ: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §13.2',
      '> · bản chi tiết đầy đủ: `.claude/screens/TSX/002/a/entity/design.md`.',
      '',
      '| Field | Type | Validation | Description | Source |',
      '|-------|------|-----------|-------------|--------|',
      '| metric | `{code, label, pack, field, unit, scale, displayUnit, modelId, description}` | required | Định danh chỉ tiêu | `metric_definitions` |',
      '| periodId | string | required | Kỳ đang xem | `period` |',
      '| value | `{value, status, reason, unit, scale, method}` | `status ≠ OK` ⇒ `reason` bắt buộc | Giá trị + trạng thái + lý do | `metric_result` |',
      '| displayValue | number \\| null | `= value.value × value.scale` | Giá trị đã nhân thang đo | derived |',
      '| dataStatus | `\'real\'` \\| `\'fixture\'` \\| `\'partial\'` \\| `\'empty\'` | required | Trạng thái dữ liệu của kỳ | `period.data_status` |',
      '| provenanceStatus | `\'verified\'` \\| `\'partial\'` \\| `\'none\'` | required | Mức độ truy vết được (BR-TSX-047) | `period.provenance_status` |',
      '| certStatus | string | required | Trạng thái chứng thực của kỳ | `insight/periods.certStatus` |',
      '| source | TsxSourceRefVO \\| null | required | Nguồn của kỳ | `insight/periods.source` |',
      '| history | `{periodId, value, status, reason, unit, scale, dataStatus, grain}[]` | required | Chuỗi lịch sử cùng grain | `metric_detail.build_history` |',
      '| comparisons | `{kind: \'PREVIOUS\' \\| \'YOY\', value, delta, deltaPct, status, reason}[]` | `deltaPct = null` khi mẫu số 0/thiếu | So sánh cùng grain | `period_compare` |',
      '| inputs | `{code, label, role, unit, value, sourceTag, accession, derived}[]` | required | Dòng đầu vào | `metric_definitions` |',
      '| steps | `{expression, value, unit, scale}[]` | required | Bước tính — **Domain tính sẵn**, UI không tính lại | `metric_detail.build_steps` |',
      '| sourceFacts | `{tag, unit, value, accession, filed, filingUrl, derived}[]` | **có thể rỗng** | Dòng số liệu GỐC | `source_fact` |',
      '| matrix | `{columns[], rows[], cells[]}` | required | Chỉ tiêu × kỳ rút gọn | `metric_detail.build_matrix` |',
      '| dependencies | `{dependsOn[], dependents[]}` | DAG — không vòng | Quan hệ phụ thuộc | `metric_definitions.dependency_graph` |',
      '| consistency | `{checkId, label, status: \'PASS\'\\|\'FAIL\'\\|\'SKIPPED\', expected, actual}[]` | required | Kiểm chứng nội tại | `metric_detail.build_consistency` |',
      '| model | ModelProvenanceVO | required | Mô hình · công thức · tài liệu gốc · giới hạn | `model_provenance` |',
      '| warnings | string[] | required | Cảnh báo (VD: kỳ không giữ dòng số liệu gốc) | `insight_app_service._detailWarnings` |',
      '',
      '**Invariants**',
      '- `value.status ≠ OK` ⇒ `displayValue = null` và bắt buộc có `reason` mã ổn định (BR-TSX-048).',
      '- `sourceFacts` rỗng ⇒ `provenanceStatus = "none"` + có `warning`; **không** dựng accession/URL giả (BR-TSX-047).',
      '- `dataStatus = "real"` **chỉ** khi có bằng chứng filing (`accessionNumbers` / `accession` / `facts[].accession`).',
      '- So sánh chỉ trong **cùng grain**; khác grain ⇒ `status = NOT_COMPARABLE`.',
      '- `deltaPct = (v_t − v_{t−1}) / |v_{t−1}| × 100`; mẫu số 0 hoặc thiếu ⇒ `null`.',
      '- `steps[].value` và `consistency[].actual` do Domain tính — UI chỉ hiển thị.',
      '',
      '---',
      '',
    ];
    lines.splice(anchor, 0, ...voBlock);
    changed.push('MetricDetailVO');
  }

  // DTO rows
  if (!hasMarker(text, 'MetricDetailRequest')) {
    const reqIdx = lines.findIndex((l) => l.startsWith('### Request DTO'));
    if (reqIdx !== -1) {
      const idx = tableEndIndex(lines, /^\|\s*DTO\s*\|\s*Fields\s*\|\s*Usage\s*\|/, reqIdx);
      if (idx !== -1) {
        lines.splice(idx, 0, '| `MetricDetailRequest` | `orgTaxId: string \\| null`, `metricCode: string`, `periodId: string \\| null` | `POST /api/v1/insight/metric-detail` (workspace dùng chung) |');
        changed.push('Request DTO');
      }
    }
  }
  if (!hasMarker(text, 'MetricDetailDto')) {
    const resIdx = lines.findIndex((l) => l.startsWith('### Response DTO'));
    if (resIdx !== -1) {
      const idx = tableEndIndex(lines, /^\|\s*DTO\s*\|\s*Fields\s*\|\s*Source\s*\|/, resIdx);
      if (idx !== -1) {
        lines.splice(idx, 0, '| `MetricDetailDto` | `metric, periodId, value, displayValue, dataStatus, provenanceStatus, certStatus, source, history, comparisons, inputs, steps, sourceFacts, matrix, dependencies, consistency, model, warnings` | `POST /api/v1/insight/metric-detail` |');
        lines.splice(idx + 1, 0, '| `MetricDefinitionDto[]` | `code, label, pack, field, unit, scale, displayUnit, modelId, description` | `GET /api/v1/insight/metrics` (registry workspace) |');
        changed.push('Response DTO');
      }
    }
  }

  if (changed.length) write(file, lines.join('\n'));
  return { file, changed, skipped: changed.length === 0 };
}

/* ------------------------------------------------------------------- main */

const results = [];
for (const cfg of SCREENS) {
  const base = path.join(SCREENS_DIR, cfg.dir);
  const spec = path.join(base, 'SPEC.md');
  const domain = path.join(base, 'domain', 'design.md');
  const entity = path.join(base, 'entity', 'design.md');
  for (const f of [spec, domain, entity]) {
    if (!fs.existsSync(f)) throw new Error(`thiếu file: ${f}`);
  }
  results.push(patchSpec(cfg, spec));
  results.push(patchDomain(cfg, domain));
  results.push(patchEntity(cfg, entity));
}

for (const r of results) {
  const rel = path.relative(ROOT, r.file);
  if (r.skipped) {
    console.log(`SKIP  ${rel} (đã có marker)`);
  } else {
    console.log(`PATCH ${rel} → ${r.changed.join(' · ')}`);
  }
}
console.log(CHECK_ONLY ? '\n--check: KHÔNG ghi file' : '\nĐã ghi thay đổi.');
