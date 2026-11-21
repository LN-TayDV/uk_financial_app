/**
 * Load Wave 0 artifacts and print parity report (cached series vs sample).
 * Usage (from packages/cbm-model): npm run parity
 */
import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {CbmEngine} from './engine.js';
import type {CbmParitySample, CbmWave1Model} from './types.js';

const here = dirname(fileURLToPath(import.meta.url));
const runtime = join(here, '../../../docs/excel-analysis/runtime');

const model = JSON.parse(readFileSync(join(runtime, 'model.wave1.json'), 'utf8')) as CbmWave1Model;
const sample = JSON.parse(readFileSync(join(runtime, 'parity.sample.json'), 'utf8')) as CbmParitySample;

const engine = new CbmEngine({model, tolerance: 1e-4});
const report = engine.checkParity(sample);

console.log(
  JSON.stringify(
    {
      ok: report.ok,
      checked: report.checked,
      failureCount: report.failures.length,
      failures: report.failures.slice(0, 10),
      note: 'Phase A: seriesCached must match parity sample (extract integrity).',
    },
    null,
    2,
  ),
);

process.exit(report.ok ? 0 : 1);
