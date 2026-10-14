# `@financial-app/cbm-model`

TypeScript runtime for the CBM Excel → web pipeline.

## Status

| Wave | Deliverable | Status |
|------|-------------|--------|
| 0 | Extract JSON (`docs/excel-analysis/runtime/`) | Done |
| 1a | `CbmEngine` + parity vs Excel cache | Done (sample + pilot) |
| 1b–12 | Pilot desk + STAFF Exec DAG | Done |
| 11 | 19 CHARTDAT packs + L3–L5 gate | **Done** — see `docs/cbm-research/` |

UI consumes `uk.fn/.../view/cbm/001/a/cbm-pilot-engine.ts` (full topo). This package remains the portable TypeScript core for seriesCached / simple eval.


## Usage

```ts
import {CbmEngine} from '@financial-app/cbm-model';
import model from '../../docs/excel-analysis/runtime/model.wave1.json';

const engine = new CbmEngine({model});
const series = engine.compute(); // Record<metricId, number[]>
engine.setInput('SOME_SHEET', 'E10', 1.05);
const refreshed = engine.compute({recompute: true, metricIds: ['FRM-W1-0051']});
```

## Parity

```bash
npm run parity
```

Compares `seriesCached` to `parity.sample.json` (extract integrity). Engine recompute parity against snapshot is the next hardening step.
