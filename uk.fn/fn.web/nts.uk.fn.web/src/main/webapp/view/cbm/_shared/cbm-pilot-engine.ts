/**
 * Slim CBM pilot engine — setInput → recompute simple Excel formulas.
 * Lives under view/ (Vite-resolvable). Full model: packages/cbm-model.
 */

export type PilotBundle = {
    annualPeriodLabels: string[];
    editableInputs: Array<{
        id: string;
        sheet: string;
        a1: string;
        name: string;
        value: number;
        unit?: string;
        affects: string[];
    }>;
    metrics: Array<{
        id: string;
        sheet: string;
        row: number;
        label: string;
        kind: string;
        series: Array<{
            periodLabel: string;
            a1: string;
            col: number;
            formula: string | null;
            cached: number | null;
        }>;
    }>;
    chartMetrics: Array<{
        id: string;
        sheet: string;
        label: string;
        series: Array<{
            periodLabel: string;
            a1: string;
            formula: string | null;
            cached: number | null;
        }>;
    }>;
    cells: Record<string, number>;
    formulas: Record<string, string>;
};

const REF_RE =
    /(?:(?:'([^']+)'|([A-Za-z0-9_& %.\-]+))!)?\$?([A-Z]{1,3})\$?(\d+)/gi;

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

function expandSum(args: string, defaultSheet: string, cells: Map<string, number>): number {
    const m = args.trim().match(/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/i);
    if (!m) throw new Error(`SUM range ${args}`);
    const c1 = colIndex(m[1]);
    const r1 = Number(m[2]);
    const c2 = colIndex(m[3]);
    const r2 = Number(m[4]);
    let sum = 0;
    for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
        for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
            const key = `${defaultSheet}!${colLetter(c)}${r}`;
            const v = cells.get(key);
            if (typeof v === 'number') sum += v;
        }
    }
    return sum;
}

/** Evaluate =A1/B1, =SUM(A1:B2), + - * / ( ) — no IF/VLOOKUP. */
export function evalFormula(
    formula: string,
    defaultSheet: string,
    cells: Map<string, number>,
): number | null {
    if (!formula.startsWith('=')) return null;
    let body = formula.slice(1).trim();

    // SUM(range) — same sheet only for pilot
    body = body.replace(/SUM\(([^)]+)\)/gi, (_full, args: string) => {
        return String(expandSum(args, defaultSheet, cells));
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
        const n = Function(`"use strict"; return (${body});`)() as number;
        return typeof n === 'number' && Number.isFinite(n) ? n : null;
    } catch {
        return null;
    }
}

export class CbmPilotEngine {
    readonly bundle: PilotBundle;
    private cells = new Map<string, number>();
    private formulas: Record<string, string>;

    constructor(bundle: PilotBundle) {
        this.bundle = bundle;
        this.formulas = {...bundle.formulas};
        for (const [k, v] of Object.entries(bundle.cells)) {
            this.cells.set(k, v);
        }
    }

    getInputValue(inputId: string): number {
        const inp = this.bundle.editableInputs.find((i) => i.id === inputId);
        if (!inp) return NaN;
        return this.cells.get(`${inp.sheet}!${inp.a1}`) ?? inp.value;
    }

    setInput(inputId: string, value: number): void {
        const inp = this.bundle.editableInputs.find((i) => i.id === inputId);
        if (!inp) return;
        const key = `${inp.sheet}!${inp.a1}`;
        this.cells.set(key, value);
        // Annual Product Revenue override — clear formula for that cell so it stays as input
        delete this.formulas[key];
        this.recomputeGrossMarginPct();
    }

    metricSeries(metricId: string): number[] {
        const m = this.bundle.metrics.find((x) => x.id === metricId);
        if (!m) return [];
        return m.series.map((p) => {
            const key = `${m.sheet}!${p.a1}`;
            const live = this.cells.get(key);
            if (typeof live === 'number') return live;
            return p.cached ?? NaN;
        });
    }

    chartSeries(chartId: string): { labels: string[]; values: number[] } {
        const m = this.bundle.chartMetrics.find((x) => x.id === chartId);
        if (!m) return {labels: [], values: []};
        return {
            labels: m.series.map((p) => p.periodLabel),
            values: m.series.map((p) => {
                const key = `${m.sheet}!${p.a1}`;
                return this.cells.get(key) ?? p.cached ?? NaN;
            }),
        };
    }

    /** Parity: GM% cells vs GM$/Revenue */
    parityGrossMargin(): { ok: boolean; checked: number; maxAbsErr: number } {
        const rev = this.metricSeries('product_revenue');
        const gm = this.metricSeries('gross_margin_usd');
        const pct = this.metricSeries('gross_margin_pct');
        let maxAbsErr = 0;
        let checked = 0;
        for (let i = 0; i < pct.length; i++) {
            if (!Number.isFinite(rev[i]) || !Number.isFinite(gm[i]) || rev[i] === 0) continue;
            const expect = gm[i] / rev[i];
            const err = Math.abs(expect - pct[i]);
            maxAbsErr = Math.max(maxAbsErr, err);
            checked++;
        }
        return {ok: maxAbsErr < 1e-6, checked, maxAbsErr};
    }

    /** GM% [col] = GM$ [col] / Product Revenue [col] */
    private recomputeGrossMarginPct(): void {
        const rev = this.bundle.metrics.find((m) => m.id === 'product_revenue');
        const gm = this.bundle.metrics.find((m) => m.id === 'gross_margin_usd');
        const pct = this.bundle.metrics.find((m) => m.id === 'gross_margin_pct');
        if (!rev || !gm || !pct) return;
        for (let i = 0; i < pct.series.length; i++) {
            const revKey = `${rev.sheet}!${rev.series[i].a1}`;
            const gmKey = `${gm.sheet}!${gm.series[i].a1}`;
            const pctKey = `${pct.sheet}!${pct.series[i].a1}`;
            const r = this.cells.get(revKey);
            const g = this.cells.get(gmKey);
            if (r != null && g != null && r !== 0) {
                this.cells.set(pctKey, g / r);
            }
        }
    }
}
