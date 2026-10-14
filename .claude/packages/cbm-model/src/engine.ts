/**
 * CBM Wave 1 engine (incremental).
 *
 * Phase A (now): series from extract `seriesCached` + optional cell snapshot overrides.
 * Phase B: topo-eval Excel formulas against snapshot (simple arithmetic / sheet refs).
 *
 * MUST NOT hardcode Excel results into UI — UI reads SeriesMap from this engine.
 */
import type {CbmFormulaTemplate, CbmSnapshot, CbmWave1Model, SeriesMap} from './types.js';

const REF_RE =
  /(?:(?:'([^']+)'|([A-Za-z0-9_& %.-]+))!)?\$?([A-Z]{1,3})\$?(\d+)/gi;

export interface EngineOptions {
  model: CbmWave1Model;
  snapshot?: CbmSnapshot;
  /** Absolute tolerance for parity */
  tolerance?: number;
}

export class CbmEngine {
  readonly model: CbmWave1Model;
  readonly tolerance: number;
  /** Mutable cell store: `Sheet!A1` → number */
  private cells = new Map<string, number>();
  private templatesById = new Map<string, CbmFormulaTemplate>();

  constructor(opts: EngineOptions) {
    this.model = opts.model;
    this.tolerance = opts.tolerance ?? 1e-6;
    for (const t of opts.model.formulaTemplates) {
      this.templatesById.set(t.id, t);
      for (const p of t.seriesCached) {
        if (typeof p.value === 'number' && Number.isFinite(p.value)) {
          this.cells.set(`${t.sheet}!${p.a1}`, p.value);
        }
      }
    }
    if (opts.snapshot?.cells) {
      for (const [k, v] of Object.entries(opts.snapshot.cells)) {
        if (typeof v === 'number' && Number.isFinite(v)) this.cells.set(k, v);
      }
    }
    for (const inp of opts.model.inputs) {
      if (typeof inp.value === 'number') {
        this.cells.set(`${inp.sheet}!${inp.a1}`, inp.value);
      }
    }
  }

  getCell(sheet: string, a1: string): number | undefined {
    return this.cells.get(`${sheet}!${a1}`);
  }

  /** Override an assumption / hardcoded input; returns affected template ids (shallow). */
  setInput(sheet: string, a1: string, value: number): string[] {
    const key = `${sheet}!${a1}`;
    this.cells.set(key, value);
    const hit: string[] = [];
    for (const t of this.model.formulaTemplates) {
      if (t.deps.some((d) => d.sheet === sheet && d.a1 === a1)) {
        hit.push(t.id);
      }
      // same-sheet relative deps appear without cross-sheet in shape — also match representative period cells
      if (t.sheet === sheet && t.seriesCached.some((p) => p.a1 === a1)) {
        hit.push(t.id);
      }
    }
    return [...new Set(hit)];
  }

  /**
   * Return time-series for templates. Uses cached series unless `recompute` and formula is simple.
   */
  compute(opts?: {recompute?: boolean; metricIds?: string[]}): SeriesMap {
    const ids = opts?.metricIds ?? this.model.formulaTemplates.map((t) => t.id);
    const out: SeriesMap = {};
    for (const id of ids) {
      const t = this.templatesById.get(id);
      if (!t) continue;
      if (opts?.recompute) {
        out[id] = t.seriesCached.map((p) => {
          const formula = shiftFormulaToCol(t.representative.formula, t.representative.col, p.col);
          const v = tryEvalFormula(formula, t.sheet, this.cells);
          if (v != null && Number.isFinite(v)) {
            this.cells.set(`${t.sheet}!${p.a1}`, v);
            return v;
          }
          return typeof p.value === 'number' ? p.value : NaN;
        });
      } else {
        out[id] = t.seriesCached.map((p) =>
          typeof p.value === 'number' ? p.value : (this.cells.get(`${t.sheet}!${p.a1}`) ?? NaN),
        );
      }
    }
    return out;
  }

  /** Compare compute() to parity sample periods. */
  checkParity(
    sample: {
      metrics: Array<{
        metricId: string;
        periods: Array<{a1: string; value: number; periodLabel: string}>;
      }>;
    },
  ): {ok: boolean; checked: number; failures: Array<{metricId: string; a1: string; expected: number; actual: number}>} {
    const series = this.compute();
    const failures: Array<{metricId: string; a1: string; expected: number; actual: number}> = [];
    let checked = 0;
    for (const m of sample.metrics) {
      const t = this.templatesById.get(m.metricId);
      if (!t) continue;
      const vals = series[m.metricId] ?? [];
      for (const p of m.periods) {
        const idx = t.seriesCached.findIndex((x) => x.a1 === p.a1 || x.periodLabel === p.periodLabel);
        const actual = idx >= 0 ? vals[idx] : this.cells.get(`${t.sheet}!${p.a1}`);
        checked++;
        if (actual == null || !Number.isFinite(actual) || Math.abs(actual - p.value) > this.tolerance) {
          failures.push({
            metricId: m.metricId,
            a1: p.a1,
            expected: p.value,
            actual: actual ?? NaN,
          });
        }
      }
    }
    return {ok: failures.length === 0, checked, failures};
  }
}

/** Naive column-letter shift for drag-fill (A→B …) when period columns are adjacent. */
function shiftFormulaToCol(formula: string, fromCol: number, toCol: number): string {
  if (fromCol === toCol) return formula;
  const delta = toCol - fromCol;
  return formula.replace(REF_RE, (full, qSheet: string, bareSheet: string, col: string, row: string) => {
    const sheet = qSheet || bareSheet;
    const next = colIndex(col) + delta;
    if (next < 1) return full;
    const col2 = colLetter(next);
    const prefix = sheet ? (qSheet ? `'${qSheet}'!` : `${bareSheet}!`) : '';
    return `${prefix}${col2}${row}`;
  });
}

function colIndex(letter: string): number {
  let n = 0;
  for (const ch of letter.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n;
}

function colLetter(n: number): string {
  let s = '';
  let x = n;
  while (x > 0) {
    const r = (x - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    x = Math.floor((x - 1) / 26);
  }
  return s;
}

/**
 * Evaluate a restricted Excel formula against the cell map.
 * Supports: numbers, Sheet!A1 / A1 refs, + - * /, parentheses. No SUM/IF yet.
 */
export function tryEvalFormula(
  formula: string,
  defaultSheet: string,
  cells: Map<string, number>,
): number | null {
  if (!formula.startsWith('=')) return null;
  let body = formula.slice(1).trim();

  body = body.replace(/SUM\(([^)]+)\)/gi, (_full, args: string) => {
    const m = String(args).trim().match(/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/i);
    if (!m) throw new Error(`SUM ${args}`);
    const c1 = colIndex(m[1]);
    const r1 = Number(m[2]);
    const c2 = colIndex(m[3]);
    const r2 = Number(m[4]);
    let sum = 0;
    for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
      for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
        const v = cells.get(`${defaultSheet}!${colLetter(c)}${r}`);
        if (typeof v === 'number') sum += v;
      }
    }
    return String(sum);
  });

  if (/[A-Za-z]+\s*\(/.test(body)) return null;

  body = body.replace(REF_RE, (_full, qSheet: string, bareSheet: string, col: string, row: string) => {
    const sheet = qSheet || bareSheet || defaultSheet;
    const key = `${sheet}!${col.toUpperCase()}${row}`;
    const v = cells.get(key);
    if (v == null || !Number.isFinite(v)) throw new Error(`missing ${key}`);
    return String(v);
  });

  if (!/^[-+*/().\d\s]+$/.test(body)) return null;
  try {
    // eslint-disable-next-line no-new-func
    const n = Function(`"use strict"; return (${body});`)() as number;
    return typeof n === 'number' && Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}
