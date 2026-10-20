#!/usr/bin/env node
/**
 * STEP-3 SPEC Validator v3 — strict 14-section canonical structure + i18n governance (CAS002_19).
 *
 * Usage: node validate-specs.cjs [--json] [--screen=ACC-002A]
 *
 * STRUCT checks: 14 canonical sections in order; no missing/extra/duplicate/out-of-order;
 * no non-canonical H2 headers; no empty sections; section 4 has 4.1-4.6 + wireframe fence + SDL zones.
 *
 * I18N checks (per SKILL v7.0 section G):
 *  - PREFIX rule: singleton screen (no a/b/c/d siblings) -> MODULE+NUMBER (letter dropped, per CAS002_19);
 *    sibling group -> MODULE+NUMBER+LETTER (uppercase) to avoid cross-screen collision.
 *  - numeric {PREFIX}_{N} keys -> PASS
 *  - legacy dot-namespace registry keys (screenId/screenName/fields.*\/messages.* or nested JSON)
 *    -> I18N_MIGRATION_PENDING (WARN) when section 13 carries a governance note; FAIL when note missing
 *  - semantic/snake_case keys matching neither numeric nor registry -> FAIL (invented keys)
 *  - SPEC section 13 keys vs actual i18n/vi.json registry -> divergence FAIL
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const SCREENS_DIR = path.join(ROOT, '.claude', 'screens');
// MATRIX canonical location is .claude/step3/MATRIX.md (STEP-3 workspace).
// Fall back to .claude/MATRIX.md only if the workspace copy does not exist.
const MATRIX_CANDIDATES = [
  path.join(ROOT, '.claude', 'step3', 'MATRIX.md'),
  path.join(ROOT, '.claude', 'workflows', 'step3', 'MATRIX.md'),
  path.join(ROOT, '.claude', 'screens', 'MATRIX.md'),
  path.join(ROOT, '.claude', 'MATRIX.md'),
];
const MATRIX = MATRIX_CANDIDATES.find(p => fs.existsSync(p))
  || MATRIX_CANDIDATES[0];

const args = process.argv.slice(2);
const JSON_OUT = args.includes('--json');
const ONLY = (args.find(a => a.startsWith('--screen=')) || '').split('=')[1];

const matrixText = fs.readFileSync(MATRIX, 'utf8');
const matrixIds = new Set();
for (const m of matrixText.matchAll(/^\|\s*\d+\s*\|\s*([A-Z]{2,4}-\d{3}[A-Z]?)\s*\|/gm)) {
  matrixIds.add(m[1]);
}

// sibling groups: MOD/NUM -> set of letters
const siblingGroups = {};
function indexSiblings(dir) {
  for (const mod of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!mod.isDirectory()) continue;
    const modDir = path.join(dir, mod.name);
    for (const num of fs.readdirSync(modDir, { withFileTypes: true })) {
      if (!num.isDirectory()) continue;
      const numDir = path.join(modDir, num.name);
      const key = mod.name + num.name;
      siblingGroups[key] = siblingGroups[key] || new Set();
      for (const suf of fs.readdirSync(numDir, { withFileTypes: true })) {
        if (suf.isDirectory() && /^[a-z]$/.test(suf.name)) siblingGroups[key].add(suf.name.toLowerCase());
      }
    }
  }
}
indexSiblings(SCREENS_DIR);

function parseSpec(text) {
  const lines = text.split('\n').map(l => l.replace(/\r$/, ''));
  const sections = [];
  const nonCanonHeaders = [];
  lines.forEach((ln, i) => {
    const m = ln.match(/^##\s*(?:§\s*)?(\d{1,2})(?![0-9A-Za-z])/);
    if (m) {
      sections.push({ num: parseInt(m[1], 10), raw: ln.trim(), start: i, canonical: true });
      return;
    }
    const h2 = ln.match(/^##\s+(.+)$/);
    if (h2) {
      nonCanonHeaders.push({ raw: ln.trim(), line: i + 1 });
      sections.push({ num: null, raw: ln.trim(), start: i, canonical: false });
    }
  });
  for (let i = 0; i < sections.length; i++) {
    sections[i].end = (i + 1 < sections.length) ? sections[i + 1].start : lines.length;
  }
  const sub4 = [];
  lines.forEach(ln => {
    const m = ln.match(/^###\s*4\.(\d)\b/);
    if (m) sub4.push(parseInt(m[1], 10));
  });
  const fences = [];
  let inFence = false, fenceStart = -1;
  lines.forEach((ln, i) => {
    if (/^```/.test(ln.trim())) {
      if (!inFence) { inFence = true; fenceStart = i; }
      else { inFence = false; fences.push([fenceStart, i]); }
    }
  });
  return { lines, sections, nonCanonHeaders, sub4, fences };
}

function sectionContent(spec, num) {
  const s = spec.sections.find(x => x.num === num);
  if (!s) return '';
  return spec.lines.slice(s.start + 1, s.end).join('\n');
}

/** Extract i18n keys from section 13 (table rows + json-ish lines). */
function extractI18nKeys(spec) {
  const s13 = spec.sections.find(x => x.num === 13);
  if (!s13) return [];
  const keys = [];
  for (let i = s13.start + 1; i < s13.end; i++) {
    const ln = spec.lines[i];
    const tm = ln.match(/^\|\s*`?([A-Za-z][A-Za-z0-9_]*)`?\s*\|/);
    if (tm && !/^(Key|N|STT|key)$/i.test(tm[1])) { keys.push(tm[1]); continue; }
    const jm = ln.match(/^\s*`?"?([A-Za-z][A-Za-z0-9_]*)"?\s*:/);
    if (jm && !/^(Key|N)$/i.test(jm[1])) keys.push(jm[1]);
  }
  return keys;
}

/** Flatten a nested JSON object to dotted leaf paths. */
function flatten(obj, prefix) {
  const out = [];
  prefix = prefix || '';
  for (const k of Object.keys(obj)) {
    const p = prefix ? prefix + '.' + k : k;
    if (obj[k] && typeof obj[k] === 'object' && !Array.isArray(obj[k])) {
      out.push(...flatten(obj[k], p));
    } else {
      out.push(p);
    }
  }
  return out;
}

function loadRegistry(screenPath) {
  const vi = path.join(screenPath, 'i18n', 'vi.json');
  const en = path.join(screenPath, 'i18n', 'en.json');
  const result = { exists: false, viKeys: [], enKeys: [], viRaw: null, enRaw: null };
  if (fs.existsSync(vi)) {
    result.exists = true;
    result.viRaw = JSON.parse(fs.readFileSync(vi, 'utf8'));
    result.viKeys = flatten(result.viRaw);
  }
  if (fs.existsSync(en)) {
    result.enRaw = JSON.parse(fs.readFileSync(en, 'utf8'));
    result.enKeys = flatten(result.enRaw);
  }
  return result;
}

function isDotNamespaceKey(k) {
  return /^(screenId|screenName|screenCode)$/i.test(k) || /^[a-z][A-Za-z0-9]*\./.test(k);
}

function validate(relPath) {
  const file = path.join(SCREENS_DIR, relPath);
  const defects = [];
  const warns = [];
  const i18nStatus = { format: 'UNKNOWN', note: false };
  const mm = relPath.match(/^([A-Z]{2,4})[\\/](\d{3})[\\/]([a-z])(?:[\\/].*)?$/i);
  const screenId = mm ? `${mm[1]}-${mm[2]}${mm[3].toUpperCase()}` : null;

  if (!screenId) defects.push('PATH: cannot derive screen ID');
  else if (matrixIds.size && !matrixIds.has(screenId)) {
    defects.push('MATRIX: ' + screenId + ' not registered in MATRIX.md');
  }

  const text = fs.readFileSync(file, 'utf8');
  const spec = parseSpec(text);

  // ---- canonical section sequence ----
  const canonNums = spec.sections.filter(s => s.canonical).map(s => s.num);
  const seen = new Set();
  for (const n of canonNums) {
    if (seen.has(n)) defects.push('STRUCT: duplicate section ' + n);
    seen.add(n);
  }
  for (let n = 1; n <= 14; n++) {
    if (!seen.has(n)) defects.push('STRUCT: missing canonical section ' + n);
  }
  const sorted = [...canonNums].sort((a, b) => a - b);
  if (JSON.stringify(canonNums) !== JSON.stringify(sorted)) {
    defects.push('STRUCT: canonical sections out of order (seq: ' + canonNums.join(',') + ')');
  }
  for (const nc of spec.nonCanonHeaders) {
    defects.push('STRUCT: non-canonical top-level header (line ' + nc.line + '): ' + nc.raw.substring(0, 50));
  }
  for (const s of spec.sections) {
    const content = spec.lines.slice(s.start + 1, s.end)
      .filter(l => l.trim() && !/^\|[\s\-:|]+\|$/.test(l.trim()));
    if (content.length === 0) defects.push('STRUCT: section ' + s.raw.substring(0, 30) + ' is empty');
    else if (content.length < 2) warns.push('STRUCT: ' + s.raw.substring(0, 30) + ' looks stub (1 content line)');
  }

  // ---- section 4 ----
  if (seen.has(4)) {
    for (let k = 1; k <= 6; k++) {
      if (!spec.sub4.includes(k)) defects.push('S4: missing canonical subsection 4.' + k);
    }
    const s4 = spec.sections.find(x => x.num === 4);
    const hasFence = spec.fences.some(([a, b]) => a >= s4.start && b <= s4.end);
    if (!hasFence) defects.push('S4: no ASCII wireframe fenced block');
    const s4c = sectionContent(spec, 4);
    if (!/Z-CMD|Z-DLG|Z-SUB|Z-WORK|Z-AUX/.test(s4c)) defects.push('S4: wireframe lacks SDL zones (Z-CMD/Z-SUB/Z-WORK/Z-AUX/Z-DLG)');
  }

  // ---- section 13 i18n ----
  if (seen.has(13) && screenId) {
    const s13 = spec.sections.find(x => x.num === 13);
    const c13 = spec.lines.slice(s13.start + 1, s13.end).join('\n');
    const hasMigrationNote = /I18N_MIGRATION_PENDING|LEGACY|migration PENDING|migration pending/i.test(c13);
    const specKeys = extractI18nKeys(spec);

    // registry
    const screenPath = path.join(SCREENS_DIR, relPath.substring(0, relPath.lastIndexOf('/')));
    const registry = loadRegistry(screenPath);

    // PREFIX with sibling rule
    const groupKey = screenId.replace('-', '').replace(/[A-Z]$/, '');
    const siblings = siblingGroups[groupKey] || new Set();
    const hasSiblings = siblings.size > 1;
    const prefix = hasSiblings ? screenId.replace('-', '') : groupKey;

    if (specKeys.length === 0 && !registry.exists) {
      defects.push('I18N: no i18n keys in section 13 and no ./i18n registry');
      i18nStatus.format = 'EMPTY';
    } else if (specKeys.length > 0 && specKeys.every(k => new RegExp('^' + prefix + '_\\d+$').test(k))) {
      i18nStatus.format = 'NUMERIC';
      if (registry.exists) {
        const regNumeric = registry.viKeys.length > 0 && registry.viKeys.every(k => new RegExp('^' + prefix + '_\\d+$').test(k));
        if (!regNumeric && !hasMigrationNote) {
          warns.push('I18N: SPEC numeric but registry is legacy format — add I18N_MIGRATION_PENDING note in section 13');
          i18nStatus.note = true;
        }
      }
    } else if (specKeys.length > 0 && specKeys.every(isDotNamespaceKey)) {
      i18nStatus.format = 'LEGACY_DOT';
      if (hasMigrationNote) {
        warns.push('I18N: legacy dot-namespace registry — migration pending per CAS002_19 (note present)');
        i18nStatus.note = true;
      } else {
        defects.push('I18N: legacy dot-namespace keys without I18N_MIGRATION_PENDING governance note in section 13');
        i18nStatus.note = false;
      }
    } else if (specKeys.length > 0) {
      i18nStatus.format = 'NONCANONICAL';
      const bad = specKeys.filter(k => !new RegExp('^' + prefix + '_\\d+$').test(k) && !isDotNamespaceKey(k));
      defects.push('I18N: ' + bad.length + '/' + specKeys.length + ' key(s) neither {PREFIX}_{N} nor registry dot-namespace (prefix=' + prefix + '): e.g. ' + bad.slice(0, 3).join(', '));
    }

    // SPEC <-> registry divergence (when both exist and share no keys)
    if (specKeys.length > 0 && registry.exists && registry.viKeys.length > 0) {
      const regSet = new Set(registry.viKeys);
      const overlap = specKeys.filter(k => regSet.has(k));
      if (overlap.length === 0 && i18nStatus.format === 'NONCANONICAL') {
        defects.push('I18N: SPEC section 13 keys match none of the ' + registry.viKeys.length + ' registry keys (./i18n/vi.json) — invented keys or stale table');
      }
    }

    // vi/en parity
    const hasVi = /vi(?:etnamese)?/i.test(c13) || /### vi/.test(c13);
    const hasEn = /en(?:glish)?/i.test(c13) || /### en/.test(c13);
    const threeCol = (c13.match(/^\|[^|]+\|[^|]+\|[^|]+\|/gm) || []).length;
    if (!hasVi && !hasEn && threeCol === 0 && !(registry.exists && registry.enKeys.length > 0)) {
      defects.push('I18N: section 13 lacks vi/en parity (no vi+en columns, no vi.json/en.json subsections, no registry en.json)');
    }
  }

  // ---- section 10 ----
  if (seen.has(10)) {
    const c10 = sectionContent(spec, 10);
    if (!/domain\/design\.md/.test(c10)) defects.push('S10: no reference to domain/design.md section 6.1');
    const rows = (c10.match(/^\|\s*\d+\s*\|/gm) || []).length;
    if (rows > 0 && rows < 10) defects.push('S10: traceability table has only ' + rows + ' items (<10 minimum)');
  }

  // ---- section 9 ----
  if (seen.has(9)) {
    const c9 = sectionContent(spec, 9);
    const named = new Set((c9.match(/`[A-Z_]{3,}`/g) || []).map(s => s.slice(1, -1)));
    const hasDiagram = /→|►|-->/.test(c9);
    if (named.size < 3 && !hasDiagram) defects.push('S9: state machine missing (<3 named states, no transition diagram)');
    else if (named.size < 3) warns.push('S9: only ' + named.size + ' named state(s)');
  }

  // ---- section 7 ----
  if (seen.has(7)) {
    const c7 = sectionContent(spec, 7);
    if (!/(GET|POST|PUT|DELETE|interface|DTO)/i.test(c7)) defects.push('S7: no API/DTO content');
  }

  // ---- section 11 ----
  if (seen.has(11)) {
    const c11 = sectionContent(spec, 11);
    if (!/(PASS|FAIL|N\/A|BLOCKED)/.test(c11)) defects.push('S11: checklist has no PASS/FAIL/N/A statuses');
  }

  // ---- section 14 ----
  if (seen.has(14)) {
    const c14 = sectionContent(spec, 14);
    if (!/\[.*\]\(.*\)|domain\/design\.md|SPEC\.md/i.test(c14)) warns.push('S14: no link entries found');
  }

  return { screen: screenId, file: relPath, defects, warns, i18n: i18nStatus, pass: defects.length === 0 };
}

function walk(dir, acc) {
  acc = acc || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.name === 'SPEC.md') acc.push(path.relative(SCREENS_DIR, p).split(path.sep).join('/'));
  }
  return acc;
}

let files = walk(SCREENS_DIR).sort();
if (ONLY) files = files.filter(f => {
  const m = f.match(/^([A-Z]{2,4})[\\/](\d{3})[\\/]([a-z])/i);
  return m && (m[1] + '-' + m[2] + m[3].toUpperCase()) === ONLY;
});

const results = files.map(validate);
const failed = results.filter(r => !r.pass);
const passed = results.filter(r => r.pass);
const legacyPending = results.filter(r => r.i18n && (r.i18n.format === 'LEGACY_DOT' || r.i18n.note));

if (JSON_OUT) {
  console.log(JSON.stringify({ total: results.length, passed: passed.length, failed: failed.length, legacyPending: legacyPending.length, results }, null, 1));
} else {
  console.log('SPEC VALIDATION v3 — ' + results.length + ' screens | PASS ' + passed.length + ' | FAIL ' + failed.length + ' | I18N legacy/migration-pending ' + legacyPending.length + '\n');
  for (const r of results) {
    console.log('[' + (r.pass ? 'PASS' : 'FAIL') + '] ' + r.screen + '  (' + r.file + ')  i18n=' + r.i18n.format);
    for (const d of r.defects) console.log('       X ' + d);
    for (const w of r.warns) console.log('       ~ ' + w);
  }
  if (failed.length) console.log('\nFAILED (' + failed.length + '): ' + failed.map(r => r.screen).join(', '));
}
process.exit(failed.length ? 1 : 0);
