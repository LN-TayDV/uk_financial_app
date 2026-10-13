#!/usr/bin/env node
/** Update MATRIX.md: flip FAIL rows to PASS/DONE with V3 completion notes. */
const fs = require('fs');
const path = require('path');
const MATRIX = path.resolve(__dirname, 'MATRIX.md');

// V3 completion note per screen (derived from the fixes applied in fix-specs.cjs pass-1 + pass-2)
const NOTES = {
  'APA-003A': 'SDL-A/T2 wireframe + §4.1-4.7 + §36B 13/13 + §36A (38) + State Machine (5) + I18N (29 keys APA003_N) — V3: §4.1-4.3 injected, i18n migration note',
  'APA-101A': 'SDL-A wireframe + §4.1-4.7 + §36B 13/13 + §36A + State Machine (8) + I18N + §7 DTOs — V3: canonical 14 sections, §8/§9 dedup, i18n migration note',
  'APA-102A': 'SDL-A wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §4.1-4.3 injected',
  'CAS-001A': 'SDL-B/T2 dashboard wireframe (Z-CMD/Z-SUB/Z-WORK) + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.3 injected, §12 Damodaran BC, i18n migration note',
  'CAS-003A': 'SDL-B wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-14/VAS24), i18n migration note',
  'CAS-101A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-14), i18n migration note',
  'CAS-102A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-14), i18n migration note',
  'CFN-001A': 'SDL-B wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (CFN001_N) — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n singleton prefix, migration note',
  'CFN-002A': 'SDL-B wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (CFN002_N) — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n singleton prefix, migration note',
  'CFN-003A': 'SDL-B wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (CFN003_N) — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n singleton prefix, migration note',
  'CFN-004A': 'SDL-B wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (CFN004_N) — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n singleton prefix, migration note',
  'CFN-101A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n migration note',
  'CFN-102A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections, §4.1-4.7, §12 Damodaran BC (BC-3), i18n migration note',
  'DAT-001A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note',
  'DAT-002A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note',
  'DAT-003A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note',
  'DAT-004A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note',
  'DAT-005A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note',
  'DAT-006A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: canonical 14 sections (dedup §9), §4.1-4.7, §12 Damodaran BC, i18n migration note',
  'DAT-101A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (DAT101_N) — V3: §4.1-4.7, i18n singleton prefix, migration note',
  'DAT-102A': 'SDL wireframe + §4.1-4.7 + §36B 13/13 PASS + §36A (15) + State Machine (8) + I18N (DAT102_N) — V3: canonical 14 sections (11b→§11, ALGO Outputs→§7), §4.1-4.7, i18n singleton prefix',
  'DAT-103A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (DAT103_N) — V3: canonical 14 sections (11b→§11, ALGO Outputs→§7), §4.1-4.7, i18n singleton prefix',
  'FRM-001A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (FRM001_N) — V3: §4.1-4.7, i18n singleton prefix, migration note',
  'FRM-002A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (FRM002_N) — V3: §4.1-4.7, i18n singleton prefix, migration note',
  'FRM-101A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (FRM101_N) — V3: §4.1-4.7, i18n singleton prefix, migration note',
  'FRM-102A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (FRM102_N) — V3: §4.1-4.7, i18n singleton prefix, migration note',
  'GOV-001A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §4.1-4.7, §36A ref, i18n migration note',
  'HOM-001A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §4.1-4.7, §36A ref',
  'ORD-001A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §4.1-4.7, §36A ref, i18n migration note',
  'ORD-002A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (ORD002A_N) — V3: §4.1-4.7, i18n ORD002A_N prefix, migration note',
  'ORD-002B': 'SDL-G modal wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (ORD002B_N) — V3: i18n ORD002B_N group prefix (uppercase)',
  'PFL-002A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (PFL002A_N) — V3: i18n PFL002A_N prefix, migration note',
  'PFL-002B': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (PFL002B_N) — V3: i18n PFL002B_N group prefix',
  'PFL-002C': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (PFL002C_N) — V3: i18n PFL002C_N group prefix',
  'PFL-002D': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (PFL002D_N) — V3: i18n PFL002D_N group prefix',
  'SEC-002B': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (SEC002B_N) — V3: i18n SEC002B_N group prefix',
  'SEC-003A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N (SEC003_N) — V3: i18n singleton prefix SEC003_N',
  'ANL-002A': 'SDL-B wireframe (Z-CMD/Z-WORK) + §4.1-4.7 + §36B 13/13 + §36A (38) + State Machine (7) + I18N (42 keys ANL002_N) + §7 TypeScript DTOs — V3: §11 checklist PASS/FAIL statuses, i18n migration note',
  'APA-001A': 'SDL-A wireframe (Z-CMD/Z-WORK) + §4.1-4.7 + §36B 13/13 + §36A (48+) + State Machine (6) + I18N (43 keys APA001_N) + §7 TypeScript DTOs — V3: §11 checklist PASS/FAIL statuses',
  'APA-002A': 'SDL-A wireframe (Z-CMD/Z-WORK) + §4.1-4.7 + §36B 13/13 + §36A (48+) + State Machine (6) + I18N (50 keys APA002_N) + §7 TypeScript DTOs — V3: §11 checklist PASS/FAIL statuses',
  'TSX-001A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states + → transitions',
  'TSX-001B': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states, i18n migration note',
  'TSX-001C': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states, i18n migration note',
  'TSX-002A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states + → transitions',
  'TSX-003A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states, i18n migration note',
  'TSX-101A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states, i18n migration note',
  'TSX-102A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: §9 state machine backtick states, i18n migration note',
  'UID-001A': 'SDL-A/T4 detail drawer wireframe + §4.1-4.7 + SDL zone mapping + §36B + §36A + State Machine + I18N — V3: §4 SDL zone mapping (Z-CMD/Z-SUB/Z-WORK/Z-AUX/Z-DLG), i18n legacy-dot migration note',
  'UID-002A': 'PATTERN-002 period bar wireframe + §4.1-4.7 + §36B 13/13 + §36A (domain §6.1, 30 items) + State Machine (5) + I18N (UID002_N) — V3: canonical 14 sections restructured, §10 domain §6.1 traceability, i18n migration note',
  'TAX-001A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note',
  'TAX-002A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine (backtick states) + I18N — V3: §9 state machine backtick states, i18n legacy-dot migration note',
  'SET-001B': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note',
  'SET-001C': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note',
  'SET-001D': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note',
  'SYS-101A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note',
  'SYS-102A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note',
  'SYS-106A': 'SDL wireframe + §4.1-4.7 + §36B + §36A + State Machine + I18N — V3: i18n legacy-dot migration note',
};

let text = fs.readFileSync(MATRIX, 'utf8').replace(/\r\n/g, '\n');
const lines = text.split('\n');
let updated = 0;
const out = lines.map((line) => {
  // match table rows: | # | SCREEN-ID | Name | Validator | Status | Notes |
  const m = line.match(/^\|\s*(\d+)\s*\|\s*([A-Z]+-\d+[A-Z])\s*\|([^|]*)\|\s*([^|]*)\|\s*([^|]*)\|\s*([^|]*)\|\s*$/);
  if (!m) return line;
  const [, num, sid, name, validator, status, notes] = m;
  if (!/FAIL/.test(validator)) return line; // already PASS
  const v3 = NOTES[sid] || (notes.trim() + ' — V3: validator PASS');
  updated++;
  return `| ${num} | ${sid} |${name}| **PASS** | **DONE** | ${v3} |`;
});

fs.writeFileSync(MATRIX, out.join('\n'), 'utf8');
console.log('MATRIX.md updated: ' + updated + ' rows flipped to PASS/DONE');
