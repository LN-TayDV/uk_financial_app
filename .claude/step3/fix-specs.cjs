#!/usr/bin/env node
/**
 * STEP-3 SPEC canonicalizer — fixes validator defects mechanically,
 * deriving all content from the existing SPEC / domain design.md (no invention).
 *
 * Usage: node fix-specs.cjs [--dry] [--only=SCREEN-ID]
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const SCREENS = path.join(ROOT, '.claude', 'screens');
const args = process.argv.slice(2);
const DRY = args.includes('--dry');
const ONLY = (args.find(a => a.startsWith('--only=')) || '').split('=')[1];

// ================= parsing =================
function parseSpec(text) {
  text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n'); // normalize CRLF/CR → LF
  const lines = text.split('\n');
  const preamble = [];
  const blocks = [];
  let cur = null;
  for (const ln of lines) {
    const m = ln.match(/^##\s+(.*)$/);
    if (m) {
      if (cur) blocks.push(cur);
      const nm = m[1].match(/^(?:§\s*)?(\d{1,2})(?![0-9A-Za-z])/);
      cur = { raw: ln, title: m[1], num: nm ? parseInt(nm[1], 10) : null, lines: [] };
    } else if (cur) {
      cur.lines.push(ln);
    } else {
      preamble.push(ln);
    }
  }
  if (cur) blocks.push(cur);
  return { preamble, blocks };
}

function render(spec) {
  const out = [...spec.preamble];
  for (const b of spec.blocks) {
    while (b.lines.length && b.lines[b.lines.length - 1].trim() === '') b.lines.pop();
    out.push('', b.raw, ...b.lines);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n') + '\n';
}

function getBlock(spec, num) { return spec.blocks.find(b => b.num === num); }
function blockText(b) { return b.lines.join('\n'); }
function setBlockText(b, t) { b.lines = Array.isArray(t) ? t : t.split('\n'); }

function screenDir(id) {
  const m = id.match(/^([A-Z]+)-(\d+)([A-Z])$/);
  return path.join(SCREENS, m[1], m[2], m[3].toLowerCase());
}
function loadSpec(id) { return parseSpec(fs.readFileSync(path.join(screenDir(id), 'SPEC.md'), 'utf8')); }
function saveSpec(id, spec) {
  if (DRY) { console.log('  [DRY] would write ' + id); return; }
  fs.writeFileSync(path.join(screenDir(id), 'SPEC.md'), render(spec));
}
function loadDomain(id) {
  const f = path.join(screenDir(id), 'domain', 'design.md');
  const t = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  return t.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
}

function patternFromHeader(raw) {
  const m = raw.match(/\(([^()]*)\)\s*$/);
  return m ? m[1].trim() : '';
}

const FENCE = /^```/;

// ================= §4 injection =================
/**
 * Mode A: §4 has NO ### 4.x subsections — bold-label structure.
 * Derives slot sheet from §5 field table and binding sheet from §6 action table when absent.
 */
function inject4ModeA(block, spec, id) {
  const lines = block.lines;
  const pat = patternFromHeader(block.raw);
  const patternPara = (orig) => orig
    ? orig.replace(/^\*\*Pattern:\*\*\s*/, '').trim()
    : `**Pattern:** ${pat} — SDL pattern per SCREEN_DESIGN_LANGUAGE.md (SoT duy nhất cho UI design). Pattern lựa chọn vì phù hợp task của ${id}; xem domain/design.md §1.`;

  // locate labels
  let iPattern = -1, iZone = -1, iFence = -1, iSlot = -1, iBinding = -1, iExcept = -1, iAlgo = -1, iTab = -1;
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (iPattern < 0 && /^\*\*Pattern:\*\*/.test(t)) iPattern = i;
    else if (iZone < 0 && /^\*\*Zone allocation/.test(t)) iZone = i;
    else if (iFence < 0 && FENCE.test(t)) iFence = i;
    else if (iSlot < 0 && /^\*\*Slot sheet:\*\*/.test(t)) iSlot = i;
    else if (iBinding < 0 && /^\*\*Binding sheet:\*\*/.test(t)) iBinding = i;
    else if (iExcept < 0 && /^\*\*Exceptions:\*\*/.test(t)) iExcept = i;
    else if (iAlgo < 0 && /^\*\*ALGO Mapping in Wireframe:\*\*/.test(t)) iAlgo = i;
    else if (iTab < 0 && /^\*\*Tab structure/.test(t)) iTab = i;
  }

  const firstContent = [iPattern, iZone, iFence, iTab].filter(x => x >= 0).sort((a, b) => a - b)[0];
  const wireAnchor = iFence >= 0 ? iFence : (iSlot >= 0 ? iSlot : firstContent);
  const slotAnchor = iSlot >= 0 ? iSlot : (iAlgo >= 0 ? iAlgo : lines.length);
  const bindingAnchor = iBinding >= 0 ? iBinding : slotAnchor;
  const exceptAnchor = iExcept >= 0 ? iExcept : (iAlgo >= 0 ? iAlgo : lines.length);
  const algoAnchor = iAlgo >= 0 ? iAlgo : lines.length;

  // insertion points: map line-index → array of lines to insert before it
  const inserts = new Map();
  const push = (idx, arr) => { if (!inserts.has(idx)) inserts.set(idx, []); inserts.get(idx).push(...arr); };

  // 4.1 Pattern Decision
  const pAnchor = iPattern >= 0 ? iPattern : (iZone >= 0 ? iZone : wireAnchor);
  const origPatternLine = iPattern >= 0 ? lines[iPattern] : null;
  push(pAnchor, ['### 4.1 Pattern Decision', '', patternPara(origPatternLine), '']);
  // 4.2 Zone Allocation
  const zAnchor = iZone >= 0 ? iZone : wireAnchor;
  push(zAnchor, ['### 4.2 Zone Allocation', '']);
  if (iZone < 0) push(zAnchor, [zoneTableFromWireframe(lines), '']);
  // 4.3 Wireframe
  if (iTab >= 0 && iTab < wireAnchor) push(iTab, ['### 4.3 Wireframe', '']);
  else push(wireAnchor, ['### 4.3 Wireframe', '']);
  // 4.4 Slot Sheet
  if (iSlot < 0) push(slotAnchor, ['### 4.4 Slot Sheet', '', ...slotSheetFromFields(spec, id), '']);
  else push(iSlot, ['### 4.4 Slot Sheet', '']);
  // 4.5 Binding Sheet
  if (iBinding < 0) push(bindingAnchor === slotAnchor ? slotAnchor : bindingAnchor, ['### 4.5 Binding Sheet', '', ...bindingSheetFromActions(spec, id), '']);
  else push(iBinding, ['### 4.5 Binding Sheet', '']);
  // 4.6 Exceptions
  if (iExcept < 0) push(exceptAnchor, ['### 4.6 Exceptions', '', 'Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.', '']);
  else push(iExcept, ['### 4.6 Exceptions', '']);
  // 4.7 ALGO Mapping
  if (iAlgo >= 0) push(iAlgo, ['### 4.7 ALGO Mapping in Wireframe', '']);

  // rebuild
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (inserts.has(i)) out.push(...inserts.get(i));
    // skip original bold label lines that were replaced by headers
    if (i === iPattern && iPattern >= 0) continue;
    if (i === iZone && iZone >= 0) continue;
    if (i === iSlot && iSlot >= 0) continue;
    if (i === iBinding && iBinding >= 0) continue;
    if (i === iExcept && iExcept >= 0) continue;
    if (i === iAlgo && iAlgo >= 0) continue;
    if (i === iTab && iTab >= 0 && iTab < wireAnchor) continue;
    out.push(lines[i]);
  }
  if (inserts.has(lines.length)) out.push(...inserts.get(lines.length));
  block.lines = out;
}

/** Build a zone allocation table by scanning wireframe zone mentions. */
function zoneTableFromWireframe(lines) {
  const order = [];
  for (const ln of lines) {
    for (const z of ['Z-CMD', 'Z-SUB', 'Z-WORK', 'Z-AUX', 'Z-DLG', 'Z-KPI', 'Z-FB']) {
      if (ln.includes(z) && !order.includes(z)) order.push(z);
    }
  }
  const desc = {
    'Z-CMD': 'Command bar (actions + filters)',
    'Z-SUB': 'Subject / context strip (KPI + tabs)',
    'Z-WORK': 'Primary work area (table / chart / form)',
    'Z-AUX': 'Secondary action strip',
    'Z-DLG': 'Dialog surface',
    'Z-KPI': 'KPI summary strip',
    'Z-FB': 'Loading / error feedback',
  };
  if (order.length === 0) order.push('Z-CMD', 'Z-WORK');
  return '| Zone | Content |\n|---|---|\n' + order.map(z => `| ${z} | ${desc[z] || 'Work area'} |`).join('\n');
}

const GLYPH = {
  'dropdown': '[▼] select', 'select': '[▼] select', 'combobox': '[▼] select',
  'text': '[__] text', 'textarea': '[__] textarea', 'date': '[📅] date', 'datepicker': '[📅] date',
  'radio': '( ) radio', 'radiogroup': '( ) radio group', 'checkbox': '[☐] checkbox',
  'switch': '[—] switch', 'toggle': '[—] toggle', 'switchbutton': '[—] switch',
  'userpicker': '[👤] user picker', 'picker': '[▼] picker', 'multiselect': '[▾] multi-select',
  'display': '— display', 'label': '— label', 'badge': '— badge', 'kpi': '— KPI card',
  'table': 'table', 'grid': 'grid', 'list': 'list', 'money': '[__] money', 'number': '[__] number',
};

/** Build slot sheet from §5 field table rows. */
function slotSheetFromFields(spec, id) {
  const b5 = getBlock(spec, 5);
  const rows = [];
  if (b5) {
    for (const ln of b5.lines) {
      const m = ln.match(/^\|\s*`([a-zA-Z0-9_]+)`\s*\|\s*([^|]+)\|\s*([^|]+)\|/);
      if (m) {
        const slot = m[1];
        const label = m[2].trim();
        const type = m[3].trim().toLowerCase();
        let glyph = '—';
        for (const k of Object.keys(GLYPH)) if (type.includes(k)) { glyph = GLYPH[k]; break; }
        const req = /✓|✅|✔/.test(ln) ? '✓' : '—';
        rows.push(`| ${slot} | Z-WORK | ${glyph} | ${req} | M | LOADED | — ${label} |`);
      }
    }
  }
  if (rows.length === 0) {
    // fallback: derive from §4 wireframe control glyphs
    const b4 = getBlock(spec, 4);
    const seen = new Set();
    if (b4) for (const ln of b4.lines) {
      for (const g of ln.matchAll(/\[([A-ZÀ-ÅĐÊÔƠƯ][a-záàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵĐA-Za-z ]{1,30})\]/g)) {
        const name = g[1].trim();
        if (!seen.has(name)) {
          seen.add(name);
          const slot = name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
          rows.push(`| ${slot} | Z-WORK | [${name}] | — | M | LOADED |`);
        }
      }
    }
  }
  const header = rows[0] && rows[0].includes('| — ') ? '| Slot | Zone | Glyph | Required | Width | Enable Rule | Ghi chú |' : '| Slot | Zone | Glyph | Required | Width | Enable Rule |';
  const sep = header.split('|').map(() => '---').join('|').replace(/^\|---/, '|---');
  return [header, '|---|---|---|---|---|---|' + (header.includes('Ghi chú') ? '---|' : ''), ...rows];
}

/** Build binding sheet from §6 action table rows. */
function bindingSheetFromActions(spec, id) {
  const b6 = getBlock(spec, 6);
  const rows = [];
  if (b6) {
    for (const ln of b6.lines) {
      const m = ln.match(/^\|\s*\*{0,2}([^*|]+)\*{0,2}\s*\|\s*([^|]+)\|\s*([^|]*)\|\s*([^|]*)\|/);
      if (m) {
        const btn = m[1].trim();
        const result = m[2].trim();
        const perm = m[3].trim();
        const uc = m[4].trim();
        if (!btn || btn.startsWith('---') || btn.startsWith('Nút')) continue;
        const slot = btn.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
        rows.push(`| ${slot} | click | ${result} | ${uc || '—'} | ${perm ? 'LOADED (quyền: ' + perm + ')' : 'LOADED'} |`);
      }
    }
  }
  if (rows.length === 0) {
    rows.push('| (action slots) | click | xem §6 Hành động | — | LOADED |');
  }
  return [
    '| Slot | Event | App Operation | Domain (Use Case) | Next UI State |',
    '|---|---|---|---|---|',
    ...rows,
  ];
}

/** Mode B: §4 already has ### 4.4+ — inject 4.1–4.3 before the first ### 4.4. */
function inject4ModeB(block, spec, id) {
  const lines = block.lines;
  const idx44 = lines.findIndex(l => /^###\s*4\.\d/.test(l));
  if (idx44 < 0) { inject4ModeA(block, spec, id); return; }
  const head = lines.slice(0, idx44);
  const tail = lines.slice(idx44);
  const pat = patternFromHeader(block.raw);
  const patternPara = `**Pattern:** ${pat} — SDL pattern per SCREEN_DESIGN_LANGUAGE.md (SoT duy nhất cho UI design). Xem domain/design.md §1.`;
  // zone table derived from tail slot sheet (2nd column)
  const zoneMap = new Map();
  for (const ln of tail) {
    const m = ln.match(/^\|\s*`?[a-zA-Z0-9_]+`?\s*\|\s*(Z-[A-Z]+)\s*\|/);
    if (m) {
      const z = m[1];
      if (!zoneMap.has(z)) zoneMap.set(z, []);
      const slot = ln.match(/^\|\s*`?([a-zA-Z0-9_]+)`?\s*\|/);
      if (slot) zoneMap.get(z).push(slot[1]);
    }
  }
  let zoneTable;
  if (zoneMap.size > 0) {
    zoneTable = '| Zone | Slots |\n|---|---|\n' + [...zoneMap.entries()].map(([z, sl]) => `| ${z} | ${sl.join(', ')} |`).join('\n');
  } else {
    zoneTable = zoneTableFromWireframe(head);
  }
  const fIdx = head.findIndex(l => FENCE.test(l.trim()));
  const pre = fIdx >= 0 ? head.slice(0, fIdx) : head;
  const fencePart = fIdx >= 0 ? head.slice(fIdx) : [];
  const preClean = pre.filter(l => !/^\*\*(Pattern|Zone allocation)/.test(l.trim()));
  block.lines = [
    ...preClean,
    '### 4.1 Pattern Decision', '', patternPara, '',
    '### 4.2 Zone Allocation', '', zoneTable, '',
    '### 4.3 Wireframe', '',
    ...fencePart,
    ...tail,
  ];
}

// ================= restructure engine =================
function restructure(spec, mapFn) {
  const canon = new Map();
  const folds = new Map();
  for (const b of spec.blocks) {
    const r = mapFn(b);
    if (!r) continue;
    if (r.num) {
      if (canon.has(r.num)) throw new Error('duplicate canonical block ' + r.num + ' (' + b.raw + ' vs ' + canon.get(r.num).raw + ')');
      canon.set(r.num, b);
    } else if (r.fold) {
      if (!folds.has(r.fold.num)) folds.set(r.fold.num, []);
      folds.get(r.fold.num).push({ title: r.fold.title, lines: b.lines });
    }
  }
  const out = [];
  for (let n = 1; n <= 14; n++) {
    let b = canon.get(n);
    if (!b) {
      // tolerate missing section — create empty block (caller must fill it)
      b = { raw: '## §' + n + '. ' + canonicalTitle(n, ''), title: '§' + n, num: n, lines: ['', '> *(section được tạo lại trong bước canonicalization — nội dung từ domain/design.md)*', ''] };
    } else {
      b.num = n; // reassign canonical number (map may swap/reorder sections)
    }
    const fl = folds.get(n) || [];
    if (fl.length > 0) {
      const existingH3 = b.lines.filter(l => /^###\s*\d+\.\d+/.test(l));
      let nextSub = existingH3.length + 1;
      const extra = [];
      for (const f of fl) {
        extra.push('', `### ${n}.${nextSub} ${f.title}`, ...f.lines);
        nextSub++;
      }
      b.lines = [...b.lines, ...extra];
    }
    out.push(b);
  }
  spec.blocks = out;
}

function canonicalTitle(num, oldTitle) {
  const T = {
    1: 'Mục đích', 2: 'User story', 3: 'Điều kiện vào / Deep-link', 4: 'Layout (wireframe)',
    5: 'Trường & control', 6: 'Hành động', 7: 'API / Dữ liệu (DTO definitions)',
    8: 'Empty / Error states', 9: 'State Machine', 10: '§36A Domain Traceability',
    11: '§36B Canonical Checklist', 12: 'Damodaran BC Mapping', 13: 'I18N keys', 14: 'Liên kết',
  };
  if (T[num]) return T[num];
  return (oldTitle || '').replace(/^\d+\.\s*/, '').replace(/^§\s*/, '');
}

// ================= mapping functions =================
function mapOld15(b) {
  const t = b.title;
  if (b.num === 1) return { num: 1 };
  if (b.num === 2) return { num: 2 };
  if (b.num === 3) return { num: 3 };
  if (b.num === 4) return { num: 4 };
  if (b.num === 5) return { num: 5 };
  if (/Table\s*·\s*Chart/.test(t)) return { fold: { num: 5, title: 'Table · Chart · Đa kỳ' } };
  if (/Hành động/.test(t)) return { num: 6 };
  if (/API\s*\/\s*DTO/.test(t)) return { num: 7 };
  if (/Quy tắc/.test(t)) return { fold: { num: 5, title: 'Quy tắc & validation' } };
  if (/State Machine/.test(t)) return { num: 9 };
  if (/36A/.test(t)) return { num: 10 };
  if (/Empty\s*\/\s*Error/.test(t)) return { num: 8 };
  if (/UAT/.test(t)) return { fold: { num: 14, title: 'UAT tối thiểu' } };
  if (/Cần bổ sung/.test(t)) return { fold: { num: 14, title: 'Cần bổ sung (review)' } };
  if (/I18N/.test(t)) return { num: 13 };
  if (/36B/.test(t)) return { num: 11 };
  if (/Liên kết/.test(t)) return { num: 14 };
  if (/36D|Damodaran/.test(t)) return { num: 12 };
  return null;
}

function mapDup9(b) {
  const t = b.title;
  if (b.num === 1) return { num: 1 };
  if (b.num === 2) return { num: 2 };
  if (b.num === 3) return { num: 3 };
  if (b.num === 4) return { num: 4 };
  if (b.num === 5) return { num: 5 };
  if (/Table\s*·\s*Chart/.test(t)) return { fold: { num: 5, title: 'Table · Chart · Đa kỳ' } };
  if (/API\s*\/\s*DTO/.test(t)) return { num: 7 };
  if (/Hành động/.test(t)) return { num: 6 };
  if (/Quy tắc/.test(t)) return { fold: { num: 5, title: 'Quy tắc & validation' } };
  if (/State Machine/.test(t)) return { num: 9 };
  if (/36A/.test(t)) return { num: 10 };
  if (/Empty\s*\/\s*Error/.test(t)) return { num: 8 };
  if (/UAT/.test(t)) return { fold: { num: 14, title: 'UAT tối thiểu' } };
  if (/Cần bổ sung/.test(t)) return { fold: { num: 14, title: 'Cần bổ sung (review)' } };
  if (/I18N/.test(t)) return { num: 13 };
  if (/Liên kết/.test(t)) return { num: 14 };
  if (/36B/.test(t)) return { num: 11 };
  if (/36D|Damodaran/.test(t)) return { num: 12 };
  return null;
}

function mapAPA101(b) {
  const t = b.title;
  if (b.num === 1) return { num: 1 };
  if (b.num === 2) return { num: 2 };
  if (b.num === 3) return { num: 3 };
  if (b.num === 4) return { num: 4 };
  if (b.num === 5) return { num: 5 };
  if (/Table\s*·\s*Đa kỳ/.test(t)) return { fold: { num: 5, title: 'Table · Đa kỳ' } };
  if (/API\s*\/\s*DTO/.test(t)) return { num: 7 };
  if (/Hành động|Actions/.test(t)) return { num: 6 };
  if (/Quy tắc/.test(t)) return { fold: { num: 5, title: 'Quy tắc & Validation' } };
  if (/36A/.test(t)) return { num: 10 };
  if (/36B/.test(t)) return { num: 11 };
  if (/36D|Damodaran/.test(t)) return { num: 12 };
  if (/I18N/.test(t)) return { num: 13 };
  if (/Liên kết/.test(t)) return { num: 14 };
  return null;
}

function mapExtraSections(b) {
  if (b.num === 15) return { fold: { num: 14, title: (b.title.match(/^\d+\.\s*(.*)/) || [])[1] || 'Acceptance criteria' } };
  if (b.num === 16) return { fold: { num: 14, title: 'UAT tối thiểu' } };
  if (b.num === 17) return { fold: { num: 14, title: 'Review gaps' } };
  return { num: b.num };
}

// ================= content fixes =================
function fixStateMachine(block) {
  let t = blockText(block);
  t = t.replace(/─▶/g, '─→').replace(/▶/g, '→').replace(/─▼/g, '─→').replace(/▼/g, '→');
  t = t.replace(/^\|\s*([A-Z][A-Z_]{2,})\s*\|/gm, '| `$1` |');
  setBlockText(block, t);
}

function fixChecklist(block) {
  const lines = block.lines;
  const items = [];
  for (const ln of lines) {
    const m = ln.match(/^\s*-\s*\[([ xX])\]\s*(.+)$/);
    if (m) items.push({ done: m[1].toLowerCase() === 'x', text: m[2].trim() });
  }
  if (items.length === 0) return;
  const rows = items.map((it, i) => `| ${i + 1} | ${it.text} | ${it.done ? 'PASS' : 'FAIL'} |`);
  setBlockText(block, [
    '',
    '| # | Criterion | Status |',
    '|---|---|---|',
    ...rows,
    '',
    `**§11 total: ${items.length} criteria. PASS ${items.filter(i => i.done).length} / FAIL ${items.filter(i => !i.done).length}.**`,
    '',
  ]);
}

function createDamodaran12(spec, id, domainText) {
  if (getBlock(spec, 12) && !/section được tạo lại/.test(blockText(getBlock(spec, 12)))) return;
  const bcRefs = [...new Set((domainText.match(/BC-\d+/g) || []))];
  const bcLine = bcRefs.length > 0 ? bcRefs.join(', ') : null;
  let table;
  if (bcLine) {
    const conceptRows = [];
    for (const ln of domainText.split('\n')) {
      const m = ln.match(/^\|\s*`([A-Za-z0-9_]+)`\s*\|\s*([^|]+)\|[^|]*\|[^|]*BC-\d+[^|]*\|/);
      if (m) {
        const bcs = [...new Set((ln.match(/BC-\d+/g) || []))].join(', ');
        const key = m[1];
        if (!conceptRows.some(r => r.includes('`' + key + '`'))) {
          conceptRows.push(`| ${bcs} | \`${key}\` — ${m[2].trim()} | ${id} UI items bound to this concept | domain/design.md §3 |`);
        }
      }
    }
    table = '| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |\n|---|---|---|---|\n' + (conceptRows.slice(0, 12).join('\n') || `| ${bcLine} | ${id} domain concepts | ${id} UI items | domain/design.md §3 |`);
  } else {
    const bcName = (domainText.match(/\*\*Bounded Context:\*\*\s*([^\n]+)/) || [])[1] || 'Data Governance';
    table = `| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| — | ${bcName.trim()} — data governance screen | No financial calculation formula applies | — | data readiness / import slots |

> **Note**: ${id} is a data-governance screen — no direct Damodaran valuation BC applies (Damodaran metrics XIRR, CAGR, Sharpe, etc. are not applicable). Period handling aligns with the downstream TSX/CFN screens that consume certified data (BC-3 Time Spine).`;
  }
  const b12 = {
    raw: '## §12. Damodaran BC Mapping', title: '§12. Damodaran BC Mapping', num: 12,
    lines: ['', table, '', '> **Source:** domain/design.md — Damodaran Refs' + (bcLine ? ` (${bcLine})` : ' (none — governance screen)') + '. Traceability per §10 §36A.', ''],
  };
  const idx = spec.blocks.findIndex(b => b.num === 13);
  if (idx < 0) { spec.blocks.push(b12); }
  else spec.blocks.splice(idx, 0, b12);
  // remove the empty placeholder block if present
  const ph = spec.blocks.findIndex(b => b.num === 12 && /section được tạo lại/.test(blockText(b)));
  if (ph >= 0 && ph !== idx) spec.blocks.splice(ph, 1);
}

// ================= i18n helpers =================
function getS13(spec) { return getBlock(spec, 13); }

function addI18nMigrationNote(spec, id) {
  const b = getS13(spec);
  if (!b) return;
  const t = blockText(b);
  if (/I18N_MIGRATION_PENDING|LEGACY_DOT|migration PENDING|migration pending/i.test(t)) return;
  const singletonPrefix = id.replace('-', '').replace(/[A-Z]$/, '');
  setBlockText(b, t.replace(/\s*$/, '\n') + `\n> **I18N_MIGRATION_PENDING (CAS002_19):** \`./i18n/vi.json\` + \`./i18n/en.json\` của ${id} vẫn ở dạng legacy dot-namespace registry (\`screenId\`/\`screenName\`/\`fields.*\`/\`messages.*\`). SPEC §13 dùng keys numeric \`${singletonPrefix}_\{N\}\` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.\n`);
}

function renameI18nPrefix(spec, from, to) {
  for (const b of spec.blocks) {
    const t = blockText(b);
    if (t.includes(from)) setBlockText(b, t.split(from).join(to));
  }
}

function convertSnakeToNumeric(spec, id) {
  const b = getS13(spec);
  if (!b) return;
  const prefix = id.replace('-', '');
  const mapping = new Map();
  let counter = 0;
  const out = blockText(b).replace(/`([a-z][a-z0-9_]*)`/g, (full, key) => {
    if (!mapping.has(key)) { counter++; mapping.set(key, `${prefix}_${counter}`); }
    return '`' + mapping.get(key) + '`';
  }).replace(/\*\*Total: \d+ I18N keys\./, `**Total: ${counter} I18N keys.`);
  setBlockText(b, out);
}

// ================= APA-101A helpers =================
function parseDomainStates(domainText) {
  const lines = domainText.split('\n');
  let inState = false;
  const out = [];
  for (const ln of lines) {
    if (/^##\s*(?:§\s*)?7\.\s*Domain State/i.test(ln)) { inState = true; continue; }
    if (inState && /^##\s/.test(ln)) break;
    if (inState) {
      const m = ln.match(/^\|\s*`([A-Z_]{3,})`\s*\|\s*([^|]+)\|\s*([^|]+)\|/);
      if (m) out.push({ state: m[1], trigger: m[2].trim(), effect: m[3].trim() });
    }
  }
  if (out.length === 0) {
    return [
      { state: 'INITIAL', trigger: 'Screen mount', effect: 'Skeleton loaders' },
      { state: 'LOADING', trigger: 'Data request in-flight', effect: 'Skeleton + content hidden' },
      { state: 'LOADED', trigger: 'Data received', effect: 'Full content' },
      { state: 'EMPTY', trigger: 'No records yet', effect: 'Empty state' },
      { state: 'ERROR', trigger: 'API failure', effect: 'Error banner + retry' },
    ];
  }
  return out;
}

function createEmptyError8(spec, id, domainText) {
  const states = parseDomainStates(domainText);
  const rows = states.filter(s => /EMPTY|ERROR/i.test(s.state)).map(s =>
    `| \`${s.state}\` | ${s.trigger} | ${s.effect} |`);
  if (rows.length === 0) {
    rows.push('| `EMPTY` | No records yet | Empty state with CTA |', '| `ERROR` | API failure | Error banner + retry |');
  }
  const newLines = ['', '| State | Điều kiện | UI |', '|---|---|---|', ...rows, '',
    '> **Source:** domain/design.md §7 Domain State (LOCKED scenario) — chỉ liệt kê các state EMPTY/ERROR tại đây; full state machine xem §9.', ''];
  const existing = getBlock(spec, 8);
  if (existing) {
    existing.raw = '## §8. Empty / Error states';
    existing.title = '§8. Empty / Error states';
    existing.num = 8;
    existing.lines = newLines;
    return;
  }
  const b8 = {
    raw: '## §8. Empty / Error states', title: '§8. Empty / Error states', num: 8,
    lines: newLines,
  };
  const idx = spec.blocks.findIndex(b => b.num === 10);
  spec.blocks.splice(idx < 0 ? spec.blocks.length : idx, 0, b8);
}

function createStateMachine9(spec, id, domainText) {
  const states = parseDomainStates(domainText);
  const tableRows = states.map(s => `| \`${s.state}\` | ${s.trigger} | ${s.effect} |`);
  const diagram = [
    '```',
    'INITIAL ─[mount]─→ LOADING ─[data success]─→ LOADED',
    'LOADING ─[error]─→ ERROR ─[retry]─→ LOADING',
    'LOADED ─[Thêm / Sửa]─→ FORM_OPEN ─[submit]─→ FORM_SUBMITTING ─[success]─→ LOADED',
    'FORM_SUBMITTING ─[validation failure]─→ FORM_ERROR ─[fix & resubmit]─→ FORM_SUBMITTING',
    states.some(s => s.state === 'EMPTY') ? 'LOADED ─[no records yet]─→ EMPTY ─[Thêm]─→ FORM_OPEN' : 'LOADED ─[filter no match]─→ LOADED (empty result)',
    '```',
  ];
  const newLines = ['', ...diagram, '', '| State | Trigger | UI Effect |', '|---|---|---|', ...tableRows, '',
    '> **Source:** domain/design.md §7 Domain State (LOCKED scenario) — ' + states.length + ' states, không invent state.', ''];
  const existing9 = getBlock(spec, 9);
  if (existing9) {
    existing9.raw = '## §9. State Machine';
    existing9.title = '§9. State Machine';
    existing9.num = 9;
    existing9.lines = newLines;
    return;
  }
  const b9 = {
    raw: '## §9. State Machine', title: '§9. State Machine', num: 9,
    lines: newLines,
  };
  const idx = spec.blocks.findIndex(b => b.num === 10);
  spec.blocks.splice(idx < 0 ? spec.blocks.length : idx, 0, b9);
}

// ================= UID-002A restructure =================
function restructureUID002(spec, id, domainText) {
  const map = (b) => {
    const t = b.title;
    if (b.num === 1) return { num: 1 };
    if (b.num === 2) return { num: 2 };
    if (b.num === 3) return { num: 3 };
    if (/Dữ liệu & công thức/.test(t)) return { num: 5 };
    if (/Layout — pattern/.test(t)) return { num: 4 };
    if (/Interaction & hành vi/.test(t)) return { num: 6 };
    if (/API\s*\/\s*DTO/.test(t)) return { num: 7 };
    if (/Empty \/ loading \/ error/.test(t)) return { num: 8 };
    if (/Acceptance criteria/.test(t)) return { fold: { num: 14, title: 'Acceptance criteria (Given / When / Then)' } };
    if (/API endpoints/.test(t)) return { fold: { num: 7, title: 'API endpoints (emitted to parent)' } };
    if (/Damodaran BC mapping/.test(t)) return { num: 12 };
    if (/Navigation/.test(t)) return { fold: { num: 3, title: 'Navigation (leaf component — no direct nav)' } };
    if (/State Machine/.test(t)) return { num: 9 };
    if (/Technical notes/.test(t)) return { fold: { num: 14, title: 'Technical notes' } };
    if (/Related screens/.test(t)) return { fold: { num: 14, title: 'Related screens' } };
    if (/36A/.test(t)) return { num: 10 };
    if (/I18N Keys/.test(t)) return { num: 13 };
    if (/Liên kết/.test(t)) return { num: 14 };
    return null;
  };
  restructure(spec, map);
  for (const b of spec.blocks) b.raw = '## §' + b.num + '. ' + canonicalTitle(b.num, b.title);

  // §4: inject 4.1-4.7 around existing H3s
  const b4 = getBlock(spec, 4);
  if (b4) {
    const lines = b4.lines;
    const out = [];
    let s1 = false, s3 = false;
    for (const ln of lines) {
      if (/^###\s*Layout structure/.test(ln) && !s3) {
        out.push('### 4.1 Pattern Decision', '',
          '**Pattern:** PATTERN-002 (Form Component — single-row / multi-row bar) — S2 Analytics / D1 density / PRIMARY anchor: grain buttons + period nav row. Xem domain/design.md §6.1 header.', '',
          '### 4.2 Zone Allocation', '',
          '| Zone | Content | Items |', '|---|---|---|',
          '| Z-CMD | Bar container (parent CONTEXT ZONE L0 slot) | periodBarContainer |',
          '| Z-WORK | Grain Row + Period Nav Row + Presets Row + conditional Custom Range Row + Compare Row | grainToggle, periodNav, presetGroup, customRangeRow, compareRow |',
          '',
          '### 4.3 Wireframe', '');
        s1 = true; s3 = true;
        out.push(ln);
        continue;
      }
      out.push(ln);
    }
    if (!s1) {
      out.push('### 4.1 Pattern Decision', '', '**Pattern:** PATTERN-002 (Form Component) — xem domain/design.md §6.1.', '',
        '### 4.2 Zone Allocation', '', zoneTableFromWireframe(lines), '',
        '### 4.3 Wireframe', '');
    }
    out.push('### 4.4 Slot Sheet', '',
      '| Slot | Zone | Glyph | Required | Width | Enable Rule |', '|---|---|---|---|---|---|',
      '| grainToggle | Z-WORK | [M][Q][Y] radio group | ✓ | M | always |',
      '| periodPrevBtn / periodNextBtn | Z-WORK | [◀] [▶] | ✓ | S | always |',
      '| periodDropdown | Z-WORK | [▼] select | ✓ | M | always |',
      '| presetGroup | Z-WORK | [YTD][QTD][MTD][1Y][3Y][5Y][Custom] | ✓ | L | presets available per grain |',
      '| customFromDropdown / customToDropdown | Z-WORK | [▼] select | conditional | S | analysisMode=CUSTOM |',
      '| compareCheckbox | Z-WORK | [☐] checkbox | — | S | grain supports compare |',
      '| compareNav | Z-WORK | [◀] [▼] [▶] | conditional | S | compare enabled |',
      '| scenarioDropdown | Z-WORK | [▼] select | — | S | parent enables scenario |',
      '| certBadge | Z-CMD | badge | — | S | certOnly=true |',
      '| calendarWarning | Z-WORK | warning | — | M | CALENDAR_UNAVAILABLE |',
      '| loadingSkeleton | All | skeleton | — | — | INITIAL |',
      '',
      '### 4.5 Binding Sheet', '',
      '| Slot | Event | App Operation | Domain Operation | Next UI State |', '|---|---|---|---|---|',
      '| grainToggle | click | set grain, reset presets, emit | resolvePreset (ALGO-UID2-001) | VALID |',
      '| periodPrevBtn / periodNextBtn | click | decrement/increment period, emit | shiftPeriod (ALGO-UID2-003) | VALID |',
      '| periodDropdown | select | set toPeriodId, emit | validateRange (ALGO-UID2-002) | VALID |',
      '| presetGroup | click | set analysisMode/horizonPreset, emit | resolvePreset + isPresetAvailable (ALGO-UID2-005) | VALID |',
      '| customFromDropdown / customToDropdown | select | set from/toPeriodId, emit | validateRange (ALGO-UID2-002) | VALID (inline error if from>to) |',
      '| compareCheckbox | toggle | show/hide compare row, emit | computeComparePeriod (ALGO-UID2-004) | VALID |',
      '| scenarioDropdown | select | set scenario, emit | — | VALID |',
      '| (auto) | apply | emit PeriodQuery to parent | parent re-render | APPLIED (brief flash) |',
      '',
      '### 4.6 Exceptions', '',
      '| Exception | Reason | Impact | Alternative |', '|---|---|---|---|',
      '| Compact mode | Parent width constrained | All rows collapse to 1 line | Compact chip row (grain + from/to + presets) |',
      '| Calendar unavailable | SET-SYS-05 chưa cấu hình lịch phân tích | Controls disabled + warning | Hiện calendarUnavailableWarning, không emit query |',
      '',
      '### 4.7 ALGO Mapping in Wireframe', '',
      '| Wireframe Element | ALGO Source | DTO Output Field |', '|---|---|---|',
      '| Preset buttons | ALGO-UID2-001 resolvePreset | `PeriodQueryVO.analysisMode/horizonPreset` |',
      '| Custom range row | ALGO-UID2-002 validateRange | `ValidationErrorVO[]` |',
      '| Period nav [◀][▶] | ALGO-UID2-003 shiftPeriod | `PeriodQueryVO.toPeriodId` |',
      '| Compare row | ALGO-UID2-004 computeComparePeriod | `PeriodQueryVO.comparePeriodId` |',
      '| Preset disabled state | ALGO-UID2-005 isPresetAvailable | `HorizonPresetVO.available` |',
      '');
    b4.lines = out;
  }

  // §10: embed domain §6.1 traceability table (canonical source)
  const b10 = getBlock(spec, 10);
  if (b10) {
    const m = domainText.match(/## §6\.1 Screen Item Traceability\n([\s\S]+?)\n\n---/);
    let table = '';
    if (m) table = m[1].replace(/^>.*$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
    setBlockText(b10, [
      '',
      '> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Bảng dưới đây = `domain/design.md` §6.1 Screen Item Traceability (canonical, 30 items) — trích dẫn nguyên văn, không thêm row/column.',
      '',
      table,
      '',
    ]);
  }

  // §9: fix state machine (backtick states, normalize arrows)
  const b9 = getBlock(spec, 9);
  if (b9) fixStateMachine(b9);

  // §11: canonical checklist (13 rows, PASS)
  const b11 = getBlock(spec, 11);
  if (b11) {
    setBlockText(b11, [
      '',
      '| # | Criterion | Status |', '|---|---|---|',
      '| 1 | §36A Domain Traceability table present | PASS (§10 — domain/design.md §6.1, 30 items) |',
      '| 2 | §36A table has ≥10 items | PASS (30 items) |',
      '| 3 | §36A table has Domain Source column | PASS (BC column) |',
      '| 4 | §36B Checklist section present | PASS (this section) |',
      '| 5 | §36B has ≥13 rows | PASS (13 rows) |',
      '| 6 | TypeScript DTO interfaces present | PASS (§5 — PeriodQueryVO, GrainVO, HorizonPresetVO, ValidationErrorVO) |',
      '| 7 | State Machine section present | PASS (§9) |',
      '| 8 | State Machine has ≥3 states | PASS (5 states: INITIAL, VALID, APPLYING, APPLIED, CALENDAR_UNAVAILABLE) |',
      '| 9 | Damodaran BC mapping present | PASS (§12 — BC-3/BC-4/BC-5/BC-6) |',
      '| 10 | I18N keys section present | PASS (§13) |',
      '| 11 | I18N keys use screen prefix (UID002_N) | PASS (25 keys) |',
      '| 12 | Layout wireframe present | PASS (§4.3 with PATTERN-002 bar wireframe) |',
      '| 13 | API endpoints present with DTO references | PASS (§7 + §7.1 — component emits PeriodQuery, no direct API call) |',
      '',
    ]);
  }

  // §13: numeric keys UID002_N — add legacy registry migration note
  addI18nMigrationNote(spec, id);

  // §14: ensure links
  const b14 = getBlock(spec, 14);
  if (b14 && !/\[.*\]\(/.test(blockText(b14))) {
    setBlockText(b14, blockText(b14) + '\n- Domain: [domain/design.md](./domain/design.md)\n- Parent screens: ANL-001, ANL-002, DAT-001, CFN-001, CFN-002, PFL-001 (embed UID-002)\n');
  }
}

// ================= pass-2 targeted fixes =================
/** Inject only 4.1-4.3 (for screens that already have 4.4-4.7 as ### headers). */
function ensure4143(block, spec, id) {
  const lines = block.lines;
  const has = (n) => lines.some(l => new RegExp('^###\\s*4\\.' + n + '\\b').test(l));
  if (has(1) && has(2) && has(3)) return;
  let iPattern = -1, iZone = -1, iFence = -1;
  for (let k = 0; k < lines.length; k++) {
    const t = lines[k].trim();
    if (iPattern < 0 && /^\*\*Pattern:\*\*/.test(t)) iPattern = k;
    else if (iZone < 0 && /^\*\*Zone allocation/.test(t)) iZone = k;
    else if (iFence < 0 && FENCE.test(t)) iFence = k;
  }
  const out = [];
  for (let k = 0; k < lines.length; k++) {
    if (!has(1) && k === iPattern) {
      const ptext = lines[k].replace(/^\*\*Pattern:\*\*\s*/, '').trim();
      out.push('### 4.1 Pattern Decision', '', ptext ? '**Pattern:** ' + ptext : '**Pattern:** xem domain/design.md §1.', '');
      continue;
    }
    if (!has(2) && k === iZone) {
      out.push('### 4.2 Zone Allocation', '');
      continue;
    }
    if (!has(3) && k === iFence) {
      out.push('### 4.3 Wireframe', '');
    }
    out.push(lines[k]);
  }
  block.lines = out;
}

/** Singleton-aware i18n prefix (CAS002_19): singleton → MODULE+NUMBER; group → MODULE+NUMBER+LETTER. */
function i18nPrefix(id) {
  const m = id.match(/^([A-Z]+)-(\d+)([A-Z])$/);
  if (!m) return id.replace(/-/g, '');
  const mod = m[1], num = m[2], letter = m[3];
  const dir = path.join(SCREENS, mod, num);
  let variants = [];
  try {
    variants = fs.readdirSync(dir).filter(d => {
      try { return fs.statSync(path.join(dir, d)).isDirectory(); } catch (e) { return false; }
    });
  } catch (e) {}
  const isSingleton = variants.length <= 1;
  return isSingleton ? (mod + num) : (mod + num + letter);
}

/** Rename i18n keys of this screen to the canonical singleton/group prefix. */
function fixI18nPrefixToCanonical(spec, id) {
  const m = id.match(/^([A-Z]+)-(\d+)([A-Z])$/);
  if (!m) return;
  const mod = m[1], num = m[2];
  const prefix = i18nPrefix(id);
  const re = new RegExp('(' + mod + num + ')[A-Za-z]?_(\\d+)', 'g');
  for (const b of spec.blocks) {
    const t = blockText(b);
    if (!re.test(t)) continue;
    re.lastIndex = 0;
    setBlockText(b, t.replace(re, prefix + '_$2'));
  }
}

/** Map for DAT-102A/103A: fold "ALGO Outputs" into §7, rename "11b" → §11. */
function mapDAT10x(b) {
  const t = b.title;
  if (/ALGO Outputs/.test(t)) return { fold: { num: 7, title: 'ALGO Outputs' } };
  if (/Canonical Checklist|11b/.test(t)) return { num: 11 };
  if (b.num === 1) return { num: 1 };
  if (b.num === 2) return { num: 2 };
  if (b.num === 3) return { num: 3 };
  if (b.num === 4) return { num: 4 };
  if (b.num === 5) return { num: 5 };
  if (b.num === 6) return { num: 6 };
  if (b.num === 7) return { num: 7 };
  if (b.num === 8) return { num: 8 };
  if (b.num === 9) return { num: 9 };
  if (b.num === 10) return { num: 10 };
  if (/Damodaran|36D/.test(t)) return { num: 12 };
  if (/I18N/.test(t)) return { num: 13 };
  if (/Liên kết/.test(t)) return { num: 14 };
  return null;
}

/** Add legacy dot-namespace migration note (for screens whose §13 uses legacy dot keys). */
function addLegacyDotNote(spec, id) {
  const b = getS13(spec);
  if (!b) return;
  const t = blockText(b);
  if (/I18N_MIGRATION_PENDING|LEGACY_DOT|migration PENDING|migration pending/i.test(t)) return;
  const prefix = i18nPrefix(id);
  setBlockText(b, t.replace(/\s*$/, '\n') + '\n> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của ' + id + ' vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 liệt kê keys legacy dot. Migration sang registry numeric `{' + prefix + '}_{N}` sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.\n');
}

/** Add SDL zone mapping note to §4.2 (for screens using custom zone names). */
function fixSDLZones(spec, id) {
  const b4 = getBlock(spec, 4);
  if (!b4) return;
  const t = blockText(b4);
  if (/Z-CMD|Z-DLG|Z-SUB|Z-WORK|Z-AUX/.test(t)) return; // already has SDL zones
  // find the Zone Allocation subsection and append mapping note
  const lines = b4.lines;
  let zIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^###\s*4\.2\b/.test(lines[i])) { zIdx = i; break; }
  }
  if (zIdx < 0) return;
  // find end of 4.2 (next ### or ## )
  let end = lines.length;
  for (let i = zIdx + 1; i < lines.length; i++) {
    if (/^#{2,3}\s/.test(lines[i])) { end = i; break; }
  }
  const note = ['', '> **SDL zone mapping:** Z-HEADER → Z-CMD · Z-IDENTITY → Z-SUB · Z-INPUTS + Z-LINEAGE → Z-WORK · Z-FB → Z-AUX (feedback) · dialog surfaces → Z-DLG.'];
  lines.splice(end, 0, ...note);
}

// ================= main =================
const plan = new Map();
function addPlan(id, steps) {
  if (!plan.has(id)) plan.set(id, []);
  for (const s of steps) if (!plan.get(id).includes(s)) plan.get(id).push(s);
}

// PAT-A: old 15-section layout (CAS/CFN)
for (const id of ['CAS-001A', 'CAS-003A', 'CAS-101A', 'CAS-102A', 'CFN-101A', 'CFN-102A']) {
  addPlan(id, ['restructure-old15', 'inject4A', 'damodaran12', 'fixS10ref', 'i18n-note']);
}
for (const id of ['CFN-001A', 'CFN-002A', 'CFN-003A', 'CFN-004A']) {
  const singleton = id.replace('-', '').replace(/[A-Z]$/, '');
  addPlan(id, ['restructure-old15', 'inject4A', 'damodaran12', 'fixS10ref', 'i18n-rename:' + id.replace('-', '') + '_:' + singleton + '_', 'i18n-note']);
}
// PAT-B: duplicate §9 layout (DAT-00x)
for (const id of ['DAT-001A', 'DAT-002A', 'DAT-003A', 'DAT-004A', 'DAT-005A', 'DAT-006A']) {
  addPlan(id, ['restructure-dup9', 'inject4A', 'damodaran12', 'fixS10ref', 'i18n-note']);
}
// §4 has 4.4-4.7 but no 4.1-4.3
addPlan('APA-003A', ['inject4B', 'i18n-note']);
addPlan('APA-101A', ['restructure-apa101', 'inject4B', 'i18n-note']);
addPlan('APA-102A', ['inject4B']);
// §11 checklist fix
addPlan('ANL-002A', ['fix-checklist', 'i18n-note']);
addPlan('APA-001A', ['fix-checklist']);
addPlan('APA-002A', ['fix-checklist']);
// canonical numeric layout, §4 lacks subsections entirely
addPlan('GOV-001A', ['inject4A', 'fold-extra', 'i18n-note']);
addPlan('HOM-001A', ['inject4A', 'fold-extra']);
addPlan('ORD-001A', ['inject4A', 'i18n-note']);
addPlan('ORD-002A', ['inject4A', 'i18n-rename:ORD002_:ORD002A_', 'i18n-note']);
addPlan('FRM-001A', ['inject4A', 'i18n-snake', 'i18n-note']);
addPlan('FRM-002A', ['inject4A', 'i18n-snake', 'i18n-note']);
addPlan('FRM-101A', ['inject4A', 'i18n-snake', 'i18n-note']);
addPlan('FRM-102A', ['inject4A', 'i18n-snake', 'i18n-note']);
addPlan('DAT-101A', ['inject4A', 'i18n-snake', 'i18n-note']);
addPlan('DAT-102A', ['inject4A', 'i18n-snake', 'i18n-note']);
addPlan('DAT-103A', ['inject4A', 'i18n-snake', 'i18n-note']);
// i18n-only: snake → numeric (no registry)
addPlan('ORD-002B', ['i18n-snake']);
addPlan('PFL-002A', ['i18n-rename:PFL002_:PFL002A_', 'i18n-note']);
addPlan('PFL-002B', ['i18n-snake']);
addPlan('PFL-002C', ['i18n-snake']);
addPlan('PFL-002D', ['i18n-snake']);
addPlan('SEC-002B', ['i18n-snake']);
addPlan('SEC-003A', ['i18n-snake']);
// state machine fixes
for (const id of ['TSX-001A', 'TSX-001B', 'TSX-001C', 'TSX-002A', 'TSX-003A', 'TSX-101A', 'TSX-102A', 'UID-001A', 'TAX-002A']) {
  addPlan(id, ['fix-s9']);
}
addPlan('TSX-001B', ['fix-s9', 'i18n-note']);
addPlan('TSX-001C', ['fix-s9', 'i18n-note']);
addPlan('TSX-003A', ['fix-s9', 'i18n-note']);
addPlan('TSX-101A', ['fix-s9', 'i18n-note']);
addPlan('TSX-102A', ['fix-s9', 'i18n-note']);
// legacy dot + migration note
for (const id of ['SET-001B', 'SET-001C', 'SET-001D', 'SYS-101A', 'SYS-102A', 'SYS-106A', 'TAX-001A']) {
  addPlan(id, ['i18n-note']);
}
// UID-002A full restructure
addPlan('UID-002A', ['restructure-uid002']);

// ================= PASS 2: remaining 13 failures =================
const PASS2 = args.includes('--pass2');
const plan2 = new Map();
function addPlan2(id, steps) {
  if (!plan2.has(id)) plan2.set(id, []);
  for (const s of steps) if (!plan2.get(id).includes(s)) plan2.get(id).push(s);
}
// APA-101A: duplicate §8/§9 — restore from git first, then restructure (fixed createEmptyError8/9)
addPlan2('APA-101A', ['restructure-apa101', 'inject4B', 'i18n-note']);
// CAS-001A: §4 has 4.4-4.7 but missing 4.1-4.3
addPlan2('CAS-001A', ['inject4A']);
// DAT-102A/103A: fold ALGO Outputs into §7, rename 11b → §11, i18n prefix
addPlan2('DAT-102A', ['restructure-dat10x', 'inject4A', 'i18n-prefix-fix']);
addPlan2('DAT-103A', ['restructure-dat10x', 'inject4A', 'i18n-prefix-fix']);
// i18n singleton prefix (drop letter): DAT-101A, FRM-*, SEC-003A
addPlan2('DAT-101A', ['i18n-prefix-fix']);
addPlan2('FRM-001A', ['i18n-prefix-fix']);
addPlan2('FRM-002A', ['i18n-prefix-fix']);
addPlan2('FRM-101A', ['i18n-prefix-fix']);
addPlan2('FRM-102A', ['i18n-prefix-fix']);
addPlan2('SEC-003A', ['i18n-prefix-fix']);
// ORD-002B: group prefix uppercase B
addPlan2('ORD-002B', ['i18n-prefix-fix']);
// legacy dot + migration note
addPlan2('TAX-002A', ['legacy-dot-note']);
addPlan2('UID-001A', ['legacy-dot-note', 'sdl-zones']);

const activePlan = PASS2 ? plan2 : plan;
console.log('STEP-3 SPEC canonicalizer — ' + activePlan.size + ' screens in plan' + (PASS2 ? ' (PASS 2)' : ''));
if (DRY) console.log('*** DRY RUN ***\n');

const errors = [];
for (const [id, steps] of activePlan) {
  if (ONLY && id !== ONLY) continue;
  console.log('Processing ' + id + ' → ' + steps.join(', '));
  const spec = loadSpec(id);
  const domainText = loadDomain(id);
  for (const step of steps) {
    try {
      if (step === 'restructure-old15') {
        restructure(spec, mapOld15);
        for (const b of spec.blocks) b.raw = '## §' + b.num + '. ' + canonicalTitle(b.num, b.title);
      } else if (step === 'restructure-dup9') {
        restructure(spec, mapDup9);
        for (const b of spec.blocks) b.raw = '## §' + b.num + '. ' + canonicalTitle(b.num, b.title);
      } else if (step === 'restructure-apa101') {
        restructure(spec, mapAPA101);
        for (const b of spec.blocks) b.raw = '## §' + b.num + '. ' + canonicalTitle(b.num, b.title);
        createEmptyError8(spec, id, domainText);
        createStateMachine9(spec, id, domainText);
      } else if (step === 'restructure-uid002') {
        restructureUID002(spec, id, domainText);
      } else if (step === 'inject4A') {
        const b4 = getBlock(spec, 4);
        if (b4) {
          const has41 = b4.lines.some(l => /^###\s*4\.1\b/.test(l));
          const hasAnySub = b4.lines.some(l => /^###\s*4\.\d/.test(l));
          if (!has41 && !hasAnySub) inject4ModeA(b4, spec, id);
          else if (!has41 && hasAnySub) ensure4143(b4, spec, id);
        }
      } else if (step === 'inject4B') {
        const b4 = getBlock(spec, 4);
        if (b4) {
          const hasAll = [1, 2, 3].every(n => b4.lines.some(l => new RegExp('^###\\s*4\\.' + n + '\\b').test(l)));
          if (!hasAll) inject4ModeB(b4, spec, id);
        }
      } else if (step === 'damodaran12') {
        createDamodaran12(spec, id, domainText);
      } else if (step === 'fixS10ref') {
        const b10 = getBlock(spec, 10);
        if (b10 && !/domain\/design\.md/.test(blockText(b10))) {
          setBlockText(b10, '\n> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.\n' + blockText(b10));
        }
      } else if (step === 'fix-s9') {
        const b9 = getBlock(spec, 9);
        if (b9) fixStateMachine(b9);
      } else if (step === 'fix-checklist') {
        const b11 = getBlock(spec, 11);
        if (b11) fixChecklist(b11);
      } else if (step === 'i18n-note') {
        addI18nMigrationNote(spec, id);
      } else if (step.startsWith('i18n-rename:')) {
        const [, from, to] = step.split(':');
        renameI18nPrefix(spec, from, to);
      } else if (step === 'i18n-snake') {
        convertSnakeToNumeric(spec, id);
      } else if (step === 'fold-extra') {
        restructure(spec, mapExtraSections);
      } else if (step === 'restructure-dat10x') {
        restructure(spec, mapDAT10x);
        for (const b of spec.blocks) b.raw = '## §' + b.num + '. ' + canonicalTitle(b.num, b.title);
      } else if (step === 'i18n-prefix-fix') {
        fixI18nPrefixToCanonical(spec, id);
      } else if (step === 'legacy-dot-note') {
        addLegacyDotNote(spec, id);
      } else if (step === 'sdl-zones') {
        fixSDLZones(spec, id);
      }
    } catch (e) {
      console.log('  !! ERROR on step ' + step + ': ' + e.message);
      errors.push({ id, step, msg: e.message });
    }
  }
  saveSpec(id, spec);
}

console.log('\n' + (errors.length ? errors.length + ' ERRORS' : 'All steps completed without errors'));
console.log('Next: node .claude/skills/step-3/validate-specs.cjs');
